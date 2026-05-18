import { ProtectedRoute } from "@fusionpay/app-shell";
import { TransactionHistoryScreen } from "@fusionpay/transaction";

export default function TransactionsRoute() {
  return (
    <ProtectedRoute>
      <TransactionHistoryScreen />
    </ProtectedRoute>
  );
}
