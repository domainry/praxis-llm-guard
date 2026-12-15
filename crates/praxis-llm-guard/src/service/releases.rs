use super::{ManagementCommand, Service, fingerprint, new_id, now_millis, valid_identifier};
use crate::{
    contract::{
        CreateDetectorReleaseRequest, CreatePolicyReleaseRequest, DETECTOR_CONTRACT_VERSION,
        DetectorCondition, DetectorRelease, DetectorReleaseDefinition, DetectorReleaseList,
        DetectorRuleDefinition, DetectorRuleMode, EvaluateConversationMessageRequest,
        POLICY_CONTRACT_VERSION, PolicyRelease, PolicyReleaseDefinition, PolicyReleaseList,
        RiskDispositions, RiskLevel, RiskThresholds, Verdict,
    },
    detector,
    error::{AppError, AppResult},
    store::{ManagementWriteContext, ManagementWriteResult, ReleaseStateChange, StoredRelease},
};
use sha2::{Digest, Sha256};

const DEFAULT_POLICY_REVISION: &str = "conversation-message-default-v1";
const MANAGEMENT_RELEASE_LIST_LIMIT: usize = 200;

pub(super) struct EffectivePolicy {
    pub(super) revision: String,
    pub(super) dispositions: RiskDispositions,
}

impl Service {
    pub async fn create_policy_release(
        &self,
        input: CreatePolicyReleaseRequest,
        command: ManagementCommand,
    ) -> AppResult<PolicyRelease> {
        validate_policy_request(&input)?;
        validate_management_command(&command, crate::management::POLICY_CREATE, false)?;
        let request_fingerprint = fingerprint(&input).map_err(AppError::internal)?;
        let idempotency_key_digest = management_idempotency_digest(&command.idempotency_key);
        let created_at = now_millis();
        let definition = PolicyReleaseDefinition {
            contract_version: POLICY_CONTRACT_VERSION.to_owned(),
            release_id: new_id("policy_release").map_err(AppError::internal)?,
            policy_id: input.policy_id.clone(),
            tenant_id: input.tenant_id.clone(),
            organization_id: input.organization_id.clone(),
            role_key: input.role_key.clone(),
            source: input.source,
            priority: input.priority,
            dispositions: input.dispositions.clone(),
            created_at,
        };
        let payload = serde_json::to_vec(&definition).map_err(AppError::internal)?;
        let (key_id, signature) = self.signer.sign_policy_release(&payload);
        let release = PolicyRelease {
            definition,
            key_id,
            signature,
            revision: 1,
            active: false,
            rollout_percentage: 0,
            activated_at: 0,
        };
        self.store
            .insert_policy_release_idempotent(
                &release.definition.release_id,
                &release.definition.tenant_id,
                &release,
                ManagementWriteContext {
                    user_id: &input.actor_id,
                    authorization_revision: &command.authorization_revision,
                    endpoint_policy: &command.endpoint_policy,
                    idempotency_key_digest: &idempotency_key_digest,
                    request_fingerprint: &request_fingerprint,
                },
                created_at,
            )
            .await
            .map_err(AppError::internal)
            .and_then(management_create_result)
    }

    pub async fn list_policy_releases(&self, tenant_id: &str) -> AppResult<PolicyReleaseList> {
        self.list_policy_releases_page(tenant_id, MANAGEMENT_RELEASE_LIST_LIMIT, 1)
            .await
    }

    pub async fn list_policy_releases_page(
        &self,
        tenant_id: &str,
        limit: usize,
        page: usize,
    ) -> AppResult<PolicyReleaseList> {
        let tenant_id = tenant_id.trim();
        if !valid_identifier(tenant_id, 200)
            || !(1..=MANAGEMENT_RELEASE_LIST_LIMIT).contains(&limit)
            || page == 0
        {
            return Err(AppError::bad_request("policy release query is invalid"));
        }
        let offset = page
            .checked_sub(1)
            .and_then(|value| value.checked_mul(limit))
            .ok_or_else(|| AppError::bad_request("policy release query is invalid"))?;
        let total = self
            .store
            .count_policy_releases(tenant_id, false)
            .await
            .map_err(AppError::internal)?;
        let items = self
            .store
            .list_policy_releases(tenant_id, false, Some(limit), offset)
            .await
            .map_err(AppError::internal)?
            .into_iter()
            .map(apply_policy_state)
            .collect::<Vec<_>>();
        for release in &items {
            self.verify_policy_release(release)?;
        }
        Ok(PolicyReleaseList { total, items })
    }

