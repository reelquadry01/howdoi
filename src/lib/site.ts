import { HUB_ENTRIES } from "./hub-catalogue";
import { CALCULATORS } from "./everyday-calculators";
/**
 * Site chrome + catalogue data (polish round, 2026-12-04).
 * One source of truth for: the canonical base URL, primary navigation,
 * the searchable tool catalogue, and popular searches — used by the
 * header, footer, bottom nav, search suggestions and share rows so the
 * lists can never drift apart.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://howdoi-b97.pages.dev";
export const canonicalUrl = (path: string) => `${SITE_URL.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;

export interface NavItem { href: string; label: string; match: string[] }
/** Working primary destinations. States was demoted here on 2026-12-04
 * (owner: "No need for the whole state") — the /states page remains the
 * honest rollout record, reached from the footer, the mobile menu and
 * the quiet homepage line, not a headline destination. */
export const PRIMARY_NAV: NavItem[] = [
  { href: "/topics", label: "Topics", match: ["/topics", "/guides"] },
  { href: "/tools", label: "Tools", match: ["/tools"] },
  { href: "/codes", label: "Codes", match: ["/codes"] },
  { href: "/complaint-contacts", label: "Contacts", match: ["/complaint-contacts", "/institutions"] },
  { href: "/new-to-nigeria", label: "New to Nigeria", match: ["/new-to-nigeria", "/life-events/new-to-nigeria"] },
];
/** Secondary destinations — header menu (mobile) + footer. */
export const SECONDARY_NAV: NavItem[] = [
  { href: "/states", label: "States", match: ["/states"] },
  { href: "/life-events", label: "Life events", match: ["/life-events"] },
  { href: "/official-links", label: "Official links", match: ["/official-links"] },
  { href: "/saved", label: "Saved", match: ["/saved"] },
  { href: "/search", label: "Search", match: ["/search"] },
];
/** Mobile bottom bar: the 5 thumb-reach destinations (Home + 4 primaries). */
export const BOTTOM_NAV: NavItem[] = [
  { href: "/", label: "Home", match: ["/"] },
  { href: "/topics", label: "Topics", match: ["/topics", "/guides"] },
  { href: "/tools", label: "Tools", match: ["/tools"] },
  { href: "/codes", label: "Codes", match: ["/codes"] },
  { href: "/complaint-contacts", label: "Contacts", match: ["/complaint-contacts", "/institutions"] },
];
export function isNavActive(item: NavItem, pathname: string): boolean {
  if (item.href === "/") return pathname === "/";
  return item.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}

