use crate::{auth, network_policy, secure_file};
use anyhow::{Context, Result, ensure};
use axum::{
    Json, Router,
    body::Body,
    extract::rejection::JsonRejection,
    extract::{OriginalUri, State},
    http::{HeaderMap, HeaderValue, StatusCode, header},
    middleware,
    response::{IntoResponse, Response},
    routing::{get, post},
};
use reqwest::redirect::Policy;
use serde::{Deserialize, Serialize};
use std::{collections::HashSet, path::Path, sync::Arc, time::Duration};
use time::{OffsetDateTime, format_description::well_known::Rfc3339};
use url::Url;
use zeroize::{Zeroize, Zeroizing};

pub const BASE_PATH: &str = "/api/guard/v1/auth";
const APPLICATION_KEY: &str = "praxis-llm-guard";
const COOKIE_NAME: &str = "praxis_llm_guard_identity_refresh";
const DEVELOPMENT_CREDENTIAL: &str = "praxis-llm-guard-local-browser-credential-2026";
const MAX_RESPONSE_BYTES: usize = 128 << 10;

pub struct BrowserIdentity {
    endpoint: Url,
    client: reqwest::Client,
    credential: Zeroizing<String>,
    secure_cookie: bool,
    allowed_origins: HashSet<String>,
}

impl BrowserIdentity {
    pub fn open(
        endpoint: Url,
        credential_file: Option<&Path>,
        secure_cookie: bool,
        development_http_hosts: &HashSet<String>,
        allowed_origins: HashSet<String>,
    ) -> Result<Self> {
        auth::validate_identity_endpoint(&endpoint, development_http_hosts)?;
        let host = endpoint
            .host_str()
            .ok_or_else(|| anyhow::anyhow!("Identity endpoint host is required"))?;
        let development = development_http_hosts.contains(host);
        let credential = match credential_file {
            Some(path) => secure_file::read_private_string(
                path,
                "Guard browser application credential",
                4096,
            )?,
            None if development => Zeroizing::new(DEVELOPMENT_CREDENTIAL.to_owned()),
            None => anyhow::bail!("Guard browser application credential is required"),
        };
        ensure!(
            valid_opaque(credential.as_str(), 1, 4096),
            "Guard browser application credential is invalid"
        );
        let client = network_policy::client_builder(development)
            .no_proxy()
            .redirect(Policy::none())
            .connect_timeout(Duration::from_secs(2))
            .timeout(Duration::from_secs(10))
            .build()
            .context("build Guard browser Identity client")?;
        Ok(Self {
            endpoint,
            client,
            credential,
            secure_cookie,
            allowed_origins,
        })
    }

    async fn exchange(&self, request: ExchangeRequest) -> Result<BrowserSession, IdentityFailure> {
        let tenant_id = request.tenant_id.trim();
        if !valid_opaque(tenant_id, 1, 128)
            || !valid_opaque(&request.code, 1, 2048)
            || !valid_opaque(&request.code_verifier, 43, 128)
            || !valid_return_url(&request.return_url, &self.allowed_origins)
        {
            return Err(IdentityFailure::BadRequest);
        }
        self.session_request(
            "/identity/auth/code/exchange",
            &IdentityExchangeRequest {
                tenant_id,
                code: &request.code,
                application_key: APPLICATION_KEY,
                return_url: &request.return_url,
                code_verifier: &request.code_verifier,
            },
            None,
        )
        .await
    }

    async fn refresh(
        &self,
        tenant_id: &str,
        refresh_token: &str,
    ) -> Result<BrowserSession, IdentityFailure> {
        let tenant_id = tenant_id.trim();
        if !valid_opaque(tenant_id, 1, 128) {
            return Err(IdentityFailure::BadRequest);
        }
        self.session_request(
            "/identity/browser/refresh",
            &IdentityRefreshRequest {
                tenant_id,
                application_key: APPLICATION_KEY,
                refresh_token,
            },
            Some(self.credential.as_str()),
        )
        .await
    }

