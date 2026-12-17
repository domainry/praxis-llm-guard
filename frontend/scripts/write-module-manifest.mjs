import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "../crates/praxis-llm-guard/assets");
const entry = "/praxis/modules/praxis-llm-guard/0.4.12/praxis-llm-guard-module.v0.4.12.js";
const asset = await readFile(resolve(output, "praxis-llm-guard-module.v0.4.12.js"));
const digest = createHash("sha256").update(asset).digest();
const definitions = [
  ["reviews", "/guard/reviews", "mountPraxisGuardReviewsModule", "guard_security_finding.read", "Reviews", "安全复核", "レビュー"],
  ["policies", "/guard/policies", "mountPraxisGuardPoliciesModule", "guard_policy_release.read", "Policies", "风险处置策略", "ポリシー"],
  ["detectors", "/guard/detectors", "mountPraxisGuardDetectorsModule", "guard_detector_release.read", "Detectors", "风险检测规则", "検出器"],
];
const manifest = {
  schema: "praxis-console-source-module-v1",
  module_key: "praxis-llm-guard",
  owner_service: "praxis-llm-guard",
  version: "0.4.12",
  shell_contract_version: "praxis-console-shell-v1",
  frontend_entry: entry,
  content_digest_sha256: digest.toString("hex"),
  integrity: `sha256-${digest.toString("base64")}`,
  routes: definitions.map(([, path, exportName, capability]) => ({ path, export: exportName, required_capabilities: [capability] })),
  navigation: definitions.map(([key, route, , capability, en, zh, ja]) => ({ group: "security", key: `guard-${key}`, route, icon: "shield-check", labels: { "en-US": en, "zh-CN": zh, "ja-JP": ja }, required_capabilities: [capability] })),
  api_bindings: [{ audience: "praxis-llm-guard", path_prefixes: ["/api/guard-management/v1/"], methods: ["GET", "POST"], browser_session_path: "/api/guard/v1/auth" }],
  locales: ["en-US", "zh-CN", "ja-JP"],
  minimum_console_version: "0.1.0",
};
await writeFile(resolve(output, "module.json"), `${JSON.stringify(manifest, null, 2)}\n`, { mode: 0o644 });
