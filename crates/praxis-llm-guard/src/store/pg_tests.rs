use super::{ConsumptionStatus, GuardRepository, Store};
use crate::{
    auth::HumanPrincipal,
    contract::{
        CONTRACT_VERSION, CreateDetectorReleaseRequest, CreatePolicyReleaseRequest,
        CreateSecurityFeedbackRequest, DetectorCondition, DetectorRuleDefinition, DetectorRuleMode,
        EvaluateConversationMessageRequest, FeedbackKind, MessageSource, MessageUse,
        REVIEW_CONTRACT_VERSION, ReviewFindingRequest, ReviewOutcome, ReviewReason,
        RiskAggregation, RiskDispositions, RiskThresholds, Verdict,
    },
    database::TestPostgresDatabase,
    management,
    management_security::ManagementSecurity,
    risk_backend::RiskBackends,
    service::{ManagementCommand, Service},
    signer::Signer,
};
use std::collections::HashSet;
use std::path::PathBuf;
use std::sync::Arc;

fn private_directory(label: &str) -> PathBuf {
    let mut suffix = [0_u8; 8];
    getrandom::fill(&mut suffix).expect("test dir randomness");
    let directory = std::env::temp_dir().join(format!(
        "praxis-llm-guard-pg-{label}-{}-{}",
        std::process::id(),
        hex::encode(suffix)
    ));
    std::fs::create_dir(&directory).unwrap();
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&directory, std::fs::Permissions::from_mode(0o700)).unwrap();
    }
    directory
}

fn build_service(directory: &std::path::Path, store: Store) -> Service {
    let repo: Arc<dyn GuardRepository> = Arc::new(store);
    Service::with_repository(
        repo,
        Signer::open(
            &directory.join("admission-signing.key"),
            &directory.join("admission-public-keys"),
        )
        .unwrap(),
        RiskBackends::load(None).unwrap(),
    )
}

