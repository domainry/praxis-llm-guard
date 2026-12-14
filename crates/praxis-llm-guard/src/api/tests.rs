use super::{
    dto::EvaluateMessageBody,
    management_routes::{expected_revision, release_version_headers},
    service_routes::{monitoring_principal_allowed, require_exact_accept},
    transport::{NoDuplicateJson, forbidden_monitoring_headers, unique_header},
};
use crate::auth::{ServiceOperation, ServicePrincipal};
use axum::http::{
    HeaderMap, HeaderValue,
    header::{AUTHORIZATION, ETAG, IF_MATCH},
};

#[test]
fn authorization_header_must_be_unique_and_textual() {
    let mut headers = HeaderMap::new();
    headers.insert(
        AUTHORIZATION,
        HeaderValue::from_static("Bearer valid-token"),
    );
    assert_eq!(
        unique_header(&headers, AUTHORIZATION.as_str()),
        Some("Bearer valid-token")
    );

    headers.append(
        AUTHORIZATION,
        HeaderValue::from_static("Bearer second-token"),
    );
    assert!(unique_header(&headers, AUTHORIZATION.as_str()).is_none());

    let mut invalid = HeaderMap::new();
    invalid.insert(
        AUTHORIZATION,
        HeaderValue::from_bytes(b"Bearer \xff").expect("header bytes"),
    );
    assert!(unique_header(&invalid, AUTHORIZATION.as_str()).is_none());
}

#[test]
fn release_revision_uses_strong_positive_decimal_etags() {
    for (value, expected) in [("\"1\"", 1_i64), ("\"9223372036854775807\"", i64::MAX)] {
        let mut headers = HeaderMap::new();
        headers.insert(IF_MATCH, HeaderValue::from_static(value));
        assert_eq!(expected_revision(&headers).unwrap(), expected);
        assert_eq!(
            release_version_headers(expected)
                .unwrap()
                .get(ETAG)
                .unwrap(),
            value
        );
    }

    for value in [
        "1",
        "W/\"1\"",
        "\"0\"",
        "\"01\"",
        "\"-1\"",
        "\"9223372036854775808\"",
        "\"1\", \"2\"",
    ] {
        let mut headers = HeaderMap::new();
        headers.insert(IF_MATCH, HeaderValue::from_static(value));
        assert!(expected_revision(&headers).is_err(), "accepted {value}");
    }

    let mut duplicate = HeaderMap::new();
    duplicate.append(IF_MATCH, HeaderValue::from_static("\"1\""));
    duplicate.append(IF_MATCH, HeaderValue::from_static("\"1\""));
    assert!(expected_revision(&duplicate).is_err());
}

#[test]
fn evaluate_body_rejects_caller_reported_identity() {
    let body = serde_json::json!({
        "contract_version": "conversation-message-admission-v1",
        "idempotency_key": "message-1",
        "source": "api",
        "workspace_id": "workspace-1",
        "session_id": "session-1",
        "conversation_revision": "revision-1",
        "message_id": "message-1",
        "message_use": "prompt",
        "run_id": "run-1",
        "content": "Explain this function"
    });
    assert!(serde_json::from_value::<EvaluateMessageBody>(body.clone()).is_ok());
    for identity in ["tenant_id", "user_id", "role_key", "actor_id"] {
        let mut tampered = body.clone();
        tampered[identity] = serde_json::json!("attacker-controlled");
        assert!(
            serde_json::from_value::<EvaluateMessageBody>(tampered).is_err(),
            "caller-reported {identity} was accepted"
        );
    }
}

#[test]
fn duplicate_json_names_are_rejected_at_every_depth() {
    assert!(
        serde_json::from_str::<NoDuplicateJson>(
            r#"{"message":{"content":"safe","content":"poisoned"}}"#
        )
        .is_err()
    );
    assert!(
        serde_json::from_str::<NoDuplicateJson>(r#"[{"tenant_id":"a","tenant_id":"b"}]"#).is_err()
    );
}

#[test]
fn monitoring_principal_requires_exact_caller_and_single_grant() {
    let principal = ServicePrincipal {
        tenant_id: "tenant-a".to_owned(),
        application_key: "praxis-monitoring".to_owned(),
        authorization_revision: "revision-a".to_owned(),
        grant_count: 1,
    };
    assert!(monitoring_principal_allowed(
        &principal,
        ServiceOperation::MonitoringSnapshotRead
    ));
    assert!(!monitoring_principal_allowed(
        &principal,
        ServiceOperation::MonitoringMetricsRead
    ));

    let mut wrong_caller = principal.clone();
    wrong_caller.application_key = "praxis-control".to_owned();
    assert!(!monitoring_principal_allowed(
        &wrong_caller,
        ServiceOperation::MonitoringSnapshotRead
    ));

    let mut ambient_authority = principal;
    ambient_authority.grant_count = 2;
    assert!(!monitoring_principal_allowed(
        &ambient_authority,
        ServiceOperation::MonitoringSnapshotRead
    ));

    let scraper = ServicePrincipal {
        tenant_id: "platform-tenant".to_owned(),
        application_key: "praxis-prometheus-scraper".to_owned(),
        authorization_revision: "revision-b".to_owned(),
        grant_count: 1,
    };
    assert!(monitoring_principal_allowed(
        &scraper,
        ServiceOperation::MonitoringMetricsRead
    ));
    assert!(!monitoring_principal_allowed(
        &scraper,
        ServiceOperation::MonitoringSnapshotRead
    ));
}

#[test]
fn monitoring_request_rejects_browser_and_caller_scope_headers() {
    for name in [
        "cookie",
        "origin",
        "x-forwarded-for",
        "x-tenant-id",
        "x-user-id",
        "x-authorization-revision",
        "x-praxis-subject-token",
        "dpop",
        "idempotency-key",
        "sec-fetch-site",
    ] {
        let mut headers = HeaderMap::new();
        headers.insert(name, HeaderValue::from_static("attacker-authored"));
        assert!(forbidden_monitoring_headers(&headers), "accepted {name}");
    }

    let mut allowed = HeaderMap::new();
    allowed.insert(AUTHORIZATION, HeaderValue::from_static("Bearer token"));
    allowed.insert("accept", HeaderValue::from_static("application/json"));
    assert!(!forbidden_monitoring_headers(&allowed));
    assert!(require_exact_accept(&allowed, "application/json").is_ok());

    allowed.append("accept", HeaderValue::from_static("application/json"));
    assert!(require_exact_accept(&allowed, "application/json").is_err());
}
