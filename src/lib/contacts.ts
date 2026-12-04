import type { CorroboratingSource, LinkVerdict } from "@/lib/data";

/**
 * Complaint Contacts registry — SINGLE SOURCE OF TRUTH for official
 * complaint emails, phones and portals (owner instruction 2026-12-03:
 * "the database of bank inquiries complaints. Not just bank, different
 * complaint mails").
 *
 * HARD RULE (Efe research + Sule verification): an email is listed ONLY if
 * it is published on the institution's OWN official website, or on its
 * regulator's official listing. Never blogs, forums or third-party
 * directories. The email's domain must match the institution's official
 * domain (or a domain the institution itself publishes for that mailbox,
 * recorded in `additionalEmailDomains` with the reason in `notes`).
 * A "complaint email" on a free-mail domain (gmail/yahoo/…) is a red flag:
 * it is NEVER listed here — it is recorded as excluded-suspicious in
 * docs/COMPLAINT_CONTACTS_2026-12-03.md instead.
 *
 * Every entry starts `unverified`: being published on the institution's own
 * site is the listing bar, but the visitor-facing "Verified genuine" label
 * additionally requires Sule's independent corroboration (same model as
 * link verification in src/lib/verification.ts). Un-corroborated entries
 * display "Not yet verified" honestly.
 *
 * Sule corroboration pass 2026-12-03: 46 of 65 entries are now
 * (66 entries since the NAFDAC phone entry was added on 2026-12-04)
 * `genuine_verified`, each with its second official source recorded in
 * `corroboratingSource` (a different page of the institution's own site, or
 * a regulator/NGX official publication). The rest stay `unverified` with
 * the reason in their `notes`. Full per-entry table:
 * docs/COMPLAINT_CONTACTS_2026-12-03.md (Sule pass section).
 *
 * Newer-categories pass 2026-12-04 (docs/CONTACTS_COVERAGE_2026-12-04.md):
 * 15 entries added for the Correspondence Studio's newer categories —
 * PTAD, SERVICOM, BOI, NDE, NEPC, LSETF, MFA, Lagos State Judiciary
 * corroborated to `genuine_verified` (54 verified of 81 entries); NELFUND,
 * the Education Ministry's scholarship department, ITF, OHCSF, OAGF,
 * NECO and JAMB listed `unverified` from a single official source each,
 * honestly flagged. FCSC, FHC email, WAEC and NECO phones remain gaps —
 * recorded in the coverage doc, never guessed.
 */

export type ContactSector =
  | "banks"
  | "telcos"
  | "discos"
  | "insurance"
  | "pensions"
  | "investing"
  | "government";

/** Sector labels exactly as the owner/IA steer specified (2026-12-03). */
export const CONTACT_SECTORS: { key: ContactSector; label: string; blurb: string }[] = [
  { key: "banks", label: "Banks", blurb: "Commercial banks and mobile-money / microfinance banks. Still stuck? Escalate to the CBN." },
  { key: "telcos", label: "Telcos", blurb: "Each network's own contacts, from that network's own website. Still stuck? Escalate to the NCC on 622." },
  { key: "discos", label: "Electricity DisCos", blurb: "All 11 distribution companies. Still stuck? Escalate to your state regulator or the NERC Forum Office." },
  { key: "insurance", label: "Insurance", blurb: "Insurers' own complaint contacts. Still stuck? Escalate to NAICOM." },
  { key: "pensions", label: "Pensions", blurb: "Pension Fund Administrators (PFAs). Still stuck? Escalate to PenCom." },
  { key: "investing", label: "Investing — registrars & market", blurb: "Share registrars, CSCS, NGX and the SEC — for dividends, share certificates and broker problems. Part of Banking & Money." },
  { key: "government", label: "Government agencies", blurb: "The regulators and consumer-protection agencies themselves — the escalation destinations." },
];

export interface ContactEmail {
  address: string;
  /** What this mailbox is for, in the institution's own framing. */
  label: string;
}

export interface ComplaintContact {
  id: string;
  name: string;
  /** Earlier/other names visitors may know it by (name-currency rule). */
  formerlyCalled?: string;
  sector: ContactSector;
  /** The institution's verified official website domain. */
  officialDomain: string;
  /**
   * Extra domains an email may legitimately use — ONLY where the
   * institution itself publishes that mailbox on its official site
   * (e.g. a group domain). The reason must be in `notes`.
   */
  additionalEmailDomains?: string[];
  emails: ContactEmail[];
  phones: string[];
  /** Postal/head-office address as published by the institution, where captured. */
  address?: string;
  /** Named departments/units a letter may be addressed to, as published by the institution. */
  departments?: string[];
  /** Official complaint page / portal URL, or null if none was found. */
  complaintPageUrl: string | null;
  /** The official page where the email/contact is published. Required when emails are listed. */
  sourcePageUrl: string | null;
  lastCheckedAt: string;
  verdict: LinkVerdict;
  corroboratingSource: CorroboratingSource | null;
  /** Names the letter tools / visitors may use — matched case-insensitively. */
  matchNames: string[];
  notes?: string;
}

export interface EscalationChain {
  sector: ContactSector;
  regulatorName: string;
  /** Registry id of the regulator's own entry, where one exists. */
  regulatorContactId: string | null;
  route: string;
}

export const ESCALATION_CHAINS: EscalationChain[] = [
  {
    sector: "banks",
    regulatorName: "Central Bank of Nigeria (CBN) — Consumer Protection Department",
    regulatorContactId: "cbn",
    route: "Complain to your bank first and keep the complaint tracking reference. If the bank does not resolve it, escalate to the CBN Consumer Protection Department (cpd@cbn.gov.ng) or the CBN complaint portal.",
  },
  {
    sector: "telcos",
    regulatorName: "Nigerian Communications Commission (NCC)",
    regulatorContactId: "ncc",
    route: "Complain to your network first and keep your ticket ID. If it is not resolved, call the NCC toll-free on 622 (any network) or email consumerportal@ncc.gov.ng with your ticket ID.",
  },
  {
    sector: "discos",
    regulatorName: "NERC Forum Office / your state electricity regulator",
    regulatorContactId: "nerc",
    route: "Complain to your DisCo's Customer Complaints Unit first, in writing, and keep the reference. Then take it to the NERC Forum Office for your area — unless your state now has its own electricity regulator (e.g. Lagos), in which case that state regulator hears it. The Forum can refer unresolved cases to NERC headquarters.",
  },
  {
    sector: "insurance",
    regulatorName: "National Insurance Commission (NAICOM)",
    regulatorContactId: "naicom",
    route: "Follow your insurer's own complaint process first. If it is not resolved, escalate to NAICOM (complaints@naicom.gov.ng), including your policy details and the insurer's response.",
  },
  {
    sector: "pensions",
    regulatorName: "National Pension Commission (PenCom)",
    regulatorContactId: "pencom",
    route: "Complain to your PFA first. Any RSA holder may complain about a PFA directly to PenCom (complaints@pencom.gov.ng or 0700 CALL PENCOM).",
  },
  {
    sector: "investing",
    regulatorName: "Securities and Exchange Commission (SEC) Nigeria",
    regulatorContactId: "sec-nigeria",
    route: "Complain to the registrar, broker or company first and keep your reference. If it is not resolved, escalate to SEC Nigeria (sec@sec.gov.ng). For dividends unclaimed for 6+ years, see the SEC's unclaimed-dividends guidance — registrars must still honour valid claims.",
  },
  {
    sector: "government",
    regulatorName: "Federal Competition and Consumer Protection Commission (FCCPC)",
    regulatorContactId: "fccpc",
    route: "Agencies are themselves the escalation point for their sector. For a general consumer complaint that no sector regulator will own, the FCCPC is the backstop (contact@fccpc.gov.ng). For digital-lender harassment or misuse of your personal data, also contact the FCCPC lender taskforce and the Nigeria Data Protection Commission (NDPC).",
  },
];

export const escalationForSector = (sector: ContactSector): EscalationChain =>
  ESCALATION_CHAINS.find((c) => c.sector === sector)!;

const CHECKED = "2026-12-03";
const U = "unverified" as const;

