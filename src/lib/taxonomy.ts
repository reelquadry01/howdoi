// Information architecture — the owner-level tree (docs/INFORMATION_ARCHITECTURE.md).
// Owner instruction 2026-12-03: "separate breakdowns", plus an INSTITUTION
// layer: sector → sub-section → institution (where a sector splits by
// provider). Canonical sub-section data for Banking & Money / Investing lives
// in data.ts (SECTIONS + guide.sectionSlug, owned by the UX/editorial crews);
// this module layers the remaining sectors, templates and institutions on top
// WITHOUT duplicating that data. Every guide/template has exactly ONE primary
// sub-section; cross-links are allowed, duplicate listings are not.
import { GUIDES, CATEGORIES, INSTITUTION_GROUPS, SECTIONS as DATA_SECTIONS, guideSectionLabel, guideBySlug } from "@/lib/data";
import type { Guide } from "@/lib/data";

export interface SubSection { slug: string; title: string; description: string; }
export interface Section { slug: string; title: string; subSections: SubSection[]; }

const dataSubs = (categorySlug: string): SubSection[] => DATA_SECTIONS.filter((s) => s.categorySlug === categorySlug).map((s) => ({ slug: s.slug, title: s.title, description: s.blurb }));

/** Topic sections. Banking & Money is ONE section: its sub-sections are the
 *  data.ts banking sections PLUS the investing sections (the owner's
 *  "Investing, dividends & shares" sub-section, presented as two labelled
 *  groups — Shares & brokers, and Dividends & unclaimed money — so dividends
 *  are findable in their own right). */