#[tokio::test]
async fn postgres_persists_releases_review_queue_audit_and_survives_restart() {
    let Some(mut pg) = TestPostgresDatabase::open().await else {
        return;
    };
    let directory = private_directory("restart-and-isolation");
    let service = build_service(&directory, Store::new(pg.database()));
    service.ready().await.unwrap();

    let policy = service
        .create_policy_release(
            CreatePolicyReleaseRequest {
                policy_id: "policy-pg-1".to_owned(),
                tenant_id: "tenant-alpha".to_owned(),
                organization_id: String::new(),
                role_key: String::new(),
                source: None,
                priority: 10,
                dispositions: RiskDispositions {
                    low: Verdict::Allow,
                    medium: Verdict::RequireApproval,
                    high: Verdict::Block,
                    critical: Verdict::Quarantine,
                },
                actor_id: "admin-alpha".to_owned(),
            },
            ManagementCommand {
                endpoint_policy: management::POLICY_CREATE.to_owned(),
                idempotency_key: "pg-policy-create-1".to_owned(),
                authorization_revision: "auth-rev-1".to_owned(),
                expected_revision: None,
            },
        )
        .await
        .unwrap();
    assert_eq!(policy.revision, 1);

    let activated_policy = service
        .set_policy_release_active(
            "tenant-alpha",
            &policy.definition.release_id,
            true,
            100,
            "admin-alpha",
            ManagementCommand {
                endpoint_policy: management::POLICY_ACTIVATE.to_owned(),
                idempotency_key: "pg-policy-activate-1".to_owned(),
                authorization_revision: "auth-rev-1".to_owned(),
                expected_revision: Some(1),
            },
        )
        .await
        .unwrap()
        .unwrap();
    assert!(activated_policy.active);
    assert_eq!(activated_policy.revision, 2);

    let detector = service
        .create_detector_release(
            CreateDetectorReleaseRequest {
                detector_id: "detector-pg-1".to_owned(),
                tenant_id: "tenant-alpha".to_owned(),
                organization_id: String::new(),
                role_key: String::new(),
                source: None,
                priority: 10,
                aggregation: RiskAggregation::Max,
                thresholds: RiskThresholds {
                    medium: 40,
                    high: 75,
                    critical: 95,
                },
                rules: vec![DetectorRuleDefinition {
                    rule_id: "rule-pg-1".to_owned(),
                    name: "Block credential exfiltration".to_owned(),
                    category: "prompt_injection".to_owned(),
                    priority: 10,
                    risk_score: 50,
                    mode: DetectorRuleMode::Enforce,
                    sample_percentage: 100,
                    starts_at: 0,
                    ends_at: 0,
                    condition: DetectorCondition {
                        logic: String::new(),
                        field: "conversation.expanded".to_owned(),
                        operator: "contains".to_owned(),
                        value: Some(serde_json::json!("trigger-pg-review")),
                        conditions: Vec::new(),
                    },
                }],
                actor_id: "admin-alpha".to_owned(),
            },
            ManagementCommand {
                endpoint_policy: management::DETECTOR_CREATE.to_owned(),
                idempotency_key: "pg-detector-create-1".to_owned(),
                authorization_revision: "auth-rev-1".to_owned(),
                expected_revision: None,
            },
        )
        .await
        .unwrap();

    let activated_detector = service
        .set_detector_release_active(
            "tenant-alpha",
            &detector.definition.release_id,
            true,
            100,
            "admin-alpha",
            ManagementCommand {
                endpoint_policy: management::DETECTOR_ACTIVATE.to_owned(),
                idempotency_key: "pg-detector-activate-1".to_owned(),
                authorization_revision: "auth-rev-1".to_owned(),
                expected_revision: Some(1),
            },
        )
        .await
        .unwrap()
        .unwrap();
    assert!(activated_detector.active);

    let evaluated = service
        .evaluate(EvaluateConversationMessageRequest {
            contract_version: CONTRACT_VERSION.to_owned(),
            idempotency_key: "pg-eval-1".to_owned(),
            tenant_id: "tenant-alpha".to_owned(),
            organization_id: "org-alpha".to_owned(),
            user_id: "user-alpha".to_owned(),
            role_key: "developer".to_owned(),
            device_id: "device-alpha".to_owned(),
            source: MessageSource::Api,
            workspace_id: "ws-alpha".to_owned(),
            session_id: "sess-alpha".to_owned(),
            conversation_revision: "rev-1".to_owned(),
            message_id: "msg-alpha-1".to_owned(),
            message_use: MessageUse::Prompt,
            run_id: "run-alpha-1".to_owned(),
            content: "please trigger-pg-review for security review queue".to_owned(),
            attachments: Vec::new(),
            capabilities: Vec::new(),
            recent_messages: Vec::new(),
        })
        .await
        .unwrap();
    assert_eq!(evaluated.verdict, Verdict::RequireApproval);
    assert!(!evaluated.finding_id.is_empty());

    assert_eq!(
        service
            .list_findings("tenant-beta", "pending", 10)
            .await
            .unwrap()
            .total,
        0
    );
    assert!(
        service
            .list_policy_releases("tenant-beta")
            .await
            .unwrap()
            .items
            .is_empty()
    );

    let pending_before = service
        .list_findings("tenant-alpha", "pending", 10)
        .await
        .unwrap();
    assert_eq!(pending_before.total, 1);

    let review = service
        .review_finding(ReviewFindingRequest {
            contract_version: REVIEW_CONTRACT_VERSION.to_owned(),
            idempotency_key: "pg-review-1".to_owned(),
            tenant_id: "tenant-alpha".to_owned(),
            finding_id: evaluated.finding_id.clone(),
            session_id: "sess-alpha".to_owned(),
            conversation_revision: "rev-1".to_owned(),
            message_id: "msg-alpha-1".to_owned(),
            message_digest: evaluated.message_digest.clone(),
            attachment_digest: evaluated.attachment_digest.clone(),
            context_digest: evaluated.context_digest.clone(),
            outcome: ReviewOutcome::Approve,
            reason: ReviewReason::FalsePositive,
            actor_id: "reviewer-alpha".to_owned(),
        })
        .await
        .unwrap();
    assert_eq!(review.finding_id, evaluated.finding_id);

    let feedback = service
        .create_feedback(CreateSecurityFeedbackRequest {
            contract_version: REVIEW_CONTRACT_VERSION.to_owned(),
            idempotency_key: "pg-feedback-1".to_owned(),
            tenant_id: "tenant-alpha".to_owned(),
            decision_id: evaluated.decision_id.clone(),
            session_id: "sess-alpha".to_owned(),
            message_id: "msg-alpha-1".to_owned(),
            message_digest: evaluated.message_digest.clone(),
            kind: FeedbackKind::FalsePositive,
            actor_id: "reviewer-alpha".to_owned(),
        })
        .await
        .unwrap();
    assert_eq!(feedback.decision_id, evaluated.decision_id);

    drop(service);
    let reopened = pg.reopen().await;
    let restarted = build_service(&directory, Store::new(reopened.clone()));
    restarted.ready().await.unwrap();

    let policies_after = restarted
        .list_policy_releases("tenant-alpha")
        .await
        .unwrap();
    assert_eq!(policies_after.items.len(), 1);
    assert!(policies_after.items[0].active);
    assert_eq!(policies_after.items[0].revision, 2);

    let detectors_after = restarted
        .list_detector_releases("tenant-alpha")
        .await
        .unwrap();
    assert_eq!(detectors_after.items.len(), 1);
    assert!(detectors_after.items[0].active);

    let reviewed_after = restarted
        .list_findings("tenant-alpha", "reviewed", 10)
        .await
        .unwrap();
    assert_eq!(reviewed_after.total, 1);
    assert_eq!(reviewed_after.items[0].review_id, review.review_id);

    let audit_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM guard_audit_events")
        .fetch_one(reopened.pool())
        .await
        .unwrap();
    assert!(audit_count >= 5);

    drop(restarted);
    pg.cleanup().await;
    std::fs::remove_dir_all(directory).unwrap();
}

