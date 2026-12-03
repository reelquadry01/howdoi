import { cookies } from "next/headers"; import { checkPassword, signSession, type AdminRole } from "@/lib/auth"; import { rateLimit } from "@/lib/redact"; import { apiError } from "@/lib/store";
const ROLES: AdminRole[] = ["administrator", "researcher", "editor", "reviewer", "publisher"];
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(`login:${ip}`, 5, 60_000)) return apiError(429, "rate_limited", "Too many login attempts.");
  if (!process.env.ADMIN_PASSWORD) return apiError(503, "admin_not_configured", "Admin login is not configured on this server (ADMIN_PASSWORD is not set).");
  let body: { password?: string; role?: string }; try { body = await req.json(); } catch { return apiError(400, "invalid_json", "Request body must be JSON."); }
  if (!checkPassword(String(body.password ?? ""))) return apiError(401, "invalid_credentials", "Password is not correct.");
  const role = ROLES.includes(body.role as AdminRole) ? (body.role as AdminRole) : "editor";
  (await cookies()).set("howdoi_admin", signSession(role), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 8 * 3600 });
  return Response.json({ data: { role } });
}
