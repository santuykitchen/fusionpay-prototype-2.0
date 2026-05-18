import { useContext } from "react";

import { AuthContext } from "../providers/auth.provider";
import type { AuthContextValue } from "../models/auth.model";

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
