import { useContext } from "react";

import { RuntimeExtensionsContext } from "../contexts/runtime-extensions.context";

export function useRuntimeExtensions() {
  return useContext(RuntimeExtensionsContext);
}
