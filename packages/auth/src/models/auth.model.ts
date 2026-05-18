import type { PropsWithChildren } from "react";

import type { StorageDriver } from "@fusionpay/storage";

export interface AuthSession {
  accessToken: string;
  brandId: string;
  expiresAt: string;
  tenantId: string;
  userId: string;
}

export interface LoginOptions {
  displayName?: string;
}

export interface AuthContextValue {
  isAuthenticated: boolean;
  isRestoring: boolean;
  login(options?: LoginOptions): Promise<AuthSession>;
  logout(): Promise<void>;
  restoreSession(): Promise<AuthSession | null>;
  session: AuthSession | null;
}

export interface AuthProviderProps extends PropsWithChildren {
  storage?: StorageDriver;
}
