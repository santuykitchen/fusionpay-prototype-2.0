import { useMemo } from "react";

import { useBrand } from "@fusionpay/brand";

import { FeatureConfigContext } from "../contexts/feature-config.context";
import type {
  FeatureConfigContextValue,
  FeatureConfigProviderProps
} from "../models/feature-config.model";
import {
  getEnabledModules,
  isModuleEnabled,
  resolveFeatureConfig
} from "../resolvers/resolve-feature-config";

export function FeatureConfigProvider({
  children,
  extensions = []
}: FeatureConfigProviderProps) {
  const { brand } = useBrand();
  const config = useMemo(
    () => resolveFeatureConfig(brand, extensions),
    [brand, extensions]
  );
  const enabledModules = useMemo(() => getEnabledModules(config), [config]);

  const value = useMemo<FeatureConfigContextValue>(
    () => ({
      config,
      enabledModules,
      isModuleEnabled: (moduleId) => isModuleEnabled(config, moduleId)
    }),
    [config, enabledModules]
  );

  return (
    <FeatureConfigContext.Provider value={value}>
      {children}
    </FeatureConfigContext.Provider>
  );
}
