import type { PropsWithChildren } from "react";

import { ModuleRegistryContext } from "../contexts/module-registry.context";
import type { ModuleContribution } from "../models/runtime.model";

export interface ModuleRegistryProviderProps extends PropsWithChildren {
  modules?: ModuleContribution[];
}

export function ModuleRegistryProvider({
  children,
  modules = []
}: ModuleRegistryProviderProps) {
  return (
    <ModuleRegistryContext.Provider value={modules}>
      {children}
    </ModuleRegistryContext.Provider>
  );
}
