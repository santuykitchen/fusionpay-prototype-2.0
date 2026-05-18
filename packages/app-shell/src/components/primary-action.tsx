import { Pressable, StyleSheet } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText } from "@fusionpay/ui";

export function PrimaryAction({
  label,
  onPress
}: {
  label: string;
  onPress(): void;
}) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.primaryAction,
        {
          backgroundColor: theme.colors.primary,
          borderRadius: theme.radius.md
        }
      ]}
    >
      <AppText color="#FFFFFF" style={styles.primaryActionText}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  primaryAction: {
    alignItems: "center",
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: 18,
    paddingVertical: 12
  },
  primaryActionText: {
    fontWeight: "800"
  }
});
