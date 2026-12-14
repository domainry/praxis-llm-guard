use super::{MAX_EVENTS_PER_TENANT, MAX_TENANT_BUCKETS, WINDOW_MILLIS};
use crate::risk_backend::{BackendKind, BackendObservation};
use sha2::{Digest, Sha256};
use std::collections::{HashMap, VecDeque};

#[derive(Clone, Copy)]
pub(super) enum EventKind {
    Admission { good: bool, fail_closed: bool },
    Backend(BackendObservation),
}

#[derive(Clone, Copy)]
pub(super) struct Event {
    observed_at: i64,
    kind: EventKind,
}

impl Event {
    pub(super) const fn new(observed_at: i64, kind: EventKind) -> Self {
        Self { observed_at, kind }
    }
}

#[derive(Default)]
pub(super) struct TenantState {
    last_seen: i64,
    events: VecDeque<Event>,
}

impl TenantState {
    #[cfg(test)]
    pub(super) fn event_count(&self) -> usize {
        self.events.len()
    }
}

#[derive(Default)]
pub(super) struct MonitoringState {
    tenants: HashMap<[u8; 32], TenantState>,
}

impl MonitoringState {
    pub(super) fn record(&mut self, tenant_id: &str, event: Event) {
        let tenant_id = tenant_id.trim();
        if tenant_id.is_empty() || event.observed_at <= 0 {
            return;
        }
        let digest = tenant_digest(tenant_id);
        let cutoff = event.observed_at.saturating_sub(WINDOW_MILLIS);
        prune_buckets(&mut self.tenants, cutoff);
        if !self.tenants.contains_key(&digest) && self.tenants.len() >= MAX_TENANT_BUCKETS {
            evict_oldest_tenant(&mut self.tenants);
        }
        let tenant = self.tenants.entry(digest).or_default();
        tenant.last_seen = tenant.last_seen.max(event.observed_at);
        while tenant.events.len() >= MAX_EVENTS_PER_TENANT {
            tenant.events.pop_front();
        }
        tenant.events.push_back(event);
    }

    pub(super) fn runtime_facts(&mut self, tenant_id: &str, observed_at: i64) -> RuntimeFacts {
        let tenant_id = tenant_id.trim();
        if tenant_id.is_empty() || observed_at <= 0 {
            return RuntimeFacts::default();
        }
        let digest = tenant_digest(tenant_id);
        let cutoff = observed_at.saturating_sub(WINDOW_MILLIS);
        prune_buckets(&mut self.tenants, cutoff);
        let Some(tenant) = self.tenants.get(&digest) else {
            return RuntimeFacts::default();
        };
        let mut facts = RuntimeFacts::default();
        collect_events(&mut facts, &tenant.events, observed_at);
        facts
    }

    pub(super) fn installation_runtime_facts(&mut self, observed_at: i64) -> RuntimeFacts {
        if observed_at <= 0 {
            return RuntimeFacts::default();
        }
        let cutoff = observed_at.saturating_sub(WINDOW_MILLIS);
        prune_buckets(&mut self.tenants, cutoff);
        let mut facts = RuntimeFacts::default();
        for tenant in self.tenants.values() {
            collect_events(&mut facts, &tenant.events, observed_at);
        }
        facts
    }

    #[cfg(test)]
    pub(super) fn tenants(&self) -> &HashMap<[u8; 32], TenantState> {
        &self.tenants
    }
}

pub(super) fn tenant_digest(tenant_id: &str) -> [u8; 32] {
    Sha256::digest(format!(
        "praxis-llm-guard-monitoring-tenant-v1\0{tenant_id}"
    ))
    .into()
}

fn prune_buckets(buckets: &mut HashMap<[u8; 32], TenantState>, cutoff: i64) {
    buckets.retain(|_, tenant| {
        tenant.events.retain(|event| event.observed_at >= cutoff);
        !tenant.events.is_empty()
    });
}

fn evict_oldest_tenant(buckets: &mut HashMap<[u8; 32], TenantState>) {
    let oldest = buckets
        .iter()
        .min_by_key(|(_, tenant)| tenant.last_seen)
        .map(|(digest, _)| *digest);
    if let Some(digest) = oldest {
        buckets.remove(&digest);
    }
}

fn collect_events(facts: &mut RuntimeFacts, events: &VecDeque<Event>, observed_at: i64) {
    for event in events {
        if event.observed_at > observed_at {
            continue;
        }
        match event.kind {
            EventKind::Admission { good, fail_closed } => {
                facts.admission.record(good);
                facts.fail_closed.record(!fail_closed);
            }
            EventKind::Backend(observation) => facts.backend_mut(observation.kind).record(
                observation.success,
                observation.latency_millis,
                event.observed_at,
            ),
        }
    }
}

#[derive(Clone, Copy, Default)]
pub(super) struct OutcomeFacts {
    pub(super) total: u64,
    pub(super) good: u64,
    pub(super) bad: u64,
}

impl OutcomeFacts {
    fn record(&mut self, good: bool) {
        self.total = self.total.saturating_add(1);
        if good {
            self.good = self.good.saturating_add(1);
        } else {
            self.bad = self.bad.saturating_add(1);
        }
    }
}

#[derive(Clone, Copy, Default)]
pub(super) struct BackendFacts {
    pub(super) total: u64,
    pub(super) failures: u64,
    pub(super) latency_millis: u64,
    pub(super) latest_at: i64,
    pub(super) latest_success: bool,
}

impl BackendFacts {
    fn record(&mut self, success: bool, latency_millis: u64, observed_at: i64) {
        self.total = self.total.saturating_add(1);
        if !success {
            self.failures = self.failures.saturating_add(1);
        }
        self.latency_millis = self.latency_millis.saturating_add(latency_millis);
        if observed_at > self.latest_at {
            self.latest_at = observed_at;
            self.latest_success = success;
        } else if observed_at == self.latest_at {
            self.latest_success &= success;
        }
    }
}

#[derive(Default)]
pub(super) struct RuntimeFacts {
    pub(super) admission: OutcomeFacts,
    pub(super) fail_closed: OutcomeFacts,
    pub(super) classifier: BackendFacts,
    pub(super) safety_model: BackendFacts,
}

impl RuntimeFacts {
    fn backend_mut(&mut self, kind: BackendKind) -> &mut BackendFacts {
        match kind {
            BackendKind::Classifier => &mut self.classifier,
            BackendKind::SafetyModel => &mut self.safety_model,
        }
    }
}
