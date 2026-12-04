import {describe,it,expect} from "vitest";import {HUB_SERVICES,SERVICE_HUBS,HUB_ENTRIES} from "@/lib/service-hubs";import {LETTER_ISSUES} from "@/lib/dynamic-letters";import {TOOL_CATALOG} from "@/lib/site";import {searchSite} from "@/lib/search";describe("detailed service hubs",()=>{it("all six hubs resolve detailed services and correspondence",()=>{expect(SERVICE_HUBS.length).toBe(6);for(const h of SERVICE_HUBS)for(const id of h.ids)expect(HUB_SERVICES.some(s=>s.id===id)).toBe(true);for(const s of HUB_SERVICES){expect(s.steps.length).toBeGreaterThanOrEqual(4);expect(s.documents.length).toBeGreaterThan(0);expect(s.eligibility.length).toBeGreaterThan(0);expect(s.problems.length).toBeGreaterThan(0);expect(s.cost).toBeTruthy();expect(s.timing).toBeTruthy();expect(s.url.startsWith("https://")).toBe(true);expect(LETTER_ISSUES.some(i=>i.id===s.mail)).toBe(true);}for(const h of HUB_ENTRIES)expect(TOOL_CATALOG.some(t=>t.href===h.href)).toBe(true);});it("offers enquiry, application and proposal as real letter types",()=>{for(const k of ["enquiry","application","proposal"])expect(LETTER_ISSUES.some(i=>i.kind===k)).toBe(true);});});
describe("panel PR #2 retest — hubs", () => {
  it("every module carries a scheme status (major 4)", () => { for (const s of HUB_SERVICES) { expect(s.status, s.id).toBeTruthy(); expect(["open", "unconfirmed", "reference"]).toContain(s.status.kind); expect(s.status.text.length).toBeGreaterThan(10); } });
  it("PTAD states the I Am Alive suspension consequence prominently (blocker B4)", () => { const ptad = HUB_SERVICES.find((s) => s.id === "ptad")!; expect(ptad.timing).toContain("suspended from the pension payroll"); expect(ptad.timing).toContain("arrears"); expect(ptad.summary).toContain("suspends your pension"); });
  it("LSETF states amounts per category; BOI states none are published (major 10)", () => { const lsetf = HUB_SERVICES.find((s) => s.id === "lsetf")!; expect(lsetf.cost).toContain("₦50,000–₦500,000"); expect(lsetf.cost).toContain("₦500,000–₦5,000,000"); expect(lsetf.cost).toContain("9%"); expect(lsetf.timing.startsWith("Not published")).toBe(true); const boi = HUB_SERVICES.find((s) => s.id === "boi")!; expect(boi.cost).toContain("publishes no amount or rate"); });
  it("the panel's failing hub queries now surface the right hub (blocker B1/B3)", () => {
    const tools = (q: string) => searchSite(q).tools.map((r) => r.tool.href);
    expect(tools("LSETF loan")).toContain("/tools/service-hubs/business");
    expect(tools("BOI financing")).toContain("/tools/service-hubs/business");
    expect(tools("money to expand my shop")).toContain("/tools/service-hubs/business");
    expect(tools("nelfund")).toContain("/tools/service-hubs/students");
    expect(tools("ptad i am alive")).toContain("/tools/service-hubs/retirees");
  });
  it("nonsense still surfaces no hub (honest no-result preserved)", () => {
    const r = searchSite("how to get a free scholarship to canada with full funding xyz");
    expect(r.tools).toEqual([]);
    expect(r.guides).toEqual([]);
    expect(r.sources).toEqual([]);
    // 2026-12-04: the word "scholarship" now legitimately matches ONE
    // directory entry — the Education Ministry's scholarship department
    // contact added in the newer-categories round. A real registry
    // contact is not an invented answer; every answer-bearing group
    // (hubs/tools, guides, sources) must still be empty for this query.
    expect(r.contacts.map((c) => c.contact.id)).toEqual(["fsb"]);
    expect(r.total).toBe(1);
  });
});
