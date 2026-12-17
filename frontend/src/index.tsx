import { createRoot, type Root } from "react-dom/client";

import { GuardManagementPage } from "./GuardManagementPage";
import { assertHost, type GuardWorkArea, type MountedPraxisGuardModule, type PraxisGuardHost } from "./contracts";
import styles from "./styles.css?inline";

const styleMarker = "praxis-llm-guard-module-v0.4.12";
let mountCount = 0;

function mount(area: GuardWorkArea, container: HTMLElement, host: PraxisGuardHost): MountedPraxisGuardModule {
  if (!(container instanceof HTMLElement)) throw new TypeError("Praxis Guard mount container is invalid");
  assertHost(host);
  ensureStyles();
  mountCount += 1;
  const root: Root = createRoot(container);
  root.render(<GuardManagementPage area={area} host={host} />);
  let mounted = true;
  return {
    unmount() {
      if (!mounted) return;
      mounted = false;
      root.unmount();
      mountCount -= 1;
      if (mountCount === 0) document.querySelector(`style[data-praxis-module="${styleMarker}"]`)?.remove();
    },
  };
}

export function mountPraxisGuardReviewsModule(container: HTMLElement, host: PraxisGuardHost): MountedPraxisGuardModule { return mount("reviews", container, host); }
export function mountPraxisGuardPoliciesModule(container: HTMLElement, host: PraxisGuardHost): MountedPraxisGuardModule { return mount("policies", container, host); }
export function mountPraxisGuardDetectorsModule(container: HTMLElement, host: PraxisGuardHost): MountedPraxisGuardModule { return mount("detectors", container, host); }

function ensureStyles() {
  if (document.querySelector(`style[data-praxis-module="${styleMarker}"]`)) return;
  const element = document.createElement("style");
  element.dataset.praxisModule = styleMarker;
  element.textContent = styles;
  document.head.append(element);
}

declare global {
  interface Window {
    __PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__?: {
      register(value: { moduleKey: string; ownerService: string; version: string; exports: Record<string, (container: HTMLElement, host: PraxisGuardHost) => MountedPraxisGuardModule> }): void;
    };
  }
}

window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__?.register({
  moduleKey: "praxis-llm-guard",
  ownerService: "praxis-llm-guard",
  version: "0.4.12",
  exports: { mountPraxisGuardReviewsModule, mountPraxisGuardPoliciesModule, mountPraxisGuardDetectorsModule },
});
