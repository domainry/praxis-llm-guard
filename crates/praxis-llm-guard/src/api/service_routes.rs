use super::{
    AppState,
    dto::{EvaluateContextBody, EvaluateMessageBody},
    transport::{map_authorization_error, unique_header},
};
use crate::{
    auth::{HumanOperation, HumanPrincipal, ServiceOperation, ServicePrincipal},
    contract::{
        AdmissionConsumption, AdmissionTrustBundle, ConsumeAdmissionRequest,
        EvaluateContextResponse, EvaluateConversationMessageResponse,
    },
    error::{AppError, AppResult},
    monitoring,
    permission_usage::{PermissionUsageRequest, PermissionUsageSnapshot},
};
use axum::{
    Json,
    extract::State,
    http::{HeaderMap, header::AUTHORIZATION},
    response::{IntoResponse, Response},
};

const SUBJECT_TOKEN_HEADER: &str = "x-praxis-subject-token";

pub(super) async fn live() -> Json<serde_json::Value> {
    Json(serde_json::json!({"status": "ready"}))
}

pub(super) async fn ready(State(state): State<AppState>) -> AppResult<Json<serde_json::Value>> {
    state.service().ready().await?;
    Ok(Json(serde_json::json!({"status": "ready"})))
}

pub(super) async fn metrics(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> AppResult<Response> {
    if headers.get_all("accept").iter().count() > 1 {
        return Err(AppError::bad_request("Monitoring Accept header is invalid"));
    }
    authorize_monitoring(&state, &headers, ServiceOperation::MonitoringMetricsRead)?;
    Ok((
        [(
            "content-type",
            "application/openmetrics-text; version=1.0.0; charset=utf-8",
        )],
        state.service().metrics().await,
    )
        .into_response())
}

pub(super) async fn monitoring_descriptor(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> AppResult<Json<monitoring::ProtocolDescriptor>> {
    require_exact_accept(&headers, "application/json")?;
    authorize_monitoring(&state, &headers, ServiceOperation::MonitoringSnapshotRead)?;
    Ok(Json(state.service().monitoring_descriptor()))
}

pub(super) async fn monitoring_snapshot(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> AppResult<Json<monitoring::ObservationEnvelope>> {
    require_exact_accept(&headers, "application/json")?;
    let principal =
        authorize_monitoring(&state, &headers, ServiceOperation::MonitoringSnapshotRead)?;
    Ok(Json(
        state
            .service()
            .monitoring_snapshot(&principal.tenant_id)
            .await,
    ))
}

pub(super) async fn query_permission_usages(
    State(state): State<AppState>,
    headers: HeaderMap,
    body: axum::body::Bytes,
) -> AppResult<Json<PermissionUsageSnapshot>> {
    let principal = authorize_service(&state, &headers, ServiceOperation::PermissionUsageRead)?;
    if !state.permission_usage().caller_allowed(&principal) {
        return Err(AppError::forbidden(
            "guard.permission_usage_forbidden",
            "Permission usage principal is not allowed",
        ));
    }
    let request: PermissionUsageRequest = serde_json::from_slice(&body)
        .map_err(|_| AppError::bad_request("Permission usage request body is invalid"))?;
    let snapshot = state
        .permission_usage()
        .query(request)
        .map_err(|_| AppError::bad_request("Permission usage query is invalid"))?;
    Ok(Json(snapshot))
}

pub(super) async fn evaluate(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(input): Json<EvaluateMessageBody>,
) -> AppResult<Json<EvaluateConversationMessageResponse>> {
    let service = authorize_service(&state, &headers, ServiceOperation::Evaluate(input.source))?;
    let subject_token = unique_header(&headers, SUBJECT_TOKEN_HEADER).ok_or_else(|| {
        AppError::unauthorized(
            "guard.subject_credential_invalid",
            "Subject credential is invalid",
        )
    })?;
    let subject = authorize_delegated_human_token(
        &state,
        subject_token,
        HumanOperation::MessageSubmit,
        &service.application_key,
    )
    .await?;
    require_same_tenant(&service, &subject)?;
    Ok(Json(state.service().evaluate(input.bind(&subject)).await?))
}

pub(super) async fn evaluate_context(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(input): Json<EvaluateContextBody>,
) -> AppResult<Json<EvaluateContextResponse>> {
    let principal = authorize_service(&state, &headers, ServiceOperation::ContextEvaluate)?;
    Ok(Json(
        state
            .service()
            .evaluate_context(input.bind(&principal))
            .await?,
    ))
}

pub(super) async fn admission_trust_bundle(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> AppResult<Json<AdmissionTrustBundle>> {
    authorize_service(&state, &headers, ServiceOperation::AdmissionTrustBundleRead)?;
    Ok(Json(state.service().admission_trust_bundle()))
}

pub(super) async fn consume_admission(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(input): Json<ConsumeAdmissionRequest>,
) -> AppResult<Json<AdmissionConsumption>> {
    let principal = authorize_service(&state, &headers, ServiceOperation::AdmissionConsume)?;
    Ok(Json(
        state
            .service()
            .consume_admission(input, &principal.tenant_id)
            .await?,
    ))
}

async fn authorize_delegated_human_token(
    state: &AppState,
    token: &str,
    operation: HumanOperation,
    caller_application_key: &str,
) -> AppResult<HumanPrincipal> {
    state
        .authenticator()
        .authorize_delegated_human(token, operation, caller_application_key)
        .await
        .map_err(map_authorization_error)
}

fn authorize_service(
    state: &AppState,
    headers: &HeaderMap,
    operation: ServiceOperation,
) -> AppResult<ServicePrincipal> {
    let token = bearer_token(headers)?;
    state
        .authenticator()
        .authorize_service(token, operation)
        .map_err(map_authorization_error)
}

fn authorize_monitoring(
    state: &AppState,
    headers: &HeaderMap,
    operation: ServiceOperation,
) -> AppResult<ServicePrincipal> {
    let principal = authorize_service(state, headers, operation)?;
    if !monitoring_principal_allowed(&principal, operation) {
        return Err(AppError::forbidden(
            "guard.monitoring_forbidden",
            "Monitoring principal is not allowed",
        ));
    }
    Ok(principal)
}

pub(super) fn monitoring_principal_allowed(
    principal: &ServicePrincipal,
    operation: ServiceOperation,
) -> bool {
    let expected_caller = match operation {
        ServiceOperation::MonitoringSnapshotRead => "praxis-monitoring",
        ServiceOperation::MonitoringMetricsRead => "praxis-prometheus-scraper",
        _ => return false,
    };
    principal.application_key == expected_caller && principal.grant_count == 1
}

pub(super) fn require_exact_accept(headers: &HeaderMap, expected: &str) -> AppResult<()> {
    let mut values = headers.get_all("accept").iter();
    let accepted = values
        .next()
        .and_then(|value| value.to_str().ok())
        .is_some_and(|value| value.trim().eq_ignore_ascii_case(expected));
    if !accepted || values.next().is_some() {
        return Err(AppError::bad_request("Monitoring Accept header is invalid"));
    }
    Ok(())
}

fn bearer_token(headers: &HeaderMap) -> AppResult<&str> {
    let authorization = unique_header(headers, AUTHORIZATION.as_str()).ok_or_else(|| {
        AppError::unauthorized("guard.unauthorized", "Bearer credential is invalid")
    })?;
    authorization
        .strip_prefix("Bearer ")
        .ok_or_else(|| AppError::unauthorized("guard.unauthorized", "Bearer credential is invalid"))
}

fn require_same_tenant(service: &ServicePrincipal, subject: &HumanPrincipal) -> AppResult<()> {
    if service.tenant_id != subject.tenant_id {
        return Err(AppError::forbidden(
            "guard.tenant_scope_mismatch",
            "Service and subject tenant scopes do not match",
        ));
    }
    Ok(())
}
