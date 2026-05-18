import type { TransactionSummary } from "../models/transaction.model";

export const mockTransactions: TransactionSummary[] = [
  {
    amount: "0.0842",
    assetSymbol: "ETH",
    direction: "in",
    id: "tx-1001",
    status: "completed",
    timestamp: "Today, 09:42",
    title: "Received from 0x7b...91f",
    valueUsd: "$288.20"
  },
  {
    amount: "125.00",
    assetSymbol: "USDC",
    direction: "out",
    id: "tx-1002",
    status: "completed",
    timestamp: "Yesterday, 18:20",
    title: "Sent to Treasury wallet",
    valueUsd: "$125.00"
  },
  {
    amount: "0.012",
    assetSymbol: "BTC",
    direction: "out",
    id: "tx-1003",
    status: "pending",
    timestamp: "May 10, 14:05",
    title: "Network confirmation pending",
    valueUsd: "$1,246.80"
  },
  {
    amount: "38.50",
    assetSymbol: "FUS",
    direction: "in",
    id: "tx-1004",
    status: "completed",
    timestamp: "May 8, 11:17",
    title: "Rewards settlement",
    valueUsd: "$38.50"
  }
];

export function getMockTransactionsForBrand() {
  return mockTransactions;
}