export const COMPLAINT_CONTACTS: ComplaintContact[] = [
  // ─── BANKS ────────────────────────────────────────────────────────────
  { id: "access-bank", name: "Access Bank", sector: "banks", officialDomain: "accessbankplc.com",
    emails: [{ address: "contactcenter@accessbankplc.com", label: "Complaints and enquiries (Contact Centre)" }, { address: "cc-ombudsman@accessbankplc.com", label: "Bank Ombudsman — internal escalation" }],
    phones: ["07003000000", "0201-2802500", "0201-2712005-7"], complaintPageUrl: "https://www.accessbankplc.com/help/complaint-channels",
    sourcePageUrl: "https://www.accessbankplc.com/help/complaint-channels", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Access Bank — We Care / Contact Centre page, accessbankplc.com (publishes both mailboxes)", publisher: "Access Bank", url: "https://www.accessbankplc.com/contact-us/we-care" },
    matchNames: ["access bank", "access"], notes: "complaintunit@accessbankplc.com appears only in third-party articles, not on Access Bank's own site — not listed." },
  { id: "gtbank", name: "Guaranty Trust Bank (GTBank)", sector: "banks", officialDomain: "gtbank.com",
    emails: [{ address: "gtbankmailsupport@gtbank.com", label: "Complaints and enquiries" }, { address: "complaints@gtbank.com", label: "Forward suspicious / phishing emails only (per GTBank's security centre)" }],
    phones: ["0700 4826 66328", "0201 908 0000", "0802 900 2900"], complaintPageUrl: "https://www.gtbank.com/help-centre/complaints-enquiries",
    sourcePageUrl: "https://www.gtbank.com/help-centre/complaints-enquiries", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "GTBank — App Privacy Policy, gtbank.com (complaints directed to gtbankmailsupport@gtbank.com; complaints@gtbank.com confirmed on GTBank's scam-job-offers page)", publisher: "Guaranty Trust Bank (GTBank)", url: "https://www.gtbank.com/app-privacy-policy" },
    matchNames: ["guaranty trust bank (gtbank)", "guaranty trust bank", "gtbank", "gt bank"] },
  { id: "zenith-bank", name: "Zenith Bank", sector: "banks", officialDomain: "zenithbank.com",
    emails: [{ address: "zenithdirect@zenithbank.com", label: "ZenithDirect — customer service and complaints" }],
    phones: ["+2342012787000", "09119877000", "0700ZENITHBANK"], complaintPageUrl: "https://smearena.zenithbank.com/contact",
    sourcePageUrl: "https://smearena.zenithbank.com/contact", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Zenith Bank — Offer Prospectus corporate directory, digital.zenithbank.com (zenithdirect@zenithbank.com)", publisher: "Zenith Bank", url: "https://digital.zenithbank.com/pdfs/Offer-Prospectus.pdf" },
    matchNames: ["zenith bank", "zenith"], notes: "customerservice@zenithbank.com and customercare@zenithbank.com appear only in third-party articles — not confirmed on zenithbank.com, not listed." },
  { id: "first-bank", name: "First Bank of Nigeria", sector: "banks", officialDomain: "firstbanknigeria.com",
    emails: [{ address: "firstcontactcomplaints@firstbanknigeria.com", label: "FirstContact complaints" }, { address: "complaints@firstbanknigeria.com", label: "Complaints (per the bank's complaint policy)" }],
    phones: ["0700-FIRSTCONTACT", "02014485500", "+234 807 019 4190"], complaintPageUrl: "https://complaints.firstbanknigeria.com/policy",
    sourcePageUrl: "https://complaints.firstbanknigeria.com/policy", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["first bank of nigeria", "first bank", "firstbank"],
    notes: "Domain drift: FirstBank Group's current contact page uses @firstbankgroup.com variants of these mailboxes. The @firstbanknigeria.com addresses above are the ones in the bank's own published complaint policy. Sule corroboration pass 2026-12-03: complaints@firstbanknigeria.com was corroborated on a second FirstBank Group publication, but firstcontactcomplaints@firstbanknigeria.com appears ONLY in the complaint policy while the live group site publishes @firstbankgroup.com variants — entry stays unverified until the bank's own pages settle which mailboxes are current." },
  { id: "uba", name: "United Bank for Africa (UBA)", sector: "banks", officialDomain: "ubagroup.com",
    emails: [{ address: "cfc@ubagroup.com", label: "Customer Fulfilment Centre — complaints and enquiries" }],
    phones: ["07002255822", "02-012808822"], complaintPageUrl: "https://www.ubagroup.com/nigeria/help/contact-us/",
    sourcePageUrl: "https://www.ubagroup.com/nigeria/help/contact-us/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "UBA — Accessibility page, ubagroup.com (Email: cfc@ubagroup.com)", publisher: "United Bank for Africa (UBA)", url: "https://www.ubagroup.com/accessibility/" },
    matchNames: ["united bank for africa (uba)", "united bank for africa", "uba"] },
  { id: "fcmb", name: "First City Monument Bank (FCMB)", sector: "banks", officialDomain: "fcmb.com",
    emails: [{ address: "customerservice@fcmb.com", label: "Customer service and complaints" }],
    phones: ["07003290000", "02012272800", "02012798800"], complaintPageUrl: "https://www.fcmb.com/customer-service.php",
    sourcePageUrl: "https://www.fcmb.com/customer-service.php", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "FCMB — Platinum Debit Card terms, fcmb.com (complaints to customerservice@fcmb.com)", publisher: "First City Monument Bank (FCMB)", url: "https://www.fcmb.com/request-card/terms_and_conditions.php" },
    matchNames: ["first city monument bank (fcmb)", "first city monument bank", "fcmb"] },
  { id: "fidelity-bank", name: "Fidelity Bank", sector: "banks", officialDomain: "fidelitybank.ng",
    emails: [{ address: "true.serve@fidelitybank.ng", label: "TrueServe — customer service and complaints" }],
    phones: ["0700 343 35489", "0903 000 5252 (WhatsApp)"], complaintPageUrl: "https://www.fidelitybank.ng/contact-us/",
    sourcePageUrl: "https://www.fidelitybank.ng/contact-us/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Fidelity Bank — homepage, fidelitybank.ng (Email: true.serve@fidelitybank.ng)", publisher: "Fidelity Bank", url: "https://www.fidelitybank.ng/" },
    matchNames: ["fidelity bank", "fidelity"] },
  { id: "stanbic-ibtc-bank", name: "Stanbic IBTC Bank", sector: "banks", officialDomain: "stanbicibtc.com",
    emails: [{ address: "customercarenigeria@stanbicibtc.com", label: "Customer care — complaints and enquiries" }],
    phones: ["0700 909 9099", "0201 422 2222"], complaintPageUrl: "https://www.stanbicibtcbank.com/nigeriabank/personal/contact-us/contact-us-details",
    sourcePageUrl: "https://www.stanbicibtcbank.com/nigeriabank/personal/contact-us/contact-us-details", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Stanbic IBTC Bank — Mobile App 3.0 FAQs (PDF), stanbicibtcbank.com (complaints to customercarenigeria@stanbicibtc.com)", publisher: "Stanbic IBTC Bank", url: "https://www.stanbicibtcbank.com/static_file/Nigeria/nigeriabank/Downloads/Stanbic%20IBTC%20Bank%20Mobile%20App%203.0%20FAQs.pdf" },
    matchNames: ["stanbic ibtc bank", "stanbic ibtc", "stanbic"] },
  { id: "sterling-bank", name: "Sterling Bank", sector: "banks", officialDomain: "sterling.ng",
    emails: [{ address: "customercare@sterling.ng", label: "Customer care and complaints" }],
    phones: ["07008220000", "02018888822"], complaintPageUrl: "https://sterling.ng/complaint/",
    sourcePageUrl: "https://sterling.ng/complaint/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Sterling Bank — OneBank Terms and Conditions (PDF), sterling.ng (customercare@sterling.ng)", publisher: "Sterling Bank", url: "https://sterling.ng/wp-content/uploads/2026/11/Onebank-Terms-and-Conditions_Version-Nov2026.pdf" },
    matchNames: ["sterling bank", "sterling"] },
  { id: "wema-bank", name: "Wema Bank", sector: "banks", officialDomain: "wemabank.com",
    emails: [{ address: "purpleconnect@wemabank.com", label: "PurpleConnect — customer care and complaints" }],
    phones: ["+234-803-900-3700", "+234-01-277-7700-9"], complaintPageUrl: "https://purpleconnect.wemabank.com/support/tickets/new",
    sourcePageUrl: "https://wemabank.com/personal/cards/credit-cards", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["wema bank", "wema", "alat"],
    notes: "Sule corroboration pass 2026-12-03: no second page on wemabank.com publishing purpleconnect@wemabank.com was found (it appears in Wema's own app-store listings and NGX-hosted annual report, which are not corroborating sources under the rule) — entry stays unverified." },
  { id: "ecobank-nigeria", name: "Ecobank Nigeria", sector: "banks", officialDomain: "ecobank.com",
    emails: [{ address: "engcontactcentre@ecobank.com", label: "Contact Centre — complaints and enquiries" }],
    phones: ["0700 500 0000"], complaintPageUrl: null,
    sourcePageUrl: "https://www.ecobank.com/group/news-and-media/blog?news=2020072706484104294qf3s9p00", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Ecobank — BVN security-centre page, ecobank.com (ENGContactcentre@ecobank.com)", publisher: "Ecobank Nigeria", url: "http://ecobank.com/ng/personal-banking/security-centre/bank-verification-number" },
    matchNames: ["ecobank nigeria", "ecobank"] },
  { id: "union-bank", name: "Union Bank of Nigeria", sector: "banks", officialDomain: "unionbankng.com",
    emails: [{ address: "customerservice@unionbankng.com", label: "Customer service and complaints" }],
    phones: ["07007007000", "01 2716816"], complaintPageUrl: "https://www.unionbankng.com/support/faq/",
    sourcePageUrl: "https://www.unionbankng.com/support/faq/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Union Bank — Privacy Policy / Legal page, unionbankng.com (customerservice@unionbankng.com)", publisher: "Union Bank of Nigeria", url: "https://www.unionbankng.com/privacy-policy/legal/" },
    matchNames: ["union bank of nigeria", "union bank", "titan trust bank", "titan trust"],
    notes: "Titan Trust Bank merged into Union Bank — Titan Trust customers now use Union Bank's channels." },
  { id: "polaris-bank", name: "Polaris Bank", sector: "banks", officialDomain: "polarisbanklimited.com",
    emails: [{ address: "yescenter@polarisbanklimited.com", label: "Yes Center — complaints and enquiries" }, { address: "consumerprotection@polarisbanklimited.com", label: "Consumer protection — internal escalation (per the bank's Complaint Management Policy)" }],
    phones: ["0700 765 2747", "0806 988 0000", "01 4482100"], complaintPageUrl: "https://www.polarisbanklimited.com/contact-us/",
    sourcePageUrl: "https://www.polarisbanklimited.com/contact-us/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Polaris Bank — Complaint Management Policy 2024 (PDF), polarisbanklimited.com (Yes Center + consumer protection mailboxes)", publisher: "Polaris Bank", url: "https://www.polarisbanklimited.com/wp-content/uploads/2024/10/complaint_management_policy_document_2024.pdf" },
    matchNames: ["polaris bank", "polaris"] },
  { id: "keystone-bank", name: "Keystone Bank", sector: "banks", officialDomain: "keystonebankng.com",
    emails: [{ address: "contactcentre@keystonebankng.com", label: "Contact Centre — complaints and enquiries" }],
    phones: ["+234 700 2000 3000"], complaintPageUrl: "https://www.keystonebankng.com/help-desk/complaints-channel/",
    sourcePageUrl: "https://www.keystonebankng.com/help-desk/customer-protection-information/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Keystone Bank — Scam Alert page, keystonebankng.com (contactcentre@keystonebankng.com)", publisher: "Keystone Bank", url: "https://www.keystonebankng.com/help-desk/scam-alert/" },
    matchNames: ["keystone bank", "keystone"] },
  { id: "standard-chartered-ng", name: "Standard Chartered Bank Nigeria", sector: "banks", officialDomain: "sc.com",
    emails: [{ address: "clientcare.ng@sc.com", label: "Client Care — complaints and feedback" }],
    phones: ["+234 800 123 5000 (toll free)", "+234 201 270 4611-4"], complaintPageUrl: "https://www.sc.com/ng/contact-us/",
    sourcePageUrl: "https://www.sc.com/ng/contact-us/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Standard Chartered — Help Centre, sc.com/ng (clientcare.ng@sc.com)", publisher: "Standard Chartered Bank Nigeria", url: "https://www.sc.com/ng/help/" },
    matchNames: ["standard chartered bank nigeria", "standard chartered bank", "standard chartered"] },
  { id: "providusunity-bank", name: "ProvidusUnity Bank", formerlyCalled: "Providus Bank and Unity Bank (merged)", sector: "banks", officialDomain: "providusbank.com",
    additionalEmailDomains: ["providusunitybank.com"],
    emails: [{ address: "businessconcierge@providusunitybank.com", label: "Complaints and feedback (per the bank's complaints page)" }, { address: "frauddesk@providusunitybank.com", label: "Fraud desk — suspicious transactions, lost cards" }],
    phones: ["070077684387"], complaintPageUrl: "https://www.providusbank.com/complaints",
    sourcePageUrl: "https://www.providusbank.com/complaints", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Providus Bank — Business Concierge page, providusbank.com (businessconcierge@providusunitybank.com; frauddesk@ confirmed on providusbank.com/contact)", publisher: "ProvidusUnity Bank", url: "https://providusbank.com/business-concierge" },
    matchNames: ["providus bank", "providusunity bank", "providus", "unity bank", "unity"],
    notes: "Providus Bank and Unity Bank now operate as ProvidusUnity Bank; the merged bank publishes @providusunitybank.com mailboxes on providusbank.com." },
  { id: "jaiz-bank", name: "Jaiz Bank", sector: "banks", officialDomain: "jaizbankplc.com",
    emails: [], phones: [], complaintPageUrl: null,
    sourcePageUrl: "https://jaizbankplc.com/privacy-policy", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["jaiz bank", "jaiz"],
    notes: "Gap: no customer complaint email was found published on Jaiz Bank's own site in this pass (only a privacy-policy mailbox). Use the bank's in-app/branch channels, then the CBN." },
  { id: "globus-bank", name: "Globus Bank", sector: "banks", officialDomain: "globusbank.com",
    emails: [], phones: ["0201 466 1000"], complaintPageUrl: null,
    sourcePageUrl: "https://www.globusbank.com/PrivacyPolicy.html", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["globus bank", "globus"],
    notes: "Gap: Globus Bank's own site publishes ethics/whistle-blowing and data-protection mailboxes, but no general customer complaint email was found in this pass." },
  { id: "kuda-bank", name: "Kuda Bank (microfinance bank)", sector: "banks", officialDomain: "kuda.com",
    emails: [{ address: "help@kuda.com", label: "Help and complaints" }],
    phones: ["0700022555832"], complaintPageUrl: "https://www.kuda.com/legal/",
    sourcePageUrl: "https://www.kuda.com/legal/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Kuda — FAQ page, kuda.com (email help@kuda.com)", publisher: "Kuda Bank (microfinance bank)", url: "https://www.kuda.com/faq/" },
    matchNames: ["kuda bank", "kuda"] },
  { id: "moniepoint-mfb", name: "Moniepoint MFB", sector: "banks", officialDomain: "moniepoint.com",
    emails: [], phones: ["02018889990", "02013307550"], complaintPageUrl: "https://moniepoint.com/contact",
    sourcePageUrl: "https://moniepoint.com/contact", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["moniepoint mfb", "moniepoint"],
    notes: "Gap: Moniepoint's support pages did not expose a readable support email to our checker. The phone numbers and contact page above are from moniepoint.com itself. Do not trust support emails for Moniepoint published anywhere else." },
  { id: "opay", name: "OPay", sector: "banks", officialDomain: "opayweb.com",
    emails: [], phones: ["0700 8888 328 (App & Card)", "0700 8888 329 (POS)"], complaintPageUrl: "https://opayweb.com",
    sourcePageUrl: "https://opayweb.com", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["opay"],
    notes: "Gap: OPay's official site publishes phone lines but no readable complaint email was recovered in this pass." },
  { id: "palmpay", name: "PalmPay", sector: "banks", officialDomain: "palmpay.com",
    emails: [], phones: [], complaintPageUrl: null,
    sourcePageUrl: null, lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["palmpay"],
    notes: "Gap: no consumer complaint email or phone was found published on palmpay.com in this pass (only developer documentation). Use the in-app support, then the CBN." },
  { id: "boi", name: "Bank of Industry (BOI)", sector: "banks", officialDomain: "boi.ng",
    emails: [{ address: "customercare@boi.ng", label: "Customer Care — complaints and enquiries" }],
    phones: ["0700 225 5264 (0700-CALL-BOI)"], complaintPageUrl: "https://boi.ng/customer-support/",
    address: "BOI Building, 23 Marina, Lagos",
    departments: ["Customer Care Department"],
    sourcePageUrl: "https://boi.ng/customer-support/", lastCheckedAt: "2026-12-04", verdict: "genuine_verified", corroboratingSource: { label: "BOI — Privacy Policy, boi.ng (Customer Care Dept., BOI Building 23 Marina Lagos, customercare@boi.ng, 0700-CALL-BOI)", publisher: "Bank of Industry (BOI)", url: "https://boi.ng/privacy-policy/" },
    matchNames: ["bank of industry (boi)", "bank of industry", "boi"],
    notes: "Added 2026-12-04 (newer-categories round): BOI's own customer-support page and its privacy policy publish the same Customer Care mailbox, phone and Marina head-office address. BOI is the federal development-finance bank; business-financing enquiries and complaints start with Customer Care." },

  // ─── TELCOS (per network, each from that network's own site) ─────────
  { id: "mtn-nigeria", name: "MTN Nigeria", sector: "telcos", officialDomain: "mtn.ng",
    additionalEmailDomains: ["mtn.com"],
    emails: [{ address: "customercareng@mtn.com", label: "Customer care and complaints" }, { address: "customercare.ng@mtn.com", label: "Customer care (also published on MTN policy pages)" }],
    phones: ["300 (from an MTN line)", "0803 1000 300 (from other networks)"], complaintPageUrl: "https://shop.mtn.ng/help-center/19",
    sourcePageUrl: "https://shop.mtn.ng/help-center/19", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "MTN Nigeria — Shop return policy, shop.mtn.ng (customercareng@mtn.com and customercare.ng@mtn.com)", publisher: "MTN Nigeria", url: "https://shop.mtn.ng/footer/return-policy" },
    matchNames: ["mtn nigeria", "mtn"],
    notes: "MTN Nigeria's own site (mtn.ng) publishes its customer-care mailboxes on the group domain @mtn.com — recorded exactly as published." },
  { id: "airtel-nigeria", name: "Airtel Nigeria", sector: "telcos", officialDomain: "airtel.com.ng",
    additionalEmailDomains: ["ng.airtel.com"],
    emails: [{ address: "customercare@ng.airtel.com", label: "Customer care and complaints" }],
    phones: ["300 / 800 (from an Airtel line)", "+234 8021500300", "+234 8021520800"], complaintPageUrl: "https://www.airtel.com.ng/contact_us",
    sourcePageUrl: "https://www.airtel.com.ng/contact_us", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["airtel nigeria", "airtel"],
    notes: "Airtel publishes this mailbox on the ng.airtel.com domain from its official airtel.com.ng contact page — recorded exactly as published. Sule corroboration pass 2026-12-03: no second official source publishing customercare@ng.airtel.com was retrieved (NCC licensee pages name Airtel but do not publish its domain or email) — entry stays unverified." },
  { id: "glo", name: "Glo (Globacom)", sector: "telcos", officialDomain: "gloworld.com",
    emails: [], phones: ["300 (Premium Helpdesk)", "500 (Self Care)", "01 904 5254", "0805 903 0121"], complaintPageUrl: "https://www.gloworld.com/ng/support",
    sourcePageUrl: "https://www.gloworld.com/ng/support", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["glo (globacom)", "glo", "globacom"],
    notes: "Glo's own support page publishes helplines only — no complaint email. Any Glo 'customer care email' elsewhere is not from Glo." },
  { id: "9mobile", name: "9mobile", sector: "telcos", officialDomain: "9mobile.com.ng",
    emails: [], phones: [], complaintPageUrl: null,
    sourcePageUrl: null, lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["9mobile", "t2"],
    notes: "Gap: 9mobile's own site could not be retrieved in this pass, so nothing is listed. care@9mobile.com.ng is widely quoted by third parties but is NOT listed here until it is confirmed on 9mobile's own site. Third parties also report a rebrand to 'T2' — unconfirmed from the network itself." },

  // ─── ELECTRICITY DisCos (all 11) ──────────────────────────────────────
  { id: "aedc", name: "Abuja Electricity Distribution Company (AEDC)", sector: "discos", officialDomain: "abujaelectricity.com",
    emails: [{ address: "customercare@abujaelectricity.com", label: "Customer care and complaints" }],
    phones: ["08039070070", "08152141414 (WhatsApp)", "08152151515 (WhatsApp)"], complaintPageUrl: "https://www.abujaelectricity.com/contact-us/",
    sourcePageUrl: "https://www.abujaelectricity.com/contact-us/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "AEDC — Map FAQ page, abujaelectricity.com (customercare@abujaelectricity.com)", publisher: "Abuja Electricity Distribution Company (AEDC)", url: "https://www.abujaelectricity.com/map-faq/" },
    matchNames: ["abuja electricity distribution company (aedc)", "aedc", "abuja electric"] },
  { id: "bedc", name: "Benin Electricity Distribution Company (BEDC)", sector: "discos", officialDomain: "beninelectric.com",
    emails: [{ address: "customercomplaints@beninelectric.com", label: "Customer complaints (per BEDC's 2024 Customer Complaints Management Policy)" }],
    phones: ["0700 000 2332"], complaintPageUrl: "https://policies.beninelectric.com/BEDCPolicyCCU001-2024_POLICY%20ON%20CUSTOMER%20COMPLAINTS%20MANAGEMENT.pdf",
    sourcePageUrl: "https://policies.beninelectric.com/BEDCPolicyCCU001-2024_POLICY%20ON%20CUSTOMER%20COMPLAINTS%20MANAGEMENT.pdf", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "BEDC — tariff/classification page, beninelectric.com (customercomplaints@beninelectric.com)", publisher: "Benin Electricity Distribution Company (BEDC)", url: "https://www.beninelectric.com/new-electricity-tariff-and-customer-classification" },
    matchNames: ["benin electricity distribution company (bedc)", "bedc", "benin electric"],
    notes: "BEDC's older (2022) policy listed customercare@beninelectric.com — superseded by the 2024 policy's customercomplaints@ address." },
  { id: "ekedp", name: "Eko Electricity Distribution Company (EKEDP)", sector: "discos", officialDomain: "ekedp.com",
    emails: [{ address: "customercare@ekedp.com", label: "Customer care and complaints" }],
    phones: ["0708 067 1170", "0700 123 5666"], complaintPageUrl: "https://ekedp.com/help-center",
    sourcePageUrl: "https://ekedp.com/help-center", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "EKEDP — official statement listing its legitimate complaint platforms, ekedp.com (customercare@ekedp.com)", publisher: "Eko Electricity Distribution Company (EKEDP)", url: "https://ekedp.com/news/three-docked-over-assault-on-eko-disco-staff-3315" },
    matchNames: ["eko electricity distribution company (ekedp)", "ekedp", "eko electric", "eko disco"] },
  { id: "eedc", name: "Enugu Electricity Distribution Company (EEDC)", sector: "discos", officialDomain: "enugudisco.com",
    emails: [{ address: "customerservice@enugudisco.com", label: "Customer service (per EEDC's own CESA terms)" }],
    phones: ["084 700 100"], complaintPageUrl: "https://www.enugudisco.com/images/phocadownload/CESA%20Terms%20and%20Conditions.pdf",
    sourcePageUrl: "https://www.enugudisco.com/images/phocadownload/CESA%20Terms%20and%20Conditions.pdf", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "EEDC — EnergyPay terms, energypay.myeedc.com (EEDC's own portal: customerservice@enugudisco.com)", publisher: "Enugu Electricity Distribution Company (EEDC)", url: "https://energypay.myeedc.com/energypay/termsAndConditions" },
    matchNames: ["enugu electricity distribution company (eedc)", "eedc", "enugu disco"] },
  { id: "ibedc", name: "Ibadan Electricity Distribution Company (IBEDC)", sector: "discos", officialDomain: "ibedc.com",
    emails: [{ address: "customercare@ibedc.com", label: "Customer care and complaints" }],
    phones: ["07001239999"], complaintPageUrl: "https://ibedc.com/customer-service",
    sourcePageUrl: "https://ibedc.com/customer-service", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["ibadan electricity distribution company (ibedc)", "ibedc", "ibadan electric"],
    notes: "Sule corroboration pass 2026-12-03: no second page on ibedc.com publishing customercare@ibedc.com was retrieved (newspaper quotes do not count) — entry stays unverified." },
  { id: "ikeja-electric", name: "Ikeja Electric (IE)", sector: "discos", officialDomain: "ikejaelectric.com",
    emails: [{ address: "customercare@ikejaelectric.com", label: "Customer care and complaints" }],
    phones: ["0201-7000-250", "0201-227-2940"], complaintPageUrl: "https://www.ikejaelectric.com/",
    sourcePageUrl: "https://www.ikejaelectric.com/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Ikeja Electric — All FAQs page, ikejaelectric.com (customercare@ikejaelectric.com)", publisher: "Ikeja Electric (IE)", url: "https://www.ikejaelectric.com/all-faqs/" },
    matchNames: ["ikeja electric (ie)", "ikeja electric", "ikeja disco"],
    notes: "A third-party guide cites customerservice@ikejaelectric.com — that is not what Ikeja Electric's own site publishes, so it is not listed." },
  { id: "jedc", name: "Jos Electricity Distribution Company (JEDC)", sector: "discos", officialDomain: "jedplc.com",
    emails: [{ address: "customercare@jedplc.com", label: "Customer care and complaints" }],
    phones: ["07069403531", "08111793291"], complaintPageUrl: "https://jedplc.com/contact-us.php",
    sourcePageUrl: "https://jedplc.com/contact-us.php", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "JEDC — Metering page, jedplc.com (customercare@jedplc.com)", publisher: "Jos Electricity Distribution Company (JEDC)", url: "https://www.jedplc.com/metering.php" },
    matchNames: ["jos electricity distribution company (jedc)", "jedc", "jed", "jos disco", "jos electric"] },
  { id: "kaduna-electric", name: "Kaduna Electric", sector: "discos", officialDomain: "kadunaelectric.com",
    emails: [{ address: "info@kadunaelectric.com", label: "General contact (no dedicated complaint mailbox published)" }],
    phones: ["0700-2255-533", "0905-554-0389"], complaintPageUrl: "https://kadunaelectric.com/",
    sourcePageUrl: "https://kadunaelectric.com/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Kaduna Electric — Customer FAQs, kadunaelectric.com (info@kadunaelectric.com)", publisher: "Kaduna Electric", url: "https://kadunaelectric.com/customer/faqs" },
    matchNames: ["kaduna electric", "kaduna disco"],
    notes: "Re-checked 2026-12-03 (Sule pass): Kaduna Electric's own FAQs page on kadunaelectric.com does publish an info@kadelectric.ng mailbox — so kadelectric.ng is a company-used domain — but it sits in a '24/7 Support Hotline' box beside placeholder-looking numbers (0803 123 4567 / 0805 987 6543), and support@kadelectric.ng was not found on any official page. The @kadelectric.ng addresses are still NOT listed; only info@kadunaelectric.com is." },
  { id: "kedco", name: "Kano Electricity Distribution Company (KEDCO)", sector: "discos", officialDomain: "kedco.ng",
    emails: [{ address: "customercare@kedco.ng", label: "Customer care and complaints" }],
    phones: ["+234 700 5555 1111"], complaintPageUrl: "https://kedco.ng/",
    sourcePageUrl: "https://kedco.ng/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["kano electricity distribution company (kedco)", "kedco", "kano disco"],
    notes: "Sule corroboration pass 2026-12-03: customercare@kedco.ng appears only in the kedco.ng homepage footer; no second own-site page was found — entry stays unverified." },
  { id: "phed", name: "Port Harcourt Electricity Distribution Company (PHED)", sector: "discos", officialDomain: "phed.com.ng",
    emails: [{ address: "info@phed.com.ng", label: "General contact (no dedicated complaint mailbox published)" }],
    phones: ["0700 2255 7433"], complaintPageUrl: "https://phed.com.ng/customer-forms",
    sourcePageUrl: "https://phed.com.ng/customer-forms", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "PHED — Privacy Policy page, phed.com.ng (info@phed.com.ng)", publisher: "Port Harcourt Electricity Distribution Company (PHED)", url: "https://phed.com.ng/privacy-policy" },
    matchNames: ["port harcourt electricity distribution company (phed)", "phed", "port harcourt disco"] },
  { id: "yedc", name: "Yola Electricity Distribution Company (YEDC)", sector: "discos", officialDomain: "yedc.com.ng",
    emails: [{ address: "info@yedc.com.ng", label: "Customer service (published site-wide by YEDC)" }],
    phones: ["07000422559", "+2349038853342"], complaintPageUrl: "https://yedc.com.ng/pages/complaint",
    sourcePageUrl: "https://yedc.com.ng/pages/complaint", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["yola electricity distribution company (yedc)", "yedc", "yola disco"],
    notes: "Sule corroboration pass 2026-12-03: info@yedc.com.ng could not be found in the retrieved text of any other yedc.com.ng page — entry stays unverified." },

  // ─── INSURANCE ────────────────────────────────────────────────────────
  { id: "aiico", name: "AIICO Insurance", sector: "insurance", officialDomain: "aiicoplc.com",
    emails: [{ address: "aiicontact@aiicoplc.com", label: "Service & Efficiency Unit — service complaints and conduct reports" }],
    phones: ["0700 2442 6682 28 (0700AIICONTACT)"], complaintPageUrl: "https://www.aiicoplc.com/business/service-efficiency-unit",
    sourcePageUrl: "https://www.aiicoplc.com/business/service-efficiency-unit", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "AIICO — Agric Insurance page, aiicoplc.com (aiicontact@aiicoplc.com)", publisher: "AIICO Insurance", url: "https://www.aiicoplc.com/about/agric-insurance" },
    matchNames: ["aiico insurance", "aiico"] },
  { id: "leadway", name: "Leadway Assurance", sector: "insurance", officialDomain: "leadway.com",
    emails: [{ address: "lcs@leadway.com", label: "Leadway Customer Service — complaints and assistance" }, { address: "insure@leadway.com", label: "General enquiries" }],
    phones: ["0201 2800 700", "07080627000"], complaintPageUrl: "https://www.leadway.com/claims-center/",
    sourcePageUrl: "https://www.leadway.com/setup-recurrent-payment/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Leadway — Third-Party Insurance page, leadway.com (lcs@leadway.com; insure@leadway.com in Leadway's own Online Terms PDF)", publisher: "Leadway Assurance", url: "https://www.leadway.com/third-party-insurance/" },
    matchNames: ["leadway assurance", "leadway"] },
  { id: "axa-mansard", name: "AXA Mansard Insurance", sector: "insurance", officialDomain: "axamansard.com",
    emails: [{ address: "ccare@axamansard.com", label: "CCare — complaints (per AXA Mansard's own complaint-handling policy)" }],
    phones: ["0700 292 626 7273 (0700AXAMANSARD)", "09062477772"], complaintPageUrl: "https://www.axamansard.com/complaints/",
    sourcePageUrl: "https://www.axamansard.com/downloads/complaint-handling-policy/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "AXA Mansard — Instant Plan page, corporate.axamansard.com (ccare@axamansard.com)", publisher: "AXA Mansard Insurance", url: "https://corporate.axamansard.com/instant-plan/" },
    matchNames: ["axa mansard insurance", "axa mansard"],
    notes: "One older AXA Mansard page prints 'cccare@' with three Cs — the company's complaint-handling policy and current pages use ccare@axamansard.com, which is what is listed." },

  // ─── PENSIONS ─────────────────────────────────────────────────────────
  { id: "arm-pension", name: "ARM Pension Managers", sector: "pensions", officialDomain: "armpension.com",
    emails: [{ address: "info@armpension.com", label: "Pension enquiries and complaints" }],
    phones: ["0700 2255 276 (0700 CALL ARM)", "+234 (1) 2715000"], complaintPageUrl: null,
    sourcePageUrl: "https://www.arm.com.ng/established-and-unmarriedplanning-your-retirement/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "ARM — group site page, arm.com.ng (info@armpension.com); PenCom's PFA listing names armpension.com as ARM Pension's website", publisher: "ARM Pension Managers", url: "https://www.arm.com.ng/mans-got-to-be-hot/" },
    matchNames: ["arm pension managers", "arm pension", "arm pensions"],
    notes: "Published on the ARM group's official site (arm.com.ng), which directs pension customers to this @armpension.com mailbox." },
  { id: "stanbic-ibtc-pensions", name: "Stanbic IBTC Pension Managers", sector: "pensions", officialDomain: "stanbicibtcpension.com",
    additionalEmailDomains: ["stanbicibtc.com"],
    emails: [{ address: "pensionsolution@stanbicibtc.com", label: "PensionSolution — enquiries, complaints and delayed applications" }],
    phones: ["0201 271 6000", "0700 006 00700"], complaintPageUrl: null,
    sourcePageUrl: "https://www.stanbicibtcpension.com/static_file/Nigeria/nigeriapensionmanagers/Documents/Downloads/PDFs/FAQs+for+APPbility.pdf", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Stanbic IBTC Pension Managers — NSITF Transfer checklist (PDF), stanbicibtcpension.com (pensionsolution@stanbicibtc.com)", publisher: "Stanbic IBTC Pension Managers", url: "https://www.stanbicibtcpension.com/static_file/Nigeria/nigeriapensionmanagers/Documents/Downloads/PDFs/Checklist+NSITF+Transfer.pdf" },
    matchNames: ["stanbic ibtc pension managers", "stanbic ibtc pensions"],
    notes: "The PFA's own site (stanbicibtcpension.com) publishes its mailbox on the group domain @stanbicibtc.com — recorded exactly as published." },
  { id: "premium-pension", name: "Premium Pension Limited", sector: "pensions", officialDomain: "premiumpension.com",
    emails: [], phones: [], complaintPageUrl: null,
    sourcePageUrl: "https://www.pencom.gov.ng/1317-2/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["premium pension limited", "premium pension"],
    notes: "Gap: Premium Pension is listed by PenCom as a licensed PFA with this website, but no customer email/phone could be read from premiumpension.com itself in this pass. Nothing is listed rather than copying a directory site. Sule note 2026-12-03: PenCom's own PFA listing confirms premiumpension.com as Premium Pension's website; the gap is only that no contact email could be read from it." },
  { id: "ptad", name: "Pension Transitional Arrangement Directorate (PTAD)", sector: "pensions", officialDomain: "ptad.gov.ng",
    emails: [{ address: "info@ptad.gov.ng", label: "Enquiries" }, { address: "complaints@ptad.gov.ng", label: "Pension complaints" }],
    phones: ["0800-2255-7823 (0800-CALL-PTAD, toll-free)", "+234 9 462 1700"], complaintPageUrl: null,
    address: "22 Katsina Ala Crescent, Off Yedseram Street, Maitama, Abuja",
    departments: ["Pensioner Support Services Department"],
    sourcePageUrl: "https://www.pencom.gov.ng/pension-transitional-arrangement-directorate/", lastCheckedAt: "2026-12-04", verdict: "genuine_verified", corroboratingSource: { label: "PTAD — Contact Us page on PTAD's own site mirror (same info@ and complaints@ mailboxes, toll-free line and state liaison offices)", publisher: "Pension Transitional Arrangement Directorate (PTAD)", url: "https://ptad.tsesltd.com.ng/contact-us" },
    matchNames: ["pension transitional arrangement directorate (ptad)", "pension transitional arrangement directorate", "ptad"],
    notes: "Added 2026-12-04 (newer-categories round): PTAD's own website blocks automated reading, so the listing source is PenCom — PTAD's regulator under s.48 of the Pension Reform Act 2014 — whose PTAD profile publishes both mailboxes, the toll-free line and the Maitama head-office address. PTAD's own contact page carries the same mailboxes (plus foi@, iamalivesupport@ and nokcomplaints@ for next-of-kin, not listed here). PTAD covers the older defined-benefit pensions only, not contributory RSA pensions." },

  // ─── INVESTING — registrars & market (Banking & Money) ───────────────
  { id: "veritas-registrars", name: "Veritas Registrars", sector: "investing", officialDomain: "veritasregistrars.com",
    emails: [{ address: "enquiry@veritasregistrars.com", label: "Shareholder enquiries" }, { address: "veritasregistrars@veritasregistrars.com", label: "General / proxy submissions" }],
    phones: ["+234 201 278 4169"], complaintPageUrl: "https://www.veritasregistrars.com/Approach.aspx",
    sourcePageUrl: "https://www.veritasregistrars.com/Downloads/DANGOTE_SUGAR_2022_ANNUAL_REPORT_20230401.pdf", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "Veritas Registrars — Accounts Consolidation Form, veritasregistrars.com (enquiry@veritasregistrars.com; veritasregistrars@ confirmed in the May & Baker 2020 annual report hosted on the same site)", publisher: "Veritas Registrars", url: "https://www.veritasregistrars.com/Downloads/accounts-consolidation-form.pdf" },
    matchNames: ["veritas registrars", "veritas"] },
  { id: "coronation-registrars", name: "Coronation Registrars", sector: "investing", officialDomain: "coronationregistrars.com",
    emails: [{ address: "customercare@coronationregistrars.com", label: "Customer care — shareholder enquiries and complaints" }],
    phones: ["0201 227 2570"], complaintPageUrl: "https://crlselfservice.coronation.ng/faq",
    sourcePageUrl: "https://crlselfservice.coronation.ng/faq", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NGX document library — Aradel Holdings AGM notice, doclib.ngxgroup.com (names Coronation Registrars and customercare@coronationregistrars.com)", publisher: "Nigerian Exchange (NGX)", url: "https://doclib.ngxgroup.com/Financial_NewsDocs/44054_ARADEL_HOLDINGS_PLC-NOTICE_OF_ANNUAL_GENERAL_MEETING_CORPORATE_ACTIONS_MAY_2025.pdf" },
    matchNames: ["coronation registrars", "coronation"],
    notes: "Published on Coronation Registrars' own self-service FAQ (an official Coronation domain). This is the registrar for the Dangote Refinery offer." },
  { id: "cardinalstone-registrars", name: "CardinalStone Registrars", sector: "investing", officialDomain: "cardinalstoneregistrars.com",
    additionalEmailDomains: ["cardinalstone.com"],
    emails: [{ address: "registrars@cardinalstone.com", label: "Enquiries — e-dividend mandates, shareholding enquiries, statements (per CardinalStone Registrars' own FAQ)" }], phones: ["+234 201 7120 090", "+234 201 6308 091", "+234 908 182 8746 (Abuja)", "+234 903 450 1565 (Port Harcourt)"],
    complaintPageUrl: "https://cardinalstoneregistrars.com/faq/",
    sourcePageUrl: "https://cardinalstoneregistrars.com/faq/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "CardinalStone Registrars — blog page footer, cardinalstoneregistrars.com (registrars@cardinalstone.com printed unmasked with the same phone numbers)", publisher: "CardinalStone Registrars", url: "https://cardinalstoneregistrars.com/blog/cardinalstone-advises-nem-insurance-plc-on-equity-investment-by-afig-funds/" },
    matchNames: ["cardinalstone registrars", "cardinalstone"],
    notes: "Email recovered 2026-12-03 (Sule pass): the FAQ publishes registrars@cardinalstone.com on the group's cardinalstone.com domain (the address is email-protected in the page, and printed unmasked in the footer of other cardinalstoneregistrars.com pages — that footer is the corroborating source). SEC Nigeria directs defunct Skye Bank shareholders to this registrar." },
  { id: "greenwich-registrars", name: "Greenwich Registrars & Data Solutions", formerlyCalled: "GTL Registrars", sector: "investing", officialDomain: "greenwichregistrars.com",
    emails: [{ address: "info@greenwichregistrars.com", label: "Enquiries (per Greenwich's own forms page)" }],
    phones: [], complaintPageUrl: "https://greenwichregistrars.com/forms/",
    sourcePageUrl: "https://greenwichregistrars.com/forms/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["greenwich registrars & data solutions", "greenwich registrars", "gtl registrars", "gtl"],
    notes: "Older company documents still show @gtlregistrars.com mailboxes from before the rename to Greenwich — the current site publishes @greenwichregistrars.com. Sule corroboration pass 2026-12-03: info@greenwichregistrars.com appears only on the source Forms page; older documents on the site still publish the pre-rename info@gtlregistrars.com — entry stays unverified." },
  { id: "datamax-registrars", name: "DataMax Registrars", sector: "investing", officialDomain: "datamaxregistrars.com",
    emails: [{ address: "datamax@datamaxregistrars.com", label: "Enquiries and complaints (24/7 contact centre)" }],
    phones: ["07064000751"], complaintPageUrl: "https://datamaxregistrars.com/?page_id=677",
    sourcePageUrl: "https://datamaxregistrars.com/?page_id=677", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NGX Group — Annual Report 2022 / 62nd AGM notice, ngxgroup.com (DataMax named as NGX Group's registrar, datamax@datamaxregistrars.com)", publisher: "Nigerian Exchange Group (NGX Group)", url: "https://ngxgroup.com/ngx-download/2022-ngx-group-annual-report/?wpdmdl=36559&refresh=6ab0264a499081789929034" },
    matchNames: ["datamax registrars", "datamax"] },
  { id: "first-registrars", name: "First Registrars & Investor Services", sector: "investing", officialDomain: "firstregistrarsnigeria.com",
    emails: [{ address: "info@firstregistrarsnigeria.com", label: "Enquiries and form submissions" }],
    phones: [], complaintPageUrl: "https://www.firstregistrarsnigeria.com/",
    sourcePageUrl: "https://www.firstregistrarsnigeria.com/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "First Registrars — FAQ page, firstregistrarsnigeria.com (info@firstregistrarsnigeria.com)", publisher: "First Registrars & Investor Services", url: "https://firstregistrarsnigeria.com/faq" },
    matchNames: ["first registrars & investor services", "first registrars", "firstregistrars"] },
  { id: "meristem-registrars", name: "Meristem Registrars", sector: "investing", officialDomain: "meristemregistrars.com",
    emails: [{ address: "info@meristemregistrars.com", label: "Enquiries — proxies, e-dividend mandates (published in NGX official filings)" }], phones: [], complaintPageUrl: null,
    sourcePageUrl: "https://doclib.ngxgroup.com/Financial_NewsDocs/48398_CONOIL_PLC-CONOIL_PLC__56TH_AGM_NOTICE_ANNOUNCEMENT_CORPORATE_ACTIONS_NOVEMBER_2026.pdf", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NGX document library — eTranzact International AGM notice, doclib.ngxgroup.com (Meristem Registrars via info@meristemregistrars.com)", publisher: "Nigerian Exchange (NGX)", url: "https://doclib.ngxgroup.com/Financial_NewsDocs/48081_E-TRANZACT_INTERNATIONAL_PLC-_NOTICES_OF_ANNUAL_GENERAL_MEETING_(AGM)_-__ANNUAL_GENERAL_MEETING_(AGM)_OCTOBER_2026.pdf" },
    matchNames: ["meristem registrars", "meristem"],
    notes: "Meristem Registrars' own site could not be retrieved in either pass, so the email is listed from NGX's official document library instead: the Conoil 56th AGM notice (source) and the eTranzact AGM notice (corroboration) both name Meristem Registrars Limited with info@meristemregistrars.com and www.meristemregistrars.com. Own-site confirmation still pending a successful fetch of meristemregistrars.com." },
  { id: "cscs", name: "CSCS Plc (Central Securities Clearing System)", sector: "investing", officialDomain: "cscs.ng",
    emails: [{ address: "contact@cscs.ng", label: "Investor and participant enquiries" }],
    phones: ["070022552727 (070 CALL CSCS)", "0201 448 0500"], complaintPageUrl: "https://www.cscs.ng/",
    sourcePageUrl: "https://www.cscs.ng/ngt1/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "CSCS — RFP notice, cscs.ng (letterhead: contact@cscs.ng)", publisher: "CSCS Plc (Central Securities Clearing System)", url: "https://www.cscs.ng/d/rfp-selection-of-hris-provider/" },
    matchNames: ["cscs plc (central securities clearing system)", "cscs", "central securities clearing system"] },
  { id: "ngx", name: "Nigerian Exchange (NGX)", sector: "investing", officialDomain: "ngxgroup.com",
    emails: [{ address: "contactcenter@ngxgroup.com", label: "NGX Contact Centre — enquiries and complaints" }],
    phones: ["+234 700 225 5649", "0201 330 4080"], complaintPageUrl: "https://ngxgroup.com/ngx-invest/",
    sourcePageUrl: "https://ngxgroup.com/ngx-invest/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NGX — Privacy Policy, ngxgroup.com (contactcenter@ngxgroup.com)", publisher: "Nigerian Exchange (NGX)", url: "https://ngxgroup.com/privacy-policy/" },
    matchNames: ["nigerian exchange (ngx)", "nigerian exchange", "ngx", "nse"] },
  { id: "sec-nigeria", name: "SEC Nigeria (Securities and Exchange Commission)", sector: "investing", officialDomain: "sec.gov.ng",
    emails: [{ address: "sec@sec.gov.ng", label: "Investor complaints and enquiries (per SEC's own circulars)" }],
    phones: ["+234 209 462 1168", "+234 916 772 3240"], complaintPageUrl: "https://home.sec.gov.ng/for-investors/keep-track-of-circulars/database-of-un-mandated-accounts-in-the-nigeria-capital-market-e-dividend-registration/",
    sourcePageUrl: "https://home.sec.gov.ng/for-investors/keep-track-of-circulars/circular-to-regulated-entities-and-capital-market-stakeholders/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "SEC Nigeria — circular on home.sec.gov.ng (investors directed to sec@sec.gov.ng)", publisher: "SEC Nigeria (Securities and Exchange Commission)", url: "https://home.sec.gov.ng/for-investors/keep-track-of-circulars/requirement-for-additional-information-on-all-prospectuses-issued-to-the-public/" },
    matchNames: ["sec nigeria (securities and exchange commission)", "sec nigeria", "sec", "securities and exchange commission"],
    notes: "SEC is the escalation point for registrars, brokers and listed companies. Its site runs the unclaimed-dividends / e-dividend search and a 'Find a Registered Operator' check — use those to confirm who regulates your operator." },

  // ─── GOVERNMENT AGENCIES (the escalation destinations) ───────────────
  { id: "cbn", name: "Central Bank of Nigeria (CBN)", sector: "government", officialDomain: "cbn.gov.ng",
    emails: [{ address: "cpd@cbn.gov.ng", label: "Consumer Protection Department — bank complaint escalation" }, { address: "contactcentre@cbn.gov.ng", label: "CBN Contact Centre" }],
    phones: [], complaintPageUrl: "https://complaintsportal.cbn.gov.ng/",
    sourcePageUrl: "https://www.cbn.gov.ng/OUT/2018/CPD/CONSUMER%20PROTECTION%20FAQs.PDF", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "CBN — Bullion Q3 2025 (PDF), cbn.gov.ng ('How to Lodge a Complaint': cpd@cbn.gov.ng, contactcentre@cbn.gov.ng)", publisher: "Central Bank of Nigeria (CBN)", url: "https://www.cbn.gov.ng/Out/2025/CCD/BULLION%203RD%20QUARTER%202025.pdf" },
    matchNames: ["central bank of nigeria (cbn)", "central bank of nigeria", "cbn"] },
  { id: "fccpc", name: "Federal Competition and Consumer Protection Commission (FCCPC)", sector: "government", officialDomain: "fccpc.gov.ng",
    emails: [{ address: "contact@fccpc.gov.ng", label: "Consumer complaints" }, { address: "lenderstaskforce@fccpc.gov.ng", label: "Digital lender abuse / harassment reports" }],
    phones: ["0805 600 2020", "0805 600 3030"], complaintPageUrl: "https://complaints.fccpc.gov.ng",
    sourcePageUrl: "https://fccpc.gov.ng/about-us/contact/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "FCCPC — digital lending regulations article, fccpc.gov.ng (lenderstaskforce@fccpc.gov.ng; contact@ confirmed on FCCPC's bank service-disruption notice)", publisher: "Federal Competition and Consumer Protection Commission (FCCPC)", url: "https://fccpc.gov.ng/digital-lending-fccpc-tackles-abuses-issues-landmark-regulations/" },
    matchNames: ["federal competition and consumer protection commission (fccpc)", "fccpc"] },
  { id: "ncc", name: "Nigerian Communications Commission (NCC)", sector: "government", officialDomain: "ncc.gov.ng",
    emails: [{ address: "consumerportal@ncc.gov.ng", label: "Consumer complaints (include your provider ticket ID)" }, { address: "consumer@ncc.gov.ng", label: "Consumer Affairs (per the NCC consumer portal guide)" }],
    phones: ["622 (toll-free, all networks)", "0800 2255 622"], complaintPageUrl: "https://consumer.ncc.gov.ng",
    sourcePageUrl: "https://www.ncc.gov.ng/about-ncc/servicom-charter", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NCC — Telecom Consumer Handbook (PDF), consumer.ncc.gov.ng (consumerportal@ncc.gov.ng; consumer@ confirmed in NCC's complaint-resolution guide)", publisher: "Nigerian Communications Commission (NCC)", url: "https://consumer.ncc.gov.ng/images/documents/NCC_Telecoms_Consumer_Handbook-Min.pdf" },
    matchNames: ["nigerian communications commission (ncc)", "ncc"] },
  { id: "nerc", name: "Nigerian Electricity Regulatory Commission (NERC)", sector: "government", officialDomain: "nerc.gov.ng",
    emails: [], phones: [], complaintPageUrl: "https://nerc.gov.ng/forum-offices/",
    sourcePageUrl: "https://nerc.gov.ng/forum-offices/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["nigerian electricity regulatory commission (nerc)", "nerc"],
    notes: "NERC's own Forum Offices page lists a forum email for each city (e.g. abujaforum@nerc.gov.ng) — use the forum for your area from that page. A headquarters complaints email appears in secondary sources but was NOT confirmed on nerc.gov.ng in this pass, so it is not listed. States with their own electricity regulator (e.g. Lagos) no longer use NERC Forum Offices." },
  { id: "nafdac", name: "National Agency for Food and Drug Administration and Control (NAFDAC)", sector: "government", officialDomain: "nafdac.gov.ng",
    emails: [], phones: ["0700-1-NAFDAC (0700-1-623322)", "0800-1-NAFDAC (0800-1-623322)"], complaintPageUrl: null,
    sourcePageUrl: "https://www.nafdac.gov.ng/", lastCheckedAt: "2026-12-04", verdict: U, corroboratingSource: null,
    matchNames: ["national agency for food and drug administration and control (nafdac)", "nafdac"],
    notes: "Phones only, added 2026-12-04 (PR #2 pass): NAFDAC's own homepage publishes its Enquiries line 0700-1-NAFDAC (0700-1-623322) and Complaints line 0800-1-NAFDAC (0800-1-623322), captured first-hand. No email is listed — none was captured from NAFDAC's own site in this pass. Entry starts unverified: own-site publication is the listing bar; the Verified genuine label awaits Sule corroboration." },
  { id: "ndic", name: "Nigeria Deposit Insurance Corporation (NDIC)", sector: "government", officialDomain: "ndic.gov.ng",
    emails: [{ address: "helpdesk@ndic.gov.ng", label: "Help Desk — depositor complaints and enquiries" }, { address: "claimscomplaints@ndic.gov.ng", label: "Claims — depositors of failed / liquidated banks" }],
    phones: ["0800 6342 4357 (toll-free)"], complaintPageUrl: "https://www.ndic.gov.ng/make-a-complaint",
    sourcePageUrl: "https://ndic.gov.ng/article?slug=address-by-the-md-ce-of-ndic-at-the-43rd-kano-international-trade-fair-2022", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NDIC — Your Claims page, ndic.gov.ng (claimscomplaints@ndic.gov.ng; helpdesk@ confirmed in NDIC's Integrated Service Charter)", publisher: "Nigeria Deposit Insurance Corporation (NDIC)", url: "https://www.ndic.gov.ng/your-claims" },
    matchNames: ["nigeria deposit insurance corporation (ndic)", "ndic"] },
  { id: "naicom", name: "National Insurance Commission (NAICOM)", sector: "government", officialDomain: "naicom.gov.ng",
    emails: [{ address: "complaints@naicom.gov.ng", label: "Insurance complaints (per NAICOM's own FAQ)" }],
    phones: ["+234 913 392 3456"], complaintPageUrl: null,
    sourcePageUrl: "https://naicom.gov.ng/faq-2/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["national insurance commission (naicom)", "naicom"],
    notes: "Complain to your insurer first — NAICOM's FAQ says it intervenes after the insurer's own process. Sule corroboration pass 2026-12-03: complaints@naicom.gov.ng appears only on NAICOM's FAQ page (the source); other NAICOM pages publish info@/contact@ mailboxes — entry stays unverified." },
  { id: "pencom", name: "National Pension Commission (PenCom)", sector: "government", officialDomain: "pencom.gov.ng",
    emails: [{ address: "complaints@pencom.gov.ng", label: "Complaints about PFAs and pension matters" }, { address: "info@pencom.gov.ng", label: "General enquiries" }],
    phones: ["0700 2255 736266 (0700 CALL PENCOM)"], complaintPageUrl: null,
    sourcePageUrl: "https://www.pencom.gov.ng/wp-content/uploads/2018/08/ETHICAL-CONDUCT-PRESS-RELEASE-1.pdf", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["national pension commission (pencom)", "pencom"],
    notes: "Sule corroboration pass 2026-12-03: info@pencom.gov.ng was corroborated in PenCom's Revised Service Charter 2025 (§12 complaints mechanism), but complaints@pencom.gov.ng appears only in the source press release — entry stays unverified until a second PenCom publication carries it." },
  { id: "ndpc", name: "Nigeria Data Protection Commission (NDPC)", sector: "government", officialDomain: "ndpc.gov.ng",
    emails: [{ address: "info@ndpc.gov.ng", label: "General enquiries and complaints" }, { address: "dpo@ndpc.gov.ng", label: "Data Privacy Service Unit — data-privacy complaints" }],
    phones: ["+234 916 061 5551"], complaintPageUrl: "https://ndpc.gov.ng/our-data-privacy-policy/",
    sourcePageUrl: "https://ndpc.gov.ng/our-data-privacy-policy/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NDPC — About Us page, ndpc.gov.ng (info@ndpc.gov.ng in the site footer; dpo@ confirmed on NDPC's NADPA site privacy policy)", publisher: "Nigeria Data Protection Commission (NDPC)", url: "https://ndpc.gov.ng/about-us/" },
    matchNames: ["nigeria data protection commission (ndpc)", "ndpc"],
    notes: "The escalation for data misuse — e.g. a digital lender sharing your contacts or photos. Complain to the lender first, then the NDPC (and the FCCPC lender taskforce)." },

  { id: "nrs", name: "Nigeria Revenue Service (NRS)", formerlyCalled: "FIRS — Federal Inland Revenue Service", sector: "government", officialDomain: "nrs.gov.ng",
    emails: [{ address: "helpdesk@nrs.gov.ng", label: "Complaints — dispute resolution (per NRS's Guidelines for Lodging Complaint)" }, { address: "anti.corruption@nrs.gov.ng", label: "Anti-corruption complaints (ACTD)" }],
    phones: ["+234-0209 460 2700", "09071666666 (anti-corruption)"], complaintPageUrl: "https://www.nrs.gov.ng/dispute-resolution/guidelines-for-lodging-complaint",
    sourcePageUrl: "https://www.nrs.gov.ng/dispute-resolution/guidelines-for-lodging-complaint", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NRS — eService Helpdesk page, nrs.gov.ng (Email: helpdesk@nrs.gov.ng, Phone: 0209 460 2700)", publisher: "Nigeria Revenue Service (NRS)", url: "https://www.nrs.gov.ng/taxpayer-services/eService-helpdesk" },
    matchNames: ["nigeria revenue service (nrs)", "nigeria revenue service", "nrs", "firs", "federal inland revenue service"],
    notes: "Added 2026-12-03 (Sule pass). NRS is the current name — the agency formerly called FIRS. Caution: NRS's site footer currently shows a different pair (contactus@nrs.gov.ng / 09070328377) than its complaint pages (helpdesk@ / +234-0209 460 2700) — the complaint-page addresses are the ones listed and corroborated; a live-browser re-check of which is current is queued." },
  { id: "cac", name: "Corporate Affairs Commission (CAC)", sector: "government", officialDomain: "cac.gov.ng",
    emails: [{ address: "complaints@cac.gov.ng", label: "Complaints (per CAC's published procedures and complaint form)" }],
    phones: ["+234-708-062-9000"], complaintPageUrl: "https://www.cac.gov.ng/resources/faq",
    sourcePageUrl: "https://www.cac.gov.ng/documents/procedures.pdf", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "CAC — Complaint Form CF-007, news.cac.gov.ng (completed forms go to complaints@cac.gov.ng)", publisher: "Corporate Affairs Commission (CAC)", url: "https://news.cac.gov.ng/wp-content/uploads/2020/08/CAC-CF-007.pdf" },
    matchNames: ["corporate affairs commission (cac)", "corporate affairs commission", "cac"],
    notes: "Added 2026-12-03 (Sule pass). CAC's FAQ also lists general-enquiry mailboxes, but they are email-protected in the page text and could not be quoted exactly — only the complaint address, published in two CAC documents, is listed." },
  { id: "nis", name: "Nigeria Immigration Service (NIS)", sector: "government", officialDomain: "immigration.gov.ng",
    additionalEmailDomains: ["nigeriaimmigration.gov.ng"],
    emails: [{ address: "nis.servicom@nigeriaimmigration.gov.ng", label: "Complaints and enquiries (SERVICOM) — as published on NIS's contact pages" }],
    phones: ["+234-912-1477-092", "+234 912 190 0655", "+234 912 155 6359"], complaintPageUrl: "https://immigration.gov.ng/contact-us/",
    sourcePageUrl: "https://immigration.gov.ng/contact-us/", lastCheckedAt: CHECKED, verdict: "genuine_verified", corroboratingSource: { label: "NIS — Contact page, immigration.gov.ng (nis.servicom@nigeriaimmigration.gov.ng listed again with the same phone numbers)", publisher: "Nigeria Immigration Service (NIS)", url: "https://immigration.gov.ng/contact/" },
    matchNames: ["nigeria immigration service (nis)", "nigeria immigration service", "nis", "immigration"],
    notes: "Added 2026-12-03 (Sule pass). NIS publishes its SERVICOM mailbox on the nigeriaimmigration.gov.ng domain from its own immigration.gov.ng contact pages — recorded exactly as published. Passport-application support is separately published as support@immigration.gov.ng on NIS's own site." },
  { id: "nimc", name: "National Identity Management Commission (NIMC)", sector: "government", officialDomain: "nimc.gov.ng",
    emails: [{ address: "nimccustomercare@nimc.gov.ng", label: "Customer care — complaints and enquiries (per NIMC's Service Charter, Feb 2026)" }, { address: "nimcmodification@nimc.gov.ng", label: "NIN modification issues (per the Service Charter)" }],
    phones: ["0700-2255-6462 (0700 CALL NIMC)"], complaintPageUrl: "https://nimc.esupport.ng",
    sourcePageUrl: "https://nimc.gov.ng/pdfs/nimc-service-charter-february-2026.pdf", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["national identity management commission (nimc)", "national identity management commission", "nimc"],
    notes: "Added 2026-12-03 (Sule pass). Both mailboxes and the hotline are published in §5.0 of NIMC's own Service Charter (Feb 2026) on nimc.gov.ng, and the Charter names nimc.esupport.ng as the complaint portal. Stays unverified: no second NIMC publication carrying these addresses could be retrieved in this pass (press reports quoting NIMC statements do not count)." },

  // ─── NEWER CATEGORIES (2026-12-04) — education, schemes, civil service ──
  { id: "servicom", name: "SERVICOM Office (Service Compact with All Nigerians)", sector: "government", officialDomain: "servicom.gov.ng",
    emails: [{ address: "info@servicom.gov.ng", label: "Complaints about service failure in federal ministries, departments and agencies" }],
    phones: ["08106419581", "08153566084"], complaintPageUrl: "https://servicom.gov.ng/complaints-procedure/",
    address: "1st Floor, Phase 3, Federal Secretariat, Shehu Shagari Way, Abuja (P.M.B 622, Garki, Abuja)",
    sourcePageUrl: "https://servicom.gov.ng/complaints-procedure/", lastCheckedAt: "2026-12-04", verdict: "genuine_verified", corroboratingSource: { label: "SERVICOM — Contact page, servicom.gov.ng (same helpdesk numbers, email and head-office address)", publisher: "SERVICOM Office (Service Compact with All Nigerians)", url: "https://servicom.gov.ng/contact/" },
    matchNames: ["servicom office (service compact with all nigerians)", "servicom office", "servicom", "service compact with all nigerians"],
    notes: "Added 2026-12-04 (newer-categories round): SERVICOM's own complaints-procedure page directs complaints about service failure in federal MDAs to info@servicom.gov.ng, and its contact page repeats the mailbox, both helpdesk lines and the Federal Secretariat address. SERVICOM is the escalation destination for federal agencies — not for state agencies or private companies." },
  { id: "nelfund", name: "Nigerian Education Loan Fund (NELFUND)", sector: "government", officialDomain: "nelf.gov.ng",
    emails: [{ address: "info@nelf.gov.ng", label: "Enquiries and reports of suspicious messages (per NELFUND's official statements)" }],
    phones: [], complaintPageUrl: null,
    address: "House 12, Plot 103/104, Monrovia Street, Wuse 2, Abuja",
    sourcePageUrl: "https://www.nuc.edu.ng/nelfund-clarifies-on-loan-disbursement-guidelines-amid-public-concerns/", lastCheckedAt: "2026-12-04", verdict: U, corroboratingSource: null,
    matchNames: ["nigerian education loan fund (nelfund)", "nigerian education loan fund", "nelfund"],
    notes: "Added 2026-12-04 (newer-categories round), Meristem pattern: NELFUND's own website is a script-driven app whose pages do not expose the mailbox to reading tools, so the address is listed from NELFUND's own official statement published by the National Universities Commission (nuc.edu.ng), which directs enquiries to info@nelf.gov.ng; the same mailbox appears in NELFUND statements carried by the Voice of Nigeria. Stays unverified until the address can be read on nelf.gov.ng itself. support@nelf.gov.ng and data@nelf.gov.ng appear in some reproduced announcements for institution-side technical support — not listed for student letters." },
  { id: "fsb", name: "Department of Scholarship Awards, Federal Ministry of Education", formerlyCalled: "Federal Scholarship Board", sector: "government", officialDomain: "education.gov.ng",
    emails: [{ address: "fsb@education.gov.ng", label: "Scholarship award enquiries (per the Ministry's scholarship department page)" }],
    phones: ["+234 816 3653 484"], complaintPageUrl: null,
    address: "Federal Ministry of Education, Federal Secretariat, Shehu Shagari Way, Abuja (P.M.B 146, Garki)",
    departments: ["Department of Scholarship Awards"],
    sourcePageUrl: "https://education.gov.ng/scholarship-award-department/", lastCheckedAt: "2026-12-04", verdict: U, corroboratingSource: null,
    matchNames: ["department of scholarship awards, federal ministry of education", "department of scholarship awards", "federal scholarship board", "federal ministry of education", "fsb"],
    notes: "Added 2026-12-04 (newer-categories round): the Ministry of Education's own scholarship page publishes fsb@education.gov.ng, the phone above and the Federal Secretariat address, under the department's current name — Department of Scholarship Awards (the office long known as the Federal Scholarship Board). Single official page retrieved, so the entry stays unverified." },
  { id: "itf", name: "Industrial Training Fund (ITF)", sector: "government", officialDomain: "itf.gov.ng",
    emails: [{ address: "servicom@itf.gov.ng", label: "SERVICOM — service complaints and enquiries (per ITF's Service Charter)" }],
    phones: ["08037014684"], complaintPageUrl: null,
    address: "P.M.B. 2199, Miango Road, Jos, Plateau State",
    departments: ["SERVICOM Unit"],
    sourcePageUrl: "https://www.itf.gov.ng/ftp/ITF_Charter.pdf", lastCheckedAt: "2026-12-04", verdict: U, corroboratingSource: null,
    matchNames: ["industrial training fund (itf)", "industrial training fund", "itf", "siwes"],
    notes: "Added 2026-12-04 (newer-categories round): ITF's own Service Charter names its SERVICOM nodal officer with servicom@itf.gov.ng and the phone above, and gives the Jos head-office address. ITF runs SIWES; the SIWES portal publishes area-office mailboxes, but no second ITF publication carrying the SERVICOM mailbox was retrieved, so the entry stays unverified. SIWES placement application letters are normally addressed to the employer, not to ITF." },
  { id: "ohcsf", name: "Office of the Head of the Civil Service of the Federation (OHCSF)", sector: "government", officialDomain: "ohcsf.gov.ng",
    emails: [{ address: "info@ohcsf.gov.ng", label: "General enquiries" }],
    phones: [], complaintPageUrl: null,
    address: "Block A, Federal Secretariat Complex, Phase II, Shehu Shagari Way, Three Arms Zone, Abuja",
    departments: ["Service Delivery Department"],
    sourcePageUrl: "https://ohcsf.gov.ng/contact/", lastCheckedAt: "2026-12-04", verdict: U, corroboratingSource: null,
    matchNames: ["office of the head of the civil service of the federation (ohcsf)", "office of the head of the civil service of the federation", "ohcsf", "head of the civil service"],
    notes: "Added 2026-12-04 (newer-categories round): OHCSF's own contact page publishes info@ohcsf.gov.ng, its registry mailboxes and the Federal Secretariat address; its departments pages describe a Service Delivery Department with a SERVICOM Unit but publish no SERVICOM mailbox, so only the general mailbox is listed. Single official page retrieved, so the entry stays unverified." },
  { id: "oagf", name: "Office of the Accountant-General of the Federation (OAGF)", sector: "government", officialDomain: "oagf.gov.ng",
    additionalEmailDomains: ["oagf.ng"],
    emails: [{ address: "info@oagf.ng", label: "General enquiries (per OAGF's published circulars)" }],
    phones: [], complaintPageUrl: null,
    address: "Treasury House, Samuel Ladoke Akintola Boulevard, Garki, Abuja (P.M.B. 7015)",
    departments: ["Integrated Personnel and Payroll Information System (IPPIS) Department"],
    sourcePageUrl: "https://oagf.gov.ng/wp-content/uploads/2026/10/COMMENCEMENT-OF-THE-YEAR-2026-PROMOTION-EXERCISE-FOR-OFFICERS-ON-SALARY-GRADE-LEVELS-06-13-UNDER-THE-COMMON-POOL-OF-THE-OFFICE-OF-THE-ACCOUNTANT-GENERAL-OF-THE-FEDERATION.pdf", lastCheckedAt: "2026-12-04", verdict: U, corroboratingSource: null,
    matchNames: ["office of the accountant-general of the federation (oagf)", "office of the accountant-general of the federation", "oagf", "ippis"],
    notes: "Added 2026-12-04 (newer-categories round): OAGF runs the IPPIS payroll; its own published circulars print 'Email: info@oagf.ng' with the Treasury House address — the mailbox sits on the oagf.ng domain the office itself prints, recorded exactly as published. No IPPIS-specific public mailbox was found on ippis.gov.ng or oagf.gov.ng (the IPPIS registration portal tells staff to contact their MDA's HR), so payroll letters route here or to the officer's own MDA. Single official publication retrieved, so the entry stays unverified." },
  { id: "nde", name: "National Directorate of Employment (NDE)", sector: "government", officialDomain: "nde.gov.ng",
    emails: [{ address: "info@nde.gov.ng", label: "Enquiries (published site-wide by NDE)" }],
    phones: ["+2349086672349"], complaintPageUrl: null,
    address: "Plot 1076, Cadastral Zone, Sector B18, Gudu District, Abuja (P.M.B 104)",
    sourcePageUrl: "https://nde.gov.ng/emqa-ask-question/", lastCheckedAt: "2026-12-04", verdict: "genuine_verified", corroboratingSource: { label: "NDE — Certificate Verification page, nde.gov.ng (same site-wide header: info@nde.gov.ng, +2349086672349)", publisher: "National Directorate of Employment (NDE)", url: "https://nde.gov.ng/certificate-verification/" },
    matchNames: ["national directorate of employment (nde)", "national directorate of employment", "nde"],
    notes: "Added 2026-12-04 (newer-categories round): NDE publishes info@nde.gov.ng and +2349086672349 in the header of its own site, and its tender notices give the Gudu District head-office address. NDE's contact page also carries a state-coordinator block filled with placeholder values (info@example.com, +234xxxxxxxxxx) — those placeholders are not contacts and are not listed." },
  { id: "nepc", name: "Nigerian Export Promotion Council (NEPC)", sector: "government", officialDomain: "nepc.gov.ng",
    emails: [{ address: "enquiry@nepc.gov.ng", label: "Enquiries" }, { address: "info@nepc.gov.ng", label: "General enquiries" }],
    phones: ["+2347019460996", "+2347051621328"], complaintPageUrl: null,
    address: "Plot 424, Aguiyi Ironsi Street, Maitama, Abuja (P.M.B. 133, Garki, Abuja)",
    sourcePageUrl: "https://nepc.gov.ng/blog/strategic-partner/", lastCheckedAt: "2026-12-04", verdict: "genuine_verified", corroboratingSource: { label: "NEPC — IATF 2018 event page, nepc.gov.ng (same footer: enquiry@nepc.gov.ng, info@nepc.gov.ng, both phone lines, Maitama address)", publisher: "Nigerian Export Promotion Council (NEPC)", url: "https://nepc.gov.ng/blog/event/iatf-intra-african-trade-fair-2018/" },
    matchNames: ["nigerian export promotion council (nepc)", "nigerian export promotion council", "nepc"],
    notes: "Added 2026-12-04 (newer-categories round): NEPC's site footer publishes enquiry@nepc.gov.ng and info@nepc.gov.ng with both phone lines (Monday–Friday, 8am–4pm) and the Maitama address. NEPC's importer FAQ instead gives enquiries@nepc.gov.ng (with an 's') for manual exporter verification — the two spellings both appear on NEPC's own pages; the footer spelling is the one listed here." },
  { id: "mfa", name: "Ministry of Foreign Affairs (MFA)", sector: "government", officialDomain: "foreignaffairs.gov.ng",
    emails: [{ address: "info@foreignaffairs.gov.ng", label: "General enquiries" }],
    phones: ["+234952365223"], complaintPageUrl: null,
    address: "Tafawa Balewa House, Central Business District, Abuja",
    departments: ["Consular and Legal Department"],
    sourcePageUrl: "http://rabat.foreignaffairs.gov.ng/nigeria/investment/", lastCheckedAt: "2026-12-04", verdict: "genuine_verified", corroboratingSource: { label: "Nigerian Embassy, Beirut — Contact page, beirut.foreignaffairs.gov.ng (same headquarters block: Tafawa Balewa House, Abuja, +234 952365223, info@foreignaffairs.gov.ng)", publisher: "Ministry of Foreign Affairs (MFA)", url: "http://beirut.foreignaffairs.gov.ng/nigeria/natural-resources/" },
    matchNames: ["ministry of foreign affairs (mfa)", "ministry of foreign affairs", "mfa", "foreign affairs"],
    notes: "Added 2026-12-04 (newer-categories round): the Ministry's mission websites publish the headquarters contact block (Tafawa Balewa House, the phone above, info@foreignaffairs.gov.ng). Document authentication and legalisation sit with the Ministry's Consular and Legal Department, per its own departments page. No authentication-specific mailbox is published — letters go to the general mailbox, addressed to that department." },
  { id: "lagos-judiciary", name: "Lagos State Judiciary (High Court of Lagos State)", sector: "government", officialDomain: "lagosjudiciary.gov.ng",
    emails: [{ address: "support@lagosjudiciary.gov.ng", label: "Support — enquiries (published site-wide by the Lagos State Judiciary)" }],
    phones: ["+2348164633298"], complaintPageUrl: null,
    address: "Oba Akinjobi Way, Ikeja, Lagos",
    departments: ["Probate Registry"],
    sourcePageUrl: "https://www.lagosjudiciary.gov.ng/ProbatePub", lastCheckedAt: "2026-12-04", verdict: "genuine_verified", corroboratingSource: { label: "Lagos State Judiciary — Frequently Asked Questions page, lagosjudiciary.gov.ng (same phone, email and Ikeja address)", publisher: "Lagos State Judiciary (High Court of Lagos State)", url: "https://lagosjudiciary.gov.ng/frequently-asked-questions.html" },
    matchNames: ["lagos state judiciary (high court of lagos state)", "lagos state judiciary", "lagos judiciary", "high court of lagos state", "lagos probate registry", "probate registry, lagos"],
    notes: "Added 2026-12-04 (newer-categories round): the Judiciary's own pages publish the phone, support mailbox (printed 'Support@lagosjudiciary.gov.ng'; recorded lower-case) and the Ikeja address site-wide. Probate matters — letters of administration and grants of probate for people who lived in Lagos — sit with the Probate Registry, which runs the LAPRS portal at probate.lagosjudiciary.gov.ng for the Ikeja and Lagos divisions. Lagos State only." },
  { id: "lsetf", name: "Lagos State Employment Trust Fund (LSETF)", sector: "government", officialDomain: "lsetf.ng",
    emails: [{ address: "info@lsetf.ng", label: "Enquiries and complaints" }],
    phones: ["02017000945"], complaintPageUrl: null,
    address: "16 Billings Way, Oregun, Ikeja, Lagos",
    sourcePageUrl: "https://www.lsetf.ng/content/lsetf-trains-over-1300-beneficiaries", lastCheckedAt: "2026-12-04", verdict: "genuine_verified", corroboratingSource: { label: "LSETF — Eko Hub Model page, lsetf.ng (sponsorship and partnership contact: info@lsetf.ng)", publisher: "Lagos State Employment Trust Fund (LSETF)", url: "https://lsetf.ng/content/eko-hub-model" },
    matchNames: ["lagos state employment trust fund (lsetf)", "lagos state employment trust fund", "lsetf"],
    notes: "Added 2026-12-04 (newer-categories round): two pages on lsetf.ng publish info@lsetf.ng with the Billings Way head office, and LSETF pages carry 02017000945 as the call line. LSETF's own newsletters name the same mailbox and address as its official channels and warn that applications are free — anyone demanding a fast-tracking payment is an impersonator. Lagos State only." },
  { id: "neco", name: "National Examinations Council (NECO)", sector: "government", officialDomain: "neco.gov.ng",
    emails: [{ address: "info@neco.gov.ng", label: "General enquiries (per NECO's FAQ)" }, { address: "support@neco.gov.ng", label: "Support — registration and results issues (per NECO's FAQ)" }],
    phones: [], complaintPageUrl: null,
    address: "Km 8, Bida Road, P.M.B 159, Minna, Niger State",
    sourcePageUrl: "https://neco.gov.ng/faq", lastCheckedAt: "2026-12-04", verdict: U, corroboratingSource: null,
    matchNames: ["national examinations council (neco)", "national examinations council", "neco"],
    notes: "Added 2026-12-04 (newer-categories round): NECO's own FAQ publishes both mailboxes, and NECO's registration-guideline letterheads carry the Minna head-office address. No phone number is listed — the helplines quoted in secondary write-ups could not be read on neco.gov.ng itself. Single official page retrieved for the mailboxes, so the entry stays unverified." },
  { id: "jamb", name: "Joint Admissions and Matriculation Board (JAMB)", sector: "government", officialDomain: "jamb.gov.ng",
    emails: [{ address: "fct@jamb.gov.ng", label: "FCT Zonal Office (per JAMB's offices page)" }],
    phones: ["0700-5262-922 (0700-JAMB-ZAB)"], complaintPageUrl: "https://support.jamb.gov.ng",
    address: "National Headquarters, Bwari, Abuja",
    sourcePageUrl: "https://www.jamb.gov.ng/Office", lastCheckedAt: "2026-12-04", verdict: U, corroboratingSource: null,
    matchNames: ["joint admissions and matriculation board (jamb)", "joint admissions and matriculation board", "jamb"],
    notes: "Added 2026-12-04 (newer-categories round): JAMB's published support route is its ticketing portal (support.jamb.gov.ng) — JAMB publishes no general headquarters mailbox. Its offices page lists zonal and state office mailboxes on jamb.gov.ng (the FCT office mailbox and line are listed here as the Abuja contact) and the Bwari headquarters address appears in JAMB's own tender notices. Stays unverified: the listed mailbox is a zonal office's, not a headquarters complaints desk." },
];

