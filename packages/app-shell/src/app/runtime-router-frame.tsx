import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { useTheme } from "@fusionpay/theme";

export function RuntimeRouterFrame() {
  const { theme } = useTheme();

  return (
    <>
      <StatusBar style={theme.statusBarStyle} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: theme.colors.background
          }
        }}
      />
    </>
  );
}
