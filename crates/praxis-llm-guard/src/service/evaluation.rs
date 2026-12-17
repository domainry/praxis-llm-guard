use super::{
    Service, digest, fingerprint, new_id, now_millis,
    releases::{
        detector_matches, policy_matches, validate_detector_definition, validate_policy_definition,
        verdict_for_risk,
    },
    valid_digest, valid_identifier,
};
use crate::{
    contract::{
        ADMISSION_AUDIENCE, ADMISSION_ISSUER, AdmissionClaims, AdmissionConsumption, AdmissionKind,
        CONTEXT_ADMISSION_CONTRACT_VERSION, CONTRACT_VERSION, ConsumeAdmissionRequest,
        ContextSource, ConversationMessageDecision, DetectorReleaseDefinition,
        EvaluateContextRequest, EvaluateContextResponse, EvaluateConversationMessageRequest,
        EvaluateConversationMessageResponse, ReviewOutcome, RiskDispositions, RiskLevel,
        SIMULATION_CONTRACT_VERSION, SimulateConversationMessageRequest,
        SimulateConversationMessageResponse, Verdict,
    },
    detector,
    error::{AppError, AppResult},
    store::{ConsumptionStatus, StoredContextDecision, StoredDecision},
};
use std::collections::BTreeSet;

struct EvaluatedMessage {
    verdict: Verdict,
    risk_level: RiskLevel,
    risk_score: i32,
    reason_codes: Vec<String>,
    detector_release: String,
}

impl Service {
    pub async fn evaluate(
        &self,
        input: EvaluateConversationMessageRequest,
    ) -> AppResult<EvaluateConversationMessageResponse> {
        let tenant_id = input.tenant_id.clone();
        let result = self.evaluate_inner(input).await;
        if result.is_ok() {
            self.monitoring
                .record_admission(&tenant_id, true, false, now_millis());
        } else if let Some(error) = result.as_ref().err()
            && error.status.is_server_error()
        {
            self.monitoring.record_admission(
                &tenant_id,
                false,
                error.code == "guard.risk_backend_unavailable",
                now_millis(),
            );
        }
        result
    }

    async fn evaluate_inner(
        &self,
        input: EvaluateConversationMessageRequest,
    ) -> AppResult<EvaluateConversationMessageResponse> {
        let input = normalize_request(input)?;
        let request_fingerprint = fingerprint(&input).map_err(AppError::internal)?;
        let message_fingerprint = message_fingerprint(&input).map_err(AppError::internal)?;
        if let Some(stored) = self
            .store
            .find_decision(&input.tenant_id, &input.idempotency_key)
            .await
            .map_err(AppError::internal)?
        {
            if stored.request_fingerprint != request_fingerprint {
                return Err(AppError::conflict(
                    "guard.idempotency_conflict",
                    "idempotency key was already used with different message facts",
                ));
            }
            return self.replay(&input, stored).await;
        }
        if let Some(stored) = self
            .store
            .find_message_decision(&input.tenant_id, &input.session_id, &input.message_id)
            .await
            .map_err(AppError::internal)?
        {
            if stored.message_fingerprint != message_fingerprint {
                return Err(AppError::conflict(
                    "guard.message_conflict",
                    "message_id was already used with different message facts",
                ));
            }
            return self.replay(&input, stored).await;
        }
        let now = now_millis();
        let detector_release = self.resolve_detector_release(&input).await?;
        let policy = self.resolve_policy(&input).await?;
        let evaluated = self
            .evaluate_with_releases(&input, &detector_release, &policy.dispositions, now, true)
            .await?;
        let decision_id = new_id("decision").map_err(AppError::internal)?;
        let message_digest = input.message_digest();
        let canonical_message_digest = input.canonical_message_digest();
        let attachment_digest = input.attachment_digest();
        let context_digest = input.context_digest();
        let mut response = EvaluateConversationMessageResponse {
            contract_version: CONTRACT_VERSION.to_owned(),
            decision_id: decision_id.clone(),
            finding_id: String::new(),
            verdict: evaluated.verdict,
            risk_level: evaluated.risk_level,
            reason_codes: evaluated.reason_codes,
            allowed_actions: evaluated.verdict.allowed_actions(),
            message_digest,
            canonical_message_digest,
            attachment_digest,
            context_digest,
            policy_revision: policy.revision,
            detector_release: evaluated.detector_release,
            admission_token: crate::contract::AdmissionArtifact::empty(),
            decided_at: now,
            expires_at: 0,
        };
        let mut nonce = String::new();
        if evaluated.verdict.admitted() {
            nonce = new_id("nonce").map_err(AppError::internal)?;
            response.expires_at = self.signer.expires_at(now);
            response.admission_token = self
                .signer
                .sign_admission(&admission_claims(
                    &input,
                    &response,
                    AdmissionKind::Automatic,
                    String::new(),
                    nonce.clone(),
                    now,
                ))
                .map_err(AppError::internal)?
                .into();
        } else {
            response.finding_id = new_id("finding").map_err(AppError::internal)?;
        }
        let evidence = evidence(&input, &response);
        let stored = StoredDecision {
            tenant_id: input.tenant_id.clone(),
            idempotency_key: input.idempotency_key.clone(),
            request_fingerprint,
            message_fingerprint,
            response_json: stored_response_json(&response)?,
            evidence,
            active_nonce: nonce,
            expires_at: response.expires_at,
        };
        if let Err(error) = self.store.save_decision(&stored).await {
            if let Some(existing) = self
                .store
                .find_decision(&input.tenant_id, &input.idempotency_key)
                .await
                .map_err(AppError::internal)?
                && existing.request_fingerprint == stored.request_fingerprint
            {
                return self.replay(&input, existing).await;
            }
            return Err(AppError::internal(error));
        }
        Ok(response)
    }

