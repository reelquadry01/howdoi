// Data layer (ADR-002): typed in-code repository mirroring db/migrations schema.
// Production cutover swaps these arrays for Postgres queries against the same shapes.
export type VerificationStatus = "needs_review" | "link_checked" | "content_retrieved" | "human_reviewed" | "conflict" | "quarantined";
/** Visitor-facing genuineness verdict for an official link (Sule, link verifier).
 *  This is separate from `verificationStatus` (editorial workflow): a page can be
 *  retrieved / link-checked and still be `unverified` as GENUINE. Only
 *  `genuine_verified` may ever be shown to visitors as "Verified genuine", and
 *  only when a corroborating official source is recorded — see
 *  `getLinkVerification` in src/lib/verification.ts, which enforces that. */
export type LinkVerdict = "genuine_verified" | "unverified" | "fake_or_suspicious" | "broken";
export interface CorroboratingSource { label: string; publisher: string; url: string; }
export interface SourceRec { registryCode: string; publisher: string; authorityType: string; title: string; url: string; domain: string; scope: string; verificationStatus: VerificationStatus; caveat: string; retrievedAt: string | null; humanReviewedAt: string | null; publicationDate: string | null;
  /** Genuineness fields. All optional on purpose: when absent, the link defaults
   *  to `unverified`, `lastCheckedAt: null`, `corroboratingSource: null`.
   *  Sule's verification report is the only thing that may set these — never
   *  set `linkVerdict: "genuine_verified"` without a corroborating source. */
  linkVerdict?: LinkVerdict; lastCheckedAt?: string | null; corroboratingSource?: CorroboratingSource | null; }
