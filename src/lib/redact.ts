// Redaction before ANY storage/logging (spec §13, §16 test: account number in feedback).
const PATTERNS: { name: string; re: RegExp }[] = [
  { name: "account_or_card_number", re: /\b(?:\d[ -]?){9,18}\d\b/g },
  { name: "nin_or_bvn_like", re: /\b\d{11}\b/g },
  { name: "phone_ng", re: /(\+?234|0)[789][01]\d{8}\b/g },
  { name: "email", re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g },
  { name: "otp_or_pin_word", re: /\b(otp|pin|password)\s*(?:is|:)?\s*\S+/gi },
];
export function redactSensitive(input: string): { text: string; redactions: string[] } {
  let text = input; const found = new Set<string>();
  for (const { name, re } of PATTERNS) { text = text.replace(re, () => { found.add(name); return "[redacted]"; }); }
  return { text, redactions: [...found] };
}
export function containsSensitive(input: string): boolean { return redactSensitive(input).redactions.length > 0; }
const buckets = new Map<string, { count: number; resetAt: number }>();
export function rateLimit(key: string, max = 5, windowMs = 60_000, now = Date.now()): boolean {
  const b = buckets.get(key); if (!b || b.resetAt < now) { buckets.set(key, { count: 1, resetAt: now + windowMs }); return true; }
  if (b.count >= max) return false; b.count++; return true;
}
