use anyhow::{Context, Result, bail};
use axum::{
    Router,
    body::{Body, Bytes},
    extract::State,
    http::{
        HeaderMap, HeaderValue, Method, StatusCode, Uri,
        header::{
            ALLOW, CACHE_CONTROL, CONTENT_LENGTH, CONTENT_SECURITY_POLICY, CONTENT_TYPE, ETAG,
            IF_NONE_MATCH, REFERRER_POLICY, X_CONTENT_TYPE_OPTIONS, X_FRAME_OPTIONS,
        },
    },
    response::Response,
    routing::any,
};
use base64::{Engine as _, engine::general_purpose::STANDARD};
use serde::Deserialize;
use sha2::{Digest, Sha256};
use std::{collections::BTreeMap, sync::Arc};
use subtle::ConstantTimeEq;

#[cfg(test)]
const MODULE_BASE_PATH: &str = "/praxis/modules/praxis-llm-guard/0.4.12";
const MANIFEST_PATH: &str = "/praxis/modules/praxis-llm-guard/0.4.12/module.json";
const ASSET_PATH: &str = "/praxis/modules/praxis-llm-guard/0.4.12/praxis-llm-guard-module.v0.4.12.js";
const MAX_MANIFEST_BYTES: usize = 32 << 10;
const MAX_ASSET_BYTES: usize = 4 << 20;
const MANIFEST: &[u8] = include_bytes!("../assets/module.json");
const ASSET: &[u8] = include_bytes!("../assets/praxis-llm-guard-module.v0.4.12.js");

