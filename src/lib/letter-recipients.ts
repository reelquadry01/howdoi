import { contactById, contactByInstitutionName, getContactVerification, type ComplaintContact } from "@/lib/contacts";

export type RecipientIssue = "banking" | "fraud" | "telecom" | "electricity" | "consumer" | "insurance" | "pensions" | "investing" | "privacy" | "digital-lender" | "general";
export type RecipientSuggestion = { address: string; institution: string; purpose: string; sourceUrl: string; checkedAt: string; kind: "provider" | "internal" | "regulator"; basis: "verified" | "listed"; reason?: string };
/** Stage/context the composer passes in so routing can be dynamic:
 *  the letter's kind (enquiry vs complaint vs …) from the issue registry. */
export type RoutingOptions = { kind?: string; issueId?: string };
export const ISSUE_OPTIONS: { value: RecipientIssue; label: string }[] = [
  { value: "banking", label: "Banking and payments" }, { value: "fraud", label: "Unauthorised debit or bank fraud" },
  { value: "telecom", label: "Telecoms and internet" }, { value: "electricity", label: "Electricity and billing" },
  { value: "consumer", label: "Consumer goods, services or refunds" }, { value: "insurance", label: "Insurance" },
  { value: "pensions", label: "Pensions" }, { value: "investing", label: "Investments or dividends" },
  { value: "privacy", label: "Personal data misuse" }, { value: "digital-lender", label: "Digital lender abuse or harassment" },
  { value: "general", label: "General request or other issue" },
];

const FIXED_ISSUES: Record<string, RecipientIssue> = { "failed-transfer-letter": "banking", "unauthorised-debit-letter": "fraud", "telecom-complaint-letter": "telecom", "electricity-billing-letter": "electricity", "consumer-refund-letter": "consumer" };
const SECTOR_ISSUES: Record<string, RecipientIssue> = { banks: "banking", telcos: "telecom", discos: "electricity", insurance: "insurance", pensions: "pensions", investing: "investing" };
export function defaultRecipientIssue(slug: string, institution: string): RecipientIssue {
  return FIXED_ISSUES[slug] ?? SECTOR_ISSUES[contactByInstitutionName(institution)?.sector ?? ""] ?? "general";
}

const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
export function parseRecipients(raw: string): { addresses: string[]; valid: boolean } {
  const entries = raw.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
  const addresses = [...new Set(entries.map((x) => x.toLowerCase()))];
  return { addresses, valid: addresses.length <= 10 && addresses.every((x) => x.length <= 254 && EMAIL.test(x) && !x.includes("..")) && !/\r/.test(raw) };
}
export function recipientMailto(to: string, cc: string, subject: string, body: string): string | null {
  const t = parseRecipients(to), c = parseRecipients(cc);
  if (!t.valid || !c.valid || !t.addresses.length) return null;
  const copied = c.addresses.filter((x) => !t.addresses.includes(x));
  return "mailto:" + t.addresses.map(encodeURIComponent).join(",") + "?subject=" + encodeURIComponent(subject.replace(/[\r\n]+/g, " ")) + "&body=" + encodeURIComponent(body) + (copied.length ? "&cc=" + encodeURIComponent(copied.join(",")) : "");
}
const verified = (c: ComplaintContact | null | undefined): c is ComplaintContact => Boolean(c && c.sourcePageUrl && getContactVerification(c).verdict === "genuine_verified");
function suggestions(c: ComplaintContact, kind: RecipientSuggestion["kind"], basis: RecipientSuggestion["basis"], filter: (label: string) => boolean = () => true): RecipientSuggestion[] {
  return c.emails.filter((e) => filter(e.label) && parseRecipients(e.address).valid).map((e) => ({ address: e.address, institution: c.name, purpose: e.label, sourceUrl: c.sourcePageUrl!, checkedAt: c.lastCheckedAt, kind, basis }));
}
const EXPECTED_SECTOR: Partial<Record<RecipientIssue, string>> = { banking: "banks", fraud: "banks", telecom: "telcos", electricity: "discos", insurance: "insurance", pensions: "pensions", investing: "investing" };
/** Cc reasons: a rule is stated only where a sourced process supports it
 *  (CBN's resolution windows come from the CBN's own complaint FAQ);
 *  otherwise the line describes the body's own published role and leaves
 *  the choice to the user — never an invented deadline. */
