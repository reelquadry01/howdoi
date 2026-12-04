// Codes, Devices & Security — the data-driven codes directory (owner section,
// 2026-12-03). Three directories live here:
//
//  1. NETWORK_CODES — per network (MTN / Airtel / Glo / 9mobile). The core
//     rows are the NCC Harmonised Short Codes (NG-NCC-04), which the NCC
//     directed EVERY network to implement — one regulator source honestly
//     covers all four networks. Anything network-specific (own-number code,
//     default SIM PIN) is listed ONLY where that network's own official site
//     publishes it; otherwise the row is `not_confirmed` with a null code.
//     A code from a blog is never listed.
//  2. BANK_USSD_CODES — one row per bank in INSTITUTION_GROUPS.banks (the
//     same seed list as the complaint-contacts registry in data.ts, so the
//     two can never drift). A bank's USSD code is filled ONLY from that
//     bank's own official site; the rest stay null / needs_review.
//  3. EMERGENCY_CONTACTS — one row per state in STATE_REGISTRY (36 + FCT).
//     Every row carries the national 112. A state-specific number is listed
//     ONLY where that state's own official source publishes it (owner rule
//     2026-12-03: "Don't limit state to Lagos" — and never copy Lagos facts
//     onto other states). Everything else is a visible needs_review
//     placeholder that says "dial 112".
//
// Every listed entry carries its registry source code + the date checked, so
// Sule's link verification and the source monitor can re-check them like any
// other registry source.
import { INSTITUTION_GROUPS, STATE_REGISTRY, sourceByCode } from "@/lib/data";
import type { SourceRec } from "@/lib/data";

export const CODES_CHECKED_AT = "2026-12-03";

/** Anchor slug for a network/bank name, shared by the section ids and
 *  the drop-down option hrefs in lib/dropdowns — one function so the
 *  two can never drift apart. */
export const codesAnchorSlug = (name: string): string =>
  name.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type DirectoryStatus = "listed" | "not_confirmed" | "needs_review";

export interface CodeEntry {
  /** What the code is for, in plain words. */
  purpose: string;
  /** The code to dial, exactly as published. Null unless status is "listed". */
  code: string | null;
  status: DirectoryStatus;
  /** Registry code of the primary source this entry rests on (null if none). */
  sourceCode: string | null;
  /** Where a visitor can confirm it themselves — the source's own URL. */
  sourceUrl: string | null;
  lastCheckedAt: string;
  note: string;
}

const src = (code: string): SourceRec | undefined => sourceByCode(code);
const listed = (purpose: string, code: string, sourceCode: string, note: string): CodeEntry => ({
  purpose, code, status: "listed", sourceCode, sourceUrl: src(sourceCode)?.url ?? null, lastCheckedAt: CODES_CHECKED_AT, note,
});
const notConfirmed = (purpose: string, note: string): CodeEntry => ({
  purpose, code: null, status: "not_confirmed", sourceCode: null, sourceUrl: null, lastCheckedAt: CODES_CHECKED_AT, note,
});

// ── 1. Network codes ─────────────────────────────────────────────────────────
export interface NetworkCodes { network: string; entries: CodeEntry[]; }

/** The harmonised rows shared by all four networks — one NCC source
 *  (NG-NCC-04) covers every network, because the NCC directed all of them to
 *  implement the same codes. */
const harmonisedEntries = (): CodeEntry[] => [
  listed("Customer care (voice call)", "300", "NG-NCC-04", "Harmonised call centre code — works on every network."),
  listed("Check airtime balance", "*310#", "NG-NCC-04", "Harmonised check-balance code."),
  listed("Recharge with a voucher", "*311*VoucherPIN#", "NG-NCC-04", "Harmonised credit recharge code — put your voucher PIN between *311* and #."),
  listed("Buy a data plan", "*312#", "NG-NCC-04", "Harmonised data plan code — opens the data menu."),
  listed("Check data balance", "*323#", "NG-NCC-04", "Harmonised data plan balance code."),
  listed("Share airtime or data", "*321#", "NG-NCC-04", "Harmonised share service code."),
  listed("Borrow airtime or data", "*303#", "NG-NCC-04", "Harmonised borrow service code."),
  listed("Stop a service you did not ask for", "*305#", "NG-NCC-04", "Harmonised stop service code — view and stop value-added services."),
  listed("Check SIM registration / NIN-SIM link", "*996#", "NG-NCC-04", "Harmonised SIM registration verification code."),
  listed("Do-Not-Disturb (DND) settings", "2442", "NG-NCC-04", "Retained DND code — text/call per the menu the code gives you."),
  listed("Number portability (move your number to another network)", "3232", "NG-NCC-04", "Retained mobile number portability code."),
];

