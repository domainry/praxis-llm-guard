export const guardAudience = "praxis-llm-guard" as const;

export type SupportedLocale = "en-US" | "zh-CN" | "ja-JP";
export type GuardWorkArea = "reviews" | "policies" | "detectors";

export const guardCapabilities = {
  reviews: "guard_security_finding.read",
  policies: "guard_policy_release.read",
  detectors: "guard_detector_release.read",
} as const satisfies Record<GuardWorkArea, string>;

export interface BrokerRequest {
  audience: typeof guardAudience;
  path: string;
  init?: RequestInit;
}

export interface PraxisGuardHost {
  securityPages?: string[];
  choices?: Partial<Record<"organizations" | "roles", import("./choice").ChoiceSource>>;
  locale: string;
  hasCapability(capability: string): boolean;
  request(input: BrokerRequest): Promise<Response>;
}

export interface MountedPraxisGuardModule { unmount(): void }

export function assertHost(value: PraxisGuardHost): void {
  if (!value || typeof value.locale !== "string" || typeof value.hasCapability !== "function" || typeof value.request !== "function") {
    throw new TypeError("Praxis Guard host contract is invalid");
  }
}
