import type { FieldSchema, Helpers, RenderedLetter, TemplateDef, Values } from "./types";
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

// --- No editorial machinery in the letter (owner instruction, 2026-12-04) --
// The 2026-12-03 DELETE-marker system (commit 4af7daf) is SUPERSEDED: the
// owner ruled the markers make the letter look dirty ("Do it properly").
// Now NOTHING instructional lives inside the letter text — no "[DELETE …]"
// lines, no bracketed placeholders, no guidance blocks. The letter reads
// like a letter a person would actually send. All guidance lives in the
// tool UI beside the letter: the "Before you send" checklist above it and
// the "Still to fill in" panel (see letter-engine.tsx), neither of which is
// ever part of copy / download / mailto output.
/** The "Before you send" checklist — UI chrome only, rendered above the
 *  letter in the tool. Never inserted into the letter text. */
export const BEFORE_YOU_SEND: string[] = [
  "Fill in every blank line in the letter — the “Still to fill in” list above the letter shows what is missing.",
  "Read it once and check that names, dates and amounts are correct.",
  "Never add your PIN, OTP, password or full BVN.",
];
/** The same checklist restated in one plain-English line (owner ruling
 *  2026-12-04: the site's voice is plain English — no Pidgin in site copy). */
export const BEFORE_YOU_SEND_REPEAT = "Before you send it: fill in every blank in the letter, check the names, dates and amounts carefully, and never add your PIN, OTP, password or full BVN.";

/** How an unfilled value appears in plain text (copy / download / mailto):
 *  a clean underscore blank, the way a paper form leaves a line to write on.
 *  On screen the tool styles this same blank (see .letter-blank in
 *  globals.css) — the text itself never carries brackets or instructions. */
export const BLANK = "____________";

/** Fields whose absence leaves a visible blank in the letter (flagged with
 *  `showsBlankWhenEmpty` in the definitions). The "Still to fill in" panel
 *  lists exactly these, by their friendly form labels; optional fields whose
 *  paragraphs simply stay out of the letter are NOT listed. */
export function missingFields(t: TemplateDef, v: Values): FieldSchema[] {
  return t.fields.filter((f) => f.showsBlankWhenEmpty && !v[f.id]?.trim());
}

// --- Formatting helpers ---------------------------------------------------
// Unfilled values render as the plain underscore BLANK — a clean line to
// fill in, never a bracketed instruction. (The `label` argument to `ph` is
// kept for call-site readability; it no longer appears in the output.)
export const helpers: Helpers = {
  ph: (value) => (value?.trim() ? value.trim() : BLANK),
  date: (iso) => {
    if (!iso?.trim()) return BLANK;
    const d = new Date(`${iso.trim()}T12:00:00`);
    return Number.isNaN(d.getTime()) ? iso.trim() : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });
  },
  amount: (raw) => {
    const s = raw?.trim(); if (!s) return BLANK;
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
    // Conditional paragraphs are controlled by the form (a select, a typed
    // reference, the "I already complained" toggle) — the paragraph is in
    // the letter only when the visitor's answers say it applies. Nothing
    // about that choice is written into the letter itself.
    if (p.when && !p.when(v)) continue;
    const idx = p.variants.length ? hash(`${key}#${p.id}`) % p.variants.length : 0;
    chosen.push(`${p.id}:${idx}`);
    parts.push(p.variants[idx](v, helpers));
  }
  const subject = t.subject(v, helpers);
  // An unfilled name leaves a signature blank — the way a paper letter does.
  const signOff = v.fullName?.trim() ? v.fullName.trim() : BLANK;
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
    `Thank you.`,
    ``,
    signOff + contact,
  ].join("\n");
  // ONE version only: this letter. There is no marked/clean split — the
  // template's closing note is guidance for the visitor and is shown in the
  // UI beside the letter, never inside it.
  return {
    subject, body, fullText: `Subject: ${subject}\n\n${body}`,
    variantKey: chosen.join(","), warnings,
    missing: missingFields(t, v).map((f) => f.id),
  };
}

/** Blank, fill-in-by-hand version for the no-JavaScript path. Honestly labelled.
 *  Its instruction header is part of the hand-copy form itself (it tells the
 *  copier not to copy it) — it is not generated letter output. */
export function blankTemplateText(t: TemplateDef): string {
  const lines = t.fields.filter((f) => f.kind !== "select").map((f) => `${f.label}: __________`);
  return [`${t.title} — blank template (copy and fill in by hand)`, ``, `BEFORE YOU SEND (instructions for you — do not copy this part into your letter):`, ...BEFORE_YOU_SEND.map((item, i) => `${i + 1}) ${item}`), ``, `Subject: ${t.title}`, ``, ...lines, ``, `What happened, in your own words:`, `________________________________________`, ``, `What you are asking for:`, t.resolutions.map((r) => `- ${r.label}`).join("\n"), ``, `Never include your PIN, password, OTP, BVN, NIN or full account/card number.`].join("\n");
}
