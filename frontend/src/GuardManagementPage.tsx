import { flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import { AlertTriangle, CheckCircle2, Plus, RefreshCw, Search, ShieldCheck } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type React from "react";

import { Button, Code, ConfirmDialog, Dialog, DialogContent, Field, Input, Select, Textarea } from "./components/ui";
import { guardCapabilities, type GuardWorkArea, type PraxisGuardHost } from "./contracts";
import { translator, type MessageKey, type Translator } from "./i18n";
import {
  ApiFailure,
  createDetector,
  createPolicy,
  listDetectors,
  listFindings,
  listPolicies,
  reviewFinding,
  setDetectorActive,
  setPolicyActive,
  validIdentifier,
  type CreateDetectorInput,
  type CreatePolicyInput,
  type DetectorCondition,
  type DetectorRelease,
  type DetectorRule,
  type Finding,
  type FindingStatus,
  type MessageSource,
  type PolicyRelease,
  type ReviewOutcome,
  type ReviewReason,
  type Verdict,
} from "./project-client";

type DisplayItem = { kind: "reviews"; value: Finding } | { kind: "policies"; value: PolicyRelease } | { kind: "detectors"; value: DetectorRelease };
type ReleaseItem = Extract<DisplayItem, { kind: "policies" | "detectors" }>;

export function GuardManagementPage({ area, host }: { area: GuardWorkArea; host: PraxisGuardHost }) {
  const t = useMemo(() => translator(host.locale), [host.locale]);
  const allowed = host.hasCapability(guardCapabilities[area]);
  const [status, setStatus] = useState<FindingStatus>("pending");
  const [query, setQuery] = useState("");
  const [state, setState] = useState<{ loading: boolean; error?: ApiFailure; items: DisplayItem[]; total: number }>({ loading: allowed, items: [], total: 0 });
  const [selected, setSelected] = useState<DisplayItem>();
  const [createOpen, setCreateOpen] = useState(false);
  const [reviewItem, setReviewItem] = useState<Finding>();
  const [releaseAction, setReleaseAction] = useState<ReleaseItem>();
  const [notice, setNotice] = useState("");

  const load = useCallback(async (signal?: AbortSignal) => {
    if (!allowed) return;
    setState((current) => ({ ...current, loading: true, error: undefined }));
    try {
      if (area === "reviews") {
        const result = await listFindings(host, status, signal);
        setState({ loading: false, items: result.items.map((value) => ({ kind: "reviews" as const, value })), total: result.total });
      } else if (area === "policies") {
        const result = await listPolicies(host, signal);
        setState({ loading: false, items: result.map((value) => ({ kind: "policies" as const, value })), total: result.length });
      } else {
        const result = await listDetectors(host, signal);
        setState({ loading: false, items: result.map((value) => ({ kind: "detectors" as const, value })), total: result.length });
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setState((current) => ({ ...current, loading: false, error: asFailure(error) }));
    }
  }, [allowed, area, host, status]);

  useEffect(() => { const controller = new AbortController(); void load(controller.signal); return () => controller.abort(); }, [load]);
  useEffect(() => { setQuery(""); setSelected(undefined); setCreateOpen(false); }, [area]);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? state.items.filter((item) => searchText(item).includes(term)) : state.items;
  }, [query, state.items]);
  const table = useReactTable({ data: visible, columns: columns(area, t), getCoreRowModel: getCoreRowModel() });
  const title = area === "reviews" ? t.text("reviewsTitle") : area === "policies" ? t.text("policiesTitle") : t.text("detectorsTitle");
  const description = area === "reviews" ? t.text("reviewsDescription") : area === "policies" ? t.text("policiesDescription") : t.text("detectorsDescription");
  const canCreate = area === "policies" ? host.hasCapability("guard_policy_release.create") : area === "detectors" && host.hasCapability("guard_detector_release.create");

  function complete() { setNotice(t.text("succeeded")); setCreateOpen(false); setReviewItem(undefined); setReleaseAction(undefined); void load(); }

  if (!allowed) return <section className="pg-root"><EmptyState icon={<ShieldCheck />} title={title} message={t.text("noPermission")} /></section>;
  return <section className="pg-root">
    <header className="pg-page-header"><div><p className="pg-eyebrow">Guard / {title}</p><h1>{title}</h1><p>{description}</p></div><Button onClick={() => void load()} disabled={state.loading}><RefreshCw size={16} aria-hidden="true" />{t.text("refresh")}</Button></header>
    <div className="pg-boundary"><ShieldCheck size={18} aria-hidden="true" /><div><strong>{t.text("securityBoundary")}</strong><span>{t.text("contentBoundary")}</span></div></div>
    {notice ? <div className="pg-notice" role="status"><CheckCircle2 size={16} aria-hidden="true" />{notice}</div> : null}
    <div className="pg-workspace">
      <div className="pg-toolbar">
        <label className="pg-search"><Search size={16} aria-hidden="true" /><Input aria-label={t.text("search")} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.text("search")} /></label>
        {area === "reviews" ? <Select aria-label={t.text("status")} value={status} onChange={(event) => setStatus(event.target.value as FindingStatus)}><option value="pending">{t.text("pending")}</option><option value="reviewed">{t.text("reviewed")}</option><option value="all">{t.text("all")}</option></Select> : null}
        <span className="pg-result-count">{t.text("currentResult")}: {t.number(state.total)} {area === "reviews" ? t.text("findings") : t.text("releases")}</span>
        {canCreate ? <Button variant="primary" onClick={() => setCreateOpen(true)}><Plus size={16} aria-hidden="true" />{area === "policies" ? t.text("createPolicy") : t.text("createDetector")}</Button> : null}
      </div>
      {state.loading ? <div className="pg-state">{t.text("loading")}</div> : state.error ? <ErrorState error={state.error} t={t} retry={() => void load()} /> : visible.length === 0 ? <div className="pg-state">{area === "reviews" ? t.text("emptyReviews") : area === "policies" ? t.text("emptyPolicies") : t.text("emptyDetectors")}</div> : <div className="pg-table-wrap"><table className="pg-table"><thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead><tbody>{table.getRowModel().rows.map((row) => <tr key={row.id} tabIndex={0} onClick={() => setSelected(row.original)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelected(row.original); } }}>{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}</tbody></table></div>}
    </div>
    {selected ? <DetailDrawer item={selected} host={host} t={t} onOpenChange={(open) => { if (!open) setSelected(undefined); }} onReview={(finding) => { setSelected(undefined); setReviewItem(finding); }} onRelease={(item) => { setSelected(undefined); setReleaseAction(item); }} /> : null}
    {area === "policies" ? <PolicyDialog open={createOpen} host={host} t={t} onOpenChange={setCreateOpen} onComplete={complete} /> : null}
    {area === "detectors" ? <DetectorDialog open={createOpen} host={host} t={t} onOpenChange={setCreateOpen} onComplete={complete} /> : null}
    {reviewItem ? <ReviewDialog finding={reviewItem} host={host} t={t} onOpenChange={(open) => { if (!open) setReviewItem(undefined); }} onComplete={complete} /> : null}
    {releaseAction ? <ReleaseConfirmation item={releaseAction} host={host} t={t} onOpenChange={(open) => { if (!open) setReleaseAction(undefined); }} onComplete={complete} /> : null}
  </section>;
}

