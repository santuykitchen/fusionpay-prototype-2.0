import type { BrandId } from "@fusionpay/types";

import type { BrandConfig } from "../models/brand.model";

export const fusionPayBrand: BrandConfig = {
  id: "fusionpay",
  tenantId: "fusionpay",
  mode: "fusionpay",
  name: "fusionpay",
  displayName: "FusionPay",
  assets: {
    mark: "FP",
    wordmark: "FusionPay"
  },
  support: {
    name: "FusionPay Support",
    email: "support@fusionpay.example",
    url: "https://support.fusionpay.example"
  },
  legal: {
    legalName: "FusionPay",
    termsUrl: "https://fusionpay.example/terms",
    privacyUrl: "https://fusionpay.example/privacy",
    footer: "FusionPay wallet services"
  },
  theme: {
    themeId: "fusionpay-default",
    tokens: {
      primary: "#115E59",
      secondary: "#1D4ED8",
      accent: "#F59E0B",
      background: "#F8FAFC",
      surface: "#FFFFFF",
      text: "#0F172A",
      mutedText: "#475569",
      border: "#CBD5E1"
    }
  }
};

export const fusionPayCoBrand: BrandConfig = {
  id: "fusionpay-plus",
  tenantId: "partner-plus",
  mode: "cobrand",
  name: "fusionpay-plus",
  displayName: "FusionPay Plus",
  assets: {
    mark: "F+",
    wordmark: "FusionPay Plus"
  },
  support: {
    name: "FusionPay Plus Care",
    email: "support.plus@fusionpay.example"
  },
  legal: {
    legalName: "Partner Plus",
    termsUrl: "https://fusionpay.example/plus/terms",
    privacyUrl: "https://fusionpay.example/plus/privacy",
    footer: "FusionPay Plus co-brand wallet services"
  },
  theme: {
    themeId: "fusionpay-plus",
    tokens: {
      primary: "#1D4ED8",
      secondary: "#0F766E",
      accent: "#E11D48",
      background: "#F8FAFC",
      surface: "#FFFFFF",
      text: "#0F172A",
      mutedText: "#475569",
      border: "#CBD5E1"
    }
  }
};

export const clientABrand: BrandConfig = {
  id: "client-a",
  tenantId: "client-a",
  mode: "whitelabel",
  name: "client-a-wallet",
  displayName: "Client A Wallet",
  assets: {
    mark: "CA",
    wordmark: "Client A Wallet"
  },
  support: {
    name: "Client A Support",
    email: "wallet-support@client-a.example"
  },
  legal: {
    legalName: "Client A",
    termsUrl: "https://client-a.example/wallet/terms",
    privacyUrl: "https://client-a.example/wallet/privacy",
    footer: "Client A digital wallet services"
  },
  theme: {
    themeId: "client-a",
    tokens: {
      primary: "#7C2D12",
      secondary: "#0F766E",
      accent: "#2563EB",
      background: "#FAFAF9",
      surface: "#FFFFFF",
      text: "#1C1917",
      mutedText: "#57534E",
      border: "#D6D3D1"
    }
  }
};

export const brandRegistry: Record<string, BrandConfig> = {
  [fusionPayBrand.id]: fusionPayBrand,
  [fusionPayCoBrand.id]: fusionPayCoBrand,
  [clientABrand.id]: clientABrand
};

export function getBrandConfig(brandId: BrandId): BrandConfig {
  return brandRegistry[brandId] ?? fusionPayBrand;
}

export function getAvailableBrands(brandIds?: BrandId[]): BrandConfig[] {
  const ids = brandIds ?? (Object.keys(brandRegistry) as BrandId[]);
  return ids.map(getBrandConfig);
}
