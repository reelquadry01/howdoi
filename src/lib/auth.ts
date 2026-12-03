import { createHmac, timingSafeEqual } from "crypto";
// STAGING-ONLY admin auth (ADR-004). Production requires managed auth + MFA.
export type AdminRole = "administrator" | "researcher" | "editor" | "reviewer" | "publisher";
function secret(): string { return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || ""; }
export function checkPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || ""; if (!expected || !candidate) return false;
  const a = Buffer.from(candidate), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
export function signSession(role: AdminRole): string {
  const payload = Buffer.from(JSON.stringify({ role, exp: Date.now() + 8 * 3600_000 })).toString("base64url");
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
export function verifySession(token: string | undefined): { role: AdminRole } | null {
  if (!token || !secret()) return null;
  const [payload, sig] = token.split("."); if (!payload || !sig) return null;
  const expected = createHmac("sha256", secret()).update(payload).digest("base64url");
  const a = Buffer.from(sig), b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try { const data = JSON.parse(Buffer.from(payload, "base64url").toString()); if (data.exp < Date.now()) return null; return { role: data.role }; } catch { return null; }
}
export const ROLE_PERMISSIONS: Record<AdminRole, string[]> = {
  administrator: ["manage_roles", "withdraw", "view_admin"],
  researcher: ["create_source", "create_draft", "view_admin"],
  editor: ["edit_draft", "withdraw", "view_admin"],
  reviewer: ["review", "view_admin"],
  publisher: ["publish", "view_admin"], // publish still passes through evaluatePublication — no bypass
};
export function can(role: AdminRole, action: string): boolean { return (ROLE_PERMISSIONS[role] ?? []).includes(action); }
