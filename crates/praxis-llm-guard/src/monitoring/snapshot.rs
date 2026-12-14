use super::{
    DEPENDENCY_FRESHNESS_MILLIS, DEPENDENCY_KEYS, OWNER, QUEUE_KEYS, SLO_KEYS, WINDOW_SECONDS,
    model::{
        DependencyObservation, DependencyState, OwnerStatus, QueueObservation, QueueState,
        SignalMeta, SloInput,
    },
    state::{BackendFacts, OutcomeFacts, RuntimeFacts},
};
use crate::{risk_backend::MonitoringProfile, store::MonitoringSnapshot};

pub(super) fn queue_observations(
    durable: Option<&MonitoringSnapshot>,
    observed_at: i64,
) -> [QueueObservation; 2] {
    let classification = QueueObservation {
        key: QUEUE_KEYS[0],
        owner: OWNER,
        meta: SignalMeta::not_configured("guard_runtime", "requests"),
        depth: None,
        oldest_age_seconds: None,
        arrival_rate: None,
        completion_rate: None,
        drain_eta_seconds: None,
        worker_capacity: None,
        retry_count: None,
        dead_letter_count: None,
        capacity_key: None,
        state: QueueState::Unknown,
    };
    let review = match durable {
        Some(facts) => {
            let arrivals = facts.arrivals as f64 / WINDOW_SECONDS as f64;
            let completions = facts.completions as f64 / WINDOW_SECONDS as f64;
            let oldest_age_seconds = facts
                .oldest_pending_at
                .map(|oldest| observed_at.saturating_sub(oldest).max(0) as f64 / 1_000.0);
            let state = if facts.depth == 0 {
                QueueState::Stable
            } else if completions > arrivals {
                QueueState::Converging
            } else if arrivals > completions {
                QueueState::Growing
            } else if completions == 0.0 {
                QueueState::NotConverging
            } else {
                QueueState::Stable
            };
            let drain_eta_seconds = (facts.depth > 0 && completions > arrivals)
                .then(|| facts.depth as f64 / (completions - arrivals));
            QueueObservation {
                key: QUEUE_KEYS[1],
                owner: OWNER,
                meta: SignalMeta::available(
                    observed_at,
                    "guard_database",
                    "findings",
                    WINDOW_SECONDS,
                ),
                depth: Some(facts.depth as f64),
                oldest_age_seconds,
                arrival_rate: Some(arrivals),
                completion_rate: Some(completions),
                drain_eta_seconds,
                worker_capacity: None,
                retry_count: None,
                dead_letter_count: None,
                capacity_key: None,
                state,
            }
        }
        None => QueueObservation {
            key: QUEUE_KEYS[1],
            owner: OWNER,
            meta: SignalMeta::unknown("guard_database", "findings", "database_unavailable"),
            depth: None,
            oldest_age_seconds: None,
            arrival_rate: None,
            completion_rate: None,
            drain_eta_seconds: None,
            worker_capacity: None,
            retry_count: None,
            dead_letter_count: None,
            capacity_key: None,
            state: QueueState::Unknown,
        },
    };
    [classification, review]
}

pub(super) fn dependency_observations(
    profile: MonitoringProfile,
    facts: &RuntimeFacts,
    database_available: bool,
    observed_at: i64,
) -> [DependencyObservation; 3] {
    [
        backend_dependency(
            DEPENDENCY_KEYS[0],
            "classification_model",
            profile.classifier_required,
            facts.classifier,
            observed_at,
        ),
        database_dependency(database_available, observed_at),
        backend_dependency(
            DEPENDENCY_KEYS[2],
            "safety_model",
            profile.safety_model_required,
            facts.safety_model,
            observed_at,
        ),
    ]
}

