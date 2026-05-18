import { ProtectedRoute } from "@fusionpay/app-shell";
import { WalletHomeScreen } from "@fusionpay/wallet";

export default function HomeRoute() {
  return (
    <ProtectedRoute>
      <WalletHomeScreen />
    </ProtectedRoute>
  );
}
