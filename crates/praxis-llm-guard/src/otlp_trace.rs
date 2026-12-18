//! Zero-dependency, fail-open W3C traceparent & OTLP/HTTP JSON tracing middleware for Axum.
//! Exports spans asynchronously to `$OTEL_EXPORTER_OTLP_ENDPOINT/v1/traces` without blocking requests.

use axum::{
    body::Body,
    extract::State,
    http::{HeaderName, HeaderValue, Request},
    middleware::Next,
    response::Response,
};
use std::{
    collections::hash_map::RandomState,
    hash::{BuildHasher, Hasher},
    sync::{
        atomic::{AtomicU64, Ordering},
        Arc,
    },
    time::{Duration, SystemTime, UNIX_EPOCH},
};
use tokio::{
    io::{AsyncReadExt, AsyncWriteExt},
    net::TcpStream,
    sync::mpsc,
};

static SPAN_SEQ: AtomicU64 = AtomicU64::new(1);
static DROPPED_SPANS: AtomicU64 = AtomicU64::new(0);
static EXPORT_FAILED_SPANS: AtomicU64 = AtomicU64::new(0);

#[allow(dead_code)]
pub fn dropped_span_count() -> u64 {
    DROPPED_SPANS.load(Ordering::Relaxed)
}

#[allow(dead_code)]
pub fn export_failed_span_count() -> u64 {
    EXPORT_FAILED_SPANS.load(Ordering::Relaxed)
}

#[derive(Clone)]
pub struct OtlpTracer {
    service_name: Arc<String>,
    tx: Option<mpsc::Sender<SpanRecord>>,
}

struct SpanRecord {
    trace_id: String,
    span_id: String,
    parent_span_id: Option<String>,
    name: String,
    method: String,
    path: String,
    status_code: u16,
    tenant_id: Option<String>,
    start_ns: u128,
    end_ns: u128,
}

impl OtlpTracer {
    pub fn from_env(service_name: &str) -> Self {
        let endpoint = std::env::var("OTEL_EXPORTER_OTLP_ENDPOINT")
            .ok()
            .map(|s| s.trim().trim_end_matches('/').to_string())
            .filter(|s| !s.is_empty());
        Self::new(service_name, endpoint)
    }

    pub fn new(service_name: &str, endpoint: Option<String>) -> Self {
        let env_name = std::env::var("PRAXIS_ENV")
            .ok()
            .filter(|s| !s.trim().is_empty())
            .unwrap_or_else(|| "local".to_string());
        let version = std::env::var("PRAXIS_VERSION")
            .ok()
            .filter(|s| !s.trim().is_empty())
            .unwrap_or_else(|| "0.1.4".to_string());
        let svc = Arc::new(service_name.to_string());

        let tx = endpoint.and_then(|ep| {
            let (host_port, base_path) = parse_http_endpoint(&ep)?;
            let (tx, mut rx) = mpsc::channel::<SpanRecord>(512);
            let svc_clone = Arc::clone(&svc);
            tokio::spawn(async move {
                while let Some(sp) = rx.recv().await {
                    let body = encode_otlp_json(&svc_clone, &env_name, &version, &sp);
                    if let Err(err) = post_otlp_json(&host_port, &base_path, &body).await {
                        let failed = EXPORT_FAILED_SPANS.fetch_add(1, Ordering::Relaxed) + 1;
                        if failed == 1 || failed % 50 == 0 {
                            eprintln!(
                                r#"{{"level":"WARN","service":"{}","event":"otlp.export.failed","trace_id":"{}","failed_total":{},"error_code":"{}"}}"#,
                                escape_json(&svc_clone),
                                sp.trace_id,
                                failed,
                                escape_json(&err.to_string()),
                            );
                        }
                    }
                }
            });
            Some(tx)
        });

        Self {
            service_name: svc,
            tx,
        }
    }

    #[allow(dead_code)]
    pub fn service_name(&self) -> &str {
        &self.service_name
    }
}