/**
 * Company → registrar mappings. ONLY mappings an official source publishes
 * (SEC Nigeria or the listed company's own NGX filing) are recorded here.
 * SEC does NOT publish a complete company→registrar table, so coverage is
 * honestly partial: for any other company, the reliable route is the
 * company's own annual report / NGX filing, or SEC's operator search.
 */
export interface RegistrarMapping {
  company: string;
  registrarName: string;
  /** Registry id of the registrar, where the registrar has its own entry. */
  registrarContactId: string | null;
  sourceUrl: string;
  sourceLabel: string;
}

export const REGISTRAR_MAPPINGS: RegistrarMapping[] = [
  { company: "Nigerian Exchange Group Plc (NGX Group)", registrarName: "DataMax Registrars", registrarContactId: "datamax-registrars",
    sourceUrl: "https://ngxgroup.com/ngx-download/notice-of-63rd-agm/?ind=1713545546754&filename=Notice-63.pdf&wpdmdl=37987&refresh=6999000a1f89d1771634698",
    sourceLabel: "NGX Group's own AGM notice on ngxgroup.com names DataMax as its registrar" },
  { company: "Skye Bank Plc (defunct — now Polaris Bank)", registrarName: "CardinalStone Registrars", registrarContactId: "cardinalstone-registrars",
    sourceUrl: "https://home.sec.gov.ng/for-investors/keep-track-of-circulars/circular-on-unclaimed-dividends-of-defunct-skye-bank-plc/",
    sourceLabel: "SEC Nigeria circular on unclaimed Skye Bank dividends directs shareholders to CardinalStone Registrars" },
  { company: "Afribank Plc (defunct)", registrarName: "Carnation Registrars", registrarContactId: null,
    sourceUrl: "https://home.sec.gov.ng/for-investors/keep-track-of-circulars/unclaimed-dividends-of-defunct-afribank-plc/",
    sourceLabel: "SEC Nigeria circular on unclaimed Afribank dividends directs shareholders to Carnation Registrars" },
];

