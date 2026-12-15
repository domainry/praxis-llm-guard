use super::{
    AuthorizationError, Grant, Permission, SERVICE_AUDIENCE, WORKLOAD_KEY_ASSURANCE,
    evaluation_action,
    identity::{AccessBundleResponse, AccessSubject, DataPolicy, FunctionGrant, Guardrail},
    service_tokens::ServiceTokenVerifier,
};
use crate::contract::MessageSource;
use base64::Engine;
use ed25519_dalek::{Signer as _, SigningKey};
use std::{
    collections::{HashMap, HashSet},
    time::{SystemTime, UNIX_EPOCH},
};

fn allowed_bundle(permission: Permission) -> AccessBundleResponse {
    AccessBundleResponse {
        contract_version: "domainry-identity-access-bundle-v6".to_owned(),
        authorization_revision: "revision-1".to_owned(),
        expires_at: "2099-01-01T00:00:00Z".to_owned(),
        subject: AccessSubject {
            tenant_id: "tenant-1".to_owned(),
            subject_id: "user-1".to_owned(),
            org_id: String::new(),
        },
        function_grants: vec![FunctionGrant {
            resource: permission.resource.to_owned(),
            action: permission.action.to_owned(),
            effect: "allow".to_owned(),
        }],
        data_policies: vec![DataPolicy {
            key: "guard-policy-read-all".to_owned(),
            resource: permission.resource.to_owned(),
            action: permission.action.to_owned(),
            effect: "allow".to_owned(),
            data_scopes: vec!["all".to_owned()],
            predicate: None,
        }],
        guardrails: Vec::new(),
    }
}

fn service_claims(now: i64) -> serde_json::Value {
    serde_json::json!({
        "iss": "https://identity.example.test/runtime",
        "sub": "service:praxis-enterprise-adapter",
        "aud": SERVICE_AUDIENCE,
        "exp": now + 120,
        "iat": now,
        "nbf": now,
        "jti": "token-1",
        "principal_type": "service",
        "tenant_id": "tenant-1",
        "application_key": "praxis-enterprise-adapter",
        "workload_key_id": "adapter-key-1",
        "authorization_revision": "revision-1",
        "grants": [{"resource": "guard_message", "action": "evaluate_api"}],
        "acr": WORKLOAD_KEY_ASSURANCE,
        "amr": ["workload_key"]
    })
}

fn sign_service_token(signing_key: &SigningKey, claims: &serde_json::Value) -> String {
    let header = serde_json::json!({
        "alg": "EdDSA",
        "kid": "identity-key-1",
        "typ": "praxis-service+jwt"
    });
    let encoded_header = base64::engine::general_purpose::URL_SAFE_NO_PAD
        .encode(serde_json::to_vec(&header).unwrap());
    let encoded_claims = base64::engine::general_purpose::URL_SAFE_NO_PAD
        .encode(serde_json::to_vec(claims).unwrap());
    let input = format!("{encoded_header}.{encoded_claims}");
    let signature = base64::engine::general_purpose::URL_SAFE_NO_PAD
        .encode(signing_key.sign(input.as_bytes()).to_bytes());
    format!("{input}.{signature}")
}

fn service_token_verifier(signing_key: &SigningKey) -> ServiceTokenVerifier {
    ServiceTokenVerifier::from_keys(
        "https://identity.example.test/runtime".to_owned(),
        HashMap::from([("identity-key-1".to_owned(), signing_key.verifying_key())]),
    )
}

#[test]
fn each_message_source_has_a_distinct_service_grant() {
    let sources = [
        MessageSource::Desktop,
        MessageSource::Web,
        MessageSource::Mobile,
        MessageSource::Agent,
        MessageSource::Automation,
        MessageSource::Integration,
        MessageSource::Api,
    ];
    let actions = sources
        .into_iter()
        .map(evaluation_action)
        .collect::<HashSet<_>>();
    assert_eq!(actions.len(), sources.len());
}

#[test]
fn access_bundle_requires_both_function_and_data_grants() {
    let permission = Permission::new("guard_policy_release", "read");
    let bundle = AccessBundleResponse {
        contract_version: "domainry-identity-access-bundle-v6".to_owned(),
        authorization_revision: "revision-1".to_owned(),
        expires_at: "2099-01-01T00:00:00Z".to_owned(),
        subject: AccessSubject {
            tenant_id: "tenant-1".to_owned(),
            subject_id: "user-1".to_owned(),
            org_id: String::new(),
        },
        function_grants: vec![FunctionGrant {
            resource: permission.resource.to_owned(),
            action: permission.action.to_owned(),
            effect: "allow".to_owned(),
        }],
        data_policies: Vec::new(),
        guardrails: Vec::new(),
    };
    assert!(!bundle.allows(permission));
}

#[test]
fn access_bundle_deserializes_go_null_guardrails_slice() {
    let payload = serde_json::json!({
        "contract_version": "domainry-identity-access-bundle-v6",
        "authorization_revision": "rev-1",
        "expires_at": "2099-01-01T00:00:00Z",
        "subject": {
            "tenant_id": "tenant-default",
            "subject_id": "user-admin",
            "org_id": "organization-default"
        },
        "function_grants": [
            {"resource": "guard_policy_release", "action": "read", "effect": "allow"}
        ],
        "data_policies": [
            {
                "key": "data-1",
                "resource": "guard_policy_release",
                "action": "read",
                "effect": "allow",
                "data_scopes": ["all"]
            }
        ],
        "guardrails": null
    });
    let bundle: AccessBundleResponse = serde_json::from_value(payload).unwrap();
    assert!(bundle.guardrails.is_empty());
    assert!(bundle.allows(Permission::new("guard_policy_release", "read")));
}

