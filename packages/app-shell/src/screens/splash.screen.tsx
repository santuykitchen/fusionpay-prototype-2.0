import { StyleSheet, View } from "react-native";

import { useBrand } from "@fusionpay/brand";
import { useTheme } from "@fusionpay/theme";
import { AppText, ScreenFrame } from "@fusionpay/ui";

export function SplashScreen() {
  const { brand } = useBrand();
  const { theme } = useTheme();

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <View style={styles.splash}>
        <View
          style={[
            styles.splashMark,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.radius.lg
            }
          ]}
        >
          <AppText color="#FFFFFF" variant="title">
            {brand.assets.mark}
          </AppText>
        </View>
        <AppText color={theme.colors.text} variant="title">
          {brand.displayName}
        </AppText>
        <AppText color={theme.colors.mutedText}>
          Preparing your wallet runtime...
        </AppText>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  splash: {
    alignItems: "center",
    flex: 1,
    gap: 12,
    justifyContent: "center"
  },
  splashMark: {
    alignItems: "center",
    height: 80,
    justifyContent: "center",
    width: 80
  }
});
