use super::{Service, fingerprint, new_id, now_millis, valid_digest, valid_identifier};
use crate::{
    contract::{
        ConversationMessageDecision, CreateSecurityFeedbackRequest, FeedbackKind, HumanReview,
        REVIEW_CONTRACT_VERSION, ReviewFindingRequest, ReviewOutcome, ReviewReason,
        SecurityFeedback, SecurityFinding,
    },
    error::{AppError, AppResult},
    store::{FindingList, FindingStatus},
};

impl Service {
    pub async fn decision(
        &self,
        tenant_id: &str,
        decision_id: &str,
    ) -> AppResult<Option<ConversationMessageDecision>> {
        if !valid_identifier(tenant_id.trim(), 200) || !valid_identifier(decision_id.trim(), 200) {
            return Err(AppError::bad_request("decision_id is invalid"));
        }
        self.store
            .decision(tenant_id.trim(), decision_id.trim())
            .await
            .map_err(AppError::internal)
    }

    pub async fn finding(
        &self,
        tenant_id: &str,
        finding_id: &str,
    ) -> AppResult<Option<SecurityFinding>> {
        if !valid_identifier(tenant_id.trim(), 200) || !valid_identifier(finding_id.trim(), 200) {
            return Err(AppError::bad_request("finding_id is invalid"));
        }
        self.store
            .finding(tenant_id.trim(), finding_id.trim())
            .await
            .map_err(AppError::internal)
    }

    pub async fn list_findings(
        &self,
        tenant_id: &str,
        status: &str,
        limit: usize,
    ) -> AppResult<FindingList> {
        self.list_findings_page(tenant_id, status, limit, 1).await
    }

    pub async fn list_findings_page(
        &self,
        tenant_id: &str,
        status: &str,
        limit: usize,
        page: usize,
    ) -> AppResult<FindingList> {
        let tenant_id = tenant_id.trim();
        if !valid_identifier(tenant_id, 200) || !(1..=100).contains(&limit) || page == 0 {
            return Err(AppError::bad_request("finding query is invalid"));
        }
        let offset = page
            .checked_sub(1)
            .and_then(|value| value.checked_mul(limit))
            .ok_or_else(|| AppError::bad_request("finding query is invalid"))?;
        let status = match status.trim() {
            "" | "pending" => FindingStatus::Pending,
            "reviewed" => FindingStatus::Reviewed,
            "all" => FindingStatus::All,
            _ => return Err(AppError::bad_request("finding status is invalid")),
        };
        self.store
            .list_findings(tenant_id, status, limit, offset)
            .await
            .map_err(AppError::internal)
    }

    pub async fn review_finding(&self, input: ReviewFindingRequest) -> AppResult<HumanReview> {
        validate_review(&input)?;
        let fingerprint = fingerprint(&input).map_err(AppError::internal)?;
        if let Some(stored) = self
            .store
            .review_by_idempotency(&input.tenant_id, &input.idempotency_key)
            .await
            .map_err(AppError::internal)?
        {
            if stored.fingerprint != fingerprint {
                return Err(AppError::conflict(
                    "guard.review_conflict",
                    "review idempotency key was reused with different facts",
                ));
            }
            return Ok(stored.response);
        }
        if self
            .store
            .review_by_finding(&input.tenant_id, &input.finding_id)
            .await
            .map_err(AppError::internal)?
            .is_some()
        {
            return Err(AppError::conflict(
                "guard.review_conflict",
                "security finding already has a final review",
            ));
        }
        let finding = self
            .store
            .finding(&input.tenant_id, &input.finding_id)
            .await
            .map_err(AppError::internal)?
            .ok_or_else(|| {
                AppError::not_found("guard.finding_not_found", "Security finding was not found")
            })?;
        if finding.tenant_id != input.tenant_id
            || finding.session_id != input.session_id
            || finding.conversation_revision != input.conversation_revision
            || finding.message_id != input.message_id
            || finding.message_digest != input.message_digest
            || finding.attachment_digest != input.attachment_digest
            || finding.context_digest != input.context_digest
        {
            return Err(AppError::bad_request(
                "review does not match the immutable finding facts",
            ));
        }
        let review = HumanReview {
            contract_version: REVIEW_CONTRACT_VERSION.to_owned(),
            review_id: new_id("review").map_err(AppError::internal)?,
            finding_id: input.finding_id.clone(),
            decision_id: finding.decision_id,
            outcome: input.outcome,
            reason: input.reason,
            actor_id: input.actor_id.clone(),
            reviewed_at: now_millis(),
        };
        self.store
            .save_review(
                &input.tenant_id,
                &input.idempotency_key,
                &fingerprint,
                &review,
            )
            .await
            .map_err(AppError::internal)?;
        Ok(review)
    }

