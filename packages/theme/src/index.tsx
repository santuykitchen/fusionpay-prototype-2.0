import {
  createContext,
  type PropsWithChildren,
  useContext,
  useMemo
} from "react";

import type { BrandConfig } from "@fusionpay/brand";
import { useBrand } from "@fusionpay/brand";

export interface ThemeTokens {
  colors: BrandConfig["theme"]["tokens"] & {
    success: string;
    warning: string;
    danger: string;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
    pill: number;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    titleSize: number;
    bodySize: number;
    captionSize: number;
  };
  statusBarStyle: "auto" | "dark" | "light";
}

export interface ThemeContextValue {
  theme: ThemeTokens;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function createThemeTokens(brand: BrandConfig): ThemeTokens {
  return {
    colors: {
      ...brand.theme.tokens,
      success: "#16A34A",
      warning: "#D97706",
      danger: "#DC2626"
    },
    radius: {
      sm: 6,
      md: 8,
      lg: 12,
      pill: 999
    },
    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32
    },
    typography: {
      titleSize: 28,
      bodySize: 16,
      captionSize: 13
    },
    statusBarStyle: "auto"
  };
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const { brand } = useBrand();
  const theme = useMemo(() => createThemeTokens(brand), [brand]);

  return (
    <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}

export const createAppTheme = createThemeTokens;
