import { useRouter } from "expo-router";
import { useEffect } from "react";

import { useAuth } from "@fusionpay/auth";
import { useBrand } from "@fusionpay/brand";

import { SplashScreen } from "../screens/splash.screen";

export function BootScreen() {
  const router = useRouter();
  const { isAuthenticated, isRestoring } = useAuth();
  const { isLoading, isSelectable } = useBrand();

  useEffect(() => {
    if (isLoading || isRestoring) {
      return;
    }

    if (isAuthenticated) {
      router.replace("/home");
      return;
    }

    router.replace((isSelectable ? "/select-brand" : "/login") as never);
  }, [isAuthenticated, isLoading, isRestoring, isSelectable, router]);

  return <SplashScreen />;
}
