import { describe, it, expect } from "vitest"; import { evaluatePublication, type PublishCandidate } from "@/lib/evidence";
const good: PublishCandidate = { title: "T", jurisdictionCode: "NG-FED", riskTier: "high", author: "Ada", reviewer: "Bola", reviewerIsQualified: true, claims: [{ id: "c1", evidenceStatus: "human_reviewed", hasApprovedEvidence: true }], criticalLinksOk: true, sourceConflictsUnresolved: false, reviewDueAt: "2999-01-01", now: "2026-12-03" };
describe("publication gate", () => {
  it("passes a fully evidenced version", () => { expect(evaluatePublication(good).ok).toBe(true); });
  it("rejects missing claim evidence", () => { const r = evaluatePublication({ ...good, claims: [{ id: "c1", evidenceStatus: "human_reviewed", hasApprovedEvidence: false }] }); expect(r.ok).toBe(false); expect(r.reasons.join()).toContain("claim_missing_approved_evidence"); });
  it("rejects unreviewed claim status", () => { expect(evaluatePublication({ ...good, claims: [{ id: "c1", evidenceStatus: "needs_review", hasApprovedEvidence: true }] }).ok).toBe(false); });
  it("rejects overdue review", () => { expect(evaluatePublication({ ...good, reviewDueAt: "2020-01-01" }).reasons).toContain("review_overdue"); });
  it("rejects broken critical link", () => { expect(evaluatePublication({ ...good, criticalLinksOk: false }).reasons).toContain("critical_link_broken"); });
  it("rejects missing jurisdiction", () => { expect(evaluatePublication({ ...good, jurisdictionCode: null }).reasons).toContain("missing_jurisdiction"); });
  it("rejects self-approval on high-risk", () => { expect(evaluatePublication({ ...good, reviewer: "Ada" }).reasons).toContain("self_approval_forbidden_high_risk"); });
  it("rejects unresolved source conflict", () => { expect(evaluatePublication({ ...good, sourceConflictsUnresolved: true }).reasons).toContain("source_conflict_unresolved"); });
});