function columns(area: GuardWorkArea, t: Translator): ColumnDef<DisplayItem>[] {
  if (area === "reviews") return [
    { header: t.text("risk"), cell: ({ row }) => <RiskBadge value={(row.original as Extract<DisplayItem, { kind: "reviews" }>).value.riskLevel} t={t} /> },
    { header: t.text("verdict"), cell: ({ row }) => translatedVerdict((row.original as Extract<DisplayItem, { kind: "reviews" }>).value.verdict, t) },
    { header: t.text("source"), cell: ({ row }) => translatedSource((row.original as Extract<DisplayItem, { kind: "reviews" }>).value.source, t) },
    { header: t.text("reasonCodes"), cell: ({ row }) => <ReasonCodes values={(row.original as Extract<DisplayItem, { kind: "reviews" }>).value.reasonCodes} t={t} /> },
    { header: t.text("status"), cell: ({ row }) => <StatusBadge active={(row.original as Extract<DisplayItem, { kind: "reviews" }>).value.reviewStatus === "reviewed"} activeLabel={t.text("reviewed")} inactiveLabel={t.text("pending")} /> },
    { header: t.text("createdAt"), cell: ({ row }) => t.date((row.original as Extract<DisplayItem, { kind: "reviews" }>).value.createdAt) },
  ];
  if (area === "policies") return [
    { header: t.text("policyId"), cell: ({ row }) => <Code>{(row.original as Extract<DisplayItem, { kind: "policies" }>).value.definition.policyId}</Code> },
    { header: t.text("scope"), cell: ({ row }) => scope((row.original as Extract<DisplayItem, { kind: "policies" }>).value.definition, t) },
    { header: t.text("status"), cell: ({ row }) => <StatusBadge active={(row.original as Extract<DisplayItem, { kind: "policies" }>).value.active} activeLabel={t.text("active")} inactiveLabel={t.text("inactive")} /> },
    { header: t.text("rollout"), cell: ({ row }) => `${(row.original as Extract<DisplayItem, { kind: "policies" }>).value.rolloutPercentage}%` },
    { header: t.text("revision"), cell: ({ row }) => t.number((row.original as Extract<DisplayItem, { kind: "policies" }>).value.revision) },
    { header: t.text("createdAt"), cell: ({ row }) => t.date((row.original as Extract<DisplayItem, { kind: "policies" }>).value.definition.createdAt) },
  ];
  return [
    { header: t.text("detectorId"), cell: ({ row }) => <Code>{(row.original as Extract<DisplayItem, { kind: "detectors" }>).value.definition.detectorId}</Code> },
    { header: t.text("rules"), cell: ({ row }) => t.number((row.original as Extract<DisplayItem, { kind: "detectors" }>).value.definition.rules.length) },
    { header: t.text("status"), cell: ({ row }) => <StatusBadge active={(row.original as Extract<DisplayItem, { kind: "detectors" }>).value.active} activeLabel={t.text("active")} inactiveLabel={t.text("inactive")} /> },
    { header: t.text("rollout"), cell: ({ row }) => `${(row.original as Extract<DisplayItem, { kind: "detectors" }>).value.rolloutPercentage}%` },
    { header: t.text("revision"), cell: ({ row }) => t.number((row.original as Extract<DisplayItem, { kind: "detectors" }>).value.revision) },
    { header: t.text("createdAt"), cell: ({ row }) => t.date((row.original as Extract<DisplayItem, { kind: "detectors" }>).value.definition.createdAt) },
  ];
}

