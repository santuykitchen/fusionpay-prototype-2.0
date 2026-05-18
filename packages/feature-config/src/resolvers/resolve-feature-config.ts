import type { BrandConfig } from "@fusionpay/brand";

import type {
  FeatureConfig,
  FeatureConfigExtension,
  ModuleKey,
  ModuleVisibilityConfig
} from "../models/feature-config.model";
import {
  brandFeatureOverrides,
  defaultFlags,
  defaultMenuOrder,
  defaultModules
} from "../registries/default-feature-config.registry";

export function resolveFeatureConfig(
  brand: BrandConfig,
  extensions: FeatureConfigExtension[] = []
): FeatureConfig {
  const brandOverride = brandFeatureOverrides[brand.id] ?? {};
  const extensionContributions = extensions.flatMap(
    (extension) => extension.menuContributions ?? []
  );
  const contributedModules = extensionContributions.reduce<
    Record<string, ModuleVisibilityConfig>
  >(
    (accumulator, contribution) => ({
      ...accumulator,
      [contribution.id]: {
        id: contribution.id,
        enabled: true,
        label: contribution.label,
        visible: true
      }
    }),
    {}
  );
  const extensionModuleOverrides = extensions.reduce<
    Record<string, Partial<ModuleVisibilityConfig>>
  >(
    (accumulator, extension) => ({
      ...accumulator,
      ...extension.moduleOverrides
    }),
    {}
  );
  const extensionMenuOrder =
    [...extensions].reverse().find((extension) => extension.menuOrder)
      ?.menuOrder ?? undefined;
  const configuredMenuOrder =
    extensionMenuOrder ??
    brandOverride.navigation?.menuOrder ??
    defaultMenuOrder;

  return {
    flags: {
      ...defaultFlags,
      ...brandOverride.flags
    },
    modules: mergeModules(
      {
        ...defaultModules,
        ...brandOverride.modules,
        ...contributedModules
      },
      extensionModuleOverrides
    ),
    navigation: {
      menuOrder: mergeMenuOrder(
        configuredMenuOrder,
        extensionContributions.map((contribution) => contribution.id)
      )
    }
  };
}

export function getEnabledModules(config: FeatureConfig) {
  return config.navigation.menuOrder
    .map((moduleId) => config.modules[moduleId])
    .filter(
      (module): module is ModuleVisibilityConfig =>
        Boolean(module?.enabled && module.visible)
    );
}

export function isModuleEnabled(config: FeatureConfig, moduleId: ModuleKey) {
  const moduleConfig = config.modules[moduleId];
  return Boolean(moduleConfig?.enabled && moduleConfig.visible);
}

function mergeModules(
  modules: Record<string, ModuleVisibilityConfig>,
  overrides: Record<string, Partial<ModuleVisibilityConfig>>
) {
  return Object.entries(overrides).reduce<Record<string, ModuleVisibilityConfig>>(
    (accumulator, [moduleId, override]) => ({
      ...accumulator,
      [moduleId]: {
        ...accumulator[moduleId],
        id: moduleId,
        label: override.label ?? accumulator[moduleId]?.label ?? moduleId,
        enabled: override.enabled ?? accumulator[moduleId]?.enabled ?? true,
        visible: override.visible ?? accumulator[moduleId]?.visible ?? true,
        ...override
      }
    }),
    modules
  );
}

function mergeMenuOrder(baseOrder: ModuleKey[], extraOrder: ModuleKey[]) {
  return [...baseOrder, ...extraOrder].filter(
    (moduleId, index, order) => order.indexOf(moduleId) === index
  );
}
