mod model;
mod openmetrics;
mod snapshot;
mod state;
#[cfg(test)]
mod tests;

pub use model::{ObservationEnvelope, ProtocolDescriptor};
pub use openmetrics::write_openmetrics;

use crate::{
    risk_backend::{BackendObservation, MonitoringProfile},
    store::MonitoringSnapshot,
};
use model::{Identity, OwnerObservation, owner_descriptor, timestamp};
use snapshot::{dependency_observations, owner_status, queue_observations, slo_observations};
use state::{Event, EventKind, MonitoringState, RuntimeFacts};
use std::sync::Mutex;

pub const DESCRIPTOR_PATH: &str = "/internal/monitoring/v2/descriptor";
pub const SNAPSHOT_PATH: &str = "/internal/monitoring/v2/snapshot";
pub const METRICS_PATH: &str = "/metrics";

pub(super) const CONTRACT_VERSION: &str = "domainry-monitoring-observation-v2";
pub(super) const PROTOCOL_VERSION: &str = "domainry-monitoring-protocol-v2";
pub(super) const OWNER: &str = "guard";
pub(super) const MODULE: &str = "praxis_llm_guard";
pub(super) const RUNTIME_ID: &str = "praxis_llm_guard";
pub(super) const WINDOW_MILLIS: i64 = 5 * 60 * 1_000;
pub(super) const WINDOW_SECONDS: i64 = WINDOW_MILLIS / 1_000;
pub(super) const DEPENDENCY_FRESHNESS_MILLIS: i64 = 90 * 1_000;
pub(super) const MAX_EVENTS_PER_TENANT: usize = 4_096;
pub(super) const MAX_TENANT_BUCKETS: usize = 256;

pub(super) const QUEUE_KEYS: [&str; 2] = ["guard.classification_queue", "guard.review_queue"];
pub(super) const DEPENDENCY_KEYS: [&str; 3] =
    ["guard.classifier", "guard.database", "guard.safety_model"];
pub(super) const SLO_KEYS: [&str; 2] = ["guard.admission", "guard.fail_closed"];

pub struct GuardMonitoring {
    profile: MonitoringProfile,
    state: Mutex<MonitoringState>,
}

impl GuardMonitoring {
    pub fn new(profile: MonitoringProfile) -> Self {
        Self {
            profile,
            state: Mutex::new(MonitoringState::default()),
        }
    }

    pub fn descriptor(&self) -> ProtocolDescriptor {
        ProtocolDescriptor::saas()
    }

    pub fn record_admission(
        &self,
        tenant_id: &str,
        good: bool,
        fail_closed: bool,
        observed_at: i64,
    ) {
        self.record(
            tenant_id,
            Event::new(observed_at, EventKind::Admission { good, fail_closed }),
        );
    }

    pub fn record_backends(
        &self,
        tenant_id: &str,
        observations: &[BackendObservation],
        observed_at: i64,
    ) {
        for observation in observations {
            self.record(
                tenant_id,
                Event::new(observed_at, EventKind::Backend(*observation)),
            );
        }
    }

    pub fn snapshot(
        &self,
        tenant_id: &str,
        durable: Result<MonitoringSnapshot, ()>,
        observed_at: i64,
    ) -> ObservationEnvelope {
        let facts = self.lock_state().runtime_facts(tenant_id, observed_at);
        self.observation(facts, durable, observed_at)
    }

    pub fn installation_snapshot(
        &self,
        durable: Result<MonitoringSnapshot, ()>,
        observed_at: i64,
    ) -> ObservationEnvelope {
        let facts = self.lock_state().installation_runtime_facts(observed_at);
        self.observation(facts, durable, observed_at)
    }

    fn observation(
        &self,
        facts: RuntimeFacts,
        durable: Result<MonitoringSnapshot, ()>,
        observed_at: i64,
    ) -> ObservationEnvelope {
        let queues = queue_observations(durable.as_ref().ok(), observed_at);
        let dependencies =
            dependency_observations(self.profile, &facts, durable.is_ok(), observed_at);
        let slo_inputs = slo_observations(&facts, observed_at);
        let status = owner_status(&queues, &dependencies, &slo_inputs);
        let timestamp = timestamp(observed_at);
        ObservationEnvelope::new(
            timestamp.clone(),
            Identity::current(),
            OwnerObservation::new(
                owner_descriptor(),
                timestamp,
                status,
                queues,
                dependencies,
                slo_inputs,
            ),
        )
    }

    fn record(&self, tenant_id: &str, event: Event) {
        self.lock_state().record(tenant_id, event);
    }

    fn lock_state(&self) -> std::sync::MutexGuard<'_, MonitoringState> {
        self.state
            .lock()
            .unwrap_or_else(|poisoned| poisoned.into_inner())
    }
}
