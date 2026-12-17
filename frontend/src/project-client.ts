import { guardAudience, type PraxisGuardHost } from "./contracts";

export type MessageSource = "desktop" | "web" | "mobile" | "agent" | "automation" | "integration" | "api";
export type MessageUse = "prompt" | "steer";
export type Verdict = "allow" | "block" | "require_approval" | "sanitize" | "quarantine";
export type RiskLevel = "low" | "medium" | "high" | "critical";
export type DispositionAction = "admit" | "admit_sanitized" | "reject" | "request_approval" | "quarantine";
export type ReviewOutcome = "approve" | "reject";
export type ReviewReason = "false_positive" | "business_exception" | "confirmed_threat" | "insufficient_context";
export type FindingStatus = "pending" | "reviewed" | "all";
export type DetectorMode = "enforce" | "shadow" | "disabled";

export interface Finding {
  findingId: string;
  decisionId: string;
  source: MessageSource;
  messageUse: MessageUse;
  verdict: Verdict;
  riskLevel: RiskLevel;
  reasonCodes: string[];
  allowedActions: DispositionAction[];
  policyRevision: string;
  detectorRelease: string;
  createdAt: number;
  reviewStatus: "pending" | "reviewed";
  reviewId?: string;
  reviewOutcome?: ReviewOutcome;
  reviewReason?: ReviewReason;
  reviewedAt?: number;
}

export interface FindingList { total: number; items: Finding[] }
export interface ReleaseList<T> { total: number; items: T[] }

export interface RiskDispositions { low: Verdict; medium: Verdict; high: Verdict; critical: Verdict }

export interface PolicyRelease {
  definition: {
    contractVersion: string;
    releaseId: string;
    policyId: string;
    organizationId?: string;
    roleKey?: string;
    source?: MessageSource;
    priority: number;
    dispositions: RiskDispositions;
    createdAt: number;
  };
  revision: number;
  active: boolean;
  rolloutPercentage: number;
  activatedAt?: number;
}

export interface DetectorCondition {
  field?: string;
  operator?: string;
  value?: unknown;
  logic?: string;
  conditions?: DetectorCondition[];
}

export interface DetectorRule {
  ruleId: string;
  name: string;
  category: string;
  mode: DetectorMode;
  priority: number;
  riskScore: number;
  samplePercentage: number;
  startsAt?: number;
  endsAt?: number;
  condition: DetectorCondition;
}

export interface DetectorRelease {
  definition: {
    contractVersion: string;
    releaseId: string;
    detectorId: string;
    organizationId?: string;
    roleKey?: string;
    source?: MessageSource;
    priority: number;
    aggregation: "max" | "sum";
    thresholds: { medium: number; high: number; critical: number };
    rules: DetectorRule[];
    createdAt: number;
  };
  revision: number;
  active: boolean;
  rolloutPercentage: number;
  activatedAt?: number;
}

export interface CreatePolicyInput {
  policyId: string;
  organizationId?: string;
  roleKey?: string;
  source?: MessageSource;
  priority: number;
  dispositions: RiskDispositions;
}

export interface CreateDetectorInput {
  detectorId: string;
  organizationId?: string;
  roleKey?: string;
  source?: MessageSource;
  priority: number;
  aggregation: "max" | "sum";
  thresholds: { medium: number; high: number; critical: number };
  rules: DetectorRule[];
}

export class ApiFailure extends Error {
  constructor(readonly status: number, readonly code: string) {
    super(code);
    this.name = "ApiFailure";
  }
}

const basePath = "/api/guard-management/v1";
const identifier = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/;
const sources = new Set<MessageSource>(["desktop", "web", "mobile", "agent", "automation", "integration", "api"]);
const verdicts = new Set<Verdict>(["allow", "block", "require_approval", "sanitize", "quarantine"]);
const risks = new Set<RiskLevel>(["low", "medium", "high", "critical"]);
const actions = new Set<DispositionAction>(["admit", "admit_sanitized", "reject", "request_approval", "quarantine"]);
const outcomes = new Set<ReviewOutcome>(["approve", "reject"]);
const reasons = new Set<ReviewReason>(["false_positive", "business_exception", "confirmed_threat", "insufficient_context"]);

