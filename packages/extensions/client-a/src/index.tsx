import type { FeatureConfigExtension } from "@fusionpay/feature-config";
import type {
  ModuleContribution,
  RuntimeExtensionContribution
} from "@fusionpay/runtime";
import { ModulePlaceholderCard } from "@fusionpay/ui";

export const clientAExtension: FeatureConfigExtension = {
  id: "client-a",
  menuOrder: [
    "home",
    "wallet",
    "transactions",
    "swap",
    "rewards",
    "client-a-support",
    "profile"
  ],
  moduleOverrides: {
    staking: {
      enabled: false,
      visible: false
    }
  },
  menuContributions: [
    {
      id: "client-a-support",
      label: "Client A Support",
      packageName: "@fusionpay/extension-client-a"
    }
  ]
};

export function ClientAHomeSection() {
  return (
    <ModulePlaceholderCard
      description="Lightweight white-label extension point is mounted."
      title="Client A Extension"
    />
  );
}

export function ClientAProfileSection() {
  return (
    <ModulePlaceholderCard
      description="Client A support, limits, and internal wallet policy live here."
      title="Enterprise wallet desk"
    />
  );
}

export function ClientASupportModuleCard() {
  return (
    <ModulePlaceholderCard
      description="Client A support desk contribution mounted through module registry."
      title="Client A Support"
    />
  );
}

export const clientARuntimeExtension: RuntimeExtensionContribution = {
  homeCards: [<ClientAHomeSection key="client-a-home" />],
  id: "client-a-runtime",
  profileSections: [<ClientAProfileSection key="client-a-profile" />]
};

export const clientAModuleContributions: ModuleContribution[] = [
  {
    id: "client-a-support",
    label: "Client A Support",
    packageName: "@fusionpay/extension-client-a",
    renderCard: () => <ClientASupportModuleCard />
  }
];
