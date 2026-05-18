export type AppDistribution = "b2c" | "co-brand" | "white-label";

export type KnownBrandId = "fusionpay" | "fusionpay-plus" | "client-a";

export type BrandId = KnownBrandId | (string & {});

export interface AppProfile {
  brandId: BrandId;
  distribution: AppDistribution;
  clientId?: string;
}

export interface CapabilityDescriptor {
  id: string;
  label: string;
  packageName: string;
}