export async function listFindings(host: PraxisGuardHost, status: FindingStatus, page = 1, limit = 20, signal?: AbortSignal): Promise<FindingList> {
  if (!positiveInteger(page) || !integerRange(limit, 1, 100)) invalidRequest();
  const query = new URLSearchParams({ status, page: String(page), limit: String(limit) });
  return parseFindingList(await json(await request(host, `${basePath}/security-findings?${query}`, { method: "GET", signal }), 1024 * 1024));
}

export async function reviewFinding(host: PraxisGuardHost, finding: Finding, outcome: ReviewOutcome, reason: ReviewReason, signal?: AbortSignal): Promise<void> {
  if (!validIdentifier(finding.findingId) || !outcomes.has(outcome) || !reasons.has(reason)) invalidRequest();
  const key = crypto.randomUUID();
  await json(await request(host, `${basePath}/security-findings/${encodeURIComponent(finding.findingId)}/review`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify({
      contract_version: "conversation-message-security-review-v1",
      idempotency_key: key,
      finding_id: finding.findingId,
      outcome,
      reason,
    }),
    signal,
  }), 64 * 1024);
}

export async function listPolicies(host: PraxisGuardHost, page = 1, limit = 20, signal?: AbortSignal): Promise<ReleaseList<PolicyRelease>> {
  if (!positiveInteger(page) || !integerRange(limit, 1, 100)) invalidRequest();
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  const value = await json(await request(host, `${basePath}/policy-releases?${query}`, { method: "GET", signal }), 2 * 1024 * 1024);
  if (!record(value) || !exactKeys(value, ["total", "items"]) || !nonNegativeInteger(value.total) || !Array.isArray(value.items) || value.items.length > 100 || value.total < value.items.length) invalidResponse();
  return { total: value.total, items: value.items.map(parsePolicyRelease) };
}

export async function createPolicy(host: PraxisGuardHost, input: CreatePolicyInput, signal?: AbortSignal): Promise<PolicyRelease> {
  validateCreatePolicy(input);
  const response = await request(host, `${basePath}/policy-releases`, {
    method: "POST",
    headers: mutationHeaders(),
    body: JSON.stringify({
      policy_id: input.policyId,
      ...(input.organizationId ? { organization_id: input.organizationId } : {}),
      ...(input.roleKey ? { role_key: input.roleKey } : {}),
      ...(input.source ? { source: input.source } : {}),
      priority: input.priority,
      dispositions: input.dispositions,
    }),
    signal,
  });
  return parseVersioned(response, parsePolicyRelease);
}

export async function setPolicyActive(host: PraxisGuardHost, release: PolicyRelease, active: boolean, rolloutPercentage: number, signal?: AbortSignal): Promise<PolicyRelease> {
  return setReleaseActive(host, "policy-releases", release.definition.releaseId, release.revision, active, rolloutPercentage, parsePolicyRelease, signal);
}

export async function listDetectors(host: PraxisGuardHost, page = 1, limit = 20, signal?: AbortSignal): Promise<ReleaseList<DetectorRelease>> {
  if (!positiveInteger(page) || !integerRange(limit, 1, 100)) invalidRequest();
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  const value = await json(await request(host, `${basePath}/detector-releases?${query}`, { method: "GET", signal }), 4 * 1024 * 1024);
  if (!record(value) || !exactKeys(value, ["total", "items"]) || !nonNegativeInteger(value.total) || !Array.isArray(value.items) || value.items.length > 100 || value.total < value.items.length) invalidResponse();
  return { total: value.total, items: value.items.map(parseDetectorRelease) };
}