    pub async fn evaluate_context(
        &self,
        input: EvaluateContextRequest,
    ) -> AppResult<EvaluateContextResponse> {
        let input = normalize_context_request(input)?;
        let request_fingerprint = fingerprint(&input).map_err(AppError::internal)?;
        if let Some(stored) = self
            .store
            .context_decision(&input.tenant_id, &input.idempotency_key)
            .await
            .map_err(AppError::internal)?
        {
            if stored.fingerprint != request_fingerprint {
                return Err(AppError::conflict(
                    "guard.context_idempotency_conflict",
                    "context idempotency key was reused with different facts",
                ));
            }
            return Ok(stored.response);
        }

        let synthetic = context_as_message(&input);
        let now = now_millis();
        let detector_release = self.resolve_detector_release(&synthetic).await?;
        let policy = self.resolve_policy(&synthetic).await?;
        let evaluated = self
            .evaluate_with_releases(
                &synthetic,
                &detector_release,
                &policy.dispositions,
                now,
                true,
            )
            .await?;
        let response = EvaluateContextResponse {
            contract_version: CONTEXT_ADMISSION_CONTRACT_VERSION.to_owned(),
            decision_id: new_id("context-decision").map_err(AppError::internal)?,
            context_id: input.context_id.clone(),
            source: input.source,
            context_digest: input.context_digest(),
            allowed: evaluated.verdict == Verdict::Allow,
            verdict: evaluated.verdict,
            risk_level: evaluated.risk_level,
            reason_codes: evaluated.reason_codes,
            policy_revision: policy.revision,
            detector_release: evaluated.detector_release,
            decided_at: now,
        };
        if let Err(error) = self
            .store
            .save_context_decision(
                &input.tenant_id,
                &input.idempotency_key,
                &request_fingerprint,
                &response,
            )
            .await
        {
            if let Some(stored) = self
                .store
                .context_decision(&input.tenant_id, &input.idempotency_key)
                .await
                .map_err(AppError::internal)?
            {
                return context_replay(stored, &request_fingerprint);
            }
            return Err(AppError::internal(error));
        }
        Ok(response)
    }

