import type { ModuleRuntimeEntry } from "@fusionpay/feature-config";
import { ModulePlaceholderCard } from "@fusionpay/ui";

export const stakingModule: ModuleRuntimeEntry = {
  id: "staking",
  label: "Staking",
  packageName: "@fusionpay/module-staking"
};

export function StakingModuleCard() {
  return <ModulePlaceholderCard title="Staking" />;
}
