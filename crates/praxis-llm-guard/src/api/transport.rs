use crate::{auth::AuthorizationError, error::AppError};
use axum::{
    body::{Body, to_bytes},
    http::{
        HeaderMap, HeaderValue, Method, Request,
        header::{CONTENT_TYPE, ORIGIN},
    },
    middleware::Next,
    response::{IntoResponse, Response},
};
use serde::{Deserialize, de};
use std::{collections::HashSet, fmt};

pub(super) const MAX_REQUEST_BODY_BYTES: usize = 6 << 20;

pub(super) fn map_authorization_error(error: AuthorizationError) -> AppError {
    match error {
        AuthorizationError::Invalid => {
            AppError::unauthorized("guard.unauthorized", "Credential is invalid")
        }
        AuthorizationError::Forbidden => {
            AppError::forbidden("guard.forbidden", "Principal is not allowed")
        }
        AuthorizationError::Unavailable => AppError::unavailable(
            "guard.identity_unavailable",
            "Identity authority is unavailable",
        ),
    }
}

pub(super) fn unique_header<'a>(headers: &'a HeaderMap, name: &str) -> Option<&'a str> {
    let mut values = headers.get_all(name).iter();
    let value = values.next()?;
    if values.next().is_some() {
        return None;
    }
    value.to_str().ok()
}

pub(super) async fn service_transport(request: Request<Body>, next: Next) -> Response {
    if forbidden_identity_headers(request.headers()) {
        return secure_error(AppError::bad_request(
            "Caller-authored identity headers are forbidden",
        ));
    }
    if request.headers().contains_key(ORIGIN) {
        return secure_error(AppError::forbidden(
            "guard.origin_forbidden",
            "Browser origin is not allowed for service endpoints",
        ));
    }
    let request = match validate_json_body(request).await {
        Ok(request) => request,
        Err(response) => return response,
    };
    let mut response = next.run(request).await;
    apply_security_headers(&mut response);
    response
}

pub(super) async fn monitoring_transport(request: Request<Body>, next: Next) -> Response {
    if request.method() != Method::GET
        || request.uri().query().is_some()
        || forbidden_monitoring_headers(request.headers())
    {
        return secure_error(AppError::bad_request("Monitoring request shape is invalid"));
    }
    let (parts, body) = request.into_parts();
    let payload = match to_bytes(body, 1).await {
        Ok(payload) => payload,
        Err(_) => {
            return secure_error(AppError::bad_request("Monitoring request shape is invalid"));
        }
    };
    if !payload.is_empty() {
        return secure_error(AppError::bad_request("Monitoring request shape is invalid"));
    }
    let mut response = next.run(Request::from_parts(parts, Body::empty())).await;
    apply_security_headers(&mut response);
    response
}

pub(super) async fn permission_usage_transport(request: Request<Body>, next: Next) -> Response {
    if request.method() != Method::POST
        || request.uri().query().is_some()
        || forbidden_identity_headers(request.headers())
        || request.headers().contains_key(ORIGIN)
        || request.headers().contains_key("cookie")
    {
        return secure_error(AppError::bad_request(
            "Permission usage request shape is invalid",
        ));
    }
    let request = match validate_json_body(request).await {
        Ok(request) => request,
        Err(response) => return response,
    };
    let mut response = next.run(request).await;
    apply_security_headers(&mut response);
    response
}

async fn validate_json_body(request: Request<Body>) -> Result<Request<Body>, Response> {
    if request.method() != Method::POST {
        return Ok(request);
    }
    let mut content_types = request.headers().get_all(CONTENT_TYPE).iter();
    let content_type = content_types.next().and_then(|value| value.to_str().ok());
    if content_types.next().is_some() || content_type != Some("application/json") {
        return Err(secure_error(AppError::unsupported_media_type()));
    }
    let (parts, body) = request.into_parts();
    let payload = to_bytes(body, MAX_REQUEST_BODY_BYTES)
        .await
        .map_err(|_| secure_error(AppError::payload_too_large()))?;
    if serde_json::from_slice::<NoDuplicateJson>(&payload).is_err() {
        return Err(secure_error(AppError::bad_request(
            "Request JSON is invalid",
        )));
    }
    Ok(Request::from_parts(parts, Body::from(payload)))
}

