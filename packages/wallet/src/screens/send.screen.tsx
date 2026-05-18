import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { useTheme } from "@fusionpay/theme";
import { AppText, ScreenFrame } from "@fusionpay/ui";

import { ActionTile } from "../components/action-tile";
import { BackButton } from "../components/back-button";
import { Field } from "../components/field";
import { FormCard } from "../components/form-card";
import { mockAssets } from "../data/mock-wallet.data";

export function SendScreen() {
  const { assetId } = useLocalSearchParams<{ assetId?: string }>();
  const { theme } = useTheme();
  const asset = mockAssets.find((item) => item.id === assetId) ?? mockAssets[0];
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("0x742d...44e");

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <ScrollView contentContainerStyle={styles.content}>
        <BackButton />
        <View style={styles.header}>
          <AppText color={theme.colors.text} variant="title">
            Send {asset.symbol}
          </AppText>
          <AppText color={theme.colors.mutedText}>
            Mock transfer form. No transaction is submitted.
          </AppText>
        </View>

        <FormCard>
          <Field
            label="Recipient"
            onChangeText={setRecipient}
            value={recipient}
          />
          <Field
            label="Amount"
            onChangeText={setAmount}
            placeholder="0.00"
            value={amount}
          />
          <AppText color={theme.colors.mutedText} variant="caption">
            Available: {asset.balance} {asset.symbol}
          </AppText>
          <ActionTile label="Preview mock transfer" onPress={() => undefined} />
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
  }
});
