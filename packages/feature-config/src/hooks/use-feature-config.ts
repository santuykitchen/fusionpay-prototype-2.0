import { useContext } from "react";

import { FeatureConfigContext } from "../contexts/feature-config.context";
import type { FeatureConfigContextValue } from "../models/feature-config.model";

export function useFeatureConfig(): FeatureConfigContextValue {
  const context = useContext(FeatureConfigContext);

  if (!context) {
    throw new Error(
      "useFeatureConfig must be used within FeatureConfigProvider"
    );
  }

  return context;
}
