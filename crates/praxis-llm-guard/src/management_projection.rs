use crate::{
    contract::{
        ConversationMessageDecision, DetectorRelease, DetectorRuleDefinition, FeedbackKind,
        HumanReview, MessageSource, MessageUse, PolicyRelease, ReviewOutcome, ReviewReason,
        RiskAggregation, RiskDispositions, RiskLevel, RiskThresholds, SecurityFeedback,
        SecurityFinding, Verdict,
    },
    store::{FindingList, FindingListItem},
};
use praxis_llm_guard_admission::DispositionAction;
use serde::Serialize;

#[derive(Debug, Serialize)]
pub struct DecisionView {
    decision_id: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    finding_id: String,
    source: MessageSource,
    message_use: MessageUse,
    verdict: Verdict,
    risk_level: RiskLevel,
    reason_codes: Vec<String>,
    allowed_actions: Vec<DispositionAction>,
    policy_revision: String,
    detector_release: String,
    decided_at: i64,
    #[serde(skip_serializing_if = "is_zero")]
    expires_at: i64,
}

impl From<ConversationMessageDecision> for DecisionView {
    fn from(value: ConversationMessageDecision) -> Self {
        Self {
            decision_id: value.decision_id,
            finding_id: value.finding_id,
            source: value.source,
            message_use: value.message_use,
            verdict: value.verdict,
            risk_level: value.risk_level,
            reason_codes: value.reason_codes,
            allowed_actions: value.allowed_actions,
            policy_revision: value.policy_revision,
            detector_release: value.detector_release,
            decided_at: value.decided_at,
            expires_at: value.expires_at,
        }
    }
}

#[derive(Debug, Serialize)]
pub struct FindingEvidenceView {
    finding_id: String,
    decision_id: String,
    source: MessageSource,
    message_use: MessageUse,
    verdict: Verdict,
    risk_level: RiskLevel,
    reason_codes: Vec<String>,
    allowed_actions: Vec<DispositionAction>,
    policy_revision: String,
    detector_release: String,
    created_at: i64,
}

impl From<SecurityFinding> for FindingEvidenceView {
    fn from(value: SecurityFinding) -> Self {
        Self {
            finding_id: value.finding_id,
            decision_id: value.decision_id,
            source: value.source,
            message_use: value.message_use,
            verdict: value.verdict,
            risk_level: value.risk_level,
            reason_codes: value.reason_codes,
            allowed_actions: value.allowed_actions,
            policy_revision: value.policy_revision,
            detector_release: value.detector_release,
            created_at: value.created_at,
        }
    }
}

#[derive(Debug, Serialize)]
pub struct FindingListItemView {
    #[serde(flatten)]
    evidence: FindingEvidenceView,
    review_status: &'static str,
    #[serde(skip_serializing_if = "String::is_empty")]
    review_id: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    review_outcome: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    review_reason: String,
    #[serde(skip_serializing_if = "is_zero")]
    reviewed_at: i64,
}

impl From<FindingListItem> for FindingListItemView {
    fn from(value: FindingListItem) -> Self {
        Self {
            evidence: value.finding.into(),
            review_status: value.review_status,
            review_id: value.review_id,
            review_outcome: value.review_outcome,
            review_reason: value.review_reason,
            reviewed_at: value.reviewed_at,
        }
    }
}

#[derive(Debug, Serialize)]
pub struct FindingListView {
    total: usize,
    items: Vec<FindingListItemView>,
}

impl From<FindingList> for FindingListView {
    fn from(value: FindingList) -> Self {
        Self {
            total: value.total,
            items: value.items.into_iter().map(Into::into).collect(),
        }
    }
}

#[derive(Debug, Serialize)]
pub struct ReviewView {
    contract_version: String,
    review_id: String,
    finding_id: String,
    decision_id: String,
    outcome: ReviewOutcome,
    reason: ReviewReason,
    reviewed_at: i64,
}

