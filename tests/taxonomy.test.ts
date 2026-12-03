import { describe, it, expect } from "vitest";
import { GUIDES, SOURCES } from "@/lib/data";
import { groupSources, ungroupedSources, sourceSubSectionCode } from "@/lib/taxonomy";
import { TEMPLATES } from "@/lib/templates";
import { SECTIONS, GUIDE_SUBSECTION, TEMPLATE_SUBSECTION, primarySubSectionOf, guidesInSubSection, sectionPathLabel, INSTITUTION_GROUPS_TAXONOMY, institutionBySlug } from "@/lib/taxonomy";

describe("IA taxonomy — separate breakdowns + institution layer", () => {
  it("every guide has exactly one primary sub-section, and it exists", () => {
    const allSubs = new Set(SECTIONS.flatMap((s) => s.subSections.map((x) => x.slug)));
    for (const g of GUIDES) {
      const sub = primarySubSectionOf(g);
      expect(sub, `guide ${g.slug} has no primary sub-section`).toBeTruthy();
      expect(allSubs.has(sub!), `guide ${g.slug} → unknown sub-section ${sub}`).toBe(true);
    }
  });
  it("no guide is listed in two sub-sections", () => {
    const seen = new Map<string, number>();
    for (const s of SECTIONS) for (const sub of s.subSections) for (const g of guidesInSubSection(sub.slug)) seen.set(g.slug, (seen.get(g.slug) ?? 0) + 1);
    for (const [slug, n] of seen) expect(n, slug).toBe(1);
    expect(seen.size).toBe(GUIDES.length);
  });
  it("Banking & Money carries the owner's seven sub-sections (investing = shares + dividends groups)", () => {
    const titles = SECTIONS.find((s) => s.slug === "banking-money")!.subSections.map((x) => x.title);
    for (const t of ["Transfers & payments problems", "ATM, cards & POS", "Accounts & BVN", "Charges & complaints", "Loans & credit", "Savings & basics", "Shares & brokers", "Dividends & unclaimed money"]) expect(titles).toContain(t);
  });
  it("every letter template has exactly one primary sub-section", () => {
    const allSubs = new Set(SECTIONS.flatMap((s) => s.subSections.map((x) => x.slug)));
    for (const t of TEMPLATES) { expect(TEMPLATE_SUBSECTION[t.slug], t.slug).toBeTruthy(); expect(allSubs.has(TEMPLATE_SUBSECTION[t.slug])).toBe(true); }
    expect(Object.keys(GUIDE_SUBSECTION).length).toBeGreaterThan(0);
  });
  it("section path labels read Sector — Sub-section", () => {
    expect(sectionPathLabel("failed-bank-transfer")).toBe("Banking & Money — Transfers & payments problems");
    expect(sectionPathLabel("nin-first-enrolment")).toBe("Identity & documents — NIN & national ID");
  });
  it("official links: every source is grouped (federal/state → sector → sub-section), none left flat", () => {
    expect(ungroupedSources(SOURCES)).toEqual([]);
    const groups = groupSources(SOURCES);
    const groupedCount = groups.reduce((n, g) => n + g.sources.length, 0);
    expect(groupedCount).toBe(SOURCES.length);
    // federal vs state split exists and Lagos sources land in state
    expect(groups.some((g) => g.level === "federal")).toBe(true);
    const stateGroups = groups.filter((g) => g.level === "state");
    expect(stateGroups.length).toBeGreaterThan(0);
    expect(stateGroups.flatMap((g) => g.sources.map((s) => s.registryCode))).toContain("NG-LIRS-01");
    for (const s of SOURCES) expect(sourceSubSectionCode(s.registryCode), s.registryCode).toBeTruthy();
  });
  it("institution layer: banks, telcos, DisCos and registrars are complete and unique", () => {
    const byGroup = Object.fromEntries(INSTITUTION_GROUPS_TAXONOMY.map((g) => [g.slug, g.institutions.length]));
    expect(byGroup.banks).toBe(24); expect(byGroup.telcos).toBe(4); expect(byGroup.discos).toBe(11); expect(byGroup.registrars).toBeGreaterThanOrEqual(14);
    const slugs = INSTITUTION_GROUPS_TAXONOMY.flatMap((g) => g.institutions.map((i) => i.slug));
    expect(new Set(slugs).size).toBe(slugs.length);
    const telcoNames = INSTITUTION_GROUPS_TAXONOMY.find((g) => g.slug === "telcos")!.institutions.map((i) => i.name);
    for (const n of ["MTN Nigeria", "Airtel Nigeria", "Glo (Globacom)", "9mobile"]) expect(telcoNames).toContain(n);
    expect(institutionBySlug("mtn-nigeria")?.name).toBe("MTN Nigeria");
    expect(institutionBySlug("veritas-registrars")?.group.slug).toBe("registrars");
  });
});
