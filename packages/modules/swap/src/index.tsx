import type { ModuleRuntimeEntry } from "@fusionpay/feature-config";
import { ModulePlaceholderCard } from "@fusionpay/ui";

export const swapModule: ModuleRuntimeEntry = {
  id: "swap",
  label: "Swap",
  packageName: "@fusionpay/module-swap"
};

export function SwapModuleCard() {
  return <ModulePlaceholderCard title="Swap" />;
}
