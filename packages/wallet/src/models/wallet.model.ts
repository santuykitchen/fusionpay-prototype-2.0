import type { CapabilityDescriptor } from "@fusionpay/types";

export interface WalletAsset {
  balance: string;
  color: string;
  fiatValue: string;
  id: string;
  name: string;
  network: string;
  symbol: string;
}

export interface WalletSummary {
  balanceUsd: string;
  changeLabel: string;
}

export const walletDomain: CapabilityDescriptor = {
  id: "wallet",
  label: "Wallet",
  packageName: "@fusionpay/wallet"
};