const ownNumberEntry = (network: string): CodeEntry => notConfirmed(
  "See your own number",
  `${network} does not publish an own-number code on its own website that HowDoI could retrieve, and the code is NOT one of the NCC harmonised codes. Blog lists disagree — we do not print them. Dial 300 and ask, or check the number on your SIM starter pack.`,
);

export const NETWORK_CODES: NetworkCodes[] = [
  { network: "MTN Nigeria", entries: [
    ...harmonisedEntries(),
    ownNumberEntry("MTN"),
    listed("Default SIM PIN (published by MTN — change it immediately)", "00000", "NG-MTN-01", "MTN publishes this default on its own SIM Security page. A default PIN everyone knows is not protection — set SIM lock and change it today (guide: /guides/default-sim-pins-change-yours-now)."),
  ] },
  { network: "Airtel Nigeria", entries: [
    ...harmonisedEntries(),
    ownNumberEntry("Airtel"),
    notConfirmed("Default SIM PIN", "Airtel does not publish a default SIM PIN on its own website that HowDoI could retrieve. Secondary lists conflict (both 1111 and 1234 circulate) — we do not print either. Your default is on your SIM starter pack; Airtel can confirm it when you call 300."),
  ] },
  { network: "Glo (Globacom)", entries: [
    ...harmonisedEntries(),
    ownNumberEntry("Glo"),
    notConfirmed("Default SIM PIN", "Glo does not publish a default SIM PIN on its own website that HowDoI could retrieve — we do not print blog figures. Your default is on your SIM starter pack; Glo can confirm it when you call 300."),
  ] },
  { network: "9mobile", entries: [
    ...harmonisedEntries(),
    ownNumberEntry("9mobile"),
    notConfirmed("Default SIM PIN", "9mobile does not publish a default SIM PIN on its own website that HowDoI could retrieve — we do not print blog figures. Your default is on your SIM starter pack; the network can confirm it when you call 300."),
  ] },
];

export const codesForNetwork = (network: string) => NETWORK_CODES.find((n) => n.network === network);

// ── 2. Bank USSD codes ───────────────────────────────────────────────────────
// Seeded from INSTITUTION_GROUPS.banks — the same list the complaint-contacts
// registry (data.ts BANK_COMPLAINT_CONTACTS) is seeded from, so this directory
// EXTENDS that registry's institution list instead of duplicating a second
// bank list. Only the main USSD code is recorded, and only from the bank's
// own official site.
export interface BankUssdEntry { bank: string; ussdCode: string | null; status: DirectoryStatus; sourceCode: string | null; sourceUrl: string | null; lastCheckedAt: string; note: string; }

const VERIFIED_BANK_USSD: Record<string, { code: string; sourceCode: string; note: string }> = {
  "Guaranty Trust Bank (GTBank)": { code: "*737#", sourceCode: "NG-GTB-01", note: "GTBank's own Bank 737 release: 'simply dial the short USSD *737# code' for transfers, balance, airtime, bills and BVN linking." },
  "First Bank of Nigeria": { code: "*894#", sourceCode: "NG-FBN-01", note: "FirstBank's own USSD page: *894# Quick Banking. The same page publishes *894*911# to deactivate your number on USSD." },
  "United Bank for Africa (UBA)": { code: "*919#", sourceCode: "NG-UBA-01", note: "UBA's own Self Service page lists USSD Banking as *919#, with *919*9# to freeze an account and *919*10# to block a card." },
};

const BANK_USSD_OVERRIDES: Record<string, string> = {
  "Access Bank": "Widely published as *901#, but we could not confirm the code on Access Bank's own website, so it is not listed — ask the bank or check accessbankplc.com.",
  "Zenith Bank": "Widely published as *966# (EazyBanking), but we could not confirm the code on Zenith Bank's own website, so it is not listed — ask the bank or check zenithbank.com.",
};