    async fn logout(&self, tenant_id: &str, refresh_token: &str) -> Result<(), IdentityFailure> {
        let tenant_id = tenant_id.trim();
        if !valid_opaque(tenant_id, 1, 128) {
            return Err(IdentityFailure::BadRequest);
        }
        let response = self
            .send(
                "/identity/browser/logout",
                &IdentityRefreshRequest {
                    tenant_id,
                    application_key: APPLICATION_KEY,
                    refresh_token,
                },
                Some(self.credential.as_str()),
            )
            .await?;
        if response.status().is_success() {
            return Ok(());
        }
        Err(classify_status(response.status()))
    }

    async fn session_request<T: Serialize + ?Sized>(
        &self,
        path: &str,
        request: &T,
        credential: Option<&str>,
    ) -> Result<BrowserSession, IdentityFailure> {
        let response = self.send(path, request, credential).await?;
        if !response.status().is_success() {
            return Err(classify_status(response.status()));
        }
        if response
            .headers()
            .get(header::CONTENT_TYPE)
            .and_then(|value| value.to_str().ok())
            .and_then(|value| value.split(';').next())
            .map(str::trim)
            != Some("application/json")
            || response
                .content_length()
                .is_some_and(|length| length > MAX_RESPONSE_BYTES as u64)
        {
            return Err(IdentityFailure::Unavailable);
        }
        let body = response
            .bytes()
            .await
            .map_err(|_| IdentityFailure::Unavailable)?;
        if body.is_empty() || body.len() > MAX_RESPONSE_BYTES {
            return Err(IdentityFailure::Unavailable);
        }
        let mut session: IdentitySession =
            serde_json::from_slice(&body).map_err(|_| IdentityFailure::Unavailable)?;
        let refresh_token = Zeroizing::new(std::mem::take(&mut session.refresh_token));
        if !session.valid() || !valid_cookie_value(refresh_token.as_str()) {
            return Err(IdentityFailure::Unavailable);
        }
        Ok(BrowserSession {
            session_id: session.session_id,
            tenant_id: session.tenant_id,
            access_token: session.access_token,
            expires_at: session.expires_at,
            refresh_token,
        })
    }

    async fn send<T: Serialize + ?Sized>(
        &self,
        path: &str,
        request: &T,
        credential: Option<&str>,
    ) -> Result<reqwest::Response, IdentityFailure> {
        let mut endpoint = self.endpoint.clone();
        endpoint.set_path(&format!(
            "{}/{}",
            self.endpoint.path().trim_end_matches('/'),
            path.trim_start_matches('/')
        ));
        endpoint.set_query(None);
        endpoint.set_fragment(None);
        let mut builder = self
            .client
            .post(endpoint)
            .header(header::ACCEPT.as_str(), "application/json")
            .header(header::CONTENT_TYPE.as_str(), "application/json")
            .header("X-Domainry-Application-Key", APPLICATION_KEY)
            .json(request);
        if let Some(credential) = credential {
            let value = HeaderValue::from_str(&format!("Bearer {credential}"))
                .map_err(|_| IdentityFailure::Unavailable)?;
            builder = builder.header(header::AUTHORIZATION.as_str(), value);
        }
        builder
            .send()
            .await
            .map_err(|_| IdentityFailure::Unavailable)
    }

    fn allowed_origin(&self, headers: &HeaderMap) -> bool {
        unique_header(headers, header::ORIGIN.as_str())
            .is_some_and(|origin| self.allowed_origins.contains(origin))
    }

    fn cookie(&self, value: &str, max_age: i64) -> Result<HeaderValue, IdentityFailure> {
        let secure = if self.secure_cookie { "; Secure" } else { "" };
        HeaderValue::from_str(&format!(
            "{COOKIE_NAME}={value}; Path={BASE_PATH}; Max-Age={max_age}; HttpOnly{secure}; SameSite=Lax"
        ))
        .map_err(|_| IdentityFailure::Unavailable)
    }
}