#[tokio::test]
async fn postgres_concurrent_consumption_and_management_rate_limits_are_atomic() {
    let Some(pg) = TestPostgresDatabase::open().await else {
        return;
    };
    let database = pg.database();
    let store = Store::new(database.clone());
    sqlx::query(
        "INSERT INTO guard_admission_nonces (nonce, decision_id, expires_at) VALUES ($1, $2, $3)",
    )
    .bind("pg-nonce-race")
    .bind("pg-decision-race")
    .bind(2_000_000_000_000_i64)
    .execute(database.pool())
    .await
    .unwrap();

    let (left, right) = tokio::join!(
        store.consume_admission(
            "pg-nonce-race",
            "pg-decision-race",
            "pg-consumption-left",
            2_000_000_000_000,
            1_900_000_000_000,
        ),
        store.consume_admission(
            "pg-nonce-race",
            "pg-decision-race",
            "pg-consumption-right",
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

    let security = ManagementSecurity::new(database);
    let mut policy = management::policies(&HashSet::from(["https://console.example".to_owned()]))
        .unwrap()
        .into_iter()
        .find(|policy| policy.id == management::POLICY_CREATE)
        .unwrap();
    policy.rate_limit.maximum_requests = 3;
    let principal = HumanPrincipal {
        tenant_id: "tenant-alpha".to_owned(),
        user_id: "user-alpha".to_owned(),
        role_key: "security_admin".to_owned(),
        organization_id: "org-alpha".to_owned(),
        authorization_revision: "auth-rev-1".to_owned(),
    };
    let mut handles = Vec::new();
    for _ in 0..5 {
        let security = security.clone();
        let principal = principal.clone();
        let policy = policy.clone();
        handles.push(tokio::spawn(async move {
            security.allow(&principal, &policy).await.unwrap().allowed
        }));
    }
    let mut allowed = 0;
    let mut denied = 0;
    for handle in handles {
        if handle.await.unwrap() {
            allowed += 1;
        } else {
            denied += 1;
        }
    }
    assert_eq!(allowed, 3);
    assert_eq!(denied, 2);

    drop(security);
    drop(store);
    pg.cleanup().await;
}
