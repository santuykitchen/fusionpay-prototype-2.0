import type { PropsWithChildren } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type TextStyle,
  useWindowDimensions,
  View,
  type ViewStyle
} from "react-native";

export interface ScreenFrameProps extends PropsWithChildren {
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function ScreenFrame({
  backgroundColor = "#FFFFFF",
  children,
  style
}: ScreenFrameProps) {
  const { width } = useWindowDimensions();
  const horizontalPadding = width < 480 ? 16 : width < 900 ? 24 : 32;

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor, paddingHorizontal: horizontalPadding },
        style
      ]}
    >
      {children}
    </View>
  );
}

export interface AppTextProps extends PropsWithChildren {
  color?: string;
  style?: StyleProp<TextStyle>;
  variant?: "title" | "body" | "caption";
}

export function AppText({
  children,
  color = "#0F172A",
  style,
  variant = "body"
}: AppTextProps) {
  return (
    <Text style={[styles.text, styles[variant], { color }, style]}>
      {children}
    </Text>
  );
}

export interface AppCardProps extends PropsWithChildren {
  backgroundColor?: string;
  borderColor?: string;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}

export function AppCard({
  backgroundColor = "#FFFFFF",
  borderColor = "#CBD5E1",
  children,
  radius = 8,
  style
}: AppCardProps) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor, borderColor, borderRadius: radius },
        style
      ]}
    >
      {children}
    </View>
  );
}

export interface AppButtonProps {
  backgroundColor?: string;
  borderColor?: string;
  color?: string;
  disabled?: boolean;
  label: string;
  onPress(event: GestureResponderEvent): void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export function AppButton({
  backgroundColor = "#FFFFFF",
  borderColor = "#CBD5E1",
  color = "#0F172A",
  disabled = false,
  label,
  onPress,
  style,
  textStyle
}: AppButtonProps) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor,
          borderColor,
          opacity: disabled ? 0.55 : 1
        },
        style
      ]}
    >
      <AppText color={color} style={[styles.buttonText, textStyle]}>
        {label}
      </AppText>
    </Pressable>
  );
}

export interface ModulePlaceholderCardProps {
  description?: string;
  title: string;
}

export function ModulePlaceholderCard({
  description = "Prototype module placeholder.",
  title
}: ModulePlaceholderCardProps) {
  return (
    <View style={styles.modulePlaceholder}>
      <AppText style={styles.moduleTitle}>{title}</AppText>
      <AppText color="#64748B" variant="caption">
        {description}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingVertical: 24
  },
  text: {
    letterSpacing: 0
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 34
  },
  body: {
    fontSize: 16,
    lineHeight: 24
  },
  caption: {
    fontSize: 13,
    lineHeight: 18
  },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    gap: 10,
    padding: 14
  },
  button: {
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  buttonText: {
    fontWeight: "800",
    textAlign: "center"
  },
  modulePlaceholder: {
    gap: 4
  },
  moduleTitle: {
    fontWeight: "800"
  }
});
