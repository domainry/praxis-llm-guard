use super::{AuditEvent, Store, append_audit, column, database, json_decode, json_text, new_id};
use crate::database::DatabaseDialect;
use anyhow::{Result, anyhow, bail};
use serde::{Deserialize, Serialize, de::DeserializeOwned};
use sqlx::{Any, AssertSqlSafe, Transaction, any::AnyRow};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StoredRelease<T> {
    pub payload: T,
    pub revision: i64,
    pub active: bool,
    pub rollout_percentage: i32,
    pub activated_at: i64,
}

pub struct ManagementWriteContext<'a> {
    pub user_id: &'a str,
    pub authorization_revision: &'a str,
    pub endpoint_policy: &'a str,
    pub idempotency_key_digest: &'a str,
    pub request_fingerprint: &'a str,
}

pub enum ManagementWriteResult<T> {
    Applied(T),
    Replayed(T),
    IdempotencyConflict,
    NotFound,
    VersionConflict,
}

pub struct ReleaseStateChange<'a> {
    pub active: bool,
    pub rollout_percentage: i32,
    pub expected_revision: i64,
    pub management: ManagementWriteContext<'a>,
    pub occurred_at: i64,
}

impl Store {
    pub async fn insert_release_idempotent<T: Serialize + DeserializeOwned>(
        &self,
        kind: &str,
        release_id: &str,
        tenant_id: &str,
        payload: &T,
        management: ManagementWriteContext<'_>,
        created_at: i64,
    ) -> Result<ManagementWriteResult<T>> {
        let table = release_table(kind)?;
        let payload = json_text(payload)?;
        let mut transaction = database(self.database.pool().begin().await)?;
        match reserve_management_receipt::<T>(
            &mut transaction,
            self.database.dialect(),
            tenant_id,
            &management,
            ManagementReceiptPayload {
                resource_type: kind,
                resource_id: release_id,
                response_json: &payload,
                created_at,
            },
        )
        .await?
        {
            ReceiptReservation::Reserved => {}
            ReceiptReservation::Replayed(response) => {
                database(transaction.commit().await)?;
                return Ok(ManagementWriteResult::Replayed(response));
            }
            ReceiptReservation::Conflict => {
                database(transaction.rollback().await)?;
                return Ok(ManagementWriteResult::IdempotencyConflict);
            }
        }
        let sql = self.sql(&format!(
            "INSERT INTO {table} (release_id, tenant_id, payload_json, created_at) VALUES (?, ?, ?, ?)"
        ));
        database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(release_id)
                .bind(tenant_id)
                .bind(&payload)
                .bind(created_at)
                .execute(&mut *transaction)
                .await,
        )?;
        let action = format!("{kind}.created");
        append_audit(
            &mut transaction,
            self.database.dialect(),
            AuditEvent {
                tenant_id,
                actor_id: management.user_id,
                action: &action,
                resource_type: kind,
                resource_id: release_id,
                details: serde_json::json!({}),
                occurred_at: created_at,
            },
        )
        .await?;
        database(transaction.commit().await)?;
        Ok(ManagementWriteResult::Applied(json_decode(&payload)?))
    }

    pub async fn release<T: DeserializeOwned>(
        &self,
        kind: &str,
        tenant_id: &str,
        release_id: &str,
    ) -> Result<Option<StoredRelease<T>>> {
        let table = release_table(kind)?;
        let sql = self.sql(&format!(
            "SELECT payload_json, revision, active, rollout_percentage, COALESCE(activated_at, 0) FROM {table} WHERE tenant_id = ? AND release_id = ?"
        ));
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(release_id)
                .fetch_optional(self.database.pool())
                .await,
        )?;
        row.map(decode_release).transpose()
    }

    pub async fn count_releases(
        &self,
        kind: &str,
        tenant_id: &str,
        active_only: bool,
    ) -> Result<usize> {
        let table = release_table(kind)?;
        let sql = self.sql(&format!(
            "SELECT COUNT(*) FROM {table} WHERE tenant_id = ? AND (? = 0 OR active = 1)"
        ));
        let total: i64 = database(
            sqlx::query_scalar(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(if active_only { 1_i64 } else { 0_i64 })
                .fetch_one(self.database.pool())
                .await,
        )?;
        Ok(usize::try_from(total)?)
    }

    pub async fn list_releases<T: DeserializeOwned>(
        &self,
        kind: &str,
        tenant_id: &str,
        active_only: bool,
        limit: Option<usize>,
        offset: usize,
    ) -> Result<Vec<StoredRelease<T>>> {
        let table = release_table(kind)?;
        let sql = self.sql(&format!(
            "SELECT payload_json, revision, active, rollout_percentage, COALESCE(activated_at, 0) FROM {table} WHERE tenant_id = ? AND (? = 0 OR active = 1) ORDER BY created_at DESC LIMIT ? OFFSET ?"
        ));
        let limit = limit.map(i64::try_from).transpose()?.unwrap_or(i64::MAX);
        let rows = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(if active_only { 1_i64 } else { 0_i64 })
                .bind(limit)
                .bind(i64::try_from(offset)?)
                .fetch_all(self.database.pool())
                .await,
        )?;
        rows.into_iter().map(decode_release).collect()
    }

    pub async fn set_release_active_idempotent<T: Serialize + DeserializeOwned>(
        &self,
        kind: &str,
        tenant_id: &str,
        release_id: &str,
        change: ReleaseStateChange<'_>,
    ) -> Result<ManagementWriteResult<StoredRelease<T>>> {
        let table = release_table(kind)?;
        let mut transaction = database(self.database.pool().begin().await)?;
        if let Some(receipt) = load_management_receipt::<StoredRelease<T>>(
            &mut transaction,
            self.database.dialect(),
            tenant_id,
            &change.management,
        )
        .await?
        {
            database(transaction.commit().await)?;
            return Ok(
                if receipt.authorization_revision == change.management.authorization_revision
                    && receipt.request_fingerprint == change.management.request_fingerprint
                {
                    ManagementWriteResult::Replayed(receipt.response)
                } else {
                    ManagementWriteResult::IdempotencyConflict
                },
            );
        }
        let select = self.database.dialect().render(&format!(
            "SELECT payload_json, revision, active, rollout_percentage, COALESCE(activated_at, 0) FROM {table} WHERE tenant_id = ? AND release_id = ?"
        ));
        let row = database(
            sqlx::query(AssertSqlSafe(select))
                .bind(tenant_id)
                .bind(release_id)
                .fetch_optional(&mut *transaction)
                .await,
        )?;
        let Some(row) = row else {
            database(transaction.rollback().await)?;
            return Ok(ManagementWriteResult::NotFound);
        };
        let stored = decode_release::<T>(row)?;
        if stored.revision != change.expected_revision {
            database(transaction.rollback().await)?;
            return Ok(ManagementWriteResult::VersionConflict);
        }
        let next_revision = stored
            .revision
            .checked_add(1)
            .filter(|_| stored.revision > 0)
            .ok_or_else(|| anyhow!("Guard release revision is invalid"))?;
        let active_value = if change.active { 1_i64 } else { 0_i64 };
        let activated_at = change.active.then_some(change.occurred_at);
        let response = StoredRelease {
            payload: stored.payload,
            revision: next_revision,
            active: change.active,
            rollout_percentage: change.rollout_percentage,
            activated_at: activated_at.unwrap_or_default(),
        };
        let response_json = json_text(&response)?;
        match reserve_management_receipt::<StoredRelease<T>>(
            &mut transaction,
            self.database.dialect(),
            tenant_id,
            &change.management,
            ManagementReceiptPayload {
                resource_type: kind,
                resource_id: release_id,
                response_json: &response_json,
                created_at: change.occurred_at,
            },
        )
        .await?
        {
            ReceiptReservation::Reserved => {}
            ReceiptReservation::Replayed(response) => {
                database(transaction.commit().await)?;
                return Ok(ManagementWriteResult::Replayed(response));
            }
            ReceiptReservation::Conflict => {
                database(transaction.rollback().await)?;
                return Ok(ManagementWriteResult::IdempotencyConflict);
            }
        }
        let sql = self.sql(&format!(
            "UPDATE {table} SET active = ?, rollout_percentage = ?, activated_at = ?, revision = ? WHERE tenant_id = ? AND release_id = ? AND revision = ?"
        ));
        let updated = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(active_value)
                .bind(i64::from(change.rollout_percentage))
                .bind(activated_at)
                .bind(response.revision)
                .bind(tenant_id)
                .bind(release_id)
                .bind(change.expected_revision)
                .execute(&mut *transaction)
                .await,
        )?
        .rows_affected();
        if updated == 0 {
            database(transaction.rollback().await)?;
            return Ok(ManagementWriteResult::VersionConflict);
        }
        let action = if change.active {
            format!("{kind}.activated")
        } else {
            format!("{kind}.deactivated")
        };
        append_audit(
            &mut transaction,
            self.database.dialect(),
            AuditEvent {
                tenant_id,
                actor_id: change.management.user_id,
                action: &action,
                resource_type: kind,
                resource_id: release_id,
                details: serde_json::json!({
                    "rollout_percentage": change.rollout_percentage,
                    "previous_revision": change.expected_revision,
                    "revision": response.revision,
                }),
                occurred_at: change.occurred_at,
            },
        )
        .await?;
        database(transaction.commit().await)?;
        Ok(ManagementWriteResult::Applied(response))
    }
}

