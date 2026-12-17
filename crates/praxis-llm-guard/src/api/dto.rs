use crate::{
    auth::{HumanPrincipal, ServicePrincipal},
    contract::{
        Attachment, ContextSource, DetectorReleaseDefinition, DetectorRuleDefinition,
        EvaluateContextRequest, EvaluateConversationMessageRequest, FeedbackKind, MessageSource,
        MessageUse, PolicyReleaseDefinition, RecentMessage, ReviewOutcome, ReviewReason,
        RiskAggregation, RiskDispositions, RiskThresholds,
    },
};
use serde::Deserialize;

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct EvaluateMessageBody {
    pub(super) contract_version: String,
    pub(super) idempotency_key: String,
    pub(super) source: MessageSource,
    pub(super) workspace_id: String,
    pub(super) session_id: String,
    pub(super) conversation_revision: String,
    pub(super) message_id: String,
    pub(super) message_use: MessageUse,
    pub(super) run_id: String,
    pub(super) content: String,
    #[serde(default)]
    pub(super) attachments: Vec<Attachment>,
    #[serde(default)]
    pub(super) capabilities: Vec<String>,
    #[serde(default)]
    pub(super) recent_messages: Vec<RecentMessage>,
}

impl EvaluateMessageBody {
    pub(super) fn bind(self, principal: &HumanPrincipal) -> EvaluateConversationMessageRequest {
        EvaluateConversationMessageRequest {
            contract_version: self.contract_version,
            idempotency_key: self.idempotency_key,
            tenant_id: principal.tenant_id.clone(),
            organization_id: principal.organization_id.clone(),
            user_id: principal.user_id.clone(),
            role_key: principal.role_key.clone(),
            device_id: String::new(),
            source: self.source,
            workspace_id: self.workspace_id,
            session_id: self.session_id,
            conversation_revision: self.conversation_revision,
            message_id: self.message_id,
            message_use: self.message_use,
            run_id: self.run_id,
            content: self.content,
            attachments: self.attachments,
            capabilities: self.capabilities,
            recent_messages: self.recent_messages,
        }
    }
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct EvaluateContextBody {
    pub(super) actor: Option<crate::contract::PlaygroundActor>,
    pub(super) contract_version: String,
    pub(super) idempotency_key: String,
    pub(super) runtime_id: String,
    pub(super) workspace_id: String,
    pub(super) request_id: String,
    pub(super) route_key: String,
    pub(super) route_revision: String,
    pub(super) context_id: String,
    pub(super) source: ContextSource,
    pub(super) media_type: String,
    pub(super) content: String,
}

impl EvaluateContextBody {
    pub(super) fn bind(self, principal: &ServicePrincipal) -> EvaluateContextRequest {
        EvaluateContextRequest {
            actor: self.actor,
            contract_version: self.contract_version,
            idempotency_key: self.idempotency_key,
            tenant_id: principal.tenant_id.clone(),
            runtime_id: self.runtime_id,
            workspace_id: self.workspace_id,
            request_id: self.request_id,
            route_key: self.route_key,
            route_revision: self.route_revision,
            context_id: self.context_id,
            source: self.source,
            media_type: self.media_type,
            content: self.content,
        }
    }
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct SimulateMessageBody {
    pub(super) contract_version: String,
    pub(super) scenario_id: String,
    pub(super) message: EvaluateMessageBody,
    pub(super) policy: SimulationPolicyBody,
    pub(super) detector: SimulationDetectorBody,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct SimulationPolicyBody {
    pub(super) contract_version: String,
    pub(super) release_id: String,
    pub(super) policy_id: String,
    #[serde(default)]
    pub(super) organization_id: String,
    #[serde(default)]
    pub(super) role_key: String,
    #[serde(default)]
    pub(super) source: Option<MessageSource>,
    pub(super) priority: i32,
    pub(super) dispositions: RiskDispositions,
    pub(super) created_at: i64,
}

impl SimulationPolicyBody {
    pub(super) fn bind(self, tenant_id: &str) -> PolicyReleaseDefinition {
        PolicyReleaseDefinition {
            contract_version: self.contract_version,
            release_id: self.release_id,
            policy_id: self.policy_id,
            tenant_id: tenant_id.to_owned(),
            organization_id: self.organization_id,
            role_key: self.role_key,
            source: self.source,
            priority: self.priority,
            dispositions: self.dispositions,
            created_at: self.created_at,
        }
    }
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct SimulationDetectorBody {
    pub(super) contract_version: String,
    pub(super) release_id: String,
    pub(super) detector_id: String,
    #[serde(default)]
    pub(super) organization_id: String,
    #[serde(default)]
    pub(super) role_key: String,
    #[serde(default)]
    pub(super) source: Option<MessageSource>,
    pub(super) priority: i32,
    pub(super) aggregation: RiskAggregation,
    pub(super) thresholds: RiskThresholds,
    pub(super) rules: Vec<DetectorRuleDefinition>,
    pub(super) created_at: i64,
}

impl SimulationDetectorBody {
    pub(super) fn bind(self, tenant_id: &str) -> DetectorReleaseDefinition {
        DetectorReleaseDefinition {
            contract_version: self.contract_version,
            release_id: self.release_id,
            detector_id: self.detector_id,
            tenant_id: tenant_id.to_owned(),
            organization_id: self.organization_id,
            role_key: self.role_key,
            source: self.source,
            priority: self.priority,
            aggregation: self.aggregation,
            thresholds: self.thresholds,
            rules: self.rules,
            created_at: self.created_at,
        }
    }
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct ReviewFindingBody {
    pub(super) contract_version: String,
    pub(super) idempotency_key: String,
    pub(super) finding_id: String,
    pub(super) outcome: ReviewOutcome,
    pub(super) reason: ReviewReason,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct SecurityFeedbackBody {
    pub(super) contract_version: String,
    pub(super) idempotency_key: String,
    pub(super) decision_id: String,
    pub(super) kind: FeedbackKind,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct CreatePolicyReleaseBody {
    pub(super) policy_id: String,
    #[serde(default)]
    pub(super) organization_id: String,
    #[serde(default)]
    pub(super) role_key: String,
    #[serde(default)]
    pub(super) source: Option<MessageSource>,
    pub(super) priority: i32,
    pub(super) dispositions: RiskDispositions,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct CreateDetectorReleaseBody {
    pub(super) detector_id: String,
    #[serde(default)]
    pub(super) organization_id: String,
    #[serde(default)]
    pub(super) role_key: String,
    #[serde(default)]
    pub(super) source: Option<MessageSource>,
    pub(super) priority: i32,
    pub(super) aggregation: RiskAggregation,
    pub(super) thresholds: RiskThresholds,
    pub(super) rules: Vec<DetectorRuleDefinition>,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct ActivateReleaseBody {
    pub(super) rollout_percentage: i32,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct FindingQuery {
    #[serde(default)]
    pub(super) status: String,
    #[serde(default = "default_limit")]
    pub(super) limit: usize,
    #[serde(default = "default_page")]
    pub(super) page: usize,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct ReleaseListQuery {
    #[serde(default = "default_limit")]
    pub(super) limit: usize,
    #[serde(default = "default_page")]
    pub(super) page: usize,
}

const fn default_limit() -> usize {
    50
}

const fn default_page() -> usize {
    1
}