export const contactById = (id: string): ComplaintContact | undefined =>
  COMPLAINT_CONTACTS.find((c) => c.id === id);

export const contactsBySector = (sector: ContactSector): ComplaintContact[] =>
  COMPLAINT_CONTACTS.filter((c) => c.sector === sector);

const FREE_MAIL_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "hotmail.com",
  "outlook.com", "live.com", "aol.com", "protonmail.com", "icloud.com",
]);

export const emailDomain = (address: string): string =>
  address.split("@")[1]?.toLowerCase() ?? "";

export const isFreeMailDomain = (domain: string): boolean =>
  FREE_MAIL_DOMAINS.has(domain.toLowerCase());

/** Domains on which this institution's mailboxes may legitimately sit. */
export const allowedEmailDomains = (c: ComplaintContact): string[] =>
  [c.officialDomain, ...(c.additionalEmailDomains ?? [])].map((d) => d.toLowerCase());

export interface ContactVerification {
  verdict: LinkVerdict;
  lastChecked: string | null;
  corroboratingSource: CorroboratingSource | null;
  /** True when any listed email sits outside the allowed domains. */
  domainMismatch: boolean;
}

/**
 * Visitor-facing genuineness for a contact entry — same honesty rules as
 * link verification: `genuine_verified` without a corroborating official
 * source is downgraded to `unverified`, and any email whose domain does
 * not match the institution's official domain(s) also forces a downgrade.
 */
