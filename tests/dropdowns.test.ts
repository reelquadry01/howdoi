import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { STATE_REGISTRY, SOURCES, guideBySlug, guideAudiences, sourceByCode, type StateRec } from "@/lib/data";
import { COMPLAINT_CONTACTS, CONTACT_SECTORS, type ComplaintContact } from "@/lib/contacts";
import { SECTIONS } from "@/lib/taxonomy";
import { TOOL_CATALOG } from "@/lib/site";
import {
  contactSectorGroups, contactsMenu, letterInstitutionGroups, stateJumpGroups,
  requestStateOptions, requestCategoryGroups, topicsMenu, toolsMenu, guideCheckedDate,
} from "@/lib/dropdowns";
import { searchSite } from "@/lib/search";

const read = (p: string) => readFileSync(p, "utf8");

const fakeContact = (over: Partial<ComplaintContact>): ComplaintContact => ({
  id: "fixture-bank", name: "Fixture Bank", sector: "banks", officialDomain: "fixture.example",
  emails: [], phone: null, portalUrl: null, sourcePageUrl: "https://fixture.example/contact",
  lastCheckedAt: null, verdict: "unverified", matchNames: ["Fixture Bank"],
  ...over,
} as ComplaintContact);

describe("drop-down option data is registry-driven (lib/dropdowns)", () => {
  it("contact sector groups cover every registry contact exactly once, in sector order", () => {
    const groups = contactSectorGroups();
    expect(groups.map((g) => g.key)).toEqual(CONTACT_SECTORS.map((s) => s.key).filter((k) => groups.some((g) => g.key === k)));
    const all = groups.flatMap((g) => g.contacts.map((c) => c.id));
    expect(all.length).toBe(COMPLAINT_CONTACTS.length);
    expect(new Set(all).size).toBe(COMPLAINT_CONTACTS.length);
  });

  it("a fixture contact added to the data appears in the groups and the contacts menu counts", () => {
    const groups = contactSectorGroups([...COMPLAINT_CONTACTS, fakeContact({})]);
    expect(groups.find((g) => g.key === "banks")!.contacts.some((c) => c.id === "fixture-bank")).toBe(true);
    const menu = contactsMenu([...COMPLAINT_CONTACTS, fakeContact({})]);
    expect(menu.reduce((n, s) => n + s.count, 0)).toBe(COMPLAINT_CONTACTS.length + 1);
    expect(menu.find((s) => s.key === "discos")!.count).toBe(11);
    expect(menu.every((s) => s.href === `/complaint-contacts#sector-${s.key}`)).toBe(true);
  });

  it("letter institution pick-lists span the FULL registry with the template's sector first", () => {
    for (const [listGroup, home] of [["banks", "banks"], ["discos", "discos"], ["telcos", "telcos"], ["offices", "government"]] as const) {
      const groups = letterInstitutionGroups(listGroup);
      expect(groups[0].key).toBe(home);
      expect(groups.reduce((n, g) => n + g.contacts.length, 0)).toBe(COMPLAINT_CONTACTS.length);
    }
    const withFixture = letterInstitutionGroups("banks", [...COMPLAINT_CONTACTS, fakeContact({})]);
    expect(withFixture[0].contacts.some((c) => c.name === "Fixture Bank")).toBe(true);
    // Registrars, insurers and PFAs — unreachable from the old pick-lists — are present.
    const names = letterInstitutionGroups("banks").flatMap((g) => g.contacts.map((c) => c.name));
    expect(names).toContain("Veritas Registrars");
    expect(names.some((n) => /Pension/i.test(n))).toBe(true);
  });

  it("state jump covers all 36 states + FCT, grouped by region; a fixture state appears", () => {
    const groups = stateJumpGroups();
    const all = groups.flatMap((g) => g.states);
    expect(all.length).toBe(37);
    expect(all.some((s) => s.code === "NG-FC")).toBe(true);
    expect(all.every((s) => s.href === `/states#state-${s.code}`)).toBe(true);
    const fixture = { name: "Fixture State", code: "NG-FX", region: "South West", wave: 9, coverage: "not_started", slots: [] } as unknown as StateRec;
    expect(stateJumpGroups([...STATE_REGISTRY, fixture]).flatMap((g) => g.states).some((s) => s.code === "NG-FX")).toBe(true);
  });

  it("request-a-guide states are nationwide + the whole registry (no hand-typed shortlist)", () => {
    const opts = requestStateOptions();
    expect(opts.length).toBe(38);
    expect(opts[0]).toBe("Nationwide (federal)");
    for (const s of STATE_REGISTRY) expect(opts).toContain(s.name);
  });

  it("topics menu mirrors the taxonomy: every section and sub-section, fixture included", () => {
    const menu = topicsMenu();
    expect(menu.map((m) => m.slug)).toEqual(SECTIONS.map((s) => s.slug));
    for (const sec of SECTIONS) {
      const m = menu.find((x) => x.slug === sec.slug)!;
      expect(m.subs.map((s) => s.slug)).toEqual(sec.subSections.map((s) => s.slug));
    }
    const fixture = [...SECTIONS, { slug: "fixture", title: "Fixture", subSections: [{ slug: "fx-sub", title: "FX Sub", description: "" }] }];
    expect(topicsMenu(fixture as typeof SECTIONS).some((m) => m.slug === "fixture")).toBe(true);
  });

  it("tools menu covers every catalogue tool exactly once", () => {
    const hrefs = toolsMenu().flatMap((g) => g.tools.map((t) => t.href)).sort();
    expect(hrefs).toEqual(TOOL_CATALOG.map((t) => t.href).sort());
  });

  it("request category groups cover every section and sub-section of the taxonomy", () => {
    const groups = requestCategoryGroups();
    expect(groups.map((g) => g.section)).toEqual(SECTIONS.map((s) => s.title));
    expect(groups.reduce((n, g) => n + g.options.length, 0)).toBe(SECTIONS.reduce((n, s) => n + s.subSections.length, 0));
  });

  it("guideCheckedDate is the latest check date among the guide's cited sources", () => {
    const g = guideBySlug("failed-bank-transfer")!;
    const expected = g.claims.flatMap((c) => c.sourceCodes).map((code) => sourceByCode(code)?.lastCheckedAt ?? null).filter(Boolean).sort().at(-1);
    expect(guideCheckedDate(g)).toBe(expected);
    expect(SOURCES.length).toBeGreaterThan(0);
  });
});