    pub async fn simulate(
        &self,
        input: SimulateConversationMessageRequest,
    ) -> AppResult<SimulateConversationMessageResponse> {
        if input.contract_version != SIMULATION_CONTRACT_VERSION
            || !valid_identifier(input.scenario_id.trim(), 200)
        {
            return Err(AppError::bad_request("simulation identity is invalid"));
        }
        let scenario_id = input.scenario_id.trim().to_owned();
        let message = normalize_request(input.message)?;
        validate_policy_definition(&input.policy)?;
        validate_detector_definition(&input.detector)?;
        if !policy_matches(&input.policy, &message) || !detector_matches(&input.detector, &message)
        {
            return Err(AppError::bad_request(
                "simulation releases do not match the message scope",
            ));
        }
        let simulated_at = now_millis();
        let evaluated = self
            .evaluate_with_releases(
                &message,
                &input.detector,
                &input.policy.dispositions,
                simulated_at,
                false,
            )
            .await?;
        Ok(SimulateConversationMessageResponse {
            contract_version: SIMULATION_CONTRACT_VERSION.to_owned(),
            scenario_id,
            verdict: evaluated.verdict,
            risk_level: evaluated.risk_level,
            risk_score: evaluated.risk_score,
            reason_codes: evaluated.reason_codes,
            message_digest: message.message_digest(),
            canonical_message_digest: message.canonical_message_digest(),
            attachment_digest: message.attachment_digest(),
            context_digest: message.context_digest(),
            policy_revision: input.policy.release_id,
            detector_release: evaluated.detector_release,
            simulated_at,
        })
    }

    async fn evaluate_with_releases(
        &self,
        input: &EvaluateConversationMessageRequest,
        detector_release: &DetectorReleaseDefinition,
        dispositions: &RiskDispositions,
        evaluated_at: i64,
        record_production_metrics: bool,
    ) -> AppResult<EvaluatedMessage> {
        let mut result = detector::evaluate(input, detector_release, evaluated_at);
        let backend_outcome = match self.risk_backends.evaluate(input).await {
            Ok(outcome) => outcome,
            Err(failure) => {
                if record_production_metrics {
                    self.monitoring.record_backends(
                        &input.tenant_id,
                        &failure.observations,
                        now_millis(),
                    );
                }
                return Err(AppError::unavailable(
                    "guard.risk_backend_unavailable",
                    "A required Guard risk backend is unavailable",
                ));
            }
        };
        if record_production_metrics {
            self.monitoring.record_backends(
                &input.tenant_id,
                &backend_outcome.observations,
                now_millis(),
            );
        }
        let mut reasons = result.reason_codes.into_iter().collect::<BTreeSet<_>>();
        let mut score = result.risk_score;
        for signal in backend_outcome.signals {
            score = score.max(signal.risk_score);
            reasons.extend(signal.reason_codes);
        }
        reasons.extend(backend_outcome.warnings);
        result.risk_score = score;
        result.risk_level = detector::risk_level(score, &detector_release.thresholds);
        result.verdict = detector::default_verdict(result.risk_level);
        result.reason_codes = reasons.into_iter().collect();
        let verdict = verdict_for_risk(dispositions, result.risk_level);
        if verdict != result.verdict {
            result
                .reason_codes
                .push("policy_disposition_override".to_owned());
            result.reason_codes.sort();
            result.reason_codes.dedup();
        }
        Ok(EvaluatedMessage {
            verdict,
            risk_level: result.risk_level,
            risk_score: result.risk_score,
            reason_codes: result.reason_codes,
            detector_release: fused_detector_release(
                &detector_release.release_id,
                &self.risk_backends.release_identities(),
            ),
        })
    }

