mod decisions;
mod monitoring;
#[cfg(test)]
mod pg_tests;
mod port;
mod releases;
#[cfg(test)]
mod tests;

pub use decisions::{
    ConsumptionStatus, FindingList, FindingListItem, FindingStatus, StoredContextDecision,
    StoredDecision, StoredFeedback, StoredReview,
};
pub use monitoring::MonitoringSnapshot;
pub use port::{BoxFuture, GuardRepository};
pub use releases::{
    ManagementWriteContext, ManagementWriteResult, ReleaseStateChange, StoredRelease,
};

use crate::contract::{
    ConversationMessageDecision, DetectorRelease, EvaluateContextResponse, HumanReview,
    PolicyRelease, SecurityFeedback, SecurityFinding,
};
use crate::database::{DatabaseDialect, HostDatabase};
use anyhow::{Context, Result, anyhow};
use serde::{Serialize, de::DeserializeOwned};
use sqlx::{Any, AssertSqlSafe, Row, Transaction, any::AnyRow};

pub struct Store {
    database: HostDatabase,
}

impl Store {
    pub const fn new(database: HostDatabase) -> Self {
        Self { database }
    }

    pub async fn ready(&self) -> Result<()> {
        self.database.ready().await
    }

    pub(super) fn sql(&self, sql: &str) -> String {
        self.database.dialect().render(sql)
    }
}