export const SECTIONS: Section[] = [
  { slug: "banking-money", title: "Banking & Money", subSections: [...dataSubs("banking-money"), ...dataSubs("investing-basics")] },
  { slug: "identity-documents", title: "Identity & documents", subSections: [
    { slug: "nin", title: "NIN & national ID", description: "Enrolment, corrections and the ID card." },
    { slug: "passport", title: "Passport", description: "First application, renewal and replacement." },
    { slug: "records-certificates", title: "Records & certificates", description: "Birth certificates, police character certificates and official records." },
  ] },
  { slug: "consumer-telecom", title: "Consumer & telecom", subSections: [
    { slug: "network-problems", title: "Network problems & escalation", description: "Complain to your network first, then escalate to the NCC." },
    { slug: "consumer-rights", title: "Consumer rights & refunds", description: "Refunds, defective products and FCCPC complaints." },
    { slug: "codes-shortcodes", title: "Codes & shortcodes", description: "The NCC harmonised codes that work on every network, plus per-network and per-bank codes in the codes directory (/codes)." },
  ] },
  { slug: "security-devices", title: "Security & devices", subSections: [
    { slug: "sim-security", title: "SIM security", description: "Default SIM PINs, setting SIM lock, PUK recovery and SIM-swap protection." },
    { slug: "device-authenticity", title: "Is this phone genuine?", description: "IMEI match checks and the NCC Approved Handsets (Type Approval) register." },
    { slug: "emergency-numbers", title: "Emergency & official numbers", description: "112 nationwide, FRSC 122, and state emergency lines verified state by state — never copied from Lagos." },
  ] },
  { slug: "business", title: "Work & business", subSections: [
    { slug: "registration", title: "Registering a business", description: "Business name and company registration with CAC." },
    { slug: "tax", title: "Tax & Tax ID", description: "Tax ID (NRS, formerly FIRS), state tax and filing basics." },
    { slug: "product-regulation", title: "Product regulation", description: "Registering a product with NAFDAC, and the standards checks imported goods must pass (SON/SONCAP)." },
    { slug: "trade-export", title: "Trade & export", description: "Registering to export from Nigeria with NEPC, and import basics." },
    { slug: "business-banking", title: "Business banking", description: "Opening and running a bank account in your business or company name." },
    { slug: "brand-protection", title: "Brand protection", description: "Registering your name, logo or brand as a trademark." },
  ] },
  { slug: "home-and-land", title: "Home & land", subSections: [
    { slug: "tenancy", title: "Renting & tenancy", description: "Rent disputes, landlord and tenant problems, and free mediation in Lagos." },
    { slug: "real-estate-complaints", title: "Agents, developers & property complaints", description: "Complaints about real estate practitioners and transactions in Lagos (LASRERA)." },
    { slug: "land-documents", title: "Land & title documents", description: "Certificates of Occupancy, land searches and Governor's Consent — sources are being verified; no guide yet." },
  ] },
  { slug: "insurance", title: "Insurance", subSections: [
    { slug: "insurance-complaints", title: "Insurance complaints", description: "Refused or delayed claims — complain to your insurer first, then to NAICOM." },
  ] },
  { slug: "utilities", title: "Utilities & electricity", subSections: [
    { slug: "billing-meters", title: "Billing & meters", description: "Estimated billing, prepaid meters and billing disputes." },
    { slug: "by-provider", title: "Your DisCo", description: "Find your distribution company and its own channels." },
  ] },
  { slug: "education-exams", title: "Education & exams", subSections: [
    { slug: "exams-registration", title: "Exams & results", description: "JAMB, NECO, WAEC — registration and checking results." },
    { slug: "nysc", title: "NYSC", description: "Mobilisation and service-year basics for graduates." },
  ] },
  { slug: "health", title: "Health", subSections: [
    { slug: "health-insurance", title: "Health insurance", description: "NHIA enrolment and state schemes (e.g. LASHMA in Lagos) — differs by state." },
  ] },
  { slug: "work-pensions", title: "Work & pensions", subSections: [
    { slug: "pensions", title: "Pensions", description: "Retirement savings accounts (RSA) and PenCom basics — education only, never advice." },
  ] },
  { slug: "driving-and-vehicles", title: "Driving & vehicles", subSections: [
    { slug: "drivers-licence", title: "Driver's licence", description: "First licence, renewal and reissue (FRSC)." },
    { slug: "vehicle-documents", title: "Vehicle documents", description: "Vehicle registration and change of ownership." },
    { slug: "vehicle-registration", title: "Vehicle registration & plates", description: "Registering a vehicle, number plates and checking a plate on NVIS." },
  ] },
  { slug: "voting-and-civic", title: "Voting & civic", subSections: [
    { slug: "voter-registration", title: "Voter registration & PVC", description: "Register, check your status and collect your PVC (INEC)." },
  ] },
  { slug: "visiting-nigeria", title: "New to Nigeria", subSections: [
    { slug: "visa-and-arrival", title: "Visa, entry & airports", description: "Visa classes and entry basics from NIS, and what to expect at a Nigerian international airport (FAAN)." },
    { slug: "money-and-phones", title: "Money & getting connected", description: "Naira, cards and licensed currency exchange (CBN), and getting a Nigerian SIM as a visitor (NCC)." },
    { slug: "getting-around", title: "Getting around", description: "City-by-city transport, starting with Lagos (LAMATA) — other cities are added only when an official source supports them." },
    { slug: "business-as-a-visitor", title: "Doing business as a foreigner", description: "CAC incorporation plus NIPC registration for companies with foreign participation." },
    { slug: "words-and-safety", title: "Words, safety & who to call", description: "Everyday Nigerian words explained, staying safe, and the official desk for common problems." },
    { slug: "travel-rights", title: "Travel rights", description: "Your rights when a flight is delayed, cancelled or your baggage goes missing (NCAA)." },
  ] },
];

export const CATEGORY_TO_SECTION: Record<string, string> = {
  "banking-money": "banking-money", "investing-basics": "banking-money",
  "identity-documents": "identity-documents", "consumer-telecom": "consumer-telecom",
  "business": "business", "utilities": "utilities",
  "education-exams": "education-exams", "health": "health", "work-pensions": "work-pensions",
  "driving-and-vehicles": "driving-and-vehicles", "voting-and-civic": "voting-and-civic",
  "visiting-nigeria": "visiting-nigeria",
  "home-and-land": "home-and-land", "insurance": "insurance",
};

/** Fallback primary sub-section for guides that do not (yet) carry a
 *  sectionSlug in data.ts. guide.sectionSlug always wins when present. */
