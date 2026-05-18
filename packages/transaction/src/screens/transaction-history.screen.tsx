import { ScrollView, StyleSheet, View } from "react-native";

import { useBrand } from "@fusionpay/brand";
import { useTheme } from "@fusionpay/theme";
import { AppText, ScreenFrame } from "@fusionpay/ui";

import { getMockTransactionsForBrand } from "../data/mock-transaction.data";

export function TransactionHistoryScreen() {
  const { brand } = useBrand();
  const { theme } = useTheme();
  const transactions = getMockTransactionsForBrand();

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <AppText color={theme.colors.text} variant="title">
            Transactions
          </AppText>
          <AppText color={theme.colors.mutedText}>
            Mock history for {brand.displayName}
          </AppText>
        </View>

        <View style={styles.list}>
          {transactions.map((transaction) => (
            <View
              key={transaction.id}
              style={[
                styles.item,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radius.md
                }
              ]}
            >
              <View style={styles.itemMain}>
                <AppText color={theme.colors.text}>{transaction.title}</AppText>
                <AppText color={theme.colors.mutedText} variant="caption">
                  {transaction.timestamp} | {transaction.status}
                </AppText>
              </View>
              <View style={styles.amount}>
                <AppText
                  color={
                    transaction.direction === "in"
                      ? theme.colors.success
                      : theme.colors.text
                  }
                >
                  {transaction.direction === "in" ? "+" : "-"}
                  {transaction.amount} {transaction.assetSymbol}
                </AppText>
                <AppText color={theme.colors.mutedText} variant="caption">
                  {transaction.valueUsd}
                </AppText>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  content: {
    alignSelf: "center",
    gap: 18,
    maxWidth: 880,
    paddingBottom: 32,
    width: "100%"
  },
  header: {
    gap: 6
  },
  list: {
    gap: 10
  },
  item: {
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    minHeight: 68,
    padding: 14
  },
  itemMain: {
    flex: 1,
    gap: 4,
    minWidth: 0
  },
  amount: {
    alignItems: "flex-end",
    flexShrink: 0,
    marginLeft: "auto",
    gap: 4
  }
});