pub fn router(identity: Arc<BrowserIdentity>) -> Router {
    Router::new()
        .route(&format!("{BASE_PATH}/callback"), get(callback))
        .route(&format!("{BASE_PATH}/code/exchange"), post(exchange))
        .route(&format!("{BASE_PATH}/refresh"), post(refresh))
        .route(&format!("{BASE_PATH}/logout"), post(logout))
        .layer(axum::extract::DefaultBodyLimit::max(16 << 10))
        .layer(middleware::map_response(apply_security_headers))
        .with_state(identity)
}

async fn callback(OriginalUri(uri): OriginalUri) -> Response {
    let pairs = uri
        .query()
        .map(|query| url::form_urlencoded::parse(query.as_bytes()).collect::<Vec<_>>())
        .unwrap_or_default();
    let code = pairs
        .iter()
        .filter(|(key, _)| key == "code")
        .map(|(_, value)| value.as_ref())
        .collect::<Vec<_>>();
    let state = pairs
        .iter()
        .filter(|(key, _)| key == "state")
        .map(|(_, value)| value.as_ref())
        .collect::<Vec<_>>();
    if pairs.len() != 2
        || code.len() != 1
        || state.len() != 1
        || !valid_opaque(code[0], 1, 2048)
        || !valid_opaque(state[0], 1, 512)
    {
        return error_response(StatusCode::BAD_REQUEST, "authorization_callback_invalid");
    }
    secured_response(StatusCode::NO_CONTENT, Body::empty())
}

async fn exchange(
    State(identity): State<Arc<BrowserIdentity>>,
    headers: HeaderMap,
    OriginalUri(uri): OriginalUri,
    request: Result<Json<ExchangeRequest>, JsonRejection>,
) -> Response {
    if uri.query().is_some()
        || !identity.allowed_origin(&headers)
        || !exact_json_content_type(&headers)
    {
        return error_response(StatusCode::FORBIDDEN, "browser_request_denied");
    }
    let Ok(Json(request)) = request else {
        return error_response(StatusCode::BAD_REQUEST, "browser_request_invalid");
    };
    match identity.exchange(request).await {
        Ok(session) => session_response(&identity, session),
        Err(error) => error.into_response(),
    }
}

async fn refresh(
    State(identity): State<Arc<BrowserIdentity>>,
    headers: HeaderMap,
    OriginalUri(uri): OriginalUri,
    request: Result<Json<TenantSessionRequest>, JsonRejection>,
) -> Response {
    if uri.query().is_some()
        || !identity.allowed_origin(&headers)
        || !exact_json_content_type(&headers)
    {
        return error_response(StatusCode::FORBIDDEN, "browser_request_denied");
    }
    let Ok(Json(request)) = request else {
        return error_response(StatusCode::BAD_REQUEST, "browser_request_invalid");
    };
    let Some(refresh_token) = refresh_cookie(&headers) else {
        return error_response(StatusCode::UNAUTHORIZED, "auth.refresh_token_required");
    };
    match identity
        .refresh(&request.tenant_id, refresh_token.as_str())
        .await
    {
        Ok(session) => session_response(&identity, session),
        Err(error) => {
            let mut response = error.into_response();
            if matches!(
                response.status(),
                StatusCode::BAD_REQUEST | StatusCode::UNAUTHORIZED | StatusCode::FORBIDDEN
            ) && let Ok(cookie) = identity.cookie("", -1)
            {
                response.headers_mut().insert(header::SET_COOKIE, cookie);
            }
            response
        }
    }
}

async fn logout(
    State(identity): State<Arc<BrowserIdentity>>,
    headers: HeaderMap,
    OriginalUri(uri): OriginalUri,
    request: Result<Json<TenantSessionRequest>, JsonRejection>,
) -> Response {
    if uri.query().is_some()
        || !identity.allowed_origin(&headers)
        || !exact_json_content_type(&headers)
    {
        return error_response(StatusCode::FORBIDDEN, "browser_request_denied");
    }
    let Ok(Json(request)) = request else {
        return error_response(StatusCode::BAD_REQUEST, "browser_request_invalid");
    };
    let result = match refresh_cookie(&headers) {
        Some(refresh_token) => {
            identity
                .logout(&request.tenant_id, refresh_token.as_str())
                .await
        }
        None => Ok(()),
    };
    let mut response = match result {
        Ok(()) => secured_response(StatusCode::NO_CONTENT, Body::empty()),
        Err(error) => error.into_response(),
    };
    if let Ok(cookie) = identity.cookie("", -1) {
        response.headers_mut().insert(header::SET_COOKIE, cookie);
    }
    response
}

