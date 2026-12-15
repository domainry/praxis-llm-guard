mod identity;
mod service_tokens;
#[cfg(test)]
mod tests;

use crate::{contract::MessageSource, network_policy};
use anyhow::{Result, bail, ensure};
use identity::IdentityClient;
use serde::Deserialize;
use service_tokens::ServiceTokenVerifier;
use std::{collections::HashSet, path::Path};
use url::Url;

pub(super) const SERVICE_AUDIENCE: &str = "praxis-llm-guard";
pub(super) const WORKLOAD_KEY_ASSURANCE: &str = "urn:praxis:assurance:workload-key-possession";
pub(super) const MAX_IDENTITY_RESPONSE_BYTES: usize = 4 << 20;
pub(super) const MAX_SERVICE_TOKEN_BYTES: usize = 16 << 10;
pub(super) const MAX_SERVICE_TOKEN_TTL_SECONDS: i64 = 5 * 60;
pub(super) const MAX_CLOCK_SKEW_SECONDS: i64 = 30;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum HumanOperation {
    MessageSubmit,
    Simulation,
    DecisionRead,
    FindingRead,
    FindingReview,
    FeedbackCreate,
    PolicyCreate,
    PolicyRead,
    PolicyActivate,
    PolicyDeactivate,
    DetectorCreate,
    DetectorRead,
    DetectorActivate,
    DetectorDeactivate,
}

impl HumanOperation {
    pub(crate) const fn permission(self) -> Permission {
        match self {
            Self::MessageSubmit => Permission::new("guard_message", "submit"),
            Self::Simulation => Permission::new("guard_simulation", "execute"),
            Self::DecisionRead => Permission::new("guard_conversation_decision", "read"),
            Self::FindingRead => Permission::new("guard_security_finding", "read"),
            Self::FindingReview => Permission::new("guard_security_finding", "review"),
            Self::FeedbackCreate => Permission::new("guard_security_feedback", "create"),
            Self::PolicyCreate => Permission::new("guard_policy_release", "create"),
            Self::PolicyRead => Permission::new("guard_policy_release", "read"),
            Self::PolicyActivate => Permission::new("guard_policy_release", "activate"),
            Self::PolicyDeactivate => Permission::new("guard_policy_release", "deactivate"),
            Self::DetectorCreate => Permission::new("guard_detector_release", "create"),
            Self::DetectorRead => Permission::new("guard_detector_release", "read"),
            Self::DetectorActivate => Permission::new("guard_detector_release", "activate"),
            Self::DetectorDeactivate => Permission::new("guard_detector_release", "deactivate"),
        }
    }

