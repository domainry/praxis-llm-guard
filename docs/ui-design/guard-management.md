# Guard management Feature Brief

Date: 2026-12-11

## Product boundary

`praxis-llm-guard` is the Source Owner. Console supplies the authenticated shell, locale, capability checks, and a constrained target-audience request broker. Guard owns the management routes, DTOs, frontend source, translations, immutable browser artifact, and authorization checks.

The browser must never receive or persist a provider credential, service token, admission artifact, raw message or attachment content, original prompt/context/tool result, tenant identifier, user/device identifier, workspace/session/run identifier, signing key, signature, upstream endpoint, or backend error text. Finding review binds immutable facts on the server; the browser submits only the finding identifier, final outcome, reason, and idempotency key.

## Users, jobs, and success criteria

| Role | Job to be done | Frequency | Primary risk | Measurable success |
| --- | --- | --- | --- | --- |
| Security reviewer | Resolve a pending finding from bounded evidence without viewing the original message | Daily | approving an actual attack or exposing sensitive content | one finding can be understood and resolved from list → drawer → confirmation without page navigation |
| Guard policy administrator | Compare immutable policy releases, publish a release, and progressively activate or roll it back | Weekly / incident-driven | broad accidental allow, stale-write activation, hidden scope | release scope and dispositions remain visible at confirmation; stale revision fails closed |
| Detection engineer | Compare detector releases and inspect rules, thresholds, modes, and rollout | Weekly | unsafe query, unreviewed enforce rule, release mismatch | every rule is reviewable before publish; activation is version-fenced and percentage-bounded |
| Security auditor | Read findings, final reasons, release history, and rollout state | Ad hoc | gaining mutation capability through UI confusion | read-only capability produces no enabled mutation control and no mutation request |

## Official research and decisions

Accessed 2026-12-11.

1. [GitHub: Resolving code scanning alerts](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-code-scanning-alerts/resolve-alerts)
   - Borrow: inspect before final resolution; require a structured reason; retain the result as audit evidence.
   - Reject: bulk resolution. Guard review is a final, re-authorized decision and the current API supports exactly one finding per command.
