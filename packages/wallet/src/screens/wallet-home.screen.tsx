import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { useBrand } from "@fusionpay/brand";
import {
  type ModuleVisibilityConfig,
  useFeatureConfig
} from "@fusionpay/feature-config";
import {
  type ModuleContribution,
  useModuleRegistry,
  useRuntimeExtensions
} from "@fusionpay/runtime";
import { useTheme } from "@fusionpay/theme";
import { getMockTransactionsForBrand } from "@fusionpay/transaction";
import { AppText, ScreenFrame } from "@fusionpay/ui";

import { ActionTile } from "../components/action-tile";
import { Section } from "../components/section";
import { mockAssets, mockWalletSummary } from "../data/mock-wallet.data";

interface MountedModule {
  contribution: ModuleContribution;
  module: ModuleVisibilityConfig;
}

export function WalletHomeScreen() {
  const router = useRouter();
  const { brand } = useBrand();
  const { enabledModules } = useFeatureConfig();
  const moduleRegistry = useModuleRegistry();
  const runtimeExtensions = useRuntimeExtensions();
  const { theme } = useTheme();
  const transactions = getMockTransactionsForBrand().slice(0, 3);
  const homeCards = runtimeExtensions.flatMap(
    (extension) => extension.homeCards ?? []
  );
  const moduleRegistryById = useMemo(
    () => new Map(moduleRegistry.map((module) => [module.id, module])),
    [moduleRegistry]
  );
  const mountedModules = enabledModules
    .map((module) => ({
      contribution: moduleRegistryById.get(module.id),
      module
    }))
    .filter(
      (item): item is MountedModule => Boolean(item.contribution)
    );

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <AppText color={theme.colors.mutedText}>Wallet</AppText>
            <AppText color={theme.colors.text} variant="title">
              {brand.displayName}
            </AppText>
          </View>
          <Pressable
            onPress={() => router.push("/profile")}
            style={[
              styles.avatar,
              {
                backgroundColor: theme.colors.primary,
                borderRadius: theme.radius.pill
              }
            ]}
          >
            <AppText color="#FFFFFF" style={styles.avatarText}>
              {brand.assets.mark}
            </AppText>
          </Pressable>
        </View>

        <View
          style={[
            styles.balanceCard,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.radius.lg
            }
          ]}
        >
          <AppText color="rgba(255,255,255,0.78)">Total balance</AppText>
          <AppText color="#FFFFFF" variant="title">
            {mockWalletSummary.balanceUsd}
          </AppText>
          <AppText color="rgba(255,255,255,0.82)">
            {mockWalletSummary.changeLabel}
          </AppText>
        </View>

        <View style={styles.quickActions}>
          <ActionTile label="Send" onPress={() => router.push("/send")} />
          <ActionTile label="Receive" onPress={() => router.push("/receive")} />
          <ActionTile
            label="History"
            onPress={() => router.push("/transactions")}
          />
        </View>

        {homeCards.length > 0 ? (
          <Section title="Client extension">
            {homeCards.map((card, index) => (
              <View key={index} style={styles.extensionCard}>
                {card}
              </View>
            ))}
          </Section>
        ) : null}

        <Section title="Assets">
          <View style={styles.list}>
            {mockAssets.map((asset) => (
              <Pressable
                key={asset.id}
                onPress={() =>
                  router.push({
                    pathname: "/asset/[assetId]",
                    params: { assetId: asset.id }
                  })
                }
                style={[
                  styles.assetRow,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.md
                  }
                ]}
              >
                <View
                  style={[
                    styles.assetIcon,
                    {
                      backgroundColor: asset.color,
                      borderRadius: theme.radius.md
                    }
                  ]}
                >
                  <AppText color="#FFFFFF" style={styles.assetIconText}>
                    {asset.symbol.slice(0, 1)}
                  </AppText>
                </View>
                <View style={styles.assetMain}>
                  <AppText color={theme.colors.text}>{asset.name}</AppText>
                  <AppText color={theme.colors.mutedText} variant="caption">
                    {asset.balance} {asset.symbol} | {asset.network}
                  </AppText>
                </View>
                <View style={styles.rowTrailing}>
                  <AppText color={theme.colors.text}>{asset.fiatValue}</AppText>
                </View>
              </Pressable>
            ))}
          </View>
        </Section>

        <Section title="Available modules">
          <View style={styles.moduleGrid}>
            {mountedModules.map(({ contribution, module }) => (
              <View
                key={module.id}
                style={[
                  styles.moduleCard,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.md
                  }
                ]}
              >
                {contribution.renderCard()}
              </View>
            ))}
          </View>
        </Section>

        <Section title="Recent activity">
          <View style={styles.list}>
            {transactions.map((transaction) => (
              <View
                key={transaction.id}
                style={[
                  styles.transactionRow,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.md
                  }
                ]}
              >
                <View style={styles.assetMain}>
                  <AppText color={theme.colors.text}>{transaction.title}</AppText>
                  <AppText color={theme.colors.mutedText} variant="caption">
                    {transaction.timestamp}
                  </AppText>
                </View>
                <View style={styles.rowTrailing}>
                  <AppText color={theme.colors.text}>
                    {transaction.direction === "in" ? "+" : "-"}
                    {transaction.amount} {transaction.assetSymbol}
                  </AppText>
                </View>
              </View>
            ))}
          </View>
        </Section>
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
  avatar: {
    alignItems: "center",
    height: 44,
    justifyContent: "center",
    width: 44
  },
  avatarText: {
    fontWeight: "800"
  },
  balanceCard: {
    gap: 8,
    padding: 22
  },
  quickActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  extensionCard: {
    paddingVertical: 4
  },
  list: {
    gap: 10
  },
  assetRow: {
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    minHeight: 72,
    padding: 14
  },
  assetIcon: {
    alignItems: "center",
    height: 42,
    justifyContent: "center",
    width: 42
  },
  assetIconText: {
    fontWeight: "800"
  },
  assetMain: {
    flex: 1,
    gap: 3,
    minWidth: 0
  },
  rowTrailing: {
    alignItems: "flex-end",
    flexShrink: 0,
    marginLeft: "auto"
  },
  moduleGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  moduleCard: {
    borderWidth: StyleSheet.hairlineWidth,
    flexBasis: 180,
    flexGrow: 1,
    padding: 14
  },
  transactionRow: {
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    minHeight: 64,
    padding: 14
  }
});
