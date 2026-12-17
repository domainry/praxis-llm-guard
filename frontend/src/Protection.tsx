import { Checkbox, Select, Input } from "./components/ui";
import { useEffect, useState } from "react";
import baseline from "../../crates/praxis-llm-guard/src/baseline.json";
import templates from "../../crates/praxis-llm-guard/src/protection.json";
import { Button, Dialog, DialogContent } from "./components/ui";
import type { PraxisGuardHost } from "./contracts";
import {
  createDetector,
  createPolicy,
  parseRule,
  setDetectorActive,
  setPolicyActive,
  simulateMessage,
  simulationReleases,
  type DetectorRelease,
  type PolicyRelease,
} from "./project-client";

const required = [
  "guard_simulation.execute",
  ...["guard_policy_release", "guard_detector_release"].flatMap((kind) =>
    ["read", "create", "activate", "deactivate"].map((action) => kind + "." + action),
  ),
];
export function canProtect(host: PraxisGuardHost) {
  return required.every((key) => host.hasCapability(key));
}
const prefix = "enterprise-protection-";
const choices = [
  {score: 50, title:"需要审批", verdict:"require_approval"},
  {score: 90, title:"阻断", verdict:"block"},
  {score: 100, title:"隔离", verdict:"quarantine"},
] as const;
// Keep literal matches aligned with detector.rs normalize().
function normalizeWord(value:string) {
  return Array.from(value, c => c.toLowerCase()).join("").replace(/[\u200b-\u200d\ufeff]/g,"").replace(/\s+/gu," ").trim();
}
function keywordTemplate(word: string) {
  return {rule:{rule_id:"enterprise-keyword", name:"企业敏感词", category:"custom", mode:"enforce",
    priority:30, risk_score:90, sample_percentage:100, condition:{field:"message.raw",operator:"contains",value:normalizeWord(word)}},
    positive:word, negative:"普通工作消息".includes(word) ? "Hello" : "普通工作消息"};
}
const dispositions = { low: "allow", medium: "require_approval", high: "block", critical: "quarantine" } as const;
type Pair = { policy?: PolicyRelease; detector?: DetectorRelease; conflict: boolean };
async function inspect(host: PraxisGuardHost, signal = new AbortController().signal): Promise<Pair> {
  const all = await simulationReleases(host, signal);
  const policies = all.policies.filter((p) => p.active);
  const detectors = all.detectors.filter((d) => d.active);
  const policy = policies.find((p) => p.definition.policyId.startsWith(prefix));
  const detector = detectors.find((d) => d.definition.detectorId.startsWith(prefix));
  return {
    policy,
    detector,
    conflict: policies.some((p) => p !== policy) || detectors.some((d) => d !== detector),
  };
}
async function stop(host: PraxisGuardHost, pair: Pair) {
  const { detector, policy } = pair;
  if (detector?.active) await setDetectorActive(host, detector, false, 0);
  if (policy?.active) await setPolicyActive(host, policy, false, 0);
}

async function verify(host: PraxisGuardHost, pair: Pair, selected: typeof templates) {
  const { policy, detector } = pair;
  if (
    !policy ||
    !detector ||
    pair.conflict ||
    policy.rolloutPercentage !== 100 ||
    detector.rolloutPercentage !== 100 ||
    policy.definition.policyId !== detector.definition.detectorId ||
    !selected.length
  )
    throw Error();
  await checkExamples(host, policy.definition, detector.definition, selected);
}

async function checkExamples(host: PraxisGuardHost, policy: PolicyRelease["definition"], detector: DetectorRelease["definition"], selected: typeof templates) {
  for (const t of selected) {
    const hit = await simulateMessage(host, policy, detector, t.positive);
    const pass = await simulateMessage(host, policy, detector, t.negative);
    if (hit.verdict !== choices.find(item => item.score === t.rule.risk_score)?.verdict || !hit.reasons.includes(t.rule.rule_id) || pass.verdict !== "allow")
      throw Error();
  }
}

function detectorDraft(id:string, selected:typeof templates) {
  return {
    detectorId:id, priority: 0, aggregation: "max" as const,
    thresholds:{medium:40,high:70,critical:100},
    rules:[...baseline,...selected.map(t=>t.rule)].map(parseRule),
  };
}