export const BANK_USSD_CODES: BankUssdEntry[] = (INSTITUTION_GROUPS.banks ?? []).map((bank) => {
  const v = VERIFIED_BANK_USSD[bank];
  if (v && v.code) return { bank, ussdCode: v.code, status: "listed" as DirectoryStatus, sourceCode: v.sourceCode, sourceUrl: src(v.sourceCode)?.url ?? null, lastCheckedAt: CODES_CHECKED_AT, note: v.note };
  return { bank, ussdCode: null, status: "needs_review" as DirectoryStatus, sourceCode: null, sourceUrl: null, lastCheckedAt: CODES_CHECKED_AT, note: BANK_USSD_OVERRIDES[bank] ?? "This bank's USSD code has not yet been confirmed on the bank's own official website. We never list a bank code from blogs or memory — check the bank's own site or ask the bank." };
});

export const bankUssd = (bank: string) => BANK_USSD_CODES.find((b) => b.bank === bank);

// ── 3. Emergency contacts, per state ─────────────────────────────────────────
export interface EmergencyContact {
  stateCode: string; stateName: string; region: string;
  /** The national emergency number — applies in every state. */
  nationalNumber: "112"; nationalSourceCode: "NG-NCC-06";
  /** State-specific number, only where that state's own official source
   *  publishes one. Null everywhere else — never borrowed from another state. */
  stateNumber: string | null; stateService: string | null;
  sourceCode: string | null; status: DirectoryStatus; lastCheckedAt: string; note: string;
}

const STATE_EMERGENCY_OVERRIDES: Record<string, Partial<EmergencyContact>> = {
  "NG-LA": {
    stateNumber: "767", stateService: "Lagos State Emergency Management Agency (LASEMA) toll-free emergency lines",
    sourceCode: "NG-LAGOS-01", status: "listed",
    note: "The Lagos State Government's own site publishes 'Toll-free emergency lines (LASEMA): 767 | 112'. Lagos only — this number does not apply in any other state.",
  },
  "NG-OY": {
    note: "Oyo's 615 (Oyo State Call Response Centre) appears in Oyo State Police Command statements and state-government graphics, but HowDoI has NOT confirmed it on Oyo State's own official website (oyostate.gov.ng) yet — so it is deliberately not listed. Dial 112 meanwhile.",
  },
};

export const EMERGENCY_CONTACTS: EmergencyContact[] = STATE_REGISTRY.map((s) => {
  const o = STATE_EMERGENCY_OVERRIDES[s.code] ?? {};
  return {
    stateCode: s.code, stateName: s.name, region: s.region,
    nationalNumber: "112", nationalSourceCode: "NG-NCC-06",
    stateNumber: o.stateNumber ?? null, stateService: o.stateService ?? null,
    sourceCode: o.sourceCode ?? null,
    status: o.status ?? "needs_review",
    lastCheckedAt: CODES_CHECKED_AT,
    note: o.note ?? "No state-specific emergency number has been verified from this state's own official source yet. Dial 112 — the NCC's Emergency Communications Centres route 112 calls state by state (activation is still being completed in some states). FRSC 122 works nationwide for road emergencies.",
  };
});

export const emergencyForState = (stateCode: string) => EMERGENCY_CONTACTS.find((e) => e.stateCode === stateCode);

/** Coverage summary for the section report and the /codes page header. */
export const directoryCoverage = () => ({
  networks: NETWORK_CODES.map((n) => ({ network: n.network, listed: n.entries.filter((e) => e.status === "listed").length, notConfirmed: n.entries.filter((e) => e.status !== "listed").length })),
  banks: { total: BANK_USSD_CODES.length, listed: BANK_USSD_CODES.filter((b) => b.status === "listed").length, needsReview: BANK_USSD_CODES.filter((b) => b.status !== "listed").length },
  emergency: { total: EMERGENCY_CONTACTS.length, withStateNumber: EMERGENCY_CONTACTS.filter((e) => e.stateNumber !== null).length, needsReview: EMERGENCY_CONTACTS.filter((e) => e.stateNumber === null).length },
});
