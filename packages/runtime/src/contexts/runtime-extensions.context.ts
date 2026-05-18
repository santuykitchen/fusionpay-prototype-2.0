import { createContext } from "react";

import type { RuntimeExtensionContribution } from "../models/runtime.model";

export const RuntimeExtensionsContext = createContext<
  RuntimeExtensionContribution[]
>([]);
