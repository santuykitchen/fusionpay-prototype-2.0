import type { PropsWithChildren } from "react";

import type { StorageDriver } from "@fusionpay/storage";
import type { BrandId } from "@fusionpay/types";

export type BrandMode = "fusionpay" | "cobrand" | "whitelabel";

export type BrandRuntimeMode = "selectable" | "fixed";

export interface BrandAssets {
  mark: string;
  wordmark: string;
  logoUri?: string;
}

export interface BrandThemeReference {
  themeId: string;
  tokens: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    mutedText: string;
    border: string;
  };
}

export interface BrandConfig {
  id: BrandId;
  tenantId: string;
  mode: BrandMode;
  name: string;
  displayName: string;
  assets: BrandAssets;
  support: {
    name: string;
    email: string;
    url?: string;
  };
  legal: {
    legalName: string;
    termsUrl: string;
    privacyUrl: string;
    footer: string;
  };
  theme: BrandThemeReference;
}

export interface BrandProviderProps extends PropsWithChildren {
  availableBrandIds?: BrandId[];
  fixedBrandId?: BrandId;
  initialBrandId: BrandId;
  runtimeMode: BrandRuntimeMode;
  storage?: StorageDriver;
}

export interface BrandContextValue {
  availableBrands: BrandConfig[];
  brand: BrandConfig;
  isLoading: boolean;
  isSelectable: boolean;
  runtimeMode: BrandRuntimeMode;
  selectBrand(brandId: BrandId): Promise<BrandConfig>;
  storage: StorageDriver;
}
