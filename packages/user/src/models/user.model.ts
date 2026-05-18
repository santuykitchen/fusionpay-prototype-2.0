import type { CapabilityDescriptor } from "@fusionpay/types";

export interface UserProfile {
  displayName: string;
  email: string;
  id: string;
  riskTier: "standard" | "enhanced";
}

export const userDomain: CapabilityDescriptor = {
  id: "user",
  label: "User",
  packageName: "@fusionpay/user"
};
