import { Pressable, StyleSheet } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText } from "@fusionpay/ui";

export function ActionTile({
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
        styles.actionTile,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md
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
  actionTile: {
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    flex: 1,
    minHeight: 48,
    minWidth: 110,
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 12
  },
  actionText: {
    fontWeight: "800"
  }
});
