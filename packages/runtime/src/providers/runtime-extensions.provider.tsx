import type { PropsWithChildren } from "react";

import { RuntimeExtensionsContext } from "../contexts/runtime-extensions.context";
import type { RuntimeExtensionContribution } from "../models/runtime.model";

export interface RuntimeExtensionsProviderProps extends PropsWithChildren {
  extensions?: RuntimeExtensionContribution[];
}

export function RuntimeExtensionsProvider({
  children,
  extensions = []
}: RuntimeExtensionsProviderProps) {
  return (
    <RuntimeExtensionsContext.Provider value={extensions}>
      {children}
    </RuntimeExtensionsContext.Provider>
  );
}