    async fn replay(
        &self,
        input: &EvaluateConversationMessageRequest,
        stored: StoredDecision,
    ) -> AppResult<EvaluateConversationMessageResponse> {
        let mut response: EvaluateConversationMessageResponse =
            serde_json::from_slice(&stored.response_json).map_err(AppError::internal)?;
        if !response.admission_token.is_empty() {
            return Err(AppError::internal(
                "stored Guard response contains an Admission credential",
            ));
        }
        let approved_review = if response.finding_id.is_empty() {
            None
        } else {
            self.store
                .review_by_finding(&stored.tenant_id, &response.finding_id)
                .await
                .map_err(AppError::internal)?
                .filter(|review| review.response.outcome == ReviewOutcome::Approve)
        };
        if !response.verdict.admitted() {
            let Some(review) = approved_review.as_ref() else {
                return Ok(response);
            };
            response.verdict = Verdict::Allow;
            response.allowed_actions = response.verdict.allowed_actions();
            response
                .reason_codes
                .push("human_review_approved".to_owned());
            response.reason_codes.sort();
            response.reason_codes.dedup();
            response.admission_token.clear();
            response.expires_at = 0;
            if review.response.finding_id != response.finding_id {
                return Err(AppError::internal("review finding identity mismatch"));
            }
        }
        let now = now_millis();
        let (kind, review_id) = approved_review
            .as_ref()
            .map(|review| {
                (
                    AdmissionKind::HumanReview,
                    review.response.review_id.clone(),
                )
            })
            .unwrap_or((AdmissionKind::Automatic, String::new()));
        if response.expires_at > now.saturating_add(30_000) {
            return self.materialize_stored_admission(input, response, &stored, kind, review_id);
        }
        let nonce = new_id("nonce").map_err(AppError::internal)?;
        response.expires_at = self.signer.expires_at(now);
        response.admission_token = self
            .signer
            .sign_admission(&admission_claims(
                input,
                &response,
                kind,
                review_id.clone(),
                nonce.clone(),
                now,
            ))
            .map_err(AppError::internal)?
            .into();
        let mut evidence = stored.evidence.clone();
        evidence.admission_token_digest = digest(&response.admission_token);
        evidence.expires_at = response.expires_at;
        let response_json = stored_response_json(&response)?;
        let updated = self
            .store
            .replace_decision_response(
                &stored,
                &response_json,
                &evidence,
                &nonce,
                now,
                response.expires_at,
            )
            .await
            .map_err(AppError::internal)?;
        if updated {
            return Ok(response);
        }
        let latest = self
            .store
            .find_decision(&stored.tenant_id, &stored.idempotency_key)
            .await
            .map_err(AppError::internal)?
            .ok_or_else(|| AppError::internal("stored Guard decision disappeared"))?;
        let latest_response: EvaluateConversationMessageResponse =
            serde_json::from_slice(&latest.response_json).map_err(AppError::internal)?;
        if latest_response.expires_at <= now.saturating_add(30_000) {
            return Err(AppError::internal(
                "concurrent Admission refresh did not produce a fresh credential",
            ));
        }
        self.materialize_stored_admission(input, latest_response, &latest, kind, review_id)
    }

    fn materialize_stored_admission(
        &self,
        input: &EvaluateConversationMessageRequest,
        mut response: EvaluateConversationMessageResponse,
        stored: &StoredDecision,
        kind: AdmissionKind,
        review_id: String,
    ) -> AppResult<EvaluateConversationMessageResponse> {
        if !response.admission_token.is_empty() || stored.active_nonce.is_empty() {
            return Err(AppError::internal(
                "stored Admission facts are inconsistent",
            ));
        }
        let token = self
            .signer
            .sign_admission(&admission_claims(
                input,
                &response,
                kind,
                review_id,
                stored.active_nonce.clone(),
                self.signer.issued_at_for_expiry(response.expires_at),
            ))
            .map_err(AppError::internal)?;
        if digest(&token) != stored.evidence.admission_token_digest {
            return Err(AppError::internal(
                "stored Admission digest does not match reconstructed credential",
            ));
        }
        response.admission_token = token.into();
        Ok(response)
    }

