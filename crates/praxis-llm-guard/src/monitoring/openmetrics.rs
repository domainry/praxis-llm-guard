use super::{
    MODULE, OWNER,
    model::{Availability, ObservationEnvelope, OwnerStatus},
};
use std::fmt::Write;

pub fn write_openmetrics(snapshot: &ObservationEnvelope) -> String {
    let owner = snapshot.owner();
    let mut output = String::new();
    for (name, help) in [
        (
            "domainry_owner_status",
            "Domainry owner status (healthy=0, degraded=1, unavailable=2, unknown=3).",
        ),
        (
            "domainry_owner_signal_availability",
            "Availability of one source-owned signal.",
        ),
        (
            "domainry_owner_queue_state",
            "Current bounded state of one source-owned queue.",
        ),
        (
            "domainry_owner_queue_depth",
            "Current source-owned queue depth.",
        ),
        (
            "domainry_owner_queue_oldest_age_seconds",
            "Oldest queued work age.",
        ),
        (
            "domainry_owner_queue_arrival_rate",
            "Source-owned queue arrivals per second.",
        ),
        (
            "domainry_owner_queue_completion_rate",
            "Source-owned queue completions per second.",
        ),
        (
            "domainry_owner_queue_drain_eta_seconds",
            "Estimated source-owned queue drain time.",
        ),
        (
            "domainry_owner_dependency_state",
            "Current bounded state of one source-owned dependency.",
        ),
        (
            "domainry_owner_dependency_latency_seconds",
            "Source-owned dependency latency.",
        ),
        (
            "domainry_owner_dependency_error_ratio",
            "Source-owned dependency error ratio.",
        ),
        (
            "domainry_owner_slo_objective",
            "Source-owned SLO objective ratio.",
        ),
        (
            "domainry_owner_slo_total",
            "Total source-owned SLO events in the current window.",
        ),
        (
            "domainry_owner_slo_good",
            "Good source-owned SLO events in the current window.",
        ),
        (
            "domainry_owner_slo_bad",
            "Bad source-owned SLO events in the current window.",
        ),
    ] {
        let _ = writeln!(output, "# HELP {name} {help}");
        let _ = writeln!(output, "# TYPE {name} gauge");
    }
    write_metric(
        &mut output,
        "domainry_owner_status",
        &[("owner", OWNER), ("module", MODULE), ("topology", "saas")],
        match owner.status {
            OwnerStatus::Healthy => 0.0,
            OwnerStatus::Degraded => 1.0,
            OwnerStatus::Unavailable => 2.0,
        },
    );
    for queue in &owner.queues {
        let key = signal_key(queue.key);
        write_availability(&mut output, "queue", key, queue.meta.availability);
        write_metric(
            &mut output,
            "domainry_owner_queue_state",
            &[
                ("owner", OWNER),
                ("key", key),
                ("state", queue.state.as_str()),
            ],
            1.0,
        );
        write_optional(&mut output, "domainry_owner_queue_depth", key, queue.depth);
        write_optional(
            &mut output,
            "domainry_owner_queue_oldest_age_seconds",
            key,
            queue.oldest_age_seconds,
        );
        write_optional(
            &mut output,
            "domainry_owner_queue_arrival_rate",
            key,
            queue.arrival_rate,
        );
        write_optional(
            &mut output,
            "domainry_owner_queue_completion_rate",
            key,
            queue.completion_rate,
        );
        write_optional(
            &mut output,
            "domainry_owner_queue_drain_eta_seconds",
            key,
            queue.drain_eta_seconds,
        );
    }
    for dependency in &owner.dependencies {
        let key = signal_key(dependency.key);
        write_availability(&mut output, "dependency", key, dependency.meta.availability);
        write_metric(
            &mut output,
            "domainry_owner_dependency_state",
            &[
                ("owner", OWNER),
                ("key", key),
                ("kind", dependency.kind),
                (
                    "required",
                    if dependency.required { "true" } else { "false" },
                ),
                ("state", dependency.state.as_str()),
            ],
            1.0,
        );
        write_optional(
            &mut output,
            "domainry_owner_dependency_latency_seconds",
            key,
            dependency.latency_seconds,
        );
        write_optional(
            &mut output,
            "domainry_owner_dependency_error_ratio",
            key,
            dependency.error_ratio,
        );
    }
    for slo in &owner.slo_inputs {
        let key = signal_key(slo.key);
        write_availability(&mut output, "slo", key, slo.meta.availability);
        write_optional(
            &mut output,
            "domainry_owner_slo_objective",
            key,
            slo.objective,
        );
        write_optional(&mut output, "domainry_owner_slo_total", key, slo.total);
        write_optional(&mut output, "domainry_owner_slo_good", key, slo.good);
        write_optional(&mut output, "domainry_owner_slo_bad", key, slo.bad);
    }
    output.push_str("# HELP praxis_llm_guard_otlp_spans_dropped_total Total OTLP spans dropped by praxis-llm-guard due to full exporter queue.\n");
    output.push_str("# TYPE praxis_llm_guard_otlp_spans_dropped_total gauge\n");
    write_metric(
        &mut output,
        "praxis_llm_guard_otlp_spans_dropped_total",
        &[("owner", OWNER)],
        crate::otlp_trace::dropped_span_count() as f64,
    );
    output.push_str("# HELP praxis_llm_guard_otlp_export_failed_total Total OTLP span exports that failed or received non-2xx from collector.\n");
    output.push_str("# TYPE praxis_llm_guard_otlp_export_failed_total gauge\n");
    write_metric(
        &mut output,
        "praxis_llm_guard_otlp_export_failed_total",
        &[("owner", OWNER)],
        crate::otlp_trace::export_failed_span_count() as f64,
    );
    output.push_str("# EOF\n");
    output
}

fn write_availability(
    output: &mut String,
    kind: &'static str,
    key: &'static str,
    availability: Availability,
) {
    write_metric(
        output,
        "domainry_owner_signal_availability",
        &[
            ("owner", OWNER),
            ("kind", kind),
            ("key", key),
            ("availability", availability.as_str()),
        ],
        1.0,
    );
}

fn write_optional(output: &mut String, name: &str, key: &'static str, value: Option<f64>) {
    if let Some(value) = value {
        write_metric(output, name, &[("owner", OWNER), ("key", key)], value);
    }
}

fn write_metric(output: &mut String, name: &str, labels: &[(&str, &str)], value: f64) {
    let _ = write!(output, "{name}");
    if !labels.is_empty() {
        output.push('{');
        for (index, (key, value)) in labels.iter().enumerate() {
            if index > 0 {
                output.push(',');
            }
            let _ = write!(output, "{key}=\"{value}\"");
        }
        output.push('}');
    }
    let _ = writeln!(output, " {value}");
}

fn signal_key(key: &'static str) -> &'static str {
    key.strip_prefix("guard.").unwrap_or(key)
}