export async function createDetector(host: PraxisGuardHost, input: CreateDetectorInput, signal?: AbortSignal): Promise<DetectorRelease> {
  validateCreateDetector(input);
  const response = await request(host, `${basePath}/detector-releases`, {
    method: "POST",
    headers: mutationHeaders(),
    body: JSON.stringify({
      detector_id: input.detectorId,
      ...(input.organizationId ? { organization_id: input.organizationId } : {}),
      ...(input.roleKey ? { role_key: input.roleKey } : {}),
      ...(input.source ? { source: input.source } : {}),
      priority: input.priority,
      aggregation: input.aggregation,
      thresholds: input.thresholds,
      rules: input.rules.map(ruleWire),
    }),
    signal,
  });
  return parseVersioned(response, parseDetectorRelease);
}

export async function setDetectorActive(host: PraxisGuardHost, release: DetectorRelease, active: boolean, rolloutPercentage: number, signal?: AbortSignal): Promise<DetectorRelease> {
  return setReleaseActive(host, "detector-releases", release.definition.releaseId, release.revision, active, rolloutPercentage, parseDetectorRelease, signal);
}

async function setReleaseActive<T>(host: PraxisGuardHost, resource: string, releaseId: string, revision: number, active: boolean, rollout: number, parser: (value: unknown) => T, signal?: AbortSignal): Promise<T> {
  if (!validIdentifier(releaseId) || !positiveInteger(revision) || active && !integerRange(rollout, 1, 100)) invalidRequest();
  const response = await request(host, `${basePath}/${resource}/${encodeURIComponent(releaseId)}/${active ? "activate" : "deactivate"}`, {
    method: "POST",
    headers: { ...mutationHeaders(), "If-Match": `"${revision}"` },
    body: active ? JSON.stringify({ rollout_percentage: rollout }) : undefined,
    signal,
  });
  return parseVersioned(response, parser);
}

async function parseVersioned<T>(response: Response, parser: (value: unknown) => T): Promise<T> {
  const revision = responseRevision(response);
  const result = parser(await json(response, 4 * 1024 * 1024));
  if (!record(result) || result.revision !== revision) invalidResponse();
  return result;
}

function request(host: PraxisGuardHost, path: string, init: RequestInit): Promise<Response> {
  return host.request({
    audience: guardAudience,
    path,
    init: { ...init, credentials: "omit", headers: { Accept: "application/json", ...(init.headers ?? {}) } },
  });
}

function mutationHeaders(): Record<string, string> {
  return { "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() };
}

async function json(response: Response, limit: number): Promise<unknown> {
  if (!response.ok) throw await failure(response);
  const contentType = response.headers.get("Content-Type")?.split(";", 1)[0]?.trim().toLowerCase();
  if (contentType !== "application/json") invalidResponse();
  const text = await readLimitedText(response, limit);
  try { return JSON.parse(text) as unknown; } catch { invalidResponse(); }
}

async function failure(response: Response): Promise<ApiFailure> {
  let code = "request_failed";
  try {
    const value = JSON.parse(await readLimitedText(response, 8 * 1024)) as unknown;
    if (record(value) && validText(value.code, 128)) code = value.code;
  } catch { /* Remote details intentionally collapse. */ }
  return new ApiFailure(response.status, code);
}

async function readLimitedText(response: Response, limit: number): Promise<string> {
  const declared = Number(response.headers.get("Content-Length"));
  if (Number.isFinite(declared) && declared > limit) throw new ApiFailure(502, "response_too_large");
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let result = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel(); throw new ApiFailure(502, "response_too_large"); }
    result += decoder.decode(value, { stream: true });
  }
  return result + decoder.decode();
}

function parseFindingList(value: unknown): FindingList {
  if (!record(value) || !exactKeys(value, ["total", "items"]) || !nonNegativeInteger(value.total) || !Array.isArray(value.items) || value.items.length > 100 || value.total < value.items.length) invalidResponse();
  return { total: value.total, items: value.items.map(parseFinding) };
}