describe("search drop-down filters (audience / type / sort)", () => {
  it("audience filter keeps only guides tagged for that audience", () => {
    const g = guideBySlug("failed-bank-transfer")!;
    const tags = guideAudiences(g);
    for (const tag of tags) {
      expect(searchSite("failed bank transfer", { audience: tag }).guides.some((r) => r.guide.slug === g.slug)).toBe(true);
    }
    const missing = (["resident", "diaspora", "visitor"] as const).filter((t) => !tags.includes(t));
    for (const tag of missing) {
      expect(searchSite("failed bank transfer", { audience: tag }).guides.some((r) => r.guide.slug === g.slug)).toBe(false);
    }
  });

  it("type filter returns only its own group", () => {
    const contactsOnly = searchSite("gtbank", { type: "contacts" });
    expect(contactsOnly.guides.length).toBe(0);
    expect(contactsOnly.tools.length).toBe(0);
    expect(contactsOnly.sources.length).toBe(0);
    expect(contactsOnly.contacts.length).toBeGreaterThan(0);
    expect(contactsOnly.total).toBe(contactsOnly.contacts.length);
    const toolsOnly = searchSite("letter", { type: "tools" });
    expect(toolsOnly.guides.length + toolsOnly.contacts.length + toolsOnly.sources.length).toBe(0);
    expect(toolsOnly.tools.length).toBeGreaterThan(0);
  });

  it("sort A–Z orders guides by title; sort Recently checked orders sources by check date", () => {
    const az = searchSite("bank", { sort: "az" });
    const titles = az.guides.map((r) => r.guide.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
    const checked = searchSite("cbn", { sort: "checked" });
    const dates = checked.sources.map((r) => r.source.lastCheckedAt ?? "");
    expect(dates).toEqual([...dates].sort().reverse());
  });
});

describe("drop-down wiring in components (source shape)", () => {
  it("letter tools use the registry select, not the old datalist", () => {
    const src = read("src/components/letter-engine.tsx");
    expect(src).toContain("letterInstitutionGroups");
    expect(src).not.toContain("datalist");
    expect(src).toContain("__other__");
  });

  it("search page carries audience, type and sort selects", () => {
    const src = read("src/components/search-client.tsx");
    expect(src).toContain('name="audience"');
    expect(src).toContain('name="type"');
    expect(src).toContain('name="sort"');
  });

  it("header carries the topics/tools/contacts drop-downs and the mobile extras", () => {
    const chrome = read("src/components/chrome.tsx");
    expect(chrome).toContain("TopicsMenu");
    expect(chrome).toContain("ToolsMenu");
    expect(chrome).toContain("ContactsMenu");
    expect(chrome).toContain("MobileNavExtras");
    const menus = read("src/components/nav-menus.tsx");
    expect(menus).toContain("topicsMenu()");
    expect(menus).toContain("stateJumpGroups()");
  });

  it("contacts directory carries the institution jump select; request form uses registry options", () => {
    expect(read("src/components/complaint-contacts-client.tsx")).toContain('id="cc-jump"');
    const client = read("src/components/client.tsx");
    expect(client).toContain("requestStateOptions()");
    expect(client).toContain("requestCategoryGroups()");
    expect(client).not.toContain('"Other"].map');
  });
});
