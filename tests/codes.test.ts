import { describe, it, expect } from "vitest";
import { GUIDES, SOURCES, STATE_REGISTRY, INSTITUTION_GROUPS, sourceByCode, guideBySlug } from "@/lib/data";
import { NETWORK_CODES, BANK_USSD_CODES, EMERGENCY_CONTACTS, directoryCoverage } from "@/lib/codes";
import { primarySubSectionOf } from "@/lib/taxonomy";

// Codes, Devices & Security (2026-12-03). The safety rules of this section are
// pinned here so a future edit cannot silently break them:
//  - a code is listed ONLY with a registry source behind it;
//  - default SIM PINs appear only where the network itself publishes one;
//  - the defensive lead line is verbatim in the default-PIN guide;
//  - emergency contacts cover ALL 36 states + FCT, with a state number only
//    where that state's own official source publishes it.
describe("codes directory — listing discipline", () => {
  it("every listed network/bank code carries a registry source that exists", () => {
    for (const n of NETWORK_CODES) for (const e of n.entries) {
      if (e.status === "listed") {
        expect(e.code, `${n.network} / ${e.purpose}`).toBeTruthy();
        expect(e.sourceCode, `${n.network} / ${e.purpose}`).toBeTruthy();
        expect(sourceByCode(e.sourceCode!), `${n.network} / ${e.purpose} → ${e.sourceCode}`).toBeTruthy();
        expect(e.sourceUrl).toBe(sourceByCode(e.sourceCode!)!.url);
      } else {
        expect(e.code, `${n.network} / ${e.purpose} must not carry a code while unlisted`).toBeNull();
      }
    }
    for (const b of BANK_USSD_CODES) {
      if (b.status === "listed") { expect(b.ussdCode).toBeTruthy(); expect(sourceByCode(b.sourceCode!)).toBeTruthy(); }
      else expect(b.ussdCode).toBeNull();
    }
  });

  it("all four networks carry the full NCC harmonised set from NG-NCC-04", () => {
    expect(NETWORK_CODES.map((n) => n.network)).toEqual(["MTN Nigeria", "Airtel Nigeria", "Glo (Globacom)", "9mobile"]);
    for (const n of NETWORK_CODES) {
      const byPurpose = Object.fromEntries(n.entries.map((e) => [e.purpose, e]));
      expect(byPurpose["Check airtime balance"].code).toBe("*310#");
      expect(byPurpose["Check data balance"].code).toBe("*323#");
      expect(byPurpose["Buy a data plan"].code).toBe("*312#");
      expect(byPurpose["Customer care (voice call)"].code).toBe("300");
      expect(byPurpose["Check SIM registration / NIN-SIM link"].code).toBe("*996#");
      for (const p of ["Check airtime balance", "Check data balance", "Buy a data plan", "Customer care (voice call)"]) expect(byPurpose[p].sourceCode).toBe("NG-NCC-04");
    }
  });

  it("default SIM PINs: only MTN is listed (from MTN's own page); the rest are honestly not confirmed", () => {
    const pinOf = (name: string) => NETWORK_CODES.find((n) => n.network === name)!.entries.find((e) => e.purpose.startsWith("Default SIM PIN"))!;
    expect(pinOf("MTN Nigeria").status).toBe("listed");
    expect(pinOf("MTN Nigeria").code).toBe("00000");
    expect(pinOf("MTN Nigeria").sourceCode).toBe("NG-MTN-01");
    for (const other of ["Airtel Nigeria", "Glo (Globacom)", "9mobile"]) {
      expect(pinOf(other).status, other).toBe("not_confirmed");
      expect(pinOf(other).code, other).toBeNull();
    }
  });

  it("own-number codes are not confirmed for any network (not harmonised, not published)", () => {
    for (const n of NETWORK_CODES) {
      const e = n.entries.find((x) => x.purpose === "See your own number")!;
      expect(e.status).toBe("not_confirmed"); expect(e.code).toBeNull();
    }
  });

  it("bank USSD: one row per bank in the shared institution list; only own-site-verified banks are listed", () => {
    expect(BANK_USSD_CODES.map((b) => b.bank)).toEqual(INSTITUTION_GROUPS.banks);
    const listedBanks = Object.fromEntries(BANK_USSD_CODES.filter((b) => b.status === "listed").map((b) => [b.bank, b.ussdCode]));
    expect(listedBanks).toEqual({ "Guaranty Trust Bank (GTBank)": "*737#", "First Bank of Nigeria": "*894#", "United Bank for Africa (UBA)": "*919#" });
    // Access (*901#) and Zenith (*966#) are widely published but were NOT
    // confirmed on the banks' own sites in this pass — they must stay unlisted.
    expect(BANK_USSD_CODES.find((b) => b.bank === "Access Bank")!.ussdCode).toBeNull();
    expect(BANK_USSD_CODES.find((b) => b.bank === "Zenith Bank")!.ussdCode).toBeNull();
  });
});