async function preview(host: PraxisGuardHost, selected: typeof templates) {
  const id = prefix + crypto.randomUUID();
  const meta = {createdAt:Date.now(), priority:0};
  await checkExamples(host,
    {...meta, contractVersion:"conversation-message-policy-v1", releaseId:"policy-"+id, policyId:id, dispositions},
    {...meta, contractVersion:"conversation-message-detector-release-v1", releaseId:"detector-"+id, ...detectorDraft(id,selected)},
    selected);
}

async function enable(host: PraxisGuardHost, selected: typeof templates) {
  const id = prefix + crypto.randomUUID();
  const policy = await createPolicy(host, { policyId: id, priority: 0, dispositions });
  const detector = await createDetector(host, detectorDraft(id, selected));
  const current = await inspect(host);
  if (current.conflict || current.detector || current.policy) throw Error();
  try {
    await setPolicyActive(host, policy, true, 100);
    await setDetectorActive(host, detector, true, 100);
    const pair = await inspect(host);
    if (
      pair.detector?.definition.releaseId !== detector.definition.releaseId ||
      pair.policy?.definition.releaseId !== policy.definition.releaseId
    )
      throw Error();
    await verify(host, pair, selected);
  } catch (error) {
    // A response can be lost after a committed activation. Re-read before compensating.
    const state = await inspect(host);
    await stop(host, {
      conflict: false,
      policy: state.policy?.definition.releaseId === policy.definition.releaseId ? state.policy : undefined,
      detector:
        state.detector?.definition.releaseId === detector.definition.releaseId ? state.detector : undefined,
    });
    throw error;
  }
}

