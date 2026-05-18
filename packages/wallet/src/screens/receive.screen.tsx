import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

import { useBrand } from "@fusionpay/brand";
import { useTheme } from "@fusionpay/theme";
import { AppText, ScreenFrame } from "@fusionpay/ui";

import { BackButton } from "../components/back-button";
import { FormCard } from "../components/form-card";
import { mockAssets } from "../data/mock-wallet.data";

export function ReceiveScreen() {
  const { assetId } = useLocalSearchParams<{ assetId?: string }>();
  const { brand } = useBrand();
  const { theme } = useTheme();
  const asset = mockAssets.find((item) => item.id === assetId) ?? mockAssets[0];
  const address = `fp_${brand.tenantId}_${asset.symbol.toLowerCase()}_8x91`;

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <ScrollView contentContainerStyle={styles.content}>
        <BackButton />
        <View style={styles.header}>
          <AppText color={theme.colors.text} variant="title">
            Receive {asset.symbol}
          </AppText>
          <AppText color={theme.colors.mutedText}>
            Share this mocked receive address for {brand.displayName}.
          </AppText>
        </View>

        <FormCard>
          <View
            style={[
              styles.qrBox,
              {
                borderColor: theme.colors.border,
                borderRadius: theme.radius.lg
              }
            ]}
          >
            <AppText color={theme.colors.primary} variant="title">
              {brand.assets.mark}
            </AppText>
            <AppText color={theme.colors.mutedText} variant="caption">
              Mock QR
            </AppText>
          </View>
          <AppText color={theme.colors.mutedText} variant="caption">
            Address
          </AppText>
          <AppText color={theme.colors.text}>{address}</AppText>
        </FormCard>
      </ScrollView>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  content: {
    alignSelf: "center",
    gap: 18,
    maxWidth: 920,
    paddingBottom: 36,
    width: "100%"
  },
  header: {
    alignItems: "center",
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16
  },
  qrBox: {
    alignItems: "center",
    alignSelf: "center",
    borderWidth: StyleSheet.hairlineWidth,
    height: 180,
    justifyContent: "center",
    width: 180
  }
});
