use super::{
    GuardMonitoring, MAX_EVENTS_PER_TENANT, MAX_TENANT_BUCKETS, model::owner_descriptor,
    state::tenant_digest, write_openmetrics,
};
use crate::{
    risk_backend::{BackendKind, BackendObservation, MonitoringProfile},
    store::MonitoringSnapshot,
};

#[test]
fn observations_are_tenant_isolated_and_sensitive_content_free() {
    let monitoring = GuardMonitoring::new(MonitoringProfile {
        classifier_required: Some(true),
        safety_model_required: Some(false),
    });
    let now = 1_800_000_000_000;
    monitoring.record_admission("tenant-a", false, true, now);
    monitoring.record_backends(
        "tenant-a",
        &[BackendObservation {
            kind: BackendKind::Classifier,
            success: false,
            latency_millis: 25,
        }],
        now,
    );
    monitoring.record_admission("tenant-b", true, false, now);

    let tenant_b = monitoring.snapshot(
        "tenant-b",
        Ok(MonitoringSnapshot {
            depth: 0,
            oldest_pending_at: None,
            arrivals: 0,
            completions: 0,
        }),
        now,
    );
    let encoded = serde_json::to_string(&tenant_b).unwrap();
    assert!(encoded.contains("\"total\":1.0"));
    assert!(encoded.contains("guard.classification_queue"));
    assert!(encoded.contains("\"availability\":\"not_configured\""));
    assert!(!encoded.contains("tenant-a"));
    assert!(!encoded.contains("tenant-b"));
    for forbidden in [
        "prompt",
        "content",
        "finding_id",
        "message_id",
        "authorization_revision",
        "token",
        "secret",
        "release_id",
        "endpoint",
    ] {
        assert!(!encoded.contains(forbidden), "snapshot leaked {forbidden}");
    }
}

#[test]
fn descriptor_hash_is_stable_shape() {
    let descriptor = owner_descriptor();
    assert_eq!(descriptor.schema_hash().len(), 64);
    assert!(
        descriptor
            .schema_hash()
            .bytes()
            .all(|byte| byte.is_ascii_hexdigit())
    );
}

#[test]
fn tenant_event_buffers_are_independently_bounded() {
    let monitoring = GuardMonitoring::new(MonitoringProfile::default());
    let now = 1_800_000_000_000;
    for offset in 0..=MAX_EVENTS_PER_TENANT {
        monitoring.record_admission("tenant-a", true, false, now + offset as i64);
    }
    monitoring.record_admission("tenant-b", true, false, now);

    let state = monitoring.lock_state();
    assert_eq!(
        state.tenants()[&tenant_digest("tenant-a")].event_count(),
        MAX_EVENTS_PER_TENANT
    );
    assert_eq!(state.tenants()[&tenant_digest("tenant-b")].event_count(), 1);
}

#[test]
fn installation_snapshot_aggregates_tenant_buckets_without_identifiers() {
    let monitoring = GuardMonitoring::new(MonitoringProfile {
        classifier_required: Some(true),
        safety_model_required: None,
    });
    let now = 1_800_000_000_000;
    monitoring.record_admission("tenant-a", true, false, now);
    monitoring.record_admission("tenant-b", false, true, now);
    monitoring.record_backends(
        "tenant-a",
        &[BackendObservation {
            kind: BackendKind::Classifier,
            success: true,
            latency_millis: 20,
        }],
        now,
    );
    monitoring.record_backends(
        "tenant-b",
        &[BackendObservation {
            kind: BackendKind::Classifier,
            success: false,
            latency_millis: 40,
        }],
        now,
    );
    let snapshot = monitoring.installation_snapshot(
        Ok(MonitoringSnapshot {
            depth: 2,
            oldest_pending_at: Some(now - 30_000),
            arrivals: 2,
            completions: 1,
        }),
        now,
    );
    let value = serde_json::to_value(&snapshot).unwrap();
    assert_eq!(value["owners"][0]["slo_inputs"][0]["total"], 2.0);
    assert_eq!(value["owners"][0]["slo_inputs"][0]["good"], 1.0);
    assert_eq!(value["owners"][0]["slo_inputs"][0]["bad"], 1.0);
    assert_eq!(
        value["owners"][0]["dependencies"][0]["state"],
        "unavailable"
    );
    let encoded = serde_json::to_string(&snapshot).unwrap();
    let metrics = write_openmetrics(&snapshot);
    for forbidden in [
        "tenant-a",
        "tenant-b",
        "user_id",
        "message_id",
        "finding_id",
        "authorization_revision",
        "prompt",
        "token",
        "release_id",
        "endpoint",
    ] {
        assert!(!encoded.contains(forbidden), "snapshot leaked {forbidden}");
        assert!(!metrics.contains(forbidden), "metrics leaked {forbidden}");
    }
}

