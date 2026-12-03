import { cookies } from "next/headers"; import { checkPassword, signSession, type AdminRole } from "@/lib/auth"; import { rateLimit } from "@/lib/redact"; import { apiError } from "@/lib/store";
const ROLES: AdminRole[] = ["administrator", "researcher", "editor", "reviewer", "publisher"];
// Audit fix 2026-12-03 (Damilola): the role must NEVER come from the client. Previously the
// request body chose the role, so anyone holding the single shared staging password could
// self-grant "publisher" and defeat author/reviewer separation (verified live: login with
// role:"publisher" returned a publisher session). Role is now server-assigned from
// ADMIN_ROLE (default "editor", a non-publishing role). Production: per-user managed auth + MFA (ADR-004).
function serverRole(): AdminRole { const r = process.env.ADMIN_ROLE as AdminRole; return ROLES.includes(r) ? r : "editor"; }
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  // Per-IP bucket PLUS a global bucket: x-forwarded-for is client-supplied on a direct
  // deployment, so a per-IP key alone can be rotated to bypass the limit (audit 2026-12-03).
  if (!rateLimit(`login:${ip}`, 5, 60_000) || !rateLimit("login:global", 20, 60_000)) return apiError(429, "rate_limited", "Too many login attempts.");
  if (!process.env.ADMIN_PASSWORD) return apiError(503, "admin_not_configured", "Admin login is not configured on this server (ADMIN_PASSWORD is not set).");
  let body: { password?: string }; try { body = await req.json(); } catch { return apiError(400, "invalid_json", "Request body must be JSON."); }
  if (!checkPassword(String(body.password ?? ""))) return apiError(401, "invalid_credentials", "Password is not correct.");
  const role = serverRole();
  (await cookies()).set("howdoi_admin", signSession(role), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 8 * 3600 });
  return Response.json({ data: { role } });
}