#[test]
fn access_bundle_requires_exact_all_scope_and_honors_deny_overrides() {
    let permission = Permission::new("guard_policy_release", "read");
    let mut bundle = allowed_bundle(permission);
    assert!(bundle.allows(permission));

    bundle.data_policies[0].data_scopes = vec!["owner".to_owned()];
    assert!(!bundle.allows(permission));

    bundle = allowed_bundle(permission);
    bundle.function_grants.push(FunctionGrant {
        resource: permission.resource.to_owned(),
        action: permission.action.to_owned(),
        effect: "deny".to_owned(),
    });
    assert!(!bundle.allows(permission));

    bundle = allowed_bundle(permission);
    bundle.guardrails.push(Guardrail {
        resource: "*".to_owned(),
        action: "*".to_owned(),
        effect: "deny".to_owned(),
        field: String::new(),
        predicate: None,
    });
    assert!(!bundle.allows(permission));
}

#[test]
fn service_token_rejects_wrong_audience_grant_expiry_and_unknown_claims() {
    let signing_key = SigningKey::from_bytes(&[9_u8; 32]);
    let verifier = service_token_verifier(&signing_key);
    let required = Grant::new("guard_message", "evaluate_api");
    let now = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_secs() as i64;

    let valid = service_claims(now);
    assert!(
        verifier
            .verify(&sign_service_token(&signing_key, &valid), required.clone())
            .is_ok()
    );

    let mut wrong_audience = service_claims(now);
    wrong_audience["aud"] = serde_json::Value::String("praxis-secret".to_owned());
    assert!(matches!(
        verifier.verify(
            &sign_service_token(&signing_key, &wrong_audience),
            required.clone()
        ),
        Err(AuthorizationError::Invalid)
    ));

    let mut wrong_grant = service_claims(now);
    wrong_grant["grants"] =
        serde_json::json!([{"resource": "monitoring.metrics", "action": "read"}]);
    assert!(matches!(
        verifier.verify(
            &sign_service_token(&signing_key, &wrong_grant),
            required.clone()
        ),
        Err(AuthorizationError::Forbidden)
    ));

    let mut expired = service_claims(now - 180);
    expired["exp"] = serde_json::json!(now - 60);
    assert!(matches!(
        verifier.verify(
            &sign_service_token(&signing_key, &expired),
            required.clone()
        ),
        Err(AuthorizationError::Invalid)
    ));

    let mut unknown = service_claims(now);
    unknown["caller_supplied_tenant"] = serde_json::json!("tenant-2");
    assert!(matches!(
        verifier.verify(&sign_service_token(&signing_key, &unknown), required),
        Err(AuthorizationError::Invalid)
    ));
}

#[test]
fn session_ids_accept_the_full_identity_alphabet_without_relaxing_identifiers() {
    use base64::engine::general_purpose::URL_SAFE_NO_PAD;
    for byte in [0xf8, 0xfc] {
        let session = URL_SAFE_NO_PAD.encode([byte; 32]);
        assert!(super::identity::valid_session_id(&session));
        assert!(!super::valid_identifier(&session, 128));
    }
    for invalid in ["", "id/part", "id+part", "id=", "id\n", &"x".repeat(129)] {
        assert!(!super::identity::valid_session_id(invalid));
    }
}

#[test]
fn human_token_audience_rejects_cross_service_and_multi_audience_tokens() {
    use base64::engine::general_purpose::URL_SAFE_NO_PAD;
    let make = |payload: serde_json::Value| {
        let header = URL_SAFE_NO_PAD.encode(br#"{"alg":"EdDSA","typ":"JWT"}"#);
        let body = URL_SAFE_NO_PAD.encode(serde_json::to_vec(&payload).unwrap());
        format!("{header}.{body}.sig")
    };
    assert!(
        super::identity::validate_human_token_audience(
            &make(serde_json::json!({
                "aud": SERVICE_AUDIENCE
            })),
            &[SERVICE_AUDIENCE],
        )
        .is_ok()
    );
    assert!(
        super::identity::validate_human_token_audience(
            &make(serde_json::json!({
                "aud": [SERVICE_AUDIENCE]
            })),
            &[SERVICE_AUDIENCE],
        )
        .is_ok()
    );
    assert!(
        super::identity::validate_human_token_audience(
            &make(serde_json::json!({
                "aud": "praxis-control"
            })),
            &[SERVICE_AUDIENCE, "praxis-control"],
        )
        .is_ok()
    );
    for invalid in [
        make(serde_json::json!({"aud": "praxis-secret"})),
        make(serde_json::json!({"aud": [SERVICE_AUDIENCE, "praxis-secret"]})),
        make(serde_json::json!({"aud": ["praxis-control", "praxis-secret"]})),
        make(serde_json::json!({"sub": "user-1"})),
        "opaque-non-jwt-token".to_owned(),
    ] {
        assert!(
            matches!(
                super::identity::validate_human_token_audience(
                    &invalid,
                    &[SERVICE_AUDIENCE, "praxis-control"],
                ),
                Err(AuthorizationError::Invalid)
            ),
            "expected invalid audience rejection for {invalid}"
        );
    }
}