fn decode_release<T: DeserializeOwned>(row: AnyRow) -> Result<StoredRelease<T>> {
    let payload: String = column(&row, 0)?;
    let active: i64 = column(&row, 2)?;
    let rollout_percentage: i64 = column(&row, 3)?;
    Ok(StoredRelease {
        payload: json_decode(&payload)?,
        revision: column(&row, 1)?,
        active: active == 1,
        rollout_percentage: i32::try_from(rollout_percentage)?,
        activated_at: column(&row, 4)?,
    })
}

struct StoredManagementReceipt<T> {
    receipt_id: String,
    authorization_revision: String,
    request_fingerprint: String,
    response: T,
}

enum ReceiptReservation<T> {
    Reserved,
    Replayed(T),
    Conflict,
}

struct ManagementReceiptPayload<'a> {
    resource_type: &'a str,
    resource_id: &'a str,
    response_json: &'a str,
    created_at: i64,
}

async fn reserve_management_receipt<T: DeserializeOwned>(
    transaction: &mut Transaction<'_, Any>,
    dialect: DatabaseDialect,
    tenant_id: &str,
    management: &ManagementWriteContext<'_>,
    payload: ManagementReceiptPayload<'_>,
) -> Result<ReceiptReservation<T>> {
    let receipt_id = new_id("management_receipt")?;
    let insert = match dialect {
        #[cfg(test)]
        DatabaseDialect::MySql => "INSERT INTO guard_management_operation_receipts (receipt_id, tenant_id, user_id, authorization_revision, endpoint_policy, idempotency_key_digest, request_fingerprint, resource_type, resource_id, response_json, created_at_ms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE receipt_id = receipt_id".to_owned(),
        _ => dialect.render(
            "INSERT INTO guard_management_operation_receipts (receipt_id, tenant_id, user_id, authorization_revision, endpoint_policy, idempotency_key_digest, request_fingerprint, resource_type, resource_id, response_json, created_at_ms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (tenant_id, user_id, endpoint_policy, idempotency_key_digest) DO NOTHING",
        ),
    };
    database(
        sqlx::query(AssertSqlSafe(insert))
            .bind(&receipt_id)
            .bind(tenant_id)
            .bind(management.user_id)
            .bind(management.authorization_revision)
            .bind(management.endpoint_policy)
            .bind(management.idempotency_key_digest)
            .bind(management.request_fingerprint)
            .bind(payload.resource_type)
            .bind(payload.resource_id)
            .bind(payload.response_json)
            .bind(payload.created_at)
            .execute(&mut **transaction)
            .await,
    )?;
    let stored = load_management_receipt::<T>(transaction, dialect, tenant_id, management)
        .await?
        .ok_or_else(|| anyhow!("Guard management operation receipt is unavailable"))?;
    if stored.receipt_id == receipt_id {
        return Ok(ReceiptReservation::Reserved);
    }
    if stored.authorization_revision == management.authorization_revision
        && stored.request_fingerprint == management.request_fingerprint
    {
        Ok(ReceiptReservation::Replayed(stored.response))
    } else {
        Ok(ReceiptReservation::Conflict)
    }
}

