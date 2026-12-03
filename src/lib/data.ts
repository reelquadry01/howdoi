// Data layer (ADR-002): typed in-code repository mirroring db/migrations schema.
// Production cutover swaps these arrays for Postgres queries against the same shapes.
export type VerificationStatus = "needs_review" | "link_checked" | "content_retrieved" | "human_reviewed" | "conflict" | "quarantined";
export interface SourceRec { registryCode: string; publisher: string; authorityType: string; title: string; url: string; domain: string; scope: string; verificationStatus: VerificationStatus; caveat: string; retrievedAt: string | null; humanReviewedAt: string | null; publicationDate: string | null; }
export const SOURCES: SourceRec[] = [
  { registryCode: "NG-CBN-01", publisher: "Central Bank of Nigeria (CBN)", authorityType: "Regulator", title: "Lodge a complaint — consumer protection guidance", url: "https://www.cbn.gov.ng/FinInc/FinLit/LodgeComplaint.html", domain: "cbn.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Older general guidance; compare current rules and complaint category before stating any deadline.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-CBN-02", publisher: "Central Bank of Nigeria (CBN)", authorityType: "Regulator portal", title: "CBN Complaint Management Portal", url: "https://complaintsportal.cbn.gov.ng/", domain: "complaintsportal.cbn.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Portal access/tracking is distinct from formal escalation eligibility.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-FCCPC-01", publisher: "Federal Competition & Consumer Protection Commission (FCCPC)", authorityType: "Regulator", title: "Complaint handling", url: "https://fccpc.gov.ng/consumers/complaint-handling/", domain: "fccpc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Check jurisdiction and current channels; no guaranteed resolution times.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NCC-01", publisher: "Nigerian Communications Commission (NCC)", authorityType: "Regulator", title: "Procedure to file a complaint", url: "https://consumer.ncc.gov.ng/consumer-complaints/procedure-to-file-a-complaint/", domain: "consumer.ncc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Confirm provider-first pathway and current escalation options.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NCC-02", publisher: "Nigerian Communications Commission (NCC)", authorityType: "Regulator form", title: "Consumer complaint form", url: "https://consumer.ncc.gov.ng/consumer-complaints/complaint-form", domain: "consumer.ncc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "External official form; HowDoI does not replicate its personal-data fields.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIMC-01", publisher: "National Identity Management Commission (NIMC)", authorityType: "Agency", title: "NIN enrolment", url: "https://nimc.gov.ng/nin/", domain: "nimc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Check eligibility and enrolment type.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIMC-02", publisher: "National Identity Management Commission (NIMC)", authorityType: "Agency", title: "Self-service NIN modifications", url: "https://nimc.gov.ng/self-service-modifications/", domain: "nimc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Verify current requirements and fees separately; fees are not confirmed here.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIMC-03", publisher: "National Identity Management Commission (NIMC)", authorityType: "Agency", title: "NIN modifications — adults", url: "https://nimc.gov.ng/nin/nin-modifications-adults/", domain: "nimc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "May describe a different channel or older fee/process; do not merge with the online workflow without review.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIS-01", publisher: "Nigeria Immigration Service (NIS)", authorityType: "Agency portal", title: "Nigeria passport application", url: "https://passport.immigration.gov.ng/", domain: "passport.immigration.gov.ng", scope: "Nigeria — domestic applicants", verificationStatus: "needs_review", caveat: "Domestic portal; overseas applicants use a different route.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-CAC-01", publisher: "Corporate Affairs Commission (CAC)", authorityType: "Agency", title: "Company registration services", url: "https://www.cac.gov.ng/services/company-registration", domain: "cac.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Check entity type and fee schedule separately.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-CAC-02", publisher: "Corporate Affairs Commission (CAC)", authorityType: "Agency portal", title: "CAC registration portal (ICRP)", url: "https://icrp.cac.gov.ng/", domain: "icrp.cac.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "External account required on the portal; no HowDoI login.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NDPA-01", publisher: "Nigeria Data Protection Commission (via NCCC resource)", authorityType: "Law reference", title: "Nigeria Data Protection Act 2023", url: "https://nccc.gov.ng/resources/nigeria-data-protection-act-2023", domain: "nccc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Review applicable law and regulator guidance before public launch.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
];
export interface Category { slug: string; title: string; description: string; }
export const CATEGORIES: Category[] = [
  { slug: "banking-money", title: "Banking & money", description: "Transfers, debits, charges and bank complaints." },
  { slug: "identity-documents", title: "Identity & documents", description: "NIN, passport and official records." },
  { slug: "consumer-telecom", title: "Consumer & telecom", description: "Refunds, defective products, SIM and billing disputes." },
  { slug: "business", title: "Starting a business", description: "Business name, company registration and obligations." },
  { slug: "utilities", title: "Utilities & electricity", description: "Billing, meters and supply problems." },
];
export interface LifeEvent { slug: string; title: string; description: string; guideSlugs: string[]; }
export const LIFE_EVENTS: LifeEvent[] = [
  { slug: "dealing-with-a-financial-problem", title: "Dealing with a financial problem", description: "Money went missing, a payment failed, or a charge looks wrong.", guideSlugs: ["failed-bank-transfer"] },
  { slug: "starting-a-business", title: "Starting a business", description: "Register and set up a business the right way.", guideSlugs: ["register-a-business-preview"] },
  { slug: "recovering-lost-documents", title: "Recovering lost documents", description: "Replace or correct identity documents.", guideSlugs: ["correct-nin-details-preview"] },
  { slug: "moving-house", title: "Moving house", description: "Meters, billing and setting up a new home.", guideSlugs: ["electricity-billing-complaint-preview"] },
];
export interface Claim { id: string; statement: string; kind: string; evidenceStatus: VerificationStatus; sourceCodes: string[]; locator: string; }
export interface GuideStep { id: string; text: string; claimIds: string[]; }
export interface Guide {
  slug: string; title: string; summary: string; categorySlug: string; status: "published-test" | "preview" | "draft";
  version: number; jurisdiction: string; jurisdictionCode: string | null; audience: string; riskTier: "low" | "medium" | "high";
  author: string; reviewer: string | null; humanReviewedAt: string | null; retrievedAt: string | null; reviewDueAt: string | null;
  costOfficial: string | null; durationText: string | null; aliases: string[];
  steps: GuideStep[]; claims: Claim[]; failureAdvice: string[]; scamWarning: string; history: { date: string; note: string }[];
}
export const GUIDES: Guide[] = [
  {
    slug: "failed-bank-transfer", title: "Fix a failed bank transfer",
    summary: "Your bank debited you but the person you sent money to has not received it. Start by complaining to your own bank and getting a complaint tracking reference, then escalate to the Central Bank of Nigeria only if your bank does not resolve it.",
    categorySlug: "banking-money", status: "published-test", version: 1, jurisdiction: "Nigeria — nationwide (federal)", jurisdictionCode: "NG-FED",
    audience: "Anyone whose sent transfer was debited but not received", riskTier: "high",
    author: "HowDoI research desk (test fixture)", reviewer: null, humanReviewedAt: null, retrievedAt: null, reviewDueAt: null,
    costOfficial: null, durationText: null,
    aliases: ["failed transfer", "money hanging", "pending transfer", "bank debited me but person no see money", "debited but not received", "transfer no reach", "reversal", "bank transfer problem"],
    steps: [
      { id: "check-status", text: "Check the transfer status in your bank app and note the date, amount and any transaction reference. Do not send money again until you know what happened to the first transfer.", claimIds: [] },
      { id: "complain-to-bank", text: "Complain to your own bank first — in the app, by its official customer-care channel, or at a branch — and describe the debit that the beneficiary did not receive.", claimIds: ["claim-bank-first"] },
      { id: "get-tracking-ref", text: "Ask for, and write down, a complaint tracking reference. Keep it with your transaction reference; you will need both if you escalate.", claimIds: ["claim-bank-first"] },
      { id: "generate-letter", text: "If you want the complaint in writing, generate the complaint letter on this site (it is created on your phone or computer only) and send it through your bank's own channel.", claimIds: [] },
      { id: "escalate-cbn", text: "If your bank does not resolve the complaint, you can escalate through the Central Bank of Nigeria's complaint channels. HowDoI does not promise a reversal or a single universal deadline — timelines depend on the complaint type and are not confirmed here.", claimIds: ["claim-cbn-escalation"] },
      { id: "open-portal", text: "Open the CBN Complaint Management Portal from the official link in the source panel below and follow the portal's own instructions.", claimIds: ["claim-cbn-escalation"] },
    ],
    claims: [
      { id: "claim-bank-first", statement: "A customer should first lodge a complaint with their own bank/financial institution.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-CBN-01"], locator: "CBN 'Lodge a complaint' guidance page" },
      { id: "claim-cbn-escalation", statement: "Complaints that a bank does not resolve can be taken to the Central Bank of Nigeria through its complaint channels/portal.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-CBN-01", "NG-CBN-02"], locator: "CBN complaint guidance + CBN Complaint Management Portal" },
    ],
    failureAdvice: [
      "If the money went to the wrong person, that is a different problem (mistaken recipient) — tell your bank immediately; this guide does not cover it.",
      "If you did not make the transfer at all, treat it as an unauthorised debit: contact your bank urgently through its official channel. Do not use this guide's letter.",
      "If your bank says the transfer succeeded, ask the beneficiary to check with their own bank using the transaction reference before escalating.",
    ],
    scamWarning: "Never share your PIN, OTP, password or card details with anyone who offers to 'help' reverse a transfer — including people claiming to be bank or CBN staff on social media or WhatsApp. Your bank will never ask for them.",
    history: [{ date: "2026-12-03", note: "Test version 1 published for the vertical-slice check. Sources are research anchors with status needs_review; no fee or deadline is stated." }],
  },
  { slug: "correct-nin-details-preview", title: "Correct your NIN details (preview)", summary: "Preview fixture only — not reviewed, not published. Official routes and fees are not confirmed; see NIMC sources on the official-links page.", categorySlug: "identity-documents", status: "preview", version: 0, jurisdiction: "Nigeria — nationwide (federal)", jurisdictionCode: "NG-FED", audience: "NIN holders", riskTier: "high", author: "fixture", reviewer: null, humanReviewedAt: null, retrievedAt: null, reviewDueAt: null, costOfficial: null, durationText: null, aliases: ["nin correction", "change nin name", "nin date of birth"], steps: [], claims: [], failureAdvice: [], scamWarning: "Never give your NIN to an unofficial agent who promises a quick correction.", history: [] },
  { slug: "register-a-business-preview", title: "Register a business (preview)", summary: "Preview fixture only — not reviewed, not published. See CAC sources on the official-links page.", categorySlug: "business", status: "preview", version: 0, jurisdiction: "Nigeria — nationwide (federal)", jurisdictionCode: "NG-FED", audience: "Founders", riskTier: "medium", author: "fixture", reviewer: null, humanReviewedAt: null, retrievedAt: null, reviewDueAt: null, costOfficial: null, durationText: null, aliases: ["cac registration", "business name", "register company"], steps: [], claims: [], failureAdvice: [], scamWarning: "", history: [] },
  { slug: "electricity-billing-complaint-preview", title: "Complain about electricity billing (preview)", summary: "Preview fixture only — not reviewed, not published. Your regulator/provider depends on your state and distribution company; that is not confirmed here.", categorySlug: "utilities", status: "preview", version: 0, jurisdiction: "Depends on your state and provider", jurisdictionCode: null, audience: "Electricity customers", riskTier: "medium", author: "fixture", reviewer: null, humanReviewedAt: null, retrievedAt: null, reviewDueAt: null, costOfficial: null, durationText: null, aliases: ["nepa bill", "light bill", "estimated billing", "prepaid meter"], steps: [], claims: [], failureAdvice: [], scamWarning: "", history: [] },
];
export const publishedGuides = () => GUIDES.filter((g) => g.status === "published-test");
export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const sourceByCode = (code: string) => SOURCES.find((s) => s.registryCode === code);
export const STATES = ["Nationwide (federal)", "Lagos", "Abuja FCT", "Kano", "Rivers", "Oyo", "Enugu", "Kaduna", "Anambra", "Delta", "Edo", "Borno", "Kwara", "Osun", "Ondo", "Imo", "Abia", "Plateau", "Benue", "Niger", "Ogun", "Ekiti", "Cross River", "Akwa Ibom", "Bayelsa", "Ebonyi", "Gombe", "Jigawa", "Katsina", "Kebbi", "Kogi", "Nasarawa", "Sokoto", "Taraba", "Yobe", "Zamfara", "Bauchi", "Adamawa"];
