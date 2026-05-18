import type { BrandRuntimeMode } from "@fusionpay/brand";
import type { FeatureConfigExtension } from "@fusionpay/feature-config";
import type {
  ModuleContribution,
  RuntimeExtensionContribution
} from "@fusionpay/runtime";
import type { BrandId } from "@fusionpay/types";

export interface FusionPayAppConfig {
  availableBrandIds?: BrandId[];
  fixedBrandId?: BrandId;
  initialBrandId: BrandId;
  runtimeMode: BrandRuntimeMode;
}

export interface FusionPayAppProps {
  config: FusionPayAppConfig;
  featureExtensions?: FeatureConfigExtension[];
  moduleContributions?: ModuleContribution[];
  runtimeExtensions?: RuntimeExtensionContribution[];
}