fn backend_dependency(
    key: &'static str,
    kind: &'static str,
    required: Option<bool>,
    facts: BackendFacts,
    observed_at: i64,
) -> DependencyObservation {
    let Some(required) = required else {
        return DependencyObservation {
            key,
            owner: OWNER,
            kind,
            required: false,
            meta: SignalMeta::not_configured("guard_risk_backend", "requests"),
            state: DependencyState::NotConfigured,
            latency_seconds: None,
            error_ratio: None,
        };
    };
    if facts.total == 0 {
        return DependencyObservation {
            key,
            owner: OWNER,
            kind,
            required,
            meta: SignalMeta::unknown("guard_risk_backend", "requests", "no_observation"),
            state: DependencyState::Unknown,
            latency_seconds: None,
            error_ratio: None,
        };
    }
    let error_ratio = facts.failures as f64 / facts.total as f64;
    let stale = observed_at.saturating_sub(facts.latest_at) > DEPENDENCY_FRESHNESS_MILLIS;
    let state = if facts.failures == 0 {
        DependencyState::Available
    } else if required && !facts.latest_success {
        DependencyState::Unavailable
    } else {
        DependencyState::Degraded
    };
    DependencyObservation {
        key,
        owner: OWNER,
        kind,
        required,
        meta: if stale {
            SignalMeta::stale(
                facts.latest_at,
                "guard_risk_backend",
                "requests",
                WINDOW_SECONDS,
            )
        } else {
            SignalMeta::available(
                facts.latest_at,
                "guard_risk_backend",
                "requests",
                WINDOW_SECONDS,
            )
        },
        state,
        latency_seconds: Some(facts.latency_millis as f64 / facts.total as f64 / 1_000.0),
        error_ratio: Some(error_ratio),
    }
}

fn database_dependency(available: bool, observed_at: i64) -> DependencyObservation {
    DependencyObservation {
        key: DEPENDENCY_KEYS[1],
        owner: OWNER,
        kind: "guard_database",
        required: true,
        meta: SignalMeta::available(observed_at, "guard_database_probe", "availability", 0),
        state: if available {
            DependencyState::Available
        } else {
            DependencyState::Unavailable
        },
        latency_seconds: None,
        error_ratio: Some(if available { 0.0 } else { 1.0 }),
    }
}

pub(super) fn slo_observations(facts: &RuntimeFacts, observed_at: i64) -> [SloInput; 2] {
    [
        slo(
            SLO_KEYS[0],
            facts.admission,
            "guard_admission_outcomes",
            observed_at,
            0.99,
        ),
        slo(
            SLO_KEYS[1],
            facts.fail_closed,
            "guard_fail_closed_outcomes",
            observed_at,
            1.0,
        ),
    ]
}

fn slo(
    key: &'static str,
    facts: OutcomeFacts,
    source: &'static str,
    observed_at: i64,
    objective: f64,
) -> SloInput {
    SloInput {
        key,
        owner: OWNER,
        meta: SignalMeta::available(observed_at, source, "events", WINDOW_SECONDS),
        objective: Some(objective),
        total: Some(facts.total as f64),
        good: Some(facts.good as f64),
        bad: Some(facts.bad as f64),
    }
}

pub(super) fn owner_status(
    queues: &[QueueObservation; 2],
    dependencies: &[DependencyObservation; 3],
    slo_inputs: &[SloInput; 2],
) -> OwnerStatus {
    if dependencies
        .iter()
        .any(|dependency| dependency.required && dependency.state == DependencyState::Unavailable)
    {
        return OwnerStatus::Unavailable;
    }
    if dependencies.iter().any(|dependency| {
        matches!(
            dependency.state,
            DependencyState::Unknown | DependencyState::Degraded
        ) || dependency.meta.stale
    }) || queues
        .iter()
        .any(|queue| matches!(queue.state, QueueState::Growing | QueueState::NotConverging))
        || slo_inputs
            .iter()
            .any(|input| input.bad.is_some_and(|bad| bad > 0.0))
    {
        return OwnerStatus::Degraded;
    }
    OwnerStatus::Healthy
}