impl GuardRepository for Store {
    fn ready(&self) -> BoxFuture<'_, Result<()>> {
        Box::pin(self.ready())
    }

    fn find_decision<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredDecision>>> {
        Box::pin(self.find_decision(tenant_id, idempotency_key))
    }

    fn find_message_decision<'a>(
        &'a self,
        tenant_id: &'a str,
        session_id: &'a str,
        message_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredDecision>>> {
        Box::pin(self.find_message_decision(tenant_id, session_id, message_id))
    }

    fn save_decision<'a>(&'a self, value: &'a StoredDecision) -> BoxFuture<'a, Result<()>> {
        Box::pin(self.save_decision(value))
    }

    fn context_decision<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredContextDecision>>> {
        Box::pin(self.context_decision(tenant_id, idempotency_key))
    }

    fn save_context_decision<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
        fingerprint: &'a str,
        response: &'a EvaluateContextResponse,
    ) -> BoxFuture<'a, Result<()>> {
        Box::pin(self.save_context_decision(tenant_id, idempotency_key, fingerprint, response))
    }

    fn replace_decision_response<'a>(
        &'a self,
        stored: &'a StoredDecision,
        response_json: &'a [u8],
        evidence: &'a ConversationMessageDecision,
        nonce: &'a str,
        issued_at: i64,
        expires_at: i64,
    ) -> BoxFuture<'a, Result<bool>> {
        Box::pin(self.replace_decision_response(
            stored,
            response_json,
            evidence,
            nonce,
            issued_at,
            expires_at,
        ))
    }

    fn consume_admission<'a>(
        &'a self,
        nonce: &'a str,
        decision_id: &'a str,
        consumption_id: &'a str,
        expires_at: i64,
        consumed_at: i64,
    ) -> BoxFuture<'a, Result<(ConsumptionStatus, i64)>> {
        Box::pin(self.consume_admission(
            nonce,
            decision_id,
            consumption_id,
            expires_at,
            consumed_at,
        ))
    }

    fn decision<'a>(
        &'a self,
        tenant_id: &'a str,
        decision_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<ConversationMessageDecision>>> {
        Box::pin(self.decision(tenant_id, decision_id))
    }

    fn finding<'a>(
        &'a self,
        tenant_id: &'a str,
        finding_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<SecurityFinding>>> {
        Box::pin(self.finding(tenant_id, finding_id))
    }

    fn list_findings<'a>(
        &'a self,
        tenant_id: &'a str,
        status: FindingStatus,
        limit: usize,
        offset: usize,
    ) -> BoxFuture<'a, Result<FindingList>> {
        Box::pin(self.list_findings(tenant_id, status, limit, offset))
    }

    fn review_by_finding<'a>(
        &'a self,
        tenant_id: &'a str,
        finding_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredReview>>> {
        Box::pin(self.review_by_finding(tenant_id, finding_id))
    }

    fn review_by_idempotency<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredReview>>> {
        Box::pin(self.review_by_idempotency(tenant_id, idempotency_key))
    }

    fn save_review<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
        fingerprint: &'a str,
        review: &'a HumanReview,
    ) -> BoxFuture<'a, Result<()>> {
        Box::pin(self.save_review(tenant_id, idempotency_key, fingerprint, review))
    }

    fn feedback_by_idempotency<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredFeedback>>> {
        Box::pin(self.feedback_by_idempotency(tenant_id, idempotency_key))
    }

    fn save_feedback<'a>(
        &'a self,
        tenant_id: &'a str,
        idempotency_key: &'a str,
        fingerprint: &'a str,
        feedback: &'a SecurityFeedback,
    ) -> BoxFuture<'a, Result<()>> {
        Box::pin(self.save_feedback(tenant_id, idempotency_key, fingerprint, feedback))
    }

    fn insert_policy_release_idempotent<'a>(
        &'a self,
        release_id: &'a str,
        tenant_id: &'a str,
        payload: &'a PolicyRelease,
        management: ManagementWriteContext<'a>,
        created_at: i64,
    ) -> BoxFuture<'a, Result<ManagementWriteResult<PolicyRelease>>> {
        Box::pin(self.insert_release_idempotent(
            "policy_release",
            release_id,
            tenant_id,
            payload,
            management,
            created_at,
        ))
    }

    fn policy_release<'a>(
        &'a self,
        tenant_id: &'a str,
        release_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredRelease<PolicyRelease>>>> {
        Box::pin(self.release("policy_release", tenant_id, release_id))
    }

    fn count_policy_releases<'a>(
        &'a self,
        tenant_id: &'a str,
        active_only: bool,
    ) -> BoxFuture<'a, Result<usize>> {
        Box::pin(self.count_releases("policy_release", tenant_id, active_only))
    }

    fn list_policy_releases<'a>(
        &'a self,
        tenant_id: &'a str,
        active_only: bool,
        limit: Option<usize>,
        offset: usize,
    ) -> BoxFuture<'a, Result<Vec<StoredRelease<PolicyRelease>>>> {
        Box::pin(self.list_releases("policy_release", tenant_id, active_only, limit, offset))
    }

    fn set_policy_release_active_idempotent<'a>(
        &'a self,
        tenant_id: &'a str,
        release_id: &'a str,
        change: ReleaseStateChange<'a>,
    ) -> BoxFuture<'a, Result<ManagementWriteResult<StoredRelease<PolicyRelease>>>> {
        Box::pin(self.set_release_active_idempotent(
            "policy_release",
            tenant_id,
            release_id,
            change,
        ))
    }

    fn insert_detector_release_idempotent<'a>(
        &'a self,
        release_id: &'a str,
        tenant_id: &'a str,
        payload: &'a DetectorRelease,
        management: ManagementWriteContext<'a>,
        created_at: i64,
    ) -> BoxFuture<'a, Result<ManagementWriteResult<DetectorRelease>>> {
        Box::pin(self.insert_release_idempotent(
            "detector_release",
            release_id,
            tenant_id,
            payload,
            management,
            created_at,
        ))
    }

    fn detector_release<'a>(
        &'a self,
        tenant_id: &'a str,
        release_id: &'a str,
    ) -> BoxFuture<'a, Result<Option<StoredRelease<DetectorRelease>>>> {
        Box::pin(self.release("detector_release", tenant_id, release_id))
    }

    fn count_detector_releases<'a>(
        &'a self,
        tenant_id: &'a str,
        active_only: bool,
    ) -> BoxFuture<'a, Result<usize>> {
        Box::pin(self.count_releases("detector_release", tenant_id, active_only))
    }

    fn list_detector_releases<'a>(
        &'a self,
        tenant_id: &'a str,
        active_only: bool,
        limit: Option<usize>,
        offset: usize,
    ) -> BoxFuture<'a, Result<Vec<StoredRelease<DetectorRelease>>>> {
        Box::pin(self.list_releases("detector_release", tenant_id, active_only, limit, offset))
    }

    fn set_detector_release_active_idempotent<'a>(
        &'a self,
        tenant_id: &'a str,
        release_id: &'a str,
        change: ReleaseStateChange<'a>,
    ) -> BoxFuture<'a, Result<ManagementWriteResult<StoredRelease<DetectorRelease>>>> {
        Box::pin(self.set_release_active_idempotent(
            "detector_release",
            tenant_id,
            release_id,
            change,
        ))
    }

    fn monitoring_snapshot<'a>(
        &'a self,
        tenant_id: &'a str,
        observed_at: i64,
    ) -> BoxFuture<'a, Result<MonitoringSnapshot>> {
        Box::pin(self.monitoring_snapshot(tenant_id, observed_at))
    }

    fn monitoring_installation_snapshot(
        &self,
        observed_at: i64,
    ) -> BoxFuture<'_, Result<MonitoringSnapshot>> {
        Box::pin(self.monitoring_installation_snapshot(observed_at))
    }
}