function DetailDrawer({ item, host, t, onOpenChange, onReview, onRelease }: { item: DisplayItem; host: PraxisGuardHost; t: Translator; onOpenChange(open: boolean): void; onReview(value: Finding): void; onRelease(item: ReleaseItem): void }) {
  const facts = itemDetails(item, t);
  const canReview = item.kind === "reviews" && item.value.reviewStatus === "pending" && host.hasCapability("guard_security_finding.review");
  const canRelease = item.kind === "policies" ? host.hasCapability(item.value.active ? "guard_policy_release.deactivate" : "guard_policy_release.activate") : item.kind === "detectors" && host.hasCapability(item.value.active ? "guard_detector_release.deactivate" : "guard_detector_release.activate");
  return <Dialog open onOpenChange={onOpenChange}><DialogContent kind="drawer" title={itemTitle(item)} description={t.text("noOriginalContent")} closeLabel={t.text("close")}>
    <dl className="pg-detail-grid">{facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    {item.kind === "detectors" ? <div className="pg-rule-list">{item.value.definition.rules.map((rule) => <section key={rule.ruleId}><div><strong>{rule.name}</strong><StatusBadge active={rule.mode === "enforce"} activeLabel={translatedMode(rule.mode, t)} inactiveLabel={translatedMode(rule.mode, t)} /></div><Code>{rule.ruleId}</Code><pre>{JSON.stringify(rule.condition, null, 2)}</pre></section>)}</div> : null}
    <div className="pg-drawer-actions">{canReview && item.kind === "reviews" ? <Button variant="primary" onClick={() => onReview(item.value)}>{t.text("review")}</Button> : null}{canRelease && item.kind !== "reviews" ? <Button variant={item.value.active ? "danger" : "primary"} onClick={() => onRelease(item)}>{item.value.active ? t.text("deactivate") : t.text("activate")}</Button> : null}</div>
  </DialogContent></Dialog>;
}

function ReviewDialog({ finding, host, t, onOpenChange, onComplete }: { finding: Finding; host: PraxisGuardHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  const [outcome, setOutcome] = useState<ReviewOutcome>("reject");
  const [reason, setReason] = useState<ReviewReason>("confirmed_threat");
  const mutation = useMutation();
  async function submit(event: React.FormEvent) { event.preventDefault(); await mutation.run(() => reviewFinding(host, finding, outcome, reason), onComplete); }
  return <Dialog open onOpenChange={(open) => { if (!mutation.loading) onOpenChange(open); }}><DialogContent title={t.text("reviewTitle")} description={t.text("reviewDescription")} closeLabel={t.text("close")}><form className="pg-form" onSubmit={submit}>
    <div className="pg-review-evidence"><RiskBadge value={finding.riskLevel} t={t} /><span>{translatedVerdict(finding.verdict, t)}</span><ReasonCodes values={finding.reasonCodes} t={t} /></div>
    <div className="pg-form-grid"><Field label={t.text("reviewOutcome")}><Select value={outcome} onChange={(event) => setOutcome(event.target.value as ReviewOutcome)}><option value="reject">{t.text("reject")}</option><option value="approve">{t.text("approve")}</option></Select></Field><Field label={t.text("reviewReason")}><Select value={reason} onChange={(event) => setReason(event.target.value as ReviewReason)}><option value="confirmed_threat">{t.text("confirmedThreat")}</option><option value="false_positive">{t.text("falsePositive")}</option><option value="business_exception">{t.text("businessException")}</option><option value="insufficient_context">{t.text("insufficientContext")}</option></Select></Field></div>
    <p className="pg-warning"><AlertTriangle size={16} aria-hidden="true" />{t.text("finalReviewHint")}</p><MutationMessage mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} submit={t.text("confirmReview")} />
  </form></DialogContent></Dialog>;
}

function PolicyDialog({ open, host, t, onOpenChange, onComplete }: DialogProps) {
  const empty: CreatePolicyInput = { policyId: "", priority: 0, dispositions: { low: "allow", medium: "require_approval", high: "block", critical: "block" } };
  const [fields, setFields] = useState(empty);
  const mutation = useMutation();
  useEffect(() => { if (!open) { setFields(empty); mutation.reset(); } }, [open]);
  async function submit(event: React.FormEvent) { event.preventDefault(); if (!validIdentifier(fields.policyId) || fields.organizationId && !validIdentifier(fields.organizationId) || fields.roleKey && !validIdentifier(fields.roleKey)) return mutation.markInvalid(); await mutation.run(() => createPolicy(host, fields), onComplete); }
  const update = <K extends keyof CreatePolicyInput>(key: K, value: CreatePolicyInput[K]) => setFields((current) => ({ ...current, [key]: value }));
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("policyDialogTitle")} description={t.text("policyDialogDescription")} closeLabel={t.text("close")}><form className="pg-form" onSubmit={submit}><div className="pg-form-grid">
    <Field label={t.text("policyId")}><Input value={fields.policyId} onChange={(event) => update("policyId", event.target.value)} required autoFocus /></Field><Field label={t.text("priority")}><Input type="number" value={fields.priority} onChange={(event) => update("priority", Number(event.target.value))} required /></Field><Field label={t.text("organizationId")}><Input value={fields.organizationId ?? ""} onChange={(event) => update("organizationId", event.target.value || undefined)} /></Field><Field label={t.text("roleKey")}><Input value={fields.roleKey ?? ""} onChange={(event) => update("roleKey", event.target.value || undefined)} /></Field><SourceField value={fields.source} t={t} onChange={(value) => update("source", value)} />
    {(["low", "medium", "high", "critical"] as const).map((risk) => <Field key={risk} label={t.text(dispositionLabelKeys[risk])}><VerdictSelect value={fields.dispositions[risk]} t={t} onChange={(value) => update("dispositions", { ...fields.dispositions, [risk]: value })} /></Field>)}
  </div><MutationMessage mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} submit={t.text("publish")} /></form></DialogContent></Dialog>;
}