    const fn requires_reauthorization(self) -> bool {
        matches!(
            self,
            Self::FindingReview
                | Self::FeedbackCreate
                | Self::PolicyCreate
                | Self::PolicyActivate
                | Self::PolicyDeactivate
                | Self::DetectorCreate
                | Self::DetectorActivate
                | Self::DetectorDeactivate
        )
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ServiceOperation {
    Evaluate(MessageSource),
    ContextEvaluate,
    AdmissionTrustBundleRead,
    AdmissionConsume,
    MonitoringSnapshotRead,
    MonitoringMetricsRead,
    PermissionUsageRead,
}

impl ServiceOperation {
    fn grant(self) -> Grant {
        match self {
            Self::Evaluate(source) => Grant::new("guard_message", evaluation_action(source)),
            Self::ContextEvaluate => Grant::new("guard_context", "evaluate"),
            Self::AdmissionTrustBundleRead => Grant::new("guard_admission", "trust_bundle_read"),
            Self::AdmissionConsume => Grant::new("guard_admission", "consume"),
            Self::MonitoringSnapshotRead => Grant::new("monitoring.snapshot", "read"),
            Self::MonitoringMetricsRead => Grant::new("monitoring.metrics", "read"),
            Self::PermissionUsageRead => Grant::new("permission_usage", "read"),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct HumanPrincipal {
    pub tenant_id: String,
    pub user_id: String,
    pub role_key: String,
    pub organization_id: String,
    pub authorization_revision: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ServicePrincipal {
    pub tenant_id: String,
    pub application_key: String,
    pub authorization_revision: String,
    pub grant_count: usize,
}

#[derive(Debug, thiserror::Error)]
pub enum AuthorizationError {
    #[error("credential is invalid")]
    Invalid,
    #[error("principal is forbidden")]
    Forbidden,
    #[error("identity authority is unavailable")]
    Unavailable,
}

pub struct Authenticator {
    identity: IdentityClient,
    service_tokens: ServiceTokenVerifier,
}

impl Authenticator {
    pub fn open(
        identity_endpoint: Url,
        identity_issuer: String,
        trust_bundle: &Path,
        development_http_hosts: HashSet<String>,
    ) -> Result<Self> {
        Ok(Self {
            identity: IdentityClient::open(identity_endpoint, development_http_hosts)?,
            service_tokens: ServiceTokenVerifier::load(identity_issuer, trust_bundle)?,
        })
    }

    pub async fn authorize_human(
        &self,
        bearer_token: &str,
        operation: HumanOperation,
    ) -> std::result::Result<HumanPrincipal, AuthorizationError> {
        self.authorize_human_with_audiences(bearer_token, operation, &[SERVICE_AUDIENCE])
            .await
    }

    pub async fn authorize_delegated_human(
        &self,
        bearer_token: &str,
        operation: HumanOperation,
        caller_application_key: &str,
    ) -> std::result::Result<HumanPrincipal, AuthorizationError> {
        self.authorize_human_with_audiences(
            bearer_token,
            operation,
            &[SERVICE_AUDIENCE, caller_application_key],
        )
        .await
    }

    async fn authorize_human_with_audiences(
        &self,
        bearer_token: &str,
        operation: HumanOperation,
        allowed_audiences: &[&str],
    ) -> std::result::Result<HumanPrincipal, AuthorizationError> {
        let principal = self
            .identity
            .authorize(bearer_token, operation.permission(), allowed_audiences)
            .await?;
        if operation.requires_reauthorization() {
            self.identity
                .reauthorize(bearer_token, operation.permission(), &principal)
                .await?;
        }
        Ok(principal)
    }

    pub fn authorize_service(
        &self,
        bearer_token: &str,
        operation: ServiceOperation,
    ) -> std::result::Result<ServicePrincipal, AuthorizationError> {
        self.service_tokens.verify(bearer_token, operation.grant())
    }
}

#[derive(Debug, Clone, Copy)]
pub(crate) struct Permission {
    pub(crate) resource: &'static str,
    pub(crate) action: &'static str,
}

impl Permission {
    pub(super) const fn new(resource: &'static str, action: &'static str) -> Self {
        Self { resource, action }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct Grant {
    pub(super) resource: String,
    pub(super) action: String,
}

impl Grant {
    pub(super) fn new(resource: &str, action: &str) -> Self {
        Self {
            resource: resource.to_owned(),
            action: action.to_owned(),
        }
    }

    pub(super) fn valid(&self) -> bool {
        valid_capability_segment(&self.resource) && valid_capability_segment(&self.action)
    }
}

pub(crate) fn validate_identity_endpoint(
    endpoint: &Url,
    development_http_hosts: &HashSet<String>,
) -> Result<()> {
    ensure!(
        endpoint.username().is_empty()
            && endpoint.password().is_none()
            && endpoint.query().is_none()
            && endpoint.fragment().is_none(),
        "Identity endpoint must not contain credentials, query, or fragment"
    );
    let host = endpoint
        .host_str()
        .ok_or_else(|| anyhow::anyhow!("Identity endpoint host is required"))?;
    let development_host = development_http_hosts.contains(host);
    match endpoint.scheme() {
        "https" if !network_policy::loopback_host(host) || development_host => {}
        "http" if development_host => {}
        _ => bail!("Identity endpoint must use HTTPS outside explicit development hosts"),
    }
    network_policy::validate_endpoint_address(endpoint, development_host)?;
    Ok(())
}

pub(super) fn deserialize_null_default<'de, D, T>(deserializer: D) -> Result<T, D::Error>
where
    T: Default + Deserialize<'de>,
    D: serde::Deserializer<'de>,
{
    Option::<T>::deserialize(deserializer).map(Option::unwrap_or_default)
}

pub(super) fn validate_bearer_value(value: &str) -> std::result::Result<(), AuthorizationError> {
    if value.is_empty()
        || value != value.trim()
        || value.len() > MAX_SERVICE_TOKEN_BYTES
        || value.bytes().any(|byte| byte.is_ascii_whitespace())
    {
        return Err(AuthorizationError::Invalid);
    }
    Ok(())
}

pub(super) fn evaluation_action(source: MessageSource) -> &'static str {
    match source {
        MessageSource::Desktop => "evaluate_desktop",
        MessageSource::Web => "evaluate_web",
        MessageSource::Mobile => "evaluate_mobile",
        MessageSource::Agent => "evaluate_agent",
        MessageSource::Automation => "evaluate_automation",
        MessageSource::Integration => "evaluate_integration",
        MessageSource::Api => "evaluate_api",
    }
}

pub(super) fn valid_identifier(value: &str, maximum: usize) -> bool {
    let bytes = value.as_bytes();
    !bytes.is_empty()
        && bytes.len() <= maximum
        && bytes[0].is_ascii_alphanumeric()
        && bytes
            .iter()
            .all(|byte| byte.is_ascii_alphanumeric() || b"._:-".contains(byte))
}

pub(super) fn valid_capability_segment(value: &str) -> bool {
    let bytes = value.as_bytes();
    !bytes.is_empty()
        && bytes.len() <= 128
        && bytes[0].is_ascii_lowercase()
        && bytes.iter().all(|byte| {
            byte.is_ascii_lowercase() || byte.is_ascii_digit() || b"_.:-".contains(byte)
        })
}
