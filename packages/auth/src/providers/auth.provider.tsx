import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import { useBrand } from "@fusionpay/brand";
import {
  createBrandScopedStorageKey,
  defaultStorageDriver,
  storageKeys
} from "@fusionpay/storage";

import type {
  AuthContextValue,
  AuthProviderProps,
  LoginOptions,
  AuthSession
} from "../models/auth.model";

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
  storage = defaultStorageDriver
}: AuthProviderProps) {
  const { brand } = useBrand();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);

  const sessionStorageKey = useMemo(
    () =>
      createBrandScopedStorageKey(
        {
          brandId: brand.id,
          tenantId: brand.tenantId
        },
        storageKeys.authSession
      ),
    [brand.id, brand.tenantId]
  );

  const restoreSession = useCallback(async () => {
    setIsRestoring(true);
    const storedSession = await storage.getItem(sessionStorageKey);
    const restoredSession = storedSession
      ? (JSON.parse(storedSession) as AuthSession)
      : null;

    setSession(restoredSession);
    setIsRestoring(false);
    return restoredSession;
  }, [sessionStorageKey, storage]);

  const login = useCallback(
    async (options: LoginOptions = {}) => {
      const nextSession: AuthSession = {
        accessToken: `mock-token-${brand.tenantId}-${Date.now()}`,
        brandId: brand.id,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        tenantId: brand.tenantId,
        userId: options.displayName ?? "prototype-user"
      };

      await storage.setItem(sessionStorageKey, JSON.stringify(nextSession));
      setSession(nextSession);
      return nextSession;
    },
    [brand.id, brand.tenantId, sessionStorageKey, storage]
  );

  const logout = useCallback(async () => {
    await storage.removeItem(sessionStorageKey);
    setSession(null);
  }, [sessionStorageKey, storage]);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: Boolean(session),
      isRestoring,
      login,
      logout,
      restoreSession,
      session
    }),
    [isRestoring, login, logout, restoreSession, session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
