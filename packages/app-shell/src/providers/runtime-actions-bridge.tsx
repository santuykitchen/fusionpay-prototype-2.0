import { useRouter } from "expo-router";
import { type PropsWithChildren, useMemo } from "react";

import { useAuth } from "@fusionpay/auth";
import { useBrand } from "@fusionpay/brand";
import {
  RuntimeActionsProvider,
  type RuntimeActions
} from "@fusionpay/runtime";
import { clearBrandScopedStorage } from "@fusionpay/storage";

export function RuntimeActionsBridge({ children }: PropsWithChildren) {
  const router = useRouter();
  const { logout } = useAuth();
  const { brand, selectBrand, storage } = useBrand();

  const actions = useMemo<RuntimeActions>(
    () => ({
      async logoutToLogin() {
        await logout();
        router.replace("/login");
      },
      async safeSwitchBrand(brandId, redirectTo = "/login") {
        await logout();
        await clearBrandScopedStorage(storage, {
          brandId: brand.id,
          tenantId: brand.tenantId
        });
        await selectBrand(brandId);
        router.replace(redirectTo as never);
      }
    }),
    [brand.id, brand.tenantId, logout, router, selectBrand, storage]
  );

  return (
    <RuntimeActionsProvider actions={actions}>
      {children}
    </RuntimeActionsProvider>
  );
}
