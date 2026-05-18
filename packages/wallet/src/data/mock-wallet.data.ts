import type { WalletAsset, WalletSummary } from "../models/wallet.model";

export const mockWalletSummary: WalletSummary = {
  balanceUsd: "$24,680.42",
  changeLabel: "+3.8% this week"
};

export const mockAssets: WalletAsset[] = [
  {
    balance: "1.842",
    color: "#627EEA",
    fiatValue: "$6,304.12",
    id: "eth",
    name: "Ethereum",
    network: "Ethereum",
    symbol: "ETH"
  },
  {
    balance: "0.215",
    color: "#F7931A",
    fiatValue: "$22,346.50",
    id: "btc",
    name: "Bitcoin",
    network: "Bitcoin",
    symbol: "BTC"
  },
  {
    balance: "2,450.00",
    color: "#2775CA",
    fiatValue: "$2,450.00",
    id: "usdc",
    name: "USD Coin",
    network: "Base",
    symbol: "USDC"
  },
  {
    balance: "840.00",
    color: "#115E59",
    fiatValue: "$840.00",
    id: "fus",
    name: "Fusion Credit",
    network: "FusionPay",
    symbol: "FUS"
  }
];