    pub async fn create_feedback(
        &self,
        input: CreateSecurityFeedbackRequest,
    ) -> AppResult<SecurityFeedback> {
        validate_feedback(&input)?;
        let fingerprint = fingerprint(&input).map_err(AppError::internal)?;
        if let Some(stored) = self
            .store
            .feedback_by_idempotency(&input.tenant_id, &input.idempotency_key)
            .await
            .map_err(AppError::internal)?
        {
            if stored.fingerprint != fingerprint {
                return Err(AppError::conflict(
                    "guard.feedback_conflict",
                    "feedback idempotency key was reused with different facts",
                ));
            }
            return Ok(stored.response);
        }
        let decision = self
            .store
            .decision(&input.tenant_id, &input.decision_id)
            .await
            .map_err(AppError::internal)?
            .ok_or_else(|| AppError::bad_request("feedback decision was not found"))?;
        if decision.tenant_id != input.tenant_id
            || decision.session_id != input.session_id
            || decision.message_id != input.message_id
            || decision.message_digest != input.message_digest
        {
            return Err(AppError::bad_request(
                "feedback does not match immutable decision facts",
            ));
        }
        let feedback = SecurityFeedback {
            contract_version: REVIEW_CONTRACT_VERSION.to_owned(),
            feedback_id: new_id("feedback").map_err(AppError::internal)?,
            decision_id: input.decision_id.clone(),
            kind: input.kind,
            actor_id: input.actor_id.clone(),
            created_at: now_millis(),
        };
        self.store
            .save_feedback(
                &input.tenant_id,
                &input.idempotency_key,
                &fingerprint,
                &feedback,
            )
            .await
            .map_err(AppError::internal)?;
        Ok(feedback)
    }
}

fn validate_review(input: &ReviewFindingRequest) -> AppResult<()> {
    if input.contract_version != REVIEW_CONTRACT_VERSION
        || [
            &input.idempotency_key,
            &input.tenant_id,
            &input.finding_id,
            &input.session_id,
            &input.conversation_revision,
            &input.message_id,
            &input.actor_id,
        ]
        .into_iter()
        .any(|value| !valid_identifier(value.trim(), 200))
        || !valid_digest(&input.message_digest)
        || !valid_digest(&input.attachment_digest)
        || !valid_digest(&input.context_digest)
    {
        return Err(AppError::bad_request("review request is invalid"));
    }
    let valid_reason = matches!(
        (input.outcome, input.reason),
        (
            ReviewOutcome::Approve,
            ReviewReason::FalsePositive | ReviewReason::BusinessException
        ) | (
            ReviewOutcome::Reject,
            ReviewReason::ConfirmedThreat | ReviewReason::InsufficientContext
        )
    );
    if !valid_reason {
        return Err(AppError::bad_request(
            "review outcome and reason do not match",
        ));
    }
    Ok(())
}

fn validate_feedback(input: &CreateSecurityFeedbackRequest) -> AppResult<()> {
    if input.contract_version != REVIEW_CONTRACT_VERSION
        || [
            &input.idempotency_key,
            &input.tenant_id,
            &input.decision_id,
            &input.session_id,
            &input.message_id,
            &input.actor_id,
        ]
        .into_iter()
        .any(|value| !valid_identifier(value.trim(), 200))
        || !valid_digest(&input.message_digest)
        || !matches!(
            input.kind,
            FeedbackKind::FalsePositive
                | FeedbackKind::FalseNegative
                | FeedbackKind::ConfirmedThreat
        )
    {
        return Err(AppError::bad_request(
            "security feedback request is invalid",
        ));
    }
    Ok(())
}
