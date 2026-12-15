use super::{
    AppState,
    dto::{
        ActivateReleaseBody, CreateDetectorReleaseBody, CreatePolicyReleaseBody, FindingQuery,
        ReleaseListQuery,
        ReviewFindingBody, SecurityFeedbackBody, SimulateMessageBody,
    },
    transport::{map_authorization_error, unique_header},
};
use crate::{
    auth::{AuthorizationError, HumanOperation, HumanPrincipal},
    contract::{
        ActivatePolicyReleaseRequest, CreateDetectorReleaseRequest, CreatePolicyReleaseRequest,
        CreateSecurityFeedbackRequest, DeactivatePolicyReleaseRequest, ReviewFindingRequest,
        SimulateConversationMessageRequest, SimulateConversationMessageResponse,
    },
    error::{AppError, AppResult},
    management_projection::{
        DecisionView, DetectorReleaseListView, DetectorReleaseView, FeedbackView,
        FindingEvidenceView, FindingListView, PolicyReleaseListView, PolicyReleaseView, ReviewView,
    },
    service::ManagementCommand,
};
use axum::{
    Extension, Json,
    extract::{Path, Query, State},
    http::{
        HeaderMap, HeaderValue, StatusCode,
        header::{ETAG, IF_MATCH, ORIGIN},
    },
};
use praxis_protocol::management_axum::{ManagementPolicy, bearer_token as management_bearer_token};
use sha2::{Digest, Sha256};

pub(super) async fn simulate(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Json(input): Json<SimulateMessageBody>,
) -> AppResult<Json<SimulateConversationMessageResponse>> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::Simulation).await?;
    let policy = input.policy.bind(&principal.tenant_id);
    let detector = input.detector.bind(&principal.tenant_id);
    let input = SimulateConversationMessageRequest {
        contract_version: input.contract_version,
        scenario_id: input.scenario_id,
        message: input.message.bind(&principal),
        policy,
        detector,
    };
    Ok(Json(state.service().simulate(input).await?))
}

pub(super) async fn decision(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Path(decision_id): Path<String>,
) -> AppResult<Json<DecisionView>> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::DecisionRead).await?;
    let decision = state
        .service()
        .decision(&principal.tenant_id, &decision_id)
        .await?
        .ok_or_else(|| {
            AppError::not_found(
                "guard.decision_not_found",
                "Conversation message decision was not found",
            )
        })?;
    Ok(Json(decision.into()))
}

pub(super) async fn finding(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Path(finding_id): Path<String>,
) -> AppResult<Json<FindingEvidenceView>> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::FindingRead).await?;
    let finding = state
        .service()
        .finding(&principal.tenant_id, &finding_id)
        .await?
        .ok_or_else(|| {
            AppError::not_found("guard.finding_not_found", "Security finding was not found")
        })?;
    Ok(Json(finding.into()))
}

pub(super) async fn list_findings(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Query(query): Query<FindingQuery>,
) -> AppResult<Json<FindingListView>> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::FindingRead).await?;
    let findings = state
        .service()
        .list_findings_page(&principal.tenant_id, &query.status, query.limit, query.page)
        .await?;
    Ok(Json(findings.into()))
}

pub(super) async fn review_finding(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Path(finding_id): Path<String>,
    Json(input): Json<ReviewFindingBody>,
) -> AppResult<Json<ReviewView>> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::FindingReview).await?;
    if let Err(error) = require_body_idempotency_match(&headers, &input.idempotency_key) {
        record_management_rejection(
            &state,
            &principal,
            &policy,
            &headers,
            "idempotency_mismatch",
        )
        .await;
        return Err(error);
    }
    if input.finding_id.trim() != finding_id.trim() {
        record_management_rejection(
            &state,
            &principal,
            &policy,
            &headers,
            "resource_binding_mismatch",
        )
        .await;
        return Err(AppError::bad_request(
            "Finding path and request body do not match",
        ));
    }
    let finding = state
        .service()
        .finding(&principal.tenant_id, &finding_id)
        .await?
        .ok_or_else(|| {
            AppError::not_found("guard.finding_not_found", "Security finding was not found")
        })?;
    let input = ReviewFindingRequest {
        contract_version: input.contract_version,
        idempotency_key: input.idempotency_key,
        tenant_id: principal.tenant_id,
        finding_id: input.finding_id,
        session_id: finding.session_id,
        conversation_revision: finding.conversation_revision,
        message_id: finding.message_id,
        message_digest: finding.message_digest,
        attachment_digest: finding.attachment_digest,
        context_digest: finding.context_digest,
        outcome: input.outcome,
        reason: input.reason,
        actor_id: principal.user_id,
    };
    Ok(Json(state.service().review_finding(input).await?.into()))
}