pub(super) struct AuditEvent<'a> {
    pub(super) tenant_id: &'a str,
    pub(super) actor_id: &'a str,
    pub(super) action: &'a str,
    pub(super) resource_type: &'a str,
    pub(super) resource_id: &'a str,
    pub(super) details: serde_json::Value,
    pub(super) occurred_at: i64,
}

pub(super) async fn append_audit(
    transaction: &mut Transaction<'_, Any>,
    dialect: DatabaseDialect,
    event: AuditEvent<'_>,
) -> Result<()> {
    let sql = dialect.render(
        "INSERT INTO guard_audit_events (event_id, tenant_id, actor_id, action, resource_type, resource_id, details_json, occurred_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    );
    database(
        sqlx::query(AssertSqlSafe(sql))
            .bind(new_id("audit")?)
            .bind(event.tenant_id)
            .bind(event.actor_id)
            .bind(event.action)
            .bind(event.resource_type)
            .bind(event.resource_id)
            .bind(json_text(&event.details)?)
            .bind(event.occurred_at)
            .execute(&mut **transaction)
            .await,
    )?;
    Ok(())
}

pub(super) fn new_id(prefix: &str) -> Result<String> {
    let mut bytes = [0_u8; 16];
    getrandom::fill(&mut bytes).context("generate Guard identifier")?;
    Ok(format!("{prefix}_{}", hex::encode(bytes)))
}

pub(super) fn optional_text(value: &str) -> Option<&str> {
    (!value.is_empty()).then_some(value)
}

pub(super) fn json_text<T: Serialize>(value: &T) -> Result<String> {
    serde_json::to_string(value).map_err(Into::into)
}

pub(super) fn json_bytes_text(value: &[u8]) -> Result<String> {
    let value: serde_json::Value = serde_json::from_slice(value)?;
    json_text(&value)
}

pub(super) fn json_decode<T: DeserializeOwned>(value: &str) -> Result<T> {
    serde_json::from_str(value).map_err(Into::into)
}

pub(super) fn enum_text<T: Serialize>(value: T) -> Result<String> {
    let value = serde_json::to_value(value)?;
    value
        .as_str()
        .map(str::to_owned)
        .ok_or_else(|| anyhow!("Guard enum serialization is invalid"))
}

pub(super) fn column<T>(row: &AnyRow, index: usize) -> Result<T>
where
    T: for<'decode> sqlx::Decode<'decode, Any> + sqlx::Type<Any>,
{
    database(row.try_get(index))
}

pub(super) fn database<T, E>(result: std::result::Result<T, E>) -> Result<T>
where
    E: std::error::Error + Send + Sync + 'static,
{
    result.map_err(|_| anyhow!("Guard database operation failed"))
}
