import { contactById, contactByInstitutionName, getContactVerification, type ComplaintContact } from "@/lib/contacts";

export type RecipientIssue = "banking" | "fraud" | "telecom" | "electricity" | "consumer" | "insurance" | "pensions" | "investing" | "privacy" | "digital-lender" | "general";
export type RecipientSuggestion = { address: string; institution: string; purpose: string; sourceUrl: string; checkedAt: string; kind: "provider" | "internal" | "regulator" };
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
function suggestions(c: ComplaintContact, kind: RecipientSuggestion["kind"], filter: (label: string) => boolean = () => true): RecipientSuggestion[] {
  return c.emails.filter((e) => filter(e.label) && parseRecipients(e.address).valid).map((e) => ({ address: e.address, institution: c.name, purpose: e.label, sourceUrl: c.sourcePageUrl!, checkedAt: c.lastCheckedAt, kind }));
}
const EXPECTED_SECTOR: Partial<Record<RecipientIssue, string>> = { banking: "banks", fraud: "banks", telecom: "telcos", electricity: "discos", insurance: "insurance", pensions: "pensions", investing: "investing" };
const REGULATORS: Partial<Record<RecipientIssue, { id: string; purpose: RegExp }[]>> = {
  banking: [{ id: "cbn", purpose: /consumer protection/i }],
  fraud: [{ id: "cbn", purpose: /consumer protection/i }],
  telecom: [{ id: "ncc", purpose: /consumer complaints/i }],
  consumer: [{ id: "fccpc", purpose: /^consumer complaints/i }],
  insurance: [{ id: "naicom", purpose: /insurance complaints/i }],
  pensions: [{ id: "pencom", purpose: /complaints about/i }],
  investing: [{ id: "sec-nigeria", purpose: /investor complaints/i }],
  privacy: [{ id: "ndpc", purpose: /data.privacy complaints/i }],
  "digital-lender": [{ id: "fccpc", purpose: /digital lender abuse/i }],
};
export function recipientSuggestions(institution: string, issue: RecipientIssue, followUp: boolean) {
  const contact = contactByInstitutionName(institution);
  const expected = EXPECTED_SECTOR[issue];
  const compatible = !expected || contact?.sector === expected;
  const provider = compatible && verified(contact) ? suggestions(contact, "provider") : [];
  const internalPattern = /internal escalation|ombudsman|consumer protection|anti.corruption/i;
  const regular = provider.filter((p) => !internalPattern.test(p.purpose) && (!/fraud/i.test(p.purpose) || issue === "fraud"));
  const primary = (issue === "fraud" ? regular.find((p) => /fraud/i.test(p.purpose)) : undefined) ?? regular[0];
  const internal = followUp ? provider.filter((p) => internalPattern.test(p.purpose)).map((p) => ({ ...p, kind: "internal" as const })) : [];
  const regulators = followUp ? (REGULATORS[issue] ?? []).flatMap((r) => {
    const c = contactById(r.id);
    return verified(c) ? suggestions(c, "regulator", (label) => r.purpose.test(label)) : [];
  }).filter((p) => !provider.some((x) => x.address === p.address)) : [];
  return { primary, provider: regular, internal, regulators, contact, needsConfirmation: Boolean(contact && !verified(contact)), compatible };
}
