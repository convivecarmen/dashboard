import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE, isValidRole } from "./auth";
import type { Role } from "./types";

export async function getRole(): Promise<Role | null> {
  const cookieStore = await cookies();
  const role = cookieStore.get(AUTH_COOKIE)?.value;
  return isValidRole(role) ? role : null;
}

export async function requireRole(allowed: Role[]): Promise<Role> {
  const role = await getRole();
  if (!role) redirect("/login");
  if (!allowed.includes(role)) redirect("/dashboard");
  return role;
}
