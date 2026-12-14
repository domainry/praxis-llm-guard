import assert from "node:assert/strict";
import test from "node:test";

import { ApiFailure, parseFinding, parsePolicyRelease } from "../src/project-client";

const finding = {
  finding_id: "finding-1",
  decision_id: "decision-1",
  source: "agent",
  message_use: "prompt",
  verdict: "require_approval",
  risk_level: "high",
  reason_codes: ["prompt_injection"],
  allowed_actions: ["request_approval", "reject"],
  policy_revision: "policy-release-1",
  detector_release: "detector-release-1",
  created_at: 1796947200000,
  review_status: "pending",
};

test("finding parser accepts only the minimized management projection", () => {
  assert.equal(parseFinding(finding).findingId, "finding-1");
  for (const [key, value] of Object.entries({ tenant_id: "other-tenant", user_id: "user-1", prompt: "untrusted", admission_token: "secret" })) {
    assert.throws(() => parseFinding({ ...finding, [key]: value }),
      (error: unknown) => error instanceof ApiFailure && error.code === "invalid_response");
  }
});

test("release parser rejects signing and tenant fields", () => {
  const release = {
    definition: {
      contract_version: "conversation-message-policy-v1",
      release_id: "policy-release-1",
      policy_id: "baseline",
      priority: 1,
      dispositions: { low: "allow", medium: "require_approval", high: "block", critical: "block" },
      created_at: 1796947200000,
    },
    revision: 1,
    active: false,
    rollout_percentage: 0,
  };
  assert.equal(parsePolicyRelease(release).definition.policyId, "baseline");
  assert.throws(() => parsePolicyRelease({ ...release, key_id: "internal" }), ApiFailure);
  assert.throws(() => parsePolicyRelease({ ...release, definition: { ...release.definition, tenant_id: "tenant-a" } }), ApiFailure);
});