const REGULATORS: Partial<Record<RecipientIssue, { id: string; purpose: RegExp; reason: string }[]>> = {
  banking: [{ id: "cbn", purpose: /consumer protection/i, reason: "The CBN's guidance gives your bank 2 weeks to resolve most complaints (30 days for excess charges and loans) — copy the Consumer Protection Department if your bank has not resolved yours." }],
  fraud: [{ id: "cbn", purpose: /consumer protection/i, reason: "The CBN's guidance gives your bank 2 weeks to resolve most complaints (30 days for excess charges and loans) — copy the Consumer Protection Department if your bank has not resolved yours." }],
  telecom: [{ id: "ncc", purpose: /consumer complaints/i, reason: "Copy the NCC if your network has not resolved your complaint — include the ticket ID your network gave you." }],
  consumer: [{ id: "fccpc", purpose: /^consumer complaints/i, reason: "The FCCPC is the backstop for consumer complaints that no sector regulator will own." }],
  insurance: [{ id: "naicom", purpose: /insurance complaints/i, reason: "NAICOM steps in after your insurer's own complaint process." }],
  pensions: [{ id: "pencom", purpose: /complaints about/i, reason: "PenCom takes complaints about pension administrators directly." }],
  investing: [{ id: "sec-nigeria", purpose: /investor complaints/i, reason: "The SEC takes investor complaints about registrars, brokers and listed companies." }],
  privacy: [{ id: "ndpc", purpose: /data.privacy complaints/i, reason: "The NDPC handles complaints about misuse of your personal data." }],
  "digital-lender": [{ id: "fccpc", purpose: /digital lender abuse/i, reason: "The FCCPC's digital-lender taskforce takes reports of loan-app harassment and abuse." }],
};
/** Federal MDAs whose unresolved service-failure complaints can be copied
 *  to SERVICOM (registry ids). State agencies (LSETF, Lagos Judiciary)
 *  and private providers are deliberately absent — SERVICOM is federal. */
export const SERVICOM_ESCALATION_IDS: ReadonlySet<string> = new Set([
  "cac", "nis", "nimc", "nrs", "nafdac", "ptad", "nelfund", "fsb", "itf",
  "ohcsf", "oagf", "nde", "nepc", "mfa", "jamb", "neco",
]);
const SERVICOM_REASON = "SERVICOM handles complaints about service failure in federal government offices — copy it if the office has not resolved your complaint.";
export function recipientSuggestions(institution: string, issue: RecipientIssue, followUp: boolean, opts?: RoutingOptions) {
  const contact = contactByInstitutionName(institution);
  const expected = EXPECTED_SECTOR[issue];
  const compatible = !expected || contact?.sector === expected;
  const isVerified = verified(contact);
  const provider = compatible && isVerified ? suggestions(contact, "provider", "verified") : [];
  // Listed-not-verified mailboxes: published on the institution's own site
  // (or its official statement) but not yet independently corroborated.
  // They are offered clearly flagged, never prefilled as the primary.
  const listed = compatible && contact && contact.sourcePageUrl && getContactVerification(contact).verdict !== "genuine_verified"
    ? suggestions(contact, "provider", "listed")
    : [];
  const internalPattern = /internal escalation|ombudsman|consumer protection|anti.corruption/i;
  let regular = provider.filter((p) => !internalPattern.test(p.purpose) && (!/fraud/i.test(p.purpose) || issue === "fraud"));
  // Stage-aware ordering: a complaint or follow-up leads with the
  // complaints mailbox; an enquiry leads with the enquiries mailbox.
  const preferComplaint = followUp || opts?.kind === "complaint";
  const preferEnquiry = !followUp && opts?.kind === "enquiry";
  if (preferComplaint) regular = [...regular].sort((a, b) => Number(/complaint/i.test(b.purpose)) - Number(/complaint/i.test(a.purpose)));
  else if (preferEnquiry) regular = [...regular].sort((a, b) => Number(/enquir|general/i.test(b.purpose)) - Number(/enquir|general/i.test(a.purpose)));
  const primary = (issue === "fraud" ? regular.find((p) => /fraud/i.test(p.purpose)) : undefined) ?? regular[0];
  const internal = followUp ? provider.filter((p) => internalPattern.test(p.purpose)).map((p) => ({ ...p, kind: "internal" as const })) : [];
  const regulators = followUp ? (REGULATORS[issue] ?? []).flatMap((r) => {
    const c = contactById(r.id);
    return verified(c) ? suggestions(c, "regulator", "verified", (label) => r.purpose.test(label)).map((p) => ({ ...p, reason: r.reason })) : [];
  }).filter((p) => !provider.some((x) => x.address === p.address)) : [];
  // SERVICOM escalation for federal MDAs, any issue route, follow-up only.
  if (followUp && contact && SERVICOM_ESCALATION_IDS.has(contact.id)) {
    const sc = contactById("servicom");
    if (verified(sc)) {
      for (const p of suggestions(sc, "regulator", "verified").map((x) => ({ ...x, reason: SERVICOM_REASON }))) {
        if (!regulators.some((x) => x.address === p.address) && !provider.some((x) => x.address === p.address)) regulators.push(p);
      }
    }
  }
  return { primary, provider: regular, listed, internal, regulators, contact, needsConfirmation: Boolean(contact && !isVerified), compatible };
}

/** Department + postal-address suggestions for an institution, from the
 *  registry — used by the composer to address the letter properly. */
export function departmentSuggestions(institution: string): { departments: string[]; address: string | null } {
  const c = contactByInstitutionName(institution);
  return { departments: c?.departments ?? [], address: c?.address ?? null };
}
