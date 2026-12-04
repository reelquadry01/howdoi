import { describe, it, expect } from "vitest";
import { LETTER_ISSUES, issueCoverage } from "@/lib/dynamic-letters";
import { departmentSuggestions, recipientSuggestions } from "@/lib/letter-recipients";

/**
 * Correspondence Studio routing — newer categories (2026-12-04).
 *
 * Coverage pin: EVERY one of the 68 issue types must resolve to exactly
 * one honest state — (a) a verified recipient, (b) a listed-but-flagged
 * recipient, or (c) the explicit no-contact state the composer explains
 * (recipient is the user's own counterparty: landlord, employer, school,
 * seller — or an institution with no confirmed contact). A silently
 * empty resolution is a failure: the classifier must always answer.
 *
 * Baseline before this round (measured 2026-12-04 against the live
 * routing code): VERIFIED 19 · UNVERIFIED-ONLY 1 · NOTHING 48, with all
 * 11 newer-category issues that name an institution (NELFUND,
 * scholarships, PTAD ×3, NDE, LSETF, BOI, OHCSF promotion, IPPIS
 * payroll, FHC affidavit) resolving to NOTHING.
 */
describe("studio coverage — all 68 issues resolve to an honest state", () => {
  it("classifies every issue, with the pinned after-counts", () => {
    expect(LETTER_ISSUES).toHaveLength(68);
    const counts = { verified: 0, listed: 0, none: 0 };
    for (const issue of LETTER_ISSUES) {
      const { state } = issueCoverage(issue);
      expect(["verified", "listed", "none"], issue.id).toContain(state);
      counts[state] += 1;
    }
    // After: the five single-institution newer categories resolve to
    // verified recipients (PTAD, NDE, LSETF, BOI) or listed-flagged
    // (NELFUND, scholarships). The remaining "none" states are the
    // counterparty-typed issues and named gaps (FHC email, FCSC).
    expect(counts).toEqual({ verified: 23, listed: 2, none: 43 });
  });

  it("the newer categories never fall into the silent-empty state", () => {
    const byId = Object.fromEntries(LETTER_ISSUES.map((i) => [i.id, issueCoverage(i).state]));
    expect(byId["ptad-enquiry"]).toBe("verified");
    expect(byId["nde-enquiry"]).toBe("verified");
    expect(byId["lsetf-enquiry"]).toBe("verified");
    expect(byId["boi-enquiry"]).toBe("verified");
    expect(byId["nelfund-enquiry"]).toBe("listed");
    expect(byId["scholarship-enquiry"]).toBe("listed");
  });
});

describe("spot: NELFUND enquiry", () => {
  const issue = LETTER_ISSUES.find((i) => i.id === "nelfund-enquiry")!;
  it("pre-selects NELFUND and offers its listed mailbox, flagged — never prefilled as verified", () => {
    expect(issue.organisation).toBe("Nigerian Education Loan Fund (NELFUND)");
    expect(issue.department).toBe("NELFUND Student Support");
    const r = recipientSuggestions(issue.organisation!, issue.route, false, { kind: issue.kind, issueId: issue.id });
    expect(r.primary).toBeUndefined();
    expect(r.listed.map((p) => p.address)).toEqual(["info@nelf.gov.ng"]);
    expect(r.listed[0].basis).toBe("listed");
    expect(r.needsConfirmation).toBe(true);
  });
});

describe("spot: PTAD pension arrears escalation", () => {
  const inst = "Pension Transitional Arrangement Directorate (PTAD)";
  it("enquiry stage leads with the enquiries mailbox", () => {
    const r = recipientSuggestions(inst, "pensions", false, { kind: "enquiry", issueId: "ptad-enquiry" });
    expect(r.primary?.address).toBe("info@ptad.gov.ng");
    expect(r.primary?.basis).toBe("verified");
    expect(r.regulators).toEqual([]);
  });
  it("follow-up leads with the complaints mailbox and offers SERVICOM as escalation Cc", () => {
    const r = recipientSuggestions(inst, "pensions", true, { kind: "request", issueId: "pension-arrears" });
    expect(r.primary?.address).toBe("complaints@ptad.gov.ng");
    const servicom = r.regulators.find((p) => p.address === "info@servicom.gov.ng");
    expect(servicom).toBeTruthy();
    expect(servicom!.kind).toBe("regulator");
    expect(servicom!.reason).toContain("SERVICOM");
  });
  it("department and postal address come from the registry", () => {
    const d = departmentSuggestions(inst);
    expect(d.departments).toContain("Pensioner Support Services Department");
    expect(d.address).toContain("Katsina Ala Crescent");
  });
});

describe("spot: LSETF complaint", () => {
  const inst = "Lagos State Employment Trust Fund (LSETF)";
  it("resolves to LSETF's verified mailbox", () => {
    const r = recipientSuggestions(inst, "general", false, { kind: "complaint", issueId: "lsetf-enquiry" });
    expect(r.primary?.address).toBe("info@lsetf.ng");
    expect(r.primary?.basis).toBe("verified");
  });
  it("never offers the federal SERVICOM escalation for a Lagos State agency", () => {
    const r = recipientSuggestions(inst, "general", true, { kind: "complaint", issueId: "lsetf-enquiry" });
    expect(r.regulators.map((p) => p.address)).not.toContain("info@servicom.gov.ng");
  });
  it("but a federal agency follow-up does offer SERVICOM", () => {
    const r = recipientSuggestions("National Identity Management Commission (NIMC)", "general", true, { kind: "complaint" });
    expect(r.regulators.map((p) => p.address)).toContain("info@servicom.gov.ng");
  });
});

describe("listed (unverified) mailboxes are flagged, never prefilled", () => {
  it("NIMC: listed with basis, primary stays empty", () => {
    const r = recipientSuggestions("NIMC", "general", false);
    expect(r.primary).toBeUndefined();
    expect(r.listed.map((p) => p.address)).toEqual([
      "nimccustomercare@nimc.gov.ng",
      "nimcmodification@nimc.gov.ng",
    ]);
    expect(r.listed.every((p) => p.basis === "listed")).toBe(true);
  });
  it("stage ordering: a complaint to PTAD and an enquiry to PTAD pick different mailboxes", () => {
    const inst = "Pension Transitional Arrangement Directorate (PTAD)";
    expect(recipientSuggestions(inst, "pensions", false, { kind: "complaint" }).primary?.address).toBe("complaints@ptad.gov.ng");
    expect(recipientSuggestions(inst, "pensions", false, { kind: "enquiry" }).primary?.address).toBe("info@ptad.gov.ng");
  });
});