pub async fn trace_middleware(
    State(tracer): State<OtlpTracer>,
    mut req: Request<Body>,
    next: Next,
) -> Response {
    let raw_path = req.uri().path().to_string();
    if skip_path(&raw_path) {
        return next.run(req).await;
    }
    let path = normalize_route_template(&raw_path);
    let request_id = req
        .headers()
        .get("x-request-id")
        .and_then(|v| v.to_str().ok())
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty() && s.len() <= 128);

    let method = req.method().as_str().to_string();
    let incoming_tp = req
        .headers()
        .get("traceparent")
        .and_then(|v| v.to_str().ok())
        .and_then(parse_traceparent);
    let (trace_id, parent_span_id) = match incoming_tp {
        Some((tid, pid)) => (tid, Some(pid)),
        None => (random_hex_16(), None),
    };
    let span_id = random_hex_8();
    let child_tp = format!("00-{trace_id}-{span_id}-01");

    if let Ok(val) = HeaderValue::from_str(&child_tp) {
        req.headers_mut()
            .insert(HeaderName::from_static("traceparent"), val);
    }

    let auth_header = req
        .headers()
        .get("authorization")
        .and_then(|v| v.to_str().ok())
        .map(ToString::to_string);

    let start_ns = now_unix_nanos();
    let mut resp = next.run(req).await;
    let end_ns = now_unix_nanos();
    let status_code = resp.status().as_u16();
    let tenant_id = if status_code < 400 {
        auth_header
            .as_deref()
            .and_then(extract_verified_bearer_tenant_id)
    } else {
        None
    };

    if let Ok(val) = HeaderValue::from_str(&child_tp) {
        resp.headers_mut()
            .insert(HeaderName::from_static("traceparent"), val);
    }

    let duration_ms = end_ns.saturating_sub(start_ns) / 1_000_000;
    let mut queued_span_id: Option<&str> = None;
    if let Some(tx) = &tracer.tx {
        if tx
            .try_send(SpanRecord {
                trace_id: trace_id.clone(),
                span_id: span_id.clone(),
                parent_span_id,
                name: format!("{method} {path}"),
                method: method.clone(),
                path: path.clone(),
                status_code,
                tenant_id: tenant_id.clone(),
                start_ns,
                end_ns,
            })
            .is_err()
        {
            let dropped = DROPPED_SPANS.fetch_add(1, Ordering::Relaxed) + 1;
            if dropped == 1 || dropped % 100 == 0 {
                eprintln!(
                    r#"{{"level":"WARN","service":"{}","event":"otlp.span.dropped","trace_id":"{}","dropped_total":{},"reason":"exporter_queue_full"}}"#,
                    escape_json(&tracer.service_name),
                    trace_id,
                    dropped,
                );
            }
        } else {
            queued_span_id = Some(span_id.as_str());
        }
    }

    let (level, event, outcome) = if status_code >= 500 {
        ("ERROR", "http.request.failed", "failed")
    } else if status_code >= 400 {
        ("WARN", "http.request.failed", "failed")
    } else {
        ("INFO", "http.request.completed", "ok")
    };
    let tenant_json = tenant_id
        .as_deref()
        .map(|t| format!(r#","tenant_id":"{}""#, escape_json(t)))
        .unwrap_or_default();
    let req_id_json = request_id
        .as_deref()
        .map(|r| format!(r#","request_id":"{}""#, escape_json(r)))
        .unwrap_or_default();
    let err_code_json = if status_code >= 400 {
        format!(r#","error_code":"http_{status_code}""#)
    } else {
        String::new()
    };
    let span_json = queued_span_id
        .map(|s| format!(r#","span_id":"{s}""#))
        .unwrap_or_default();
    println!(
        r#"{{"level":"{level}","service":"{svc}","event":"{event}","trace_id":"{tid}"{span_json}{tenant_json}{req_id_json}{err_code_json},"method":"{method}","path":"{path}","http_status":{status_code},"duration_ms":{duration_ms},"outcome":"{outcome}"}}"#,
        svc = escape_json(&tracer.service_name),
        tid = trace_id,
        method = escape_json(&method),
        path = escape_json(&path),
    );

    resp
}

fn extract_verified_bearer_tenant_id(auth_header: &str) -> Option<String> {
    use base64::Engine as _;
    let raw = auth_header.trim();
    if raw.len() < 8 || !raw[..7].eq_ignore_ascii_case("bearer ") {
        return None;
    }
    let token = raw[7..].trim();
    let payload_b64 = token.split('.').nth(1)?;
    let decoded = base64::engine::general_purpose::URL_SAFE_NO_PAD
        .decode(payload_b64)
        .ok()?;
    let val: serde_json::Value = serde_json::from_slice(&decoded).ok()?;
    let tid = val
        .get("tenant_id")
        .and_then(|v| v.as_str())
        .or_else(|| val.get("tid").and_then(|v| v.as_str()))?
        .trim();
    if tid.is_empty() || tid.len() > 64 {
        return None;
    }
    Some(tid.to_string())
}

fn normalize_route_template(raw_path: &str) -> String {
    if raw_path.is_empty() || raw_path == "/" {
        return "/".to_string();
    }
    raw_path
        .split('/')
        .map(|seg| {
            if seg.is_empty() {
                return "";
            }
            let is_uuid = seg.len() == 36
                && seg.as_bytes()[8] == b'-'
                && seg.as_bytes()[13] == b'-'
                && seg.as_bytes()[18] == b'-'
                && seg.as_bytes()[23] == b'-'
                && seg.bytes().filter(|&b| b != b'-').all(|b| b.is_ascii_hexdigit());
            let is_hex = seg.len() >= 16 && seg.bytes().all(|b| b.is_ascii_hexdigit());
            let is_num = seg.len() >= 4 && seg.bytes().all(|b| b.is_ascii_digit());
            let is_prefixed = seg.starts_with("rt_")
                || seg.starts_with("runtime_")
                || seg.starts_with("cmd_")
                || seg.starts_with("usr_")
                || seg.starts_with("tnt_")
                || seg.starts_with("node_")
                || seg.starts_with("finding_");
            if is_uuid || is_hex || is_num || is_prefixed {
                ":id"
            } else {
                seg
            }
        })
        .collect::<Vec<_>>()
        .join("/")
}

fn skip_path(path: &str) -> bool {
    matches!(path, "/health" | "/healthz" | "/ready" | "/live" | "/metrics")
}

pub fn parse_traceparent(raw: &str) -> Option<(String, String)> {
    let s = raw.trim().to_ascii_lowercase();
    let parts: Vec<&str> = s.split('-').collect();
    if parts.len() != 4 || parts[0] != "00" || parts[1].len() != 32 || parts[2].len() != 16 || parts[3].len() != 2 {
        return None;
    }
    if !parts[1].bytes().all(|b| b.is_ascii_hexdigit())
        || !parts[2].bytes().all(|b| b.is_ascii_hexdigit())
        || !parts[3].bytes().all(|b| b.is_ascii_hexdigit())
    {
        return None;
    }
    if parts[1].bytes().all(|b| b == b'0') || parts[2].bytes().all(|b| b == b'0') {
        return None;
    }
    Some((parts[1].to_string(), parts[2].to_string()))
}

fn now_unix_nanos() -> u128 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or(Duration::ZERO)
        .as_nanos()
}

fn next_u64() -> u64 {
    let mut h = RandomState::new().build_hasher();
    h.write_u64(SPAN_SEQ.fetch_add(1, Ordering::Relaxed));
    h.write_u128(now_unix_nanos());
    h.finish()
}

fn random_hex_8() -> String {
    format!("{:016x}", next_u64() | 1)
}

fn random_hex_16() -> String {
    format!("{:016x}{:016x}", next_u64() | 1, next_u64())
}

fn parse_http_endpoint(endpoint: &str) -> Option<(String, String)> {
    let rest = endpoint.strip_prefix("http://")?;
    match rest.find('/') {
        Some(idx) => Some((rest[..idx].to_string(), rest[idx..].trim_end_matches('/').to_string())),
        None => Some((rest.to_string(), String::new())),
    }
}

fn escape_json(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for c in s.chars() {
        match c {
            '"' => out.push_str("\\\""),
            '\\' => out.push_str("\\\\"),
            '\n' => out.push_str("\\n"),
            '\r' => out.push_str("\\r"),
            '\t' => out.push_str("\\t"),
            c if (c as u32) < 0x20 => {}
            c => out.push(c),
        }
    }
    out
}

fn encode_otlp_json(service: &str, env: &str, version: &str, sp: &SpanRecord) -> String {
    let parent_field = match &sp.parent_span_id {
        Some(pid) => format!(r#","parentSpanId":"{pid}""#),
        None => String::new(),
    };
    let tenant_attr = match &sp.tenant_id {
        Some(tid) => format!(r#",{{"key":"praxis.tenant_id","value":{{"stringValue":"{}"}}}}"#, escape_json(tid)),
        None => String::new(),
    };
    let status_code = if sp.status_code >= 500 { 2 } else { 0 };
    format!(
        r#"{{"resourceSpans":[{{"resource":{{"attributes":[{{"key":"service.name","value":{{"stringValue":"{svc}"}}}},{{"key":"deployment.environment","value":{{"stringValue":"{env}"}}}},{{"key":"service.version","value":{{"stringValue":"{ver}"}}}}]}},"scopeSpans":[{{"spans":[{{"traceId":"{tid}","spanId":"{sid}"{parent},"name":"{name}","kind":2,"startTimeUnixNano":"{start}","endTimeUnixNano":"{end}","attributes":[{{"key":"http.request.method","value":{{"stringValue":"{method}"}}}},{{"key":"url.path","value":{{"stringValue":"{path}"}}}},{{"key":"http.response.status_code","value":{{"stringValue":"{http_code}"}}}}{tenant}],"status":{{"code":{otel_status}}}}}]}}]}}]}}"#,
        svc = escape_json(service),
        env = escape_json(env),
        ver = escape_json(version),
        tid = sp.trace_id,
        sid = sp.span_id,
        parent = parent_field,
        name = escape_json(&sp.name),
        start = sp.start_ns,
        end = sp.end_ns,
        method = escape_json(&sp.method),
        path = escape_json(&sp.path),
        http_code = sp.status_code,
        tenant = tenant_attr,
        otel_status = status_code,
    )
}

async fn post_otlp_json(host_port: &str, base_path: &str, body: &str) -> std::io::Result<()> {
    let path = format!("{base_path}/v1/traces");
    let req = format!(
        "POST {path} HTTP/1.1\r\nHost: {host_port}\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
        body.len()
    );
    let mut stream = tokio::time::timeout(Duration::from_secs(2), TcpStream::connect(host_port))
        .await
        .map_err(|_| std::io::Error::new(std::io::ErrorKind::TimedOut, "otlp connect timeout"))??;
    tokio::time::timeout(Duration::from_secs(2), stream.write_all(req.as_bytes()))
        .await
        .map_err(|_| std::io::Error::new(std::io::ErrorKind::TimedOut, "otlp write timeout"))??;
    let mut raw = Vec::with_capacity(512);
    let mut chunk = [0u8; 1024];
    let read_res = tokio::time::timeout(Duration::from_secs(2), async {
        loop {
            let n = stream.read(&mut chunk).await?;
            if n == 0 {
                break;
            }
            let remaining = 65536usize.saturating_sub(raw.len());
            if remaining == 0 {
                break;
            }
            raw.extend_from_slice(&chunk[..n.min(remaining)]);
        }
        Ok::<(), std::io::Error>(())
    })
    .await;
    let _ = stream.shutdown().await;
    read_res.map_err(|_| std::io::Error::new(std::io::ErrorKind::TimedOut, "otlp read timeout"))??;
    parse_otlp_http_response(&raw)
}

fn decode_chunked_body(raw: &[u8]) -> std::io::Result<Vec<u8>> {
    let mut out = Vec::new();
    let mut pos = 0usize;
    loop {
        let Some(rel_crlf) = raw[pos..].windows(2).position(|w| w == b"\r\n") else {
            return Err(std::io::Error::new(
                std::io::ErrorKind::InvalidData,
                "otlp malformed chunked size line",
            ));
        };
        let size_line = std::str::from_utf8(&raw[pos..pos + rel_crlf]).map_err(|_| {
            std::io::Error::new(std::io::ErrorKind::InvalidData, "otlp non-utf8 chunk size")
        })?;
        let hex_part = size_line.split(';').next().unwrap_or("").trim();
        let chunk_len = usize::from_str_radix(hex_part, 16).map_err(|_| {
            std::io::Error::new(std::io::ErrorKind::InvalidData, "otlp invalid chunk size")
        })?;
        pos += rel_crlf + 2;
        if chunk_len == 0 {
            return Ok(out);
        }
        if pos + chunk_len + 2 > raw.len() || &raw[pos + chunk_len..pos + chunk_len + 2] != b"\r\n"
        {
            return Err(std::io::Error::new(
                std::io::ErrorKind::UnexpectedEof,
                "otlp truncated chunked body",
            ));
        }
        out.extend_from_slice(&raw[pos..pos + chunk_len]);
        pos += chunk_len + 2;
    }
}

fn parse_otlp_http_response(raw: &[u8]) -> std::io::Result<()> {
    if raw.is_empty() {
        return Err(std::io::Error::new(
            std::io::ErrorKind::UnexpectedEof,
            "otlp empty response",
        ));
    }
    let Some(hdr_end) = raw.windows(4).position(|w| w == b"\r\n\r\n") else {
        return Err(std::io::Error::new(
            std::io::ErrorKind::InvalidData,
            "otlp missing http header terminator",
        ));
    };
    let header_text = std::str::from_utf8(&raw[..hdr_end]).map_err(|_| {
        std::io::Error::new(std::io::ErrorKind::InvalidData, "otlp non-utf8 http header")
    })?;
    let header_line = header_text.lines().next().unwrap_or("");
    let status = header_line
        .split_whitespace()
        .nth(1)
        .and_then(|s| s.parse::<u16>().ok())
        .unwrap_or(0);
    if !(200..300).contains(&status) {
        return Err(std::io::Error::new(
            std::io::ErrorKind::Other,
            format!("otlp collector http status {status}"),
        ));
    }
    let is_chunked = header_text.lines().skip(1).any(|line| {
        if let Some((k, v)) = line.split_once(':') {
            k.trim().eq_ignore_ascii_case("transfer-encoding")
                && v.to_ascii_lowercase().contains("chunked")
        } else {
            false
        }
    });
    let raw_body = &raw[hdr_end + 4..];
    let decoded_buf;
    let body_bytes = if is_chunked {
        decoded_buf = decode_chunked_body(raw_body)?;
        &decoded_buf[..]
    } else {
        raw_body
    };
    let body_str = std::str::from_utf8(body_bytes).map_err(|_| {
        std::io::Error::new(std::io::ErrorKind::InvalidData, "otlp non-utf8 response body")
    })?;
    let trimmed = body_str.trim();
    if !trimmed.is_empty() {
        let val: serde_json::Value = serde_json::from_str(trimmed).map_err(|e| {
            std::io::Error::new(
                std::io::ErrorKind::InvalidData,
                format!("otlp invalid json response: {e}"),
            )
        })?;
        let rejected = val
            .get("partialSuccess")
            .and_then(|ps| ps.get("rejectedSpans"))
            .and_then(|v| {
                v.as_u64()
                    .or_else(|| v.as_str().and_then(|s| s.parse::<u64>().ok()))
            })
            .unwrap_or(0);
        if rejected > 0 {
            return Err(std::io::Error::new(
                std::io::ErrorKind::Other,
                format!("otlp partial_success rejected_spans={rejected}"),
            ));
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_otlp_http_response_including_chunked_and_errors() {
        assert!(parse_otlp_http_response(b"HTTP/1.1 200 OK\r\nContent-Length: 2\r\n\r\n{}").is_ok());
        assert!(parse_otlp_http_response(b"HTTP/1.1 200 OK\r\nTransfer-Encoding: chunked\r\n\r\n2\r\n{}\r\n0\r\n\r\n").is_ok());
        let chunked_partial = b"HTTP/1.1 200 OK\r\nTransfer-Encoding: chunked\r\n\r\n26\r\n{\"partialSuccess\":{\"rejectedSpans\":2}}\r\n0\r\n\r\n";
        let err = parse_otlp_http_response(chunked_partial).unwrap_err();
        assert!(err.to_string().contains("rejected_spans=2"), "unexpected err: {err}");
        assert!(parse_otlp_http_response(b"HTTP/1.1 200 OK\r\n\r\n{\"partialSuccess\":").is_err());
        assert!(parse_otlp_http_response(b"HTTP/1.1 503 Service Unavailable\r\n\r\n{}").is_err());
    }

    #[test]
    fn validates_w3c_traceparent_and_rejects_zeros() {
        let valid = "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01";
        assert_eq!(
            parse_traceparent(valid),
            Some((
                "4bf92f3577b34da6a3ce929d0e0e4736".to_string(),
                "00f067aa0ba902b7".to_string()
            ))
        );
        assert_eq!(
            parse_traceparent("00-00000000000000000000000000000000-00f067aa0ba902b7-01"),
            None
        );
        assert_eq!(parse_traceparent("garbage"), None);
    }

    #[test]
    fn encodes_valid_otlp_span_json() {
        let sp = SpanRecord {
            trace_id: "4bf92f3577b34da6a3ce929d0e0e4736".to_string(),
            span_id: "1122334455667788".to_string(),
            parent_span_id: Some("00f067aa0ba902b7".to_string()),
            name: "POST /v1/evaluate".to_string(),
            method: "POST".to_string(),
            path: "/v1/evaluate".to_string(),
            status_code: 502,
            tenant_id: Some("tenant-a".to_string()),
            start_ns: 1000,
            end_ns: 2000,
        };
        let encoded = encode_otlp_json("praxis-llm-guard", "local", "0.1.4", &sp);
        assert!(encoded.contains(r#""service.name","value":{"stringValue":"praxis-llm-guard"}"#));
        assert!(encoded.contains(r#""parentSpanId":"00f067aa0ba902b7""#));
        assert!(encoded.contains(r#""status":{"code":2}"#));
    }

    #[test]
    fn normalizes_route_templates_and_extracts_verified_jwt_tenant() {
        assert_eq!(
            normalize_route_template("/api/guard-management/v1/security-findings/finding_123456"),
            "/api/guard-management/v1/security-findings/:id"
        );
        assert_eq!(
            normalize_route_template("/api/guard-management/v1/reviews/4bf92f35-77b3-4da6-a3ce-929d0e0e4736"),
            "/api/guard-management/v1/reviews/:id"
        );
        // base64url({"tenant_id":"tenant-default"}) = eyJ0ZW5hbnRfaWQiOiJ0ZW5hbnQtZGVmYXVsdCJ9
        assert_eq!(
            extract_verified_bearer_tenant_id("Bearer hdr.eyJ0ZW5hbnRfaWQiOiJ0ZW5hbnQtZGVmYXVsdCJ9.sig"),
            Some("tenant-default".to_string())
        );
        assert_eq!(extract_verified_bearer_tenant_id("Basic abc"), None);
    }

    #[tokio::test]
    async fn post_otlp_json_handles_fragmented_empty_errors_and_partial_success() {
        use tokio::io::AsyncWriteExt;
        use tokio::net::TcpListener;

        async fn serve_once(chunks: Vec<&'static [u8]>, delay_ms: u64) -> String {
            let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
            let addr = listener.local_addr().unwrap().to_string();
            tokio::spawn(async move {
                if let Ok((mut sock, _)) = listener.accept().await {
                    let mut req_buf = [0u8; 1024];
                    let _ = sock.read(&mut req_buf).await;
                    for (i, c) in chunks.iter().enumerate() {
                        if i > 0 && delay_ms > 0 {
                            tokio::time::sleep(Duration::from_millis(delay_ms)).await;
                        }
                        let _ = sock.write_all(c).await;
                    }
                    let _ = sock.shutdown().await;
                }
            });
            addr
        }

        let addr_ok = serve_once(vec![b"HTTP/1.1 200 OK\r\nContent-Length: 2\r\n\r\n", b"{}"], 20).await;
        assert!(post_otlp_json(&addr_ok, "", "{}").await.is_ok());

        let addr_empty = serve_once(vec![], 0).await;
        assert_eq!(post_otlp_json(&addr_empty, "", "{}").await.unwrap_err().kind(), std::io::ErrorKind::UnexpectedEof);

        let addr_429 = serve_once(vec![b"HTTP/1.1 429 Too Many Requests\r\n\r\n"], 0).await;
        assert!(post_otlp_json(&addr_429, "", "{}").await.unwrap_err().to_string().contains("429"));

        let body = br#"{"partialSuccess":{"rejectedSpans":3}}"#;
        let hdr = format!("HTTP/1.1 200 OK\r\nContent-Length: {}\r\n\r\n", body.len());
        let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
        let addr_ps = listener.local_addr().unwrap().to_string();
        tokio::spawn(async move {
            if let Ok((mut sock, _)) = listener.accept().await {
                let mut req_buf = [0u8; 1024];
                let _ = sock.read(&mut req_buf).await;
                let _ = sock.write_all(hdr.as_bytes()).await;
                let _ = sock.write_all(body).await;
                let _ = sock.shutdown().await;
            }
        });
        assert!(post_otlp_json(&addr_ps, "", "{}").await.unwrap_err().to_string().contains("rejected_spans=3"));
    }
}
