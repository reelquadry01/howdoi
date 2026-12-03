// Publication gate (spec §6.3): NO force-publish bypass exists. Every rejection is a named reason.
export interface PublishCandidate {
  title: string; jurisdictionCode: string | null; riskTier: "low" | "medium" | "high";
  author: string; reviewer: string | null; reviewerIsQualified?: boolean;
  claims: { id: string; evidenceStatus: string; hasApprovedEvidence: boolean }[];
  criticalLinksOk: boolean; sourceConflictsUnresolved: boolean;
  reviewDueAt: string | null; now?: string;
}
export interface GateResult { ok: boolean; reasons: string[]; }
export function evaluatePublication(c: PublishCandidate): GateResult {
  const reasons: string[] = [];
  if (!c.jurisdictionCode) reasons.push("missing_jurisdiction");
  if (c.claims.length === 0) reasons.push("no_claims");
  for (const claim of c.claims) {
    if (!claim.hasApprovedEvidence) reasons.push(`claim_missing_approved_evidence:${claim.id}`);
    if (claim.evidenceStatus !== "human_reviewed") reasons.push(`claim_not_human_reviewed:${claim.id}`);
  }
  if (!c.criticalLinksOk) reasons.push("critical_link_broken");
  if (c.sourceConflictsUnresolved) reasons.push("source_conflict_unresolved");
  if (!c.reviewer) reasons.push("missing_reviewer");
  if (c.riskTier === "high") {
    if (c.reviewer && c.reviewer === c.author) reasons.push("self_approval_forbidden_high_risk");
    if (c.reviewer && c.reviewerIsQualified === false) reasons.push("reviewer_not_qualified_high_risk");
  }
  const now = c.now ?? new Date().toISOString();
  if (!c.reviewDueAt) reasons.push("missing_review_due_date");
  else if (c.reviewDueAt < now) reasons.push("review_overdue");
  return { ok: reasons.length === 0, reasons };
}