#[derive(Clone)]
struct FrontendModule {
    manifest: Bytes,
    asset: Bytes,
    etag: HeaderValue,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Descriptor {
    schema: String,
    module_key: String,
    owner_service: String,
    version: String,
    shell_contract_version: String,
    frontend_entry: String,
    content_digest_sha256: String,
    integrity: String,
    routes: Vec<DescriptorRoute>,
    navigation: Vec<NavigationItem>,
    api_bindings: Vec<ApiBinding>,
    locales: Vec<String>,
    minimum_console_version: String,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct DescriptorRoute {
    path: String,
    export: String,
    required_capabilities: Vec<String>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct NavigationItem {
    group: String,
    key: String,
    route: String,
    icon: String,
    labels: BTreeMap<String, String>,
    required_capabilities: Vec<String>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct ApiBinding {
    audience: String,
    path_prefixes: Vec<String>,
    methods: Vec<String>,
    browser_session_path: String,
}

struct RouteDefinition {
    path: &'static str,
    export: &'static str,
    capability: &'static str,
    key: &'static str,
    labels: [(&'static str, &'static str); 3],
}

const ROUTES: [RouteDefinition; 3] = [
    RouteDefinition {
        path: "/guard/reviews",
        export: "mountPraxisGuardReviewsModule",
        capability: "guard_security_finding.read",
        key: "guard-reviews",
        labels: [
            ("en-US", "Reviews"),
            ("zh-CN", "安全复核"),
            ("ja-JP", "レビュー"),
        ],
    },
    RouteDefinition {
        path: "/guard/policies",
        export: "mountPraxisGuardPoliciesModule",
        capability: "guard_policy_release.read",
        key: "guard-policies",
        labels: [
            ("en-US", "Policies"),
            ("zh-CN", "风险处置策略"),
            ("ja-JP", "ポリシー"),
        ],
    },
    RouteDefinition {
        path: "/guard/detectors",
        export: "mountPraxisGuardDetectorsModule",
        capability: "guard_detector_release.read",
        key: "guard-detectors",
        labels: [
            ("en-US", "Detectors"),
            ("zh-CN", "风险检测规则"),
            ("ja-JP", "検出器"),
        ],
    },
];

pub fn router() -> Result<Router> {
    let module = Arc::new(FrontendModule::load()?);
    Ok(Router::new()
        .route(MANIFEST_PATH, any(serve_manifest))
        .route(ASSET_PATH, any(serve_asset))
        .with_state(module))
}

impl FrontendModule {
    fn load() -> Result<Self> {
        Self::load_from(Bytes::from_static(MANIFEST), Bytes::from_static(ASSET))
    }

    fn load_from(manifest: Bytes, asset: Bytes) -> Result<Self> {
        if manifest.is_empty()
            || manifest.len() > MAX_MANIFEST_BYTES
            || asset.is_empty()
            || asset.len() > MAX_ASSET_BYTES
        {
            bail!("Praxis Guard frontend distribution size is invalid");
        }

        let mut decoder = serde_json::Deserializer::from_slice(&manifest);
        let descriptor = Descriptor::deserialize(&mut decoder)
            .context("decode Praxis Guard frontend descriptor")?;
        decoder
            .end()
            .context("Praxis Guard frontend descriptor has trailing JSON")?;
        validate_descriptor(&descriptor, &asset)?;

        let etag =
            HeaderValue::from_str(&format!("\"sha256-{}\"", descriptor.content_digest_sha256))
                .context("build Praxis Guard frontend ETag")?;
        Ok(Self {
            manifest,
            asset,
            etag,
        })
    }
}

fn validate_descriptor(value: &Descriptor, asset: &[u8]) -> Result<()> {
    if value.schema != "praxis-console-source-module-v1"
        || value.module_key != "praxis-llm-guard"
        || value.owner_service != "praxis-llm-guard"
        || value.version != "0.4.12"
        || value.shell_contract_version != "praxis-console-shell-v1"
        || value.frontend_entry != ASSET_PATH
        || value.minimum_console_version != "0.1.0"
        || value.routes.len() != ROUTES.len()
        || value.navigation.len() != ROUTES.len()
    {
        bail!("Praxis Guard frontend descriptor contract is invalid");
    }

    for (index, expected) in ROUTES.iter().enumerate() {
        let route = &value.routes[index];
        let navigation = &value.navigation[index];
        if route.path != expected.path
            || route.export != expected.export
            || !exact_strings(&route.required_capabilities, &[expected.capability])
            || navigation.group != "security"
            || navigation.key != expected.key
            || navigation.route != expected.path
            || navigation.icon != "shield-check"
            || !exact_strings(&navigation.required_capabilities, &[expected.capability])
            || navigation.labels.len() != expected.labels.len()
            || expected.labels.iter().any(|(locale, label)| {
                navigation.labels.get(*locale).map(String::as_str) != Some(*label)
            })
        {
            bail!("Praxis Guard frontend descriptor contract is invalid");
        }
    }

    if value.api_bindings.len() != 1 {
        bail!("Praxis Guard frontend descriptor contract is invalid");
    }
    let binding = &value.api_bindings[0];
    if binding.audience != "praxis-llm-guard"
        || !exact_strings(&binding.path_prefixes, &["/api/guard-management/v1/"])
        || !exact_strings(&binding.methods, &["GET", "POST"])
        || binding.browser_session_path != "/api/guard/v1/auth"
        || !exact_strings(&value.locales, &["en-US", "zh-CN", "ja-JP"])
    {
        bail!("Praxis Guard frontend descriptor contract is invalid");
    }

    let digest = Sha256::digest(asset);
    let declared_digest =
        hex::decode(&value.content_digest_sha256).context("decode Praxis Guard frontend digest")?;
    if declared_digest.len() != digest.len()
        || declared_digest.ct_eq(digest.as_slice()).unwrap_u8() != 1
    {
        bail!("Praxis Guard frontend digest does not match embedded module");
    }
    let Some(integrity) = value.integrity.strip_prefix("sha256-") else {
        bail!("Praxis Guard frontend integrity is invalid");
    };
    let declared_integrity = STANDARD
        .decode(integrity)
        .context("decode Praxis Guard frontend integrity")?;
    if declared_integrity.len() != digest.len()
        || declared_integrity.ct_eq(digest.as_slice()).unwrap_u8() != 1
    {
        bail!("Praxis Guard frontend integrity does not match embedded module");
    }
    Ok(())
}

fn exact_strings(actual: &[String], expected: &[&str]) -> bool {
    actual.len() == expected.len()
        && actual
            .iter()
            .zip(expected)
            .all(|(actual, expected)| actual == expected)
}

async fn serve_manifest(
    State(module): State<Arc<FrontendModule>>,
    method: Method,
    uri: Uri,
) -> Response {
    if let Some(response) = reject_request(&method, &uri) {
        return response;
    }
    distribution_response(
        StatusCode::OK,
        "application/json",
        "no-store",
        None,
        module.manifest.clone(),
        method == Method::HEAD,
    )
}

async fn serve_asset(
    State(module): State<Arc<FrontendModule>>,
    method: Method,
    uri: Uri,
    headers: HeaderMap,
) -> Response {
    if let Some(response) = reject_request(&method, &uri) {
        return response;
    }
    if headers.get(IF_NONE_MATCH) == Some(&module.etag) {
        return distribution_response(
            StatusCode::NOT_MODIFIED,
            "text/javascript; charset=utf-8",
            "public, max-age=31536000, immutable",
            Some(module.etag.clone()),
            Bytes::new(),
            true,
        );
    }
    distribution_response(
        StatusCode::OK,
        "text/javascript; charset=utf-8",
        "public, max-age=31536000, immutable",
        Some(module.etag.clone()),
        module.asset.clone(),
        method == Method::HEAD,
    )
}

fn reject_request(method: &Method, uri: &Uri) -> Option<Response> {
    if method != Method::GET && method != Method::HEAD {
        let mut response = distribution_response(
            StatusCode::METHOD_NOT_ALLOWED,
            "text/plain; charset=utf-8",
            "no-store",
            None,
            Bytes::new(),
            true,
        );
        response
            .headers_mut()
            .insert(ALLOW, HeaderValue::from_static("GET, HEAD"));
        return Some(response);
    }
    uri.query().map(|_| {
        distribution_response(
            StatusCode::BAD_REQUEST,
            "text/plain; charset=utf-8",
            "no-store",
            None,
            Bytes::new(),
            true,
        )
    })
}

fn distribution_response(
    status: StatusCode,
    content_type: &'static str,
    cache_control: &'static str,
    etag: Option<HeaderValue>,
    content: Bytes,
    head: bool,
) -> Response {
    let content_length = content.len();
    let mut response = Response::new(if head {
        Body::empty()
    } else {
        Body::from(content)
    });
    *response.status_mut() = status;
    let headers = response.headers_mut();
    headers.insert(CONTENT_TYPE, HeaderValue::from_static(content_type));
    headers.insert(CACHE_CONTROL, HeaderValue::from_static(cache_control));
    headers.insert(
        CONTENT_LENGTH,
        HeaderValue::from_str(&content_length.to_string()).expect("content length is valid"),
    );
    if let Some(etag) = etag {
        headers.insert(ETAG, etag);
    }
    set_security_headers(headers);
    response
}

fn set_security_headers(headers: &mut HeaderMap) {
    headers.insert(
        CONTENT_SECURITY_POLICY,
        HeaderValue::from_static("default-src 'none'; base-uri 'none'; frame-ancestors 'none'"),
    );
    headers.insert(
        "cross-origin-resource-policy",
        HeaderValue::from_static("same-origin"),
    );
    headers.insert(REFERRER_POLICY, HeaderValue::from_static("no-referrer"));
    headers.insert(X_CONTENT_TYPE_OPTIONS, HeaderValue::from_static("nosniff"));
    headers.insert(X_FRAME_OPTIONS, HeaderValue::from_static("DENY"));
    headers.insert(
        "x-robots-tag",
        HeaderValue::from_static("noindex, nofollow"),
    );
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn embedded_distribution_is_strictly_bound() {
        FrontendModule::load().expect("embedded frontend distribution should be valid");
    }

    #[test]
    fn modified_asset_and_unknown_descriptor_fields_are_rejected() {
        let mut asset = ASSET.to_vec();
        asset.push(b'x');
        assert!(
            FrontendModule::load_from(Bytes::from_static(MANIFEST), Bytes::from(asset)).is_err()
        );

        let mut manifest: serde_json::Value =
            serde_json::from_slice(MANIFEST).expect("manifest should decode");
        manifest["unexpected"] = serde_json::Value::Bool(true);
        assert!(
            FrontendModule::load_from(
                Bytes::from(serde_json::to_vec(&manifest).expect("manifest should encode")),
                Bytes::from_static(ASSET),
            )
            .is_err()
        );
    }

    #[test]
    fn module_base_path_matches_distribution_routes() {
        assert!(MANIFEST_PATH.starts_with(MODULE_BASE_PATH));
        assert!(ASSET_PATH.starts_with(MODULE_BASE_PATH));
    }
}