pub(super) async fn create_feedback(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Json(input): Json<SecurityFeedbackBody>,
) -> AppResult<(StatusCode, Json<FeedbackView>)> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::FeedbackCreate).await?;
    if let Err(error) = require_body_idempotency_match(&headers, &input.idempotency_key) {
        record_management_rejection(
            &state,
            &principal,
            &policy,
            &headers,
            "idempotency_mismatch",
        )
        .await;
        return Err(error);
    }
    let decision = state
        .service()
        .decision(&principal.tenant_id, &input.decision_id)
        .await?
        .ok_or_else(|| {
            AppError::not_found(
                "guard.decision_not_found",
                "Conversation message decision was not found",
            )
        })?;
    let input = CreateSecurityFeedbackRequest {
        contract_version: input.contract_version,
        idempotency_key: input.idempotency_key,
        tenant_id: principal.tenant_id,
        decision_id: input.decision_id,
        session_id: decision.session_id,
        message_id: decision.message_id,
        message_digest: decision.message_digest,
        kind: input.kind,
        actor_id: principal.user_id,
    };
    Ok((
        StatusCode::CREATED,
        Json(state.service().create_feedback(input).await?.into()),
    ))
}

pub(super) async fn create_policy_release(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Json(input): Json<CreatePolicyReleaseBody>,
) -> AppResult<(StatusCode, HeaderMap, Json<PolicyReleaseView>)> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::PolicyCreate).await?;
    let command = management_command(&headers, &policy, &principal, false)?;
    let input = CreatePolicyReleaseRequest {
        policy_id: input.policy_id,
        tenant_id: principal.tenant_id,
        organization_id: input.organization_id,
        role_key: input.role_key,
        source: input.source,
        priority: input.priority,
        dispositions: input.dispositions,
        actor_id: principal.user_id,
    };
    let release = state
        .service()
        .create_policy_release(input, command)
        .await?;
    Ok((
        StatusCode::CREATED,
        release_version_headers(release.revision)?,
        Json(release.into()),
    ))
}

pub(super) async fn list_policy_releases(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Query(query): Query<ReleaseListQuery>,
) -> AppResult<Json<PolicyReleaseListView>> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::PolicyRead).await?;
    let releases = state
        .service()
        .list_policy_releases_page(&principal.tenant_id, query.limit, query.page)
        .await?;
    Ok(Json(PolicyReleaseListView::new(
        releases.total,
        releases.items,
    )))
}

pub(super) async fn activate_policy_release(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Path(release_id): Path<String>,
    Json(input): Json<ActivateReleaseBody>,
) -> AppResult<(HeaderMap, Json<PolicyReleaseView>)> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::PolicyActivate).await?;
    let input = ActivatePolicyReleaseRequest {
        rollout_percentage: input.rollout_percentage,
        actor_id: principal.user_id.clone(),
    };
    let command = management_command(&headers, &policy, &principal, true)?;
    let release = state
        .service()
        .set_policy_release_active(
            &principal.tenant_id,
            &release_id,
            true,
            input.rollout_percentage,
            &input.actor_id,
            command,
        )
        .await?
        .ok_or_else(|| {
            AppError::not_found(
                "guard.policy_release_not_found",
                "Policy release was not found",
            )
        })?;
    Ok((
        release_version_headers(release.revision)?,
        Json(release.into()),
    ))
}

pub(super) async fn deactivate_policy_release(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Path(release_id): Path<String>,
) -> AppResult<(HeaderMap, Json<PolicyReleaseView>)> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::PolicyDeactivate).await?;
    let input = DeactivatePolicyReleaseRequest {
        actor_id: principal.user_id.clone(),
    };
    let command = management_command(&headers, &policy, &principal, true)?;
    let release = state
        .service()
        .set_policy_release_active(
            &principal.tenant_id,
            &release_id,
            false,
            0,
            &input.actor_id,
            command,
        )
        .await?
        .ok_or_else(|| {
            AppError::not_found(
                "guard.policy_release_not_found",
                "Policy release was not found",
            )
        })?;
    Ok((
        release_version_headers(release.revision)?,
        Json(release.into()),
    ))
}

