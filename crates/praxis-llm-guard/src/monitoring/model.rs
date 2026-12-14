use super::{
    CONTRACT_VERSION, DEPENDENCY_KEYS, MODULE, OWNER, PROTOCOL_VERSION, QUEUE_KEYS, RUNTIME_ID,
    SLO_KEYS,
};
use serde::Serialize;
use sha2::{Digest, Sha256};
use time::{OffsetDateTime, format_description::well_known::Rfc3339};

#[derive(Serialize)]
pub struct ProtocolDescriptor {
    protocol_version: &'static str,
    mode: &'static str,
    capabilities: [&'static str; 1],
}

impl ProtocolDescriptor {
    pub(super) const fn saas() -> Self {
        Self {
            protocol_version: PROTOCOL_VERSION,
            mode: "saas",
            capabilities: ["snapshot"],
        }
    }
}

#[derive(Clone, Serialize)]
pub(super) struct OwnerDescriptor {
    contract_version: &'static str,
    schema_hash: String,
    owner: &'static str,
    module: &'static str,
    service: &'static str,
    topology: &'static str,
    freshness_seconds: i64,
    capacity_keys: [&'static str; 0],
    queue_keys: [&'static str; 2],
    dependency_keys: [&'static str; 3],
    slo_keys: [&'static str; 2],
    control_keys: [&'static str; 0],
}

impl OwnerDescriptor {
    #[cfg(test)]
    pub(super) fn schema_hash(&self) -> &str {
        &self.schema_hash
    }
}

#[derive(Serialize)]
struct DescriptorSchema<'a> {
    contract_version: &'static str,
    owner: &'static str,
    module: &'static str,
    service: &'static str,
    topology: &'static str,
    freshness_seconds: i64,
    capacity_keys: &'a [&'static str; 0],
    queue_keys: &'a [&'static str; 2],
    dependency_keys: &'a [&'static str; 3],
    slo_keys: &'a [&'static str; 2],
    control_keys: &'a [&'static str; 0],
}

pub(super) fn owner_descriptor() -> OwnerDescriptor {
    let mut descriptor = OwnerDescriptor {
        contract_version: CONTRACT_VERSION,
        schema_hash: String::new(),
        owner: OWNER,
        module: MODULE,
        service: MODULE,
        topology: "saas",
        freshness_seconds: 30,
        capacity_keys: [],
        queue_keys: QUEUE_KEYS,
        dependency_keys: DEPENDENCY_KEYS,
        slo_keys: SLO_KEYS,
        control_keys: [],
    };
    let payload = serde_json::to_vec(&DescriptorSchema {
        contract_version: descriptor.contract_version,
        owner: descriptor.owner,
        module: descriptor.module,
        service: descriptor.service,
        topology: descriptor.topology,
        freshness_seconds: descriptor.freshness_seconds,
        capacity_keys: &descriptor.capacity_keys,
        queue_keys: &descriptor.queue_keys,
        dependency_keys: &descriptor.dependency_keys,
        slo_keys: &descriptor.slo_keys,
        control_keys: &descriptor.control_keys,
    })
    .expect("Monitoring descriptor is serializable");
    descriptor.schema_hash = hex::encode(Sha256::digest(payload));
    descriptor
}

#[derive(Serialize)]
pub struct ObservationEnvelope {
    contract_version: &'static str,
    observed_at: String,
    runtime_id: &'static str,
    identity: Identity,
    owners: [OwnerObservation; 1],
    collection_errors: [CollectionError; 0],
}

impl ObservationEnvelope {
    pub(super) fn new(observed_at: String, identity: Identity, owner: OwnerObservation) -> Self {
        Self {
            contract_version: CONTRACT_VERSION,
            observed_at,
            runtime_id: RUNTIME_ID,
            identity,
            owners: [owner],
            collection_errors: [],
        }
    }

    pub(super) fn owner(&self) -> &OwnerObservation {
        &self.owners[0]
    }
}

#[derive(Serialize)]
pub(super) struct Identity {
    service_name: &'static str,
    service_version: &'static str,
}

impl Identity {
    pub(super) const fn current() -> Self {
        Self {
            service_name: MODULE,
            service_version: env!("CARGO_PKG_VERSION"),
        }
    }
}

#[derive(Serialize)]
struct CollectionError {
    owner: &'static str,
    code: &'static str,
}

#[derive(Serialize)]
pub(super) struct OwnerObservation {
    descriptor: OwnerDescriptor,
    observed_at: String,
    pub(super) status: OwnerStatus,
    capacities: [CapacityObservation; 0],
    pub(super) queues: [QueueObservation; 2],
    pub(super) dependencies: [DependencyObservation; 3],
    pub(super) slo_inputs: [SloInput; 2],
    controls: [ControlDescriptor; 0],
}

impl OwnerObservation {
    pub(super) fn new(
        descriptor: OwnerDescriptor,
        observed_at: String,
        status: OwnerStatus,
        queues: [QueueObservation; 2],
        dependencies: [DependencyObservation; 3],
        slo_inputs: [SloInput; 2],
    ) -> Self {
        Self {
            descriptor,
            observed_at,
            status,
            capacities: [],
            queues,
            dependencies,
            slo_inputs,
            controls: [],
        }
    }
}

#[derive(Clone, Copy, Serialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
#[allow(dead_code)]
pub(super) enum CapacityState {
    Normal,
    Warning,
    Critical,
    Exhausted,
    Unknown,
}

