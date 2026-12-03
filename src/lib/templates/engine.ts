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

// --- "Delete this" markers (owner instruction, 2026-12-03) ----------------
// A generated draft is a WORKING draft. Anything in it that is guidance for
// the visitor — not words for the institution — is marked so plainly that a
// first-time user cannot miss it, and the clean version (below) strips every
// marker automatically. Marker wording reviewed by Yewande (clarity pass):
// each marker says DELETE, says when (before sending / if it does not apply),
// and the guidance block says why.
export const DELETE_PARAGRAPH_NOTE = "[DELETE THIS PARAGRAPH IF IT DOES NOT APPLY TO YOU]";
export const deleteLine = (text: string) => `[DELETE THIS LINE BEFORE SENDING — ${text}]`;
/** The "Before you send" checklist — rendered above the draft in the tool UI
 *  AND as the draft's first DELETE-marked block in the text itself. */
export const BEFORE_YOU_SEND: string[] = [
  "Delete every line marked DELETE — those lines are instructions for you, not part of the letter.",
  "Check names, dates and amounts are correct.",
  "Never add your PIN, OTP, password or full BVN.",
];
export const BEFORE_YOU_SEND_PIDGIN = "Before you send am: delete every line wey dem mark DELETE, check the names, dates and amounts well-well, and no ever add your PIN, OTP, password or full BVN.";
export const BEFORE_YOU_SEND_BLOCK = [
  "[DELETE THIS BLOCK BEFORE SENDING — BEFORE YOU SEND:",
  ...BEFORE_YOU_SEND.map((item, i) => `${i + 1}) ${item}`),
  "These marked lines are instructions for you only — the institution should never see them.]",
].join("\n");

/** Strip every DELETE-marked line/block and every bracketed placeholder from
 *  a draft, returning the clean version for sending. A DELETE block runs from
 *  a line that STARTS with "[DELETE" until the first line containing "]"
 *  (blocks may span lines). A [DELETE OR REPLACE: …] placeholder in the
 *  middle of a sentence is NOT a marker line — only the bracketed token is
 *  removed and the sentence stays. Remaining bracketed tokens are unfilled
 *  placeholders and are removed; spacing and blank lines are tidied.
 *  Pure and deterministic — no network, no storage. */
export function cleanLetterText(text: string): string {
  const kept: string[] = [];
  let inDeleteBlock = false;
  for (const rawLine of text.split("\n")) {
    if (inDeleteBlock) { if (rawLine.includes("]")) inDeleteBlock = false; continue; }
    if (rawLine.trimStart().startsWith("[DELETE")) { if (!rawLine.includes("]", rawLine.indexOf("[DELETE"))) inDeleteBlock = true; continue; }
    kept.push(rawLine.replace(/\[[^\]\n]*\]/g, ""));
  }
  return kept.join("\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ ([.,;:!?])/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// --- Formatting helpers ---------------------------------------------------
// Unfilled values render as [DELETE OR REPLACE: …] placeholders in the marked
// draft — unmistakable, and stripped automatically from the clean version.
export const helpers: Helpers = {
  ph: (value, label) => (value?.trim() ? value.trim() : `[DELETE OR REPLACE: ${label}]`),
  date: (iso) => {
    if (!iso?.trim()) return "[DELETE OR REPLACE: date]";
    const d = new Date(`${iso.trim()}T12:00:00`);
    return Number.isNaN(d.getTime()) ? iso.trim() : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });
  },
  amount: (raw) => {
    const s = raw?.trim(); if (!s) return "[DELETE OR REPLACE: amount]";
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
    const text = p.variants[idx](v, helpers);
    // Conditional paragraphs (they exist only in some situations) and any
    // paragraph flagged optional carry the delete-if-not-applicable note in
    // the marked draft. The clean version strips the note, keeps the text.
    parts.push(p.when || p.optional ? `${DELETE_PARAGRAPH_NOTE}\n${text}` : text);
  }
  const subject = t.subject(v, helpers);
  const signOff = v.fullName?.trim() ? v.fullName.trim() : "[DELETE OR REPLACE: your full name]";
  const contact = v.contact?.trim() ? `\n${v.contact.trim()}` : "";
  const body = [
    BEFORE_YOU_SEND_BLOCK,
    ``,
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
    ``,
    // The closing note and the safety reminder are instructions TO the
    // visitor, not letter content — DELETE-marked, stripped from clean copy.
    deleteLine(`NOTE TO YOU, NOT TO THE INSTITUTION: ${t.closingNote}`),
    deleteLine(`REMINDER: check you have NOT included your PIN, password, OTP, BVN, NIN or full account/card number anywhere in this letter.`),
  ].join("\n");
  const cleanBody = cleanLetterText(body);
  const cleanSubject = cleanLetterText(subject);
  return {
    subject, body, fullText: `Subject: ${subject}\n\n${body}`,
    markedBody: body, markedFullText: `Subject: ${subject}\n\n${body}`,
    cleanSubject, cleanBody, cleanFullText: `Subject: ${cleanSubject}\n\n${cleanBody}`,
    variantKey: chosen.join(","), warnings,
  };
}

/** Blank, fill-in-by-hand version for the no-JavaScript path. Honestly labelled. */
export function blankTemplateText(t: TemplateDef): string {
  const lines = t.fields.filter((f) => f.kind !== "select").map((f) => `${f.label}: __________`);
  return [`${t.title} — blank template (copy and fill in by hand)`, ``, `BEFORE YOU SEND (instructions for you — do not copy this part into your letter):`, ...BEFORE_YOU_SEND.map((item, i) => `${i + 1}) ${item}`), ``, `Subject: ${t.title}`, ``, ...lines, ``, `What happened, in your own words:`, `________________________________________`, ``, `What you are asking for:`, t.resolutions.map((r) => `- ${r.label}`).join("\n"), ``, `Never include your PIN, password, OTP, BVN, NIN or full account/card number.`].join("\n");
}