function DetectorDialog({ open, host, t, onOpenChange, onComplete }: DialogProps) {
  const [fields, setFields] = useState<CreateDetectorInput>(() => emptyDetector());
  const mutation = useMutation();
  useEffect(() => { if (!open) { setFields(emptyDetector()); mutation.reset(); } }, [open]);
  const update = <K extends keyof CreateDetectorInput>(key: K, value: CreateDetectorInput[K]) => setFields((current) => ({ ...current, [key]: value }));
  function updateRule(index: number, next: DetectorRule) { setFields((current) => ({ ...current, rules: current.rules.map((rule, ruleIndex) => ruleIndex === index ? next : rule) })); }
  async function submit(event: React.FormEvent) { event.preventDefault(); if (!validIdentifier(fields.detectorId) || fields.rules.some((rule) => !validIdentifier(rule.ruleId))) return mutation.markInvalid(); await mutation.run(() => createDetector(host, fields), onComplete); }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("detectorDialogTitle")} description={t.text("detectorDialogDescription")} closeLabel={t.text("close")}><form className="pg-form" onSubmit={submit}><div className="pg-form-grid">
    <Field label={t.text("detectorId")}><Input value={fields.detectorId} onChange={(event) => update("detectorId", event.target.value)} required autoFocus /></Field><Field label={t.text("priority")}><Input type="number" value={fields.priority} onChange={(event) => update("priority", Number(event.target.value))} required /></Field><Field label={t.text("organizationId")}><Input value={fields.organizationId ?? ""} onChange={(event) => update("organizationId", event.target.value || undefined)} /></Field><Field label={t.text("roleKey")}><Input value={fields.roleKey ?? ""} onChange={(event) => update("roleKey", event.target.value || undefined)} /></Field><SourceField value={fields.source} t={t} onChange={(value) => update("source", value)} /><Field label={t.text("aggregation")}><Select value={fields.aggregation} onChange={(event) => update("aggregation", event.target.value as "max" | "sum")}><option value="max">{t.text("maximum")}</option><option value="sum">{t.text("sum")}</option></Select></Field>
    {(["medium", "high", "critical"] as const).map((risk) => <Field key={risk} label={t.text(thresholdLabelKeys[risk])}><Input type="number" min={0} max={100} value={fields.thresholds[risk]} onChange={(event) => update("thresholds", { ...fields.thresholds, [risk]: Number(event.target.value) })} required /></Field>)}
  </div><div className="pg-rule-editor"><header><h3>{t.text("rules")}</h3><Button type="button" onClick={() => update("rules", [...fields.rules, emptyRule(fields.rules.length + 1)])}><Plus size={15} />{t.text("addRule")}</Button></header>{fields.rules.map((rule, index) => <RuleEditor key={index} rule={rule} t={t} canRemove={fields.rules.length > 1} onChange={(next) => updateRule(index, next)} onRemove={() => update("rules", fields.rules.filter((_, ruleIndex) => ruleIndex !== index))} />)}</div>
  <MutationMessage mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} submit={t.text("publish")} /></form></DialogContent></Dialog>;
}