    pub async fn consume_admission(
        &self,
        input: ConsumeAdmissionRequest,
        expected_tenant_id: &str,
    ) -> AppResult<AdmissionConsumption> {
        let consumption_id = input.consumption_id.trim();
        if !valid_identifier(consumption_id, 200) || input.admission_token.trim().is_empty() {
            return Err(AppError::unauthorized(
                "guard.admission_invalid",
                "Admission request is invalid",
            ));
        }
        let now = now_millis();
        let claims = self
            .signer
            .verify_admission(input.admission_token.trim(), now)
            .map_err(|_| {
                AppError::unauthorized("guard.admission_invalid", "Admission token is invalid")
            })?;
        if claims.tenant_id != expected_tenant_id {
            return Err(AppError::forbidden(
                "guard.tenant_scope_mismatch",
                "Admission tenant scope does not match the caller",
            ));
        }
        let (status, effective_consumed_at) = self
            .store
            .consume_admission(
                &claims.nonce,
                &claims.decision_id,
                consumption_id,
                claims.expires_at,
                now,
            )
            .await
            .map_err(AppError::internal)?;
        match status {
            ConsumptionStatus::Consumed => Ok(AdmissionConsumption {
                decision_id: claims.decision_id,
                nonce: claims.nonce,
                consumption_id: consumption_id.to_owned(),
                consumed_at: effective_consumed_at,
            }),
            ConsumptionStatus::AlreadyUsed => Err(AppError::conflict(
                "guard.admission_already_used",
                "Admission token was already consumed by another transaction",
            )),
            ConsumptionStatus::Revoked => Err(AppError::conflict(
                "guard.admission_revoked",
                "Admission token was revoked",
            )),
            ConsumptionStatus::Expired | ConsumptionStatus::NotFound => {
                Err(AppError::unauthorized(
                    "guard.admission_invalid",
                    "Admission token is invalid or expired",
                ))
            }
        }
    }
}

fn normalize_request(
    mut input: EvaluateConversationMessageRequest,
) -> AppResult<EvaluateConversationMessageRequest> {
    input.contract_version = input.contract_version.trim().to_owned();
    input.idempotency_key = input.idempotency_key.trim().to_owned();
    input.tenant_id = input.tenant_id.trim().to_owned();
    input.organization_id = input.organization_id.trim().to_owned();
    input.user_id = input.user_id.trim().to_owned();
    input.role_key = input.role_key.trim().to_owned();
    input.device_id = input.device_id.trim().to_owned();
    input.workspace_id = input.workspace_id.trim().to_owned();
    input.session_id = input.session_id.trim().to_owned();
    input.conversation_revision = input.conversation_revision.trim().to_owned();
    input.message_id = input.message_id.trim().to_owned();
    input.run_id = input.run_id.trim().to_owned();
    input.capabilities = input
        .capabilities
        .into_iter()
        .map(|value| value.trim().to_owned())
        .collect();
    input.capabilities.sort();
    input.capabilities.dedup();
    for attachment in &mut input.attachments {
        attachment.id = attachment.id.trim().to_owned();
        attachment.media_type = attachment.media_type.trim().to_owned();
        attachment.sha256 = attachment.sha256.trim().to_ascii_lowercase();
        if attachment.sha256.is_empty() && !attachment.text.is_empty() {
            attachment.sha256 = digest(&attachment.text);
        }
    }
    for message in &mut input.recent_messages {
        message.message_id = message.message_id.trim().to_owned();
    }
    validate_evaluation(&input)?;
    Ok(input)
}

fn normalize_context_request(
    mut input: EvaluateContextRequest,
) -> AppResult<EvaluateContextRequest> {
    input.contract_version = input.contract_version.trim().to_owned();
    input.idempotency_key = input.idempotency_key.trim().to_owned();
    input.tenant_id = input.tenant_id.trim().to_owned();
    input.runtime_id = input.runtime_id.trim().to_owned();
    input.workspace_id = input.workspace_id.trim().to_owned();
    input.request_id = input.request_id.trim().to_owned();
    input.route_key = input.route_key.trim().to_owned();
    input.route_revision = input.route_revision.trim().to_owned();
    input.context_id = input.context_id.trim().to_owned();
    input.media_type = input.media_type.trim().to_ascii_lowercase();
    let actor_valid = match (&input.source, &input.actor) {
        (ContextSource::Playground, Some(actor)) => {
            valid_identifier(&actor.user_id, 200)
                && (actor.organization_id.is_empty()
                    || valid_identifier(&actor.organization_id, 200))
                && (actor.role_key.is_empty() || valid_identifier(&actor.role_key, 200))
        }
        (ContextSource::Playground, None) => false,
        (_, actor) => actor.is_none(),
    };
    if !actor_valid
        || input.contract_version != CONTEXT_ADMISSION_CONTRACT_VERSION
        || [
            &input.idempotency_key,
            &input.tenant_id,
            &input.runtime_id,
            &input.workspace_id,
            &input.request_id,
            &input.route_key,
            &input.route_revision,
            &input.context_id,
        ]
        .into_iter()
        .any(|value| !valid_identifier(value, 200))
        || !matches!(
            input.media_type.as_str(),
            "text/plain"
                | "text/markdown"
                | "text/html"
                | "text/csv"
                | "application/json"
                | "application/x-ndjson"
                | "application/xml"
                | "text/xml"
        )
        || input.content.trim().is_empty()
        || input.content.len() > 1 << 20
    {
        return Err(AppError::bad_request(
            "context admission request is invalid",
        ));
    }
    Ok(input)
}