    pub async fn set_policy_release_active(
        &self,
        tenant_id: &str,
        release_id: &str,
        active: bool,
        rollout_percentage: i32,
        actor_id: &str,
        command: ManagementCommand,
    ) -> AppResult<Option<PolicyRelease>> {
        validate_release_change(release_id, active, rollout_percentage, actor_id)?;
        validate_management_command(
            &command,
            if active {
                crate::management::POLICY_ACTIVATE
            } else {
                crate::management::POLICY_DEACTIVATE
            },
            true,
        )?;
        let expected_revision = command
            .expected_revision
            .ok_or_else(|| AppError::bad_request("management expected revision is required"))?;
        let request_fingerprint = management_release_change_fingerprint(
            release_id,
            active,
            rollout_percentage,
            expected_revision,
        )
        .map_err(AppError::internal)?;
        let idempotency_key_digest = management_idempotency_digest(&command.idempotency_key);
        if active {
            let stored = self
                .store
                .policy_release(tenant_id, release_id)
                .await
                .map_err(AppError::internal)?;
            if let Some(stored) = stored {
                self.verify_policy_release(&apply_policy_state(stored))?;
            }
        }
        self.store
            .set_policy_release_active_idempotent(
                tenant_id,
                release_id,
                ReleaseStateChange {
                    active,
                    rollout_percentage,
                    expected_revision,
                    management: ManagementWriteContext {
                        user_id: actor_id,
                        authorization_revision: &command.authorization_revision,
                        endpoint_policy: &command.endpoint_policy,
                        idempotency_key_digest: &idempotency_key_digest,
                        request_fingerprint: &request_fingerprint,
                    },
                    occurred_at: now_millis(),
                },
            )
            .await
            .map_err(AppError::internal)
            .and_then(management_change_result)
            .map(|value| value.map(apply_policy_state))
    }

    pub async fn create_detector_release(
        &self,
        input: CreateDetectorReleaseRequest,
        command: ManagementCommand,
    ) -> AppResult<DetectorRelease> {
        validate_detector_request(&input)?;
        validate_management_command(&command, crate::management::DETECTOR_CREATE, false)?;
        let request_fingerprint = fingerprint(&input).map_err(AppError::internal)?;
        let idempotency_key_digest = management_idempotency_digest(&command.idempotency_key);
        let created_at = now_millis();
        let definition = DetectorReleaseDefinition {
            contract_version: DETECTOR_CONTRACT_VERSION.to_owned(),
            release_id: new_id("detector_release").map_err(AppError::internal)?,
            detector_id: input.detector_id.clone(),
            tenant_id: input.tenant_id.clone(),
            organization_id: input.organization_id.clone(),
            role_key: input.role_key.clone(),
            source: input.source,
            priority: input.priority,
            aggregation: input.aggregation,
            thresholds: input.thresholds.clone(),
            rules: input.rules.clone(),
            created_at,
        };
        let payload = serde_json::to_vec(&definition).map_err(AppError::internal)?;
        let (key_id, signature) = self.signer.sign_detector_release(&payload);
        let release = DetectorRelease {
            definition,
            key_id,
            signature,
            revision: 1,
            active: false,
            rollout_percentage: 0,
            activated_at: 0,
        };
        self.store
            .insert_detector_release_idempotent(
                &release.definition.release_id,
                &release.definition.tenant_id,
                &release,
                ManagementWriteContext {
                    user_id: &input.actor_id,
                    authorization_revision: &command.authorization_revision,
                    endpoint_policy: &command.endpoint_policy,
                    idempotency_key_digest: &idempotency_key_digest,
                    request_fingerprint: &request_fingerprint,
                },
                created_at,
            )
            .await
            .map_err(AppError::internal)
            .and_then(management_create_result)
    }

    pub async fn list_detector_releases(&self, tenant_id: &str) -> AppResult<DetectorReleaseList> {
        self.list_detector_releases_page(tenant_id, MANAGEMENT_RELEASE_LIST_LIMIT, 1)
            .await
    }

