import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText } from "@fusionpay/ui";

export function Panel({
  children,
  title
}: {
  children: ReactNode;
  title: string;
}) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.panel,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md
        }
      ]}
    >
      <AppText color={theme.colors.mutedText} variant="caption">
        {title}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderWidth: StyleSheet.hairlineWidth,
    gap: 8,
    padding: 14
  }
});