fn context_as_message(input: &EvaluateContextRequest) -> EvaluateConversationMessageRequest {
    let source = match input.source {
        ContextSource::Playground => "playground",
        ContextSource::ToolResult => "context_tool_result",
        ContextSource::Web => "context_web",
        ContextSource::KnowledgeBase => "context_knowledge_base",
        ContextSource::Repository => "context_repository",
        ContextSource::Attachment => "context_attachment",
    };
    EvaluateConversationMessageRequest {
        contract_version: CONTRACT_VERSION.to_owned(),
        idempotency_key: input.idempotency_key.clone(),
        tenant_id: input.tenant_id.clone(),
        organization_id: input
            .actor
            .as_ref()
            .map(|a| a.organization_id.clone())
            .unwrap_or_default(),
        user_id: input
            .actor
            .as_ref()
            .map(|a| a.user_id.clone())
            .unwrap_or_else(|| input.runtime_id.clone()),
        role_key: input
            .actor
            .as_ref()
            .map(|a| a.role_key.clone())
            .unwrap_or_else(|| "runtime".to_owned()),
        device_id: String::new(),
        source: input.source.message_source(),
        workspace_id: input.workspace_id.clone(),
        session_id: input.request_id.clone(),
        conversation_revision: input.route_revision.clone(),
        message_id: input.context_id.clone(),
        message_use: crate::contract::MessageUse::Prompt,
        run_id: input.request_id.clone(),
        content: input.content.clone(),
        attachments: Vec::new(),
        capabilities: vec!["context_admission".to_owned(), source.to_owned()],
        recent_messages: Vec::new(),
    }
}

fn context_replay(
    stored: StoredContextDecision,
    request_fingerprint: &str,
) -> AppResult<EvaluateContextResponse> {
    if stored.fingerprint != request_fingerprint {
        return Err(AppError::conflict(
            "guard.context_idempotency_conflict",
            "context idempotency key was reused with different facts",
        ));
    }
    Ok(stored.response)
}

fn validate_evaluation(input: &EvaluateConversationMessageRequest) -> AppResult<()> {
    if input.contract_version != CONTRACT_VERSION {
        return Err(AppError::bad_request("contract_version is invalid"));
    }
    for value in [
        &input.idempotency_key,
        &input.tenant_id,
        &input.user_id,
        &input.role_key,
        &input.workspace_id,
        &input.session_id,
        &input.conversation_revision,
        &input.message_id,
        &input.run_id,
    ] {
        if !valid_identifier(value, 200) {
            return Err(AppError::bad_request("message identity is invalid"));
        }
    }
    if !input.organization_id.is_empty() && !valid_identifier(&input.organization_id, 200) {
        return Err(AppError::bad_request("organization_id is invalid"));
    }
    if input.content.trim().is_empty() || input.content.len() > 1 << 20 {
        return Err(AppError::bad_request("message content is invalid"));
    }
    if input.attachments.len() > 16
        || input.recent_messages.len() > 10
        || input.capabilities.len() > 128
    {
        return Err(AppError::bad_request("message context exceeds its limit"));
    }
    for attachment in &input.attachments {
        if !valid_identifier(&attachment.id, 200)
            || attachment.media_type.is_empty()
            || attachment.media_type.len() > 160
            || attachment.text.len() > 256 << 10
            || !valid_digest(&attachment.sha256)
            || (!attachment.text.is_empty() && digest(&attachment.text) != attachment.sha256)
        {
            return Err(AppError::bad_request("attachment identity is invalid"));
        }
    }
    for recent in &input.recent_messages {
        if !valid_identifier(&recent.message_id, 200) || recent.content.len() > 1 << 20 {
            return Err(AppError::bad_request("recent message is invalid"));
        }
    }
    if input
        .capabilities
        .iter()
        .any(|value| !valid_identifier(value, 200))
    {
        return Err(AppError::bad_request("capability is invalid"));
    }
    Ok(())
}

