import { FusionPayApp } from "@fusionpay/app-shell";
import {
  clientAExtension,
  clientAModuleContributions,
  clientARuntimeExtension
} from "@fusionpay/extension-client-a";
import { defaultModuleContributions } from "@fusionpay/module-registry";

import { appRuntimeConfig } from "../src/app-profile";

export default function RootLayout() {
  return (
    <FusionPayApp
      config={appRuntimeConfig}
      featureExtensions={[clientAExtension]}
      moduleContributions={[
        ...defaultModuleContributions,
        ...clientAModuleContributions
      ]}
      runtimeExtensions={[clientARuntimeExtension]}
    />
  );
}
