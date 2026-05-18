import { createContext } from "react";

import type { ModuleContribution } from "../models/runtime.model";

export const ModuleRegistryContext = createContext<ModuleContribution[]>([]);
