import { ProtectedRoute } from "@fusionpay/app-shell";
import { AssetDetailScreen } from "@fusionpay/wallet";

export default function AssetDetailRoute() {
  return (
    <ProtectedRoute>
      <AssetDetailScreen />
    </ProtectedRoute>
  );
}
