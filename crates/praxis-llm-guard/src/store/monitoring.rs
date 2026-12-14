use super::{Store, column, database};
use anyhow::{Result, bail};
use sqlx::{AssertSqlSafe, any::AnyRow};

#[derive(Debug, Clone, Default)]
pub struct MonitoringSnapshot {
    pub depth: u64,
    pub oldest_pending_at: Option<i64>,
    pub arrivals: u64,
    pub completions: u64,
}

impl Store {
    pub async fn monitoring_snapshot(
        &self,
        tenant_id: &str,
        observed_at: i64,
    ) -> Result<MonitoringSnapshot> {
        if tenant_id.trim().is_empty() || observed_at <= 0 {
            bail!("Guard monitoring scope is invalid");
        }
        let cutoff = observed_at.saturating_sub(5 * 60 * 1_000);
        let sql = self.sql(
            "SELECT \
                (SELECT COUNT(*) FROM guard_decisions AS decision LEFT JOIN guard_reviews AS review ON review.tenant_id = decision.tenant_id AND review.finding_id = decision.finding_id WHERE decision.tenant_id = ? AND decision.finding_id IS NOT NULL AND review.review_id IS NULL), \
                (SELECT COALESCE(MIN(decision.decided_at), 0) FROM guard_decisions AS decision LEFT JOIN guard_reviews AS review ON review.tenant_id = decision.tenant_id AND review.finding_id = decision.finding_id WHERE decision.tenant_id = ? AND decision.finding_id IS NOT NULL AND review.review_id IS NULL), \
                (SELECT COUNT(*) FROM guard_decisions WHERE tenant_id = ? AND finding_id IS NOT NULL AND decided_at >= ? AND decided_at <= ?), \
                (SELECT COUNT(*) FROM guard_reviews WHERE tenant_id = ? AND reviewed_at >= ? AND reviewed_at <= ?)",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(tenant_id)
                .bind(tenant_id)
                .bind(tenant_id)
                .bind(cutoff)
                .bind(observed_at)
                .bind(tenant_id)
                .bind(cutoff)
                .bind(observed_at)
                .fetch_one(self.database.pool())
                .await,
        )?;
        decode_monitoring_snapshot(&row)
    }

    pub async fn monitoring_installation_snapshot(
        &self,
        observed_at: i64,
    ) -> Result<MonitoringSnapshot> {
        if observed_at <= 0 {
            bail!("Guard monitoring scope is invalid");
        }
        let cutoff = observed_at.saturating_sub(5 * 60 * 1_000);
        let sql = self.sql(
            "SELECT \
                (SELECT COUNT(*) FROM guard_decisions AS decision LEFT JOIN guard_reviews AS review ON review.tenant_id = decision.tenant_id AND review.finding_id = decision.finding_id WHERE decision.finding_id IS NOT NULL AND review.review_id IS NULL), \
                (SELECT COALESCE(MIN(decision.decided_at), 0) FROM guard_decisions AS decision LEFT JOIN guard_reviews AS review ON review.tenant_id = decision.tenant_id AND review.finding_id = decision.finding_id WHERE decision.finding_id IS NOT NULL AND review.review_id IS NULL), \
                (SELECT COUNT(*) FROM guard_decisions WHERE finding_id IS NOT NULL AND decided_at >= ? AND decided_at <= ?), \
                (SELECT COUNT(*) FROM guard_reviews WHERE reviewed_at >= ? AND reviewed_at <= ?)",
        );
        let row = database(
            sqlx::query(AssertSqlSafe(sql))
                .bind(cutoff)
                .bind(observed_at)
                .bind(cutoff)
                .bind(observed_at)
                .fetch_one(self.database.pool())
                .await,
        )?;
        decode_monitoring_snapshot(&row)
    }
}

fn decode_monitoring_snapshot(row: &AnyRow) -> Result<MonitoringSnapshot> {
    let depth: i64 = column(row, 0)?;
    let oldest_pending_at: i64 = column(row, 1)?;
    let arrivals: i64 = column(row, 2)?;
    let completions: i64 = column(row, 3)?;
    Ok(MonitoringSnapshot {
        depth: u64::try_from(depth)?,
        oldest_pending_at: (oldest_pending_at > 0).then_some(oldest_pending_at),
        arrivals: u64::try_from(arrivals)?,
        completions: u64::try_from(completions)?,
    })
}
