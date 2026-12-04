import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkLink } from "@/lib/tools";
import { searchDraftGuides, searchGuides, searchSite } from "@/lib/search";

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

// Testing panel 2026-12-04 — regressions for the findings in
// docs/TESTING_OBSERVATIONS_2026-12-04.md (§6 dispositions).

describe("M6 — Check-a-Link names the institution actually being imitated", () => {
  it("nimc-gov.ng is explained as a copy of nimc.gov.ng, not ncc.gov.ng", () => {
    const r = checkLink("https://nimc-gov.ng/enrol");
    expect(r.kind).toBe("lookalike");
    expect(r.flags.join(" ")).toContain("nimc.gov.ng");
    expect(r.flags.join(" ")).not.toContain("ncc.gov.ng");
  });
  it("cbnng.com is still explained as a copy of cbn.gov.ng", () => {
    const r = checkLink("https://cbnng.com/verify");
    expect(r.kind).toBe("lookalike");
    expect(r.flags.join(" ")).toContain("cbn.gov.ng");
  });
  it("a genuine NIMC address still verifies", () => {
    const r = checkLink("https://nimc.gov.ng/nin/");
    expect(r.kind).toBe("verified_match");
  });
});

describe("B1/M3/M4/M5 — draft guides discoverable, honestly labelled, never mixed into verified results", () => {
  it("published search still returns ONLY published guides", () => {
    for (const q of ["atm swallow my card", "how to get nin number", "pos no give me my money", "passport renewal"]) {
      expect(searchGuides(q).every((r) => (r.guide.status === "published-test" || r.guide.status === "service-guide")), q).toBe(true);
    }
  });
  it("the trader's POS question now finds a POS guide in preparation", () => {
    const slugs = searchDraftGuides("pos no give me my money").map((r) => r.guide.slug);
    expect(slugs.some((s) => s.includes("pos")), JSON.stringify(slugs)).toBe(true);
  });
  it("the ATM question finds the ATM guide in preparation", () => {
    const slugs = searchDraftGuides("atm swallow my card").map((r) => r.guide.slug);
    expect(slugs).toContain("atm-swallowed-my-card");
  });
  it("Bisi's NIN question finds a NIN guide in preparation (not only a TIN link)", () => {
    const top = searchDraftGuides("how to get nin number")[0];
    expect(top?.guide.slug).toContain("nin");
  });
  it("draft search never returns preview fixtures", () => {
    for (const q of ["nin correction", "register business", "nepa bill", "passport", "bvn", "sim"]) {
      expect(searchDraftGuides(q).every((r) => r.guide.status === "draft"), q).toBe(true);
    }
  });
  it("nonsense still returns nothing anywhere — no invented answers", () => {
    const q = "how to get a free scholarship to canada with full funding xyz";
    expect(searchDraftGuides(q)).toEqual([]);
    const site = searchSite(q);
    expect(site.draftGuides).toEqual([]);
    expect(site.guides).toEqual([]);
    expect(site.tools).toEqual([]);
    expect(site.sources).toEqual([]);
    // 2026-12-04: "scholarship" now matches one real directory contact
    // (the Education Ministry's scholarship department, added in the
    // newer-categories round). A registry contact card is data, not an
    // invented answer — the no-invention pin above still covers every
    // answer-bearing group, and this pin fails if that contact goes.
    expect(site.contacts.map((c) => c.contact.id)).toEqual(["fsb"]);
    expect(site.total).toBe(1);
  });
  it("searchSite carries the draft group separately from verified results", () => {
    const site = searchSite("atm swallow my card");
    expect(site.guides).toEqual([]);
    expect(site.draftGuides.map((r) => r.guide.slug)).toContain("atm-swallowed-my-card");
  });
  it("the results page renders the labelled in-preparation group", () => {
    const client = read("src/components/search-client.tsx");
    expect(client).toContain("Guides in preparation");
    expect(client).toContain("still being checked");
    const ui = read("src/components/ui.tsx");
    expect(ui).toContain("Short answer available");
  });
  it("combobox suggestions label drafts as in preparation", () => {
    const box = read("src/components/search-box.tsx");
    expect(box).toContain("Guides in preparation");
    expect(box).toContain("Short answer only — full guide still being checked");
  });
});

describe("M1 — no horizontal scrolling at 320px (WCAG 1.4.10 reflow)", () => {
  it("nav items are shrinkable with truncating labels and a narrow icon pill", () => {
    const chrome = read("src/components/chrome.tsx");
    expect(chrome).toContain("min-w-0");
    expect(chrome).toContain("truncate");
    expect(chrome).toContain("w-full flex-col");
    expect(chrome).toContain("w-8 items-center justify-center rounded-full min-[360px]:w-10");
  });
  it("the long CBN portal buttons can wrap instead of forcing page width", () => {
    // Root causes found in retest (the panel's first guess — the bottom
    // nav — was wrong; the nav only stretched to a layout viewport that
    // content had already widened):
    //  - at 320px: the unbreakable "(complaintsportal.cbn.gov.ng)" button
    //    label inside a padded step card pushed the page to 335px;
    //  - at 195px (200% zoom): the header's labelled Menu button, mono
    //    domain strings in evidence/verification lines, and the same
    //    domain as plain text inside the colophon's source notes.
    // All now wrap ([overflow-wrap:anywhere]) or compact (header below
    // 260px); verified in a real browser at both widths, guide + home.
    expect(read("src/app/guides/[slug]/page.tsx")).toContain("[overflow-wrap:anywhere]");
    expect(read("src/components/ui.tsx")).toContain("[overflow-wrap:anywhere]");
    expect(read("src/components/verification.tsx")).toContain("[overflow-wrap:anywhere]");
    expect(read("src/components/guide-experience.tsx")).toContain("[overflow-wrap:anywhere]");
    expect(read("src/components/chrome.tsx")).toContain('min-[260px]:inline');
  });
});

describe("m1 — Enter with no highlighted suggestion submits the search", () => {
  it("the combobox requests form submission explicitly", () => {
    const box = read("src/components/search-box.tsx");
    expect(box).toContain("requestSubmit()");
    expect(box).toContain('e.key === "Enter" && active < 0');
  });
});

describe("m2/m3/m4 — small polish fixes from the panel", () => {
  it("homepage hero search opts into the '/' shortcut like /search does", () => {
    expect(read("src/app/page.tsx")).toContain('variant="hero" shortcut');
  });
  it("the guide has no duplicate 'Share this guide' H2 (WhatsApp card renamed)", () => {
    const blend = read("src/components/blend.tsx");
    expect(blend).not.toContain(">Share this guide<");
    expect(blend).toContain("The short version — for WhatsApp");
  });
  it("homepage topic links have comfortable touch targets", () => {
    expect(read("src/app/page.tsx")).toContain('className="landing-topic"');
    expect(read("src/app/globals.css")).toMatch(/\.landing-topic \{[^}]*min-height:68px/);
  });
});
