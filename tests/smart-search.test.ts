import { describe, it, expect } from "vitest";
import { classifyIntent, detectEntities, quickAnswerFor, suggestCorrection, relatedProblemsFor, escalationLadderFor, letterToolForGuide } from "@/lib/smart-search";
import { searchSite } from "@/lib/search";
import { GUIDES, guideBySlug, requirementsCount } from "@/lib/data";
import { TEMPLATES } from "@/lib/templates";

// Smart search + requirements (2026-12-04). Rule-based intelligence only:
// every behaviour asserted here is deterministic and registry-sourced.
describe("intent classification", () => {
  it("classifies contact, code, learn and problem queries", () => {
    expect(classifyIntent("gtbank complaint email").primary).toBe("find-contact");
    expect(classifyIntent("code to check data balance").primary).toBe("check-code");
    expect(classifyIntent("*737#").primary).toBe("check-code");
    expect(classifyIntent("what is a tier 1 account").primary).toBe("learn");
    expect(classifyIntent("is this stockbroker legit").primary).toBe("verify");
    expect(classifyIntent("my transfer is hanging").primary).toBe("fix-problem");
  });
  it("understands problem language without displaying it", () => {
    // Pidgin/problem phrasing is a comprehension signal only.
    expect(classifyIntent("dem never reverse am").primary).toBe("fix-problem");
    expect(classifyIntent("pos collect money no print").primary).toBe("fix-problem");
  });
});

describe("entity recognition", () => {
  it("recognises institutions by name, alias and abbreviation", () => {
    expect(detectEntities("gtb transfer no go").map((e) => e.label)).toContain("Guaranty Trust Bank (GTBank)");
    expect(detectEntities("guaranty trust bank debited me").length).toBeGreaterThan(0);
    expect(detectEntities("mtn data deduction").map((e) => e.label)).toContain("MTN Nigeria");
    expect(detectEntities("how do i cook rice")).toEqual([]);
  });
  it("entity + problem ranks the published problem guide first", () => {
    const r = searchSite("gtb transfer no go");
    expect(r.intent).toBe("fix-problem");
    expect(r.guides[0]?.guide.slug).toBe("failed-bank-transfer");
  });
});

describe("quick answers — genuine_verified or nothing", () => {
  it("answers the emergency number from the NCC source", () => {
    const qa = quickAnswerFor("emergency number in nigeria", "fix-problem", []);
    expect(qa?.value).toBe("112");
    expect(qa?.sourceLabel).toContain("ncc.gov.ng");
  });
  it("answers harmonised codes and bank USSD codes from their own sources", () => {
    expect(quickAnswerFor("how to check data balance", "check-code", [])?.value).toBe("*323#");
    expect(quickAnswerFor("*737#", "check-code", [])?.title).toContain("GTBank");
    expect(quickAnswerFor("how can i get my bvn number", "fix-problem", [])?.value).toBe("*565*0#");
  });
  it("answers a verified institution's complaint contact", () => {
    const entities = detectEntities("gtbank complaint email");
    const qa = quickAnswerFor("gtbank complaint email", "find-contact", entities);
    expect(qa?.kind).toBe("contact");
    expect(qa?.value).toBe("gtbankmailsupport@gtbank.com");
  });
  it("shows NO card for an institution whose contact is not verified genuine", () => {
    const entities = detectEntities("wema bank complaint email");
    expect(quickAnswerFor("wema bank complaint email", "find-contact", entities)).toBeNull();
  });
  it("shows NO card for an ordinary problem query", () => {
    expect(quickAnswerFor("my transfer is hanging since yesterday", "fix-problem", [])).toBeNull();
  });
});

describe("did you mean", () => {
  it("corrects a near-miss spelling of a known term", () => {
    expect(suggestCorrection("passpport")).toBe("passport");
    const r = searchSite("passpport");
    expect(r.total).toBe(0);
    expect(r.suggestion).toBe("passport");
  });
  it("offers nothing for gibberish or for queries that already work", () => {
    expect(suggestCorrection("xqzwkj")).toBeNull();
    expect(searchSite("failed bank transfer").suggestion).toBeNull();
  });
});

describe("panel phrasings still land (searchSite level)", () => {
  it("a POS problem surfaces the POS guides in preparation, not the published transfer guide alone", () => {
    const r = searchSite("pos no give me my money");
    expect(r.draftGuides.map((x) => x.guide.slug)).toContain("pos-failed-but-debited");
    expect(r.guides.map((x) => x.guide.slug)).not.toContain("failed-bank-transfer");
  });
  it("a NIN question surfaces the NIN enrolment guide in preparation", () => {
    const r = searchSite("how to get nin number");
    expect(r.draftGuides.map((x) => x.guide.slug)).toContain("nin-first-enrolment");
  });
});

describe("smarter guides", () => {
  it("related problems follow the journey, exclude self and previews", () => {
    const g = guideBySlug("failed-bank-transfer")!;
    const rel = relatedProblemsFor(g).map((x) => x.slug);
    expect(rel).toContain("unauthorised-debit");
    expect(rel).toContain("sent-money-to-wrong-account");
    expect(rel).toContain("escalate-complaint-to-cbn");
    expect(rel).not.toContain("failed-bank-transfer");
    expect(relatedProblemsFor(g).every((x) => x.status !== "preview")).toBe(true);
  });
  it("the escalation ladder is generated from the registry chains", () => {
    const ladder = escalationLadderFor(guideBySlug("failed-bank-transfer")!);
    expect(ladder?.steps).toHaveLength(3);
    expect(ladder?.steps[1].contactId).toBe("cbn");
    expect(ladder?.steps[2].label).toContain("FCCPC");
    expect(escalationLadderFor(guideBySlug("nin-first-enrolment")!)).toBeNull();
  });
  it("letter tools are deep-linked by guide topic where a template exists", () => {
    expect(letterToolForGuide("failed-bank-transfer")?.href).toBe("/tools/failed-transfer-letter");
    expect(letterToolForGuide("unauthorised-debit")?.href).toBe("/tools/unauthorised-debit-letter");
    expect(letterToolForGuide("nin-first-enrolment")).toBeNull();
  });
});

describe("requirements integrity (Part B)", () => {
  it("every requirement item resolves to a sourced claim in the same guide", () => {
    const bad: string[] = [];
    for (const g of GUIDES) {
      if (!g.requirements) continue;
      const claims = new Map(g.claims.map((c) => [c.id, c]));
      for (const group of Object.values(g.requirements)) {
        for (const item of group ?? []) {
          const claim = claims.get(item.claimId);
          if (!claim) bad.push(`${g.slug}: missing claim ${item.claimId}`);
          else if (!claim.sourceCodes.length) bad.push(`${g.slug}: claim ${item.claimId} has no sources`);
        }
      }
    }
    expect(bad).toEqual([]);
  });
  it("a substantial set of guides carries sourced requirements", () => {
    const withReq = GUIDES.filter((g) => requirementsCount(g) > 0);
    expect(withReq.length).toBeGreaterThanOrEqual(20);
    expect(requirementsCount(guideBySlug("correct-your-nin-details")!)).toBeGreaterThanOrEqual(4);
    expect(requirementsCount(guideBySlug("failed-bank-transfer")!)).toBe(0);
  });
  it("every letter template states what to have ready", () => {
    for (const t of TEMPLATES) expect(t.haveReady?.length, t.slug).toBeGreaterThan(0);
  });
});