fn session_response(identity: &BrowserIdentity, session: BrowserSession) -> Response {
    let refresh_cookie = match identity.cookie(session.refresh_token.as_str(), 30 * 24 * 60 * 60) {
        Ok(cookie) => cookie,
        Err(error) => return error.into_response(),
    };
    let body = match serde_json::to_vec(&SessionResponse {
        session_id: &session.session_id,
        tenant_id: &session.tenant_id,
        access_token: &session.access_token,
        expires_at: &session.expires_at,
    }) {
        Ok(body) => body,
        Err(_) => return IdentityFailure::Unavailable.into_response(),
    };
    let mut response = secured_response(StatusCode::OK, Body::from(body));
    response.headers_mut().insert(
        header::CONTENT_TYPE,
        HeaderValue::from_static("application/json"),
    );
    response
        .headers_mut()
        .insert(header::SET_COOKIE, refresh_cookie);
    response
}

fn refresh_cookie(headers: &HeaderMap) -> Option<Zeroizing<String>> {
    let header = unique_header(headers, header::COOKIE.as_str())?;
    let mut result = None;
    for part in header.split(';') {
        let (name, value) = part.trim().split_once('=')?;
        if name == COOKIE_NAME {
            if result.is_some() || !valid_cookie_value(value) {
                return None;
            }
            result = Some(Zeroizing::new(value.to_owned()));
        }
    }
    result
}

fn unique_header<'a>(headers: &'a HeaderMap, name: &str) -> Option<&'a str> {
    let mut values = headers.get_all(name).iter();
    let value = values.next()?.to_str().ok()?.trim();
    (!value.is_empty() && values.next().is_none()).then_some(value)
}

fn valid_return_url(value: &str, allowed_origins: &HashSet<String>) -> bool {
    if value.len() > 2048 || value.trim() != value {
        return false;
    }
    value.parse::<Url>().is_ok_and(|url| {
        let origin = url.port().map_or_else(
            || format!("{}://{}", url.scheme(), url.host_str().unwrap_or_default()),
            |port| {
                format!(
                    "{}://{}:{port}",
                    url.scheme(),
                    url.host_str().unwrap_or_default()
                )
            },
        );
        matches!(url.scheme(), "http" | "https")
            && url.host_str().is_some()
            && url.username().is_empty()
            && url.password().is_none()
            && url.path() == format!("{BASE_PATH}/callback")
            && url.query().is_none()
            && url.fragment().is_none()
            && allowed_origins.contains(&origin)
    })
}

fn exact_json_content_type(headers: &HeaderMap) -> bool {
    unique_header(headers, header::CONTENT_TYPE.as_str())
        .and_then(|value| value.split(';').next())
        .is_some_and(|value| value.trim().eq_ignore_ascii_case("application/json"))
}

fn valid_opaque(value: &str, minimum: usize, maximum: usize) -> bool {
    (minimum..=maximum).contains(&value.len())
        && value.is_ascii()
        && !value.bytes().any(|byte| byte <= 0x20 || byte == 0x7f)
}

fn valid_cookie_value(value: &str) -> bool {
    valid_opaque(value, 1, 16 << 10)
        && !value
            .bytes()
            .any(|byte| matches!(byte, b',' | b';' | b'"' | b'\\'))
}

fn classify_status(status: reqwest::StatusCode) -> IdentityFailure {
    match status.as_u16() {
        400 => IdentityFailure::BadRequest,
        401 => IdentityFailure::Unauthorized,
        403 => IdentityFailure::Forbidden,
        409 => IdentityFailure::Conflict,
        429 => IdentityFailure::RateLimited,
        _ => IdentityFailure::Unavailable,
    }
}

