use super::{
    AuditEvent, Store, append_audit, column, database, enum_text, json_bytes_text, json_decode,
    json_text, optional_text,
};
use crate::contract::{
    ConversationMessageDecision, EvaluateContextResponse, HumanReview, SecurityFeedback,
    SecurityFinding,
};
use anyhow::Result;
use serde::Serialize;
use sqlx::{AssertSqlSafe, any::AnyRow};

#[derive(Debug, Clone)]
pub struct StoredDecision {
    pub tenant_id: String,
    pub idempotency_key: String,
    pub request_fingerprint: String,
    pub message_fingerprint: String,
    pub response_json: Vec<u8>,
    pub evidence: ConversationMessageDecision,
    pub active_nonce: String,
    pub expires_at: i64,
}

#[derive(Debug, Clone)]
pub struct StoredContextDecision {
    pub fingerprint: String,
    pub response: EvaluateContextResponse,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ConsumptionStatus {
    Consumed,
    AlreadyUsed,
    Expired,
    Revoked,
    NotFound,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum FindingStatus {
    All,
    Pending,
    Reviewed,
}

#[derive(Debug, Clone, Serialize)]
pub struct FindingList {
    pub total: usize,
    pub items: Vec<FindingListItem>,
}

#[derive(Debug, Clone, Serialize)]
pub struct FindingListItem {
    #[serde(flatten)]
    pub finding: SecurityFinding,
    pub review_status: &'static str,
    #[serde(skip_serializing_if = "String::is_empty")]
    pub review_id: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    pub review_outcome: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    pub review_reason: String,
    #[serde(skip_serializing_if = "is_zero")]
    pub reviewed_at: i64,
}

#[derive(Debug, Clone)]
pub struct StoredReview {
    pub fingerprint: String,
    pub response: HumanReview,
}

#[derive(Debug, Clone)]
pub struct StoredFeedback {
    pub fingerprint: String,
    pub response: SecurityFeedback,
}

impl Store {
    pub async fn find_decision(
        &self,
        tenant_id: &str,
        idempotency_key: &str,
    ) -> Result<Option<StoredDecision>> {
        let sql = self.sql(
            "SELECT tenant_id, idempotency_key, request_fingerprint, message_fingerprint, response_json, evidence_json, COALESCE(active_nonce, ''), expires_at FROM guard_decisions WHERE tenant_id = ? AND idempotency_key = ?",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(idempotency_key)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        row.map(decode_decision).transpose()
    }

    pub async fn find_message_decision(
        &self,
        tenant_id: &str,
        session_id: &str,
        message_id: &str,
    ) -> Result<Option<StoredDecision>> {
        let sql = self.sql(
            "SELECT tenant_id, idempotency_key, request_fingerprint, message_fingerprint, response_json, evidence_json, COALESCE(active_nonce, ''), expires_at FROM guard_decisions WHERE tenant_id = ? AND session_id = ? AND message_id = ?",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(session_id)
                .bind(message_id)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        row.map(decode_decision).transpose()
    }

    pub async fn save_decision(&self, value: &StoredDecision) -> Result<()> {
        let response_json = json_bytes_text(&value.response_json)?;
        let evidence_json = json_text(&value.evidence)?;
        let finding_id = optional_text(&value.evidence.finding_id);
        let active_nonce = optional_text(&value.active_nonce);
        let mut transaction = database(self.database.pool().begin().await)?;
        let sql = self.sql(
            "INSERT INTO guard_decisions (tenant_id, idempotency_key, decision_id, session_id, message_id, finding_id, request_fingerprint, message_fingerprint, response_json, evidence_json, active_nonce, expires_at, decided_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        );
        database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(&value.tenant_id)
                .bind(&value.idempotency_key)
                .bind(&value.evidence.decision_id)
                .bind(&value.evidence.session_id)
                .bind(&value.evidence.message_id)
                .bind(finding_id)
                .bind(&value.request_fingerprint)
                .bind(&value.message_fingerprint)
                .bind(response_json)
                .bind(evidence_json)
                .bind(active_nonce)
                .bind(value.expires_at)
                .bind(value.evidence.decided_at)
                .execute(&mut *transaction)
                .await,
        )?;
        if !value.active_nonce.is_empty() {
            let sql = self.sql(
                "INSERT INTO guard_admission_nonces (nonce, decision_id, expires_at) VALUES (?, ?, ?)",
            );
            database(
                sqlx::query(AssertSqlSafe(sql))
                    .bind(&value.active_nonce)
                    .bind(&value.evidence.decision_id)
                    .bind(value.expires_at)
                    .execute(&mut *transaction)
                    .await,
            )?;
        }
        append_audit(
            &mut transaction,
            self.database.dialect(),
            AuditEvent {
                tenant_id: &value.tenant_id,
                actor_id: "guard",
                action: "decision.created",
                resource_type: "conversation_message_decision",
                resource_id: &value.evidence.decision_id,
                details: serde_json::json!({
                    "verdict": value.evidence.verdict,
                    "risk_level": value.evidence.risk_level,
                    "policy_revision": value.evidence.policy_revision,
                    "detector_release": value.evidence.detector_release,
                }),
                occurred_at: value.evidence.decided_at,
            },
        )
        .await?;
        database(transaction.commit().await)
    }

    pub async fn context_decision(
        &self,
        tenant_id: &str,
        idempotency_key: &str,
    ) -> Result<Option<StoredContextDecision>> {
        let sql = self.sql(
            "SELECT request_fingerprint, response_json FROM guard_context_decisions WHERE tenant_id = ? AND idempotency_key = ?",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(idempotency_key)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        row.map(|row| {
            let fingerprint: String = column(&row, 0)?;
            let response: String = column(&row, 1)?;
            Ok(StoredContextDecision {
                fingerprint,
                response: json_decode(&response)?,
            })
        })
        .transpose()
    }

    pub async fn save_context_decision(
        &self,
        tenant_id: &str,
        idempotency_key: &str,
        fingerprint: &str,
        response: &EvaluateContextResponse,
    ) -> Result<()> {
        let response_json = json_text(response)?;
        let source = enum_text(response.source)?;
        let verdict = enum_text(response.verdict)?;
        let risk_level = enum_text(response.risk_level)?;
        let mut transaction = database(self.database.pool().begin().await)?;
        let sql = self.sql(
            "INSERT INTO guard_context_decisions (decision_id, tenant_id, idempotency_key, request_fingerprint, context_id, source, context_digest, verdict, risk_level, response_json, decided_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        );
        database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(&response.decision_id)
                .bind(tenant_id)
                .bind(idempotency_key)
                .bind(fingerprint)
                .bind(&response.context_id)
                .bind(source)
                .bind(&response.context_digest)
                .bind(verdict)
                .bind(risk_level)
                .bind(response_json)
                .bind(response.decided_at)
                .execute(&mut *transaction)
                .await,
        )?;
        append_audit(
            &mut transaction,
            self.database.dialect(),
            AuditEvent {
                tenant_id,
                actor_id: "guard",
                action: "context.decision_created",
                resource_type: "context_admission_decision",
                resource_id: &response.decision_id,
                details: serde_json::json!({
                    "source": response.source,
                    "verdict": response.verdict,
                    "risk_level": response.risk_level,
                    "policy_revision": response.policy_revision,
                    "detector_release": response.detector_release,
                }),
                occurred_at: response.decided_at,
            },
        )
        .await?;
        database(transaction.commit().await)
    }

    pub async fn replace_decision_response(
        &self,
        stored: &StoredDecision,
        response_json: &[u8],
        evidence: &ConversationMessageDecision,
        nonce: &str,
        issued_at: i64,
        expires_at: i64,
    ) -> Result<bool> {
        let next_response = json_bytes_text(response_json)?;
        let previous_response = json_bytes_text(&stored.response_json)?;
        let evidence_json = json_text(evidence)?;
        let mut transaction = database(self.database.pool().begin().await)?;
        if !stored.active_nonce.is_empty() {
            let sql = self.sql(
                "SELECT consumed_at FROM guard_admission_nonces WHERE nonce = ? AND decision_id = ?",
            );
            let consumed_at: Option<i64> = database(
                sqlx::query_scalar(AssertSqlSafe(sql))
                    .bind(&stored.active_nonce)
                    .bind(&stored.evidence.decision_id)
                    .fetch_optional(&mut *transaction)
                    .await,
            )?
            .flatten();
            if consumed_at.is_some() {
                database(transaction.rollback().await)?;
                return Ok(false);
            }
        }
        let sql = self.sql(
            "UPDATE guard_decisions SET response_json = ?, evidence_json = ?, active_nonce = ?, expires_at = ? WHERE tenant_id = ? AND idempotency_key = ? AND request_fingerprint = ? AND response_json = ?",
        );
        let updated = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(next_response)
                .bind(evidence_json)
                .bind(nonce)
                .bind(expires_at)
                .bind(&stored.tenant_id)
                .bind(&stored.idempotency_key)
                .bind(&stored.request_fingerprint)
                .bind(previous_response)
                .execute(&mut *transaction)
                .await,
        )?
        .rows_affected();
        if updated != 1 {
            database(transaction.rollback().await)?;
            return Ok(false);
        }
        if !stored.active_nonce.is_empty() {
            let sql = self.sql(
                "UPDATE guard_admission_nonces SET revoked_at = ? WHERE nonce = ? AND consumed_at IS NULL AND revoked_at IS NULL",
            );
            database(
                sqlx::query(AssertSqlSafe(sql))
                    .bind(issued_at)
                    .bind(&stored.active_nonce)
                    .execute(&mut *transaction)
                    .await,
            )?;
        }
        let sql = self.sql(
            "INSERT INTO guard_admission_nonces (nonce, decision_id, expires_at) VALUES (?, ?, ?)",
        );
        database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(nonce)
                .bind(&evidence.decision_id)
                .bind(expires_at)
                .execute(&mut *transaction)
                .await,
        )?;
        database(transaction.commit().await)?;
        Ok(true)
    }

    pub async fn consume_admission(
        &self,
        nonce: &str,
        decision_id: &str,
        consumption_id: &str,
        expires_at: i64,
        consumed_at: i64,
    ) -> Result<(ConsumptionStatus, i64)> {
        let mut transaction = database(self.database.pool().begin().await)?;
        let sql = self.sql(
            "UPDATE guard_admission_nonces SET consumption_id = ?, consumed_at = ? WHERE nonce = ? AND decision_id = ? AND expires_at = ? AND consumed_at IS NULL AND revoked_at IS NULL AND expires_at > ?",
        );
        let updated = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(consumption_id)
                .bind(consumed_at)
                .bind(nonce)
                .bind(decision_id)
                .bind(expires_at)
                .bind(consumed_at)
                .execute(&mut *transaction)
                .await,
        )?
        .rows_affected();
        if updated == 1 {
            database(transaction.commit().await)?;
            return Ok((ConsumptionStatus::Consumed, consumed_at));
        }
        let sql = self.sql(
            "SELECT decision_id, expires_at, consumption_id, consumed_at, revoked_at FROM guard_admission_nonces WHERE nonce = ?",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(nonce)
                .fetch_optional(&mut *transaction)
                .await,
        )?;
        database(transaction.rollback().await)?;
        let Some(row) = row else {
            return Ok((ConsumptionStatus::NotFound, 0));
        };
        let stored_decision: String = column(&row, 0)?;
        let stored_expiry: i64 = column(&row, 1)?;
        let stored_consumption: Option<String> = column(&row, 2)?;
        let stored_consumed_at: Option<i64> = column(&row, 3)?;
        let revoked_at: Option<i64> = column(&row, 4)?;
        if stored_decision != decision_id || stored_expiry != expires_at {
            return Ok((ConsumptionStatus::NotFound, 0));
        }
        if revoked_at.is_some() {
            return Ok((ConsumptionStatus::Revoked, 0));
        }
        if let Some(value) = stored_consumed_at {
            if stored_consumption.as_deref() == Some(consumption_id) {
                return Ok((ConsumptionStatus::Consumed, value));
            }
            return Ok((ConsumptionStatus::AlreadyUsed, 0));
        }
        if stored_expiry <= consumed_at {
            return Ok((ConsumptionStatus::Expired, 0));
        }
        Ok((ConsumptionStatus::AlreadyUsed, 0))
    }

    pub async fn decision(
        &self,
        tenant_id: &str,
        decision_id: &str,
    ) -> Result<Option<ConversationMessageDecision>> {
        let sql = self.sql(
            "SELECT evidence_json FROM guard_decisions WHERE tenant_id = ? AND decision_id = ?",
        );
        let payload: Option<String> = database(
            sqlx::query_scalar(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(decision_id)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        payload.map(|value| json_decode(&value)).transpose()
    }

    pub async fn finding(
        &self,
        tenant_id: &str,
        finding_id: &str,
    ) -> Result<Option<SecurityFinding>> {
        let sql = self.sql(
            "SELECT evidence_json FROM guard_decisions WHERE tenant_id = ? AND finding_id = ?",
        );
        let payload: Option<String> = database(
            sqlx::query_scalar(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(finding_id)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        payload
            .map(|value| {
                json_decode::<ConversationMessageDecision>(&value).map(finding_from_decision)
            })
            .transpose()
    }

    pub async fn list_findings(
        &self,
        tenant_id: &str,
        status: FindingStatus,
        limit: usize,
        offset: usize,
    ) -> Result<FindingList> {
        let status_sql = match status {
            FindingStatus::All => "1 = 1",
            FindingStatus::Pending => "review.review_id IS NULL",
            FindingStatus::Reviewed => "review.review_id IS NOT NULL",
        };
        let count_sql = self.sql(&format!(
            "SELECT COUNT(*) FROM guard_decisions AS decision LEFT JOIN guard_reviews AS review ON review.tenant_id = decision.tenant_id AND review.finding_id = decision.finding_id WHERE decision.tenant_id = ? AND decision.finding_id IS NOT NULL AND {status_sql}"
        ));
        let total: i64 = database(
            sqlx::query_scalar(AssertSqlSafe(count_sql))
                .bind(tenant_id)
                .fetch_one(self.database.pool())
                .await,
        )?;
        let items_sql = self.sql(&format!(
            "SELECT decision.evidence_json, COALESCE(review.review_id, ''), COALESCE(review.outcome, ''), COALESCE(review.reason, ''), COALESCE(review.reviewed_at, 0) FROM guard_decisions AS decision LEFT JOIN guard_reviews AS review ON review.tenant_id = decision.tenant_id AND review.finding_id = decision.finding_id WHERE decision.tenant_id = ? AND decision.finding_id IS NOT NULL AND {status_sql} ORDER BY decision.decided_at DESC LIMIT ? OFFSET ?"
        ));
        let rows = database(
            sqlx::query(AssertSqlSafe(items_sql))
                .bind(tenant_id)
                .bind(i64::try_from(limit)?)
                .bind(i64::try_from(offset)?)
                .fetch_all(self.database.pool())
                .await,
        )?;
        let mut items = Vec::with_capacity(rows.len());
        for row in rows {
            let evidence: String = column(&row, 0)?;
            let review_id: String = column(&row, 1)?;
            items.push(FindingListItem {
                finding: finding_from_decision(json_decode(&evidence)?),
                review_status: if review_id.is_empty() {
                    "pending"
                } else {
                    "reviewed"
                },
                review_id,
                review_outcome: column(&row, 2)?,
                review_reason: column(&row, 3)?,
                reviewed_at: column(&row, 4)?,
            });
        }
        Ok(FindingList {
            total: usize::try_from(total)?,
            items,
        })
    }

    pub async fn review_by_finding(
        &self,
        tenant_id: &str,
        finding_id: &str,
    ) -> Result<Option<StoredReview>> {
        let sql = self.sql(
            "SELECT request_fingerprint, response_json FROM guard_reviews WHERE tenant_id = ? AND finding_id = ?",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(finding_id)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        decode_stored_review(row)
    }

    pub async fn review_by_idempotency(
        &self,
        tenant_id: &str,
        idempotency_key: &str,
    ) -> Result<Option<StoredReview>> {
        let sql = self.sql(
            "SELECT request_fingerprint, response_json FROM guard_reviews WHERE tenant_id = ? AND idempotency_key = ?",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(idempotency_key)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        decode_stored_review(row)
    }

    pub async fn save_review(
        &self,
        tenant_id: &str,
        idempotency_key: &str,
        fingerprint: &str,
        review: &HumanReview,
    ) -> Result<()> {
        let response = json_text(review)?;
        let outcome = enum_text(review.outcome)?;
        let reason = enum_text(review.reason)?;
        let mut transaction = database(self.database.pool().begin().await)?;
        let sql = self.sql(
            "INSERT INTO guard_reviews (review_id, tenant_id, idempotency_key, request_fingerprint, finding_id, decision_id, outcome, reason, actor_id, response_json, reviewed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        );
        database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(&review.review_id)
                .bind(tenant_id)
                .bind(idempotency_key)
                .bind(fingerprint)
                .bind(&review.finding_id)
                .bind(&review.decision_id)
                .bind(&outcome)
                .bind(&reason)
                .bind(&review.actor_id)
                .bind(response)
                .bind(review.reviewed_at)
                .execute(&mut *transaction)
                .await,
        )?;
        append_audit(
            &mut transaction,
            self.database.dialect(),
            AuditEvent {
                tenant_id,
                actor_id: &review.actor_id,
                action: "finding.reviewed",
                resource_type: "security_finding",
                resource_id: &review.finding_id,
                details: serde_json::json!({"outcome": outcome, "reason": reason}),
                occurred_at: review.reviewed_at,
            },
        )
        .await?;
        database(transaction.commit().await)
    }

    pub async fn feedback_by_idempotency(
        &self,
        tenant_id: &str,
        idempotency_key: &str,
    ) -> Result<Option<StoredFeedback>> {
        let sql = self.sql(
            "SELECT request_fingerprint, response_json FROM guard_feedback WHERE tenant_id = ? AND idempotency_key = ?",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(idempotency_key)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        row.map(|row| {
            let response: String = column(&row, 1)?;
            Ok(StoredFeedback {
                fingerprint: column(&row, 0)?,
                response: json_decode(&response)?,
            })
        })
        .transpose()
    }

    pub async fn save_feedback(
        &self,
        tenant_id: &str,
        idempotency_key: &str,
        fingerprint: &str,
        feedback: &SecurityFeedback,
    ) -> Result<()> {
        let response = json_text(feedback)?;
        let kind = enum_text(feedback.kind)?;
        let mut transaction = database(self.database.pool().begin().await)?;
        let sql = self.sql(
            "INSERT INTO guard_feedback (feedback_id, tenant_id, idempotency_key, request_fingerprint, decision_id, kind, actor_id, response_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        );
        database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(&feedback.feedback_id)
                .bind(tenant_id)
                .bind(idempotency_key)
                .bind(fingerprint)
                .bind(&feedback.decision_id)
                .bind(&kind)
                .bind(&feedback.actor_id)
                .bind(response)
                .bind(feedback.created_at)
                .execute(&mut *transaction)
                .await,
        )?;
        append_audit(
            &mut transaction,
            self.database.dialect(),
            AuditEvent {
                tenant_id,
                actor_id: &feedback.actor_id,
                action: "security_feedback.created",
                resource_type: "conversation_message_decision",
                resource_id: &feedback.decision_id,
                details: serde_json::json!({"kind": kind}),
                occurred_at: feedback.created_at,
            },
        )
        .await?;
        database(transaction.commit().await)
    }
}

fn decode_decision(row: AnyRow) -> Result<StoredDecision> {
    let response_json: String = column(&row, 4)?;
    let evidence_json: String = column(&row, 5)?;
    Ok(StoredDecision {
        tenant_id: column(&row, 0)?,
        idempotency_key: column(&row, 1)?,
        request_fingerprint: column(&row, 2)?,
        message_fingerprint: column(&row, 3)?,
        response_json: response_json.into_bytes(),
        evidence: json_decode(&evidence_json)?,
        active_nonce: column(&row, 6)?,
        expires_at: column(&row, 7)?,
    })
}

fn decode_stored_review(row: Option<AnyRow>) -> Result<Option<StoredReview>> {
    row.map(|row| {
        let response: String = column(&row, 1)?;
        Ok(StoredReview {
            fingerprint: column(&row, 0)?,
            response: json_decode(&response)?,
        })
    })
    .transpose()
}

fn finding_from_decision(decision: ConversationMessageDecision) -> SecurityFinding {
    SecurityFinding {
        finding_id: decision.finding_id,
        decision_id: decision.decision_id,
        tenant_id: decision.tenant_id,
        organization_id: decision.organization_id,
        user_id: decision.user_id,
        role_key: decision.role_key,
        device_id: decision.device_id,
        source: decision.source,
        workspace_id: decision.workspace_id,
        session_id: decision.session_id,
        conversation_revision: decision.conversation_revision,
        message_id: decision.message_id,
        message_use: decision.message_use,
        run_id: decision.run_id,
        verdict: decision.verdict,
        risk_level: decision.risk_level,
        reason_codes: decision.reason_codes,
        allowed_actions: decision.allowed_actions,
        message_digest: decision.message_digest,
        canonical_message_digest: decision.canonical_message_digest,
        attachment_digest: decision.attachment_digest,
        context_digest: decision.context_digest,
        policy_revision: decision.policy_revision,
        detector_release: decision.detector_release,
        created_at: decision.decided_at,
    }
}

const fn is_zero(value: &i64) -> bool {
    *value == 0
}
