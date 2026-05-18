import type { PropsWithChildren } from "react";

import { RuntimeActionsContext } from "../contexts/runtime-actions.context";
import type { RuntimeActions } from "../models/runtime.model";

export interface RuntimeActionsProviderProps extends PropsWithChildren {
  actions: RuntimeActions;
}

export function RuntimeActionsProvider({
  actions,
  children
}: RuntimeActionsProviderProps) {
  return (
    <RuntimeActionsContext.Provider value={actions}>
      {children}
    </RuntimeActionsContext.Provider>
  );
}
