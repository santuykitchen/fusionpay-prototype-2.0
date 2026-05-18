export interface ApiRequestOptions {
  body?: unknown;
  headers?: Record<string, string>;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
}

export interface ApiClient {
  request<TResponse>(options: ApiRequestOptions): Promise<TResponse>;
}

export const apiClientPackage = {
  id: "api-client",
  packageName: "@fusionpay/api-client"
} as const;
