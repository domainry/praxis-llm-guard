use super::*;
use crate::database::{DatabaseConfig, HostDatabase};
use serde::{Deserialize, Serialize};
use std::{
    path::PathBuf,
    time::{SystemTime, UNIX_EPOCH},
};

#[derive(Debug, PartialEq, Eq, Serialize, Deserialize)]
struct TestRelease {
    name: String,
}

async fn test_store(name: &str) -> (PathBuf, Store, sqlx::AnyPool) {
    let suffix = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_nanos();
    let directory = std::env::temp_dir().join(format!(
        "praxis-llm-guard-store-{name}-{}-{suffix}",
        std::process::id()
    ));
    std::fs::create_dir(&directory).unwrap();
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&directory, std::fs::Permissions::from_mode(0o700)).unwrap();
    }
    let database = HostDatabase::open(DatabaseConfig::sqlite_for_test(directory.join("guard.db")))
        .await
        .unwrap();
    let pool = database.pool().clone();
    (directory, Store::new(database), pool)
}

#[tokio::test]
async fn release_read_and_activation_are_tenant_scoped() {
    let (directory, store, pool) = test_store("release-tenant").await;
    let idempotency_key_digest = "a".repeat(64);
    let request_fingerprint = "b".repeat(64);
    store
        .insert_release_idempotent(
            "policy_release",
            "release-1",
            "tenant-a",
            &TestRelease {
                name: "policy-a".to_owned(),
            },
            ManagementWriteContext {
                user_id: "user-admin",
                authorization_revision: "authorization-revision-1",
                endpoint_policy: "guard.policy_release.create",
                idempotency_key_digest: &idempotency_key_digest,
                request_fingerprint: &request_fingerprint,
            },
            1_765_000_000_000,
        )
        .await
        .unwrap();

    assert!(
        store
            .release::<TestRelease>("policy_release", "tenant-b", "release-1")
            .await
            .unwrap()
            .is_none()
    );
    let other_idempotency_key_digest = "c".repeat(64);
    let other_request_fingerprint = "d".repeat(64);
    assert!(matches!(
        store
            .set_release_active_idempotent::<TestRelease>(
                "policy_release",
                "tenant-b",
                "release-1",
                ReleaseStateChange {
                    active: true,
                    rollout_percentage: 100,
                    expected_revision: 1,
                    management: ManagementWriteContext {
                        user_id: "user-attacker",
                        authorization_revision: "authorization-revision-attacker",
                        endpoint_policy: "guard.policy_release.activate",
                        idempotency_key_digest: &other_idempotency_key_digest,
                        request_fingerprint: &other_request_fingerprint,
                    },
                    occurred_at: 1_765_000_000_100,
                },
            )
            .await
            .unwrap(),
        ManagementWriteResult::NotFound
    ));

    let release = store
        .release::<TestRelease>("policy_release", "tenant-a", "release-1")
        .await
        .unwrap()
        .unwrap();
    assert_eq!(release.payload.name, "policy-a");
    assert!(!release.active);
    drop(store);
    pool.close().await;
    std::fs::remove_dir_all(directory).unwrap();
}