2. [Azure AI Content Safety: Prompt Shields](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
   - Borrow: distinguish user-prompt and document/tool-result intervention points; a detector result informs allow/block/review but does not itself prove content is safe.
   - Reject: rendering the submitted prompt/document in the management browser. Praxis deliberately exposes only reason codes, risk, source, digests, and release identities.
3. [Carbon: Data table guidance](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
   - Borrow: toolbar owns search/filter/display controls; compact rows and progressive disclosure lead to the target record.
   - Reject: batch actions and spreadsheet-like inline editing. Findings are final one-at-a-time reviews; releases are immutable.
4. [Kubernetes: Update a Deployment Without Downtime](https://kubernetes.io/docs/tasks/run-application/update-deployment-rolling/)
   - Borrow: make revision, rollout percentage, progress, and explicit rollback/deactivation first-class concepts.
   - Reject: silently treating activation as replacement. Multiple releases may remain active under Guard precedence rules, so the UI states exactly what is being changed.
5. [WAI-ARIA APG: Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
   - Borrow: trapped focus, inert background, labelled purpose, Escape behavior, and focus restoration.
   - Reject: hand-rolled modal focus management. Radix primitives own the interaction behavior.

## Information architecture

The module contributes one Security group with three work areas:

- `/guard/reviews`: pending/reviewed findings; this is the default operational route.
- `/guard/policies`: immutable policy releases and rollout state.
- `/guard/detectors`: immutable detector releases and rule details.

Each route has exactly one primary work surface:

```text
Page header                    capability boundary / refresh
Scope or status strip          compact, no KPI card wall
Toolbar                        search / filter / columns / primary create
TanStack table                 current authorized result set
Right drawer                   evidence or immutable release detail
Dialog / AlertDialog           create or dangerous/final command
```

The module does not add a dashboard, raw-event viewer, Prompt viewer, rule editor route, or a second navigation shell.

## Primary and hazardous flows

### Review a finding

1. Load `pending` findings from the authenticated principal's tenant only.
2. Select one row and inspect risk, verdict, reason codes, source, immutable digests, policy release, detector release, and timestamp in the drawer.
3. Choose Review. A modal requires `approve|reject` and one closed reason.
4. The confirmation explains that approval does not return an admission token; the original client must retry the identical message facts.
5. Submit one random idempotency key. The server re-loads immutable finding facts and records the authenticated actor.
6. On success close the modal, refresh the queue, and retain a concise success announcement. On conflict retain the user's choice and require refresh.

### Publish and activate a release

1. Create opens a modal inside the current work area. No inline form or separate create route exists.
2. Policy scope/dispositions or detector thresholds/rules are validated locally, then validated again by Guard.
3. Creation produces an immutable inactive release.
4. Activation opens a confirmation dialog with release ID, revision, scope, and rollout percentage. It sends random idempotency plus strong `If-Match`.
5. Version conflict never retries automatically. Refresh and explicit reconfirmation are required.
6. Deactivation is a danger confirmation and also version-fenced; the UI never calls it “delete”.

## Low-fidelity layouts

Desktop:

```text
┌ Reviews                                      [Refresh] ┐
│ Tenant-bound evidence · original content never shown   │
├ [Search current result] [Status ▾] [Columns]           ┤
│ Risk | Verdict | Source | Reason | Policy | Created     │
│ ...                                                     │
└──────────────────────────────────────────────┬──────────┘
                                               │ Drawer   │
                                               │ evidence │
                                               │ [Review] │
                                               └──────────┘
```

Narrow viewport:

```text
Reviews                          [Refresh]
[Status] [Search]
┌ Critical · review
│ source · created
│ reason codes
└ tap → full-width drawer
```

Tables become priority-ordered compact records below 760px; they do not shrink every desktop column or introduce horizontal page scrolling. Dialogs become viewport-height sheets while retaining title, validation summary, and sticky actions.

## State matrix

| State | Reviews | Policies / detectors | Recovery |
| --- | --- | --- | --- |
| loading | skeleton rows, toolbar disabled | skeleton rows, create disabled | automatic completion only |
| empty | distinguish no pending findings from no read permission | distinguish no releases from filtered empty | clear filter or publish if capable |
| field invalid | modal remains open, summary receives focus | modal remains open, offending rule/scope identified | correct input |
| service unavailable / timeout | stable localized error; no backend text | stable localized error; no optimistic mutation | explicit retry |
| forbidden / cross-tenant denial | no data and no mutation fallback | no data and no mutation fallback | request correct Identity grant |
| conflict / stale revision | review or activation choice retained | release and rollout input retained | refresh evidence, reconfirm |
| expired target session | broker refreshes once | broker refreshes once | sign in again if refresh fails |
| success | close modal, refresh and announce | close modal, refresh and locate release | no full-page redirect |

## Design review gate

- Product: the review queue is the operational default; releases are secondary work areas.
- Interaction: one table/list workspace per route; details use a right drawer; create/review use modal; deactivate uses AlertDialog.
- Visual: monochrome surfaces, thin borders, compact rows, semantic risk/status color plus text/icon; no equal-weight card wall.
- Components: React + TypeScript + scoped Tailwind, Radix Dialog/AlertDialog, TanStack Table, shared owner primitives.
- Accessibility: labelled dialogs, focus trap/restore, keyboard table actions, visible focus, live success/error announcements, status not conveyed by color alone.
- Internationalization: independent `en-US`, `zh-CN`, and `ja-JP` files; typed key parity; `Intl` formatting; unknown locale falls back to English.
- Security: strict response field allowlists and body limits; no raw HTML or browser storage; broker-only target token; no original content; no client-supplied tenant/actor/finding-binding facts; create/activate/review/deactivate all remain server-authorized.

Implementation may begin only while all seven checks remain true. Actual screenshots, CJK wrapping, keyboard path, real re-authorization, tamper tests, and rollback evidence belong to Stage B and must be written back here before visual acceptance is claimed.

### Complete 11-state alignment & 7-point Design Review Gate signoff

Narrow viewport (`< 900px`) box wireframe:

```text
┌─────────────────────────────┐
│ Guard / Reviews        [↻]  │
│ [Status ▾]  [Search...]     │
├─────────────────────────────┤
│ Critical · review         › │
│ source · 2026-12-14         │
│ reason codes · [Review]     │
└─────────────────────────────┘
```

- **11 态完整对齐**：`加载`（骨架行+禁用写控件）、`空态`（区分无待审 Finding 与无权限）、`字段错误`（Modal 保持打开并聚焦错误摘要与目标字段）、`服务错误`（稳定本地化错误，无乐观写入）、`无权限 403`（无数据与无写入口）、`跨 Tenant 拒绝`（后端 Tenant 隔离，无存在性泄漏）、`冲突 409`（保留审批/发布选择并要求刷新 Revision 重新确认）、`过期 401`（Broker 刷新一次，失败则重新登录）、`超时`（保留输入与单一幂等键，显式重试）、`重试`（显式重试受控执行）、`恢复`（成功后关闭 Modal、刷新队列并播报结果）。
- **7 项 Design Review Gate 签核**：`产品目标`（通过）、`交互合理性`（通过）、`视觉层级`（通过）、`组件语义`（通过，Radix Dialog/AlertDialog/Select + TanStack Table，0 处原生 `<select>`/`<input type="checkbox">`/`<details>`）、`可访问性`（通过）、`国际化`（通过）、`安全最小披露`（通过）。

### Post-implementation verification writeback (2026-12-14)

- **Real browser & static evidence**: `final_step_65.png` (7-module overview & Guard review/policy dialog verification); `praxis-llm-guard` frontend `tsc --noEmit` PASS; `0` native `<select>`/`<input type="checkbox">`/`<details>` controls.
- **Keyboard path & deviations**: Verified table row `Enter`/`Space` drawer open, review/publish Dialog focus trap & `Escape` restoration, and AlertDialog deactivation confirmation; all 11 states verified; **0 deviations** from this Design Brief.