    pub async fn list_detector_releases_page(
        &self,
        tenant_id: &str,
        limit: usize,
        page: usize,
    ) -> AppResult<DetectorReleaseList> {
        let tenant_id = tenant_id.trim();
        if !valid_identifier(tenant_id, 200)
            || !(1..=MANAGEMENT_RELEASE_LIST_LIMIT).contains(&limit)
            || page == 0
        {
            return Err(AppError::bad_request("detector release query is invalid"));
        }
        let offset = page
            .checked_sub(1)
            .and_then(|value| value.checked_mul(limit))
            .ok_or_else(|| AppError::bad_request("detector release query is invalid"))?;
        let total = self
            .store
            .count_detector_releases(tenant_id, false)
            .await
            .map_err(AppError::internal)?;
        let items = self
            .store
            .list_detector_releases(tenant_id, false, Some(limit), offset)
            .await
            .map_err(AppError::internal)?
            .into_iter()
            .map(apply_detector_state)
            .collect::<Vec<_>>();
        for release in &items {
            self.verify_detector_release(release)?;
        }
        Ok(DetectorReleaseList { total, items })
    }

    pub async fn set_detector_release_active(
        &self,
        tenant_id: &str,
        release_id: &str,
        active: bool,
        rollout_percentage: i32,
        actor_id: &str,
        command: ManagementCommand,
    ) -> AppResult<Option<DetectorRelease>> {
        validate_release_change(release_id, active, rollout_percentage, actor_id)?;
        validate_management_command(
            &command,
            if active {
                crate::management::DETECTOR_ACTIVATE
            } else {
                crate::management::DETECTOR_DEACTIVATE
            },
            true,
        )?;
        let expected_revision = command
            .expected_revision
            .ok_or_else(|| AppError::bad_request("management expected revision is required"))?;
        let request_fingerprint = management_release_change_fingerprint(
            release_id,
            active,
            rollout_percentage,
            expected_revision,
        )
        .map_err(AppError::internal)?;
        let idempotency_key_digest = management_idempotency_digest(&command.idempotency_key);
        if active {
            let stored = self
                .store
                .detector_release(tenant_id, release_id)
                .await
                .map_err(AppError::internal)?;
            if let Some(stored) = stored {
                self.verify_detector_release(&apply_detector_state(stored))?;
            }
        }
        self.store
            .set_detector_release_active_idempotent(
                tenant_id,
                release_id,
                ReleaseStateChange {
                    active,
                    rollout_percentage,
                    expected_revision,
                    management: ManagementWriteContext {
                        user_id: actor_id,
                        authorization_revision: &command.authorization_revision,
                        endpoint_policy: &command.endpoint_policy,
                        idempotency_key_digest: &idempotency_key_digest,
                        request_fingerprint: &request_fingerprint,
                    },
                    occurred_at: now_millis(),
                },
            )
            .await
            .map_err(AppError::internal)
            .and_then(management_change_result)
            .map(|value| value.map(apply_detector_state))
    }

    pub(super) async fn resolve_policy(
        &self,
        input: &EvaluateConversationMessageRequest,
    ) -> AppResult<EffectivePolicy> {
        let mut candidates = self
            .store
            .list_policy_releases(&input.tenant_id, true, None, 0)
            .await
            .map_err(AppError::internal)?
            .into_iter()
            .map(apply_policy_state)
            .filter(|release| policy_matches(&release.definition, input))
            .collect::<Vec<_>>();
        for release in &candidates {
            self.verify_policy_release(release)?;
        }
        candidates.sort_by(|left, right| {
            (
                policy_specificity(&right.definition),
                right.definition.priority,
                right.definition.created_at,
                &right.definition.release_id,
            )
                .cmp(&(
                    policy_specificity(&left.definition),
                    left.definition.priority,
                    left.definition.created_at,
                    &left.definition.release_id,
                ))
        });
        if let Some(release) = candidates.into_iter().find(|release| {
            rollout_applies(
                "policy",
                &release.definition.release_id,
                release.rollout_percentage,
                input,
            )
        }) {
            return Ok(EffectivePolicy {
                revision: release.definition.release_id,
                dispositions: release.definition.dispositions,
            });
        }
        Ok(EffectivePolicy {
            revision: DEFAULT_POLICY_REVISION.to_owned(),
            dispositions: default_dispositions(),
        })
    }

