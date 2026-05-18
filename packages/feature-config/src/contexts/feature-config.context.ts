import { createContext } from "react";

import type { FeatureConfigContextValue } from "../models/feature-config.model";

export const FeatureConfigContext =
  createContext<FeatureConfigContextValue | null>(null);
