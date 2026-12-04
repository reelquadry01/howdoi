import type { Guide, SourceRec } from "@/lib/data";
import { getLinkVerification } from "@/lib/verification";
import { evidenceStatusLabel } from "@/lib/public-notes";

export const CASE_KEY = "howdoi-complaints-v1";
export const ISSUES = [
 { id: "transfer", label: "Failed bank transfer", sector: "banks", guide: "failed-bank-transfer", letter: "failed-transfer-letter", regulator: "CBN", evidence: "Transaction receipt and reference" },
 { id: "fraud", label: "Unauthorised debit or suspected fraud", sector: "banks", guide: "unauthorised-debit", letter: "unauthorised-debit-letter", regulator: "CBN", evidence: "Transaction alert and bank complaint record" },
 { id: "electricity", label: "Electricity bill or meter complaint", sector: "discos", guide: "electricity-estimated-billing-complaint", letter: "electricity-billing-letter", regulator: "Applicable state electricity regulator or NERC Forum Office", evidence: "Recent bills and meter details" },
 { id: "telecom", label: "Mobile network or data complaint", sector: "telcos", guide: "telecom-complaint-escalation", letter: "telecom-complaint-letter", regulator: "NCC", evidence: "Provider ticket and billing records" },
 { id: "consumer", label: "Refund or defective purchase", sector: "", guide: "", letter: "consumer-refund-letter", regulator: "FCCPC (where applicable)", evidence: "Receipt and seller correspondence" },
 { id: "rent", label: "Tenancy or rental dispute", sector: "", guide: "lagos-tenancy-dispute-mediation", letter: "general-request-letter", regulator: "Applicable local dispute resolution service", evidence: "Tenancy agreement and payment records" },
 { id: "pension", label: "Pension complaint", sector: "pensions", guide: "", letter: "general-request-letter", regulator: "PenCom", evidence: "PFA statements and prior correspondence" },
 { id: "insurance", label: "Insurance claim complaint", sector: "insurance", guide: "", letter: "general-request-letter", regulator: "NAICOM", evidence: "Policy and claim correspondence" },
 { id: "investing", label: "Dividend or investment complaint", sector: "investing", guide: "dividend-not-paid-trace-and-claim", letter: "general-request-letter", regulator: "SEC Nigeria", evidence: "Registrar or broker correspondence" },
 { id: "other", label: "Other request or complaint", sector: "government", guide: "", letter: "general-request-letter", regulator: "Depends on the issue", evidence: "Relevant documents and correspondence" },
] as const;
export type IssueId = typeof ISSUES[number]["id"];
export const issueById = (id: string) => ISSUES.find((i) => i.id === id);
export const STAGES = [{ id: "preparing", label: "Preparing complaint" }, { id: "submitted", label: "Submitted / awaiting response" }, { id: "followup", label: "Following up" }, { id: "escalated", label: "Escalated" }, { id: "resolved", label: "Resolved" }] as const;
export type Stage = typeof STAGES[number]["id"];
export interface ComplaintCase { id: string; issue: IssueId; institution: string; stage: Stage; opened: string; followUp: string; updated: string; hasReference: boolean }
export const validDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
export function parseCases(raw: string | null): ComplaintCase[] {
  try { const list: unknown = JSON.parse(raw ?? "[]"); if (!Array.isArray(list)) return [];
    return list.filter((v): v is ComplaintCase => Boolean(v && typeof v.id === "string" && issueById(v.issue) && typeof v.institution === "string" && v.institution.length <= 100 && STAGES.some(s => s.id === v.stage) && validDate(v.opened) && (v.followUp === "" || validDate(v.followUp)) && validDate(v.updated) && typeof v.hasReference === "boolean")).slice(0,100);
  } catch { return []; }
}
export const dateKey = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const part = (type: string) => parts.find(p => p.type === type)?.value ?? "";
  return [part("year"),part("month"),part("day")].join("-");
};
export const dueForFollowUp = (c: ComplaintCase, today: string) => c.stage !== "resolved" && Boolean(c.followUp && c.followUp <= today);
export function actionPlan(id: IssueId, prior: boolean, state: string) {
  const issue = issueById(id)!;
  const urgent = id === "fraud";
  const guide = id === "rent" && state !== "Lagos" ? "" : issue.guide;
  const steps = [urgent ? "Contact your bank urgently through its official app or phone to secure your account. Do not wait for email." : "Identify the organisation responsible for the issue.", "Gather " + issue.evidence.toLowerCase() + ". Keep sensitive documents private.", prior ? "Review your previous complaint and check the applicable escalation requirements before escalating." : "Lodge a complaint through the provider’s official channel and keep the tracking reference.", "Record a follow-up date and update your case when you receive a response."];
  return { steps, guide, letter: issue.letter, regulator: issue.regulator, urgent };
}
export interface FeeRecord { slug: string; title: string; scope: string; category: string; aliases: string[]; cost: string | null; duration: string | null; status: "unknown" | "conflict" | "source-reported"; reviewed: boolean; evidence: { title: string; publisher: string; url: string | null; checked: string | null; claim: string; evidenceStatus: string }[] }
export function feeRecords(guides: Guide[], sources: SourceRec[]): FeeRecord[] {
  const byCode = new Map(sources.map(s => [s.registryCode,s]));
  return guides.filter(g => g.status !== "preview").map(g => {
    const claims = g.claims.filter(c => c.kind === "fee" || g.requirements?.fees?.some(f => f.claimId === c.id));
    const evidence = claims.flatMap(c => c.sourceCodes.flatMap(code => { const s = byCode.get(code); if (!s) return []; const v = getLinkVerification(s); return [{ title: s.title, publisher: s.publisher, url: v.verdict === "genuine_verified" ? s.url : null, checked: v.lastChecked, claim: c.statement, evidenceStatus: evidenceStatusLabel(c.evidenceStatus) }]; }));
    const conflict = claims.some(c => c.evidenceStatus === "conflict") || /\bconflict\b|internally inconsistent/i.test(g.costOfficial ?? "");
    const status = conflict ? "conflict" : g.costOfficial && evidence.some(e => e.url) ? "source-reported" : "unknown";
    return { slug:g.slug, title:g.title, scope:g.jurisdiction, category:g.categorySlug, aliases:g.aliases, cost:status === "unknown" ? null : g.costOfficial, duration:g.durationText, status, reviewed:Boolean(g.humanReviewedAt && g.reviewer && claims.length && claims.every(c => c.evidenceStatus === "human_reviewed")), evidence } as FeeRecord;
  });
}
