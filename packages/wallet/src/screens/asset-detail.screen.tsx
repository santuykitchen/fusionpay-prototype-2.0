import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText, ScreenFrame } from "@fusionpay/ui";

import { ActionTile } from "../components/action-tile";
import { BackButton } from "../components/back-button";
import { mockAssets } from "../data/mock-wallet.data";

export function AssetDetailScreen() {
  const router = useRouter();
  const { assetId } = useLocalSearchParams<{ assetId?: string }>();
  const { theme } = useTheme();
  const asset = mockAssets.find((item) => item.id === assetId) ?? mockAssets[0];

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <ScrollView contentContainerStyle={styles.content}>
        <BackButton />
        <View
          style={[
            styles.detailCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.lg
            }
          ]}
        >
          <View
            style={[
              styles.detailIcon,
              { backgroundColor: asset.color, borderRadius: theme.radius.lg }
            ]}
          >
            <AppText color="#FFFFFF" variant="title">
              {asset.symbol.slice(0, 1)}
            </AppText>
          </View>
          <View style={styles.detailCopy}>
            <AppText color={theme.colors.text} variant="title">
              {asset.name}
            </AppText>
            <AppText color={theme.colors.mutedText}>{asset.network}</AppText>
          </View>
          <View style={styles.balanceBlock}>
            <AppText color={theme.colors.mutedText}>Balance</AppText>
            <AppText color={theme.colors.text} variant="title">
              {asset.balance} {asset.symbol}
            </AppText>
            <AppText color={theme.colors.mutedText}>{asset.fiatValue}</AppText>
          </View>
        </View>

        <View style={styles.quickActions}>
          <ActionTile
            label="Send"
            onPress={() =>
              router.push({ pathname: "/send", params: { assetId: asset.id } })
            }
          />
          <ActionTile
            label="Receive"
            onPress={() =>
              router.push({
                pathname: "/receive",
                params: { assetId: asset.id }
              })
            }
          />
        </View>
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
  detailCard: {
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    gap: 16,
    padding: 22
  },
  detailIcon: {
    alignItems: "center",
    height: 82,
    justifyContent: "center",
    width: 82
  },
  detailCopy: {
    alignItems: "center",
    gap: 4
  },
  balanceBlock: {
    alignItems: "center",
    gap: 6
  },
  quickActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  }
});
