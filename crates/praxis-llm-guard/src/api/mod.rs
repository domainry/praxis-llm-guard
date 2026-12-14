mod dto;
mod management_routes;
mod service_routes;
#[cfg(test)]
mod tests;
mod transport;

use crate::{
    auth::Authenticator,
    management,
    management_security::{ManagementSecurity, TransportRejectionObserver},
    monitoring,
    permission_usage::{self, PermissionUsageRegistry},
    service::Service,
};
use anyhow::Result;
use axum::{
    Router,
    extract::DefaultBodyLimit,
    middleware,
    routing::{get, post},
};
use praxis_protocol::management_axum::{ManagementHttpHooks, ManagementRouter};
use std::{collections::HashSet, sync::Arc};

#[derive(Clone)]
pub(super) struct AppState {
    service: Arc<Service>,
    authenticator: Arc<Authenticator>,
    management_security: Arc<ManagementSecurity>,
    permission_usage: Arc<PermissionUsageRegistry>,
}

impl AppState {
    pub(super) fn service(&self) -> &Service {
        &self.service
    }

    pub(super) fn authenticator(&self) -> &Authenticator {
        &self.authenticator
    }

    pub(super) fn management_security(&self) -> &ManagementSecurity {
        &self.management_security
    }

    pub(super) fn permission_usage(&self) -> &PermissionUsageRegistry {
        &self.permission_usage
    }
}

pub fn router(
    service: Arc<Service>,
    authenticator: Arc<Authenticator>,
    management_security: Arc<ManagementSecurity>,
    management_origins: Arc<HashSet<String>>,
    permission_usage: Arc<PermissionUsageRegistry>,
) -> Result<Router> {
    let state = AppState {
        service,
        authenticator,
        management_security: Arc::clone(&management_security),
        permission_usage,
    };
    let data = Router::new()
        .route("/live", get(service_routes::live))
        .route("/ready", get(service_routes::ready))
        .route(
            "/v1/conversation-messages/evaluate",
            post(service_routes::evaluate),
        )
        .route(
            "/v1/contexts/evaluate",
            post(service_routes::evaluate_context),
        )
        .route(
            "/v1/admission-trust-bundle",
            get(service_routes::admission_trust_bundle),
        )
        .route(
            "/v1/admissions/consume",
            post(service_routes::consume_admission),
        )
        .layer(DefaultBodyLimit::max(transport::MAX_REQUEST_BODY_BYTES))
        .layer(middleware::from_fn(transport::service_transport));
    let monitoring = Router::new()
        .route(monitoring::METRICS_PATH, get(service_routes::metrics))
        .route(
            monitoring::DESCRIPTOR_PATH,
            get(service_routes::monitoring_descriptor),
        )
        .route(
            monitoring::SNAPSHOT_PATH,
            get(service_routes::monitoring_snapshot),
        )
        .route_layer(middleware::from_fn(transport::monitoring_transport));
    let permission_usages = Router::new()
        .route(
            permission_usage::PERMISSION_USAGE_PATH,
            post(service_routes::query_permission_usages),
        )
        .layer(DefaultBodyLimit::max(permission_usage::MAX_REQUEST_BYTES))
        .route_layer(middleware::from_fn(transport::permission_usage_transport));
    let management = ManagementRouter::<AppState>::new(
        management::policies(management_origins.as_ref())?,
        ManagementHttpHooks::default().with_observer(Arc::new(TransportRejectionObserver::new(
            management_security,
        ))),
    )?
    .bind(management::SIMULATION_EXECUTE, management_routes::simulate)?
    .bind(management::DECISION_READ, management_routes::decision)?
    .bind(management::FINDING_LIST, management_routes::list_findings)?
    .bind(management::FINDING_READ, management_routes::finding)?
    .bind(
        management::FINDING_REVIEW,
        management_routes::review_finding,
    )?
    .bind(
        management::FEEDBACK_CREATE,
        management_routes::create_feedback,
    )?
    .bind(
        management::POLICY_CREATE,
        management_routes::create_policy_release,
    )?
    .bind(
        management::POLICY_LIST,
        management_routes::list_policy_releases,
    )?
    .bind(
        management::POLICY_ACTIVATE,
        management_routes::activate_policy_release,
    )?
    .bind(
        management::POLICY_DEACTIVATE,
        management_routes::deactivate_policy_release,
    )?
    .bind(
        management::DETECTOR_CREATE,
        management_routes::create_detector_release,
    )?
    .bind(
        management::DETECTOR_LIST,
        management_routes::list_detector_releases,
    )?
    .bind(
        management::DETECTOR_ACTIVATE,
        management_routes::activate_detector_release,
    )?
    .bind(
        management::DETECTOR_DEACTIVATE,
        management_routes::deactivate_detector_release,
    )?
    .finish()?;
    Ok(data
        .merge(monitoring)
        .merge(permission_usages)
        .merge(management)
        .with_state(state))
}
