import type { Role } from "./types";

export const AUTH_COOKIE = "ccv_role";
export const BYPASS_PASSWORD = "dGhhc21kaHlhc2tqMjEzNzIxNg";

export function setAuthCookie(role: Role) {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIE}=${role}; path=/; max-age=${60 * 60 * 8}; samesite=lax`;
}

export function clearAuthCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIE}=; path=/; max-age=0`;
}

export function isValidRole(value: string | undefined): value is Role {
  return value === "coordinador" || value === "institucional" || value === "autoridad";
}
