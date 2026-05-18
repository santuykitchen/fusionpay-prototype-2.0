import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider } from "@fusionpay/auth";
import { BrandProvider } from "@fusionpay/brand";
import { FeatureConfigProvider } from "@fusionpay/feature-config";
import {
  ModuleRegistryProvider,
  RuntimeExtensionsProvider
} from "@fusionpay/runtime";
import { defaultStorageDriver } from "@fusionpay/storage";
import { ThemeProvider } from "@fusionpay/theme";

import { RuntimeActionsBridge } from "../providers/runtime-actions-bridge";
import { RuntimeRouterFrame } from "./runtime-router-frame";
import type { FusionPayAppProps } from "../types/app-shell.types";

export function FusionPayApp({
  config,
  featureExtensions = [],
  moduleContributions = [],
  runtimeExtensions = []
}: FusionPayAppProps) {
  return (
    <SafeAreaProvider>
      <BrandProvider storage={defaultStorageDriver} {...config}>
        <ThemeProvider>
          <FeatureConfigProvider extensions={featureExtensions}>
            <AuthProvider storage={defaultStorageDriver}>
              <RuntimeActionsBridge>
                <RuntimeExtensionsProvider extensions={runtimeExtensions}>
                  <ModuleRegistryProvider modules={moduleContributions}>
                    <RuntimeRouterFrame />
                  </ModuleRegistryProvider>
                </RuntimeExtensionsProvider>
              </RuntimeActionsBridge>
            </AuthProvider>
          </FeatureConfigProvider>
        </ThemeProvider>
      </BrandProvider>
    </SafeAreaProvider>
  );
}
