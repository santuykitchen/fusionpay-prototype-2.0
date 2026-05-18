import { useContext } from "react";

import { BrandContext } from "../contexts/brand.context";
import type { BrandContextValue } from "../models/brand.model";

export function useBrand(): BrandContextValue {
  const context = useContext(BrandContext);

  if (!context) {
    throw new Error("useBrand must be used within BrandProvider");
  }

  return context;
}
