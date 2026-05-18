import { useContext } from "react";

import { RuntimeActionsContext } from "../contexts/runtime-actions.context";
import type { RuntimeActions } from "../models/runtime.model";

export function useRuntimeActions(): RuntimeActions {
  const context = useContext(RuntimeActionsContext);

  if (!context) {
    throw new Error("useRuntimeActions must be used within FusionPayApp");
  }

  return context;
}
