import type { CapabilityDescriptor } from "@fusionpay/types";

export interface TransactionSummary {
  amount: string;
  assetSymbol: string;
  direction: "in" | "out";
  id: string;
  status: "pending" | "completed" | "failed";
  timestamp: string;
  title: string;
  valueUsd: string;
}

export const transactionDomain: CapabilityDescriptor = {
  id: "transactions",
  label: "Transactions",
  packageName: "@fusionpay/transaction"
};