fn secured_response(status: StatusCode, body: Body) -> Response {
    let mut response = Response::builder()
        .status(status)
        .body(body)
        .unwrap_or_else(|_| {
            Response::builder()
                .status(StatusCode::INTERNAL_SERVER_ERROR)
                .body(Body::empty())
                .expect("fixed response")
        });
    let headers = response.headers_mut();
    headers.insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    headers.insert(
        header::CONTENT_SECURITY_POLICY,
        HeaderValue::from_static(
            "default-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
        ),
    );
    headers.insert(
        header::REFERRER_POLICY,
        HeaderValue::from_static("no-referrer"),
    );
    headers.insert(
        header::X_CONTENT_TYPE_OPTIONS,
        HeaderValue::from_static("nosniff"),
    );
    headers.insert("x-frame-options", HeaderValue::from_static("DENY"));
    response
}

async fn apply_security_headers(mut response: Response) -> Response {
    let headers = response.headers_mut();
    headers.insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    headers.insert(
        header::CONTENT_SECURITY_POLICY,
        HeaderValue::from_static(
            "default-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
        ),
    );
    headers.insert(
        header::REFERRER_POLICY,
        HeaderValue::from_static("no-referrer"),
    );
    headers.insert(
        header::X_CONTENT_TYPE_OPTIONS,
        HeaderValue::from_static("nosniff"),
    );
    headers.insert("x-frame-options", HeaderValue::from_static("DENY"));
    response
}

fn error_response(status: StatusCode, code: &str) -> Response {
    let body = serde_json::to_vec(&ErrorBody { code }).unwrap_or_else(|_| b"{}".to_vec());
    let mut response = secured_response(status, Body::from(body));
    response.headers_mut().insert(
        header::CONTENT_TYPE,
        HeaderValue::from_static("application/json"),
    );
    response
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct ExchangeRequest {
    tenant_id: String,
    code: String,
    return_url: String,
    code_verifier: String,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct TenantSessionRequest {
    tenant_id: String,
}

#[derive(Serialize)]
struct IdentityExchangeRequest<'a> {
    tenant_id: &'a str,
    code: &'a str,
    application_key: &'a str,
    return_url: &'a str,
    code_verifier: &'a str,
}

#[derive(Serialize)]
struct IdentityRefreshRequest<'a> {
    tenant_id: &'a str,
    application_key: &'a str,
    refresh_token: &'a str,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct IdentitySession {
    #[serde(default)]
    session_id: String,
    tenant_id: String,
    access_token: String,
    #[serde(default)]
    refresh_token: String,
    token_type: String,
    expires_at: String,
    user: serde_json::Value,
    roles: Vec<serde_json::Value>,
    default_role: String,
    permissions: Vec<String>,
    must_change_password: bool,
    #[serde(default)]
    tenant_memberships: Vec<serde_json::Value>,
    #[serde(default)]
    auth_time: i64,
    #[serde(default)]
    amr: Vec<String>,
    #[serde(default)]
    acr: String,
}

impl IdentitySession {
    fn valid(&self) -> bool {
        let expires_at = OffsetDateTime::parse(&self.expires_at, &Rfc3339).ok();
        valid_opaque(&self.session_id, 1, 512)
            && valid_opaque(&self.tenant_id, 1, 255)
            && valid_opaque(&self.access_token, 32, 16 << 10)
            && self.token_type == "Bearer"
            && expires_at.is_some_and(|expires_at| expires_at > OffsetDateTime::now_utc())
            && self.user.is_object()
            && self.roles.len() <= 256
            && self.permissions.len() <= 4096
            && self.tenant_memberships.len() <= 256
            && self.amr.len() <= 32
            && self.auth_time >= 0
            && self.default_role.len() <= 256
            && self.acr.len() <= 256
            && !self.must_change_password
    }
}