export const SOURCES: SourceRec[] = [
  { registryCode: "NG-CBN-01", publisher: "Central Bank of Nigeria (CBN)", authorityType: "Regulator", title: "Lodge a complaint — consumer protection guidance", url: "https://www.cbn.gov.ng/FinInc/FinLit/LodgeComplaint.html", domain: "cbn.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Older general guidance; compare current rules and complaint category before stating any deadline.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-CBN-02", publisher: "Central Bank of Nigeria (CBN)", authorityType: "Regulator portal", title: "CBN Complaint Management Portal", url: "https://complaintsportal.cbn.gov.ng/", domain: "complaintsportal.cbn.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Portal access/tracking is distinct from formal escalation eligibility.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-FCCPC-01", publisher: "Federal Competition & Consumer Protection Commission (FCCPC)", authorityType: "Regulator", title: "Complaint handling", url: "https://fccpc.gov.ng/consumers/complaint-handling/", domain: "fccpc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Check jurisdiction and current channels; no guaranteed resolution times.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NCC-01", publisher: "Nigerian Communications Commission (NCC)", authorityType: "Regulator", title: "Procedure to file a complaint", url: "https://consumer.ncc.gov.ng/consumer-complaints/procedure-to-file-a-complaint/", domain: "consumer.ncc.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Confirm provider-first pathway and current escalation options.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NCC-02", publisher: "Nigerian Communications Commission (NCC)", authorityType: "Regulator form", title: "Consumer complaint form", url: "https://consumer.ncc.gov.ng/consumer-complaints/complaint-form", domain: "consumer.ncc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "External official form; HowDoI does not replicate its personal-data fields.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIMC-01", publisher: "National Identity Management Commission (NIMC)", authorityType: "Agency", title: "NIN enrolment", url: "https://nimc.gov.ng/nin/", domain: "nimc.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Check eligibility and enrolment type.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIMC-02", publisher: "National Identity Management Commission (NIMC)", authorityType: "Agency", title: "Self-service NIN modifications", url: "https://nimc.gov.ng/self-service-modifications/", domain: "nimc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Verify current requirements and fees separately; fees are not confirmed here.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIMC-03", publisher: "National Identity Management Commission (NIMC)", authorityType: "Agency", title: "NIN modifications — adults", url: "https://nimc.gov.ng/nin/nin-modifications-adults/", domain: "nimc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "May describe a different channel or older fee/process; do not merge with the online workflow without review.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIS-01", publisher: "Nigeria Immigration Service (NIS)", authorityType: "Agency portal", title: "Nigeria passport application", url: "https://passport.immigration.gov.ng/", domain: "passport.immigration.gov.ng", scope: "Nigeria — domestic applicants", verificationStatus: "content_retrieved", caveat: "Domestic portal; overseas applicants use a different route.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-CAC-01", publisher: "Corporate Affairs Commission (CAC)", authorityType: "Agency", title: "Company registration services", url: "https://www.cac.gov.ng/services/company-registration", domain: "cac.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Check entity type and fee schedule separately. NOTE 2026-12-03: opening this URL served a company-conversion section, not business-name registration — do not cite it for BN steps; use NG-CAC-03 (iCRP FAQ) instead.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-CAC-02", publisher: "Corporate Affairs Commission (CAC)", authorityType: "Agency portal", title: "CAC registration portal (ICRP)", url: "https://icrp.cac.gov.ng/", domain: "icrp.cac.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "External account required on the portal; no HowDoI login.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NDPA-01", publisher: "Nigeria Data Protection Commission (via NCCC resource)", authorityType: "Law reference", title: "Nigeria Data Protection Act 2023", url: "https://nccc.gov.ng/resources/nigeria-data-protection-act-2023", domain: "nccc.gov.ng", scope: "Nigeria — federal", verificationStatus: "needs_review", caveat: "Review applicable law and regulator guidance before public launch.", retrievedAt: null, humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIS-02", publisher: "Nigeria Immigration Service (NIS)", authorityType: "Agency", title: "Passports — requirements and fresh application steps", url: "https://immigration.gov.ng/passports/", domain: "immigration.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: lists adult/minor/naturalisation/registration requirements and fresh-application steps; states no fee on this page, so passport fees are not confirmed here.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-CAC-03", publisher: "Corporate Affairs Commission (CAC) — iCRP portal", authorityType: "Agency portal help", title: "iCRP Frequently Asked Questions (name reservation + business name registration)", url: "https://icrp.cac.gov.ng/support/faq/", domain: "icrp.cac.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: the same page mixes the new iCRP flow (automated reservation, AV Code, Remita payment, image-format uploads) with older CRP sections (a ₦500 name-availability figure and a different account portal). CONFLICT recorded — no CAC fee is stated as confirmed in HowDoI guides.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NERC-01", publisher: "Nigerian Electricity Regulatory Commission (NERC)", authorityType: "Regulator", title: "Complaints and redress procedure (FAQ)", url: "https://nerc.gov.ng/faq/complaints-and-redress-procedure/", domain: "nerc.gov.ng", scope: "Nigeria — federal (state regulator variance applies)", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: DisCo CCU first (written, get acknowledgement; DisCo expected to resolve within 15 working days depending on complexity), then NERC Forum Office, then NERC head office. Does NOT establish that NERC is the regulator for every state/provider — states with their own electricity regulator may differ (Lagos to be verified separately).", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-SEC-01", publisher: "Securities and Exchange Commission, Nigeria (SEC)", authorityType: "Regulator", title: "Find a Registered Operator", url: "https://sec.gov.ng/for-investors/find-a-registered-operator/", domain: "sec.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: SEC says investors can verify a capital market operator's credentials, scope of services and registration status there, and warns investors to still do their own due diligence. Registration is NOT a guarantee of returns or safety.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NGX-01", publisher: "Nigerian Exchange Group (NGX)", authorityType: "Exchange", title: "Status of Trading License Holders (as at 16 November 2026)", url: "https://ngxgroup.com/ngx-download/status-of-trading-license-holders-2/", domain: "ngxgroup.com", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: NGX download page for the Trading License Holder status list (active / inactive / reclassified / deregistered by SEC / resigned), last updated 16 November 2026 on the page. Listing is a status check, not a recommendation.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-CBN-03", publisher: "Central Bank of Nigeria (CBN)", authorityType: "Regulator", title: "MSMEs — CBN intervention programmes", url: "https://www.cbn.gov.ng/dfd/msmes.html", domain: "cbn.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: lists CBN's key MSME intervention programmes (MSMEDF, AGSMEIS, CIFI, TCF, NYIF, YEDP, TIES) as channels for low-cost financing to women and youth entrepreneurs. The page gives NO eligibility criteria and NO application route — neither may be stated from this source.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-BOI-01", publisher: "Bank of Industry (BOI)", authorityType: "Development finance institution", title: "BOI homepage — MyBOI Portal and facilities", url: "https://www.boi.ng/", domain: "boi.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: BOI describes itself as Nigeria's oldest/largest development finance institution serving large, medium and small enterprises; homepage announces the MyBOI Portal ('Apply, track and manage your loan application process for all BOI facilities'), 'single-digit interest loans' marketing copy, and references the Federal Government's N75 Billion MSME Intervention Program. No eligibility list or application steps on the homepage — do not state either from this source.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-SMEDAN-01", publisher: "Small and Medium Enterprises Development Agency of Nigeria (SMEDAN)", authorityType: "Agency programme page", title: "SMEDAN Select Programme (SSP)", url: "https://smedan.gov.ng/our-programs/ssp/", domain: "smedan.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: SSP is a support programme (capacity building, market access, networking, funding opportunities) for Nigerian citizens who own or manage MSMEs; application details are announced through official SMEDAN channels/portals. SMEDAN is NOT presented on this page as a direct lender — do not describe SSP as a loan or grant scheme.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-LSETF-01", publisher: "Lagos State Employment Trust Fund (LSETF)", authorityType: "State fund programme page", title: "LSETF MSME Loan Programme", url: "https://www.lsetf.ng/content/msme-loan-programme", domain: "lsetf.ng", scope: "Nigeria — Lagos State", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: programme page states 9% per annum for the main Micro (N50,000-N500,000, 12 months, 5% equity) and SME (N500,000-N5,000,000, 24-36 months) loans for business owners operating and resident in Lagos State; requirements include LASRRA ID (page spells it 'LASSRA'), LIRS Tax ID, government ID, BVN, passport photographs, 6 months bank statement, business in existence at least one year; SME adds valid CAC documents. Applications via loans.lsetf.ng (linked from the page). LGA sub-schemes on the same page show 5% — do not generalise one rate across schemes.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NRS-01", publisher: "Nigeria Revenue Service (NRS)", authorityType: "Tax authority FAQ document", title: "Rev360 FAQs (official NRS FAQ PDF)", url: "https://www.nrs.gov.ng/uploads/FA_Qs_Rev360_4ba045d767.pdf", domain: "nrs.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03 from nrs.gov.ng: NRS's own FAQ states Rev360 is its new tax administration platform, designed to replace TaxPro Max (which may run concurrently during transition); existing taxpayers are migrated, no re-registration; Tax ID is automatically generated — individuals at NIMC registration (retrieve at taxid.nrs.gov.ng with NIN or NINAuth Share Code), corporates at CAC incorporation (retrieve with BN/RC/IT number); Rev360 go-live stated as 30 April 2026 with phased onboarding. NRS is the current name of the federal tax authority (formerly FIRS — old name kept as search alias only).", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NRS-02", publisher: "Nigeria Revenue Service (NRS)", authorityType: "Tax authority service page", title: "Get a Tax Identification Number (TIN) — NRS", url: "https://www.nrs.gov.ng/taxpayer-services/get-a-tax-id", domain: "nrs.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "NRS service page (indexed content retrieved 2026-12-03; the page itself renders via JavaScript so full text was confirmed via NRS's own Rev360 FAQ, NG-NRS-01): 'How to Get a Tax ID — go to the National Tax ID portal and provide your foundational identity (NIN for individuals and CAC Number for non-individuals).' No fee is stated on either NRS page — do not state a fee (or 'free') from these sources.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-LIRS-01", publisher: "Lagos Internal Revenue Service (LIRS)", authorityType: "State tax authority FAQ", title: "LIRS FAQs — PayerID creation (e-Tax)", url: "http://lirs.gov.ng/faq?utm_source=ig&utm_medium=social&utm_content=link_in_bio", domain: "lirs.gov.ng", scope: "Nigeria — Lagos State", verificationStatus: "content_retrieved", caveat: "Fetched 2026-12-03: LIRS name is UNCHANGED under the 2025 tax reform (its FAQ cites the Nigeria Tax Act / Nigeria Tax Administration Act 2025 and still operates as LIRS). Individual PayerID: e-Tax (e-Tax.lirs.net) → New User Sign Up → BVN + date of birth → complete form → PayerID sent by email and SMS. Corporate: Create New Tax ID → Corporate → CAC Reg No. → company details; a Director's Tax PayerID is needed to complete corporate registration. No fee for PayerID creation is stated on the page.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: null },
  { registryCode: "NG-NIMC-04", publisher: "National Identity Management Commission (NIMC)", authorityType: "Agency FAQ document (dated)", title: "NIMC FAQs v2.0 — January 2019 (National e-ID Card section)", url: "https://nimc.gov.ng/pdfs/FAQs_January_2019.pdf", domain: "nimc.gov.ng", scope: "Nigeria — federal", verificationStatus: "content_retrieved", caveat: "DATED SOURCE — January 2019, retrieved 2026-12-03. Section 4 describes the National e-ID Card (GMPC): issued after enrolment, card given to persons 16+, NIN held on the chip not printed on the face, 'free at first issuance for now' (replacement/renewal attracts a fee, amount not stated), pickup at the enrolment centre after an SMS, status via touch.nimc.gov.ng. NO current (2026) NIMC page fetched in this pass explains today's card process — the current process is NOT CONFIRMED and must not be presented as current fact.", retrievedAt: "2026-12-03", humanReviewedAt: null, publicationDate: "2019-01" },
];
export interface Category { slug: string; title: string; description: string; }
export const CATEGORIES: Category[] = [
  { slug: "banking-money", title: "Banking & money", description: "Transfers, debits, charges and bank complaints." },
  { slug: "identity-documents", title: "Identity & documents", description: "NIN, passport and official records." },
  { slug: "consumer-telecom", title: "Consumer & telecom", description: "Refunds, defective products, SIM and billing disputes." },
  { slug: "business", title: "Starting a business", description: "Business name, company registration and obligations." },
  { slug: "utilities", title: "Utilities & electricity", description: "Billing, meters and supply problems." },
  { slug: "investing-basics", title: "Investing basics", description: "Understanding the stock market and checking a broker is registered — education only, never advice." },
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
  {
    slug: "first-passport-application", title: "Apply for your first Nigerian passport",
    summary: "A first passport starts online on the Nigeria Immigration Service portal — you fill the form, upload your birth certificate or age declaration and state of origin certificate, pay on the portal and book an appointment. You must still appear in person at your chosen passport office for photograph and biometric capture.",
    categorySlug: "identity-documents", status: "draft", version: 1, jurisdiction: "Nigeria — nationwide (federal); diaspora applicants apply through a Nigerian embassy, high commission or consulate", jurisdictionCode: "NG-FED",
    audience: "Nigerians applying for a standard passport for the first time", riskTier: "high",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: null, durationText: null,
    aliases: ["first passport", "fresh passport", "international passport", "apply for passport", "pali", "get my pali", "passport application nigeria", "new passport"],
    steps: [
      { id: "prepare-documents", text: "Get your documents ready first. For an adult citizen by birth, NIS lists: a letter of identification from your Local Government/State of origin or residence (or National Identity Card), the completed application form with 2 passport photographs endorsed by your guarantor, a guarantor's form signed by a Commissioner for Oaths with a copy of the guarantor's Nigerian e-passport data page, and an NPC birth certificate (required if you were born from December 1992) or an age declaration endorsed by a Commissioner for Oaths. Marriage certificate where applicable.", claimIds: ["claim-nis-adult-docs"] },
      { id: "apply-online", text: "Complete the application online on the official portal (passport.immigration.gov.ng): upload your NPC birth certificate or high-court declaration of age and your state of origin certificate, make payment on the portal, and book your appointment.", claimIds: ["claim-nis-fresh-online"] },
      { id: "attend-capture", text: "On your appointment date, submit your payment and appointment slips in person at the passport office you selected, and appear for photograph and biometric data capturing — this part cannot be done by someone else for you.", claimIds: ["claim-nis-fresh-online", "claim-nis-biometric"] },
      { id: "diaspora-route", text: "If you are outside Nigeria, submit your application at the nearest Nigerian embassy, high commission or consulate instead of a passport office in Nigeria.", claimIds: ["claim-nis-fresh-online"] },
    ],
    claims: [
      { id: "claim-nis-fresh-online", statement: "Fresh passport applicants complete the application online at passport.immigration.gov.ng, upload an NPC birth certificate or high-court declaration of age and a state of origin certificate, pay and book an appointment, then submit payment/appointment slips in person at the selected passport office.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NIS-02", "NG-NIS-01"], locator: "NIS Passports page, 'Fresh (First) Passport Application' steps 1-2" },
      { id: "claim-nis-adult-docs", statement: "Adult citizens by birth need an identification letter from LGA/State of origin or residence or a National Identity Card, completed form + 2 guarantor-endorsed photographs, a guarantor's form signed by a Commissioner for Oaths with the guarantor's e-passport data page, and an NPC birth certificate (for births from Dec 1992) or endorsed age declaration.", kind: "requirement", evidenceStatus: "needs_review", sourceCodes: ["NG-NIS-02"], locator: "NIS Passports page, 'Citizenship By Birth — Adult (18 years and above)'" },
      { id: "claim-nis-biometric", statement: "Applicants are required to appear at their chosen Immigration Office for photograph and biometric data capturing.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NIS-02"], locator: "NIS Passports page, note under Fresh Passport steps" },
    ],
    failureAdvice: [
      "If the portal rejects your details, check that the name and date of birth you entered match your supporting documents exactly before paying again — do not pay a second time until you understand the error.",
      "If your appointment date passes or your slips are lost, return to the official portal and your selected passport office with your payment evidence; HowDoI cannot rebook for you.",
      "If a document is queried at capture, ask the officer to write down exactly what is missing, then follow the NIS requirements list for your citizenship category (by birth, registration or naturalisation differ).",
    ],
    scamWarning: "Pay only inside the official portal (passport.immigration.gov.ng). Anyone — agent, 'connection' or social-media account — asking you to pay cash or transfer money to a personal account for a passport is not the official route, and no one can lawfully 'fast-track' biometric capture for you.",
    history: [{ date: "2026-12-03", note: "Draft v1 created by Efe/Temi from NIS primary sources retrieved 2026-12-03. Yewande review recorded in docs/EDITORIAL_REVIEW_2026-12-03.md — publication deferred. No fee stated: the NIS Passports page fetched states no fee; secondary reports of revised fees were NOT used." }],
  },
  {
    slug: "nin-first-enrolment", title: "Enrol for your NIN for the first time",
    summary: "Enrolling for a National Identification Number is free: NIMC records your demographic details and captures your ten fingerprints, facial picture and signature at an enrolment centre, then checks them against the National Identity Database. When enrolment is complete you are issued a transaction slip and a NIN slip — and your NIN is yours for life.",
    categorySlug: "identity-documents", status: "draft", version: 1, jurisdiction: "Nigeria — nationwide (federal)", jurisdictionCode: "NG-FED",
    audience: "Nigerian citizens and legal residents who have never enrolled for a NIN", riskTier: "high",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: "Free — NIMC states on its NIN page: 'Enrolling for and obtaining the NIN is FREE.' (Retrieved 2026-12-03; this covers enrolment itself, not later services such as modifications.)", durationText: null,
    aliases: ["nin enrolment", "get nin", "register for nin", "nin registration", "first nin", "how to get my nin", "i never get nin", "national identification number"],
    steps: [
      { id: "check-eligibility", text: "Confirm you are eligible: all citizens and legal residents in Nigeria, from age zero (birth) and above, can enrol — and enrolment is mandatory for every citizen and legal resident.", claimIds: ["claim-nimc-eligibility"] },
      { id: "go-to-centre", text: "Go to a NIMC enrolment centre in person. Enrolment cannot be completed by proxy or fully online, because it includes capturing your ten fingerprints, a head-to-shoulder facial picture and your digital signature. Never type your NIN into this site — HowDoI never asks for it.", claimIds: ["claim-nimc-what-enrolment-is"] },
      { id: "capture-and-dedup", text: "At the centre, your demographic data and biometrics are recorded and cross-checked against the National Identity Database to confirm you have no previous entry. Enrolling twice is not a shortcut — the system is designed to detect a previous entry.", claimIds: ["claim-nimc-what-enrolment-is"] },
      { id: "collect-slips", text: "When enrolment is complete, you are issued two slips: a Transaction Slip and a NIN Slip showing completion of enrolment. The NIN itself is 11 numbers, is assigned to you only, and can never be reassigned to another person. Collect your NIN in person after biometric verification — it cannot be collected by proxy.", claimIds: ["claim-nimc-slips", "claim-nimc-unique"] },
      { id: "guard-your-nin", text: "Guard your NIN closely: NIMC advises not revealing it to all and sundry, not disclosing it on social media, and not printing it with your contact details on business cards.", claimIds: ["claim-nimc-guard"] },
    ],
    claims: [
      { id: "claim-nimc-what-enrolment-is", statement: "NIN enrolment records demographic data and captures ten fingerprints, a head-to-shoulder facial picture and a digital signature, cross-checked against the National Identity Database for a previous entry.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-01"], locator: "NIMC NIN page, opening paragraphs" },
      { id: "claim-nimc-eligibility", statement: "All citizens and legal residents in Nigeria, from age zero and above, are eligible to enrol; enrolment is mandatory for every citizen and legal resident.", kind: "eligibility", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-01"], locator: "NIMC NIN page, eligibility bullets + 'Eligibility for NIN'" },
      { id: "claim-nimc-free", statement: "Enrolling for and obtaining the NIN is FREE.", kind: "fee", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-01"], locator: "NIMC NIN page: 'Enrolling for and obtaining the NIN is FREE.'" },
      { id: "claim-nimc-slips", statement: "At completion of enrolment the applicant is issued a Transaction Slip and a NIN Slip; NIN collection is by the individual after biometric verification, not by proxy.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-01"], locator: "NIMC NIN page, 'Collection of the NIN'" },
      { id: "claim-nimc-unique", statement: "The NIN is 11 numbers, assigned to one individual only, and can never be reassigned to another person.", kind: "fact", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-01"], locator: "NIMC NIN page, NIN bullets" },
      { id: "claim-nimc-guard", statement: "NIMC advises guarding the NIN closely — not disclosing it on social media or printing it with contact details on business cards.", kind: "safety", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-01"], locator: "NIMC NIN page, NIN bullets" },
    ],
    failureAdvice: [
      "If the centre says you already have an entry, do not enrol again — ask how to retrieve your existing NIN instead; a second enrolment does not create a second valid NIN.",
      "If your details were captured wrongly, that is a modification, not a fresh enrolment — see the NIN correction preview and NIMC's modification pages, whose fees and routes are kept separate and are not confirmed in this guide.",
      "If you lose your slips, return to the centre where you enrolled first; NIMC says NINs are ideally collected at the enrolment centre, though transfer to another centre can be requested.",
    ],
    scamWarning: "Enrolment is free. Anyone charging you to 'get NIN fast', selling a NIN, or asking you to send your NIN, BVN or OTP by WhatsApp is a scammer. Never share your NIN with HowDoI or any unofficial agent.",
    history: [{ date: "2026-12-03", note: "Draft v1 created by Efe/Temi from the NIMC NIN page retrieved 2026-12-03 (the one fee in this batch that IS stated on a primary page: enrolment is FREE). Yewande review in docs/EDITORIAL_REVIEW_2026-12-03.md — publication deferred; supporting-document list for adults still needs a NIMC enrolment-requirements page before publishing." }],
  },
  {
    slug: "cac-business-name-registration", title: "Register a business name with CAC",
    summary: "You register a business name yourself on CAC's iCRP portal: first reserve the name and get an AV Code, then start the registration with that code, fill in the business and proprietor details, upload each proprietor's ID, passport photograph and signature, and pay on the portal. When it is approved, you download your certificate and status report from your dashboard.",
    categorySlug: "business", status: "draft", version: 1, jurisdiction: "Nigeria — nationwide (federal)", jurisdictionCode: "NG-FED",
    audience: "Sole proprietors and partners registering a business name (not a limited company)", riskTier: "medium",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: null, durationText: null,
    aliases: ["business name registration", "cac business name", "register business name", "biz name", "register my business", "cac registration", "business name for my shop", "register business with cac"],
    steps: [
      { id: "create-portal-account", text: "Create an account and log in on CAC's official registration portal (icrp.cac.gov.ng). Keep your login details private — your dashboard is where your application, queries and certificate will live.", claimIds: ["claim-cac-portal"] },
      { id: "reserve-name", text: "Reserve the name first: from your dashboard choose Name Reservation, select the Business Name classification and your business type, enter your proposed name, check availability, and proceed to payment. CAC says name reservation is automated and, once payment succeeds, you receive an AV Code.", claimIds: ["claim-cac-reservation"] },
      { id: "start-registration", text: "Start the registration with your AV Code: Registration → Register New Business, enter the AV Code, then fill in the email address, business address and date of commencement.", claimIds: ["claim-cac-bn-steps"] },
      { id: "proprietor-details-uploads", text: "Fill in each proprietor's details and upload, in image format only, for each proprietor: a means of identification, a passport photograph, and a signature. Save each proprietor's documents before continuing.", claimIds: ["claim-cac-bn-steps"] },
      { id: "review-pay-track", text: "Review everything on the preview page, then proceed to payment and complete it via Remita on the portal. Afterwards track the status on your dashboard: if it is Queried, open the query, modify the application and resubmit; if Approved, download your certificate and status report.", claimIds: ["claim-cac-bn-steps"] },
    ],
    claims: [
      { id: "claim-cac-portal", statement: "CAC business registration is done through its Company Registration Portal (iCRP at icrp.cac.gov.ng), where users hold an account/dashboard.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-CAC-02", "NG-CAC-03"], locator: "iCRP FAQ, login + dashboard references throughout" },
      { id: "claim-cac-reservation", statement: "On the new iCRP, name reservation is automated: choose classification/type, enter the proposed name, check availability, pay; on successful payment the name is approved and an AV Code is issued.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-CAC-03"], locator: "iCRP FAQ, 'How to Reserve a Name on new i-CRP', steps 1-8" },
      { id: "claim-cac-bn-steps", statement: "Business Name registration on iCRP: Register New Business with the AV Code, fill business + proprietor details, upload ID/passport photograph/signature in image format per proprietor, preview, pay via Remita; dashboard statuses are Pending / Queried (modify and resubmit) / Approved (download certificate and status report).", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-CAC-03"], locator: "iCRP FAQ, 'How do I do Business Name Registration on the New i-CRP', steps 1-10 + status table" },
    ],
    failureAdvice: [
      "If your name is unavailable or your reservation is declined, choose a different name and run a fresh reservation — CAC's own older FAQ suggests seeking an accredited agent's advice or making another name search application if in doubt.",
      "If your application is Queried, do not start a new application: open Action → View Query History, fix exactly what was queried, and resubmit from the same application.",
      "If payment succeeds but your status does not update, keep your Remita payment evidence and check the dashboard again before paying twice.",
    ],
    scamWarning: "Register only on icrp.cac.gov.ng and pay only through the portal's payment step. Agents on social media who ask for your portal password, or who promise a certificate without a reservation and AV Code, are not the official route — and never share your OTP with anyone.",
    history: [{ date: "2026-12-03", note: "Draft v1 created by Efe/Temi from the CAC iCRP FAQ retrieved 2026-12-03. CONFLICT recorded on that page (new iCRP flow vs older CRP sections incl. a ₦500 figure) — so NO fee is stated in this guide. Yewande review in docs/EDITORIAL_REVIEW_2026-12-03.md — publication deferred." }],
  },
  {
    slug: "telecom-complaint-escalation", title: "Complain about your network — and escalate to the NCC",
    summary: "Complain to your service provider first and keep the details of that complaint. If your provider does not resolve it to your satisfaction, the Nigerian Communications Commission (NCC) gives you several escalation channels — including its 622 toll-free contact centre, its consumer portal and written complaints to its head or zonal offices.",
    categorySlug: "consumer-telecom", status: "draft", version: 1, jurisdiction: "Nigeria — nationwide (federal)", jurisdictionCode: "NG-FED",
    audience: "Mobile/internet customers whose provider has not resolved a complaint", riskTier: "medium",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: null, durationText: null,
    aliases: ["network complaint", "complain to ncc", "mtn complaint", "airtel complaint", "glo complaint", "network dey chop my data", "data deduction complaint", "airtime deducted", "telecom complaint", "622"],
    steps: [
      { id: "complain-provider-first", text: "Complain to your service provider first — through its customer care helpline or at any of its customer care centres. Write down the date, what you reported, and any ticket or reference the provider gives you; the NCC route assumes you have given your provider the chance to resolve it first.", claimIds: ["claim-ncc-provider-first"] },
      { id: "escalate-622", text: "If your provider does not resolve it satisfactorily, escalate to the NCC through its 622 Toll Free Contact Center.", claimIds: ["claim-ncc-channels"] },
      { id: "escalate-online-written", text: "You can also escalate through the NCC Consumer Portal, or by a written complaint addressed to the Executive Vice Chairman, Nigerian Communications Commission, Plot 423 Aguiyi Ironsi Street, Maitama, Abuja (Attention: Director, Consumer Affairs Bureau), or to an NCC zonal office — Lagos office: 9A Bankole Oki Street, Adjacent Ikoyi Club, Ikoyi, Lagos.", claimIds: ["claim-ncc-channels"] },
      { id: "keep-evidence", text: "Keep your provider complaint details, screenshots of deductions and dates/times of the problem together — you will need to describe the problem and when you first contacted your provider if the NCC investigates.", claimIds: [] },
    ],
    claims: [
      { id: "claim-ncc-provider-first", statement: "A dissatisfied telecom consumer should first complain to their service provider, via its customer care helpline or a customer care centre.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NCC-01"], locator: "NCC Consumer Portal, 'Procedure To File A Complaint', step 1" },
      { id: "claim-ncc-channels", statement: "If the provider does not resolve the complaint satisfactorily, the consumer can seek redress with the NCC via the 622 Toll Free Contact Center, the NCC Consumer Portal, its listed social accounts, or a written complaint to the Executive Vice Chairman at Plot 423 Aguiyi Ironsi Street, Maitama, Abuja (Attn: Director, Consumer Affairs Bureau) or a zonal office.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NCC-01"], locator: "NCC Consumer Portal, 'Procedure To File A Complaint', step 2 + zonal office list" },
    ],
    failureAdvice: [
      "If 622 does not connect, use the consumer portal or a written complaint instead — do not pay any 'agent' to escalate for you.",
      "If the NCC asks for your provider ticket number and you were never given one, say so clearly in your complaint and give the date and channel you used to complain to the provider.",
      "If the problem is a SIM or line you did not authorise, tell your provider immediately as well — treat possible fraud as urgent, not as a routine billing complaint.",
    ],
    scamWarning: "The NCC and your provider will never ask for your PIN, OTP or bank password to 'resolve' a network complaint. Beware of fake 'NCC agent' accounts on social media selling complaint 'fast-track' help.",
    history: [{ date: "2026-12-03", note: "Draft v1 created by Efe/Temi from the NCC Consumer Portal procedure page retrieved 2026-12-03. The fetched procedure page does not state that the Consumer Affairs Bureau is free of charge (that wording sits on a separate NCC FAQ page), so no fee claim is made. Yewande review in docs/EDITORIAL_REVIEW_2026-12-03.md — publication deferred." }],
  },
  {
    slug: "electricity-estimated-billing-complaint", title: "Complain about an estimated electricity bill",
    summary: "Start with your distribution company (DisCo): NERC's procedure says to make a written complaint at your DisCo's nearest Customer Care Unit and keep the acknowledgement. If the DisCo does not resolve it, escalate to the nearest NERC Forum Office, and after that to NERC's head office — but note that your regulator can vary by state, so check the Lagos/state note before you file.",
    categorySlug: "utilities", status: "draft", version: 1, jurisdiction: "Nigeria — DisCo first; regulator varies by state (federal NERC route described; Lagos/state route not confirmed)", jurisdictionCode: "NG-FED",
    audience: "Electricity customers on estimated (unmetered) billing who believe a bill is wrong", riskTier: "medium",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: null, durationText: "NERC states a DisCo is expected to resolve a Customer Care Unit complaint within 15 working days, depending on the complexity of the situation. No timeline is confirmed for the Forum or head-office stages.",
    aliases: ["estimated billing", "crazy bill", "nepa bill too high", "light bill complaint", "disco bill problem", "estimated bill complaint", "no meter bill", "ikeja electric bill", "eko disco bill"],
    steps: [
      { id: "gather-bills", text: "Gather the bill you are disputing, your account/meter details and earlier bills or payment receipts that show your normal usage. Write down exactly why the estimate looks wrong (for example, far above your usual bills or your neighbours' on the same supply).", claimIds: [] },
      { id: "written-complaint-disco", text: "Make a written complaint at your DisCo's nearest Customer Care Unit (CCU) and make sure you receive an acknowledgement of the complaint — NERC says that confirmation may be required if the matter is escalated beyond the CCU.", claimIds: ["claim-nerc-ccu-first"] },
      { id: "wait-disco-window", text: "Give the DisCo its window: NERC says the DisCo is expected to resolve your complaint within 15 working days, depending on the complexity of the situation. Keep the acknowledgement safe while you wait.", claimIds: ["claim-nerc-ccu-first"] },
      { id: "escalate-forum", text: "If you are not satisfied with the CCU's response, contact the nearest NERC Consumer Forum Office — NERC set up Forum Offices to resolve complaints the CCUs have not resolved. If there is no Forum Office near you, NERC says you can use other channels, including a formal letter with supporting documents or email to the Forum Office.", claimIds: ["claim-nerc-forum"] },
      { id: "escalate-head-office", text: "If you are dissatisfied with the Forum's resolution, contact the NERC head office with the details of your complaint; NERC says it will review the complaint, including the processes the DisCo and Forum followed.", claimIds: ["claim-nerc-head-office"] },
      { id: "check-state-regulator", text: "Lagos and state note: do not assume NERC is the regulator for every state or provider. Some states now run their own electricity regulation, so if you are in Lagos (or another state with its own regulator), confirm whether your escalation now sits with the state regulator or with NERC before you file. HowDoI has NOT confirmed the current Lagos route in this draft — that check is outstanding and is one reason this guide is unpublished.", claimIds: [] },
    ],
    claims: [
      { id: "claim-nerc-ccu-first", statement: "A customer with an electricity complaint is required to make a written complaint at their DisCo's nearest Customer Care Unit and receive an acknowledgement; the DisCo is expected to resolve the complaint within 15 working days depending on complexity.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NERC-01"], locator: "NERC FAQ, 'Complaints and redress procedure', first Q&A" },
      { id: "claim-nerc-forum", statement: "A customer dissatisfied with the CCU response should contact the nearest NERC Consumer Forum Office; where no Forum Office is nearby, formal letter with supporting documents or email channels are available.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NERC-01"], locator: "NERC FAQ, first Q&A + 'Why is there no NERC Forum Office in my area or state?'" },
      { id: "claim-nerc-head-office", statement: "A customer dissatisfied with the Forum resolution can contact the NERC head office, which reviews the complaint including the processes followed by the DisCo and Forum.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NERC-01"], locator: "NERC FAQ, first Q&A, final paragraph" },
    ],
    failureAdvice: [
      "If the DisCo refuses to give you an acknowledgement, note the date, office and officer's name, and include that in your Forum escalation — the paper trail is your evidence.",
      "If you are threatened with disconnection over a bill you have formally disputed, say so in writing in your escalation and keep copies of everything; do not rely on a verbal promise.",
      "If your problem is a faulty meter rather than an estimate, say that explicitly — NERC's page treats tampering/fault reports through DisCo service centres, which is a different route from a billing dispute.",
    ],
    scamWarning: "Never pay a 'NEPA agent' or anyone who promises to cancel or reduce your bill for cash, and never let an unofficial person 'fix' your meter or bypass supply — tampering is dangerous and NERC directs tampering reports to the DisCo. Pay bills only through your DisCo's official channels.",
    history: [{ date: "2026-12-03", note: "Draft v1 created by Efe/Temi from the NERC complaints FAQ retrieved 2026-12-03. Replaces nothing — the older electricity preview fixture remains separate. State-regulator variance (Lagos first) is flagged inside the guide and is UNRESOLVED. Yewande review in docs/EDITORIAL_REVIEW_2026-12-03.md — publication deferred." }],
  },
  {
    slug: "verify-a-stockbroker-ngx", title: "Investing basics: check a stockbroker is registered (SEC & NGX)",
    summary: "Before you send money to anyone who offers to buy shares or 'invest' for you, check them twice: the SEC's Find a Registered Operator page lets you verify a capital market operator's credentials, scope of services and registration status, and NGX publishes the status of its Trading License Holders. This guide is education only — it is not investment advice, and registration never guarantees returns.",
    categorySlug: "investing-basics", status: "draft", version: 1, jurisdiction: "Nigeria — nationwide (federal)", jurisdictionCode: "NG-FED",
    audience: "Beginners considering investing through a broker or investment platform", riskTier: "high",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: null, durationText: null,
    aliases: ["verify stockbroker", "check broker is registered", "ngx investing basics", "how to buy shares nigeria", "is this broker legit", "sec registered broker", "stockbroker don chop my money", "check investment platform", "trading license holder"],
    steps: [
      { id: "get-registered-name", text: "Get the firm's exact registered company name — not an app nickname, a social-media handle or a promoter's personal name. Verification only works against the registered name, and a mismatch is itself a warning sign.", claimIds: [] },
      { id: "check-sec-register", text: "Open the SEC's Find a Registered Operator page (sec.gov.ng) and search for the firm. The SEC says you can verify an operator's credentials, view their scope of services and confirm their registration status there — check that the registered function (for example broker, fund manager or investment adviser) matches what the firm is offering you.", claimIds: ["claim-sec-register"] },
      { id: "check-ngx-status", text: "For anyone who will trade shares on the Nigerian Exchange for you, also check NGX's Status of Trading License Holders list and confirm the firm is shown as Active — not Inactive, reclassified to sub-broker, resigned, or deregistered by the SEC.", claimIds: ["claim-ngx-tlh-status"] },
      { id: "do-due-diligence", text: "Even if both checks pass, do your own due diligence before investing: the SEC itself says investors should still conduct their own due diligence and consult qualified professionals before making investment decisions. Registration is a licence check, not a promise that an investment is safe or will make money.", claimIds: ["claim-sec-due-diligence"] },
      { id: "learn-basics-first", text: "If you are new to this: shares bought through a broker are holdings in listed companies, their prices go up and down, and you can lose money. Start by learning how the market works from the regulators' own investor-education material, and never invest money you cannot afford to lose on the word of a promoter.", claimIds: [] },
    ],
    claims: [
      { id: "claim-sec-register", statement: "On the SEC's Find a Registered Operator page, investors can verify a capital market operator's credentials, view their scope of services and confirm their registration status; all CMOs in Nigeria are regulated and supervised by the SEC.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-SEC-01"], locator: "SEC 'Find a Registered Operator' page, introductory text (fetched 2026-12-03)" },
      { id: "claim-sec-due-diligence", statement: "The SEC notes that investors should still conduct their own due diligence and consult qualified professionals before making any investment decisions.", kind: "safety", evidenceStatus: "needs_review", sourceCodes: ["NG-SEC-01"], locator: "SEC 'Find a Registered Operator' page, 'Please Note' section" },
      { id: "claim-ngx-tlh-status", statement: "NGX publishes a Status of Trading License Holders list (page last updated 16 November 2026) categorising firms, including active, inactive, reclassified, resigned and deregistered-by-SEC statuses in the underlying list.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NGX-01"], locator: "NGX download page, 'Status of Trading License Holders as at 16 November 2026'" },
    ],
    failureAdvice: [
      "If the firm does not appear on the SEC register, stop: do not send money, and ask the firm — in writing — for its registered name and SEC registration details. An empty search is a reason to pause and verify directly with the SEC, not a detail to ignore.",
      "If the SEC function does not match the offer (for example, a firm registered for one service selling you another), treat the offer as unverified and walk away until the SEC confirms the scope.",
      "If you have already sent money and suspect fraud, gather every receipt, chat and account detail and report it to the SEC and to your bank promptly; HowDoI cannot recover money for you.",
    ],
    scamWarning: "Guaranteed or 'double your money' returns, pressure to transfer immediately, and requests to pay into a personal account are classic investment-scam signs. SEC registration never guarantees returns, and no real broker recruits investors through WhatsApp broadcasts promising fixed profits.",
    history: [{ date: "2026-12-03", note: "Draft v1 created by Efe/Temi from SEC + NGX primary pages retrieved 2026-12-03. EDUCATION ONLY — no investment advice, no product names, no return figures. High-risk tier: Yewande review in docs/EDITORIAL_REVIEW_2026-12-03.md defers publication pending a qualified finance reviewer." }],
  },
  {
    slug: "government-loans-and-support-for-small-business", title: "Government loans and support for a small business",
    summary: "Real government support for small businesses exists — the Bank of Industry lends through its MyBOI Portal, the CBN runs intervention programmes for MSMEs, SMEDAN runs support programmes, and in Lagos the LSETF lends to Lagos-resident business owners — but every genuine scheme is applied for only on the institution's own official portal, and none of them asks you to pay an agent or a 'processing fee' to a personal account. If a business is not yet registered, start with the CAC business name guide on this site first.",
    categorySlug: "business", status: "draft", version: 1, jurisdiction: "Nigeria — federal schemes (BOI, CBN, SMEDAN) + Lagos State scheme (LSETF)", jurisdictionCode: "NG-FED",
    audience: "Owners of micro, small and medium businesses looking for government credit or support", riskTier: "high",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: null, durationText: null,
    aliases: ["government loan for business", "fg loan", "federal government grant", "boi loan", "smedan", "lsetf loan", "business loan nigeria", "money for my business", "government money for business", "msme loan", "intervention fund", "fg grant for business"],
    steps: [
      { id: "register-business-first", text: "Get your business in order first: the Lagos scheme below requires valid CAC documents for its SME loan, and federal lenders will ask about your business. If you have not registered yet, follow this site's guide 'Register a business name with CAC' (cac-business-name-registration) before you apply anywhere.", claimIds: ["claim-lsetf-requirements"] },
      { id: "lagos-lsetf", text: "In Lagos: the Lagos State Employment Trust Fund (LSETF) runs an MSME Loan Programme for business owners operating and resident in Lagos State. Its page states a Micro Enterprise Loan of N50,000-N500,000 over 12 months and an SME Loan of N500,000-N5,000,000 over 24-36 months, both at 9% interest per annum with 5% equity. Requirements listed include a LASRRA ID, an LIRS Tax ID, a valid government-issued ID card, your BVN, passport photographs and 6 months of bank statements, and the business must have existed for at least one year (the SME loan also requires valid CAC documents). Apply only through the Apply link on LSETF's own programme page. This is a Lagos scheme and it differs by state: other states run their own support funds and schemes with their own rules, so if your business is outside Lagos, check your own state's equivalent rather than assuming LSETF's amounts or terms apply to you.", claimIds: ["claim-lsetf-programme", "claim-lsetf-requirements"] },
      { id: "federal-boi", text: "Nationwide: the Bank of Industry (BOI) is Nigeria's development finance institution for large, medium and small enterprises. BOI says applications for all its facilities are made and tracked through its MyBOI Portal, announced on BOI's own homepage (boi.ng). Start from BOI's homepage and follow its own link to the portal — do not use a portal link sent to you by a stranger.", claimIds: ["claim-boi-portal"] },
      { id: "federal-cbn-smedan", text: "Also know the landscape, without expecting a form to fill today: the Central Bank of Nigeria lists its key MSME intervention programmes — MSMEDF, AGSMEIS, CIFI, TCF, NYIF, YEDP and TIES — as designed to channel low-cost financing to women and youth entrepreneurs, but CBN's page gives no eligibility list and no application route, so treat any 'CBN loan application link' sent to you as unverified until CBN itself publishes one. SMEDAN's Select Programme supports Nigerian citizens who own or manage MSMEs with capacity building, market access, networking and funding opportunities; SMEDAN announces how to apply through its own official channels — it is a support programme, not a loan you apply for on a random website.", claimIds: ["claim-cbn-programmes", "claim-smedan-ssp"] },
      { id: "verify-before-applying", text: "Before you apply to ANY scheme, confirm it yourself: type the institution's official address yourself (boi.ng, cbn.gov.ng, smedan.gov.ng, lsetf.ng) instead of tapping a forwarded link; check the scheme is described on that official site; and stop if anyone asks for a fee, your BVN, or your bank OTP outside the institution's own portal.", claimIds: [] },
    ],
    claims: [
      { id: "claim-lsetf-programme", statement: "LSETF's MSME Loan Programme offers Lagos-resident business owners a Micro Enterprise Loan (N50,000-N500,000, 12 months) and an SME Loan (N500,000-N5,000,000, 24-36 months) at 9% interest per annum with 5% equity.", kind: "fact", evidenceStatus: "needs_review", sourceCodes: ["NG-LSETF-01"], locator: "LSETF MSME Loan Programme page, Micro + SME sections (fetched 2026-12-03)" },
      { id: "claim-lsetf-requirements", statement: "LSETF lists as requirements: LASRRA ID (spelled 'LASSRA' on the page), LIRS Tax ID, valid government-issued ID, BVN, passport photographs, 6 months bank statement, business in existence at least one year; SME loan additionally requires valid CAC documents and business registered with CAC and operational at least a year.", kind: "requirement", evidenceStatus: "needs_review", sourceCodes: ["NG-LSETF-01"], locator: "LSETF MSME Loan Programme page, REQUIREMENTS lists" },
      { id: "claim-boi-portal", statement: "BOI is Nigeria's oldest and largest development finance institution serving large, medium and small enterprises, and its MyBOI Portal is where applicants apply for, track and manage applications for all BOI facilities.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-BOI-01"], locator: "BOI homepage, 'MyBOI Portal NOW LIVE' announcement (fetched 2026-12-03)" },
      { id: "claim-cbn-programmes", statement: "CBN lists MSMEDF, AGSMEIS, CIFI, TCF, NYIF, YEDP and TIES as its key MSME intervention programmes, designed to channel low-cost financing to women and youth entrepreneurs; the page states no eligibility criteria and no application route.", kind: "fact", evidenceStatus: "needs_review", sourceCodes: ["NG-CBN-03"], locator: "CBN MSMEs page (fetched 2026-12-03)" },
      { id: "claim-smedan-ssp", statement: "SMEDAN's Select Programme is open to eligible Nigerian citizens who own or manage MSMEs and provides capacity building, market access, networking and funding opportunities; application details are provided through official SMEDAN channels/portals as announced.", kind: "eligibility", evidenceStatus: "needs_review", sourceCodes: ["NG-SMEDAN-01"], locator: "SMEDAN Select Programme page (fetched 2026-12-03)" },
    ],
    failureAdvice: [
      "If a scheme's page does not mention how to apply, do not hunt for a 'secret' application link — genuine schemes announce applications on the institution's own site and channels.",
      "If your LSETF application stalls, use the contact routes on lsetf.ng itself; HowDoI cannot check an application for you.",
      "If you already paid an 'agent' for a government grant or loan, stop paying, keep every receipt and chat, and report it to your bank and the police — see this site's scam guidance; recovery is not guaranteed.",
    ],
    scamWarning: "CRITICAL: fake 'Federal Government grant' scams are everywhere. No genuine BOI, CBN, SMEDAN or LSETF scheme asks you to pay a processing or 'unlocking' fee to a personal account, buy a form from an agent, or send your BVN, PIN or OTP by WhatsApp. If a message says 'FG is sharing money, pay small fee to claim yours', it is a scam — genuine schemes are announced on the institution's own .gov.ng or official site and applied for there only.",
    history: [{ date: "2026-12-03", note: "Draft v1 (Business & Money Essentials wave) by Efe/Temi from BOI, CBN, SMEDAN and LSETF primary pages retrieved 2026-12-03. No application fee stated anywhere (costOfficial null): no fetched primary page states an application fee. BOI eligibility/steps NOT stated — BOI homepage carries none. Linked to the CAC business-name draft. Yewande review in docs/EDITORIAL_REVIEW_2026-12-03_BUSINESS_WAVE.md — publication deferred (high-risk finance)." }],
  },
  {
    slug: "get-your-tax-id", title: "Get your Tax ID (NRS and Lagos LIRS)",
    summary: "Under the 2025 tax reform, the federal tax authority is the Nigeria Revenue Service (NRS) — formerly called FIRS — and most people and businesses already have a Tax ID: NRS says it is generated automatically when you register with NIMC (as an individual) or when a business is incorporated with the CAC, and you retrieve it on NRS's Tax ID portal. In Lagos you may also need a separate LIRS PayerID, created on LIRS's e-Tax portal.",
    categorySlug: "business", status: "draft", version: 1, jurisdiction: "Nigeria — federal (NRS) + Lagos State (LIRS)", jurisdictionCode: "NG-FED",
    audience: "Individuals and businesses who need a Tax ID / TIN for banking, contracts or compliance", riskTier: "high",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: null, durationText: null,
    aliases: ["tin", "tax id", "tax identification number", "get tin", "how to get my tin", "nrs tax", "firs tin", "taxpro max", "rev360", "lirs payer id", "tax id for my business", "i need tin number"],
    steps: [
      { id: "know-the-names", text: "Know the current names first: the federal tax authority is now the Nigeria Revenue Service (NRS) — formerly called FIRS — and its taxpayer platform is called Rev360 (it replaced the old portal formerly called TaxPro Max; if you had a TaxPro Max account, NRS says your records are migrated and new login details are sent to your email — you do not register again). The old Joint Tax Board is now the Joint Revenue Board (JRB). Lagos State's tax authority is still the Lagos Internal Revenue Service (LIRS).", claimIds: ["claim-nrs-rev360"] },
      { id: "individual-tax-id", text: "As an individual: your Tax ID is automatically generated when you register with NIMC. To retrieve it, go to NRS's Tax ID portal (taxid.nrs.gov.ng — type the address yourself), select Individual, and provide your NIN or NINAuth Share Code. Never type your NIN into this site — HowDoI never asks for it.", claimIds: ["claim-nrs-taxid-individual"] },
      { id: "corporate-tax-id", text: "For a company or registered business: your Tax ID is automatically generated when the entity is incorporated/registered with the CAC. Retrieve it on the same Tax ID portal: select Corporate, choose your organisation type, enter your BN/RC/IT number and click Retrieve Tax ID.", claimIds: ["claim-nrs-taxid-corporate"] },
      { id: "rev360-after", text: "After you have your Tax ID, federal filing and payments run through Rev360, which NRS describes as its unified digital tax platform for VAT, WHT, CIT and other federal taxes. Access it only through the official NRS site (nrs.gov.ng).", claimIds: ["claim-nrs-rev360"] },
      { id: "lagos-lirs-payerid", text: "In Lagos, you may also need an LIRS PayerID for state taxes. As an individual: log on to LIRS e-Tax (e-Tax.lirs.net), click New User Sign Up, enter your BVN and date of birth, complete the form and submit — LIRS says your Tax PayerID is created and sent to you by email and SMS. As a company: on e-Tax choose Create New Tax ID, pick Corporate, enter your CAC registration number and proceed with the company details — a Director's Tax PayerID is needed to complete the corporate registration. LIRS is the Lagos example, not the national answer: every state has its own internal revenue service for state taxes, and names, portals and requirements differ by state — if you are not in Lagos, use your own state's revenue service instead of LIRS.", claimIds: ["claim-lirs-individual", "claim-lirs-corporate"] },
    ],
    claims: [
      { id: "claim-nrs-rev360", statement: "Rev360 is the Nigeria Revenue Service's new tax administration platform, designed to replace TaxPro Max as the unified NRS digital platform (TaxPro Max may run concurrently during transition); existing taxpayers' records are migrated with new login details sent to their existing email — no re-registration; Rev360 supports self-filing and payment for VAT, WHT, CIT and other federal taxes.", kind: "fact", evidenceStatus: "needs_review", sourceCodes: ["NG-NRS-01"], locator: "NRS Rev360 FAQ PDF, Q1-Q10 + VAT/WHT/CIT filing Q&A (fetched 2026-12-03)" },
      { id: "claim-nrs-taxid-individual", statement: "An individual's Tax ID is automatically generated when they register with NIMC; it is retrieved at taxid.nrs.gov.ng by selecting Individual and providing the NIN or NINAuth Share Code.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NRS-01", "NG-NRS-02"], locator: "NRS Rev360 FAQ PDF, 'How is a Tax ID generated? (Individual)'; NRS Get-a-Tax-ID page" },
      { id: "claim-nrs-taxid-corporate", statement: "A company's Tax ID is automatically generated when a new entity is incorporated with the CAC; retrieval is at taxid.nrs.gov.ng — select Corporate, choose organisation type, enter BN/RC/IT number, click Retrieve Tax ID.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NRS-01", "NG-NRS-02"], locator: "NRS Rev360 FAQ PDF, 'How is a Tax ID generated? Corporate (Companies)'" },
      { id: "claim-lirs-individual", statement: "LIRS individual PayerID creation: log on to e-Tax.lirs.net, click New User Sign Up, enter BVN and date of birth, complete and submit the form; the Tax PayerID is created and sent by email and SMS.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-LIRS-01"], locator: "LIRS FAQ, 'How to create an Individual Taxpayer ID in Lagos State'" },
      { id: "claim-lirs-corporate", statement: "LIRS corporate Tax PayerID creation: on e-Tax choose Create New Tax ID, pick Corporate, enter the CAC Reg No., proceed and enter company name, email, phone, address, LGA/LCDA, preferred tax station and business type; a Director's Tax PayerID is needed to complete the registration.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-LIRS-01"], locator: "LIRS FAQ, 'How to create a Corporate Tax PayerID in Lagos State'" },
    ],
    failureAdvice: [
      "If the Tax ID portal finds no record for you, do not register a second identity — check the NIN or CAC number you entered, then use NRS's eService Helpdesk via nrs.gov.ng for guidance.",
      "If you were migrated from TaxPro Max and have no Rev360 login, check the email address your old account used (including spam) before creating anything new — NRS says new credentials are sent there.",
      "If your LIRS PayerID email/SMS does not arrive, log back into e-Tax and confirm the email and phone number you submitted before starting a duplicate registration.",
    ],
    scamWarning: "Fake TIN portals exist to harvest NIN and BVN. Type taxid.nrs.gov.ng and e-Tax.lirs.net yourself, check the address ends in the official domain, and never enter your NIN or BVN on a page a stranger sent you by WhatsApp. NRS and LIRS staff will never ask for your bank PIN or OTP.",
    history: [{ date: "2026-12-03", note: "Draft v1 (Business & Money Essentials wave) by Efe/Temi, incorporating the OWNER CORRECTION of 2026-12-03: the federal authority is the Nigeria Revenue Service (NRS, formerly FIRS) and the current platform is Rev360 (formerly TaxPro Max) — both verified on NRS's own site (nrs.gov.ng Rev360 FAQ PDF + service pages, fetched 2026-12-03). 'FIRS' and 'TaxPro Max' appear only as 'formerly called' recognition lines and search aliases, never as current names. Joint Tax Board is now the Joint Revenue Board (JRB) under the Joint Revenue Board (Establishment) Act 2025. LIRS name verified UNCHANGED on LIRS's own FAQ. NO fee stated (costOfficial null): no fetched NRS/LIRS page states a fee for Tax ID or PayerID creation, so neither a fee nor 'free' is claimed. Yewande review in docs/EDITORIAL_REVIEW_2026-12-03_BUSINESS_WAVE.md — publication deferred (high-risk tax)." }],
  },
  {
    slug: "nin-id-card-after-enrolment", title: "Get your NIN ID card after enrolment",
    summary: "NIMC's mandate includes issuing a National e-ID Card (also called the Smart General Multi-Purpose Card) after enrolment — but the only NIMC document HowDoI could fetch that explains the card is its January 2019 FAQ, and no current NIMC page we retrieved explains how to get the card today. This guide tells you exactly what that 2019 document says, clearly dated, and warns you about touts selling 'NIN cards' — if you have not enrolled yet, start with this site's NIN enrolment guide.",
    categorySlug: "identity-documents", status: "draft", version: 1, jurisdiction: "Nigeria — nationwide (federal)", jurisdictionCode: "NG-FED",
    audience: "People who already have a NIN and want the physical/digital ID card", riskTier: "high",
    author: "Efe (research) / Temi (writing) — HowDoI editorial desk", reviewer: null, humanReviewedAt: null, retrievedAt: "2026-12-03", reviewDueAt: null,
    costOfficial: null, durationText: null,
    aliases: ["nin card", "nin id card", "national id card", "collect my nin card", "plastic nin card", "gmpc", "e-id card", "nin card never come", "where is my nin card"],
    steps: [
      { id: "enrol-first", text: "You need a NIN first: the card follows enrolment. If you have never enrolled, follow this site's guide 'Enrol for your NIN for the first time' (nin-first-enrolment) — enrolment itself is free.", claimIds: [] },
      { id: "what-nimc-2019-says", text: "What NIMC's January 2019 FAQ says (DATED — this is the newest card guidance HowDoI could retrieve from NIMC, and today's process is NOT confirmed): after enrolment NIMC issues a National e-ID Card, also called a Smart General Multi-Purpose Card (GMPC); the card is given to persons aged 16 and above; your NIN is stored on the card's chip and is NOT printed on the face of the card; and the FAQ said the card was 'free at first issuance for now', with replacement or renewal attracting a fee (no amount stated).", claimIds: ["claim-nimc-card-2019"] },
      { id: "pickup-2019", text: "The same 2019 FAQ said you pick the card up at the enrolment centre where you enrolled, after receiving a text message, and pointed to a card-status page (touch.nimc.gov.ng). HowDoI has NOT confirmed that this pickup process or that status page is still how it works — do not rely on them as current; check NIMC's current site (nimc.gov.ng) or ask at an enrolment centre before travelling.", claimIds: ["claim-nimc-card-pickup-2019"] },
      { id: "nin-still-works", text: "While you wait for any card: the 2019 FAQ confirms your NIN itself is your unique identifier and can be verified through NIMC's verification services even without the physical card — the card is not what makes your NIN valid.", claimIds: ["claim-nimc-nin-without-card"] },
    ],
    claims: [
      { id: "claim-nimc-card-2019", statement: "NIMC's mandate includes issuing, after enrolment, a National e-ID Card (Smart General Multi-Purpose Card, GMPC) holding the holder's information/biometrics encrypted on a chip, with photo and signature; the card is given to persons 16+; the NIN is NOT printed on the face of the card; per the January 2019 FAQ the card was free at first issuance 'for now', with replacement/renewal attracting a fee (amount not stated).", kind: "fact", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-04"], locator: "NIMC FAQs v2.0 (Jan 2019), Section 1 mandate + Section 4 Q1-Q5" },
      { id: "claim-nimc-card-pickup-2019", statement: "Per the January 2019 FAQ, the e-ID card is picked up at the enrolment centre where the person enrolled, after an SMS notification, with card status checkable via touch.nimc.gov.ng — 2019 process, NOT confirmed as current.", kind: "procedure", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-04"], locator: "NIMC FAQs v2.0 (Jan 2019), Section 4 Q4" },
      { id: "claim-nimc-nin-without-card", statement: "A person with a NIN but no card can still be identified: the NIN is the unique identifier and can be verified using NIMC Verification Services (NVS).", kind: "fact", evidenceStatus: "needs_review", sourceCodes: ["NG-NIMC-04"], locator: "NIMC FAQs v2.0 (Jan 2019), Section 4 Q2" },
    ],
    failureAdvice: [
      "If an enrolment centre cannot tell you how card issuance works today, ask them to point you to the current instruction on nimc.gov.ng — and please treat any different process an agent describes as unverified until NIMC publishes it.",
      "If you enrolled years ago and never received a card, you are not alone and your NIN is still valid — do not re-enrol; a second enrolment does not produce a card faster.",
      "If a centre or agent quotes you a price for the card, ask for the official NIMC page or notice that states it — the only NIMC document retrieved states no amount.",
    ],
    scamWarning: "Beware of touts and social-media sellers offering to 'print your NIN plastic card' for a fee: NIMC's own document describes an official chip card issued by NIMC, and a laminated printout from a business centre is not it. Never send your NIN, BVN or OTP to anyone offering card 'fast-track' help.",
    history: [{ date: "2026-12-03", note: "Draft v1 (Business & Money Essentials wave) by Efe/Temi. HONESTY NOTE: the only NIMC source retrieved that covers the card is the January 2019 FAQ (NG-NIMC-04); no current NIMC page fetched explains today's card process, so the guide dates every card claim to 2019 and states the current process is NOT CONFIRMED rather than guessing. Extends/links the nin-first-enrolment draft. Yewande review in docs/EDITORIAL_REVIEW_2026-12-03_BUSINESS_WAVE.md — publication deferred (high-risk identity; dated evidence)." }],
  },
];
export const publishedGuides = () => GUIDES.filter((g) => g.status === "published-test");
export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const sourceByCode = (code: string) => SOURCES.find((s) => s.registryCode === code);
export const STATES = ["Nationwide (federal)", "Lagos", "Abuja FCT", "Kano", "Rivers", "Oyo", "Enugu", "Kaduna", "Anambra", "Delta", "Edo", "Borno", "Kwara", "Osun", "Ondo", "Imo", "Abia", "Plateau", "Benue", "Niger", "Ogun", "Ekiti", "Cross River", "Akwa Ibom", "Bayelsa", "Ebonyi", "Gombe", "Jigawa", "Katsina", "Kebbi", "Kogi", "Nasarawa", "Sokoto", "Taraba", "Yobe", "Zamfara", "Bauchi", "Adamawa"];

// ---------------------------------------------------------------------------
// ALL-STATES REGISTRY (owner instruction 2026-12-03: all 36 states + FCT are
// in scope — Lagos first in DEPTH, no state out of scope).
// STATES above is the visitor-facing name list for the search filter.
// STATE_REGISTRY below is the structured state dimension: adding coverage for
// a state means FILLING its verified slots — never restructuring, and never
// copying another state's facts into it.
// Slot discipline (Efe/Sule/Yewande): `institutionName` and `url` stay null
// until a primary source for THAT state has been retrieved; specific names
// and URLs are never invented or borrowed from Lagos. Every slot starts as
// needs_review so coverage gaps are VISIBLE, not silently missing.
export type GeoRegion = "North Central" | "North East" | "North West" | "South East" | "South South" | "South West";
export type StateCoverage = "in_progress" | "not_started";
export type StateSlotKind = "revenue_service" | "electricity" | "state_schemes" | "tenancy_local_services" | "business_support";
export interface StateInstitutionSlot { kind: StateSlotKind; label: string; institutionName: string | null; url: string | null; sourceCode: string | null; status: "needs_review" | "source_retrieved"; }
export interface StateRec { name: string; code: string; region: GeoRegion; wave: number; coverage: StateCoverage; slots: StateInstitutionSlot[]; }
const emptySlots = (): StateInstitutionSlot[] => ([
  { kind: "revenue_service", label: "State internal revenue service (state tax / payer ID)", institutionName: null, url: null, sourceCode: null, status: "needs_review" },
  { kind: "electricity", label: "Electricity regulator / DisCo variance for this state", institutionName: null, url: null, sourceCode: null, status: "needs_review" },
  { kind: "state_schemes", label: "State support schemes (credit, grants, empowerment) — genuine schemes only", institutionName: null, url: null, sourceCode: null, status: "needs_review" },
  { kind: "tenancy_local_services", label: "Tenancy and local services (state law / state agencies)", institutionName: null, url: null, sourceCode: null, status: "needs_review" },
  { kind: "business_support", label: "State business support / investment promotion", institutionName: null, url: null, sourceCode: null, status: "needs_review" },
]);
const stateRec = (name: string, code: string, region: GeoRegion, wave: number, coverage: StateCoverage = "not_started"): StateRec => ({ name, code, region, wave, coverage, slots: emptySlots() });
export const STATE_REGISTRY: StateRec[] = [
  stateRec("Abia", "NG-AB", "South East", 3),
  stateRec("Adamawa", "NG-AD", "North East", 6),
  stateRec("Akwa Ibom", "NG-AK", "South South", 3),
  stateRec("Anambra", "NG-AN", "South East", 3),
  stateRec("Bauchi", "NG-BA", "North East", 6),
  stateRec("Bayelsa", "NG-BY", "South South", 3),
  stateRec("Benue", "NG-BE", "North Central", 4),
  stateRec("Borno", "NG-BO", "North East", 6),
  stateRec("Cross River", "NG-CR", "South South", 3),
  stateRec("Delta", "NG-DE", "South South", 3),
  stateRec("Ebonyi", "NG-EB", "South East", 3),
  stateRec("Edo", "NG-ED", "South South", 3),
  stateRec("Ekiti", "NG-EK", "South West", 2),
  stateRec("Enugu", "NG-EN", "South East", 3),
  stateRec("FCT — Abuja", "NG-FC", "North Central", 2),
  stateRec("Gombe", "NG-GO", "North East", 6),
  stateRec("Imo", "NG-IM", "South East", 3),
  stateRec("Jigawa", "NG-JI", "North West", 5),
  stateRec("Kaduna", "NG-KD", "North West", 5),
  stateRec("Kano", "NG-KN", "North West", 5),
  stateRec("Katsina", "NG-KT", "North West", 5),
  stateRec("Kebbi", "NG-KE", "North West", 5),
  stateRec("Kogi", "NG-KO", "North Central", 4),
  stateRec("Kwara", "NG-KW", "North Central", 4),
  { ...stateRec("Lagos", "NG-LA", "South West", 1, "in_progress"), slots: [
    { kind: "revenue_service", label: "State internal revenue service (state tax / payer ID)", institutionName: "Lagos Internal Revenue Service (LIRS)", url: null, sourceCode: "NG-LIRS-01", status: "source_retrieved" },
    { kind: "electricity", label: "Electricity regulator / DisCo variance for this state", institutionName: null, url: null, sourceCode: null, status: "needs_review" },
    { kind: "state_schemes", label: "State support schemes (credit, grants, empowerment) — genuine schemes only", institutionName: "Lagos State Employment Trust Fund (LSETF)", url: null, sourceCode: "NG-LSETF-01", status: "source_retrieved" },
    { kind: "tenancy_local_services", label: "Tenancy and local services (state law / state agencies)", institutionName: null, url: null, sourceCode: null, status: "needs_review" },
    { kind: "business_support", label: "State business support / investment promotion", institutionName: null, url: null, sourceCode: null, status: "needs_review" },
  ] },
  stateRec("Nasarawa", "NG-NA", "North Central", 4),
  stateRec("Niger", "NG-NI", "North Central", 4),
  stateRec("Ogun", "NG-OG", "South West", 2),
  stateRec("Ondo", "NG-ON", "South West", 2),
  stateRec("Osun", "NG-OS", "South West", 2),
  stateRec("Oyo", "NG-OY", "South West", 2),
  stateRec("Plateau", "NG-PL", "North Central", 4),
  stateRec("Rivers", "NG-RI", "South South", 3),
  stateRec("Sokoto", "NG-SO", "North West", 5),
  stateRec("Taraba", "NG-TA", "North East", 6),
  stateRec("Yobe", "NG-YO", "North East", 6),
  stateRec("Zamfara", "NG-ZA", "North West", 5),
];
export const stateByCode = (code: string) => STATE_REGISTRY.find((s) => s.code === code);
export const statesInWave = (wave: number) => STATE_REGISTRY.filter((s) => s.wave === wave);


// ---------------------------------------------------------------------------
// Tool pick-lists — SINGLE SOURCE OF TRUTH for the letter tools.
// Complaint-type (situation) options, resolution options and institution
// suggestions live HERE, in the data layer, never hard-coded in template
// definitions or UI components. To update a tool's pick-list, edit this
// section (with editorial review) — every tool updates automatically.
// Institution suggestions are pick-or-type: the visitor can always type an
// institution that is not listed, so a missing name never blocks a letter.
export interface ToolPickList { situations: { value: string; label: string }[]; resolutions: { value: string; label: string }[]; }
export const TOOL_PICK_LISTS: Record<string, ToolPickList> = {
  "failed-transfer-letter": {
    situations: [
      { value: "not-received", label: "Debited, but the person never received it" },
      { value: "pending", label: "Debited and still showing pending" },
      { value: "reversed-part", label: "Part was reversed, part is still missing" },
    ],
    resolutions: [
    { value: "reverse", label: "Reverse the money back to my account" },
    { value: "complete", label: "Complete the transfer to the beneficiary" },
    { value: "explain", label: "Investigate and explain what happened, with a tracking reference" },
  ],
  },
  "electricity-billing-letter": {
    situations: [
      { value: "estimated", label: "It is an estimated bill, far above my normal use" },
      { value: "no-supply", label: "I was billed for a period with little or no supply" },
      { value: "wrong-meter", label: "The reading / meter details on the bill are wrong" },
    ],
    resolutions: [
    { value: "recalculate", label: "Recalculate the bill from my actual usage / meter reading" },
    { value: "adjust", label: "Adjust my account and remove the incorrect charge" },
    { value: "explain", label: "Explain in writing how this bill was calculated" },
  ],
  },
  "telecom-complaint-letter": {
    situations: [
      { value: "data", label: "Data or airtime is finishing far too fast / being deducted" },
      { value: "billing", label: "I was charged for a service I did not subscribe to" },
      { value: "service", label: "Poor or no service for days" },
      { value: "sim", label: "SIM / line problem the provider has not fixed" },
    ],
    resolutions: [
    { value: "refund", label: "Refund the charges taken from my line" },
    { value: "fix", label: "Fix the problem and confirm when it is fixed" },
    { value: "explain", label: "Explain the charges / usage in writing" },
  ],
  },
  "unauthorised-debit-letter": {
    situations: [
      { value: "unknown", label: "I do not recognise this debit at all" },
      { value: "duplicate", label: "I was charged twice for one transaction" },
      { value: "cancelled", label: "A subscription/payment I cancelled still debited me" },
    ],
    resolutions: [
    { value: "reverse", label: "Investigate and reverse the debit if it was not authorised" },
    { value: "explain", label: "Investigate and tell me in writing who took the money and why" },
  ],
  },
  "consumer-refund-letter": {
    situations: [
      { value: "defective", label: "The item is defective / stopped working" },
      { value: "not-delivered", label: "I paid but the item/service was never delivered" },
      { value: "different", label: "What I received is different from what was advertised" },
    ],
    resolutions: [
    { value: "refund", label: "Refund the full amount I paid" },
    { value: "replace", label: "Replace the item with a working one" },
    { value: "repair", label: "Repair the item properly at no cost to me" },
  ],
  },
  "general-request-letter": {
    situations: [
      { value: "request", label: "I am requesting a service, document or action" },
      { value: "complaint", label: "I am making a complaint" },
      { value: "followup", label: "I am following up on an earlier application or complaint" },
    ],
    resolutions: [
    { value: "act", label: "Attend to my request and tell me the next step" },
    { value: "respond", label: "Give me a written response I can rely on" },
  ],
  },
};
export const INSTITUTION_GROUPS: Record<string, string[]> = {
  banks: ["Access Bank", "Ecobank Nigeria", "Fidelity Bank", "First Bank of Nigeria", "First City Monument Bank (FCMB)", "Globus Bank", "Guaranty Trust Bank (GTBank)", "Jaiz Bank", "Keystone Bank", "Kuda Bank", "Moniepoint MFB", "OPay", "PalmPay", "Polaris Bank", "Providus Bank", "Stanbic IBTC Bank", "Standard Chartered Bank Nigeria", "Sterling Bank", "Titan Trust Bank", "Union Bank of Nigeria", "United Bank for Africa (UBA)", "Unity Bank", "Wema Bank", "Zenith Bank"],
  discos: ["Abuja Electricity Distribution Company (AEDC)", "Benin Electricity Distribution Company (BEDC)", "Eko Electricity Distribution Company (EKEDP)", "Enugu Electricity Distribution Company (EEDC)", "Ibadan Electricity Distribution Company (IBEDC)", "Ikeja Electric (IE)", "Jos Electricity Distribution Company (JEDC)", "Kaduna Electric", "Kano Electricity Distribution Company (KEDCO)", "Port Harcourt Electricity Distribution Company (PHED)", "Yola Electricity Distribution Company (YEDC)"],
  telcos: ["MTN Nigeria", "Airtel Nigeria", "Glo (Globacom)", "9mobile"],
  // Offices a visitor may write a general letter to — derived from the source
  // registry itself, so a new registry publisher appears here automatically.
  offices: [...new Set(SOURCES.map((s) => s.publisher))],
};