fn secure_error(error: AppError) -> Response {
    let mut response = error.into_response();
    apply_security_headers(&mut response);
    response
}

fn apply_security_headers(response: &mut Response) {
    response
        .headers_mut()
        .insert("cache-control", HeaderValue::from_static("no-store"));
    response.headers_mut().insert(
        "x-content-type-options",
        HeaderValue::from_static("nosniff"),
    );
    response.headers_mut().insert(
        "content-security-policy",
        HeaderValue::from_static("default-src 'none'; frame-ancestors 'none'; base-uri 'none'"),
    );
    response
        .headers_mut()
        .insert("referrer-policy", HeaderValue::from_static("no-referrer"));
    response.headers_mut().insert(
        "permissions-policy",
        HeaderValue::from_static("camera=(), microphone=(), geolocation=()"),
    );
}

fn forbidden_identity_headers(headers: &HeaderMap) -> bool {
    [
        "x-tenant-id",
        "x-domainry-tenant-id",
        "x-user-id",
        "x-role-key",
        "x-principal",
        "x-authenticated-user",
    ]
    .iter()
    .any(|name| headers.contains_key(*name))
}

pub(super) fn forbidden_monitoring_headers(headers: &HeaderMap) -> bool {
    [
        "content-type",
        "content-encoding",
        "transfer-encoding",
        "cookie",
        "origin",
        "referer",
        "forwarded",
        "x-forwarded-for",
        "x-forwarded-host",
        "x-forwarded-proto",
        "x-tenant-id",
        "x-domainry-tenant-id",
        "x-praxis-tenant-id",
        "x-organization-id",
        "x-domainry-organization-id",
        "x-user-id",
        "x-domainry-user-id",
        "x-principal-id",
        "x-authorization-revision",
        "x-workspace-id",
        "x-praxis-subject-token",
        "dpop",
        "idempotency-key",
        "access-control-request-method",
        "access-control-request-headers",
        "sec-fetch-site",
        "sec-fetch-mode",
        "sec-fetch-dest",
        "sec-fetch-user",
    ]
    .iter()
    .any(|name| headers.contains_key(*name))
}

pub(super) struct NoDuplicateJson;

impl<'de> Deserialize<'de> for NoDuplicateJson {
    fn deserialize<D>(deserializer: D) -> Result<Self, D::Error>
    where
        D: serde::Deserializer<'de>,
    {
        deserializer.deserialize_any(NoDuplicateJsonVisitor)
    }
}

struct NoDuplicateJsonVisitor;

impl<'de> de::Visitor<'de> for NoDuplicateJsonVisitor {
    type Value = NoDuplicateJson;

    fn expecting(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter.write_str("a JSON value without duplicate object fields")
    }

    fn visit_map<A>(self, mut map: A) -> Result<Self::Value, A::Error>
    where
        A: de::MapAccess<'de>,
    {
        let mut names = HashSet::new();
        while let Some(name) = map.next_key::<String>()? {
            if !names.insert(name) {
                return Err(de::Error::custom("duplicate JSON object field"));
            }
            map.next_value::<NoDuplicateJson>()?;
        }
        Ok(NoDuplicateJson)
    }

    fn visit_seq<A>(self, mut sequence: A) -> Result<Self::Value, A::Error>
    where
        A: de::SeqAccess<'de>,
    {
        while sequence.next_element::<NoDuplicateJson>()?.is_some() {}
        Ok(NoDuplicateJson)
    }

    fn visit_bool<E>(self, _value: bool) -> Result<Self::Value, E> {
        Ok(NoDuplicateJson)
    }

    fn visit_i64<E>(self, _value: i64) -> Result<Self::Value, E> {
        Ok(NoDuplicateJson)
    }

    fn visit_u64<E>(self, _value: u64) -> Result<Self::Value, E> {
        Ok(NoDuplicateJson)
    }

    fn visit_f64<E>(self, _value: f64) -> Result<Self::Value, E> {
        Ok(NoDuplicateJson)
    }

    fn visit_str<E>(self, _value: &str) -> Result<Self::Value, E> {
        Ok(NoDuplicateJson)
    }

    fn visit_string<E>(self, _value: String) -> Result<Self::Value, E> {
        Ok(NoDuplicateJson)
    }

    fn visit_unit<E>(self) -> Result<Self::Value, E> {
        Ok(NoDuplicateJson)
    }
}
