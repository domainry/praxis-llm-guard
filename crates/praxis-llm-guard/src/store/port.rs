use super::{
    ConsumptionStatus, FindingList, FindingStatus, ManagementWriteContext, ManagementWriteResult,
    MonitoringSnapshot, ReleaseStateChange, StoredContextDecision, StoredDecision, StoredFeedback,
    StoredRelease, StoredReview,
};
use crate::contract::{
    ConversationMessageDecision, DetectorRelease, EvaluateContextResponse, HumanReview,
    PolicyRelease, SecurityFeedback, SecurityFinding,
};
use anyhow::Result;
use std::future::Future;
use std::pin::Pin;

pub type BoxFuture<'a, T> = Pin<Box<dyn Future<Output = T> + Send + 'a>>;

pub trait GuardRepository: Send + Sync {
    fn ready(&self) -> BoxFuture<'_, Result<()>>;

    fn find_decision<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredDecision>>>;

    fn find_message_decision<'a>(
        &'a self,
        tenant_id: &'a str,
        session_id: &'a str,
        message_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredDecision>>>;

    fn save_decision<'a>(&'a self, value: &'a StoredDecision) -> BoxFuture<'a, Result<()>>;

    fn context_decision<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredContextDecision>>>;

    fn save_context_decision<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
        fingerprint: &'a str,
        response: &'a EvaluateContextResponse,
    ) -> BoxFuture<'a, Result<()>>;

    fn replace_decision_response<'a>(
        &'a self,
        stored: &'a StoredDecision,
        response_json: &'a [u8],
        evidence: &'a ConversationMessageDecision,
        nonce: &'a str,
        issued_at: i64,
        expires_at: i64,
    ) -> BoxFuture<'a, Result<bool>>;

    fn consume_admission<'a>(
        &'a self,
        nonce: &'a str,
        decision_id: &'a str,
        consumption_id: &'a str,
        expires_at: i64,
        consumed_at: i64,
    ) -> BoxFuture<'a, Result<(ConsumptionStatus, i64)>>;

    fn decision<'a>(
        &'a self,
        tenant_id: &'a str,
        decision_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<ConversationMessageDecision>>>;

    fn finding<'a>(
        &'a self,
        tenant_id: &'a str,
        finding_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<SecurityFinding>>>;

    fn list_findings<'a>(
        &'a self,
        tenant_id: &'a str,
        status: FindingStatus,
        limit: usize,
        offset: usize,
    ) -> BoxFuture<'a, Result<FindingList>>;

    fn review_by_finding<'a>(
        &'a self,
        tenant_id: &'a str,
        finding_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredReview>>>;

    fn review_by_idempotency<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredReview>>>;

    fn save_review<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
        fingerprint: &'a str,
        review: &'a HumanReview,
    ) -> BoxFuture<'a, Result<()>>;

    fn feedback_by_idempotency<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredFeedback>>>;

    fn save_feedback<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
        fingerprint: &'a str,
        feedback: &'a SecurityFeedback,
    ) -> BoxFuture<'a, Result<()>>;

    fn insert_policy_release_idempotent<'a>(
        &'a self,
        release_id: &'a str,
        tenant_id: &'a str,
        payload: &'a PolicyRelease,
        management: ManagementWriteContext<'a>,
        created_at: i64,
    ) -> BoxFuture<'a, Result<ManagementWriteResult<PolicyRelease>>>;

    fn policy_release<'a>(
        &'a self,
        tenant_id: &'a str,
        release_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredRelease<PolicyRelease>>>>;

    fn count_policy_releases<'a>(
        &'a self,
        tenant_id: &'a str,
        active_only: bool,
    ) -> BoxFuture<'a, Result<usize>>;

    fn list_policy_releases<'a>(
        &'a self,
        tenant_id: &'a str,
        active_only: bool,
        limit: Option<usize>,
        offset: usize,
    ) -> BoxFuture<'a, Result<Vec<StoredRelease<PolicyRelease>>>>;

    fn set_policy_release_active_idempotent<'a>(
        &'a self,
        tenant_id: &'a str,
        release_id: &'a str,
        change: ReleaseStateChange<'a>,
    ) -> BoxFuture<'a, Result<ManagementWriteResult<StoredRelease<PolicyRelease>>>>;

    fn insert_detector_release_idempotent<'a>(
        &'a self,
        release_id: &'a str,
        tenant_id: &'a str,
        payload: &'a DetectorRelease,
        management: ManagementWriteContext<'a>,
        created_at: i64,
    ) -> BoxFuture<'a, Result<ManagementWriteResult<DetectorRelease>>>;

    fn detector_release<'a>(
        &'a self,
        tenant_id: &'a str,
        release_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredRelease<DetectorRelease>>>>;

    fn count_detector_releases<'a>(
        &'a self,
        tenant_id: &'a str,
        active_only: bool,
    ) -> BoxFuture<'a, Result<usize>>;

    fn list_detector_releases<'a>(
        &'a self,
        tenant_id: &'a str,
        active_only: bool,
        limit: Option<usize>,
        offset: usize,
    ) -> BoxFuture<'a, Result<Vec<StoredRelease<DetectorRelease>>>>;

    fn set_detector_release_active_idempotent<'a>(
        &'a self,
        tenant_id: &'a str,
        release_id: &'a str,
        change: ReleaseStateChange<'a>,
    ) -> BoxFuture<'a, Result<ManagementWriteResult<StoredRelease<DetectorRelease>>>>;

    fn monitoring_snapshot<'a>(
        &'a self,
        tenant_id: &'a str,
        observed_at: i64,
    ) -> BoxFuture<'a, Result<MonitoringSnapshot>>;

    fn monitoring_installation_snapshot(
        &self,
        observed_at: i64,
    ) -> BoxFuture<'_, Result<MonitoringSnapshot>>;
}
