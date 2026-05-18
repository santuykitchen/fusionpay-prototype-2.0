import type { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Client A Wallet",
  slug: "client-a-wallet",
  scheme: "clientawallet",
  version: "0.1.0",
  orientation: "portrait",
  userInterfaceStyle: "automatic",
  plugins: ["expo-router"],
  experiments: {
    typedRoutes: true
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.clienta.wallet"
  },
  android: {
    package: "com.clienta.wallet"
  },
  web: {
    bundler: "metro",
    output: "static"
  },
  extra: {
    distribution: "white-label",
    brandId: "client-a",
    clientId: "client-a"
  }
});