describe("emergency contacts — per-state, never Lagos-copied", () => {
  it("covers every state in STATE_REGISTRY (36 + FCT), each carrying national 112", () => {
    expect(EMERGENCY_CONTACTS.length).toBe(STATE_REGISTRY.length);
    expect(EMERGENCY_CONTACTS.length).toBe(37);
    expect(EMERGENCY_CONTACTS.map((e) => e.stateCode).sort()).toEqual(STATE_REGISTRY.map((s) => s.code).sort());
    for (const e of EMERGENCY_CONTACTS) { expect(e.nationalNumber).toBe("112"); expect(e.nationalSourceCode).toBe("NG-NCC-06"); }
  });

  it("only Lagos carries a state number, verified from Lagos State's own source", () => {
    const withNumber = EMERGENCY_CONTACTS.filter((e) => e.stateNumber !== null);
    expect(withNumber.map((e) => e.stateCode)).toEqual(["NG-LA"]);
    expect(withNumber[0].stateNumber).toBe("767");
    expect(withNumber[0].sourceCode).toBe("NG-LAGOS-01");
    // Oyo's 615 is under review, NOT listed, until oyostate.gov.ng confirms it.
    const oyo = EMERGENCY_CONTACTS.find((e) => e.stateCode === "NG-OY")!;
    expect(oyo.stateNumber).toBeNull(); expect(oyo.note).toContain("615");
  });

  it("coverage summary agrees with the data", () => {
    const c = directoryCoverage();
    expect(c.banks.total).toBe(24); expect(c.banks.listed).toBe(3);
    expect(c.emergency.total).toBe(37); expect(c.emergency.withStateNumber).toBe(1);
    expect(c.networks).toHaveLength(4);
  });
});

describe("section guides — drafts only, sourced, one home each", () => {
  const slugs = ["network-codes-that-work-everywhere", "default-sim-pins-change-yours-now", "set-up-sim-lock", "puk-and-blocked-sim-recovery", "check-if-a-phone-is-genuine", "sim-swap-fraud-protect-yourself", "emergency-numbers-in-nigeria"];
  it("all seven guides exist as unpublished drafts", () => {
    for (const s of slugs) { const g = guideBySlug(s); expect(g, s).toBeTruthy(); expect(g!.status, s).toBe("draft"); }
  });
  it("each guide's claims reference only sources that exist in the registry", () => {
    const codes = new Set(SOURCES.map((s) => s.registryCode));
    for (const s of slugs) for (const c of guideBySlug(s)!.claims) for (const sc of c.sourceCodes) expect(codes.has(sc), `${s} → ${sc}`).toBe(true);
    for (const s of slugs) for (const st of guideBySlug(s)!.steps) for (const id of st.claimIds) expect(guideBySlug(s)!.claims.some((c) => c.id === id), `${s} step ${st.id} → ${id}`).toBe(true);
  });
  it("each guide has exactly one primary sub-section in the new breakdown", () => {
    expect(primarySubSectionOf(guideBySlug("network-codes-that-work-everywhere")!)).toBe("codes-shortcodes");
    expect(primarySubSectionOf(guideBySlug("default-sim-pins-change-yours-now")!)).toBe("sim-security");
    expect(primarySubSectionOf(guideBySlug("set-up-sim-lock")!)).toBe("sim-security");
    expect(primarySubSectionOf(guideBySlug("puk-and-blocked-sim-recovery")!)).toBe("sim-security");
    expect(primarySubSectionOf(guideBySlug("check-if-a-phone-is-genuine")!)).toBe("device-authenticity");
    expect(primarySubSectionOf(guideBySlug("sim-swap-fraud-protect-yourself")!)).toBe("sim-security");
    expect(primarySubSectionOf(guideBySlug("emergency-numbers-in-nigeria")!)).toBe("emergency-numbers");
  });
  it("the default-PIN guide leads with the mandatory defensive line, verbatim", () => {
    const g = guideBySlug("default-sim-pins-change-yours-now")!;
    expect(g.summary.toLowerCase()).toContain("change it immediately — a default pin everyone knows is not protection");
    expect(g.steps[0].text.toLowerCase()).toContain("change it immediately — a default pin everyone knows is not protection");
    // …and the only default PIN stated anywhere in the guide is MTN's, from MTN's own page.
    expect(g.summary).toContain("00000");
  });
  it("no section guide states an Airtel, Glo or 9mobile default PIN as fact", () => {
    const text = slugs.map((s) => JSON.stringify(guideBySlug(s)!)).join(" ");
    for (const forbidden of ["Airtel default SIM PIN is 1111", "Airtel's default PIN is 1234", "Glo default SIM PIN is 0000", "9mobile default SIM PIN is 0000"]) expect(text).not.toContain(forbidden);
  });
  it("the section adds no published guide (publication gate untouched)", () => {
    expect(GUIDES.filter((g) => slugs.includes(g.slug) && g.status === "published-test")).toEqual([]);
  });
});
