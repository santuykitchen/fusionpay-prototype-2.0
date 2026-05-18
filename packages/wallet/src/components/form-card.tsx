import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { useTheme } from "@fusionpay/theme";

export function FormCard({ children }: { children: ReactNode }) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.formCard,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.lg
        }
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  formCard: {
    borderWidth: StyleSheet.hairlineWidth,
    gap: 16,
    padding: 18
  }
});