#[test]
fn tenant_bucket_limit_evicts_the_oldest_bucket() {
    let monitoring = GuardMonitoring::new(MonitoringProfile::default());
    let now = 1_800_000_000_000;
    for index in 0..MAX_TENANT_BUCKETS {
        monitoring.record_admission(
            &format!("tenant-{index:03}"),
            true,
            false,
            now + index as i64,
        );
    }
    monitoring.record_admission("tenant-new", false, true, now + 10_000);
    let state = monitoring.lock_state();
    assert_eq!(state.tenants().len(), MAX_TENANT_BUCKETS);
    assert!(!state.tenants().contains_key(&tenant_digest("tenant-000")));
    assert!(state.tenants().contains_key(&tenant_digest("tenant-new")));
}

#[test]
fn required_model_failure_recovers_to_degraded_after_success() {
    let monitoring = GuardMonitoring::new(MonitoringProfile {
        classifier_required: Some(true),
        safety_model_required: None,
    });
    let now = 1_800_000_000_000;
    monitoring.record_backends(
        "tenant-a",
        &[BackendObservation {
            kind: BackendKind::Classifier,
            success: false,
            latency_millis: 40,
        }],
        now - 1,
    );
    monitoring.record_backends(
        "tenant-a",
        &[BackendObservation {
            kind: BackendKind::Classifier,
            success: true,
            latency_millis: 20,
        }],
        now,
    );
    let snapshot = monitoring.snapshot("tenant-a", Ok(MonitoringSnapshot::default()), now);
    let value = serde_json::to_value(snapshot).unwrap();
    assert_eq!(value["owners"][0]["dependencies"][0]["state"], "degraded");
    assert_eq!(value["owners"][0]["status"], "degraded");
}

#[test]
fn review_queue_emits_drain_eta_only_when_converging_and_never_fabricates_optional_fields() {
    let monitoring = GuardMonitoring::new(MonitoringProfile::default());
    let now = 1_800_000_000_000;

    let idle = monitoring.snapshot(
        "tenant-a",
        Ok(MonitoringSnapshot {
            depth: 0,
            oldest_pending_at: None,
            arrivals: 0,
            completions: 3,
        }),
        now,
    );
    let idle_json = serde_json::to_value(&idle).unwrap();
    let idle_review = &idle_json["owners"][0]["queues"][1];
    assert_eq!(idle_review["state"], "stable");
    for absent in [
        "oldest_age_seconds",
        "drain_eta_seconds",
        "worker_capacity",
        "retry_count",
        "dead_letter_count",
        "capacity_key",
    ] {
        assert!(idle_review.get(absent).is_none(), "unexpected {absent}");
    }

    let converging = monitoring.snapshot(
        "tenant-a",
        Ok(MonitoringSnapshot {
            depth: 6,
            oldest_pending_at: Some(now - 90_000),
            arrivals: 300,
            completions: 600,
        }),
        now,
    );
    let converging_json = serde_json::to_value(&converging).unwrap();
    let review = &converging_json["owners"][0]["queues"][1];
    assert_eq!(review["state"], "converging");
    assert_eq!(review["oldest_age_seconds"], 90.0);
    assert_eq!(review["arrival_rate"], 1.0);
    assert_eq!(review["completion_rate"], 2.0);
    assert_eq!(review["drain_eta_seconds"], 6.0);
    assert!(review.get("worker_capacity").is_none());
    assert!(review.get("retry_count").is_none());
    assert!(review.get("dead_letter_count").is_none());
}
