import type { Env } from "../types";

export function verifyAdminHeader(request: Request, env: Env): boolean {
  const authHeader = request.headers.get("Authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token) return false;
  if (env.JWT_SIGNING_SECRET && token === env.JWT_SIGNING_SECRET) {
    return true;
  }
  return false;
}