impl From<HumanReview> for ReviewView {
    fn from(value: HumanReview) -> Self {
        Self {
            contract_version: value.contract_version,
            review_id: value.review_id,
            finding_id: value.finding_id,
            decision_id: value.decision_id,
            outcome: value.outcome,
            reason: value.reason,
            reviewed_at: value.reviewed_at,
        }
    }
}

#[derive(Debug, Serialize)]
pub struct FeedbackView {
    contract_version: String,
    feedback_id: String,
    decision_id: String,
    kind: FeedbackKind,
    created_at: i64,
}

impl From<SecurityFeedback> for FeedbackView {
    fn from(value: SecurityFeedback) -> Self {
        Self {
            contract_version: value.contract_version,
            feedback_id: value.feedback_id,
            decision_id: value.decision_id,
            kind: value.kind,
            created_at: value.created_at,
        }
    }
}

#[derive(Debug, Serialize)]
pub struct PolicyDefinitionView {
    contract_version: String,
    release_id: String,
    policy_id: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    organization_id: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    role_key: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    source: Option<MessageSource>,
    priority: i32,
    dispositions: RiskDispositions,
    created_at: i64,
}

#[derive(Debug, Serialize)]
pub struct PolicyReleaseView {
    definition: PolicyDefinitionView,
    revision: i64,
    active: bool,
    rollout_percentage: i32,
    #[serde(skip_serializing_if = "is_zero")]
    activated_at: i64,
}

impl From<PolicyRelease> for PolicyReleaseView {
    fn from(value: PolicyRelease) -> Self {
        Self {
            definition: PolicyDefinitionView {
                contract_version: value.definition.contract_version,
                release_id: value.definition.release_id,
                policy_id: value.definition.policy_id,
                organization_id: value.definition.organization_id,
                role_key: value.definition.role_key,
                source: value.definition.source,
                priority: value.definition.priority,
                dispositions: value.definition.dispositions,
                created_at: value.definition.created_at,
            },
            revision: value.revision,
            active: value.active,
            rollout_percentage: value.rollout_percentage,
            activated_at: value.activated_at,
        }
    }
}

#[derive(Debug, Serialize)]
pub struct PolicyReleaseListView {
    total: usize,
    items: Vec<PolicyReleaseView>,
}

impl PolicyReleaseListView {
    pub fn new(total: usize, items: impl IntoIterator<Item = PolicyRelease>) -> Self {
        Self {
            total,
            items: items.into_iter().map(Into::into).collect(),
        }
    }
}

#[derive(Debug, Serialize)]
pub struct DetectorDefinitionView {
    contract_version: String,
    release_id: String,
    detector_id: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    organization_id: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    role_key: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    source: Option<MessageSource>,
    priority: i32,
    aggregation: RiskAggregation,
    thresholds: RiskThresholds,
    rules: Vec<DetectorRuleDefinition>,
    created_at: i64,
}

#[derive(Debug, Serialize)]
pub struct DetectorReleaseView {
    definition: DetectorDefinitionView,
    revision: i64,
    active: bool,
    rollout_percentage: i32,
    #[serde(skip_serializing_if = "is_zero")]
    activated_at: i64,
}

impl From<DetectorRelease> for DetectorReleaseView {
    fn from(value: DetectorRelease) -> Self {
        Self {
            definition: DetectorDefinitionView {
                contract_version: value.definition.contract_version,
                release_id: value.definition.release_id,
                detector_id: value.definition.detector_id,
                organization_id: value.definition.organization_id,
                role_key: value.definition.role_key,
                source: value.definition.source,
                priority: value.definition.priority,
                aggregation: value.definition.aggregation,
                thresholds: value.definition.thresholds,
                rules: value.definition.rules,
                created_at: value.definition.created_at,
            },
            revision: value.revision,
            active: value.active,
            rollout_percentage: value.rollout_percentage,
            activated_at: value.activated_at,
        }
    }
}

#[derive(Debug, Serialize)]
pub struct DetectorReleaseListView {
    total: usize,
    items: Vec<DetectorReleaseView>,
}

impl DetectorReleaseListView {
    pub fn new(total: usize, items: impl IntoIterator<Item = DetectorRelease>) -> Self {
        Self {
            total,
            items: items.into_iter().map(Into::into).collect(),
        }
    }
}