#[tokio::test]
async fn management_release_writes_are_idempotent_and_version_fenced() {
    let (directory, store, pool) = test_store("management-release").await;
    let create_key = "1".repeat(64);
    let create_fingerprint = "2".repeat(64);
    let create = || ManagementWriteContext {
        user_id: "user-admin",
        authorization_revision: "authorization-revision-1",
        endpoint_policy: "guard.policy_release.create",
        idempotency_key_digest: &create_key,
        request_fingerprint: &create_fingerprint,
    };
    assert!(matches!(
        store
            .insert_release_idempotent(
                "policy_release",
                "release-original",
                "tenant-a",
                &TestRelease {
                    name: "original".to_owned(),
                },
                create(),
                1_765_000_000_000,
            )
            .await
            .unwrap(),
        ManagementWriteResult::Applied(TestRelease { name }) if name == "original"
    ));
    assert!(matches!(
        store
            .insert_release_idempotent(
                "policy_release",
                "release-retry-generated-another-id",
                "tenant-a",
                &TestRelease {
                    name: "retry-generated-another-response".to_owned(),
                },
                create(),
                1_765_000_000_100,
            )
            .await
            .unwrap(),
        ManagementWriteResult::Replayed(TestRelease { name }) if name == "original"
    ));
    assert!(matches!(
        store
            .insert_release_idempotent(
                "policy_release",
                "release-retry-after-authorization-change",
                "tenant-a",
                &TestRelease {
                    name: "retry-after-authorization-change".to_owned(),
                },
                ManagementWriteContext {
                    user_id: "user-admin",
                    authorization_revision: "authorization-revision-2",
                    endpoint_policy: "guard.policy_release.create",
                    idempotency_key_digest: &create_key,
                    request_fingerprint: &create_fingerprint,
                },
                1_765_000_000_150,
            )
            .await
            .unwrap(),
        ManagementWriteResult::IdempotencyConflict
    ));
    let changed_fingerprint = "3".repeat(64);
    assert!(matches!(
        store
            .insert_release_idempotent(
                "policy_release",
                "release-conflict",
                "tenant-a",
                &TestRelease {
                    name: "changed".to_owned(),
                },
                ManagementWriteContext {
                    user_id: "user-admin",
                    authorization_revision: "authorization-revision-1",
                    endpoint_policy: "guard.policy_release.create",
                    idempotency_key_digest: &create_key,
                    request_fingerprint: &changed_fingerprint,
                },
                1_765_000_000_200,
            )
            .await
            .unwrap(),
        ManagementWriteResult::IdempotencyConflict
    ));

    let activate_key = "4".repeat(64);
    let activate_fingerprint = "5".repeat(64);
    let activate = || ReleaseStateChange {
        active: true,
        rollout_percentage: 100,
        expected_revision: 1,
        management: ManagementWriteContext {
            user_id: "user-admin",
            authorization_revision: "authorization-revision-1",
            endpoint_policy: "guard.policy_release.activate",
            idempotency_key_digest: &activate_key,
            request_fingerprint: &activate_fingerprint,
        },
        occurred_at: 1_765_000_000_300,
    };
    assert!(matches!(
        store
            .set_release_active_idempotent::<TestRelease>(
                "policy_release",
                "tenant-a",
                "release-original",
                activate(),
            )
            .await
            .unwrap(),
        ManagementWriteResult::Applied(StoredRelease {
            revision: 2,
            active: true,
            ..
        })
    ));
    assert!(matches!(
        store
            .set_release_active_idempotent::<TestRelease>(
                "policy_release",
                "tenant-a",
                "release-original",
                activate(),
            )
            .await
            .unwrap(),
        ManagementWriteResult::Replayed(StoredRelease {
            revision: 2,
            active: true,
            ..
        })
    ));
    assert!(matches!(
        store
            .set_release_active_idempotent::<TestRelease>(
                "policy_release",
                "tenant-a",
                "release-original",
                ReleaseStateChange {
                    active: true,
                    rollout_percentage: 100,
                    expected_revision: 1,
                    management: ManagementWriteContext {
                        user_id: "user-admin",
                        authorization_revision: "authorization-revision-2",
                        endpoint_policy: "guard.policy_release.activate",
                        idempotency_key_digest: &activate_key,
                        request_fingerprint: &activate_fingerprint,
                    },
                    occurred_at: 1_765_000_000_350,
                },
            )
            .await
            .unwrap(),
        ManagementWriteResult::IdempotencyConflict
    ));
    let stale_key = "6".repeat(64);
    let stale_fingerprint = "7".repeat(64);
    assert!(matches!(
        store
            .set_release_active_idempotent::<TestRelease>(
                "policy_release",
                "tenant-a",
                "release-original",
                ReleaseStateChange {
                    active: false,
                    rollout_percentage: 0,
                    expected_revision: 1,
                    management: ManagementWriteContext {
                        user_id: "user-admin",
                        authorization_revision: "authorization-revision-1",
                        endpoint_policy: "guard.policy_release.deactivate",
                        idempotency_key_digest: &stale_key,
                        request_fingerprint: &stale_fingerprint,
                    },
                    occurred_at: 1_765_000_000_400,
                },
            )
            .await
            .unwrap(),
        ManagementWriteResult::VersionConflict
    ));
    assert!(
        store
            .release::<TestRelease>(
                "policy_release",
                "tenant-a",
                "release-retry-generated-another-id",
            )
            .await
            .unwrap()
            .is_none()
    );

    drop(store);
    pool.close().await;
    std::fs::remove_dir_all(directory).unwrap();
}

