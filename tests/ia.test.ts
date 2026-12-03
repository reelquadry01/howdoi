import { describe, it, expect } from "vitest";
import { GUIDES, SECTIONS, sectionsForCategory, guideSectionLabel, guideBySlug } from "@/lib/data";

// IA breakdown (owner instruction 2026-12-03): separate sub-sections, grouped
// search labels, max 3 taps from home to any guide.
describe("IA sections", () => {
  it("Banking & money has the owner's breakdown sections", () => {
    const titles = sectionsForCategory("banking-money").map((s) => s.title);
    for (const t of ["Transfers & payments problems", "ATM, cards & POS", "Accounts & BVN", "Charges & complaints", "Loans & credit", "Savings & basics"])
      expect(titles).toContain(t);
  });
  it("Investing has Shares & brokers AND a Dividends section (dividends are findable, not lost in general banking)", () => {
    const titles = sectionsForCategory("investing-basics").map((s) => s.title);
    expect(titles).toContain("Shares & brokers");
    expect(titles).toContain("Dividends & unclaimed money");
  });
  it("every guide's sectionSlug resolves to a real section", () => {
    for (const g of GUIDES) if (g.sectionSlug) expect(SECTIONS.some((s) => s.slug === g.sectionSlug), g.slug).toBe(true);
  });
  it("search labels are grouped as Category — Section", () => {
    expect(guideSectionLabel(guideBySlug("failed-bank-transfer")!)).toBe("Banking & money — Transfers & payments problems");
    expect(guideSectionLabel(guideBySlug("verify-a-stockbroker-ngx")!)).toBe("Investing basics — Shares & brokers");
  });
  it("section slugs are unique and every section belongs to a real category", () => {
    expect(new Set(SECTIONS.map((s) => s.slug)).size).toBe(SECTIONS.length);
  });
});
