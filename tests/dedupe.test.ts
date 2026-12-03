import { describe, it, expect } from "vitest";
import { GUIDES, SOURCES, RETIRED_GUIDE_SLUGS, guideBySlug, sourceByCode } from "@/lib/data";
import { primarySubSectionOf } from "@/lib/taxonomy";

// Dedupe 2026-12-03: Wave 2B and the Banking mega-wave drafted overlapping
// guides in parallel, and each wave registered its own copies of the same
// CBN/NIBSS sources under colliding codes. These tests pin the resolution.
describe("dedupe — guides", () => {
  it("no duplicate guide slugs", () => {
    const slugs = GUIDES.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it("retired slugs are gone from GUIDES and redirect to a surviving guide", () => {
    for (const [retired, target] of Object.entries(RETIRED_GUIDE_SLUGS)) {
      expect(guideBySlug(retired), retired).toBeUndefined();
      expect(guideBySlug(target), target).toBeDefined();
    }
    expect(RETIRED_GUIDE_SLUGS).toEqual({
      "open-a-tier-1-bank-account": "account-tiers-explained",
      "bvn-enrolment-and-safety": "bvn-enrolment-and-linking",
      "unauthorised-debit-and-atm-dispense-error": "unauthorised-debit",
    });
  });
  it("every surviving guide has exactly one primary sub-section", () => {
    for (const g of GUIDES) expect(primarySubSectionOf(g), g.slug).toBeTruthy();
  });
});

describe("dedupe — tier accounts merge", () => {
  const g = guideBySlug("account-tiers-explained")!;
  it("keeps the 2021-vs-2023 conflict claim, resolved to 2023, with its conflict label", () => {
    const c = g.claims.find((x) => x.id === "claim-tier1-verification-conflict")!;
    expect(c).toBeDefined();
    expect(c.evidenceStatus).toBe("conflict");
    expect(c.sourceCodes).toEqual(["NG-CBN-09", "NG-CBN-04"]);
  });
  it("keeps PSB-scoped claims and both waves' aliases", () => {
    expect(g.claims.map((c) => c.id)).toEqual(expect.arrayContaining(
      ["claim-cbn-tiered-purpose", "claim-tier1-simple-docs", "claim-tier1-basic-info", "claim-cbn-tier1", "claim-tier1-psb-caps", "claim-cbn-tier-progressive"]));
    expect(g.aliases).toEqual(expect.arrayContaining(["how to open account for first time", "why my account get limit", "open bank account"]));
    expect(g.sectionSlug).toBe("accounts-bvn");
  });
});

describe("dedupe — BVN split structure", () => {
  it("safety claims from the retired combined guide survive in the hub guide", () => {
    const hub = guideBySlug("bvn-enrolment-and-linking")!;
    expect(hub.claims.map((c) => c.id)).toEqual(expect.arrayContaining(
      ["claim-bvn-no-expiry", "claim-bvn-not-account", "claim-bvn-safety"]));
    expect(hub.steps.map((s) => s.id)).toEqual(expect.arrayContaining(["keep-it-safe", "no-expiry"]));
  });
  it("retrieval keeps both provenances: current NIBSS answer + dated 2015 CBN claim", () => {
    const find = guideBySlug("find-your-bvn")!;
    const dated = find.claims.find((c) => c.id === "claim-bvn-ussd-2015")!;
    expect(dated).toBeDefined();
    expect(dated.sourceCodes).toEqual(["NG-CBN-11"]);
    expect(find.claims.map((c) => c.id)).toContain("claim-nibss-retrieve");
  });
  it("record-change rule sits in the correction guide", () => {
    const fix = guideBySlug("bvn-name-mismatch-correction")!;
    expect(fix.claims.map((c) => c.id)).toContain("claim-bvn-no-expiry");
  });
});

describe("dedupe — unauthorised debit / dispense error split", () => {
  it("the 72-hour rule lives ONLY in the dispense-error guide, sourced to the 2018 CPD FAQ", () => {
    const atm = guideBySlug("atm-debited-no-cash")!;
    const c = atm.claims.find((x) => x.id === "claim-atm-72-hours")!;
    expect(c).toBeDefined();
    expect(c.sourceCodes).toEqual(["NG-CBN-07"]);
    const un = guideBySlug("unauthorised-debit")!;
    expect(un.claims.map((x) => x.id)).not.toContain("claim-atm-72-hours");
    expect(un.steps.flatMap((s) => s.claimIds)).not.toContain("claim-atm-72-hours");
  });
  it("unauthorised-debit keeps the gap claim (no CBN timeline stated) and its own section", () => {
    const un = guideBySlug("unauthorised-debit")!;
    expect(un.claims.map((x) => x.id)).toContain("claim-no-unauth-timeline");
    expect(un.sectionSlug).toBe("charges-complaints");
    expect(primarySubSectionOf(un)).toBe("charges-complaints");
  });
});

describe("dedupe — source registry", () => {
  it("no duplicate registry codes", () => {
    const codes = SOURCES.map((s) => s.registryCode);
    expect(new Set(codes).size).toBe(codes.length);
  });
  it("every claim in every guide resolves to exactly one source record", () => {
    for (const g of GUIDES) for (const c of g.claims) for (const code of c.sourceCodes) {
      expect(sourceByCode(code), `${g.slug}/${c.id} -> ${code}`).toBeDefined();
    }
  });
  it("colliding codes now point at the documents the claims cite", () => {
    expect(sourceByCode("NG-CBN-05")!.title).toContain("Dormant Accounts");
    expect(sourceByCode("NG-CBN-06")!.title).toContain("Slashes Bank Charges");
    expect(sourceByCode("NG-CBN-07")!.title).toContain("Consumer Protection Department");
    expect(sourceByCode("NG-CBN-08")!.title).toContain("International Money Transfer Operators");
    expect(sourceByCode("NG-CBN-09")!.title).toContain("Payment Service Banks");
    expect(sourceByCode("NG-CBN-10")!.title).toContain("No Expiry Date");
    expect(sourceByCode("NG-CBN-11")!.title).toContain("FOREX Transactions");
    expect(sourceByCode("NG-CBN-12")!.title).toContain("Financial Inclusion");
    expect(sourceByCode("NG-NIBSS-02")!.title).toContain("Contact Centre");
    expect(sourceByCode("NG-NIBSS-04")!.title).toContain("Privacy Policy");
  });
});
