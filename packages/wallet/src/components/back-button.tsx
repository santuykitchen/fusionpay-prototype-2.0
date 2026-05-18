import { useRouter } from "expo-router";
import { Pressable, StyleSheet } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText } from "@fusionpay/ui";

export function BackButton() {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <Pressable onPress={() => router.back()} style={styles.backButton}>
      <AppText color={theme.colors.primary}>Back</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 6
  }
});
