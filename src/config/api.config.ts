
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const API_CONFIG = {
  baseURL: apiBaseUrl || "/api",
  timeout: 15_000,
} as const;
