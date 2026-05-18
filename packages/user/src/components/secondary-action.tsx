import { Pressable, StyleSheet } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText } from "@fusionpay/ui";

export function SecondaryAction({
  disabled = false,
  label,
  onPress
}: {
  disabled?: boolean;
  label: string;
  onPress(): void;
}) {
  const { theme } = useTheme();

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.action,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md,
          opacity: disabled ? 0.55 : 1
        }
      ]}
    >
      <AppText color={theme.colors.text} style={styles.actionText}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  action: {
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    minHeight: 46,
    justifyContent: "center",
    paddingHorizontal: 14,
    paddingVertical: 10
  },
  actionText: {
    fontWeight: "800"
  }
});