pub(super) async fn create_detector_release(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Json(input): Json<CreateDetectorReleaseBody>,
) -> AppResult<(StatusCode, HeaderMap, Json<DetectorReleaseView>)> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::DetectorCreate).await?;
    let command = management_command(&headers, &policy, &principal, false)?;
    let input = CreateDetectorReleaseRequest {
        detector_id: input.detector_id,
        tenant_id: principal.tenant_id,
        organization_id: input.organization_id,
        role_key: input.role_key,
        source: input.source,
        priority: input.priority,
        aggregation: input.aggregation,
        thresholds: input.thresholds,
        rules: input.rules,
        actor_id: principal.user_id,
    };
    let release = state
        .service()
        .create_detector_release(input, command)
        .await?;
    Ok((
        StatusCode::CREATED,
        release_version_headers(release.revision)?,
        Json(release.into()),
    ))
}

pub(super) async fn list_detector_releases(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Query(query): Query<ReleaseListQuery>,
) -> AppResult<Json<DetectorReleaseListView>> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::DetectorRead).await?;
    let releases = state
        .service()
        .list_detector_releases_page(&principal.tenant_id, query.limit, query.page)
        .await?;
    Ok(Json(DetectorReleaseListView::new(
        releases.total,
        releases.items,
    )))
}

pub(super) async fn activate_detector_release(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Path(release_id): Path<String>,
    Json(input): Json<ActivateReleaseBody>,
) -> AppResult<(HeaderMap, Json<DetectorReleaseView>)> {
    let principal =
        authorize_management(&state, &headers, &policy, HumanOperation::DetectorActivate).await?;
    let input = ActivatePolicyReleaseRequest {
        rollout_percentage: input.rollout_percentage,
        actor_id: principal.user_id.clone(),
    };
    let command = management_command(&headers, &policy, &principal, true)?;
    let release = state
        .service()
        .set_detector_release_active(
            &principal.tenant_id,
            &release_id,
            true,
            input.rollout_percentage,
            &input.actor_id,
            command,
        )
        .await?
        .ok_or_else(|| {
            AppError::not_found(
                "guard.detector_release_not_found",
                "Detector release was not found",
            )
        })?;
    Ok((
        release_version_headers(release.revision)?,
        Json(release.into()),
    ))
}

pub(super) async fn deactivate_detector_release(
    State(state): State<AppState>,
    Extension(policy): Extension<ManagementPolicy>,
    headers: HeaderMap,
    Path(release_id): Path<String>,
) -> AppResult<(HeaderMap, Json<DetectorReleaseView>)> {
    let principal = authorize_management(
        &state,
        &headers,
        &policy,
        HumanOperation::DetectorDeactivate,
    )
    .await?;
    let input = DeactivatePolicyReleaseRequest {
        actor_id: principal.user_id.clone(),
    };
    let command = management_command(&headers, &policy, &principal, true)?;
    let release = state
        .service()
        .set_detector_release_active(
            &principal.tenant_id,
            &release_id,
            false,
            0,
            &input.actor_id,
            command,
        )
        .await?
        .ok_or_else(|| {
            AppError::not_found(
                "guard.detector_release_not_found",
                "Detector release was not found",
            )
        })?;
    Ok((
        release_version_headers(release.revision)?,
        Json(release.into()),
    ))
}