struct BrowserSession {
    session_id: String,
    tenant_id: String,
    access_token: String,
    expires_at: String,
    refresh_token: Zeroizing<String>,
}

impl Drop for BrowserSession {
    fn drop(&mut self) {
        self.access_token.zeroize();
    }
}

#[derive(Serialize)]
struct SessionResponse<'a> {
    session_id: &'a str,
    tenant_id: &'a str,
    access_token: &'a str,
    expires_at: &'a str,
}

#[derive(Serialize)]
struct ErrorBody<'a> {
    code: &'a str,
}

#[derive(Clone, Copy)]
enum IdentityFailure {
    BadRequest,
    Unauthorized,
    Forbidden,
    Conflict,
    RateLimited,
    Unavailable,
}

impl IntoResponse for IdentityFailure {
    fn into_response(self) -> Response {
        match self {
            Self::BadRequest => error_response(StatusCode::BAD_REQUEST, "identity_session_invalid"),
            Self::Unauthorized => {
                error_response(StatusCode::UNAUTHORIZED, "identity_session_invalid")
            }
            Self::Forbidden => error_response(StatusCode::FORBIDDEN, "identity_session_denied"),
            Self::Conflict => error_response(StatusCode::CONFLICT, "identity_session_conflict"),
            Self::RateLimited => error_response(
                StatusCode::TOO_MANY_REQUESTS,
                "identity_session_rate_limited",
            ),
            Self::Unavailable => {
                error_response(StatusCode::BAD_GATEWAY, "identity_session_unavailable")
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::to_bytes;

    fn identity() -> BrowserIdentity {
        BrowserIdentity {
            endpoint: Url::parse("http://identity.local").expect("identity URL should parse"),
            client: reqwest::Client::new(),
            credential: Zeroizing::new("test-credential".to_owned()),
            secure_cookie: true,
            allowed_origins: HashSet::from(["https://console.example.com".to_owned()]),
        }
    }

    #[tokio::test]
    async fn session_response_keeps_refresh_token_out_of_javascript_body() {
        let response = session_response(
            &identity(),
            BrowserSession {
                session_id: "session-visible".to_owned(),
                tenant_id: "tenant-visible".to_owned(),
                access_token: "access-token-visible".to_owned(),
                expires_at: "2099-01-01T00:00:00Z".to_owned(),
                refresh_token: Zeroizing::new("refresh-token-forbidden".to_owned()),
            },
        );
        let cookie = response
            .headers()
            .get(header::SET_COOKIE)
            .and_then(|value| value.to_str().ok())
            .expect("refresh cookie should be present");
        assert!(cookie.contains("refresh-token-forbidden"));
        assert!(cookie.contains("HttpOnly"));
        assert!(cookie.contains("Secure"));
        assert!(cookie.contains("SameSite=Lax"));
        assert!(cookie.contains(&format!("Path={BASE_PATH}")));

        let body = to_bytes(response.into_body(), 4096)
            .await
            .expect("session body should be bounded");
        let value: serde_json::Value =
            serde_json::from_slice(&body).expect("session body should be JSON");
        let object = value
            .as_object()
            .expect("session response should be an object");
        assert_eq!(object.len(), 4);
        assert!(!object.contains_key("refresh_token"));
        assert!(!String::from_utf8_lossy(&body).contains("refresh-token-forbidden"));
    }

    #[test]
    fn callback_return_url_must_match_an_allowed_origin_and_exact_path() {
        let origins = HashSet::from(["https://console.example.com".to_owned()]);
        assert!(valid_return_url(
            "https://console.example.com/api/guard/v1/auth/callback",
            &origins
        ));
        for invalid in [
            "https://attacker.example/api/guard/v1/auth/callback",
            "https://console.example.com/api/guard/v1/auth/callback/extra",
            "https://console.example.com/api/guard/v1/auth/callback?next=https://attacker.example",
            "https://user@console.example.com/api/guard/v1/auth/callback",
        ] {
            assert!(!valid_return_url(invalid, &origins), "accepted {invalid}");
        }
    }
}