async fn load_management_receipt<T: DeserializeOwned>(
    transaction: &mut Transaction<'_, Any>,
    dialect: DatabaseDialect,
    tenant_id: &str,
    management: &ManagementWriteContext<'_>,
) -> Result<Option<StoredManagementReceipt<T>>> {
    let select = dialect.render(
        "SELECT receipt_id, authorization_revision, request_fingerprint, response_json FROM guard_management_operation_receipts WHERE tenant_id = ? AND user_id = ? AND endpoint_policy = ? AND idempotency_key_digest = ?",
    );
    let row = database(
        sqlx::query(AssertSqlSafe(select))
            .bind(tenant_id)
            .bind(management.user_id)
            .bind(management.endpoint_policy)
            .bind(management.idempotency_key_digest)
            .fetch_optional(&mut **transaction)
            .await,
    )?;
    row.map(|row| {
        let response_json: String = column(&row, 3)?;
        Ok(StoredManagementReceipt {
            receipt_id: column(&row, 0)?,
            authorization_revision: column(&row, 1)?,
            request_fingerprint: column(&row, 2)?,
            response: json_decode(&response_json)?,
        })
    })
    .transpose()
}

fn release_table(kind: &str) -> Result<&'static str> {
    match kind {
        "policy_release" => Ok("guard_policy_releases"),
        "detector_release" => Ok("guard_detector_releases"),
        _ => bail!("unknown Guard release kind"),
    }
}
