use super::{
    AuthorizationError, Grant, MAX_CLOCK_SKEW_SECONDS, MAX_SERVICE_TOKEN_BYTES,
    MAX_SERVICE_TOKEN_TTL_SECONDS, SERVICE_AUDIENCE, ServicePrincipal, WORKLOAD_KEY_ASSURANCE,
    valid_identifier, validate_bearer_value,
};
use crate::secure_file;
use anyhow::{Context, Result, ensure};
use base64::Engine;
use ed25519_dalek::{Signature, Verifier as _, VerifyingKey};
use serde::Deserialize;
use std::{
    collections::HashMap,
    path::Path,
    time::{SystemTime, UNIX_EPOCH},
};

pub(super) struct ServiceTokenVerifier {
    issuer: String,
    keys: HashMap<String, VerifyingKey>,
}

impl ServiceTokenVerifier {
    #[cfg(test)]
    pub(super) fn from_keys(issuer: String, keys: HashMap<String, VerifyingKey>) -> Self {
        Self { issuer, keys }
    }

    pub(super) fn load(issuer: String, trust_bundle: &Path) -> Result<Self> {
        let issuer = issuer.trim().trim_end_matches('/').to_owned();
        ensure!(!issuer.is_empty(), "Identity issuer is required");
        let payload =
            secure_file::read_config_bytes(trust_bundle, "Identity trust bundle", 64 << 10)?;
        let document: Jwks =
            serde_json::from_slice(&payload).context("decode Identity trust bundle")?;
        ensure!(
            (1..=16).contains(&document.keys.len()),
            "Identity trust bundle key count is invalid"
        );
        let mut keys = HashMap::new();
        for key in document.keys {
            ensure!(
                key.key_type == "OKP"
                    && key.key_use == "sig"
                    && key.algorithm == "EdDSA"
                    && key.curve == "Ed25519"
                    && valid_identifier(&key.key_id, 128),
                "Identity trust bundle contains an invalid key"
            );
            let decoded = base64::engine::general_purpose::URL_SAFE_NO_PAD
                .decode(key.x.as_bytes())
                .context("decode Identity verification key")?;
            let public_key: [u8; 32] = decoded
                .try_into()
                .map_err(|_| anyhow::anyhow!("Identity verification key size is invalid"))?;
            let verifying_key =
                VerifyingKey::from_bytes(&public_key).context("parse Identity verification key")?;
            ensure!(
                keys.insert(key.key_id, verifying_key).is_none(),
                "Identity trust bundle contains a duplicate key"
            );
        }
        Ok(Self { issuer, keys })
    }

