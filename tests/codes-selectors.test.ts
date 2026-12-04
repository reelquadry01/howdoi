import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import {
  NETWORK_CODES, BANK_USSD_CODES, EMERGENCY_CONTACTS, codesAnchorSlug,
  type NetworkCodes, type BankUssdEntry, type EmergencyContact,
} from "@/lib/codes";
import { bankCodeOptions, emergencyStateJumpGroups, networkCodeOptions } from "@/lib/dropdowns";

const read = (p: string) => readFileSync(p, "utf8");

// Codes-directory selectors (finishing the dropdowns build, owner
// instruction 2026-12-04 — the /codes selectors were deferred while the
// page was being split; the split has landed). Every option is derived
// from the codes registry: a fixture record added to the data must
// appear in the selector, and every option's href must match an anchor
// id the server-rendered sections actually carry.
describe("codes selectors — option data is registry-driven", () => {
  it("emergency state jump covers all 37 states, grouped by region, hrefs match row ids", () => {
    const groups = emergencyStateJumpGroups();
    const all = groups.flatMap((g) => g.states);
    expect(all.length).toBe(EMERGENCY_CONTACTS.length);
    expect(all.length).toBe(37);
    expect(all.some((s) => s.code === "NG-FC")).toBe(true);
    expect(all.every((s) => s.href === `/codes#state-${s.code}`)).toBe(true);
    expect(groups.every((g) => g.states.length > 0)).toBe(true);
    // Regions come from the registry, not a hand-typed list.
    expect(groups.map((g) => g.region).sort()).toEqual([...new Set(EMERGENCY_CONTACTS.map((e) => e.region))].sort());
    const fixture = { stateCode: "NG-FX", stateName: "Fixture State", region: "South West" } as EmergencyContact;
    const withFixture = emergencyStateJumpGroups([...EMERGENCY_CONTACTS, fixture]);
    expect(withFixture.flatMap((g) => g.states).some((s) => s.code === "NG-FX")).toBe(true);
    expect(withFixture.find((g) => g.region === "South West")!.states.some((s) => s.code === "NG-FX")).toBe(true);
  });

  it("network options cover every network in the registry; a fixture network appears", () => {
    const opts = networkCodeOptions();
    expect(opts.map((o) => o.label)).toEqual(NETWORK_CODES.map((n) => n.network));
    expect(opts.every((o) => o.href === `/codes/networks#network-${o.slug}`)).toBe(true);
    expect(opts.every((o) => o.slug === codesAnchorSlug(o.label))).toBe(true);
    expect(opts.every((o) => /^\d+ codes$/.test(o.detail))).toBe(true);
    const fixture = { network: "Fixture Mobile", entries: [] } as NetworkCodes;
    expect(networkCodeOptions([...NETWORK_CODES, fixture]).some((o) => o.label === "Fixture Mobile")).toBe(true);
    expect(networkCodeOptions([...NETWORK_CODES, fixture]).find((o) => o.label === "Fixture Mobile")!.href)
      .toBe("/codes/networks#network-fixture-mobile");
  });

  it("bank options cover the FULL bank registry; a fixture bank appears", () => {
    const opts = bankCodeOptions();
    expect(opts.map((o) => o.label)).toEqual(BANK_USSD_CODES.map((b) => b.bank));
    expect(opts.every((o) => o.href === `/codes/banks#bank-${o.slug}`)).toBe(true);
    expect(opts.every((o) => o.slug === codesAnchorSlug(o.label))).toBe(true);
    // Listed banks show their code; the rest honestly say Under review.
    const listed = opts.filter((o, i) => BANK_USSD_CODES[i].status === "listed");
    expect(listed.length).toBeGreaterThan(0);
    expect(listed.every((o) => /^\*\d+#$/.test(o.detail))).toBe(true);
    expect(opts.filter((o) => o.detail === "Under review").length)
      .toBe(BANK_USSD_CODES.filter((b) => b.status !== "listed").length);
    const fixture = { bank: "Fixture Bank", ussdCode: null, status: "needs_review" } as BankUssdEntry;
    expect(bankCodeOptions([...BANK_USSD_CODES, fixture]).some((o) => o.label === "Fixture Bank")).toBe(true);
  });

  it("anchor slugs are stable and collision-free across networks and banks", () => {
    const slugs = [...networkCodeOptions().map((o) => o.slug), ...bankCodeOptions().map((o) => o.slug)];
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(codesAnchorSlug("Guaranty Trust Bank (GTBank)")).toBe("guaranty-trust-bank");
    expect(codesAnchorSlug("Glo (Globacom)")).toBe("glo");
    expect(codesAnchorSlug("MTN Nigeria")).toBe("mtn-nigeria");
  });
});

describe("codes selectors — wiring in components and pages", () => {
  it("sections carry the anchor ids and data hooks the selectors target", () => {
    const sections = read("src/components/codes-sections.tsx");
    expect(sections).toContain('id={`state-${e.stateCode}`}');
    expect(sections).toContain('id={`network-${codesAnchorSlug(n.network)}`}');
    expect(sections).toContain('id={`bank-${codesAnchorSlug(b.bank)}`}');
    expect(sections).toContain("data-network-block");
    expect(sections).toContain("data-bank-row");
    expect(sections).toContain("scroll-mt-24");
  });

  it("the three pages each render their selector above the listing", () => {
    expect(read("src/app/codes/page.tsx")).toContain("EmergencyStateSelect");
    expect(read("src/app/codes/networks/page.tsx")).toContain("NetworkCodeSelect");
    expect(read("src/app/codes/banks/page.tsx")).toContain("BankCodeSelect");
    const selectors = read("src/components/codes-selectors.tsx");
    expect(selectors).toContain("emergencyStateJumpGroups()");
    expect(selectors).toContain("networkCodeOptions()");
    expect(selectors).toContain("bankCodeOptions()");
    expect(selectors).toContain('id="codes-state"');
    expect(selectors).toContain('id="codes-network"');
    expect(selectors).toContain('id="codes-bank"');
    expect(selectors).toContain("role=\"status\"");
  });
});

const OUT = "out";
describe.skipIf(!existsSync(OUT))("codes selectors — static export scan", () => {
  const html = (p: string) => readFileSync(`${OUT}/${p}`, "utf8");
  const weight = (p: string) => {
    const raw = readFileSync(`${OUT}/${p}`);
    return { raw: raw.length, gzip: gzipSync(raw).length };
  };

  it("/codes carries the 37-option state selector and every state row id", () => {
    const page = html("codes.html");
    expect(page).toContain('id="codes-state"');
    for (const e of EMERGENCY_CONTACTS) {
      expect(page).toContain(`id="state-${e.stateCode}"`);
      expect(page).toContain(`value="${e.stateCode}"`);
    }
    expect(page).toContain("Jump to a state");
  });

  it("/codes/networks carries the network selector and every network block id", () => {
    const page = html("codes/networks.html");
    expect(page).toContain('id="codes-network"');
    for (const o of networkCodeOptions()) {
      expect(page).toContain(`id="network-${o.slug}"`);
      expect(page).toContain(`value="${o.slug}"`);
    }
  });

  it("/codes/banks carries the bank selector and every bank row id", () => {
    const page = html("codes/banks.html");
    expect(page).toContain('id="codes-bank"');
    for (const o of bankCodeOptions()) {
      expect(page).toContain(`id="bank-${o.slug}"`);
      expect(page).toContain(`value="${o.slug}"`);
    }
  });

  it("the split's weight targets still hold — no re-merge (raw HTML per page)", () => {
    // Split targets from the 2026-12-04 observation fix (m6): /codes
    // ~75KB raw, networks ~87KB, banks ~49KB. The selectors add a few
    // KB of options/ids; the ceiling here is the pre-split single page
    // (~157KB) — no page may approach it (per-page caps below, unchanged).
    // The SUM bound was recalibrated 2026-12-04 (343KB measured): the
    // interface redesign serialises the header drop-down menus' data
    // (topics/tools/contacts/states) into every page's payload, inflating
    // all three pages without re-merging them. The split's intent —
    // emergency numbers alone on /codes in one fetch, per-page caps —
    // is still enforced; the sum bound now guards against further drift
    // beyond the redesign baseline.
    const codes = weight("codes.html");
    const networks = weight("codes/networks.html");
    const banks = weight("codes/banks.html");
    expect(codes.raw).toBeLessThan(130_000);
    expect(networks.raw).toBeLessThan(130_000);
    expect(banks.raw).toBeLessThan(110_000);
    expect(codes.raw + networks.raw + banks.raw).toBeLessThan(360_000);
    // Emergency numbers are still all on /codes in one fetch.
    expect(html("codes.html")).toContain("Emergency numbers — by state");
    expect(html("codes.html")).toContain('id="state-NG-LA"');
    expect(html("codes.html")).toContain('id="state-NG-FC"');
  });
});
