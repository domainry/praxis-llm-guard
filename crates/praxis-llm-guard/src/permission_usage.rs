use crate::{
    auth::ServicePrincipal,
    management,
    permission_catalog::{self, PermissionDefinition, PermissionText},
};
use anyhow::{Result, bail, ensure};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::collections::{BTreeMap, HashSet};

pub const PERMISSION_USAGE_PATH: &str = "/internal/iam/v1/permission-usages";
pub const MAX_REQUEST_BYTES: usize = 64 << 10;
const CONTRACT_VERSION: &str = "domainry-action-permission-usage-v1";
const IDENTITY_CALLER_APPLICATION: &str = "praxis-identity";
const MAX_PERMISSION_KEYS: usize = 128;

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct PermissionUsageRequest {
    contract_version: String,
    queries: Vec<PermissionUsageQuery>,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct PermissionUsageQuery {
    source_owner: String,
    permission_keys: Vec<String>,
}

#[derive(Debug, Clone, Serialize)]
pub struct PermissionUsageSnapshot {
    contract_version: String,
    registry_revision: String,
    owners: Vec<PermissionUsageOwnerSnapshot>,
}

#[derive(Debug, Clone, Serialize)]
struct PermissionUsageOwnerSnapshot {
    source_owner: String,
    available: bool,
    #[serde(skip_serializing_if = "Vec::is_empty")]
    usages: Vec<PermissionUsage>,
}

#[derive(Debug, Clone, Serialize)]
struct PermissionUsage {
    permission: ActionPermissionDefinition,
    action: ActionDefinition,
}

#[derive(Debug, Clone, Serialize)]
struct ActionPermissionDefinition {
    key: String,
    owner: String,
    module_key: String,
    group_key: String,
    resource_key: String,
    operation_key: String,
    label: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    description: String,
    category: String,
    grant_mode: String,
    scope_kind: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    object_key: String,
    default_locale: String,
    i18n: BTreeMap<String, PermissionText>,
    lifecycle_status: &'static str,
}

#[derive(Debug, Clone, Serialize)]
struct ActionDefinition {
    key: String,
    owner: String,
    source_kind: String,
    capability_key: String,
    capability_label: String,
    operation_key: String,
    operation_label: String,
    label: String,
    exposures: Vec<&'static str>,
    authorization: ActionAuthorization,
    http: HttpBinding,
    permission: ActionPermissionDefinition,
    effect_class: &'static str,
    risk_level: &'static str,
    idempotency_decision: &'static str,
    audit_class: &'static str,
    lifecycle_status: &'static str,
}

#[derive(Debug, Clone, Serialize)]
struct ActionAuthorization {
    strategy: &'static str,
}

#[derive(Debug, Clone, Serialize)]
struct HttpBinding {
    method: &'static str,
    route_template: String,
}

pub struct PermissionUsageRegistry {
    catalog_tenant: String,
    revision: String,
    usages: BTreeMap<String, PermissionUsage>,
}

impl PermissionUsageRegistry {
    pub fn build(catalog_tenant: String) -> Result<Self> {
        ensure!(
            valid_identifier(&catalog_tenant),
            "Guard permission usage catalog tenant is invalid"
        );
        let definitions = permission_catalog::permission_definitions();
        let mut usages = BTreeMap::new();
        for definition in definitions {
            let key = definition.permission_key.clone();
            let usage = build_usage(definition)?;
            ensure!(
                usages.insert(key.clone(), usage).is_none(),
                "Duplicate Guard permission usage key {key}"
            );
        }
        let encoded = serde_json::to_vec(&usages)?;
        let revision = hex::encode(Sha256::digest(encoded));
        Ok(Self {
            catalog_tenant,
            revision,
            usages,
        })
    }

    pub fn caller_allowed(&self, principal: &ServicePrincipal) -> bool {
        principal.application_key == IDENTITY_CALLER_APPLICATION
            && principal.tenant_id == self.catalog_tenant
            && principal.grant_count == 1
    }

    pub fn query(&self, request: PermissionUsageRequest) -> Result<PermissionUsageSnapshot> {
        ensure!(
            request.contract_version == CONTRACT_VERSION && request.queries.len() == 1,
            "Permission usage request contract is invalid"
        );
        let query = &request.queries[0];
        let owner = query.source_owner.trim();
        ensure!(
            owner == permission_catalog::SOURCE_OWNER
                && !query.permission_keys.is_empty()
                && query.permission_keys.len() <= MAX_PERMISSION_KEYS,
            "Permission usage query is invalid"
        );
        let mut seen = HashSet::with_capacity(query.permission_keys.len());
        let mut usages = Vec::new();
        for raw_key in &query.permission_keys {
            let key = raw_key.trim();
            ensure!(
                valid_stable_key(key) && seen.insert(key.to_owned()),
                "Permission usage key is invalid"
            );
            if let Some(usage) = self.usages.get(key) {
                usages.push(usage.clone());
            }
        }
        usages.sort_by(|left, right| left.action.key.cmp(&right.action.key));
        Ok(PermissionUsageSnapshot {
            contract_version: CONTRACT_VERSION.to_owned(),
            registry_revision: self.revision.clone(),
            owners: vec![PermissionUsageOwnerSnapshot {
                source_owner: permission_catalog::SOURCE_OWNER.to_owned(),
                available: true,
                usages,
            }],
        })
    }
}

fn build_usage(definition: PermissionDefinition) -> Result<PermissionUsage> {
    let (method, route_template, write, exposure, idempotency_decision) =
        route_binding(&definition.permission_key)?;
    let permission = ActionPermissionDefinition {
        key: definition.permission_key.clone(),
        owner: permission_catalog::SOURCE_OWNER.to_owned(),
        module_key: definition.module_key,
        group_key: definition.group_key,
        resource_key: definition.resource_key.clone(),
        operation_key: definition.operation_key.clone(),
        label: definition.label.clone(),
        description: definition.description,
        category: definition.category,
        grant_mode: definition.grant_mode,
        scope_kind: definition.scope_kind,
        object_key: definition.object_key,
        default_locale: definition.default_locale,
        i18n: definition.i18n,
        lifecycle_status: "active",
    };
    let (effect_class, risk_level) = if write {
        ("write", "high")
    } else {
        ("read", "low")
    };
    let action = ActionDefinition {
        key: definition.permission_key,
        owner: permission_catalog::SOURCE_OWNER.to_owned(),
        source_kind: definition.source_kind,
        capability_key: definition.resource_key,
        capability_label: definition.label.clone(),
        operation_key: definition.operation_key,
        operation_label: definition.label.clone(),
        label: definition.label,
        exposures: vec![exposure],
        authorization: ActionAuthorization {
            strategy: "authenticated",
        },
        http: HttpBinding {
            method,
            route_template,
        },
        permission: permission.clone(),
        effect_class,
        risk_level,
        idempotency_decision,
        audit_class: "management",
        lifecycle_status: "active",
    };
    Ok(PermissionUsage { permission, action })
}

fn route_binding(
    permission_key: &str,
) -> Result<(&'static str, String, bool, &'static str, &'static str)> {
    let base = management::BASE_PATH;
    let binding = match permission_key {
        "guard_context.evaluate" => (
            "POST",
            "/v1/contexts/evaluate".to_owned(),
            true,
            "ops",
            "not_applicable",
        ),
        "guard_message.submit" => (
            "POST",
            "/v1/conversation-messages/evaluate".to_owned(),
            true,
            "ops",
            "not_applicable",
        ),
        "guard_conversation_decision.read" => (
            "GET",
            format!("{base}/conversation-message-decisions/{{decision_id}}"),
            false,
            "management",
            "not_applicable",
        ),
        "guard_detector_release.activate" => (
            "POST",
            format!("{base}/detector-releases/{{release_id}}/activate"),
            true,
            "management",
            "caller_key_required",
        ),
        "guard_detector_release.create" => (
            "POST",
            format!("{base}/detector-releases"),
            true,
            "management",
            "caller_key_required",
        ),
        "guard_detector_release.deactivate" => (
            "POST",
            format!("{base}/detector-releases/{{release_id}}/deactivate"),
            true,
            "management",
            "caller_key_required",
        ),
        "guard_detector_release.read" => (
            "GET",
            format!("{base}/detector-releases"),
            false,
            "management",
            "not_applicable",
        ),
        "guard_policy_release.activate" => (
            "POST",
            format!("{base}/policy-releases/{{release_id}}/activate"),
            true,
            "management",
            "caller_key_required",
        ),
        "guard_policy_release.create" => (
            "POST",
            format!("{base}/policy-releases"),
            true,
            "management",
            "caller_key_required",
        ),
        "guard_policy_release.deactivate" => (
            "POST",
            format!("{base}/policy-releases/{{release_id}}/deactivate"),
            true,
            "management",
            "caller_key_required",
        ),
        "guard_policy_release.read" => (
            "GET",
            format!("{base}/policy-releases"),
            false,
            "management",
            "not_applicable",
        ),
        "guard_security_feedback.create" => (
            "POST",
            format!("{base}/security-feedback"),
            true,
            "management",
            "caller_key_required",
        ),
        "guard_security_finding.read" => (
            "GET",
            format!("{base}/security-findings"),
            false,
            "management",
            "not_applicable",
        ),
        "guard_security_finding.review" => (
            "POST",
            format!("{base}/security-findings/{{finding_id}}/review"),
            true,
            "management",
            "caller_key_required",
        ),
        "guard_simulation.execute" => (
            "POST",
            format!("{base}/conversation-messages/simulate"),
            true,
            "management",
            "caller_key_required",
        ),
        other => bail!("Guard permission {other} has no executable usage"),
    };
    Ok(binding)
}

fn valid_identifier(value: &str) -> bool {
    !value.is_empty()
        && value.len() <= 191
        && value
            .bytes()
            .all(|byte| byte.is_ascii_alphanumeric() || matches!(byte, b'-' | b'_' | b'.' | b':'))
}

fn valid_stable_key(value: &str) -> bool {
    let bytes = value.as_bytes();
    if bytes.is_empty() || !bytes[0].is_ascii_lowercase() {
        return false;
    }
    let mut previous_sep = false;
    for &byte in &bytes[1..] {
        if byte.is_ascii_lowercase() || byte.is_ascii_digit() {
            previous_sep = false;
        } else if matches!(byte, b'.' | b'_' | b':' | b'/' | b'-') && !previous_sep {
            previous_sep = true;
        } else {
            return false;
        }
    }
    !previous_sep
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn registry_covers_every_guard_permission_definition() {
        let registry = PermissionUsageRegistry::build("tenant-default".to_owned())
            .expect("build Guard permission usage registry");
        let keys: Vec<String> = permission_catalog::permission_definitions()
            .into_iter()
            .map(|definition| definition.permission_key)
            .collect();
        let snapshot = registry
            .query(PermissionUsageRequest {
                contract_version: CONTRACT_VERSION.to_owned(),
                queries: vec![PermissionUsageQuery {
                    source_owner: permission_catalog::SOURCE_OWNER.to_owned(),
                    permission_keys: keys.clone(),
                }],
            })
            .expect("query permission usages");
        assert_eq!(snapshot.owners.len(), 1);
        assert!(snapshot.owners[0].available);
        assert_eq!(snapshot.owners[0].usages.len(), keys.len());
    }

    #[test]
    fn registry_rejects_mismatched_owner_and_foreign_caller() {
        let registry = PermissionUsageRegistry::build("tenant-default".to_owned()).unwrap();
        let foreign = ServicePrincipal {
            tenant_id: "tenant-default".to_owned(),
            application_key: "praxis-control".to_owned(),
            authorization_revision: "rev-1".to_owned(),
            grant_count: 1,
        };
        assert!(!registry.caller_allowed(&foreign));
        let wrong_tenant = ServicePrincipal {
            tenant_id: "tenant-other".to_owned(),
            application_key: "praxis-identity".to_owned(),
            authorization_revision: "rev-1".to_owned(),
            grant_count: 1,
        };
        assert!(!registry.caller_allowed(&wrong_tenant));
        let valid = ServicePrincipal {
            tenant_id: "tenant-default".to_owned(),
            application_key: "praxis-identity".to_owned(),
            authorization_revision: "rev-1".to_owned(),
            grant_count: 1,
        };
        assert!(registry.caller_allowed(&valid));
        let bad_owner = registry.query(PermissionUsageRequest {
            contract_version: CONTRACT_VERSION.to_owned(),
            queries: vec![PermissionUsageQuery {
                source_owner: "service:praxis-secret".to_owned(),
                permission_keys: vec!["guard_policy_release.read".to_owned()],
            }],
        });
        assert!(bad_owner.is_err());
    }
}
