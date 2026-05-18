import { FusionPayApp } from "@fusionpay/app-shell";
import { defaultModuleContributions } from "@fusionpay/module-registry";

import { appRuntimeConfig } from "../src/app-profile";

export default function RootLayout() {
  return (
    <FusionPayApp
      config={appRuntimeConfig}
      moduleContributions={defaultModuleContributions}
    />
  );
}