export function getContactVerification(c: ComplaintContact): ContactVerification {
  const allowed = allowedEmailDomains(c);
  const domainMismatch = c.emails.some((e) => !allowed.includes(emailDomain(e.address)));
  let verdict: LinkVerdict = c.verdict;
  if (verdict === "genuine_verified" && (!c.corroboratingSource || domainMismatch)) {
    verdict = "unverified";
  }
  return { verdict, lastChecked: c.lastCheckedAt, corroboratingSource: c.corroboratingSource, domainMismatch };
}

const normaliseName = (s: string): string =>
  s.toLowerCase().replace(/\(.*?\)/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

/**
 * Find the registry entry for an institution name as typed/picked in the
 * letter tools (INSTITUTION_GROUPS names) or by a visitor. Returns null
 * when there is no match — callers must never guess a recipient.
 */
export function contactByInstitutionName(name: string): ComplaintContact | null {
  const target = normaliseName(name);
  if (!target) return null;
  for (const c of COMPLAINT_CONTACTS) {
    const candidates = [c.name, ...(c.formerlyCalled ? [c.formerlyCalled] : []), ...c.matchNames];
    if (candidates.some((cand) => normaliseName(cand) === target)) return c;
  }
  // Fall back to the parenthetical/short forms inside pick-list names,
  // e.g. "First City Monument Bank (FCMB)" -> "fcmb".
  const paren = name.match(/\(([^)]+)\)/)?.[1];
  if (paren) {
    const p = normaliseName(paren);
    for (const c of COMPLAINT_CONTACTS) {
      if (c.matchNames.some((m) => normaliseName(m) === p)) return c;
    }
  }
  return null;
}

/** The first listed complaint email for a registry entry, or null. */
export const primaryEmail = (c: ComplaintContact): string | null =>
  c.emails[0]?.address ?? null;
