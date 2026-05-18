import { ProtectedRoute } from "@fusionpay/app-shell";
import { ReceiveScreen } from "@fusionpay/wallet";

export default function ReceiveRoute() {
  return (
    <ProtectedRoute>
      <ReceiveScreen />
    </ProtectedRoute>
  );
}
