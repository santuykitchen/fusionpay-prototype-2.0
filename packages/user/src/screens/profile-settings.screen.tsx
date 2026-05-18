import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { useAuth } from "@fusionpay/auth";
import { useBrand } from "@fusionpay/brand";
import { useFeatureConfig } from "@fusionpay/feature-config";
import { useRuntimeActions, useRuntimeExtensions } from "@fusionpay/runtime";
import { useTheme } from "@fusionpay/theme";
import type { BrandId } from "@fusionpay/types";
import { AppText, ScreenFrame } from "@fusionpay/ui";

import { Panel } from "../components/panel";
import { SecondaryAction } from "../components/secondary-action";
import { mockUserProfile } from "../data/mock-user.data";

export function ProfileSettingsScreen() {
  const { logoutToLogin, safeSwitchBrand } = useRuntimeActions();
  const runtimeExtensions = useRuntimeExtensions();
  const { session } = useAuth();
  const {
    availableBrands,
    brand,
    isSelectable,
    runtimeMode
  } = useBrand();
  const { enabledModules } = useFeatureConfig();
  const { theme } = useTheme();
  const [isSwitching, setIsSwitching] = useState(false);
  const profileSections = runtimeExtensions.flatMap(
    (extension) => extension.profileSections ?? []
  );

  async function handleSwitchBrand(brandId: BrandId) {
    if (brandId === brand.id || isSwitching) {
      return;
    }

    setIsSwitching(true);
    await safeSwitchBrand(brandId, "/login");
    setIsSwitching(false);
  }

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View
            style={[
              styles.avatar,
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
          <View style={styles.headerCopy}>
            <AppText color={theme.colors.text} variant="title">
              Profile
            </AppText>
            <AppText color={theme.colors.mutedText}>
              {brand.displayName} settings
            </AppText>
          </View>
        </View>

        <Panel title="Mock user">
          <AppText color={theme.colors.text}>
            {session?.userId ?? mockUserProfile.displayName}
          </AppText>
          <AppText color={theme.colors.mutedText} variant="caption">
            {mockUserProfile.email} | {mockUserProfile.riskTier}
          </AppText>
        </Panel>

        <Panel title="Brand runtime">
          <AppText color={theme.colors.text}>{brand.displayName}</AppText>
          <AppText color={theme.colors.mutedText} variant="caption">
            {runtimeMode} | tenant {brand.tenantId}
          </AppText>
          <AppText color={theme.colors.mutedText} variant="caption">
            {brand.support.name}: {brand.support.email}
          </AppText>
        </Panel>

        <Panel title="Enabled modules">
          <AppText color={theme.colors.text}>
            {enabledModules.map((module) => module.label).join(" / ")}
          </AppText>
        </Panel>

        {profileSections.length > 0 ? (
          <Panel title="Extension">
            {profileSections.map((section, index) => (
              <View key={index}>{section}</View>
            ))}
          </Panel>
        ) : null}

        {isSelectable ? (
          <Panel title="Switch brand">
            <AppText color={theme.colors.mutedText} variant="caption">
              Switching brand logs out and clears the current brand scope.
            </AppText>
            <View style={styles.brandButtons}>
              {availableBrands.map((item) => (
                <SecondaryAction
                  disabled={isSwitching || item.id === brand.id}
                  key={item.id}
                  label={item.displayName}
                  onPress={() => void handleSwitchBrand(item.id)}
                />
              ))}
            </View>
          </Panel>
        ) : null}

        <SecondaryAction label="Logout" onPress={() => void logoutToLogin()} />
      </ScrollView>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  content: {
    alignSelf: "center",
    gap: 14,
    maxWidth: 840,
    paddingBottom: 36,
    width: "100%"
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14
  },
  avatar: {
    alignItems: "center",
    height: 64,
    justifyContent: "center",
    width: 64
  },
  headerCopy: {
    flex: 1,
    gap: 4
  },
  brandButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  }
});