export function parseFinding(value: unknown): Finding {
  if (!record(value)) invalidResponse();
  const optional = ["review_id", "review_outcome", "review_reason", "reviewed_at"].filter((key) => key in value);
  const required = ["finding_id", "decision_id", "source", "message_use", "verdict", "risk_level", "reason_codes", "allowed_actions", "policy_revision", "detector_release", "created_at", "review_status"];
  if (!exactKeys(value, [...required, ...optional]) || !validIdentifier(value.finding_id) || !validIdentifier(value.decision_id) || !isSource(value.source) || (value.message_use !== "prompt" && value.message_use !== "steer") || !isVerdict(value.verdict) || !isRisk(value.risk_level) || !stringArray(value.reason_codes, 64, 128) || !enumArray(value.allowed_actions, actions, 8) || !validIdentifier(value.policy_revision) || !validIdentifier(value.detector_release) || !positiveInteger(value.created_at) || (value.review_status !== "pending" && value.review_status !== "reviewed")) invalidResponse();
  const reviewed = value.review_status === "reviewed";
  if (reviewed ? optional.length !== 4 : optional.length !== 0) invalidResponse();
  if (reviewed && (!validIdentifier(value.review_id) || !isOutcome(value.review_outcome) || !isReason(value.review_reason) || !positiveInteger(value.reviewed_at))) invalidResponse();
  return {
    findingId: value.finding_id, decisionId: value.decision_id, source: value.source, messageUse: value.message_use,
    verdict: value.verdict, riskLevel: value.risk_level, reasonCodes: value.reason_codes, allowedActions: value.allowed_actions,
    policyRevision: value.policy_revision, detectorRelease: value.detector_release, createdAt: value.created_at,
    reviewStatus: value.review_status,
    ...(reviewed ? { reviewId: value.review_id as string, reviewOutcome: value.review_outcome as ReviewOutcome, reviewReason: value.review_reason as ReviewReason, reviewedAt: value.reviewed_at as number } : {}),
  };
}

export function parsePolicyRelease(value: unknown): PolicyRelease {
  if (!record(value) || !exactKeys(value, ["definition", "revision", "active", "rollout_percentage", ...(value.activated_at === undefined ? [] : ["activated_at"])]) || !record(value.definition)) invalidResponse();
  const definition = value.definition;
  const optional = ["organization_id", "role_key", "source"].filter((key) => key in definition);
  if (!exactKeys(definition, ["contract_version", "release_id", "policy_id", "priority", "dispositions", "created_at", ...optional]) || !validIdentifier(definition.contract_version) || !validIdentifier(definition.release_id) || !validIdentifier(definition.policy_id) || ("organization_id" in definition && !validIdentifier(definition.organization_id)) || ("role_key" in definition && !validIdentifier(definition.role_key)) || ("source" in definition && !isSource(definition.source)) || !safeInteger(definition.priority) || !isDispositions(definition.dispositions) || !positiveInteger(definition.created_at) || !positiveInteger(value.revision) || typeof value.active !== "boolean" || !integerRange(value.rollout_percentage, 0, 100) || ("activated_at" in value && !positiveInteger(value.activated_at)) || value.active !== (value.rollout_percentage > 0) || value.active !== ("activated_at" in value)) invalidResponse();
  return {
    definition: { contractVersion: definition.contract_version, releaseId: definition.release_id, policyId: definition.policy_id, ...(typeof definition.organization_id === "string" ? { organizationId: definition.organization_id } : {}), ...(typeof definition.role_key === "string" ? { roleKey: definition.role_key } : {}), ...(isSource(definition.source) ? { source: definition.source } : {}), priority: definition.priority, dispositions: parseDispositions(definition.dispositions), createdAt: definition.created_at },
    revision: value.revision, active: value.active, rolloutPercentage: value.rollout_percentage, ...(typeof value.activated_at === "number" ? { activatedAt: value.activated_at } : {}),
  };
}