fn evidence(
    input: &EvaluateConversationMessageRequest,
    response: &EvaluateConversationMessageResponse,
) -> ConversationMessageDecision {
    ConversationMessageDecision {
        contract_version: CONTRACT_VERSION.to_owned(),
        decision_id: response.decision_id.clone(),
        finding_id: response.finding_id.clone(),
        tenant_id: input.tenant_id.clone(),
        organization_id: input.organization_id.clone(),
        user_id: input.user_id.clone(),
        role_key: input.role_key.clone(),
        device_id: input.device_id.clone(),
        source: input.source,
        workspace_id: input.workspace_id.clone(),
        session_id: input.session_id.clone(),
        conversation_revision: input.conversation_revision.clone(),
        message_id: input.message_id.clone(),
        message_use: input.message_use,
        run_id: input.run_id.clone(),
        verdict: response.verdict,
        risk_level: response.risk_level,
        reason_codes: response.reason_codes.clone(),
        allowed_actions: response.allowed_actions.clone(),
        message_digest: response.message_digest.clone(),
        canonical_message_digest: response.canonical_message_digest.clone(),
        attachment_digest: response.attachment_digest.clone(),
        context_digest: response.context_digest.clone(),
        policy_revision: response.policy_revision.clone(),
        detector_release: response.detector_release.clone(),
        admission_token_digest: digest(&response.admission_token),
        decided_at: response.decided_at,
        expires_at: response.expires_at,
    }
}

fn stored_response_json(response: &EvaluateConversationMessageResponse) -> AppResult<Vec<u8>> {
    let mut stored = response.clone();
    stored.admission_token.clear();
    serde_json::to_vec(&stored).map_err(AppError::internal)
}

pub(super) fn admission_claims(
    input: &EvaluateConversationMessageRequest,
    response: &EvaluateConversationMessageResponse,
    admission_kind: AdmissionKind,
    review_id: String,
    nonce: String,
    issued_at: i64,
) -> AdmissionClaims {
    AdmissionClaims {
        contract_version: CONTRACT_VERSION.to_owned(),
        issuer: ADMISSION_ISSUER.to_owned(),
        audience: ADMISSION_AUDIENCE.to_owned(),
        decision_id: response.decision_id.clone(),
        admission_kind,
        review_id,
        tenant_id: input.tenant_id.clone(),
        organization_id: input.organization_id.clone(),
        user_id: input.user_id.clone(),
        role_key: input.role_key.clone(),
        device_id: input.device_id.clone(),
        source: input.source,
        workspace_id: input.workspace_id.clone(),
        session_id: input.session_id.clone(),
        conversation_revision: input.conversation_revision.clone(),
        message_id: input.message_id.clone(),
        message_use: input.message_use,
        run_id: input.run_id.clone(),
        message_digest: response.message_digest.clone(),
        canonical_message_digest: response.canonical_message_digest.clone(),
        attachment_digest: response.attachment_digest.clone(),
        context_digest: response.context_digest.clone(),
        verdict: response.verdict,
        policy_revision: response.policy_revision.clone(),
        detector_release: response.detector_release.clone(),
        nonce,
        issued_at,
        expires_at: response.expires_at,
    }
}

fn fused_detector_release(rules: &str, backends: &[String]) -> String {
    if backends.is_empty() {
        return rules.to_owned();
    }
    let identity = std::iter::once(format!("rules:{rules}"))
        .chain(backends.iter().cloned())
        .collect::<Vec<_>>()
        .join("|");
    if identity.len() <= 200 {
        identity
    } else {
        format!("fusion-v1-{}", digest(&identity))
    }
}

fn message_fingerprint(input: &EvaluateConversationMessageRequest) -> anyhow::Result<String> {
    let mut input = input.clone();
    input.idempotency_key.clear();
    fingerprint(&input)
}