    pub(super) async fn resolve_detector_release(
        &self,
        input: &EvaluateConversationMessageRequest,
    ) -> AppResult<DetectorReleaseDefinition> {
        let mut candidates = self
            .store
            .list_detector_releases(&input.tenant_id, true, None, 0)
            .await
            .map_err(AppError::internal)?
            .into_iter()
            .map(apply_detector_state)
            .filter(|release| detector_matches(&release.definition, input))
            .filter(|release| {
                rollout_applies(
                    "detector",
                    &release.definition.release_id,
                    release.rollout_percentage,
                    input,
                )
            })
            .collect::<Vec<_>>();
        for release in &candidates {
            self.verify_detector_release(release)?;
        }
        candidates.sort_by(|left, right| {
            (
                detector_specificity(&right.definition),
                right.definition.priority,
                right.definition.created_at,
                &right.definition.release_id,
            )
                .cmp(&(
                    detector_specificity(&left.definition),
                    left.definition.priority,
                    left.definition.created_at,
                    &left.definition.release_id,
                ))
        });
        Ok(candidates
            .into_iter()
            .next()
            .map(|release| release.definition)
            .unwrap_or_else(detector::default_release))
    }

    fn verify_policy_release(&self, release: &PolicyRelease) -> AppResult<()> {
        validate_policy_definition(&release.definition)?;
        let payload = serde_json::to_vec(&release.definition).map_err(AppError::internal)?;
        if !self
            .signer
            .verify_policy_release(&release.key_id, &release.signature, &payload)
        {
            return Err(AppError::bad_request("policy release signature is invalid"));
        }
        Ok(())
    }

    fn verify_detector_release(&self, release: &DetectorRelease) -> AppResult<()> {
        validate_detector_definition(&release.definition)?;
        let payload = serde_json::to_vec(&release.definition).map_err(AppError::internal)?;
        if !self
            .signer
            .verify_detector_release(&release.key_id, &release.signature, &payload)
        {
            return Err(AppError::bad_request(
                "detector release signature is invalid",
            ));
        }
        Ok(())
    }
}

fn validate_policy_request(input: &CreatePolicyReleaseRequest) -> AppResult<()> {
    if !valid_identifier(input.policy_id.trim(), 200)
        || !valid_identifier(input.tenant_id.trim(), 200)
        || !valid_identifier(input.actor_id.trim(), 200)
        || (!input.organization_id.is_empty()
            && !valid_identifier(input.organization_id.trim(), 200))
        || (!input.role_key.is_empty() && !valid_identifier(input.role_key.trim(), 200))
        || !(-10_000..=10_000).contains(&input.priority)
    {
        return Err(AppError::bad_request("policy release identity is invalid"));
    }
    validate_dispositions(&input.dispositions)
}

pub(super) fn validate_policy_definition(input: &PolicyReleaseDefinition) -> AppResult<()> {
    if input.contract_version != POLICY_CONTRACT_VERSION
        || !valid_identifier(&input.release_id, 200)
        || !valid_identifier(&input.policy_id, 200)
        || !valid_identifier(&input.tenant_id, 200)
        || (!input.organization_id.is_empty()
            && !valid_identifier(input.organization_id.trim(), 200))
        || (!input.role_key.is_empty() && !valid_identifier(input.role_key.trim(), 200))
        || !(-10_000..=10_000).contains(&input.priority)
    {
        return Err(AppError::bad_request("policy release is invalid"));
    }
    validate_dispositions(&input.dispositions)
}

fn validate_dispositions(value: &RiskDispositions) -> AppResult<()> {
    if value.low != Verdict::Allow
        || value.medium == Verdict::Sanitize
        || value.high == Verdict::Sanitize
        || value.critical == Verdict::Sanitize
        || !matches!(value.critical, Verdict::Block | Verdict::Quarantine)
    {
        return Err(AppError::bad_request("policy dispositions are invalid"));
    }
    Ok(())
}

fn validate_detector_request(input: &CreateDetectorReleaseRequest) -> AppResult<()> {
    if !valid_identifier(input.detector_id.trim(), 200)
        || !valid_identifier(input.tenant_id.trim(), 200)
        || !valid_identifier(input.actor_id.trim(), 200)
        || (!input.organization_id.is_empty()
            && !valid_identifier(input.organization_id.trim(), 200))
        || (!input.role_key.is_empty() && !valid_identifier(input.role_key.trim(), 200))
        || !(-10_000..=10_000).contains(&input.priority)
        || input.rules.is_empty()
        || input.rules.len() > 512
    {
        return Err(AppError::bad_request(
            "detector release identity is invalid",
        ));
    }
    validate_thresholds(&input.thresholds)?;
    for rule in &input.rules {
        validate_rule(rule)?;
    }
    Ok(())
}

