import { createContext } from "react";

import type { RuntimeActions } from "../models/runtime.model";

export const RuntimeActionsContext = createContext<RuntimeActions | null>(null);