export function Protection({
  host,
  close,
  refresh,
}: {
  host: PraxisGuardHost;
  close: () => void;
  refresh: () => void;
}) {
  const [pair, setPair] = useState<Pair>();
  const [scores,setScores] = useState<Record<string,number>>({});
  const [word,setWord] = useState("");
  const [checked, setChecked] = useState(templates.map((t) => t.rule.rule_id));
  const [busy, setBusy] = useState(false),
    [status, setStatus] = useState("正在核对生效版本…");
  useEffect(() => {
    const controller = new AbortController();
    void inspect(host, controller.signal).then(
      (p) => {
        if (!controller.signal.aborted) {
          setPair(p);
          setStatus("");
        }
      },
      () => {
        if (!controller.signal.aborted) setStatus("无法读取版本，请重新打开。");
      },
    );
    return () => controller.abort();
  }, [host]);
  const active = !!(pair?.detector || pair?.policy);
  const currentRules = pair?.detector?.definition.rules ?? [];
  const saved = currentRules.find(r => r.ruleId === "enterprise-keyword")?.condition.value;
  const keyword = active ? (typeof saved === "string" ? saved : "") : normalizeWord(word) ? word.trim() : "";
  const rows = [...templates, ...(keyword ? [keywordTemplate(keyword)] : [])];
  function score(id:string) {
    return active ? currentRules.find(r => r.ruleId === id)?.riskScore : scores[id] ?? 90;
  }
  const chosen = rows.filter(({rule:{rule_id:id}}) => active ? score(id) !== undefined :
    id === "enterprise-keyword" || checked.includes(id)).map(t => ({
      ...t, rule:{...t.rule, risk_score:score(t.rule.rule_id) ?? 90}
    }));
  async function rehearse() {
    if (busy || !chosen.length) return;
    setBusy(true);
    setStatus("正在验证命中和放行样本…");
    try {
      await preview(host, chosen);
      setStatus(chosen.length+" 组样本验证通过，未更改生效策略。");
    } catch {
      setStatus("样本验证未通过或服务不可用，请检查规则及处理方式。未更改生效策略。");
    } finally { setBusy(false); }
  }
  async function run(action: "enable" | "stop" | "verify") {
    if (!pair || busy) return;
    setBusy(true);
    setStatus(action === "stop" ? "正在停用…" : "正在核对检测和策略版本并执行演练…");
    try {
      if (action === "enable") await enable(host, chosen);
      else if (action === "stop") await stop(host, pair);
      else await verify(host, pair, chosen);
      const state = await inspect(host);
      if (action === "stop" ? state.policy || state.detector : !state.policy || !state.detector || state.conflict)
        throw Error();
      setPair(state);
      setStatus(action === "stop" ? "模板已停用。" : "已启用，" + chosen.length + " 组正反样本演练通过。");
    } catch {
      const state = await inspect(host).catch(() => undefined);
      setPair(state);
      setStatus(
        !state
          ? "操作失败，状态未知。请刷新两个版本列表核对。"
          : state.policy || state.detector
            ? "操作未完成，仍有生效版本。请核对并停用。"
            : "操作未完成，模板未生效。未激活的草稿保留在版本列表。",
      );
    } finally {
      setBusy(false);
      refresh();
    }
  }
  return (
    <Dialog
      open
      onOpenChange={(opened) => {
        if (!opened && !busy) close();
      }}
    >
      <DialogContent
        title="企业安全模板"
        description="组织内所有成员、角色及来源，全量生效。检测当前消息，保留内置会话规则。仅识别符合规则的文本，不能覆盖所有变体。"
        closeLabel="关闭"
      >
        <div className="pg-form">
          <p>勾选要检测的内容，再选择处理方式。多项同时命中时，隔离优先于阻断，阻断优先于审批。</p>
          {active && <p>模板已启用。修改前需停用模板，期间仅适用其他生效规则或默认规则。</p>}
          {pair?.conflict && <p role="alert">已有其他版本生效。可以先演练，启用模板前请核对检测规则和处置方式，避免覆盖现有配置。</p>}
          {rows.map((t) => {
            const id = t.rule.rule_id;
            const enabled = chosen.some(item => item.rule.rule_id === id);
            return (
            <section key={t.rule.rule_id} className="pg-rule-card">
              <div className="pg-template-row">
              <label>
                {id !== "enterprise-keyword" && <Checkbox
                  disabled={active || busy || !pair}
                  checked={enabled}
                  onChange={(e) =>
                    setChecked(
                      e.target.checked
                        ? [...checked, t.rule.rule_id]
                        : checked.filter((id) => id !== t.rule.rule_id),
                    )
                  }
                />}{" "}
                {t.rule.name}
              </label>
              <Select aria-label={t.rule.name+"处理方式"} disabled={!enabled || active || busy || !pair}
                value={String(score(id) ?? 90)}
                onChange={e => setScores({...scores,[id]:Number(e.target.value)})}>
                {choices.map(c => <option key={c.score} value={String(c.score)}>{c.title}</option>)}
              </Select>
              </div>
              <details>
                <summary>查看规则与演练样本</summary>
                <code>{t.rule.condition.value}</code>
                <p>命中样本 · {t.positive}</p>
                <p>预期放行 · {t.negative}</p>
              </details>
            </section>
          );})}
          {!active && <label>自定义敏感词（选填）
            <Input disabled={busy || !pair} value={word} maxLength={80} placeholder="输入一个内部项目代号，请勿填写真实密钥"
              onChange={e=>setWord(e.target.value)} />
            <small>包含该词即命中，忽略大小写和多余空白。该词会保存在规则中，并用于验证。</small>
          </label>}
          {active && (
            <p>
              检测版本 {pair?.detector?.definition.releaseId ?? "未启用"} · 策略版本{" "}
              {pair?.policy?.definition.releaseId ?? "未启用"}
            </p>
          )}
          <p role="status">{status}</p>
          <div className="pg-dialog-actions">
            <Button type="button" disabled={busy} onClick={close}>关闭</Button>
            {!active && <Button disabled={!pair || busy || !chosen.length} onClick={()=>void rehearse()}>仅演练</Button>}
            {active ? (
              <>
                <Button
                  disabled={busy || pair?.conflict || !pair?.detector || !pair.policy}
                  onClick={() => void run("verify")}
                >
                  重新演练
                </Button>
                <Button variant="danger" disabled={busy} onClick={() => void run("stop")}>
                  停用模板
                </Button>
              </>
            ) : (
              <Button
                variant="primary"
                disabled={!pair || busy || pair.conflict || !chosen.length}
                onClick={() => void run("enable")}
              >
                启用并验证
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
