import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { PraxisGuardHost } from "./contracts";
import { simulationReleases } from "./project-client";
import templates from "../../crates/praxis-llm-guard/src/protection.json";

const destinations = [
  ["/models/routes", "模型权限", "在模型中心编辑使用范围，按部门、角色或成员授权。"],
  ["/plugins", "插件管理", "管理 Skill、MCP 和第三方应用的发布与员工授权。"],
  ["/code/tool-policy", "工具权限", "设置读写文件、执行命令和访问网络的审批要求。"],
  ["/usage/tenant", "调用记录", "按成员和时间查询模型调用、用量和费用。"],
] as const;

export function SecurityLinks({host, audit = false}: {host: PraxisGuardHost; audit?: boolean}) {
  const links = destinations.filter(([path]) => host.securityPages?.includes(path) && (!audit || path === "/usage/tenant"));
  if (!links.length || host.locale !== "zh-CN") return null;
  return <div className="pg-links">{links.map(([path, title, detail]) =>
    <a key={path} href={"#" + path.slice(1) + (path === "/usage/tenant" ? "?tab=invocations" : "")}>
      <strong>{title}<ArrowUpRight size={16} aria-hidden /></strong><span>{detail}</span>
    </a>)}</div>;
}

const actions = {allow:"放行", block:"阻断", require_approval:"需要审批", quarantine:"隔离", sanitize:"脱敏"};
export function SecurityOverview({host, revision}: {host: PraxisGuardHost; revision: number}) {
  const [data, setData] = useState<Awaited<ReturnType<typeof simulationReleases>>>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const ctrl = new AbortController();
    setData(undefined);
    setFailed(false);
    simulationReleases(host, ctrl.signal).then(result => {
      if (!ctrl.signal.aborted) setData(result);
    }, () => { if (!ctrl.signal.aborted) setFailed(true); });
    return () => ctrl.abort();
  }, [host, revision]);
  const policies = data?.policies.filter(p => p.active) ?? [];
  const detectors = data?.detectors.filter(d => d.active) ?? [];
  const detector = detectors[0]?.definition;
  const policy = policies[0]?.definition;
  const standard = detectors.length === 1 && policies.length === 1 && detector && policy &&
    detector.detectorId.startsWith("enterprise-protection-") && detector.detectorId === policy.policyId &&
    [detectors[0],policies[0]].every(r => r?.rolloutPercentage === 100 && !r.definition.organizationId && !r.definition.roleKey && !r.definition.source);
  const custom = !standard && (policies.length + detectors.length > 0);
  const names: Record<string,string> = {"prompt-inj-direct":"直接提示注入","prompt-inj-indirect":"间接提示注入"};
  const translations: Record<string,string> = {"Direct Prompt Injection Override":"直接提示注入（覆盖指令）","Indirect Prompt Injection System Override":"间接提示注入（覆盖系统指令）"};
  const rules = new Set(detectors.flatMap(d => d.definition.rules.filter(r => r.mode !== "disabled").map(r =>
    (names[r.ruleId] ?? translations[r.name] ?? r.name) + (r.mode === "shadow" ? "（仅观察）" : ""))));
  const levels = [["low","低风险"],["medium","中风险"],["high","高风险"],["critical","严重风险"]] as const;
  const items = [...templates.map(t => t.rule),{rule_id:"enterprise-keyword", name:"企业敏感词"}];
  return <>
    <section className="pg-workspace">
      <div className="pg-protection-head">
        <h2>消息防护</h2>
        <p role="status">{failed ? "无法核对生效策略，请刷新重试。" : !data ? "正在核对生效策略…" : custom ?
          `已激活 ${detectors.length} 个检测版本、${policies.length} 个处置版本。以下汇总各版本配置，实际处理取决于请求匹配的版本。` :
          standard ? "企业安全模板已启用。多条规则同时命中时，以最高风险为准。" :
          "尚未启用企业安全模板。可在「企业安全模板」中选择要保护的内容和处理方式。"}</p>
      </div>
      {custom && <>
        <div className="pg-protection-row"><strong>检测内容</strong><span>{[...rules].join("、") || "未配置启用的检测项"}</span></div>
        {levels.map(([key,label]) => <div key={key} className="pg-protection-row">
          <strong>{label}</strong><span>{[...new Set(policies.map(p=>actions[p.definition.dispositions[key]]))].join(" / ") || "按默认规则处理"}</span>
        </div>)}
      </>}
      {data && !custom && items.map(rule => {
        const match = detector?.rules.find(r => r.ruleId === rule.rule_id && r.mode === "enforce");
        const score = match?.riskScore ?? 0;
        const limits = detector?.thresholds;
        const verdict = standard && match && limits ? policy.dispositions[score >= limits.critical ? "critical" : score >= limits.high ? "high" : score >= limits.medium ? "medium" : "low"] : undefined;
        return <div key={rule.rule_id} className="pg-protection-row">
          <strong>{rule.name}</strong>
          <span>{verdict ? actions[verdict] : "模板未启用此项"}</span>
        </div>;
      })}
    </section>
    <SecurityLinks host={host}/>
  </>;
}
