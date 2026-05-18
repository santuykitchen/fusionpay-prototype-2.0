import { createContext } from "react";

import type { BrandContextValue } from "../models/brand.model";

export const BrandContext = createContext<BrandContextValue | null>(null);