export const GUIDE_SUBSECTION: Record<string, string> = {
  "get-your-tax-id": "tax",
  "cac-business-name-registration": "registration",
  "register-a-business-preview": "registration",
  "nin-first-enrolment": "nin",
  "nin-id-card-after-enrolment": "nin",
  "correct-nin-details-preview": "nin",
  "correct-your-nin-details": "nin",
  "first-passport-application": "passport",
  "renew-your-nigerian-passport": "passport",
  "get-a-birth-certificate": "records-certificates",
  "police-character-certificate": "records-certificates",
  "telecom-complaint-escalation": "network-problems",
  "network-codes-that-work-everywhere": "codes-shortcodes",
  "default-sim-pins-change-yours-now": "sim-security",
  "set-up-sim-lock": "sim-security",
  "puk-and-blocked-sim-recovery": "sim-security",
  "check-if-a-phone-is-genuine": "device-authenticity",
  "sim-swap-fraud-protect-yourself": "sim-security",
  "emergency-numbers-in-nigeria": "emergency-numbers",
  "electricity-estimated-billing-complaint": "billing-meters",
  "electricity-billing-complaint-preview": "billing-meters",
  "drivers-licence-new-and-renewal": "drivers-licence",
  "voter-registration-and-pvc": "voter-registration",
  "unauthorised-debit": "charges-complaints",
  "jamb-utme-registration-basics": "exams-registration",
  "neco-ssce-registration-and-results": "exams-registration",
  "nysc-mobilisation-registration-basics": "nysc",
  "health-insurance-nhia-enrolment": "health-insurance",
  "open-a-pension-rsa": "pensions",
  "nigeria-visa-and-entry-basics": "visa-and-arrival",
  "arriving-at-a-nigerian-international-airport": "visa-and-arrival",
  "getting-a-nigerian-sim-as-a-visitor": "money-and-phones",
  "money-in-nigeria-for-visitors": "money-and-phones",
  "getting-around-nigerian-cities": "getting-around",
  "doing-business-in-nigeria-as-a-foreigner": "business-as-a-visitor",
  "staying-safe-and-who-to-call-in-nigeria": "words-and-safety",
};

export const TEMPLATE_SUBSECTION: Record<string, string> = {
  "failed-transfer-letter": "transfers-payments",
  "unauthorised-debit-letter": "charges-complaints",
  "electricity-billing-letter": "billing-meters",
  "telecom-complaint-letter": "network-problems",
  "consumer-refund-letter": "consumer-rights",
  "general-request-letter": "charges-complaints",
};

export const primarySubSectionOf = (g: Guide): string | undefined => g.sectionSlug ?? GUIDE_SUBSECTION[g.slug];
export const sectionBySlug = (slug: string) => SECTIONS.find((s) => s.slug === slug);
export const subSectionBySlug = (slug: string) => SECTIONS.flatMap((s) => s.subSections).find((x) => x.slug === slug);
export function sectionOfGuide(guideSlug: string): Section | undefined {
  const sub = primarySubSectionOf(guideBySlug(guideSlug) ?? ({ slug: guideSlug } as Guide));
  return SECTIONS.find((s) => s.subSections.some((x) => x.slug === sub));
}
/** Built from this taxonomy's section/sub-section titles ("Banking & Money —
 *  Transfers & payments problems"). NOTE: data.ts guideSectionLabel is the
 *  search-UI label and uses the CATEGORIES title ("Banking & money — …");
 *  the two labels differ only in the section title's capitalisation and are
 *  kept separate deliberately — taxonomy.test.ts pins this one. */
export function sectionPathLabel(guideSlug: string): string | null {
  const g = guideBySlug(guideSlug); if (!g) return null;
  const sec = sectionOfGuide(guideSlug); const sub = subSectionBySlug(primarySubSectionOf(g) ?? "");
  return sec && sub ? `${sec.title} — ${sub.title}` : null;
}
export const guidesInSubSection = (subSlug: string) => GUIDES.filter((g) => primarySubSectionOf(g) === subSlug);
export const subSectionCounts = (subSlug: string) => {
  const gs = guidesInSubSection(subSlug);
  return { total: gs.length, published: gs.filter((g) => g.status === "published-test" || g.status === "service-guide").length, draft: gs.filter((g) => g.status === "draft" || g.status === "preview").length };
};

// ── Institution layer ────────────────────────────────────────────────────────
// sector → sub-section → INSTITUTION, where a sector splits by provider.
// Institution-specific guides live under the institution (guideSlugs);
// general guides stay at sub-section level. An entry here is a NAME in the
// breakdown — contacts stay needs_review until the Complaint Contacts crew
// verifies them against each institution's own official site.
export interface Institution { slug: string; name: string; guideSlugs: string[]; }
export interface InstitutionGroup {
  slug: string; title: string; sectionSlug: string; subSectionSlug: string | null;
  note: string; institutions: Institution[];
}
const slugify = (n: string) => n.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const named = (names: string[]): Institution[] => names.map((name) => ({ slug: slugify(name), name, guideSlugs: [] }));