export function parseDetectorRelease(value: unknown): DetectorRelease {
  if (!record(value) || !exactKeys(value, ["definition", "revision", "active", "rollout_percentage", ...(value.activated_at === undefined ? [] : ["activated_at"])]) || !record(value.definition)) invalidResponse();
  const definition = value.definition;
  const optional = ["organization_id", "role_key", "source"].filter((key) => key in definition);
  if (!exactKeys(definition, ["contract_version", "release_id", "detector_id", "priority", "aggregation", "thresholds", "rules", "created_at", ...optional]) || !validIdentifier(definition.contract_version) || !validIdentifier(definition.release_id) || !validIdentifier(definition.detector_id) || ("organization_id" in definition && !validIdentifier(definition.organization_id)) || ("role_key" in definition && !validIdentifier(definition.role_key)) || ("source" in definition && !isSource(definition.source)) || !safeInteger(definition.priority) || (definition.aggregation !== "max" && definition.aggregation !== "sum") || !isThresholds(definition.thresholds) || !Array.isArray(definition.rules) || definition.rules.length < 1 || definition.rules.length > 512 || !positiveInteger(definition.created_at) || !positiveInteger(value.revision) || typeof value.active !== "boolean" || !integerRange(value.rollout_percentage, 0, 100) || ("activated_at" in value && !positiveInteger(value.activated_at)) || value.active !== (value.rollout_percentage > 0) || value.active !== ("activated_at" in value)) invalidResponse();
  return {
    definition: { contractVersion: definition.contract_version, releaseId: definition.release_id, detectorId: definition.detector_id, ...(typeof definition.organization_id === "string" ? { organizationId: definition.organization_id } : {}), ...(typeof definition.role_key === "string" ? { roleKey: definition.role_key } : {}), ...(isSource(definition.source) ? { source: definition.source } : {}), priority: definition.priority, aggregation: definition.aggregation, thresholds: parseThresholds(definition.thresholds), rules: definition.rules.map(parseRule), createdAt: definition.created_at },
    revision: value.revision, active: value.active, rolloutPercentage: value.rollout_percentage, ...(typeof value.activated_at === "number" ? { activatedAt: value.activated_at } : {}),
  };
}

export function parseRule(value: unknown): DetectorRule {
  if (!record(value)) invalidResponse();
  const optional = ["starts_at", "ends_at"].filter((key) => key in value);
  if (!exactKeys(value, ["rule_id", "name", "category", "mode", "priority", "risk_score", "sample_percentage", "condition", ...optional]) || !validIdentifier(value.rule_id) || !validText(value.name, 512) || !validText(value.category, 200) || (value.mode !== "enforce" && value.mode !== "shadow" && value.mode !== "disabled") || !safeInteger(value.priority) || !integerRange(value.risk_score, 1, 10000) || !integerRange(value.sample_percentage, 1, 100) || ("starts_at" in value && !positiveInteger(value.starts_at)) || ("ends_at" in value && !positiveInteger(value.ends_at)) || !validCondition(value.condition, 0)) invalidResponse();
  return { ruleId: value.rule_id, name: value.name, category: value.category, mode: value.mode, priority: value.priority, riskScore: value.risk_score, samplePercentage: value.sample_percentage, ...(typeof value.starts_at === "number" ? { startsAt: value.starts_at } : {}), ...(typeof value.ends_at === "number" ? { endsAt: value.ends_at } : {}), condition: value.condition };
}

function validateCreatePolicy(input: CreatePolicyInput): void {
  if (!validIdentifier(input.policyId) || input.organizationId !== undefined && !validIdentifier(input.organizationId) || input.roleKey !== undefined && !validIdentifier(input.roleKey) || input.source !== undefined && !sources.has(input.source) || !safeInteger(input.priority) || !isDispositions(input.dispositions)) invalidRequest();
}

function validateCreateDetector(input: CreateDetectorInput): void {
  if (!validIdentifier(input.detectorId) || input.organizationId !== undefined && !validIdentifier(input.organizationId) || input.roleKey !== undefined && !validIdentifier(input.roleKey) || input.source !== undefined && !sources.has(input.source) || !safeInteger(input.priority) || (input.aggregation !== "max" && input.aggregation !== "sum") || !isThresholds(input.thresholds) || input.rules.length < 1 || input.rules.length > 128 || input.rules.some((rule) => !validIdentifier(rule.ruleId) || !validText(rule.name, 512) || !validText(rule.category, 200) || !["enforce", "shadow", "disabled"].includes(rule.mode) || !safeInteger(rule.priority) || !integerRange(rule.riskScore, 0, 100) || !integerRange(rule.samplePercentage, 0, 100) || !validCondition(rule.condition, 0))) invalidRequest();
}

