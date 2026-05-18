import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { useAuth } from "@fusionpay/auth";
import { useBrand } from "@fusionpay/brand";
import { useRuntimeActions } from "@fusionpay/runtime";
import { useTheme } from "@fusionpay/theme";
import type { BrandId } from "@fusionpay/types";
import { AppText, ScreenFrame } from "@fusionpay/ui";

import { PrimaryAction } from "../components/primary-action";
import { SplashScreen } from "./splash.screen";

export function BrandSelectorScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const {
    availableBrands,
    brand,
    isLoading,
    isSelectable,
    selectBrand
  } = useBrand();
  const { safeSwitchBrand } = useRuntimeActions();
  const { theme } = useTheme();
  const [isApplying, setIsApplying] = useState(false);

  useEffect(() => {
    if (!isLoading && !isSelectable) {
      router.replace("/login");
    }
  }, [isLoading, isSelectable, router]);

  async function handleSelectBrand(nextBrandId: BrandId) {
    if (nextBrandId === brand.id || isApplying) {
      return;
    }

    setIsApplying(true);

    if (isAuthenticated) {
      await safeSwitchBrand(nextBrandId, "/login");
    } else {
      await selectBrand(nextBrandId);
    }

    setIsApplying(false);
  }

  if (isLoading || !isSelectable) {
    return <SplashScreen />;
  }

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <ScrollView contentContainerStyle={styles.screenContent}>
        <View style={styles.pageHeader}>
          <AppText color={theme.colors.text} variant="title">
            Choose wallet brand
          </AppText>
          <AppText color={theme.colors.mutedText}>
            This selection happens before login and controls theme, support,
            legal copy, tenant scope, and feature configuration.
          </AppText>
        </View>

        <View style={styles.brandGrid}>
          {availableBrands.map((item) => {
            const isActive = item.id === brand.id;

            return (
              <Pressable
                disabled={isApplying}
                key={item.id}
                onPress={() => void handleSelectBrand(item.id)}
                style={[
                  styles.brandOption,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: isActive
                      ? theme.colors.primary
                      : theme.colors.border
                  }
                ]}
              >
                <View
                  style={[
                    styles.optionMark,
                    { backgroundColor: item.theme.tokens.primary }
                  ]}
                >
                  <AppText color="#FFFFFF" style={styles.optionMarkText}>
                    {item.assets.mark}
                  </AppText>
                </View>
                <View style={styles.optionBody}>
                  <AppText color={theme.colors.text}>{item.displayName}</AppText>
                  <AppText color={theme.colors.mutedText} variant="caption">
                    {item.mode} | {item.tenantId}
                  </AppText>
                </View>
                {isActive ? (
                  <AppText color={theme.colors.primary} variant="caption">
                    Selected
                  </AppText>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        <PrimaryAction
          label="Continue to login"
          onPress={() => router.push("/login")}
        />
      </ScrollView>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    alignSelf: "center",
    gap: 20,
    maxWidth: 720,
    paddingBottom: 32,
    width: "100%"
  },
  pageHeader: {
    gap: 8
  },
  brandGrid: {
    gap: 12
  },
  brandOption: {
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    minHeight: 78,
    padding: 14
  },
  optionMark: {
    alignItems: "center",
    borderRadius: 8,
    height: 48,
    justifyContent: "center",
    width: 48
  },
  optionMarkText: {
    fontWeight: "800"
  },
  optionBody: {
    flex: 1,
    gap: 2,
    minWidth: 0
  }
});