export const INSTITUTION_GROUPS_TAXONOMY: InstitutionGroup[] = [
  { slug: "banks", title: "Banks", sectionSlug: "banking-money", subSectionSlug: null,
    note: "Pick your own bank for its complaint contacts and any bank-specific guides. General bank guides stay in the Banking & Money sub-sections.",
    institutions: named(INSTITUTION_GROUPS.banks ?? []) },
  { slug: "registrars", title: "Registrars & the market", sectionSlug: "banking-money", subSectionSlug: "dividends",
    note: "The registrar that handles a company's shares and dividends. Names seeded from SEC's published e-dividend forms list plus the major registrars; contacts are being verified.",
    institutions: named(["Veritas Registrars", "Coronation Registrars", "Meristem Registrars", "CardinalStone Registrars", "GTL Registrars", "Africa Prudential Registrars", "Apel Capital Registrars", "Centurion Registrars", "All Crown Registrars", "DataMax Registrars", "EDC Registrars", "Central Securities Clearing System (CSCS)", "Securities and Exchange Commission (SEC) — investor complaints", "Nigerian Exchange (NGX)"]) },
  { slug: "telcos", title: "Networks", sectionSlug: "consumer-telecom", subSectionSlug: "network-problems",
    note: "Pick your network (MTN, Airtel, Glo, 9mobile) for its own complaint channels. The general escalation guide (provider first, then NCC) stays at sub-section level.",
    institutions: named(INSTITUTION_GROUPS.telcos ?? []) },
  { slug: "discos", title: "Electricity distribution companies (DisCos)", sectionSlug: "utilities", subSectionSlug: "by-provider",
    note: "Pick the DisCo that supplies your area for its own customer-care channels. Billing guides stay at sub-section level.",
    institutions: named(INSTITUTION_GROUPS.discos ?? []) },
];

/** Directory-only sectors for the Complaint Contacts database — no guide
 *  section yet, recorded here so the contacts crew builds the same breakdown
 *  (sector → institution) instead of a flat list. */
export const CONTACTS_ONLY_SECTORS: { slug: string; title: string; examples: string }[] = [
  { slug: "insurance", title: "Insurance", examples: "Major insurers first; escalation to NAICOM." },
  { slug: "pensions", title: "Pensions", examples: "Pension fund administrators (majors first); escalation to PenCom." },
  { slug: "government-agencies", title: "Government agencies", examples: "Agencies already in the source registry (CBN, NRS, CAC, NIS, NIMC, FCCPC, NCC, NERC, SEC, NDIC)." },
];