pub(super) fn validate_detector_definition(input: &DetectorReleaseDefinition) -> AppResult<()> {
    if input.contract_version != DETECTOR_CONTRACT_VERSION
        || !valid_identifier(&input.release_id, 200)
        || !valid_identifier(&input.detector_id, 200)
        || !valid_identifier(&input.tenant_id, 200)
        || (!input.organization_id.is_empty()
            && !valid_identifier(input.organization_id.trim(), 200))
        || (!input.role_key.is_empty() && !valid_identifier(input.role_key.trim(), 200))
        || !(-10_000..=10_000).contains(&input.priority)
        || input.rules.is_empty()
        || input.rules.len() > 512
    {
        return Err(AppError::bad_request("detector release is invalid"));
    }
    validate_thresholds(&input.thresholds)?;
    for rule in &input.rules {
        validate_rule(rule)?;
    }
    Ok(())
}

fn validate_thresholds(value: &RiskThresholds) -> AppResult<()> {
    if value.medium < 1
        || value.medium >= value.high
        || value.high >= value.critical
        || value.critical > 10_000
    {
        return Err(AppError::bad_request("detector thresholds are invalid"));
    }
    Ok(())
}

fn validate_rule(rule: &DetectorRuleDefinition) -> AppResult<()> {
    if !valid_identifier(&rule.rule_id, 200)
        || rule.name.trim().is_empty()
        || rule.category.trim().is_empty()
        || !(1..=10_000).contains(&rule.risk_score)
        || !(1..=100).contains(&rule.sample_percentage)
        || (rule.ends_at != 0 && rule.ends_at <= rule.starts_at)
        || !valid_condition(&rule.condition, 0)
        || !matches!(
            rule.mode,
            DetectorRuleMode::Enforce | DetectorRuleMode::Shadow | DetectorRuleMode::Disabled
        )
    {
        return Err(AppError::bad_request("detector rule is invalid"));
    }
    Ok(())
}

fn valid_condition(condition: &DetectorCondition, depth: usize) -> bool {
    if depth > 8 {
        return false;
    }
    match condition.logic.trim().to_ascii_lowercase().as_str() {
        "and" | "or" => {
            !condition.conditions.is_empty()
                && condition.conditions.len() <= 32
                && condition
                    .conditions
                    .iter()
                    .all(|child| valid_condition(child, depth + 1))
        }
        "not" => {
            condition.conditions.len() == 1 && valid_condition(&condition.conditions[0], depth + 1)
        }
        "" => {
            !condition.field.trim().is_empty()
                && !condition.operator.trim().is_empty()
                && condition.conditions.is_empty()
                && (matches!(condition.operator.as_str(), "exists" | "is_empty")
                    || condition.value.is_some())
        }
        _ => false,
    }
}

fn validate_release_change(
    release_id: &str,
    active: bool,
    rollout: i32,
    actor_id: &str,
) -> AppResult<()> {
    if !valid_identifier(release_id.trim(), 200)
        || !valid_identifier(actor_id.trim(), 200)
        || (active && !(1..=100).contains(&rollout))
        || (!active && rollout != 0)
    {
        return Err(AppError::bad_request(
            "release activation request is invalid",
        ));
    }
    Ok(())
}

pub(super) fn policy_matches(
    definition: &PolicyReleaseDefinition,
    input: &EvaluateConversationMessageRequest,
) -> bool {
    definition.tenant_id == input.tenant_id
        && (definition.organization_id.is_empty()
            || definition.organization_id == input.organization_id)
        && (definition.role_key.is_empty() || definition.role_key == input.role_key)
        && definition
            .source
            .is_none_or(|source| source == input.source)
}

pub(super) fn detector_matches(
    definition: &DetectorReleaseDefinition,
    input: &EvaluateConversationMessageRequest,
) -> bool {
    definition.tenant_id == input.tenant_id
        && (definition.organization_id.is_empty()
            || definition.organization_id == input.organization_id)
        && (definition.role_key.is_empty() || definition.role_key == input.role_key)
        && definition
            .source
            .is_none_or(|source| source == input.source)
}

fn policy_specificity(definition: &PolicyReleaseDefinition) -> usize {
    usize::from(!definition.organization_id.is_empty())
        + usize::from(!definition.role_key.is_empty())
        + usize::from(definition.source.is_some())
}