function RuleEditor({ rule, t, canRemove, onChange, onRemove }: { rule: DetectorRule; t: Translator; canRemove: boolean; onChange(rule: DetectorRule): void; onRemove(): void }) {
  const [condition, setCondition] = useState(() => JSON.stringify(rule.condition, null, 2));
  function updateCondition(value: string) { setCondition(value); try { onChange({ ...rule, condition: JSON.parse(value) as DetectorCondition }); } catch { onChange({ ...rule, condition: {} }); } }
  return <section className="pg-rule-card"><div className="pg-form-grid"><Field label={t.text("ruleId")}><Input value={rule.ruleId} onChange={(event) => onChange({ ...rule, ruleId: event.target.value })} required /></Field><Field label={t.text("ruleName")}><Input value={rule.name} onChange={(event) => onChange({ ...rule, name: event.target.value })} required /></Field><Field label={t.text("category")}><Input value={rule.category} onChange={(event) => onChange({ ...rule, category: event.target.value })} required /></Field><Field label={t.text("mode")}><Select value={rule.mode} onChange={(event) => onChange({ ...rule, mode: event.target.value as DetectorRule["mode"] })}><option value="enforce">{t.text("enforce")}</option><option value="shadow">{t.text("shadow")}</option><option value="disabled">{t.text("disabled")}</option></Select></Field><Field label={t.text("priority")}><Input type="number" value={rule.priority} onChange={(event) => onChange({ ...rule, priority: Number(event.target.value) })} /></Field><Field label={t.text("riskScore")}><Input type="number" min={0} max={100} value={rule.riskScore} onChange={(event) => onChange({ ...rule, riskScore: Number(event.target.value) })} /></Field><Field label={t.text("samplePercentage")}><Input type="number" min={0} max={100} value={rule.samplePercentage} onChange={(event) => onChange({ ...rule, samplePercentage: Number(event.target.value) })} /></Field></div><Field label={t.text("condition")}><Textarea rows={6} value={condition} onChange={(event) => updateCondition(event.target.value)} spellCheck={false} /></Field>{canRemove ? <Button type="button" variant="danger" onClick={onRemove}>{t.text("removeRule")}</Button> : null}</section>;
}