    pub(super) fn verify(
        &self,
        token: &str,
        required: Grant,
    ) -> std::result::Result<ServicePrincipal, AuthorizationError> {
        validate_bearer_value(token)?;
        if token.len() > MAX_SERVICE_TOKEN_BYTES || !required.valid() {
            return Err(AuthorizationError::Invalid);
        }
        let mut parts = token.split('.');
        let (Some(encoded_header), Some(encoded_payload), Some(encoded_signature), None) =
            (parts.next(), parts.next(), parts.next(), parts.next())
        else {
            return Err(AuthorizationError::Invalid);
        };
        let header: ServiceTokenHeader =
            serde_json::from_slice(&decode_segment(encoded_header, 4 << 10)?)
                .map_err(|_| AuthorizationError::Invalid)?;
        if header.algorithm != "EdDSA"
            || header.token_type != "praxis-service+jwt"
            || !header.critical.is_empty()
            || !valid_identifier(&header.key_id, 128)
        {
            return Err(AuthorizationError::Invalid);
        }
        let key = self
            .keys
            .get(&header.key_id)
            .ok_or(AuthorizationError::Invalid)?;
        let signature = Signature::from_slice(&decode_segment(encoded_signature, 64)?)
            .map_err(|_| AuthorizationError::Invalid)?;
        key.verify(
            format!("{encoded_header}.{encoded_payload}").as_bytes(),
            &signature,
        )
        .map_err(|_| AuthorizationError::Invalid)?;
        let claims: ServiceTokenClaims =
            serde_json::from_slice(&decode_segment(encoded_payload, 12 << 10)?)
                .map_err(|_| AuthorizationError::Invalid)?;
        let now = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map_err(|_| AuthorizationError::Unavailable)?
            .as_secs() as i64;
        if claims.issuer.trim_end_matches('/') != self.issuer
            || claims.audience != SERVICE_AUDIENCE
            || claims.principal_type != "service"
            || claims.subject != format!("service:{}", claims.application_key)
            || !valid_identifier(&claims.token_id, 128)
            || !valid_identifier(&claims.tenant_id, 128)
            || !valid_identifier(&claims.application_key, 128)
            || !valid_identifier(&claims.workload_key_id, 128)
            || !valid_identifier(&claims.authorization_revision, 256)
            || claims.assurance != WORKLOAD_KEY_ASSURANCE
            || claims.methods != ["workload_key"]
            || claims.not_before != claims.issued_at
            || claims.expires_at <= claims.issued_at
            || claims.expires_at - claims.issued_at > MAX_SERVICE_TOKEN_TTL_SECONDS
            || now < claims.issued_at - MAX_CLOCK_SKEW_SECONDS
            || now >= claims.expires_at
            || !(1..=16).contains(&claims.grants.len())
        {
            return Err(AuthorizationError::Invalid);
        }
        let mut previous = None;
        let mut allowed = false;
        for grant in &claims.grants {
            if !grant.valid() {
                return Err(AuthorizationError::Invalid);
            }
            let key = format!("{}\0{}", grant.resource, grant.action);
            if previous.as_ref().is_some_and(|previous| previous >= &key) {
                return Err(AuthorizationError::Invalid);
            }
            previous = Some(key);
            allowed |= grant == &required;
        }
        if !allowed {
            return Err(AuthorizationError::Forbidden);
        }
        Ok(ServicePrincipal {
            tenant_id: claims.tenant_id,
            application_key: claims.application_key,
            authorization_revision: claims.authorization_revision,
            grant_count: claims.grants.len(),
        })
    }
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Jwks {
    keys: Vec<Jwk>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Jwk {
    #[serde(rename = "kty")]
    key_type: String,
    #[serde(rename = "use")]
    key_use: String,
    #[serde(rename = "alg")]
    algorithm: String,
    #[serde(rename = "kid")]
    key_id: String,
    #[serde(rename = "crv")]
    curve: String,
    x: String,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct ServiceTokenHeader {
    #[serde(rename = "alg")]
    algorithm: String,
    #[serde(rename = "kid")]
    key_id: String,
    #[serde(rename = "typ")]
    token_type: String,
    #[serde(rename = "crit", default)]
    critical: Vec<String>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct ServiceTokenClaims {
    #[serde(rename = "iss")]
    issuer: String,
    #[serde(rename = "sub")]
    subject: String,
    #[serde(rename = "aud")]
    audience: String,
    #[serde(rename = "exp")]
    expires_at: i64,
    #[serde(rename = "iat")]
    issued_at: i64,
    #[serde(rename = "nbf")]
    not_before: i64,
    #[serde(rename = "jti")]
    token_id: String,
    principal_type: String,
    tenant_id: String,
    application_key: String,
    workload_key_id: String,
    authorization_revision: String,
    grants: Vec<Grant>,
    #[serde(rename = "acr")]
    assurance: String,
    #[serde(rename = "amr")]
    methods: Vec<String>,
}

fn decode_segment(value: &str, maximum: usize) -> std::result::Result<Vec<u8>, AuthorizationError> {
    let decoded = base64::engine::general_purpose::URL_SAFE_NO_PAD
        .decode(value.as_bytes())
        .map_err(|_| AuthorizationError::Invalid)?;
    if decoded.is_empty() || decoded.len() > maximum {
        return Err(AuthorizationError::Invalid);
    }
    Ok(decoded)
}
