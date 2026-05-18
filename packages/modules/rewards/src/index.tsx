import type { ModuleRuntimeEntry } from "@fusionpay/feature-config";
import { ModulePlaceholderCard } from "@fusionpay/ui";

export const rewardsModule: ModuleRuntimeEntry = {
  id: "rewards",
  label: "Rewards",
  packageName: "@fusionpay/module-rewards"
};

export function RewardsModuleCard() {
  return <ModulePlaceholderCard title="Rewards" />;
}
