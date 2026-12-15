use super::{
    AuthorizationError, HumanPrincipal, MAX_IDENTITY_RESPONSE_BYTES, Permission,
    deserialize_null_default, valid_capability_segment, valid_identifier, validate_bearer_value,
    validate_identity_endpoint,
};
use crate::network_policy;
use anyhow::{Context, Result};
use base64::{Engine as _, engine::general_purpose::URL_SAFE_NO_PAD};
use reqwest::{Client, StatusCode, redirect::Policy};
use serde::Deserialize;
use std::{collections::HashSet, time::Duration};
use time::{OffsetDateTime, format_description::well_known::Rfc3339};
use url::Url;

pub(super) struct IdentityClient {
    endpoint: Url,
    client: Client,
}

impl IdentityClient {
    pub(super) fn open(endpoint: Url, development_http_hosts: HashSet<String>) -> Result<Self> {
        validate_identity_endpoint(&endpoint, &development_http_hosts)?;
        let allow_loopback = endpoint
            .host_str()
            .is_some_and(|host| development_http_hosts.contains(host));
        let client = network_policy::client_builder(allow_loopback)
            .connect_timeout(Duration::from_secs(2))
            .timeout(Duration::from_secs(5))
            .redirect(Policy::none())
            .no_proxy()
            .build()
            .context("build Identity HTTP client")?;
        Ok(Self { endpoint, client })
    }

    pub(super) async fn authorize(
        &self,
        bearer_token: &str,
        permission: Permission,
        allowed_audiences: &[&str],
    ) -> std::result::Result<HumanPrincipal, AuthorizationError> {
        validate_bearer_value(bearer_token)?;
        validate_human_token_audience(bearer_token, allowed_audiences)?;
        let session: SessionResponse = self
            .request_json(reqwest::Method::GET, "auth/session", bearer_token, None)
            .await?;
        if session.must_change_password
            || !valid_session_id(&session.session_id)
            || !valid_identifier(&session.tenant_id, 128)
            || !valid_identifier(&session.subject_id, 128)
            || !valid_identifier(&session.authorization_revision, 256)
            || session.user.user_id != session.subject_id
            || session.user.status != "active"
            || !valid_identifier(&session.default_role, 128)
            || !session
                .roles
                .iter()
                .any(|role| role.key == session.default_role && role.status != "disabled")
        {
            return Err(AuthorizationError::Forbidden);
        }
        let request = serde_json::json!({
            "resource_type": permission.resource,
            "action": permission.action,
        });
        let bundle: AccessBundleResponse = self
            .request_json(
                reqwest::Method::POST,
                "identity/access-bundle",
                bearer_token,
                Some(request),
            )
            .await?;
        if bundle.contract_version != "domainry-identity-access-bundle-v6"
            || bundle.authorization_revision != session.authorization_revision
            || bundle.subject.tenant_id != session.tenant_id
            || bundle.subject.subject_id != session.subject_id
            || !unexpired_rfc3339(&bundle.expires_at)
            || !bundle.allows(permission)
        {
            return Err(AuthorizationError::Forbidden);
        }
        Ok(HumanPrincipal {
            tenant_id: session.tenant_id,
            user_id: session.subject_id,
            role_key: session.default_role,
            organization_id: bundle.subject.org_id,
            authorization_revision: bundle.authorization_revision,
        })
    }

    pub(super) async fn reauthorize(
        &self,
        bearer_token: &str,
        permission: Permission,
        principal: &HumanPrincipal,
    ) -> std::result::Result<(), AuthorizationError> {
        let request = serde_json::json!({
            "access": {
                "object_key": permission.resource,
                "action": permission.action,
            },
            "facts": {
                "tenant_id": principal.tenant_id,
                "user_id": principal.user_id,
                "authorization_revision": principal.authorization_revision,
            },
        });
        let decision: ReauthorizationDecision = self
            .request_json(
                reqwest::Method::POST,
                "identity/reauthorize",
                bearer_token,
                Some(request),
            )
            .await?;
        if decision.user_id != principal.user_id
            || decision.object_key != permission.resource
            || decision.action != permission.action
            || !decision.field_key.is_empty()
            || !decision.record_id.is_empty()
            || decision.authorization_revision != principal.authorization_revision
        {
            return Err(AuthorizationError::Unavailable);
        }
        if !decision.allowed {
            return Err(AuthorizationError::Forbidden);
        }
        Ok(())
    }

