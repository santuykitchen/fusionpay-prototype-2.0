import { useRouter } from "expo-router";
import { type PropsWithChildren, useEffect } from "react";

import { useAuth } from "@fusionpay/auth";
import { useBrand } from "@fusionpay/brand";

import { SplashScreen } from "../screens/splash.screen";

export function ProtectedRoute({ children }: PropsWithChildren) {
  const router = useRouter();
  const { isAuthenticated, isRestoring } = useAuth();
  const { isLoading } = useBrand();

  useEffect(() => {
    if (!isLoading && !isRestoring && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, isLoading, isRestoring, router]);

  if (isLoading || isRestoring || !isAuthenticated) {
    return <SplashScreen />;
  }

  return <>{children}</>;
}
