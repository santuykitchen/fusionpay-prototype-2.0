import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

import { useBrand } from "@fusionpay/brand";
import { useTheme } from "@fusionpay/theme";
import { AppText, ScreenFrame } from "@fusionpay/ui";

import { useAuth } from "../hooks/use-auth";

export function LoginScreen() {
  const router = useRouter();
  const { brand } = useBrand();
  const { isAuthenticated, isRestoring, login } = useAuth();
  const { theme } = useTheme();
  const [displayName, setDisplayName] = useState("Ari Prototype");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isRestoring && isAuthenticated) {
      router.replace("/home");
    }
  }, [isAuthenticated, isRestoring, router]);

  async function handleLogin() {
    setIsSubmitting(true);
    await login({ displayName });
    setIsSubmitting(false);
    router.replace("/home");
  }

  return (
    <ScreenFrame backgroundColor={theme.colors.background}>
      <View style={styles.loginWrap}>
        <View
          style={[
            styles.loginCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.lg
            }
          ]}
        >
          <View style={styles.brandRow}>
            <View
              style={[
                styles.brandMark,
                {
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.radius.md
                }
              ]}
            >
              <AppText color="#FFFFFF" style={styles.brandMarkText}>
                {brand.assets.mark}
              </AppText>
            </View>
            <View style={styles.brandCopy}>
              <AppText color={theme.colors.text} variant="title">
                Sign in
              </AppText>
              <AppText color={theme.colors.mutedText}>
                Continue to {brand.displayName}
              </AppText>
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <AppText color={theme.colors.mutedText} variant="caption">
              Mock user
            </AppText>
            <TextInput
              onChangeText={setDisplayName}
              placeholder="Display name"
              placeholderTextColor={theme.colors.mutedText}
              style={[
                styles.input,
                {
                  borderColor: theme.colors.border,
                  color: theme.colors.text
                }
              ]}
              value={displayName}
            />
          </View>

          <Pressable
            disabled={isSubmitting}
            onPress={() => void handleLogin()}
            style={[
              styles.loginButton,
              {
                backgroundColor: theme.colors.primary,
                borderRadius: theme.radius.md,
                opacity: isSubmitting ? 0.72 : 1
              }
            ]}
          >
            <AppText color="#FFFFFF" style={styles.loginButtonText}>
              {isSubmitting ? "Signing in..." : "Login with mock session"}
            </AppText>
          </Pressable>

          <AppText color={theme.colors.mutedText} variant="caption">
            Session data is mocked and scoped to {brand.tenantId}/{brand.id}.
          </AppText>
        </View>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  loginWrap: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    width: "100%"
  },
  loginCard: {
    borderWidth: StyleSheet.hairlineWidth,
    gap: 20,
    maxWidth: 420,
    padding: 20,
    width: "100%"
  },
  brandRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 14
  },
  brandMark: {
    alignItems: "center",
    height: 56,
    justifyContent: "center",
    width: 56
  },
  brandMarkText: {
    fontWeight: "800"
  },
  brandCopy: {
    flex: 1,
    gap: 2
  },
  fieldGroup: {
    gap: 8
  },
  input: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 12
  },
  loginButton: {
    alignItems: "center",
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  loginButtonText: {
    fontWeight: "800"
  }
});