    async fn request_json<T: for<'de> Deserialize<'de>>(
        &self,
        method: reqwest::Method,
        path: &str,
        bearer_token: &str,
        body: Option<serde_json::Value>,
    ) -> std::result::Result<T, AuthorizationError> {
        let url = self
            .endpoint
            .join(path)
            .map_err(|_| AuthorizationError::Unavailable)?;
        let mut request = self
            .client
            .request(method, url)
            .header(reqwest::header::ACCEPT, "application/json")
            .header(
                reqwest::header::AUTHORIZATION,
                format!("Bearer {bearer_token}"),
            );
        if let Some(body) = body {
            request = request.json(&body);
        }
        let mut response = request
            .send()
            .await
            .map_err(|_| AuthorizationError::Unavailable)?;
        match response.status() {
            StatusCode::UNAUTHORIZED => return Err(AuthorizationError::Invalid),
            StatusCode::FORBIDDEN => return Err(AuthorizationError::Forbidden),
            status if !status.is_success() => return Err(AuthorizationError::Unavailable),
            _ => {}
        }
        let content_type = response
            .headers()
            .get(reqwest::header::CONTENT_TYPE)
            .and_then(|value| value.to_str().ok())
            .and_then(|value| value.split(';').next())
            .map(str::trim);
        if content_type != Some("application/json")
            || response
                .content_length()
                .is_some_and(|length| length > MAX_IDENTITY_RESPONSE_BYTES as u64)
        {
            return Err(AuthorizationError::Unavailable);
        }
        let mut payload = Vec::new();
        while let Some(chunk) = response
            .chunk()
            .await
            .map_err(|_| AuthorizationError::Unavailable)?
        {
            if payload.len().saturating_add(chunk.len()) > MAX_IDENTITY_RESPONSE_BYTES {
                return Err(AuthorizationError::Unavailable);
            }
            payload.extend_from_slice(&chunk);
        }
        serde_json::from_slice(&payload).map_err(|_| AuthorizationError::Unavailable)
    }
}

// Identity issues opaque unpadded base64url values. The leading byte has the
// same alphabet as the rest, unlike a tenant or role identifier.
pub(super) fn valid_session_id(value: &str) -> bool {
    !value.is_empty()
        && value.len() <= 128
        && value
            .bytes()
            .all(|byte| byte.is_ascii_alphanumeric() || matches!(byte, b'-' | b'_'))
}

pub(super) fn validate_human_token_audience(
    bearer_token: &str,
    allowed_audiences: &[&str],
) -> std::result::Result<(), AuthorizationError> {
    let mut segments = bearer_token.split('.');
    let Some(header) = segments.next() else {
        return Err(AuthorizationError::Invalid);
    };
    let Some(payload) = segments.next() else {
        return Err(AuthorizationError::Invalid);
    };
    let Some(signature) = segments.next() else {
        return Err(AuthorizationError::Invalid);
    };
    if segments.next().is_some()
        || header.is_empty()
        || payload.is_empty()
        || signature.is_empty()
        || payload.len() > 16 << 10
    {
        return Err(AuthorizationError::Invalid);
    }
    let decoded = URL_SAFE_NO_PAD
        .decode(payload)
        .map_err(|_| AuthorizationError::Invalid)?;
    let claims: HumanTokenAudienceClaims =
        serde_json::from_slice(&decoded).map_err(|_| AuthorizationError::Invalid)?;
    match claims.audience {
        HumanTokenAudience::Single(audience) if allowed_audiences.contains(&audience.as_str()) => {
            Ok(())
        }
        HumanTokenAudience::Multiple(audiences)
            if audiences.len() == 1 && allowed_audiences.contains(&audiences[0].as_str()) =>
        {
            Ok(())
        }
        _ => Err(AuthorizationError::Invalid),
    }
}

#[derive(Deserialize)]
struct HumanTokenAudienceClaims {
    #[serde(rename = "aud")]
    audience: HumanTokenAudience,
}