function ruleWire(rule: DetectorRule): Record<string, unknown> {
  return { rule_id: rule.ruleId, name: rule.name, category: rule.category, mode: rule.mode, priority: rule.priority, risk_score: rule.riskScore, sample_percentage: rule.samplePercentage, ...(rule.startsAt ? { starts_at: rule.startsAt } : {}), ...(rule.endsAt ? { ends_at: rule.endsAt } : {}), condition: rule.condition };
}

function validCondition(value: unknown, depth: number): value is DetectorCondition {
  if (!record(value) || depth > 8) return false;
  const allowed = ["field", "operator", "value", "logic", "conditions"];
  if (Object.keys(value).some((key) => !allowed.includes(key)) || Object.keys(value).length === 0) return false;
  if ("field" in value && !validText(value.field, 256) || "operator" in value && !validText(value.operator, 64) || "logic" in value && !validText(value.logic, 64)) return false;
  if ("conditions" in value && (!Array.isArray(value.conditions) || value.conditions.length > 32 || !value.conditions.every((condition) => validCondition(condition, depth + 1)))) return false;
  try { return JSON.stringify(value).length <= 64 * 1024; } catch { return false; }
}

function responseRevision(response: Response): number {
  const raw = response.headers.get("ETag");
  if (!raw || !/^"[1-9][0-9]{0,18}"$/.test(raw)) invalidResponse();
  const revision = Number(raw.slice(1, -1));
  if (!positiveInteger(revision) || String(revision) !== raw.slice(1, -1)) invalidResponse();
  return revision;
}

export function validIdentifier(value: unknown): value is string { return typeof value === "string" && identifier.test(value); }
function isSource(value: unknown): value is MessageSource { return typeof value === "string" && sources.has(value as MessageSource); }
function isVerdict(value: unknown): value is Verdict { return typeof value === "string" && verdicts.has(value as Verdict); }
function isRisk(value: unknown): value is RiskLevel { return typeof value === "string" && risks.has(value as RiskLevel); }
function isOutcome(value: unknown): value is ReviewOutcome { return typeof value === "string" && outcomes.has(value as ReviewOutcome); }
function isReason(value: unknown): value is ReviewReason { return typeof value === "string" && reasons.has(value as ReviewReason); }
function isDispositions(value: unknown): value is Record<keyof RiskDispositions, Verdict> { return record(value) && exactKeys(value, ["low", "medium", "high", "critical"]) && [value.low, value.medium, value.high, value.critical].every(isVerdict); }
function parseDispositions(value: unknown): RiskDispositions { if (!isDispositions(value)) invalidResponse(); return { low: value.low, medium: value.medium, high: value.high, critical: value.critical }; }
function isThresholds(value: unknown): value is { medium: number; high: number; critical: number } { return record(value) && exactKeys(value, ["medium", "high", "critical"]) && integerRange(value.medium, 1, 10000) && integerRange(value.high, 1, 10000) && integerRange(value.critical, 1, 10000) && value.medium < value.high && value.high < value.critical; }
function parseThresholds(value: unknown): { medium: number; high: number; critical: number } { if (!isThresholds(value)) invalidResponse(); return value; }
function stringArray(value: unknown, maximumItems: number, maximumLength: number): value is string[] { return Array.isArray(value) && value.length <= maximumItems && value.every((item) => validText(item, maximumLength)); }
function enumArray<T extends string>(value: unknown, allowed: Set<T>, maximum: number): value is T[] { return Array.isArray(value) && value.length <= maximum && value.every((item) => typeof item === "string" && allowed.has(item as T)); }
function validText(value: unknown, maximum: number): value is string { return typeof value === "string" && value.length > 0 && value.length <= maximum && !/[\u0000\r\n<>]/.test(value); }
function safeInteger(value: unknown): value is number { return typeof value === "number" && Number.isSafeInteger(value); }
function positiveInteger(value: unknown): value is number { return safeInteger(value) && value > 0; }
function nonNegativeInteger(value: unknown): value is number { return safeInteger(value) && value >= 0; }
function integerRange(value: unknown, minimum: number, maximum: number): value is number { return safeInteger(value) && value >= minimum && value <= maximum; }
function record(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null && !Array.isArray(value); }
function exactKeys(value: Record<string, unknown>, expected: string[]): boolean { const actual = Object.keys(value).sort(); const sorted = [...expected].sort(); return actual.length === sorted.length && actual.every((key, index) => key === sorted[index]); }
function invalidRequest(): never { throw new ApiFailure(400, "invalid_request"); }
function invalidResponse(): never { throw new ApiFailure(502, "invalid_response"); }

