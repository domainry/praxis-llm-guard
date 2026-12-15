#!/bin/sh
set -eu

root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
source_dir="$root/crates/praxis-llm-guard/src"
monitoring="$source_dir/monitoring.rs"
frontend="$root/frontend"
frontend_source="$frontend/src"
frontend_assets="$root/crates/praxis-llm-guard/assets"
frontend_module="$source_dir/frontend_module.rs"

require() {
  pattern=$1
  file=$2
  if ! rg -q -- "$pattern" "$file"; then
    echo "missing required architecture boundary: $pattern" >&2
    exit 1
  fi
}

reject() {
  pattern=$1
  shift
  if rg -n -- "$pattern" "$@"; then
    echo "forbidden architecture boundary matched: $pattern" >&2
    exit 1
  fi
}

require 'domainry-monitoring-observation-v2' "$monitoring"
require 'guard\.classification_queue' "$monitoring"
require 'guard\.review_queue' "$monitoring"
require 'guard\.classifier' "$monitoring"
require 'guard\.safety_model' "$monitoring"
require 'guard\.admission' "$monitoring"
require 'guard\.fail_closed' "$monitoring"
require 'monitoring\.snapshot' "$source_dir/auth.rs"
require 'monitoring\.metrics' "$source_dir/auth.rs"
require 'ServiceOperation::MonitoringSnapshotRead => "praxis-monitoring"' "$source_dir/api.rs"
require 'ServiceOperation::MonitoringMetricsRead => "praxis-prometheus-scraper"' "$source_dir/api.rs"
require 'principal\.grant_count != 1|principal\.grant_count == 1' "$source_dir/api.rs"
require 'monitoring_installation_snapshot' "$source_dir/service.rs"
require 'installation_snapshot' "$monitoring"
require 'monitoring_installation_snapshot' "$source_dir/store.rs"
require 'state\.service\.metrics\(\)\.await' "$source_dir/api.rs"
require 'decision\.tenant_id = \?' "$source_dir/store.rs"
require 'guard_reviews WHERE tenant_id = \?' "$source_dir/store.rs"
require 'authorization_revision: principal\.authorization_revision\.clone\(\)' "$source_dir/api.rs"
require 'authorization_revision: &command\.authorization_revision' "$source_dir/service.rs"
require 'authorization_revision VARCHAR\(256\) NOT NULL' "$source_dir/database.rs"
require 'stored\.authorization_revision == management\.authorization_revision' "$source_dir/store.rs"

reject 'guard_metrics' "$source_dir" "$root/README.md"
reject 'praxis_llm_guard_(decisions|errors|backend_warnings|pending_findings|reviews|feedback)' "$source_dir" "$root/README.md"
reject '\("tenant(_id)?",|\("user(_id)?",|\("message(_id)?",|\("finding(_id)?",' "$monitoring"
reject 'stopped: \{error|stopped: \{error:#\}' "$source_dir/main.rs"
reject 'IDENTITY_(SERVICE_ACCESS_TOKEN|TENANT_ID)|CallerRegistry|caller_registry|CONSOLE_[A-Z_]*HMAC|console[_-]?hmac' "$source_dir"

for required_file in \
  "$root/docs/ui-design/guard-management.md" \
  "$frontend/package.json" \
  "$frontend_source/locales/en-US.ts" \
  "$frontend_source/locales/zh-CN.ts" \
  "$frontend_source/locales/ja-JP.ts" \
  "$frontend_assets/module.json" \
  "$frontend_assets/praxis-llm-guard-module.v0.4.3.js" \
  "$source_dir/browser_identity.rs" \
  "$source_dir/management_projection.rs" \
  "$frontend_module"
do
  if [ ! -f "$required_file" ]; then
    echo "missing required Guard Source Owner artifact: $required_file" >&2
    exit 1
  fi
done

require 'styles\.css\?inline' "$frontend_source/index.tsx"
require 'ownerService: "praxis-llm-guard"' "$frontend_source/index.tsx"
require 'mountPraxisGuardReviewsModule' "$frontend_source/index.tsx"
require 'mountPraxisGuardPoliciesModule' "$frontend_source/index.tsx"
require 'mountPraxisGuardDetectorsModule' "$frontend_source/index.tsx"
require 'credentials: "omit"' "$frontend_source/project-client.ts"
require 'host\.request' "$frontend_source/project-client.ts"
require 'browser_session_path.*\/api\/guard\/v1\/auth' "$frontend_assets/module.json"
require 'include_bytes!\("\.\.\/assets\/module\.json"\)' "$frontend_module"
require 'ConstantTimeEq' "$frontend_module"
require 'CONTENT_SECURITY_POLICY' "$frontend_module"
require 'Cross-Origin-Resource-Policy|cross-origin-resource-policy' "$frontend_module"
require 'FindingEvidenceView' "$source_dir/management_projection.rs"
require 'PolicyReleaseView' "$source_dir/management_projection.rs"
require 'DetectorReleaseView' "$source_dir/management_projection.rs"

reject 'dangerouslySetInnerHTML|\.innerHTML[[:space:]]*=|localStorage|sessionStorage|document\.cookie' "$frontend_source"
reject '\b(fetch|XMLHttpRequest)[[:space:]]*\(' "$frontend_source"
reject '\b(Authorization|Bearer|access_token|refresh_token|api[_-]?key)\b' "$frontend_source"
reject 'Json<.*(SecurityFinding|ConversationMessageDecision|PolicyRelease|DetectorRelease|HumanReview|SecurityFeedback)[[:space:]]*>' "$source_dir/api.rs"

for source_file in $(rg --files "$frontend_source" -g '*.tsx')
do
  if [ "$source_file" != "$frontend_source/components/ui.tsx" ]; then
    reject '<(button|input|select|textarea)\b' "$source_file"
  fi
done

exit 0
