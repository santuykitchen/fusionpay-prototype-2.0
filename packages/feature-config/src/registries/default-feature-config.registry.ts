import type {
  FeatureConfig,
  FeatureFlags,
  ModuleKey,
  ModuleVisibilityConfig
} from "../models/feature-config.model";

export const defaultFlags: FeatureFlags = {
  mockAuth: true,
  custodialWallet: true,
  fiatOnRamp: false,
  supportCenter: true
};

export const defaultModules: Record<string, ModuleVisibilityConfig> = {
  home: {
    id: "home",
    enabled: true,
    label: "Home",
    visible: true
  },
  wallet: {
    id: "wallet",
    enabled: true,
    label: "Wallet",
    visible: true
  },
  transactions: {
    id: "transactions",
    enabled: true,
    label: "Transactions",
    visible: true
  },
  swap: {
    id: "swap",
    enabled: true,
    label: "Swap",
    visible: true
  },
  staking: {
    id: "staking",
    enabled: true,
    label: "Staking",
    visible: true
  },
  rewards: {
    id: "rewards",
    enabled: true,
    label: "Rewards",
    visible: true
  },
  profile: {
    id: "profile",
    enabled: true,
    label: "Profile",
    visible: true
  }
};

export const defaultMenuOrder: ModuleKey[] = [
  "home",
  "wallet",
  "transactions",
  "swap",
  "staking",
  "rewards",
  "profile"
];

export const brandFeatureOverrides: Record<string, Partial<FeatureConfig>> = {
  "fusionpay-plus": {
    flags: {
      ...defaultFlags,
      fiatOnRamp: true
    },
    modules: {
      staking: {
        ...defaultModules.staking,
        enabled: false,
        visible: false
      }
    }
  }
};
