import { RewardsModuleCard } from "@fusionpay/module-rewards";
import { StakingModuleCard } from "@fusionpay/module-staking";
import { SwapModuleCard } from "@fusionpay/module-swap";
import type { ModuleContribution } from "@fusionpay/runtime";

export const defaultModuleContributions: ModuleContribution[] = [
  {
    id: "swap",
    label: "Swap",
    packageName: "@fusionpay/module-swap",
    renderCard: () => <SwapModuleCard />
  },
  {
    id: "staking",
    label: "Staking",
    packageName: "@fusionpay/module-staking",
    renderCard: () => <StakingModuleCard />
  },
  {
    id: "rewards",
    label: "Rewards",
    packageName: "@fusionpay/module-rewards",
    renderCard: () => <RewardsModuleCard />
  }
];