// ── Official-links grouping ──────────────────────────────────────────────────
// The links directory mirrors the SAME breakdown as the guides (owner:
// "for the links and all — we have them grouped by categories"):
// level (federal / state) → sector → sub-section → link, with the visitor-
// facing genuineness verdict counted inside every group.
import type { SourceRec } from "@/lib/data";
export const SOURCE_SUBSECTION: Record<string, string> = {
  "NG-HDI-SERVICE-0": "records-certificates",
  "NG-HDI-SERVICE-1": "records-certificates",
  "NG-HDI-SERVICE-2": "exams-registration",
  "NG-HDI-SERVICE-3": "trade-export",
  "NG-HDI-SERVICE-4": "trade-export",
  "NG-HDI-SERVICE-5": "records-certificates",
  "NG-HDI-SERVICE-6": "registration",
  "NG-HDI-SERVICE-7": "product-regulation",
  "NG-HDI-SERVICE-8": "records-certificates",
  "NG-CBN-01": "charges-complaints", "NG-CBN-02": "charges-complaints", "NG-CBN-03": "loans-credit",
  "NG-CBN-04": "accounts-bvn", "NG-CBN-05": "accounts-bvn", "NG-CBN-06": "charges-complaints",
  "NG-CBN-07": "accounts-bvn", "NG-CBN-08": "transfers-payments", "NG-CBN-09": "accounts-bvn",
  "NG-CBN-10": "accounts-bvn", "NG-CBN-11": "accounts-bvn", "NG-CBN-12": "accounts-bvn", "NG-NIBSS-04": "accounts-bvn",
  "NG-FCCPC-01": "consumer-rights", "NG-FCCPC-02": "loans-credit", "NG-FCCPC-03": "loans-credit",
  "NG-NCC-01": "network-problems", "NG-NCC-02": "network-problems",
  "NG-NCC-04": "codes-shortcodes", "NG-NCC-05": "device-authenticity", "NG-NCC-06": "emergency-numbers",
  "NG-MTN-01": "sim-security", "NG-SAMSUNG-01": "sim-security", "NG-APPLE-01": "sim-security",
  "NG-FRSC-02": "emergency-numbers", "NG-LAGOS-01": "emergency-numbers",
  "NG-GTB-01": "accounts-bvn", "NG-FBN-01": "accounts-bvn", "NG-UBA-01": "accounts-bvn",
  "NG-NIMC-01": "nin", "NG-NIMC-02": "nin", "NG-NIMC-03": "nin", "NG-NIMC-04": "nin",
  "NG-NIS-01": "passport", "NG-NIS-02": "passport",
  "NG-CAC-01": "registration", "NG-CAC-02": "registration", "NG-CAC-03": "registration",
  "NG-NDPA-01": "consumer-rights", "NG-NERC-01": "billing-meters",
  "NG-SEC-01": "shares-brokers", "NG-SEC-02": "dividends", "NG-SEC-03": "dividends", "NG-SEC-04": "dividends",
  "NG-NGX-01": "shares-brokers", "NG-CSCS-01": "dividends",
  "NG-BOI-01": "loans-credit", "NG-SMEDAN-01": "loans-credit", "NG-LSETF-01": "loans-credit",
  "NG-NRS-01": "tax", "NG-NRS-02": "tax", "NG-LIRS-01": "tax",
  "NG-FRSC-01": "drivers-licence", "NG-INEC-01": "voter-registration",
  "NG-NPC-01": "records-certificates", "NG-NPF-01": "records-certificates",
  "NG-NIBSS-01": "accounts-bvn", "NG-NIBSS-02": "accounts-bvn", "NG-NIBSS-03": "accounts-bvn",
  "NG-NDIC-01": "savings-basics", "NG-DMO-01": "savings-basics",
  "NG-JAMB-01": "exams-registration", "NG-JAMB-02": "exams-registration",
  "NG-NECO-01": "exams-registration", "NG-NECO-02": "exams-registration",
  "NG-NYSC-01": "nysc", "NG-NYSC-02": "nysc", "NG-NYSC-03": "nysc",
  "NG-NHIA-01": "health-insurance", "NG-PENCOM-01": "pensions", "NG-PENCOM-02": "pensions",
  "NG-NIS-03": "visa-and-arrival", "NG-FAAN-01": "visa-and-arrival", "NG-NCC-03": "money-and-phones",
  "NG-CBN-13": "money-and-phones", "NG-NIPC-01": "business-as-a-visitor", "NG-LAMATA-01": "getting-around",
  // Populate Guides wave (2026-12-04)
  "NG-WAEC-01": "exams-registration", "NG-WAEC-02": "exams-registration", "NG-JAMB-03": "exams-registration",
  "NG-NIMC-05": "nin", "NG-NIMC-06": "nin",
  "NG-FRSC-03": "vehicle-registration", "NG-FRSC-04": "vehicle-registration", "NG-FRSC-05": "vehicle-registration",
  "NG-CMB-01": "tenancy", "NG-LASRERA-01": "real-estate-complaints", "NG-LANDS-01": "land-documents",
  "NG-NAFDAC-01": "product-regulation", "NG-NAFDAC-02": "product-regulation",
  "NG-SON-01": "product-regulation", "NG-SON-02": "product-regulation",
  "NG-NEPC-01": "trade-export", "NG-GTB-02": "business-banking", "NG-ACCESS-01": "business-banking", "NG-NIPO-01": "brand-protection",
  "NG-NIS-04": "visa-and-arrival", "NG-NCAA-01": "travel-rights",
  "NG-NERC-02": "billing-meters", "NG-NERC-03": "billing-meters", "NG-NERC-04": "billing-meters",
  "NG-NHIA-02": "health-insurance", "NG-NHIA-03": "health-insurance",
  "NG-PENCOM-03": "pensions", "NG-PENCOM-04": "pensions",
  "NG-LWC-01": "billing-meters", "NG-LWC-02": "billing-meters",
  "NG-NAICOM-01": "insurance-complaints",
};
const SOURCE_PREFIX_FALLBACK: [string, string][] = [
  ["NG-CBN", "charges-complaints"], ["NG-NIBSS", "accounts-bvn"], ["NG-FCCPC", "consumer-rights"],
  ["NG-NCC", "network-problems"], ["NG-NIMC", "nin"], ["NG-NIS", "passport"], ["NG-CAC", "registration"],
  ["NG-NRS", "tax"], ["NG-LIRS", "tax"], ["NG-SEC", "shares-brokers"], ["NG-NGX", "shares-brokers"],
  ["NG-NERC", "billing-meters"], ["NG-FRSC", "drivers-licence"], ["NG-INEC", "voter-registration"],
  ["NG-NPC", "records-certificates"], ["NG-NPF", "records-certificates"], ["NG-JAMB", "exams-registration"],
  ["NG-NECO", "exams-registration"], ["NG-NYSC", "nysc"], ["NG-NHIA", "health-insurance"], ["NG-PENCOM", "pensions"],
  ["NG-MTN", "sim-security"], ["NG-SAMSUNG", "sim-security"], ["NG-APPLE", "sim-security"],
  ["NG-LAGOS", "emergency-numbers"], ["NG-GTB", "accounts-bvn"], ["NG-FBN", "accounts-bvn"], ["NG-UBA", "accounts-bvn"],
  ["NG-WAEC", "exams-registration"], ["NG-NAFDAC", "product-regulation"], ["NG-SON", "product-regulation"],
  ["NG-NEPC", "trade-export"], ["NG-NIPO", "brand-protection"], ["NG-NCAA", "travel-rights"],
  ["NG-LWC", "billing-meters"], ["NG-CMB", "tenancy"], ["NG-LASRERA", "real-estate-complaints"],
  ["NG-LANDS", "land-documents"], ["NG-ACCESS", "business-banking"], ["NG-NAICOM", "insurance-complaints"],
];
export function sourceSubSectionCode(code: string): string | null {
  if (SOURCE_SUBSECTION[code]) return SOURCE_SUBSECTION[code];
  for (const [prefix, sub] of SOURCE_PREFIX_FALLBACK) if (code.startsWith(prefix)) return sub;
  return null;
}
export type LinkLevel = "federal" | "state";
export function sourceLevel(s: SourceRec): { level: LinkLevel; stateName: string | null } {
  const m = s.scope.match(/Lagos|FCT|Kano|Rivers|Oyo|Enugu|Kaduna|Anambra|Delta|Edo|Borno/);
  if (/lagos/i.test(s.scope) || m) return { level: "state", stateName: /lagos/i.test(s.scope) ? "Lagos" : (m ? m[0] : null) };
  return { level: "federal", stateName: null };
}
export interface LinkGroup { section: Section; sub: SubSection; level: LinkLevel; stateName: string | null; sources: SourceRec[]; }
export function groupSources(sources: SourceRec[]): LinkGroup[] {
  const out: LinkGroup[] = [];
  for (const s of sources) {
    const subSlug = sourceSubSectionCode(s.registryCode); if (!subSlug) continue;
    const sub = subSectionBySlug(subSlug); const section = SECTIONS.find((x) => x.subSections.some((y) => y.slug === subSlug));
    if (!sub || !section) continue;
    const { level, stateName } = sourceLevel(s);
    let g = out.find((x) => x.sub.slug === subSlug && x.level === level && x.stateName === stateName);
    if (!g) { g = { section, sub, level, stateName, sources: [] }; out.push(g); }
    g.sources.push(s);
  }
  const secOrder = SECTIONS.map((s) => s.slug);
  return out.sort((a, b) => (a.level === b.level ? 0 : a.level === "federal" ? -1 : 1) || secOrder.indexOf(a.section.slug) - secOrder.indexOf(b.section.slug));
}
export const ungroupedSources = (sources: SourceRec[]) => sources.filter((s) => !sourceSubSectionCode(s.registryCode));

export const institutionBySlug = (slug: string) => INSTITUTION_GROUPS_TAXONOMY.flatMap((g) => g.institutions.map((i) => ({ ...i, group: g }))).find((i) => i.slug === slug);
export const categoryTitle = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.title ?? slug;
