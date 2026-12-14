mod evaluation;
mod releases;
mod review;
#[cfg(test)]
mod tests;

use crate::{
    contract::AdmissionTrustBundle,
    error::{AppError, AppResult},
    monitoring::{self, GuardMonitoring, ObservationEnvelope, ProtocolDescriptor},
    risk_backend::RiskBackends,
    signer::Signer,
    store::{GuardRepository, Store},
};
use serde::Serialize;
use sha2::{Digest, Sha256};
use std::sync::Arc;
use std::time::{SystemTime, UNIX_EPOCH};

pub struct ManagementCommand {
    pub endpoint_policy: String,
    pub idempotency_key: String,
    pub authorization_revision: String,
    pub expected_revision: Option<i64>,
}

pub struct Service {
    store: Arc<dyn GuardRepository>,
    signer: Signer,
    risk_backends: RiskBackends,
    monitoring: GuardMonitoring,
}

impl Service {
    pub fn new(store: Store, signer: Signer, risk_backends: RiskBackends) -> Self {
        Self::with_repository(Arc::new(store), signer, risk_backends)
    }

    pub fn with_repository(
        store: Arc<dyn GuardRepository>,
        signer: Signer,
        risk_backends: RiskBackends,
    ) -> Self {
        let monitoring = GuardMonitoring::new(risk_backends.monitoring_profile());
        Self {
            store,
            signer,
            risk_backends,
            monitoring,
        }
    }

    pub async fn ready(&self) -> AppResult<()> {
        self.store.ready().await.map_err(AppError::internal)
    }

    pub fn admission_trust_bundle(&self) -> AdmissionTrustBundle {
        self.signer.trust_bundle()
    }

    pub fn monitoring_descriptor(&self) -> ProtocolDescriptor {
        self.monitoring.descriptor()
    }

    pub async fn monitoring_snapshot(&self, tenant_id: &str) -> ObservationEnvelope {
        let observed_at = now_millis();
        let durable = self
            .store
            .monitoring_snapshot(tenant_id, observed_at)
            .await
            .map_err(|_| ());
        self.monitoring.snapshot(tenant_id, durable, observed_at)
    }

    pub async fn monitoring_installation_snapshot(&self) -> ObservationEnvelope {
        let observed_at = now_millis();
        let durable = self
            .store
            .monitoring_installation_snapshot(observed_at)
            .await
            .map_err(|_| ());
        self.monitoring.installation_snapshot(durable, observed_at)
    }

    pub async fn metrics(&self) -> String {
        monitoring::write_openmetrics(&self.monitoring_installation_snapshot().await)
    }
}

pub(super) fn fingerprint<T: Serialize>(value: &T) -> anyhow::Result<String> {
    Ok(hex::encode(Sha256::digest(serde_json::to_vec(value)?)))
}

pub(super) fn digest(value: &str) -> String {
    hex::encode(Sha256::digest(value.as_bytes()))
}

pub(super) fn valid_digest(value: &str) -> bool {
    value.len() == 64 && value.bytes().all(|value| value.is_ascii_hexdigit())
}

pub(super) fn valid_identifier(value: &str, maximum: usize) -> bool {
    !value.is_empty()
        && value.len() <= maximum
        && !value
            .chars()
            .any(|value| matches!(value, '\r' | '\n' | '\0'))
}

pub(super) fn new_id(prefix: &str) -> anyhow::Result<String> {
    let mut bytes = [0_u8; 16];
    getrandom::fill(&mut bytes)?;
    Ok(format!("{prefix}_{}", hex::encode(bytes)))
}

pub(super) fn now_millis() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .expect("system clock must follow Unix epoch")
        .as_millis() as i64
}
