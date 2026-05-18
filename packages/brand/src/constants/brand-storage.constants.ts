import { createRuntimeStorageKey, storageKeys } from "@fusionpay/storage";

export const selectedBrandStorageKey = createRuntimeStorageKey(
  storageKeys.selectedBrandId
);
