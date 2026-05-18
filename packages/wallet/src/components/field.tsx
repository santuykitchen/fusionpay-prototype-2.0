import { StyleSheet, TextInput, View } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText } from "@fusionpay/ui";

export function Field({
  label,
  onChangeText,
  placeholder,
  value
}: {
  label: string;
  onChangeText(value: string): void;
  placeholder?: string;
  value: string;
}) {
  const { theme } = useTheme();

  return (
    <View style={styles.field}>
      <AppText color={theme.colors.mutedText} variant="caption">
        {label}
      </AppText>
      <TextInput
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.mutedText}
        style={[
          styles.input,
          {
            borderColor: theme.colors.border,
            color: theme.colors.text
          }
        ]}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8
  },
  input: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 12
  }
});
