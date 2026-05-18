import type { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "FusionPay",
  slug: "fusionpay",
  scheme: "fusionpay",
  version: "0.1.0",
  orientation: "portrait",
  userInterfaceStyle: "automatic",
  plugins: ["expo-router"],
  experiments: {
    typedRoutes: true
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.fusionpay.wallet"
  },
  android: {
    package: "com.fusionpay.wallet"
  },
  web: {
    bundler: "metro",
    output: "static"
  },
  extra: {
    distribution: "b2c",
    brandId: "fusionpay"
  }
});