function ReleaseConfirmation({ item, host, t, onOpenChange, onComplete }: { item: ReleaseItem; host: PraxisGuardHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  const active = item.value.active;
  const [rollout, setRollout] = useState(active ? item.value.rolloutPercentage : 100);
  const mutation = useMutation();
  async function confirm() { if (!active && (!Number.isInteger(rollout) || rollout < 1 || rollout > 100)) return mutation.markInvalid(); await mutation.run(() => item.kind === "policies" ? setPolicyActive(host, item.value, !active, rollout) : setDetectorActive(host, item.value, !active, rollout), onComplete); }
  return <ConfirmDialog open title={active ? t.text("deactivateTitle") : t.text("activateTitle")} description={active ? t.text("deactivateDescription") : t.text("activateDescription")} cancel={t.text("cancel")} confirm={active ? t.text("confirmDeactivate") : t.text("confirmActivate")} danger={active} busy={mutation.loading} onOpenChange={onOpenChange} onConfirm={() => void confirm()}>
    <div className="pg-confirm-facts"><Code>{item.value.definition.releaseId}</Code><span>{t.text("revision")}: {item.value.revision}</span></div>{!active ? <Field label={t.text("rolloutPercentage")}><Input type="number" min={1} max={100} value={rollout} onChange={(event) => setRollout(Number(event.target.value))} /></Field> : null}<MutationMessage mutation={mutation} t={t} />
  </ConfirmDialog>;
}

interface DialogProps { open: boolean; host: PraxisGuardHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }
interface MutationState { loading: boolean; error?: ApiFailure; invalid: boolean; run(operation: () => Promise<unknown>, complete: () => void): Promise<void>; reset(): void; markInvalid(): void }

function useMutation(): MutationState {
  const [state, setState] = useState<{ loading: boolean; error?: ApiFailure; invalid: boolean }>({ loading: false, invalid: false });
  return {
    ...state,
    async run(operation, complete) { setState({ loading: true, invalid: false }); try { await operation(); setState({ loading: false, invalid: false }); complete(); } catch (error) { setState({ loading: false, invalid: false, error: asFailure(error) }); } },
    reset() { setState({ loading: false, invalid: false }); },
    markInvalid() { setState({ loading: false, invalid: true }); },
  };
}

function MutationMessage({ mutation, t }: { mutation: MutationState; t: Translator }) { const message = mutation.invalid ? t.text("invalidInput") : mutation.error ? failureText(mutation.error, t) : ""; return message ? <p className="pg-error" role="alert">{message}</p> : null; }
function FormActions({ mutation, t, onCancel, submit }: { mutation: MutationState; t: Translator; onCancel(): void; submit: string }) { return <div className="pg-dialog-actions"><Button type="button" onClick={onCancel} disabled={mutation.loading}>{t.text("cancel")}</Button><Button type="submit" variant="primary" disabled={mutation.loading}>{submit}</Button></div>; }
function SourceField({ value, t, onChange }: { value?: MessageSource; t: Translator; onChange(value?: MessageSource): void }) { return <Field label={t.text("messageSource")}><Select value={value ?? ""} onChange={(event) => onChange((event.target.value || undefined) as MessageSource | undefined)}><option value="">{t.text("anySource")}</option>{messageSources.map((source) => <option key={source} value={source}>{translatedSource(source, t)}</option>)}</Select></Field>; }
function VerdictSelect({ value, t, onChange }: { value: Verdict; t: Translator; onChange(value: Verdict): void }) { return <Select value={value} onChange={(event) => onChange(event.target.value as Verdict)}><option value="allow">{t.text("allow")}</option><option value="sanitize">{t.text("sanitize")}</option><option value="require_approval">{t.text("requireApproval")}</option><option value="block">{t.text("block")}</option><option value="quarantine">{t.text("quarantine")}</option></Select>; }
function EmptyState({ icon, title, message }: { icon: React.ReactNode; title: string; message: string }) { return <div className="pg-state pg-empty">{icon}<h2>{title}</h2><p>{message}</p></div>; }
function ErrorState({ error, t, retry }: { error: ApiFailure; t: Translator; retry(): void }) { return <div className="pg-state pg-empty"><AlertTriangle /><h2>{failureText(error, t)}</h2><Button onClick={retry}>{t.text("retry")}</Button></div>; }
function RiskBadge({ value, t }: { value: Finding["riskLevel"]; t: Translator }) { return <span className={`pg-risk pg-risk-${value}`}><span aria-hidden="true" />{t.text(riskLabelKeys[value])}</span>; }
function StatusBadge({ active, activeLabel, inactiveLabel }: { active: boolean; activeLabel: string; inactiveLabel: string }) { return <span className={`pg-status ${active ? "pg-status-active" : ""}`}><span aria-hidden="true" />{active ? activeLabel : inactiveLabel}</span>; }
function ReasonCodes({ values, t }: { values: string[]; t: Translator }) { return values.length ? <span className="pg-chips">{values.slice(0, 3).map((value) => <Code key={value}>{value}</Code>)}</span> : <span>{t.text("none")}</span>; }

function itemTitle(item: DisplayItem): string { return item.kind === "reviews" ? item.value.findingId : item.value.definition.releaseId; }
function itemDetails(item: DisplayItem, t: Translator): Array<[string, React.ReactNode]> {
  if (item.kind === "reviews") return [[t.text("risk"), <RiskBadge value={item.value.riskLevel} t={t} />], [t.text("verdict"), translatedVerdict(item.value.verdict, t)], [t.text("source"), translatedSource(item.value.source, t)], [t.text("reasonCodes"), <ReasonCodes values={item.value.reasonCodes} t={t} />], [t.text("policyRelease"), <Code>{item.value.policyRevision}</Code>], [t.text("detectorRelease"), <Code>{item.value.detectorRelease}</Code>], [t.text("createdAt"), t.date(item.value.createdAt)], ...(item.value.reviewedAt ? [[t.text("reviewOutcome"), translatedReviewOutcome(item.value.reviewOutcome, t)] as [string, React.ReactNode], [t.text("reviewReason"), translatedReviewReason(item.value.reviewReason, t)] as [string, React.ReactNode], [t.text("reviewedAt"), t.date(item.value.reviewedAt)] as [string, React.ReactNode]] : [])];
  if (item.kind === "policies") {
    const definition = item.value.definition;
    return [...releaseDetails(item.value, t), [t.text("lowDisposition"), translatedVerdict(definition.dispositions.low, t)], [t.text("mediumDisposition"), translatedVerdict(definition.dispositions.medium, t)], [t.text("highDisposition"), translatedVerdict(definition.dispositions.high, t)], [t.text("criticalDisposition"), translatedVerdict(definition.dispositions.critical, t)]];
  }
  const definition = item.value.definition;
  return [...releaseDetails(item.value, t), [t.text("aggregation"), definition.aggregation === "max" ? t.text("maximum") : t.text("sum")], [t.text("mediumThreshold"), t.number(definition.thresholds.medium)], [t.text("highThreshold"), t.number(definition.thresholds.high)], [t.text("criticalThreshold"), t.number(definition.thresholds.critical)], [t.text("rules"), t.number(definition.rules.length)]];
}
function releaseDetails(value: PolicyRelease | DetectorRelease, t: Translator): Array<[string, React.ReactNode]> { const definition = value.definition; return [[t.text("releaseId"), <Code>{definition.releaseId}</Code>], [t.text("revision"), t.number(value.revision)], [t.text("status"), value.active ? t.text("active") : t.text("inactive")], [t.text("rollout"), `${value.rolloutPercentage}%`], [t.text("scope"), scope(definition, t)], [t.text("priority"), t.number(definition.priority)], [t.text("createdAt"), t.date(definition.createdAt)]]; }
function scope(value: { organizationId?: string; roleKey?: string; source?: MessageSource }, t: Translator): string { return [value.organizationId, value.roleKey, value.source ? translatedSource(value.source, t) : undefined].filter(Boolean).join(" · ") || t.text("all"); }
function searchText(item: DisplayItem): string { if (item.kind === "reviews") return [item.value.findingId, item.value.decisionId, item.value.riskLevel, item.value.verdict, item.value.source, ...item.value.reasonCodes, item.value.policyRevision, item.value.detectorRelease].join(" ").toLowerCase(); if (item.kind === "policies") { const definition = item.value.definition; return [definition.releaseId, definition.policyId, definition.organizationId, definition.roleKey, definition.source].filter(Boolean).join(" ").toLowerCase(); } const definition = item.value.definition; return [definition.releaseId, definition.detectorId, definition.organizationId, definition.roleKey, definition.source].filter(Boolean).join(" ").toLowerCase(); }
function translatedVerdict(value: Verdict, t: Translator): string { return t.text(verdictLabelKeys[value]); }
function translatedSource(value: MessageSource, t: Translator): string { return t.text(sourceLabelKeys[value]); }
function translatedMode(value: DetectorRule["mode"], t: Translator): string { return t.text(modeLabelKeys[value]); }
function translatedReviewOutcome(value: ReviewOutcome | undefined, t: Translator): string { return value ? t.text(reviewOutcomeLabelKeys[value]) : t.text("none"); }
function translatedReviewReason(value: ReviewReason | undefined, t: Translator): string { return value ? t.text(reviewReasonLabelKeys[value]) : t.text("none"); }
function emptyRule(index: number): DetectorRule { return { ruleId: `rule-${index}`, name: "", category: "prompt_injection", mode: "shadow", priority: index, riskScore: 50, samplePercentage: 100, condition: { field: "content", operator: "contains", value: "" } }; }
function emptyDetector(): CreateDetectorInput { return { detectorId: "", priority: 0, aggregation: "max", thresholds: { medium: 30, high: 60, critical: 85 }, rules: [emptyRule(1)] }; }
const dispositionLabelKeys = { low: "lowDisposition", medium: "mediumDisposition", high: "highDisposition", critical: "criticalDisposition" } as const;
const thresholdLabelKeys = { medium: "mediumThreshold", high: "highThreshold", critical: "criticalThreshold" } as const;
const riskLabelKeys: Record<Finding["riskLevel"], MessageKey> = { low: "riskLow", medium: "riskMedium", high: "riskHigh", critical: "riskCritical" };
const verdictLabelKeys: Record<Verdict, MessageKey> = { allow: "allow", block: "block", require_approval: "requireApproval", sanitize: "sanitize", quarantine: "quarantine" };
const sourceLabelKeys: Record<MessageSource, MessageKey> = { desktop: "sourceDesktop", web: "sourceWeb", mobile: "sourceMobile", agent: "sourceAgent", automation: "sourceAutomation", integration: "sourceIntegration", api: "sourceApi" };
const modeLabelKeys: Record<DetectorRule["mode"], MessageKey> = { enforce: "enforce", shadow: "shadow", disabled: "disabled" };
const reviewOutcomeLabelKeys: Record<ReviewOutcome, MessageKey> = { approve: "approve", reject: "reject" };
const reviewReasonLabelKeys: Record<ReviewReason, MessageKey> = { false_positive: "falsePositive", business_exception: "businessException", confirmed_threat: "confirmedThreat", insufficient_context: "insufficientContext" };
const messageSources: MessageSource[] = ["desktop", "web", "mobile", "agent", "automation", "integration", "api"];
function asFailure(error: unknown): ApiFailure { return error instanceof ApiFailure ? error : new ApiFailure(503, "request_failed"); }
function failureText(error: ApiFailure, t: Translator): string { if (error.status === 403) return t.text("forbidden"); if (error.status === 409 || error.status === 412) return t.text("conflict"); if (error.status === 429) return t.text("rateLimited"); if (error.code === "invalid_response") return t.text("responseInvalid"); return t.text("mutationFailed"); }
