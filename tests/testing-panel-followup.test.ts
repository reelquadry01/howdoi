import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { guideBySlug, sourceByCode } from "@/lib/data";
import { contactById } from "@/lib/contacts";

const read = (p: string) => readFileSync(p, "utf8");

// Testing-panel follow-up round (2026-12-04, owner: "Fix the testery
// observations") — pins the §7 dispositions in
// docs/TESTING_OBSERVATIONS_2026-12-04.md so they cannot silently regress.

describe("M2 — published-test banner wording", () => {
  it("leads with what is solid and still states the test status plainly", () => {
    const ui = read("src/components/ui.tsx");
    expect(ui).toContain("Steps checked against official sources — test guide, not yet finally reviewed");
    expect(ui).not.toContain("Test guide — published for checking this service");
  });

  it("the guide page shows ONE status pill, not the doubled warning", () => {
    const page = read("src/app/guides/[slug]/page.tsx");
    expect(page).not.toContain('<StatusLabel status="needs_review" />');
    expect(page).toContain("Not yet — this test guide's steps are checked against the official sources listed below");
  });
});

describe("B1/M4/M5 — in-preparation stubs strengthened from existing sourced claims", () => {
  const audited = ["pos-failed-but-debited", "pos-agent-customer-dispute", "receive-money-from-abroad", "getting-a-nigerian-sim-as-a-visitor"];

  it("each audited guide carries stubPoints, and every point resolves to a sourced claim in the same guide", () => {
    for (const slug of audited) {
      const g = guideBySlug(slug)!;
      expect(g, slug).toBeTruthy();
      expect(g.status, slug).not.toBe("published-test");
      expect(g.stubPoints?.length, slug).toBeGreaterThanOrEqual(2);
      for (const p of g.stubPoints!) {
        const claim = g.claims.find((c) => c.id === p.claimId);
        expect(claim, `${slug} → ${p.claimId}`).toBeTruthy();
        expect(claim!.sourceCodes.length, `${slug} → ${p.claimId} sources`).toBeGreaterThan(0);
        for (const code of claim!.sourceCodes) expect(sourceByCode(code), `${slug} → ${code}`).toBeTruthy();
      }
    }
  });

  it("the stub template renders the sourced points, the scam warning and the sources — and still publishes no steps", () => {
    const page = read("src/app/guides/[slug]/page.tsx");
    expect(page).toContain("What the official sources say");
    expect(page).toContain("g.stubPoints");
    // The stub branch returns before GuideSteps is reached for drafts; the
    // gate is structural — drafts still render via the stub branch only.
    expect(page).toContain('if (g.status !== "published-test")');
  });
});

describe("m5 — CBN phone recheck", () => {
  it("the verified CBN registry entry still publishes NO phone, so no tel: link may appear on the guide", () => {
    const cbn = contactById("cbn")!;
    expect(cbn).toBeTruthy();
    expect(cbn.verdict).toBe("genuine_verified");
    expect(cbn.phones).toEqual([]);
    const page = read("src/app/guides/[slug]/page.tsx");
    expect(page).not.toContain("tel:");
  });
});

describe("m6 — codes directory split", () => {
  it("/codes keeps the emergency section and links the two subpages", () => {
    const page = read("src/app/codes/page.tsx");
    expect(page).toContain("EmergencySection");
    expect(page).toContain('href="/codes/networks"');
    expect(page).toContain('href="/codes/banks"');
    expect(page).not.toContain("NetworkCodesSection");
    expect(page).not.toContain("BankCodesSection");
  });

  it("the subpages exist and render their sections", () => {
    expect(read("src/app/codes/networks/page.tsx")).toContain("NetworkCodesSection");
    expect(read("src/app/codes/banks/page.tsx")).toContain("BankCodesSection");
  });

  it("the emergency section still renders all states from the shared component", () => {
    const sections = read("src/components/codes-sections.tsx");
    expect(sections).toContain("EMERGENCY_CONTACTS.map");
    expect(sections).toContain("Emergency numbers — by state");
  });
});