export async function simulationReleases(host: PraxisGuardHost, signal: AbortSignal) {
  async function all<T extends PolicyRelease | DetectorRelease>(fetchPage: (host: PraxisGuardHost, page: number, limit: number, signal: AbortSignal) => Promise<ReleaseList<T>>) {
    const items = new Map<string,T>();
    for (let page=1; ;page++) {
      signal.throwIfAborted();
      const batch = await fetchPage(host, page, 100, signal);
      const previous = items.size;
      for (const item of batch.items) items.set(item.definition.releaseId,item);
      if (items.size >= batch.total) return [...items.values()].sort((a,b) => Number(b.active)-Number(a.active));
      if (previous === items.size) invalidResponse();
    }
  }
  const [policies,detectors] = await Promise.all([all(listPolicies),all(listDetectors)]);
  return {policies,detectors};
}

export async function simulateMessage(host: PraxisGuardHost, policy: PolicyRelease["definition"], detector: DetectorRelease["definition"], content: string, signal?: AbortSignal) {
  if (!content.trim() || !host.hasCapability("guard_simulation.execute")) invalidRequest();
  for (const key of ["source","organizationId","roleKey"] as const) {
    if (policy[key] && detector[key] && policy[key] !== detector[key]) invalidRequest();
  }
  const scope = (release: typeof policy | typeof detector) => ({
    contract_version:release.contractVersion, release_id:release.releaseId, organization_id:release.organizationId,
    role_key:release.roleKey, source:release.source, priority:release.priority, created_at:release.createdAt,
  });
  const scenario = crypto.randomUUID();
  const contract = "conversation-message-simulation-v1";
  const response = await request(host, basePath + "/conversation-messages/simulate", {
    method:"POST", signal, headers:{"Content-Type":"application/json","Idempotency-Key":scenario},
    body:JSON.stringify({
      contract_version:contract, scenario_id:scenario,
      message:{contract_version:"conversation-message-admission-v1",idempotency_key:scenario,
        source:policy.source ?? detector.source ?? "api",workspace_id:"simulation",session_id:scenario,
        conversation_revision:"simulation",message_id:scenario,message_use:"prompt",run_id:scenario,content},
      policy:{...scope(policy),policy_id:policy.policyId,dispositions:policy.dispositions},
      detector:{...scope(detector),detector_id:detector.detectorId,aggregation:detector.aggregation,
        thresholds:detector.thresholds,rules:detector.rules.map(ruleWire)},
    }),
  });
  const data = await json(response,256*1024);
  if (!record(data) || data.contract_version!==contract || data.scenario_id!==scenario ||
      data.policy_revision!==policy.releaseId || !validText(data.detector_release,200) ||
      !isVerdict(data.verdict) || !isRisk(data.risk_level) || !nonNegativeInteger(data.risk_score) ||
      (data.reason_codes!==undefined && !stringArray(data.reason_codes,1024,512))) invalidResponse();
  return {verdict:data.verdict, risk:data.risk_level, score:data.risk_score, detector:data.detector_release,
    policy:data.policy_revision, reasons:(data.reason_codes ?? []) as string[]};
}
