import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText } from "@fusionpay/ui";

export function Section({
  children,
  title
}: {
  children: ReactNode;
  title: string;
}) {
  const { theme } = useTheme();

  return (
    <View style={styles.section}>
      <AppText color={theme.colors.text} style={styles.sectionTitle}>
        {title}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 10
  },
  sectionTitle: {
    fontWeight: "800"
  }
});