#[derive(Serialize)]
pub(super) struct CapacityObservation {
    pub(super) key: &'static str,
    pub(super) owner: &'static str,
    pub(super) resource_kind: &'static str,
    pub(super) meta: SignalMeta,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) current: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) configured_limit: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) effective_limit: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) reserved: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) headroom: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) utilization_ratio: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) arrival_rate: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) completion_rate: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) net_growth_rate: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) drain_eta_seconds: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) exhaustion_eta_seconds: Option<f64>,
    pub(super) state: CapacityState,
    pub(super) threshold_profile: &'static str,
}

#[derive(Serialize)]
struct ControlDescriptor;

#[derive(Clone, Copy, Serialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub(super) enum OwnerStatus {
    Healthy,
    Degraded,
    Unavailable,
}

#[derive(Clone, Copy, Serialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub(super) enum Availability {
    Available,
    Unknown,
    Stale,
    NotConfigured,
}

impl Availability {
    pub(super) const fn as_str(self) -> &'static str {
        match self {
            Self::Available => "available",
            Self::Unknown => "unknown",
            Self::Stale => "stale",
            Self::NotConfigured => "not_configured",
        }
    }
}

#[derive(Serialize)]
pub(super) struct SignalMeta {
    pub(super) availability: Availability,
    known: bool,
    pub(super) stale: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    observed_at: Option<String>,
    source: &'static str,
    unit: &'static str,
    #[serde(skip_serializing_if = "is_zero")]
    window_seconds: i64,
    #[serde(skip_serializing_if = "Option::is_none")]
    error_code: Option<&'static str>,
}

impl SignalMeta {
    pub(super) fn available(
        observed_at: i64,
        source: &'static str,
        unit: &'static str,
        window_seconds: i64,
    ) -> Self {
        Self {
            availability: Availability::Available,
            known: true,
            stale: false,
            observed_at: Some(timestamp(observed_at)),
            source,
            unit,
            window_seconds,
            error_code: None,
        }
    }

    pub(super) fn stale(
        observed_at: i64,
        source: &'static str,
        unit: &'static str,
        window_seconds: i64,
    ) -> Self {
        Self {
            availability: Availability::Stale,
            known: true,
            stale: true,
            observed_at: Some(timestamp(observed_at)),
            source,
            unit,
            window_seconds,
            error_code: None,
        }
    }

    pub(super) const fn unknown(
        source: &'static str,
        unit: &'static str,
        error_code: &'static str,
    ) -> Self {
        Self {
            availability: Availability::Unknown,
            known: false,
            stale: false,
            observed_at: None,
            source,
            unit,
            window_seconds: 0,
            error_code: Some(error_code),
        }
    }

    pub(super) const fn not_configured(source: &'static str, unit: &'static str) -> Self {
        Self {
            availability: Availability::NotConfigured,
            known: false,
            stale: false,
            observed_at: None,
            source,
            unit,
            window_seconds: 0,
            error_code: None,
        }
    }
}

#[derive(Serialize)]
pub(super) struct QueueObservation {
    pub(super) key: &'static str,
    pub(super) owner: &'static str,
    pub(super) meta: SignalMeta,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) depth: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) oldest_age_seconds: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) arrival_rate: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) completion_rate: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) drain_eta_seconds: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) worker_capacity: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) retry_count: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) dead_letter_count: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) capacity_key: Option<&'static str>,
    pub(super) state: QueueState,
}

#[derive(Clone, Copy, Serialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub(super) enum QueueState {
    Converging,
    Stable,
    Growing,
    NotConverging,
    Unknown,
}

impl QueueState {
    pub(super) const fn as_str(self) -> &'static str {
        match self {
            Self::Converging => "converging",
            Self::Stable => "stable",
            Self::Growing => "growing",
            Self::NotConverging => "not_converging",
            Self::Unknown => "unknown",
        }
    }
}

#[derive(Serialize)]
pub(super) struct DependencyObservation {
    pub(super) key: &'static str,
    pub(super) owner: &'static str,
    pub(super) kind: &'static str,
    pub(super) required: bool,
    pub(super) meta: SignalMeta,
    pub(super) state: DependencyState,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) latency_seconds: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) error_ratio: Option<f64>,
}

#[derive(Clone, Copy, Serialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub(super) enum DependencyState {
    Available,
    Degraded,
    Unavailable,
    Unknown,
    NotConfigured,
}

impl DependencyState {
    pub(super) const fn as_str(self) -> &'static str {
        match self {
            Self::Available => "available",
            Self::Degraded => "degraded",
            Self::Unavailable => "unavailable",
            Self::Unknown => "unknown",
            Self::NotConfigured => "not_configured",
        }
    }
}

#[derive(Serialize)]
pub(super) struct SloInput {
    pub(super) key: &'static str,
    pub(super) owner: &'static str,
    pub(super) meta: SignalMeta,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) objective: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) total: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) good: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub(super) bad: Option<f64>,
}

pub(super) fn timestamp(milliseconds: i64) -> String {
    let Ok(value) = OffsetDateTime::from_unix_timestamp_nanos(i128::from(milliseconds) * 1_000_000)
    else {
        return "1970-01-01T00:00:00Z".to_owned();
    };
    value
        .format(&Rfc3339)
        .unwrap_or_else(|_| "1970-01-01T00:00:00Z".to_owned())
}

const fn is_zero(value: &i64) -> bool {
    *value == 0
}
