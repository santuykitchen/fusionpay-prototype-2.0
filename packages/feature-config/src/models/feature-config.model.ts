import type { PropsWithChildren } from "react";

export type ModuleKey =
  | "home"
  | "wallet"
  | "transactions"
  | "swap"
  | "staking"
  | "rewards"
  | "profile"
  | (string & {});

export interface FeatureFlags {
  mockAuth: boolean;
  custodialWallet: boolean;
  fiatOnRamp: boolean;
  supportCenter: boolean;
}

export interface ModuleVisibilityConfig {
  id: ModuleKey;
  enabled: boolean;
  label: string;
  visible: boolean;
}

export interface ModuleRuntimeEntry {
  id: ModuleKey;
  label: string;
  packageName: string;
}

export interface FeatureConfig {
  flags: FeatureFlags;
  modules: Record<string, ModuleVisibilityConfig>;
  navigation: {
    menuOrder: ModuleKey[];
  };
}

export interface FeatureConfigExtension {
  id: string;
  moduleOverrides?: Record<string, Partial<ModuleVisibilityConfig>>;
  menuOrder?: ModuleKey[];
  menuContributions?: ModuleRuntimeEntry[];
}

export interface FeatureConfigContextValue {
  config: FeatureConfig;
  enabledModules: ModuleVisibilityConfig[];
  isModuleEnabled(moduleId: ModuleKey): boolean;
}

export interface FeatureConfigProviderProps extends PropsWithChildren {
  extensions?: FeatureConfigExtension[];
}
