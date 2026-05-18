import type { FusionPayAppConfig } from "@fusionpay/app-shell";

export const appRuntimeConfig = {
  availableBrandIds: ["fusionpay", "fusionpay-plus"],
  initialBrandId: "fusionpay",
  runtimeMode: "selectable"
} satisfies FusionPayAppConfig;
