import { ProtectedRoute } from "@fusionpay/app-shell";
import { SendScreen } from "@fusionpay/wallet";

export default function SendRoute() {
  return (
    <ProtectedRoute>
      <SendScreen />
    </ProtectedRoute>
  );
}
