import { createHash } from "crypto";
// SSRF guard (spec §6.4): page text is untrusted DATA, never instructions. This worker may only PROPOSE changes; it never sets human review.
const BLOCKED_HOSTS = new Set(["localhost", "metadata.google.internal", "metadata"]);
function isPrivateIp(host: string): boolean {
  const m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/); if (!m) return false;
  const [a, b] = [Number(m[1]), Number(m[2])];
  return a === 10 || a === 127 || a === 0 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254) || (a === 100 && b >= 64 && b <= 127);
}
export function assertSafeUrl(raw: string): URL {
  let u: URL; try { u = new URL(raw); } catch { throw new Error("invalid_url"); }
  if (u.protocol !== "https:" && u.protocol !== "http:") throw new Error("blocked_scheme");
  if (u.username || u.password) throw new Error("blocked_credentials_in_url");
  const host = u.hostname.toLowerCase();
  if (BLOCKED_HOSTS.has(host) || host.endsWith(".localhost") || host.endsWith(".internal")) throw new Error("blocked_host");
  if (isPrivateIp(host)) throw new Error("blocked_private_ip");
  if (host === "::1" || host.startsWith("fc") || host.startsWith("fe80")) throw new Error("blocked_private_ipv6");
  return u;
}
export function validateRedirectChain(urls: string[]): URL[] { return urls.map((u) => assertSafeUrl(u)); }
export function normaliseContent(html: string): string {
  return html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
}
export function contentHash(text: string): string { return createHash("sha256").update(text).digest("hex"); }
export interface DiffResult { changed: boolean; severity: "none" | "minor" | "major"; flags: string[]; }
const SENSITIVE_TERMS = ["fee", "₦", "naira", "deadline", "days", "phone", "email", "requirement", "eligible"];
export function diffContent(before: string, after: string): DiffResult {
  const a = normaliseContent(before), b = normaliseContent(after);
  if (contentHash(a) === contentHash(b)) return { changed: false, severity: "none", flags: [] };
  const flags = SENSITIVE_TERMS.filter((t) => a.includes(t) !== b.includes(t) || count(a, t) !== count(b, t));
  return { changed: true, severity: flags.length ? "major" : "minor", flags };
}
const count = (s: string, t: string) => s.split(t).length - 1;
export const MAX_FETCH_BYTES = 1_000_000; export const FETCH_TIMEOUT_MS = 10_000;
