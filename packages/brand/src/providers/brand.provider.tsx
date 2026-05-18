import { useCallback, useEffect, useMemo, useState } from "react";

import { defaultStorageDriver } from "@fusionpay/storage";
import type { BrandId } from "@fusionpay/types";

import { selectedBrandStorageKey } from "../constants/brand-storage.constants";
import { BrandContext } from "../contexts/brand.context";
import type { BrandProviderProps, BrandContextValue } from "../models/brand.model";
import { getAvailableBrands, getBrandConfig } from "../registries/brand.registry";

export function BrandProvider({
  availableBrandIds,
  children,
  fixedBrandId,
  initialBrandId,
  runtimeMode,
  storage = defaultStorageDriver
}: BrandProviderProps) {
  const fixedBrand = getBrandConfig(fixedBrandId ?? initialBrandId);
  const [brand, setBrand] = useState(() => getBrandConfig(initialBrandId));
  const [isLoading, setIsLoading] = useState(runtimeMode === "selectable");

  const availableBrands = useMemo(() => {
    if (runtimeMode === "fixed") {
      return [fixedBrand];
    }

    return getAvailableBrands(availableBrandIds);
  }, [availableBrandIds, fixedBrand, runtimeMode]);

  useEffect(() => {
    let isMounted = true;

    async function restoreBrand() {
      if (runtimeMode === "fixed") {
        setBrand(fixedBrand);
        setIsLoading(false);
        return;
      }

      const storedBrandId = await storage.getItem(selectedBrandStorageKey);
      const restoredBrand = getBrandConfig(
        (storedBrandId as BrandId | null) ?? initialBrandId
      );
      const allowedBrand = availableBrands.some(
        (item) => item.id === restoredBrand.id
      )
        ? restoredBrand
        : getBrandConfig(initialBrandId);

      if (isMounted) {
        setBrand(allowedBrand);
        setIsLoading(false);
      }
    }

    void restoreBrand();

    return () => {
      isMounted = false;
    };
  }, [availableBrands, fixedBrand, initialBrandId, runtimeMode, storage]);

  const selectBrand = useCallback(
    async (brandId: BrandId) => {
      if (runtimeMode === "fixed") {
        return fixedBrand;
      }

      const nextBrand = getBrandConfig(brandId);
      const allowedBrand = availableBrands.some(
        (item) => item.id === nextBrand.id
      )
        ? nextBrand
        : getBrandConfig(initialBrandId);

      await storage.setItem(selectedBrandStorageKey, allowedBrand.id);
      setBrand(allowedBrand);
      return allowedBrand;
    },
    [availableBrands, fixedBrand, initialBrandId, runtimeMode, storage]
  );

  const value = useMemo<BrandContextValue>(
    () => ({
      availableBrands,
      brand,
      isLoading,
      isSelectable: runtimeMode === "selectable",
      runtimeMode,
      selectBrand,
      storage
    }),
    [availableBrands, brand, isLoading, runtimeMode, selectBrand, storage]
  );

  return (
    <BrandContext.Provider value={value}>{children}</BrandContext.Provider>
  );
}