#[tokio::test]
async fn concurrent_admission_consumption_has_one_winner() {
    let (directory, store, pool) = test_store("consume-race").await;
    sqlx::query(
        "INSERT INTO guard_admission_nonces (nonce, decision_id, expires_at) VALUES (?, ?, ?)",
    )
    .bind("nonce-1")
    .bind("decision-1")
    .bind(2_000_000_000_000_i64)
    .execute(&pool)
    .await
    .unwrap();

    let (left, right) = tokio::join!(
        store.consume_admission(
            "nonce-1",
            "decision-1",
            "consumption-left",
            2_000_000_000_000,
            1_900_000_000_000,
        ),
        store.consume_admission(
            "nonce-1",
            "decision-1",
            "consumption-right",
            2_000_000_000_000,
            1_900_000_000_001,
        )
    );
    let statuses = [left.unwrap().0, right.unwrap().0];
    assert_eq!(
        statuses
            .iter()
            .filter(|status| **status == ConsumptionStatus::Consumed)
            .count(),
        1
    );
    assert_eq!(
        statuses
            .iter()
            .filter(|status| **status == ConsumptionStatus::AlreadyUsed)
            .count(),
        1
    );
    drop(store);
    pool.close().await;
    std::fs::remove_dir_all(directory).unwrap();
}

#[tokio::test]
async fn monitoring_snapshot_is_tenant_scoped_and_window_bounded() {
    let (directory, store, pool) = test_store("monitoring-tenant").await;
    let now = 1_800_000_000_000_i64;
    let decision_sql = "INSERT INTO guard_decisions (tenant_id, idempotency_key, decision_id, session_id, message_id, finding_id, request_fingerprint, message_fingerprint, response_json, evidence_json, active_nonce, expires_at, decided_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, '{}', '{}', NULL, 0, ?)";
    for (tenant, suffix, decided_at) in [
        ("tenant-a", "a-pending", now - 120_000),
        ("tenant-a", "a-reviewed", now - 60_000),
        ("tenant-b", "b-pending", now - 30_000),
        ("tenant-a", "a-expired", now - 600_000),
    ] {
        sqlx::query(decision_sql)
            .bind(tenant)
            .bind(format!("idempotency-{suffix}"))
            .bind(format!("decision-{suffix}"))
            .bind(format!("session-{suffix}"))
            .bind(format!("message-{suffix}"))
            .bind(format!("finding-{suffix}"))
            .bind("a".repeat(64))
            .bind("b".repeat(64))
            .bind(decided_at)
            .execute(&pool)
            .await
            .unwrap();
    }
    sqlx::query("INSERT INTO guard_reviews (review_id, tenant_id, idempotency_key, request_fingerprint, finding_id, decision_id, outcome, reason, actor_id, response_json, reviewed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '{}', ?)")
        .bind("review-a")
        .bind("tenant-a")
        .bind("review-idempotency-a")
        .bind("c".repeat(64))
        .bind("finding-a-reviewed")
        .bind("decision-a-reviewed")
        .bind("approved")
        .bind("false_positive")
        .bind("reviewer-a")
        .bind(now - 30_000)
        .execute(&pool)
        .await
        .unwrap();

    let tenant_a = store.monitoring_snapshot("tenant-a", now).await.unwrap();
    assert_eq!(tenant_a.depth, 2);
    assert_eq!(tenant_a.oldest_pending_at, Some(now - 600_000));
    assert_eq!(tenant_a.arrivals, 2);
    assert_eq!(tenant_a.completions, 1);

    let tenant_b = store.monitoring_snapshot("tenant-b", now).await.unwrap();
    assert_eq!(tenant_b.depth, 1);
    assert_eq!(tenant_b.oldest_pending_at, Some(now - 30_000));
    assert_eq!(tenant_b.arrivals, 1);
    assert_eq!(tenant_b.completions, 0);

    let installation = store.monitoring_installation_snapshot(now).await.unwrap();
    assert_eq!(installation.depth, 3);
    assert_eq!(installation.oldest_pending_at, Some(now - 600_000));
    assert_eq!(installation.arrivals, 3);
    assert_eq!(installation.completions, 1);

    drop(store);
    pool.close().await;
    std::fs::remove_dir_all(directory).unwrap();
}
