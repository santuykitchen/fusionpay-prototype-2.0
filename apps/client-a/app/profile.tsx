import { ProtectedRoute } from "@fusionpay/app-shell";
import { ProfileSettingsScreen } from "@fusionpay/user";

export default function ProfileRoute() {
  return (
    <ProtectedRoute>
      <ProfileSettingsScreen />
    </ProtectedRoute>
  );
}
