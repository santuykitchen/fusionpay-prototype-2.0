import type { BrandId } from "@fusionpay/types";

export interface StorageDriver {
  getItem(key: string): Promise<string | null>;
  removeItem(key: string): Promise<void>;
  setItem(key: string, value: string): Promise<void>;
  removeByPrefix?(prefix: string): Promise<void>;
}

export type StorageNamespace = "runtime" | "brand-scoped";

export interface BrandStorageScope {
  brandId: BrandId;
  tenantId: string;
}

export const storageKeys = {
  selectedBrandId: "selected-brand-id",
  authSession: "auth-session",
  localCache: "local-cache"
} as const;

const keyPrefix = "fusionpay";

export function createRuntimeStorageKey(key: string): string {
  return [keyPrefix, "runtime", key].join(":");
}

export function createBrandScopedStoragePrefix(
  scope: BrandStorageScope
): string {
  return [keyPrefix, "brand", scope.tenantId, scope.brandId].join(":");
}

export function createBrandScopedStorageKey(
  scope: BrandStorageScope,
  key: string
): string {
  return [createBrandScopedStoragePrefix(scope), key].join(":");
}

export function createMemoryStorageDriver(
  initialState: Record<string, string> = {}
): StorageDriver {
  const state = new Map<string, string>(Object.entries(initialState));

  return {
    async getItem(key) {
      return state.get(key) ?? null;
    },
    async removeItem(key) {
      state.delete(key);
    },
    async setItem(key, value) {
      state.set(key, value);
    },
    async removeByPrefix(prefix) {
      for (const key of state.keys()) {
        if (key.startsWith(prefix)) {
          state.delete(key);
        }
      }
    }
  };
}

export const defaultStorageDriver = createMemoryStorageDriver();

// Used by selectable brand switches to prevent one tenant runtime from leaking into another.
export async function clearBrandScopedStorage(
  storage: StorageDriver,
  scope: BrandStorageScope
) {
  const prefix = createBrandScopedStoragePrefix(scope);

  if (storage.removeByPrefix) {
    await storage.removeByPrefix(prefix);
    return;
  }

  await storage.removeItem(
    createBrandScopedStorageKey(scope, storageKeys.authSession)
  );
  await storage.removeItem(
    createBrandScopedStorageKey(scope, storageKeys.localCache)
  );
}
