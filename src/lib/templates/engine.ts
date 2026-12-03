import type { Helpers, RenderedLetter, TemplateDef, Values } from "./types";
import { redactSensitive } from "../redact";

// --- Sensitive-data guard -------------------------------------------------
// Hard-block: a letter must never carry a PIN, OTP, password, BVN, NIN,
// full account or card number. Field names are blocked outright, and any
// value that looks like one of those patterns stops generation with a warning.
export const FORBIDDEN_FIELD_NAMES = ["pin", "otp", "password", "cardnumber", "accountnumber", "bvn", "nin"];
export function assertNoForbiddenFields(keys: string[]): void {
  for (const k of keys) if (FORBIDDEN_FIELD_NAMES.includes(k.toLowerCase().replace(/[^a-z]/g, ""))) throw new Error(`Forbidden field: ${k}`);
}
const LABELED_SECRET = /\b(pin|otp|password|passcode|bvn|nin)\b\s*(?:is|:|=)?\s*\S+/i;
const LONG_DIGITS = /\b(?:\d[ -]?){9,18}\d\b/;
// Fields where the visitor is explicitly invited to put a number that is NOT a secret:
// their own contact phone/email (goes in the letter only if they choose), and a
// transaction/order reference the institution itself issued. Long-digit checks are
// skipped for those two — but a labelled PIN/OTP/password is blocked in EVERY field.
const DIGIT_EXEMPT = new Set(["contact", "reference"]);
export function findSensitiveValues(v: Values): string[] {
  const hits: string[] = [];
  for (const [key, value] of Object.entries(v)) {
    if (!value?.trim()) continue;
    if (LABELED_SECRET.test(value)) { hits.push(key); continue; }
    if (DIGIT_EXEMPT.has(key)) continue;
    if (LONG_DIGITS.test(value) || redactSensitive(value).redactions.includes("nin_or_bvn_like")) hits.push(key);
  }
  return hits;
}
export function validateValues(t: TemplateDef, v: Values): string[] {
  assertNoForbiddenFields(t.fields.map((f) => f.id));
  const bad = findSensitiveValues(v);
  if (bad.length) {
    throw new Error(
      `Please remove sensitive information from: ${bad.join(", ")}. Never put your PIN, OTP, password, BVN, NIN or full account/card number in a letter.`
    );
  }
  const warnings: string[] = [];
  if (redactSensitive(Object.values(v).join(" ")).redactions.includes("otp_or_pin_word")) warnings.push("Check your text: remove any PIN, OTP or password before sending.");
  return warnings;
}

// --- Formatting helpers ---------------------------------------------------
export const helpers: Helpers = {
  ph: (value, label) => (value?.trim() ? value.trim() : `[${label}]`),
  date: (iso) => {
    if (!iso?.trim()) return "[date]";
    const d = new Date(`${iso.trim()}T12:00:00`);
    return Number.isNaN(d.getTime()) ? iso.trim() : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });
  },
  amount: (raw) => {
    const s = raw?.trim(); if (!s) return "[amount]";
    if (/^₦/.test(s) || /[a-z]/i.test(s)) return s;
    const n = Number(s.replace(/[,\s]/g, ""));
    return Number.isFinite(n) ? `₦${n.toLocaleString("en-NG")}` : s;
  },
  today: () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" }),
};

// --- Deterministic variant selection --------------------------------------
// Same situation in = same letter out. Different situation (what happened,
// prior complaint, resolution asked for) = a materially different letter.
export function situationKey(t: TemplateDef, v: Values): string {
  return [t.slug, v.situation ?? "", v.resolution ?? "", v.priorComplaintDate ? "prior" : "first", v.priorRef ? "ref" : "noref"].join("|");
}
function hash(s: string): number { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h; }

export function renderLetter(t: TemplateDef, v: Values): RenderedLetter {
  const warnings = validateValues(t, v);
  const key = situationKey(t, v);
  const parts: string[] = [];
  const chosen: string[] = [];
  for (const p of t.paragraphs) {
    if (p.when && !p.when(v)) continue;
    const idx = p.variants.length ? hash(`${key}#${p.id}`) % p.variants.length : 0;
    chosen.push(`${p.id}:${idx}`);
    parts.push(p.variants[idx](v, helpers));
  }
  const subject = t.subject(v, helpers);
  const signOff = v.fullName?.trim() ? v.fullName.trim() : "[your full name — optional]";
  const contact = v.contact?.trim() ? `\n${v.contact.trim()}` : "";
  const body = [
    `To: ${t.institutionLabel}${v.institution?.trim() ? `, ${v.institution.trim()}` : ""}`,
    `Date: ${helpers.today()}`,
    `Subject: ${subject}`,
    ``,
    `Dear Sir/Madam,`,
    ``,
    parts.join("\n\n"),
    ``,
    t.closingNote,
    ``,
    `Thank you.`,
    ``,
    signOff + contact,
    ``,
    `Reminder before sending: check you have NOT included your PIN, password, OTP, BVN, NIN or full account/card number anywhere in this letter.`,
  ].join("\n");
  return { subject, body, fullText: `Subject: ${subject}\n\n${body}`, variantKey: chosen.join(","), warnings };
}

/** Blank, fill-in-by-hand version for the no-JavaScript path. Honestly labelled. */
export function blankTemplateText(t: TemplateDef): string {
  const lines = t.fields.filter((f) => f.kind !== "select").map((f) => `${f.label}: __________`);
  return [`${t.title} — blank template (copy and fill in by hand)`, ``, `Subject: ${t.title}`, ``, ...lines, ``, `What happened, in your own words:`, `________________________________________`, ``, `What you are asking for:`, t.resolutions.map((r) => `- ${r.label}`).join("\n"), ``, `Never include your PIN, password, OTP, BVN, NIN or full account/card number.`].join("\n");
}