#[derive(Deserialize)]
#[serde(untagged)]
enum HumanTokenAudience {
    Single(String),
    Multiple(Vec<String>),
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct ReauthorizationDecision {
    user_id: String,
    #[serde(default)]
    object_key: String,
    #[serde(default)]
    action: String,
    #[serde(default)]
    field_key: String,
    #[serde(default)]
    record_id: String,
    allowed: bool,
    #[serde(default)]
    authorization_revision: String,
    #[serde(rename = "reason")]
    _reason: serde_json::Value,
}

#[derive(Deserialize)]
struct SessionResponse {
    session_id: String,
    tenant_id: String,
    subject_id: String,
    authorization_revision: String,
    user: SessionUser,
    #[serde(default, deserialize_with = "deserialize_null_default")]
    roles: Vec<SessionRole>,
    #[serde(default, deserialize_with = "deserialize_null_default")]
    default_role: String,
    must_change_password: bool,
}

#[derive(Deserialize)]
struct SessionUser {
    user_id: String,
    status: String,
}

#[derive(Deserialize)]
struct SessionRole {
    key: String,
    #[serde(default)]
    status: String,
}

#[derive(Deserialize)]
pub(super) struct AccessBundleResponse {
    pub(super) contract_version: String,
    pub(super) authorization_revision: String,
    pub(super) expires_at: String,
    pub(super) subject: AccessSubject,
    #[serde(default, deserialize_with = "deserialize_null_default")]
    pub(super) function_grants: Vec<FunctionGrant>,
    #[serde(default, deserialize_with = "deserialize_null_default")]
    pub(super) data_policies: Vec<DataPolicy>,
    #[serde(default, deserialize_with = "deserialize_null_default")]
    pub(super) guardrails: Vec<Guardrail>,
}

impl AccessBundleResponse {
    pub(super) fn allows(&self, permission: Permission) -> bool {
        if self.function_grants.iter().any(|grant| !grant.valid())
            || self.data_policies.iter().any(|policy| !policy.valid())
        {
            return false;
        }
        let function_allowed = self.function_grants.iter().any(|grant| {
            grant.resource == permission.resource
                && grant.action == permission.action
                && grant.effect == "allow"
        });
        let function_denied = self.function_grants.iter().any(|grant| {
            grant.resource == permission.resource
                && grant.action == permission.action
                && grant.effect == "deny"
        });
        let data_allowed = self.data_policies.iter().any(|policy| {
            policy.resource == permission.resource
                && policy.action == permission.action
                && policy.effect == "allow"
                && policy.data_scopes == ["all"]
                && policy
                    .predicate
                    .as_ref()
                    .is_none_or(serde_json::Value::is_null)
        });
        let data_denied = self.data_policies.iter().any(|policy| {
            policy.resource == permission.resource
                && policy.action == permission.action
                && policy.effect == "deny"
        });
        let guardrail_denied = self.guardrails.iter().any(|guardrail| {
            (guardrail.resource.is_empty()
                || guardrail.resource == "*"
                || guardrail.resource == permission.resource)
                && (guardrail.action.is_empty()
                    || guardrail.action == "*"
                    || guardrail.action == permission.action)
                && guardrail.effect == "deny"
                && guardrail.field.is_empty()
                && guardrail.predicate.is_none()
        });
        function_allowed && data_allowed && !function_denied && !data_denied && !guardrail_denied
    }
}

#[derive(Deserialize)]
pub(super) struct AccessSubject {
    pub(super) tenant_id: String,
    pub(super) subject_id: String,
    #[serde(default)]
    pub(super) org_id: String,
}

#[derive(Deserialize)]
pub(super) struct FunctionGrant {
    pub(super) resource: String,
    pub(super) action: String,
    pub(super) effect: String,
}

impl FunctionGrant {
    fn valid(&self) -> bool {
        valid_capability_segment(&self.resource)
            && self.resource != "*"
            && valid_capability_segment(&self.action)
            && self.action != "*"
            && matches!(self.effect.as_str(), "allow" | "deny")
    }
}

#[derive(Deserialize)]
pub(super) struct DataPolicy {
    pub(super) key: String,
    pub(super) resource: String,
    pub(super) action: String,
    pub(super) effect: String,
    #[serde(default, deserialize_with = "deserialize_null_default")]
    pub(super) data_scopes: Vec<String>,
    #[serde(default)]
    pub(super) predicate: Option<serde_json::Value>,
}

impl DataPolicy {
    fn valid(&self) -> bool {
        !self.key.trim().is_empty()
            && valid_capability_segment(&self.resource)
            && self.resource != "*"
            && valid_capability_segment(&self.action)
            && matches!(self.effect.as_str(), "allow" | "deny")
    }
}

#[derive(Deserialize)]
pub(super) struct Guardrail {
    #[serde(default)]
    pub(super) resource: String,
    #[serde(default)]
    pub(super) action: String,
    pub(super) effect: String,
    #[serde(default)]
    pub(super) field: String,
    #[serde(default)]
    pub(super) predicate: Option<serde_json::Value>,
}

fn unexpired_rfc3339(value: &str) -> bool {
    OffsetDateTime::parse(value, &Rfc3339)
        .is_ok_and(|expires_at| expires_at > OffsetDateTime::now_utc())
}
