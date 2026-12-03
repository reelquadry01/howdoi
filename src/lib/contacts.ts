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
    sourcePageUrl: "https://www.accessbankplc.com/help/complaint-channels", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["access bank", "access"], notes: "complaintunit@accessbankplc.com appears only in third-party articles, not on Access Bank's own site — not listed." },
  { id: "gtbank", name: "Guaranty Trust Bank (GTBank)", sector: "banks", officialDomain: "gtbank.com",
    emails: [{ address: "gtbankmailsupport@gtbank.com", label: "Complaints and enquiries" }, { address: "complaints@gtbank.com", label: "Forward suspicious / phishing emails only (per GTBank's security centre)" }],
    phones: ["0700 4826 66328", "0201 908 0000", "0802 900 2900"], complaintPageUrl: "https://www.gtbank.com/help-centre/complaints-enquiries",
    sourcePageUrl: "https://www.gtbank.com/help-centre/complaints-enquiries", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["guaranty trust bank (gtbank)", "guaranty trust bank", "gtbank", "gt bank"] },
  { id: "zenith-bank", name: "Zenith Bank", sector: "banks", officialDomain: "zenithbank.com",
    emails: [{ address: "zenithdirect@zenithbank.com", label: "ZenithDirect — customer service and complaints" }],
    phones: ["+2342012787000", "09119877000", "0700ZENITHBANK"], complaintPageUrl: "https://smearena.zenithbank.com/contact",
    sourcePageUrl: "https://smearena.zenithbank.com/contact", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["zenith bank", "zenith"], notes: "customerservice@zenithbank.com and customercare@zenithbank.com appear only in third-party articles — not confirmed on zenithbank.com, not listed." },
  { id: "first-bank", name: "First Bank of Nigeria", sector: "banks", officialDomain: "firstbanknigeria.com",
    emails: [{ address: "firstcontactcomplaints@firstbanknigeria.com", label: "FirstContact complaints" }, { address: "complaints@firstbanknigeria.com", label: "Complaints (per the bank's complaint policy)" }],
    phones: ["0700-FIRSTCONTACT", "02014485500", "+234 807 019 4190"], complaintPageUrl: "https://complaints.firstbanknigeria.com/policy",
    sourcePageUrl: "https://complaints.firstbanknigeria.com/policy", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["first bank of nigeria", "first bank", "firstbank"],
    notes: "Domain drift: FirstBank Group's current contact page uses @firstbankgroup.com variants of these mailboxes. The @firstbanknigeria.com addresses above are the ones in the bank's own published complaint policy." },
  { id: "uba", name: "United Bank for Africa (UBA)", sector: "banks", officialDomain: "ubagroup.com",
    emails: [{ address: "cfc@ubagroup.com", label: "Customer Fulfilment Centre — complaints and enquiries" }],
    phones: ["07002255822", "02-012808822"], complaintPageUrl: "https://www.ubagroup.com/nigeria/help/contact-us/",
    sourcePageUrl: "https://www.ubagroup.com/nigeria/help/contact-us/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["united bank for africa (uba)", "united bank for africa", "uba"] },
  { id: "fcmb", name: "First City Monument Bank (FCMB)", sector: "banks", officialDomain: "fcmb.com",
    emails: [{ address: "customerservice@fcmb.com", label: "Customer service and complaints" }],
    phones: ["07003290000", "02012272800", "02012798800"], complaintPageUrl: "https://www.fcmb.com/customer-service.php",
    sourcePageUrl: "https://www.fcmb.com/customer-service.php", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["first city monument bank (fcmb)", "first city monument bank", "fcmb"] },
  { id: "fidelity-bank", name: "Fidelity Bank", sector: "banks", officialDomain: "fidelitybank.ng",
    emails: [{ address: "true.serve@fidelitybank.ng", label: "TrueServe — customer service and complaints" }],
    phones: ["0700 343 35489", "0903 000 5252 (WhatsApp)"], complaintPageUrl: "https://www.fidelitybank.ng/contact-us/",
    sourcePageUrl: "https://www.fidelitybank.ng/contact-us/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["fidelity bank", "fidelity"] },
  { id: "stanbic-ibtc-bank", name: "Stanbic IBTC Bank", sector: "banks", officialDomain: "stanbicibtc.com",
    emails: [{ address: "customercarenigeria@stanbicibtc.com", label: "Customer care — complaints and enquiries" }],
    phones: ["0700 909 9099", "0201 422 2222"], complaintPageUrl: "https://www.stanbicibtcbank.com/nigeriabank/personal/contact-us/contact-us-details",
    sourcePageUrl: "https://www.stanbicibtcbank.com/nigeriabank/personal/contact-us/contact-us-details", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["stanbic ibtc bank", "stanbic ibtc", "stanbic"] },
  { id: "sterling-bank", name: "Sterling Bank", sector: "banks", officialDomain: "sterling.ng",
    emails: [{ address: "customercare@sterling.ng", label: "Customer care and complaints" }],
    phones: ["07008220000", "02018888822"], complaintPageUrl: "https://sterling.ng/complaint/",
    sourcePageUrl: "https://sterling.ng/complaint/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["sterling bank", "sterling"] },
  { id: "wema-bank", name: "Wema Bank", sector: "banks", officialDomain: "wemabank.com",
    emails: [{ address: "purpleconnect@wemabank.com", label: "PurpleConnect — customer care and complaints" }],
    phones: ["+234-803-900-3700", "+234-01-277-7700-9"], complaintPageUrl: "https://purpleconnect.wemabank.com/support/tickets/new",
    sourcePageUrl: "https://wemabank.com/personal/cards/credit-cards", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["wema bank", "wema", "alat"] },
  { id: "ecobank-nigeria", name: "Ecobank Nigeria", sector: "banks", officialDomain: "ecobank.com",
    emails: [{ address: "engcontactcentre@ecobank.com", label: "Contact Centre — complaints and enquiries" }],
    phones: ["0700 500 0000"], complaintPageUrl: null,
    sourcePageUrl: "https://www.ecobank.com/group/news-and-media/blog?news=2020072706484104294qf3s9p00", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["ecobank nigeria", "ecobank"] },
  { id: "union-bank", name: "Union Bank of Nigeria", sector: "banks", officialDomain: "unionbankng.com",
    emails: [{ address: "customerservice@unionbankng.com", label: "Customer service and complaints" }],
    phones: ["07007007000", "01 2716816"], complaintPageUrl: "https://www.unionbankng.com/support/faq/",
    sourcePageUrl: "https://www.unionbankng.com/support/faq/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["union bank of nigeria", "union bank", "titan trust bank", "titan trust"],
    notes: "Titan Trust Bank merged into Union Bank — Titan Trust customers now use Union Bank's channels." },
  { id: "polaris-bank", name: "Polaris Bank", sector: "banks", officialDomain: "polarisbanklimited.com",
    emails: [{ address: "yescenter@polarisbanklimited.com", label: "Yes Center — complaints and enquiries" }, { address: "consumerprotection@polarisbanklimited.com", label: "Consumer protection — internal escalation (per the bank's Complaint Management Policy)" }],
    phones: ["0700 765 2747", "0806 988 0000", "01 4482100"], complaintPageUrl: "https://www.polarisbanklimited.com/contact-us/",
    sourcePageUrl: "https://www.polarisbanklimited.com/contact-us/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["polaris bank", "polaris"] },
  { id: "keystone-bank", name: "Keystone Bank", sector: "banks", officialDomain: "keystonebankng.com",
    emails: [{ address: "contactcentre@keystonebankng.com", label: "Contact Centre — complaints and enquiries" }],
    phones: ["+234 700 2000 3000"], complaintPageUrl: "https://www.keystonebankng.com/help-desk/complaints-channel/",
    sourcePageUrl: "https://www.keystonebankng.com/help-desk/customer-protection-information/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["keystone bank", "keystone"] },
  { id: "standard-chartered-ng", name: "Standard Chartered Bank Nigeria", sector: "banks", officialDomain: "sc.com",
    emails: [{ address: "clientcare.ng@sc.com", label: "Client Care — complaints and feedback" }],
    phones: ["+234 800 123 5000 (toll free)", "+234 201 270 4611-4"], complaintPageUrl: "https://www.sc.com/ng/contact-us/",
    sourcePageUrl: "https://www.sc.com/ng/contact-us/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["standard chartered bank nigeria", "standard chartered bank", "standard chartered"] },
  { id: "providusunity-bank", name: "ProvidusUnity Bank", formerlyCalled: "Providus Bank and Unity Bank (merged)", sector: "banks", officialDomain: "providusbank.com",
    additionalEmailDomains: ["providusunitybank.com"],
    emails: [{ address: "businessconcierge@providusunitybank.com", label: "Complaints and feedback (per the bank's complaints page)" }, { address: "frauddesk@providusunitybank.com", label: "Fraud desk — suspicious transactions, lost cards" }],
    phones: ["070077684387"], complaintPageUrl: "https://www.providusbank.com/complaints",
    sourcePageUrl: "https://www.providusbank.com/complaints", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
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
    sourcePageUrl: "https://www.kuda.com/legal/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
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

  // ─── TELCOS (per network, each from that network's own site) ─────────
  { id: "mtn-nigeria", name: "MTN Nigeria", sector: "telcos", officialDomain: "mtn.ng",
    additionalEmailDomains: ["mtn.com"],
    emails: [{ address: "customercareng@mtn.com", label: "Customer care and complaints" }, { address: "customercare.ng@mtn.com", label: "Customer care (also published on MTN policy pages)" }],
    phones: ["300 (from an MTN line)", "0803 1000 300 (from other networks)"], complaintPageUrl: "https://shop.mtn.ng/help-center/19",
    sourcePageUrl: "https://shop.mtn.ng/help-center/19", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["mtn nigeria", "mtn"],
    notes: "MTN Nigeria's own site (mtn.ng) publishes its customer-care mailboxes on the group domain @mtn.com — recorded exactly as published." },
  { id: "airtel-nigeria", name: "Airtel Nigeria", sector: "telcos", officialDomain: "airtel.com.ng",
    additionalEmailDomains: ["ng.airtel.com"],
    emails: [{ address: "customercare@ng.airtel.com", label: "Customer care and complaints" }],
    phones: ["300 / 800 (from an Airtel line)", "+234 8021500300", "+234 8021520800"], complaintPageUrl: "https://www.airtel.com.ng/contact_us",
    sourcePageUrl: "https://www.airtel.com.ng/contact_us", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["airtel nigeria", "airtel"],
    notes: "Airtel publishes this mailbox on the ng.airtel.com domain from its official airtel.com.ng contact page — recorded exactly as published." },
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
    sourcePageUrl: "https://www.abujaelectricity.com/contact-us/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["abuja electricity distribution company (aedc)", "aedc", "abuja electric"] },
  { id: "bedc", name: "Benin Electricity Distribution Company (BEDC)", sector: "discos", officialDomain: "beninelectric.com",
    emails: [{ address: "customercomplaints@beninelectric.com", label: "Customer complaints (per BEDC's 2024 Customer Complaints Management Policy)" }],
    phones: ["0700 000 2332"], complaintPageUrl: "https://policies.beninelectric.com/BEDCPolicyCCU001-2024_POLICY%20ON%20CUSTOMER%20COMPLAINTS%20MANAGEMENT.pdf",
    sourcePageUrl: "https://policies.beninelectric.com/BEDCPolicyCCU001-2024_POLICY%20ON%20CUSTOMER%20COMPLAINTS%20MANAGEMENT.pdf", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["benin electricity distribution company (bedc)", "bedc", "benin electric"],
    notes: "BEDC's older (2022) policy listed customercare@beninelectric.com — superseded by the 2024 policy's customercomplaints@ address." },
  { id: "ekedp", name: "Eko Electricity Distribution Company (EKEDP)", sector: "discos", officialDomain: "ekedp.com",
    emails: [{ address: "customercare@ekedp.com", label: "Customer care and complaints" }],
    phones: ["0708 067 1170", "0700 123 5666"], complaintPageUrl: "https://ekedp.com/help-center",
    sourcePageUrl: "https://ekedp.com/help-center", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["eko electricity distribution company (ekedp)", "ekedp", "eko electric", "eko disco"] },
  { id: "eedc", name: "Enugu Electricity Distribution Company (EEDC)", sector: "discos", officialDomain: "enugudisco.com",
    emails: [{ address: "customerservice@enugudisco.com", label: "Customer service (per EEDC's own CESA terms)" }],
    phones: ["084 700 100"], complaintPageUrl: "https://www.enugudisco.com/images/phocadownload/CESA%20Terms%20and%20Conditions.pdf",
    sourcePageUrl: "https://www.enugudisco.com/images/phocadownload/CESA%20Terms%20and%20Conditions.pdf", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["enugu electricity distribution company (eedc)", "eedc", "enugu disco"] },
  { id: "ibedc", name: "Ibadan Electricity Distribution Company (IBEDC)", sector: "discos", officialDomain: "ibedc.com",
    emails: [{ address: "customercare@ibedc.com", label: "Customer care and complaints" }],
    phones: ["07001239999"], complaintPageUrl: "https://ibedc.com/customer-service",
    sourcePageUrl: "https://ibedc.com/customer-service", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["ibadan electricity distribution company (ibedc)", "ibedc", "ibadan electric"] },
  { id: "ikeja-electric", name: "Ikeja Electric (IE)", sector: "discos", officialDomain: "ikejaelectric.com",
    emails: [{ address: "customercare@ikejaelectric.com", label: "Customer care and complaints" }],
    phones: ["0201-7000-250", "0201-227-2940"], complaintPageUrl: "https://www.ikejaelectric.com/",
    sourcePageUrl: "https://www.ikejaelectric.com/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["ikeja electric (ie)", "ikeja electric", "ikeja disco"],
    notes: "A third-party guide cites customerservice@ikejaelectric.com — that is not what Ikeja Electric's own site publishes, so it is not listed." },
  { id: "jedc", name: "Jos Electricity Distribution Company (JEDC)", sector: "discos", officialDomain: "jedplc.com",
    emails: [{ address: "customercare@jedplc.com", label: "Customer care and complaints" }],
    phones: ["07069403531", "08111793291"], complaintPageUrl: "https://jedplc.com/contact-us.php",
    sourcePageUrl: "https://jedplc.com/contact-us.php", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["jos electricity distribution company (jedc)", "jedc", "jed", "jos disco", "jos electric"] },
  { id: "kaduna-electric", name: "Kaduna Electric", sector: "discos", officialDomain: "kadunaelectric.com",
    emails: [{ address: "info@kadunaelectric.com", label: "General contact (no dedicated complaint mailbox published)" }],
    phones: ["0700-2255-533", "0905-554-0389"], complaintPageUrl: "https://kadunaelectric.com/",
    sourcePageUrl: "https://kadunaelectric.com/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["kaduna electric", "kaduna disco"],
    notes: "Excluded: info@kadelectric.ng / support@kadelectric.ng appear on a Kaduna Electric page but on a DIFFERENT domain (kadelectric.ng) from the company's own kadunaelectric.com — domain mismatch, treated as unverified and not listed as complaint contacts." },
  { id: "kedco", name: "Kano Electricity Distribution Company (KEDCO)", sector: "discos", officialDomain: "kedco.ng",
    emails: [{ address: "customercare@kedco.ng", label: "Customer care and complaints" }],
    phones: ["+234 700 5555 1111"], complaintPageUrl: "https://kedco.ng/",
    sourcePageUrl: "https://kedco.ng/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["kano electricity distribution company (kedco)", "kedco", "kano disco"] },
  { id: "phed", name: "Port Harcourt Electricity Distribution Company (PHED)", sector: "discos", officialDomain: "phed.com.ng",
    emails: [{ address: "info@phed.com.ng", label: "General contact (no dedicated complaint mailbox published)" }],
    phones: ["0700 2255 7433"], complaintPageUrl: "https://phed.com.ng/customer-forms",
    sourcePageUrl: "https://phed.com.ng/customer-forms", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["port harcourt electricity distribution company (phed)", "phed", "port harcourt disco"] },
  { id: "yedc", name: "Yola Electricity Distribution Company (YEDC)", sector: "discos", officialDomain: "yedc.com.ng",
    emails: [{ address: "info@yedc.com.ng", label: "Customer service (published site-wide by YEDC)" }],
    phones: ["07000422559", "+2349038853342"], complaintPageUrl: "https://yedc.com.ng/pages/complaint",
    sourcePageUrl: "https://yedc.com.ng/pages/complaint", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["yola electricity distribution company (yedc)", "yedc", "yola disco"] },

  // ─── INSURANCE ────────────────────────────────────────────────────────
  { id: "aiico", name: "AIICO Insurance", sector: "insurance", officialDomain: "aiicoplc.com",
    emails: [{ address: "aiicontact@aiicoplc.com", label: "Service & Efficiency Unit — service complaints and conduct reports" }],
    phones: ["0700 2442 6682 28 (0700AIICONTACT)"], complaintPageUrl: "https://www.aiicoplc.com/business/service-efficiency-unit",
    sourcePageUrl: "https://www.aiicoplc.com/business/service-efficiency-unit", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["aiico insurance", "aiico"] },
  { id: "leadway", name: "Leadway Assurance", sector: "insurance", officialDomain: "leadway.com",
    emails: [{ address: "lcs@leadway.com", label: "Leadway Customer Service — complaints and assistance" }, { address: "insure@leadway.com", label: "General enquiries" }],
    phones: ["0201 2800 700", "07080627000"], complaintPageUrl: "https://www.leadway.com/claims-center/",
    sourcePageUrl: "https://www.leadway.com/setup-recurrent-payment/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["leadway assurance", "leadway"] },
  { id: "axa-mansard", name: "AXA Mansard Insurance", sector: "insurance", officialDomain: "axamansard.com",
    emails: [{ address: "ccare@axamansard.com", label: "CCare — complaints (per AXA Mansard's own complaint-handling policy)" }],
    phones: ["0700 292 626 7273 (0700AXAMANSARD)", "09062477772"], complaintPageUrl: "https://www.axamansard.com/complaints/",
    sourcePageUrl: "https://www.axamansard.com/downloads/complaint-handling-policy/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["axa mansard insurance", "axa mansard"],
    notes: "One older AXA Mansard page prints 'cccare@' with three Cs — the company's complaint-handling policy and current pages use ccare@axamansard.com, which is what is listed." },

  // ─── PENSIONS ─────────────────────────────────────────────────────────
  { id: "arm-pension", name: "ARM Pension Managers", sector: "pensions", officialDomain: "armpension.com",
    emails: [{ address: "info@armpension.com", label: "Pension enquiries and complaints" }],
    phones: ["0700 2255 276 (0700 CALL ARM)", "+234 (1) 2715000"], complaintPageUrl: null,
    sourcePageUrl: "https://www.arm.com.ng/established-and-unmarriedplanning-your-retirement/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["arm pension managers", "arm pension", "arm pensions"],
    notes: "Published on the ARM group's official site (arm.com.ng), which directs pension customers to this @armpension.com mailbox." },
  { id: "stanbic-ibtc-pensions", name: "Stanbic IBTC Pension Managers", sector: "pensions", officialDomain: "stanbicibtcpension.com",
    additionalEmailDomains: ["stanbicibtc.com"],
    emails: [{ address: "pensionsolution@stanbicibtc.com", label: "PensionSolution — enquiries, complaints and delayed applications" }],
    phones: ["0201 271 6000", "0700 006 00700"], complaintPageUrl: null,
    sourcePageUrl: "https://www.stanbicibtcpension.com/static_file/Nigeria/nigeriapensionmanagers/Documents/Downloads/PDFs/FAQs+for+APPbility.pdf", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["stanbic ibtc pension managers", "stanbic ibtc pensions"],
    notes: "The PFA's own site (stanbicibtcpension.com) publishes its mailbox on the group domain @stanbicibtc.com — recorded exactly as published." },
  { id: "premium-pension", name: "Premium Pension Limited", sector: "pensions", officialDomain: "premiumpension.com",
    emails: [], phones: [], complaintPageUrl: null,
    sourcePageUrl: "https://www.pencom.gov.ng/1317-2/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["premium pension limited", "premium pension"],
    notes: "Gap: Premium Pension is listed by PenCom as a licensed PFA with this website, but no customer email/phone could be read from premiumpension.com itself in this pass. Nothing is listed rather than copying a directory site." },

  // ─── INVESTING — registrars & market (Banking & Money) ───────────────
  { id: "veritas-registrars", name: "Veritas Registrars", sector: "investing", officialDomain: "veritasregistrars.com",
    emails: [{ address: "enquiry@veritasregistrars.com", label: "Shareholder enquiries" }, { address: "veritasregistrars@veritasregistrars.com", label: "General / proxy submissions" }],
    phones: ["+234 201 278 4169"], complaintPageUrl: "https://www.veritasregistrars.com/Approach.aspx",
    sourcePageUrl: "https://www.veritasregistrars.com/Downloads/DANGOTE_SUGAR_2022_ANNUAL_REPORT_20230401.pdf", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["veritas registrars", "veritas"] },
  { id: "coronation-registrars", name: "Coronation Registrars", sector: "investing", officialDomain: "coronationregistrars.com",
    emails: [{ address: "customercare@coronationregistrars.com", label: "Customer care — shareholder enquiries and complaints" }],
    phones: ["0201 227 2570"], complaintPageUrl: "https://crlselfservice.coronation.ng/faq",
    sourcePageUrl: "https://crlselfservice.coronation.ng/faq", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["coronation registrars", "coronation"],
    notes: "Published on Coronation Registrars' own self-service FAQ (an official Coronation domain). This is the registrar for the Dangote Refinery offer." },
  { id: "cardinalstone-registrars", name: "CardinalStone Registrars", sector: "investing", officialDomain: "cardinalstoneregistrars.com",
    emails: [], phones: ["+234 201 7120 090", "+234 201 6308 091", "+234 908 182 8746 (Abuja)", "+234 903 450 1565 (Port Harcourt)"],
    complaintPageUrl: "https://cardinalstoneregistrars.com/faq/",
    sourcePageUrl: "https://cardinalstoneregistrars.com/faq/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["cardinalstone registrars", "cardinalstone"],
    notes: "Gap: CardinalStone Registrars' own FAQ publishes a contact email, but our checker could not read the address itself (the page hides it behind script protection), so no email is listed rather than guessing one. The phone numbers and FAQ are from cardinalstoneregistrars.com. SEC Nigeria directs defunct Skye Bank shareholders to this registrar." },
  { id: "greenwich-registrars", name: "Greenwich Registrars & Data Solutions", formerlyCalled: "GTL Registrars", sector: "investing", officialDomain: "greenwichregistrars.com",
    emails: [{ address: "info@greenwichregistrars.com", label: "Enquiries (per Greenwich's own forms page)" }],
    phones: [], complaintPageUrl: "https://greenwichregistrars.com/forms/",
    sourcePageUrl: "https://greenwichregistrars.com/forms/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["greenwich registrars & data solutions", "greenwich registrars", "gtl registrars", "gtl"],
    notes: "Older company documents still show @gtlregistrars.com mailboxes from before the rename to Greenwich — the current site publishes @greenwichregistrars.com." },
  { id: "datamax-registrars", name: "DataMax Registrars", sector: "investing", officialDomain: "datamaxregistrars.com",
    emails: [{ address: "datamax@datamaxregistrars.com", label: "Enquiries and complaints (24/7 contact centre)" }],
    phones: ["07064000751"], complaintPageUrl: "https://datamaxregistrars.com/?page_id=677",
    sourcePageUrl: "https://datamaxregistrars.com/?page_id=677", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["datamax registrars", "datamax"] },
  { id: "first-registrars", name: "First Registrars & Investor Services", sector: "investing", officialDomain: "firstregistrarsnigeria.com",
    emails: [{ address: "info@firstregistrarsnigeria.com", label: "Enquiries and form submissions" }],
    phones: [], complaintPageUrl: "https://www.firstregistrarsnigeria.com/",
    sourcePageUrl: "https://www.firstregistrarsnigeria.com/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["first registrars & investor services", "first registrars", "firstregistrars"] },
  { id: "meristem-registrars", name: "Meristem Registrars", sector: "investing", officialDomain: "meristemregistrars.com",
    emails: [], phones: [], complaintPageUrl: null,
    sourcePageUrl: null, lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["meristem registrars", "meristem"],
    notes: "Gap: Meristem Registrars' own site could not be retrieved in this pass. info@meristemregistrars.com appears in old third-party lists — NOT listed until confirmed on Meristem's own site or an SEC/NGX publication." },
  { id: "cscs", name: "CSCS Plc (Central Securities Clearing System)", sector: "investing", officialDomain: "cscs.ng",
    emails: [{ address: "contact@cscs.ng", label: "Investor and participant enquiries" }],
    phones: ["070022552727 (070 CALL CSCS)", "0201 448 0500"], complaintPageUrl: "https://www.cscs.ng/",
    sourcePageUrl: "https://www.cscs.ng/ngt1/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["cscs plc (central securities clearing system)", "cscs", "central securities clearing system"] },
  { id: "ngx", name: "Nigerian Exchange (NGX)", sector: "investing", officialDomain: "ngxgroup.com",
    emails: [{ address: "contactcenter@ngxgroup.com", label: "NGX Contact Centre — enquiries and complaints" }],
    phones: ["+234 700 225 5649", "0201 330 4080"], complaintPageUrl: "https://ngxgroup.com/ngx-invest/",
    sourcePageUrl: "https://ngxgroup.com/ngx-invest/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["nigerian exchange (ngx)", "nigerian exchange", "ngx", "nse"] },
  { id: "sec-nigeria", name: "SEC Nigeria (Securities and Exchange Commission)", sector: "investing", officialDomain: "sec.gov.ng",
    emails: [{ address: "sec@sec.gov.ng", label: "Investor complaints and enquiries (per SEC's own circulars)" }],
    phones: ["+234 209 462 1168", "+234 916 772 3240"], complaintPageUrl: "https://home.sec.gov.ng/for-investors/keep-track-of-circulars/database-of-un-mandated-accounts-in-the-nigeria-capital-market-e-dividend-registration/",
    sourcePageUrl: "https://home.sec.gov.ng/for-investors/keep-track-of-circulars/circular-to-regulated-entities-and-capital-market-stakeholders/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["sec nigeria (securities and exchange commission)", "sec nigeria", "sec", "securities and exchange commission"],
    notes: "SEC is the escalation point for registrars, brokers and listed companies. Its site runs the unclaimed-dividends / e-dividend search and a 'Find a Registered Operator' check — use those to confirm who regulates your operator." },

  // ─── GOVERNMENT AGENCIES (the escalation destinations) ───────────────
  { id: "cbn", name: "Central Bank of Nigeria (CBN)", sector: "government", officialDomain: "cbn.gov.ng",
    emails: [{ address: "cpd@cbn.gov.ng", label: "Consumer Protection Department — bank complaint escalation" }, { address: "contactcentre@cbn.gov.ng", label: "CBN Contact Centre" }],
    phones: [], complaintPageUrl: "https://complaintsportal.cbn.gov.ng/",
    sourcePageUrl: "https://www.cbn.gov.ng/OUT/2018/CPD/CONSUMER%20PROTECTION%20FAQs.PDF", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["central bank of nigeria (cbn)", "central bank of nigeria", "cbn"] },
  { id: "fccpc", name: "Federal Competition and Consumer Protection Commission (FCCPC)", sector: "government", officialDomain: "fccpc.gov.ng",
    emails: [{ address: "contact@fccpc.gov.ng", label: "Consumer complaints" }, { address: "lenderstaskforce@fccpc.gov.ng", label: "Digital lender abuse / harassment reports" }],
    phones: ["0805 600 2020", "0805 600 3030"], complaintPageUrl: "https://complaints.fccpc.gov.ng",
    sourcePageUrl: "https://fccpc.gov.ng/about-us/contact/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["federal competition and consumer protection commission (fccpc)", "fccpc"] },
  { id: "ncc", name: "Nigerian Communications Commission (NCC)", sector: "government", officialDomain: "ncc.gov.ng",
    emails: [{ address: "consumerportal@ncc.gov.ng", label: "Consumer complaints (include your provider ticket ID)" }, { address: "consumer@ncc.gov.ng", label: "Consumer Affairs (per the NCC consumer portal guide)" }],
    phones: ["622 (toll-free, all networks)", "0800 2255 622"], complaintPageUrl: "https://consumer.ncc.gov.ng",
    sourcePageUrl: "https://www.ncc.gov.ng/about-ncc/servicom-charter", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["nigerian communications commission (ncc)", "ncc"] },
  { id: "nerc", name: "Nigerian Electricity Regulatory Commission (NERC)", sector: "government", officialDomain: "nerc.gov.ng",
    emails: [], phones: [], complaintPageUrl: "https://nerc.gov.ng/forum-offices/",
    sourcePageUrl: "https://nerc.gov.ng/forum-offices/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["nigerian electricity regulatory commission (nerc)", "nerc"],
    notes: "NERC's own Forum Offices page lists a forum email for each city (e.g. abujaforum@nerc.gov.ng) — use the forum for your area from that page. A headquarters complaints email appears in secondary sources but was NOT confirmed on nerc.gov.ng in this pass, so it is not listed. States with their own electricity regulator (e.g. Lagos) no longer use NERC Forum Offices." },
  { id: "ndic", name: "Nigeria Deposit Insurance Corporation (NDIC)", sector: "government", officialDomain: "ndic.gov.ng",
    emails: [{ address: "helpdesk@ndic.gov.ng", label: "Help Desk — depositor complaints and enquiries" }, { address: "claimscomplaints@ndic.gov.ng", label: "Claims — depositors of failed / liquidated banks" }],
    phones: ["0800 6342 4357 (toll-free)"], complaintPageUrl: "https://www.ndic.gov.ng/make-a-complaint",
    sourcePageUrl: "https://ndic.gov.ng/article?slug=address-by-the-md-ce-of-ndic-at-the-43rd-kano-international-trade-fair-2022", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["nigeria deposit insurance corporation (ndic)", "ndic"] },
  { id: "naicom", name: "National Insurance Commission (NAICOM)", sector: "government", officialDomain: "naicom.gov.ng",
    emails: [{ address: "complaints@naicom.gov.ng", label: "Insurance complaints (per NAICOM's own FAQ)" }],
    phones: ["+234 913 392 3456"], complaintPageUrl: null,
    sourcePageUrl: "https://naicom.gov.ng/faq-2/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["national insurance commission (naicom)", "naicom"],
    notes: "Complain to your insurer first — NAICOM's FAQ says it intervenes after the insurer's own process." },
  { id: "pencom", name: "National Pension Commission (PenCom)", sector: "government", officialDomain: "pencom.gov.ng",
    emails: [{ address: "complaints@pencom.gov.ng", label: "Complaints about PFAs and pension matters" }, { address: "info@pencom.gov.ng", label: "General enquiries" }],
    phones: ["0700 2255 736266 (0700 CALL PENCOM)"], complaintPageUrl: null,
    sourcePageUrl: "https://www.pencom.gov.ng/wp-content/uploads/2018/08/ETHICAL-CONDUCT-PRESS-RELEASE-1.pdf", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["national pension commission (pencom)", "pencom"] },
  { id: "ndpc", name: "Nigeria Data Protection Commission (NDPC)", sector: "government", officialDomain: "ndpc.gov.ng",
    emails: [{ address: "info@ndpc.gov.ng", label: "General enquiries and complaints" }, { address: "dpo@ndpc.gov.ng", label: "Data Privacy Service Unit — data-privacy complaints" }],
    phones: ["+234 916 061 5551"], complaintPageUrl: "https://ndpc.gov.ng/our-data-privacy-policy/",
    sourcePageUrl: "https://ndpc.gov.ng/our-data-privacy-policy/", lastCheckedAt: CHECKED, verdict: U, corroboratingSource: null,
    matchNames: ["nigeria data protection commission (ndpc)", "ndpc"],
    notes: "The escalation for data misuse — e.g. a digital lender sharing your contacts or photos. Complain to the lender first, then the NDPC (and the FCCPC lender taskforce)." },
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