export interface ToolEntry { href: string; title: string; desc: string; keywords: string; aliases?: string[] }
/** Every public tool, for search grouping + the tools hub cross-checks. */
export const TOOL_CATALOG: ToolEntry[] = [
  ...HUB_ENTRIES,
  {href:"/tools/service-hubs",title:"Service hubs",desc:"Detailed guides by stage of life, including students, retirees, civil servants and businesses.",keywords:"student retiree pension civil servant scheme opportunities career business"} ,
  {href:"/tools/dynamic-letter-studio",title:"Smart letter and email studio",desc:"Prepare enquiries, applications, proposals, complaints and follow-ups with editable recipients.",keywords:"mail email letter enquiry inquiry application proposal scholarship nelfund siwes pension ptad civil servant grant scheme internship complaint follow up salary leave refund request transcript passport landlord payroll invoice"} ,
  {"href":"/tools/affidavit","title":"Affidavit and sworn declaration","desc":"Find official affidavit services and prepare for the correct type of declaration.","keywords":"affidavit affidavits e-affidavit sworn affidavit court oath sworn declaration declaration of age age declaration change of name lost documents loss of sim card marriage affidavit commissioner for oaths notarisation notary"},
  {href:"/tools/evidence-checklist",title:"Complaint evidence checklist",desc:"Prepare receipts, correspondence and supporting evidence for your complaint.",keywords:"evidence receipt proof documents complaint checklist dispute attachments"},
  ...CALCULATORS.map(c=>({href:"/tools/"+c.slug,title:c.title,desc:c.desc,keywords:c.keywords})),
  { href: "/tools/document-checklist", title: "Document & eligibility checklist", desc: "Prepare for a service using its recorded requirements and sources.", keywords: "documents requirements eligibility checklist prepare application" },
  { href: "/tools/deadline-calculator", title: "Date and deadline calculator", desc: "Count calendar days between dates or add days to a date.", keywords: "deadline date calculator days followup calendar" },
  {"href":"/tools/complaint-centre","title":"Complaint Resolution Centre","desc":"Track complaints, follow-up dates and progress on this device.","keywords":"track complaint case follow up reminder resolution"},
  {"href":"/tools/smart-assist","title":"Smart Problem Solver","desc":"Find a practical next step for your situation and the right guide or tool.","keywords":"problem solver what to do help action plan checklist"},
  {"href":"/tools/official-fees","title":"Official Fee Checker","desc":"Find published fee evidence, conflicts and unconfirmed costs.","keywords":"official fee cost price charges passport nin cac payment"},
  {"href":"/tools/institution-finder","title":"Institution Finder","desc":"Find the relevant provider or regulator by issue and sector.","keywords":"who to contact institution regulator agency complaints authority"},
  { href: "/tools/failed-transfer-letter", title: "Failed bank transfer complaint letter", desc: "Create a complaint letter on your device and send it through your bank's own channel.", keywords: "letter write complain bank transfer failed reversal" },
  { href: "/tools/electricity-billing-letter", title: "Electricity billing dispute letter", desc: "Dispute an estimated or wrong bill with your DisCo.", keywords: "letter nepa disco estimated bill crazy bill" },
  { href: "/tools/telecom-complaint-letter", title: "Telecommunications complaint letter", desc: "Data deductions, unwanted subscriptions, poor service — provider first, NCC after.", keywords: "letter mtn airtel glo 9mobile data deduction network" },
  { href: "/tools/unauthorised-debit-letter", title: "Unauthorised debit notification", desc: "Tell your bank in writing about a debit you did not approve.", keywords: "letter unauthorised debit fraud alert" },
  { href: "/tools/consumer-refund-letter", title: "Consumer refund request letter", desc: "Defective, undelivered or misdescribed purchases.", keywords: "letter refund seller fccpc" },
  { href: "/tools/general-request-letter", title: "General request letter", desc: "A plain formal letter to any office or organisation.", keywords: "letter formal request office" },
  { href: "/tools/check-a-link", title: "Check a link", desc: "Paste a link and compare its address with verified official domains.", keywords: "link scam fake website check url phishing" },
  { href: "/tools/check-a-message", title: "Check a suspicious message", desc: "See the red flags in a strange SMS or WhatsApp message, explained plainly.", keywords: "message scam sms whatsapp red flags otp fraud" },
  { href: "/tools/loan-cost-calculator", title: "Loan cost calculator", desc: "Monthly payment, total repaid and total interest — flat and reducing balance.", keywords: "loan calculator interest borrow money cost" },
  { href: "/tools/savings-goal-calculator", title: "Savings goal calculator", desc: "What to save every month to reach a target in time.", keywords: "savings calculator goal target save money" },
  { href: "/tools/find-your-registrar", title: "Find your registrar", desc: "Where an official source publishes it, name the registrar for a company's shares and dividends.", keywords: "registrar dividends shares certificates unclaimed" },
  { href: "/codes", title: "Codes directory", desc: "NCC harmonised codes, bank USSD, default SIM PIN safety and emergency numbers.", keywords: "ussd code shortcode sim pin puk emergency 112" },
];

/** Popular searches — honest editorial picks (no usage data exists yet). */
export const POPULAR_SEARCHES: { label: string; q: string }[] = [
  {label:"Get an affidavit",q:"affidavit"},
  { label: "Failed bank transfer", q: "failed bank transfer" },
  { label: "Bank debited me, but the money never arrived", q: "bank debited me but person no see money" },
  { label: "Money hanging in my bank app", q: "money hanging" },
  { label: "Complain to the CBN", q: "how to escalate a bank complaint to the CBN" },
  { label: "NEPA estimated bill too high", q: "nepa estimated billing" },
  { label: "Correct my NIN details", q: "nin correction" },
];