fn is_zero(value: &i64) -> bool {
    *value == 0
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::contract::{POLICY_CONTRACT_VERSION, PolicyReleaseDefinition, SecurityFinding};

    #[test]
    fn finding_projection_omits_identity_content_and_binding_facts() {
        let finding = SecurityFinding {
            finding_id: "finding-visible".to_owned(),
            decision_id: "decision-visible".to_owned(),
            tenant_id: "tenant-forbidden".to_owned(),
            organization_id: "organization-forbidden".to_owned(),
            user_id: "user-forbidden".to_owned(),
            role_key: "role-forbidden".to_owned(),
            device_id: "device-forbidden".to_owned(),
            source: MessageSource::Desktop,
            workspace_id: "workspace-forbidden".to_owned(),
            session_id: "session-forbidden".to_owned(),
            conversation_revision: "conversation-forbidden".to_owned(),
            message_id: "message-forbidden".to_owned(),
            message_use: MessageUse::Prompt,
            run_id: "run-forbidden".to_owned(),
            verdict: Verdict::Block,
            risk_level: RiskLevel::High,
            reason_codes: vec!["prompt_injection".to_owned()],
            allowed_actions: vec![DispositionAction::Reject],
            message_digest: "message-digest-forbidden".to_owned(),
            canonical_message_digest: "canonical-digest-forbidden".to_owned(),
            attachment_digest: "attachment-digest-forbidden".to_owned(),
            context_digest: "context-digest-forbidden".to_owned(),
            policy_revision: "policy-visible".to_owned(),
            detector_release: "detector-visible".to_owned(),
            created_at: 1,
        };

        let value = serde_json::to_value(FindingEvidenceView::from(finding))
            .expect("finding projection should serialize");
        let object = value.as_object().expect("projection should be an object");
        for field in [
            "tenant_id",
            "organization_id",
            "user_id",
            "role_key",
            "device_id",
            "workspace_id",
            "session_id",
            "conversation_revision",
            "message_id",
            "run_id",
            "message_digest",
            "canonical_message_digest",
            "attachment_digest",
            "context_digest",
            "content",
            "admission_token",
        ] {
            assert!(
                !object.contains_key(field),
                "forbidden field {field} leaked"
            );
        }
        let serialized = value.to_string();
        for marker in [
            "tenant-forbidden",
            "organization-forbidden",
            "user-forbidden",
            "workspace-forbidden",
            "session-forbidden",
            "message-digest-forbidden",
            "context-digest-forbidden",
        ] {
            assert!(!serialized.contains(marker), "forbidden value leaked");
        }
    }

    #[test]
    fn release_projection_omits_tenant_and_signing_material() {
        let release = PolicyRelease {
            definition: PolicyReleaseDefinition {
                contract_version: POLICY_CONTRACT_VERSION.to_owned(),
                release_id: "release-visible".to_owned(),
                policy_id: "policy-visible".to_owned(),
                tenant_id: "tenant-forbidden".to_owned(),
                organization_id: String::new(),
                role_key: String::new(),
                source: None,
                priority: 1,
                dispositions: RiskDispositions {
                    low: Verdict::Allow,
                    medium: Verdict::RequireApproval,
                    high: Verdict::Block,
                    critical: Verdict::Block,
                },
                created_at: 1,
            },
            key_id: "key-forbidden".to_owned(),
            signature: "signature-forbidden".to_owned(),
            revision: 1,
            active: false,
            rollout_percentage: 0,
            activated_at: 0,
        };

        let value = serde_json::to_value(PolicyReleaseView::from(release))
            .expect("policy projection should serialize");
        let serialized = value.to_string();
        for field in ["tenant_id", "key_id", "signature"] {
            assert!(
                !serialized.contains(field),
                "forbidden field {field} leaked"
            );
        }
        for marker in ["tenant-forbidden", "key-forbidden", "signature-forbidden"] {
            assert!(!serialized.contains(marker), "forbidden value leaked");
        }
    }
}
