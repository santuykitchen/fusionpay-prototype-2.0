import type { ReactNode } from "react";

import type { ModuleKey } from "@fusionpay/feature-config";
import type { BrandId } from "@fusionpay/types";

export interface RuntimeActions {
  logoutToLogin(): Promise<void>;
  safeSwitchBrand(brandId: BrandId, redirectTo?: string): Promise<void>;
}

export interface RuntimeExtensionContribution {
  homeCards?: ReactNode[];
  id: string;
  profileSections?: ReactNode[];
}

export interface ModuleContribution {
  id: ModuleKey;
  label: string;
  packageName: string;
  renderCard(): ReactNode;
}