async fn authorize_management(
    state: &AppState,
    headers: &HeaderMap,
    policy: &ManagementPolicy,
    operation: HumanOperation,
) -> AppResult<HumanPrincipal> {
    let policy = policy.get();
    let origin_digest = request_origin_digest(headers);
    let permission = operation.permission();
    if policy.exact_permission.resource != permission.resource
        || policy.exact_permission.action != permission.action
    {
        return Err(AppError::unavailable(
            "guard.management_policy_invalid",
            "Management endpoint policy is unavailable",
        ));
    }
    let token = management_bearer_token(headers).ok_or_else(|| {
        AppError::unauthorized("guard.bearer_required", "Bearer authentication is required")
    })?;
    let principal = match state
        .authenticator()
        .authorize_human(token, operation)
        .await
    {
        Ok(principal) => principal,
        Err(error) => {
            let reason = match &error {
                AuthorizationError::Invalid => "authentication_invalid",
                AuthorizationError::Forbidden => "authorization_denied",
                AuthorizationError::Unavailable => "identity_unavailable",
            };
            let _ = state
                .management_security()
                .record_unattributed_handler_rejection(policy, reason, &origin_digest)
                .await;
            return Err(map_authorization_error(error));
        }
    };
    let decision = match state.management_security().allow(&principal, policy).await {
        Ok(decision) => decision,
        Err(_) => {
            let _ = state
                .management_security()
                .record_handler_rejection(
                    &principal,
                    policy,
                    "rate_limit_unavailable",
                    &origin_digest,
                )
                .await;
            return Err(AppError::unavailable(
                "guard.rate_limit_unavailable",
                "Management rate limiter is unavailable",
            ));
        }
    };
    if !decision.allowed {
        let _ = state
            .management_security()
            .record_handler_rejection(&principal, policy, "rate_limited", &origin_digest)
            .await;
        return Err(AppError::rate_limited(
            decision.retry_after.as_secs().max(1),
        ));
    }
    Ok(principal)
}

fn request_origin_digest(headers: &HeaderMap) -> String {
    unique_header(headers, ORIGIN.as_str()).map_or_else(String::new, |origin| {
        hex::encode(Sha256::digest(origin.as_bytes()))
    })
}

async fn record_management_rejection(
    state: &AppState,
    principal: &HumanPrincipal,
    policy: &ManagementPolicy,
    headers: &HeaderMap,
    reason: &str,
) {
    let _ = state
        .management_security()
        .record_handler_rejection(
            principal,
            policy.get(),
            reason,
            &request_origin_digest(headers),
        )
        .await;
}

fn require_body_idempotency_match(headers: &HeaderMap, body_key: &str) -> AppResult<()> {
    let header_key = unique_header(headers, "idempotency-key")
        .ok_or_else(|| AppError::bad_request("Idempotency-Key header is required"))?;
    if header_key != body_key {
        return Err(AppError::bad_request(
            "Idempotency-Key header and request body do not match",
        ));
    }
    Ok(())
}

fn management_command(
    headers: &HeaderMap,
    policy: &ManagementPolicy,
    principal: &HumanPrincipal,
    expected_revision_required: bool,
) -> AppResult<ManagementCommand> {
    let idempotency_key = unique_header(headers, "idempotency-key")
        .ok_or_else(|| AppError::bad_request("Idempotency-Key header is required"))?;
    let expected_revision = if expected_revision_required {
        Some(expected_revision(headers)?)
    } else {
        None
    };
    Ok(ManagementCommand {
        endpoint_policy: policy.get().id.clone(),
        idempotency_key: idempotency_key.to_owned(),
        authorization_revision: principal.authorization_revision.clone(),
        expected_revision,
    })
}

pub(super) fn expected_revision(headers: &HeaderMap) -> AppResult<i64> {
    let value = unique_header(headers, IF_MATCH.as_str())
        .ok_or_else(|| AppError::bad_request("If-Match header is required"))?;
    let Some(value) = value
        .strip_prefix('"')
        .and_then(|value| value.strip_suffix('"'))
    else {
        return Err(AppError::bad_request(
            "If-Match must be a strong quoted release revision",
        ));
    };
    if value.is_empty() || value.len() > 19 || value.starts_with('0') {
        return Err(AppError::bad_request(
            "If-Match release revision is invalid",
        ));
    }
    value
        .parse::<i64>()
        .ok()
        .filter(|value| *value > 0)
        .ok_or_else(|| AppError::bad_request("If-Match release revision is invalid"))
}

pub(super) fn release_version_headers(revision: i64) -> AppResult<HeaderMap> {
    let value = HeaderValue::from_str(&format!("\"{revision}\""))
        .map_err(|_| AppError::internal("release revision header is invalid"))?;
    let mut headers = HeaderMap::new();
    headers.insert(ETAG, value);
    Ok(headers)
}