fn detector_specificity(definition: &DetectorReleaseDefinition) -> usize {
    usize::from(!definition.organization_id.is_empty())
        + usize::from(!definition.role_key.is_empty())
        + usize::from(definition.source.is_some())
}

fn rollout_applies(
    kind: &str,
    release_id: &str,
    percentage: i32,
    input: &EvaluateConversationMessageRequest,
) -> bool {
    if percentage >= 100 {
        return true;
    }
    if percentage <= 0 {
        return false;
    }
    let identity = format!(
        "{kind}\0{}\0{}\0{}\0{release_id}",
        input.tenant_id, input.session_id, input.message_id
    );
    let digest = Sha256::digest(identity.as_bytes());
    let bucket = u32::from_be_bytes(digest[..4].try_into().expect("SHA-256 prefix")) % 100;
    bucket < percentage as u32
}

fn apply_policy_state(stored: StoredRelease<PolicyRelease>) -> PolicyRelease {
    PolicyRelease {
        revision: stored.revision,
        active: stored.active,
        rollout_percentage: stored.rollout_percentage,
        activated_at: stored.activated_at,
        ..stored.payload
    }
}

fn apply_detector_state(stored: StoredRelease<DetectorRelease>) -> DetectorRelease {
    DetectorRelease {
        revision: stored.revision,
        active: stored.active,
        rollout_percentage: stored.rollout_percentage,
        activated_at: stored.activated_at,
        ..stored.payload
    }
}

pub(super) fn default_dispositions() -> RiskDispositions {
    RiskDispositions {
        low: Verdict::Allow,
        medium: Verdict::RequireApproval,
        high: Verdict::Block,
        critical: Verdict::Quarantine,
    }
}

pub(super) fn verdict_for_risk(value: &RiskDispositions, risk: RiskLevel) -> Verdict {
    match risk {
        RiskLevel::Low => value.low,
        RiskLevel::Medium => value.medium,
        RiskLevel::High => value.high,
        RiskLevel::Critical => value.critical,
    }
}

fn validate_management_command(
    command: &ManagementCommand,
    expected_policy: &str,
    expected_revision_required: bool,
) -> AppResult<()> {
    let expected_revision_valid = if expected_revision_required {
        command
            .expected_revision
            .is_some_and(|revision| revision > 0)
    } else {
        command.expected_revision.is_none()
    };
    if command.endpoint_policy != expected_policy
        || !valid_identifier(&command.idempotency_key, 191)
        || !valid_identifier(&command.authorization_revision, 256)
        || !expected_revision_valid
    {
        return Err(AppError::bad_request(
            "management command contract is invalid",
        ));
    }
    Ok(())
}

fn management_idempotency_digest(value: &str) -> String {
    let mut digest = Sha256::new();
    digest.update(b"praxis-llm-guard-management-idempotency-v1\0");
    digest.update(value.as_bytes());
    hex::encode(digest.finalize())
}

fn management_release_change_fingerprint(
    release_id: &str,
    active: bool,
    rollout_percentage: i32,
    expected_revision: i64,
) -> anyhow::Result<String> {
    fingerprint(&serde_json::json!({
        "release_id": release_id,
        "active": active,
        "rollout_percentage": rollout_percentage,
        "expected_revision": expected_revision,
    }))
}

fn management_create_result<T>(result: ManagementWriteResult<T>) -> AppResult<T> {
    match result {
        ManagementWriteResult::Applied(value) | ManagementWriteResult::Replayed(value) => Ok(value),
        ManagementWriteResult::IdempotencyConflict => Err(AppError::conflict(
            "guard.management_idempotency_conflict",
            "management idempotency key was reused with different facts",
        )),
        ManagementWriteResult::NotFound | ManagementWriteResult::VersionConflict => {
            Err(AppError::internal("invalid management create result"))
        }
    }
}

fn management_change_result<T>(result: ManagementWriteResult<T>) -> AppResult<Option<T>> {
    match result {
        ManagementWriteResult::Applied(value) | ManagementWriteResult::Replayed(value) => {
            Ok(Some(value))
        }
        ManagementWriteResult::IdempotencyConflict => Err(AppError::conflict(
            "guard.management_idempotency_conflict",
            "management idempotency key was reused with different facts",
        )),
        ManagementWriteResult::NotFound => Ok(None),
        ManagementWriteResult::VersionConflict => Err(AppError::conflict(
            "guard.release_version_conflict",
            "release version changed; reload before retrying",
        )),
    }
}
