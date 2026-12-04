import type { SourceRec } from "@/lib/data";
import type { ComplaintContact } from "@/lib/contacts";

/**
 * PUBLIC NOTES — the only registry-derived note text allowed to render.
 *
 * Owner rule (2026-12-04, after internal verification narration was found on
 * the live site): no raw machine/process data in user-facing surfaces. The
 * registries keep their full internal records — verification pass logs,
 * checker mechanics, staff names, HTTP codes, editorial instructions — in
 * `caveat` (sources), `notes` (contacts) and `history[].note` (guides).
 * Those fields are STAFF data and must never be rendered.
 *
 * This module is the rendering layer's only source of note text: short,
 * plain, human facts a member of the public can use, hand-written per entry.
 * The regression test (tests/public-notes.test.ts) pins coverage — every
 * source, contact and history entry must resolve here — and scans the built
 * site for internal-narration patterns.
 */

/** Sources whose registry caveat is a purely internal stub (a staff
 *  reminder with no public fact in it) render NO note at all. */
export const SOURCES_WITHOUT_PUBLIC_NOTE: ReadonlySet<string> = new Set([
  "NG-NCC-01", // internal stub: "Confirm provider-first pathway…"
  "NG-NIMC-01", // internal stub: "Check eligibility and enrolment type."
]);

export const SOURCE_PUBLIC_NOTES: Record<string, string> = {
  "NG-CBN-01": "Older general guidance from the CBN — rules and deadlines may have changed, so check the current position before relying on it.",
  "NG-CBN-02": "We could not confirm this portal is the Central Bank's own: the CBN's website does not link to it, and its complaints page directs people to email cpd@cbn.gov.ng, write a letter, or phone instead. That is why this link carries no Verified badge — please check carefully before using it.",
  "NG-FCCPC-01": "FCCPC says complaints can be filed through its online portal or app, by email, in person or by letter, and that redress takes between 1 and 45 days. The page states no filing fee. It publishes contact@fccpc.gov.ng and its Asokoro, Abuja address.",
  "NG-NCC-02": "This is the NCC's own form — you fill it in on the NCC's site; HowDoI does not collect your details.",
  "NG-NIMC-02": "NIMC's online self-service portal covers change of name, phone number, date of birth and address. This page states no fee amounts — the fees on NIMC's in-person page belong to the enrolment-centre channel, not this one.",
  "NG-NIMC-03": "This page covers changing your NIN details in person at an enrolment centre (adults 16+). It states ₦500 per field and ₦15,000 for a date-of-birth change — but NIMC's own fees page states different figures (₦2,000 per field; ₦28,574 for date of birth). Both sets are shown as not confirmed until NIMC settles which is current.",
  "NG-NIS-01": "This is the portal for applicants inside Nigeria; applicants abroad use a different route.",
  "NG-CAC-01": "This CAC page covers company conversion, not business-name registration — do not use it for business-name steps.",
  "NG-CAC-02": "You need an account on the CAC's own portal to use it — HowDoI never asks you to log in here.",
  "NG-NDPA-01": "This is the Nigeria Data Protection Commission's own website. The FCCPC's FAQ also names the NDPC as Nigeria's data-protection authority.",
  "NG-NIS-02": "NIS's page lists what fresh passport applicants, minors and renewal applicants need, and the renewal steps (apply online, upload documents, pay, book an appointment, attend with your passport booklet for capture). It states no passport fee, and it has no lost-or-stolen passport section.",
  "NG-CAC-03": "This CAC page mixes the current iCRP process with older sections that show different figures, so no CAC fee from this page is treated as confirmed.",
  "NG-NERC-01": "NERC's route: complain in writing to your DisCo first and keep the acknowledgement; then the NERC Forum Office; then NERC head office. Some states now run their own electricity regulation, so the route can differ by state.",
  "NG-SEC-01": "You can check a capital-market operator's registration status and what it is licensed to do on this SEC page. Registration is not a guarantee of returns or safety — still do your own checks.",
  "NG-NGX-01": "NGX's list shows each stockbroker's status (active, inactive, reclassified, deregistered or resigned), last updated 16 November 2026. Being listed is a status check, not a recommendation.",
  "NG-CBN-03": "This CBN page lists its small-business funding programmes (such as MSMEDF, AGSMEIS and NYIF). It gives no eligibility criteria and no application route.",
  "NG-BOI-01": "BOI's homepage introduces its MyBOI application portal and single-digit-interest loans. It lists no eligibility rules or application steps.",
  "NG-SMEDAN-01": "SMEDAN's SSP is a support programme (training, market access, networking, funding opportunities) for people who own or manage small businesses. It is not itself a loan or grant scheme; application details come through SMEDAN's official channels.",
  "NG-LSETF-01": "LSETF states 9% per year for its main loans: ₦50,000–₦500,000 over 12 months for micro businesses and ₦500,000–₦5,000,000 over 24–36 months for SMEs, for business owners living and operating in Lagos. Some local schemes on the same page show 5%, so rates differ by scheme.",
  "NG-NRS-01": "The NRS (formerly FIRS) says Rev360 is its new tax platform, replacing TaxPro Max, with a phased start from 30 April 2026. Existing taxpayers are moved over automatically; your Tax ID is generated automatically — individuals retrieve it with their NIN, companies with their CAC number.",
  "NG-NRS-02": "The NRS explains how to get a Tax ID: go to the National Tax ID portal and provide your foundational identity (NIN for individuals, CAC number for others). Neither NRS page states a fee for this.",
  "NG-LIRS-01": "Lagos's tax authority still operates as LIRS under the 2025 tax reform. Its FAQ explains how individuals get a PayerID on e-Tax (sign up with BVN and date of birth; the PayerID arrives by email and SMS) and how companies register. It states no fee for creating a PayerID.",
  "NG-NIMC-04": "This is NIMC's FAQ from January 2019 — an old document. It describes the national e-ID card as it worked then (issued after enrolment to people 16+, free at first issuance at that time). NIMC's current card process may differ.",
  "NG-FRSC-01": "The driver's licence portal sets out the process: first-time applicants must be 18+ and have completed driving school; renewals can start 30 days before expiry; the steps run online form → driving test → payment → confirmation at the State Board of Internal Revenue → biometric capture at a licence centre → collect the card. The page states no fee amounts.",
  "NG-INEC-01": "INEC's portal states that the Continuous Voter Registration exercise has ended. Registered voters can still check their PVC status and collection centre there; new registration windows are announced by INEC when an exercise opens.",
  "NG-NPC-01": "The NPC's FAQ explains birth registration (ages 0–17) and birth attestation (18+), including that registering a child needs the child's NIN or a parent's or guardian's valid NIN, and that attestation needs a NIN and a court affidavit. The FAQ states no fee amounts.",
  "NG-NPF-01": "POSSAP lists the Police Character Certificate among the services you can request online: create an account with a recognised ID, fill the form and pay to submit. The page states no fee, validity period or timeline — figures quoted on blogs (₦30,000, 3 months, 72 hours) are not confirmed. The Police Force's own website (npf.gov.ng) publishes this portal's address and the steps for checking whether a certificate is genuine, which is why this link carries a Verified badge.",
  "NG-HDI-SERVICE-1": "This page is live on the Ministry of Foreign Affairs' own website, but we have not yet been able to confirm it from a second official page, so it carries no Verified badge yet. The Ministry does not publish a fee for document authentication on this page — prices quoted by agents or blogs are not confirmed.",
  "NG-HDI-SERVICE-5": "This portal sits on the Lagos State Judiciary's own web domain and its About page says the Probate Registry is part of the High Court of Lagos State (Ikeja and Lagos divisions), but we have not yet confirmed it from a second official page, so it carries no Verified badge yet. It covers the estates of people who lived in Lagos State.",
  "NG-HDI-SERVICE-7": "The Greenbook is NAFDAC's public database of registered products. Search by the product name or the NAFDAC registration number printed on the pack. If a product does not appear, treat that as a warning sign and contact NAFDAC before you buy or sell it.",
  "NG-HDI-SERVICE-8": "The Nigeria Police Force's own website (npf.gov.ng) publishes this portal's address and the steps for checking a Police Character Certificate: choose 'Validate Document', type in the document number printed on the certificate, and compare the details that appear.",
  "NG-CBN-05": "CBN's FAQ explains dormant accounts: inactive means no customer transaction for 6–12 months; dormant means inactive for a year or more; after 10 years dormant, balances become eligible for the Unclaimed Funds Trust Fund. Banks must tell you when your account becomes inactive or dormant, and every quarter after.",
  "NG-CBN-06": "This 2019 announcement introduced a revised Guide to Charges (transfer fees capped by band, card maintenance removed from current accounts, and more). The Guide may have been revised again since — check the current charges before relying on these figures.",
  "NG-CBN-07": "This is a CBN FAQ from 2018 — an old document. It says banks must resolve complaints within 2 weeks (30 days for excess charges and loans) and ATM dispense errors within 72 hours, and that the CBN charges no fee to use its complaint process.",
  "NG-CBN-08": "This CBN list of licensed money-transfer operators is dated 28 February 2021, so it is not a current register — check an operator's present status on the CBN's website.",
  "NG-CBN-09": "These Tier 1 account limits (₦50,000 maximum single deposit; ₦300,000 maximum balance) come from the CBN's Payment Service Bank framework — they are not stated as general limits for every bank. A December 2023 CBN circular is the current position on BVN/NIN for tiered accounts.",
  "NG-NIBSS-02": "NIBSS itself states the BVN retrieval code: dial *565*0#, or visit your bank. The page states no fee for this.",
  "NG-NIBSS-03": "NIBSS explains the Non-Resident BVN (NRBVN), which lets Nigerians abroad enrol for a BVN without travelling to Nigeria. The page states no fee or timeline.",
  "NG-NDIC-01": "NDIC's cover, raised in April 2024: up to ₦5,000,000 per depositor in a deposit money bank; ₦2,000,000 in a microfinance bank, primary mortgage bank or payment service bank; and ₦5,000,000 per mobile-money subscriber.",
  "NG-FCCPC-02": "FCCPC's public register is where you check whether a loan app or digital lender is approved. FCCPC advises caution with lenders that are not on the current approved list.",
  "NG-FCCPC-03": "These 2025 FCCPC rules bind digital and non-bank lenders: they must use clear contract language, disclose all interest, fees and repayment schedules, protect your data, and appear on FCCPC's public register. Deposit money banks are covered by CBN rules instead.",
  "NG-DMO-01": "The DMO explains FGN Bonds — lending to the Federal Government for a fixed period, backed by the full faith and credit of the Federal Government. The ₦50,001,000 minimum on this page is for FGN Bonds proper, not the retail FGN Savings Bond, and no current offer rates are stated.",
  "NG-SEC-02": "SEC explains that dividends unclaimed for six years or more go to the Unclaimed Funds Trust Fund under the Finance Act 2020 — but until the Fund is fully set up, companies and registrars must still pay shareholders who ask, including for dividends between 6 and 12 years old.",
  "NG-SEC-03": "SEC's steps for finding unclaimed dividends: search your name on its portal, note your registrar's name, download and fill the registrar's e-dividend form, and submit it through your bank or registrar.",
  "NG-SEC-04": "SEC provides downloadable e-dividend mandate forms for many registrars (the list on the page is dated November 2023). Submitting the form links your bank account so dividends are paid directly to you.",
  "NG-CSCS-01": "This CSCS article is from 2016. It explains dematerialisation — turning paper share certificates into electronic records — and the migration route: through a stockbroker, who forwards your form to the registrar, and CSCS moves the shares to your account with that broker. Confirm current forms and fees with CSCS or your broker.",
  "NG-CBN-04": "CBN's BVN page explains enrolment (any bank branch, with valid ID; the BVN is generated within 24 hours) and the December 2023 rule: Tier 1 accounts need BVN or NIN; Tiers 2 and 3 need both. The page states no enrolment fee.",
  "NG-CBN-10": "In this May 2023 press release, the CBN states that a BVN has no expiry date — once enrolled, it remains for life. Changing BVN records is restricted and needs clearance under the BVN framework.",
  "NG-CBN-11": "This is a CBN press release from 2015. It states that a BVN is neither a payment instrument nor an account number, so it cannot by itself be used to access your account, and that you can retrieve your BVN by dialling *565*0# on the phone number used at enrolment.",
  "NG-CBN-12": "In this FAQ the CBN explains that tiered KYC gives Tier 1 accounts simpler documentation so low-income and rural customers can open and operate accounts.",
  "NG-NIBSS-01": "NIBSS's enrolment steps: go to any branch of your bank, fill the BVN form, give your fingerprints and facial image, and collect an acknowledgement slip; the BVN is generated within 24 hours and an SMS tells you it is ready. The page states no enrolment fee.",
  "NG-NIBSS-04": "NIBSS warns: never share your confidential information — no NIBSS employee will ever ask for your BVN, PIN or password, and any message asking for them is unauthorised. Only give your BVN to an authorised institution for a genuine transaction, never in response to an unsolicited request.",
  "NG-JAMB-01": "JAMB's homepage displays the 2027/2028 UTME registration window (3 Dec 2026 – 15 Jan 2027) and exam window (15–26 Mar 2027) — some reports give different exam dates, so go by JAMB's own display. It also explains the profile code: text 'NIN' plus your NIN to 55019 or 66019 from a number not used on the portal before; that number cannot be changed afterwards. The homepage states no fee.",
  "NG-JAMB-02": "This page confirms JAMB's full name and its mandate to conduct matriculation examinations for entry into universities, polytechnics and colleges of education.",
  "NG-NYSC-01": "NYSC's registration page: you need a functional email and a Nigerian phone number; registration is in person by biometric — no proxy. Only those who want their call-up number by SMS and call-up letter printed online pay ₦2,786.24; everyone else collects free from their school, and previous payers who were not mobilised do not pay again.",
  "NG-NYSC-02": "NYSC explains exemption: you are not called to serve if at graduation you were over 30, had served 9+ months in the Armed Forces or Police, were staff of named security agencies, or held a National Honour. Home-trained graduates collect exemption certificates only at their institution; NYSC does not reprint lost certificates — it issues Letters of Confirmation instead.",
  "NG-NYSC-03": "NYSC's homepage — the scheme was established in 1973. It lists registration support contacts (info@nysc.gov.ng) but no mobilisation dates or timetable.",
  "NG-NHIA-01": "NHIA's homepage: the scheme many people knew as NHIS now sits under the NHIA (NHIA Act 2022). Organised private-sector cover extends to the employee, spouse and four biological children; cover also reaches the informal sector and the self-employed; beneficiaries pay no cash for treatment except a 10% co-payment for drugs. The homepage states no premium and no enrolment steps — prices quoted elsewhere conflict with each other.",
  "NG-PENCOM-01": "PenCom's 2020 FAQ booklet: to open an RSA, choose any PFA, complete its registration form and provide an employment or attestation letter, a valid ID and your NIMC slip showing your NIN. The choice of PFA is yours alone — no employer or union may compel one. You keep one RSA for life. The booklet states no fee for opening an RSA.",
  "NG-PENCOM-02": "PenCom's own pages disagree on contribution rates: this older web FAQ says employers contribute a minimum of 7.5%, while its 2020 booklet gives a minimum total of 18% (10% employer + 8% employee). Because PenCom's pages conflict, no single rate is stated as confirmed.",
  "NG-NECO-01": "NECO's homepage announces 2027 SSCE (Internal) registration from 2 November 2026 to 26 February 2027, late registration 27 February – 5 March 2027 with no extension, and exams 1 April – 11 May 2027. It states no registration fee.",
  "NG-NECO-02": "NECO's results portal: checking a result needs an account and a purchased token, and tokens are bought on the portal itself. The portal states no token price.",
  "NG-NIS-03": "NIS's visa page: Short Visit Visas allow stays of up to 90 days for purposes like visits, tourism, business meetings and conferences, and e-Visa short-visit classes cannot be extended. The page states no visa fees and describes no visa-on-arrival class.",
  "NG-FAAN-01": "FAAN's FAQ: for international travel you normally need a passport valid at least six months beyond your return for some countries, plus a visa where required. Lost property inside the airport goes to the Customer Service Office; lost baggage goes to the airline. There are no airport shuttle services at FAAN airports.",
  "NG-NCC-03": "NCC's FAQ for foreigners: everyone using a mobile network in Nigeria must register their SIM and link it to the NIN database. Legally resident foreigners get a NIN with their residence or work permit; visitors on a tourist visa use their international passport to get a SIM. A NIN identifies you — it does not confer citizenship.",
  "NG-CBN-13": "This CBN press release (8 December 2025) confirms 82 bureaux de change were granted final licences effective 27 November 2025. The CBN says only BDCs listed on its website are authorised, and advises the public to avoid unlicensed foreign-exchange operators. It states no exchange rates.",
  "NG-NIPC-01": "NIPC's FAQ: companies with foreign participation must register with NIPC after incorporation and before starting business. Its stated new-registration fee is ₦150,000 with typical processing of 48 hours, and applications can be made online. Older write-ups elsewhere quote different figures.",
  "NG-LAMATA-01": "LAMATA is the Lagos State agency for public transport planning and operations, including bus services and the Lagos rail lines. Its homepage states no fares, timetables or Cowry card steps — and it covers Lagos only.",
  "NG-NCC-04": "NCC's harmonised short codes work on every network: 300 call centre, 310 check balance, 311 recharge, 312 data plans, 323 data balance, 321 share airtime/data, 996 check SIM registration/NIN linkage, 2442 Do-Not-Disturb. Checking your own number is not in the harmonised list — it stays network-specific.",
  "NG-NCC-05": "NCC's register lists handset models that have passed type-approval testing for sale and use in Nigeria. A model being on the register does not by itself prove an individual phone is genuine — check the IMEI as well; a model missing from the register is a caution flag, not proof of a fake.",
  "NG-NCC-06": "NCC says emergency communication centres are being built across all 36 states and the FCT, with operators required to route 112 calls to the centre in the caller's state. Coverage is state-by-state and still expanding, so 112 is not yet live in the same way everywhere.",
  "NG-MTN-01": "MTN's own page: MTN's default SIM PIN is 00000 (five zeros) — that is MTN's only, not other networks'. Enter the wrong PIN 3 times and the SIM asks for the PUK, an 8-digit code printed on your SIM starter pack; if you have lost it, call 300 or visit an MTN shop.",
  "NG-SAMSUNG-01": "Samsung's support page (UK region; the steps are the manufacturer's and are not Nigeria-specific): Settings → Biometrics and security → Other security settings → Set up SIM card lock. The default PIN depends on your network provider and is also on your SIM's original packaging. Menu names vary slightly by model.",
  "NG-APPLE-01": "Apple's support page: Settings → Cellular → SIM PIN. Never guess a SIM PIN or PUK — wrong guesses can lock the SIM permanently; if the phone shows 'PUK exhausted', ask your carrier for a new SIM. With a SIM PIN on, the SIM locks at every restart and whenever it is moved.",
  "NG-FRSC-02": "FRSC publishes 122 as its toll-free road-emergency line (24/7), plus 0700-CALL-FRSC (0700 2255 3772) and info@frsc.gov.ng. Use 122 for road crashes and road emergencies; for other emergencies use 112.",
  "NG-LAGOS-01": "The Lagos State Government's site carries the toll-free emergency lines 767 and 112. 767 is a Lagos number, run by LASEMA — it is not a national number.",
  "NG-GTB-01": "GTBank's own launch release states the *737# USSD code for transfers, balance checks, account opening, airtime, bills and BVN linking, on any phone without internet. Only the main *737# code is listed here — sub-menu shortcuts circulating on blogs are not included.",
  "NG-FBN-01": "FirstBank's own page: *894# for Quick Banking; *894*0# to register or reset; *894*00# for balance; *894*911# to deactivate your mobile number on USSD. The bank's own wording is 'deactivate your number' — blogs that call it an account block go beyond what the bank says.",
  "NG-UBA-01": "UBA's own Self Service page lists *919# for USSD banking, *919*00# for balance, *919*9# to freeze an account, *919*10# to block a card and *919*20# to open an account. Only codes on UBA's own page are listed here.",
  "NG-WAEC-01": "WAEC's request portal works on support tickets: an information token gives requirements only, a service token lets you apply; then you use Make Request and Track Request. Its fees include Confirmation of Result (local) ₦19,500 — but WAEC Nigeria's own requirements notice states ₦10,000 for the same service, so no single confirmation fee is confirmed. WAEC's own websites do not link to this portal, so it carries no Verified badge.",
  "NG-WAEC-02": "WAEC Nigeria's requirements notice for Confirmation of Result (private candidates): an attestation letter stamped and signed by a clergyman, imam or court; a court affidavit; a copy of your certificate or result printout; 2 passport photographs; and a non-refundable fee of ₦10,000 (local) or ₦25,000 (overseas), plus postage or an approved courier. The notice carries no date. Note the fee differs from the ₦19,500 on WAEC's request portal — neither is confirmed over the other.",
  "NG-NIMC-05": "NIMC's re-issuance page: a lost or stolen NIN slip needs a police report, a court affidavit, evidence of payment of ₦500 and a photo ID; a damaged slip needs the damaged slip and ₦500; after a modification, ₦500 per field changed. NIMC states the timeline as 'Immediately'. But NIMC's own fees page states different figures (₦600; ₦1,000 per field) — so no re-issuance fee is confirmed.",
  "NG-NIMC-06": "NIMC's fees page states NIN slip re-issuance at ₦600 for loss, damage or theft, and ₦1,000 per field after a modification — different figures from NIMC's re-issuance page (₦500), so neither set is confirmed. The page also states you may pay for someone else, but the person needing the service must attend the NIMC office in person — nobody can obtain or change another person's NIN for them.",
  "NG-FRSC-03": "The NVIS homepage lists four services: new vehicle registration, existing registration, vehicle revalidation and verify number plate. It states no fees or timelines. FRSC's own website does not link to this portal, so it carries no Verified badge.",
  "NG-FRSC-04": "This NVIS form asks for vehicle details (make, colour, year, engine and chassis numbers), owner identification and the state of plate allocation, with an option to request a fancy plate. The form states no fee or timeline, and what a form asks for is not by itself an eligibility rule.",
  "NG-FRSC-05": "This is the NVIS 'Verify Number Plate' page. The page itself does not say what a verification result shows or whether a fee applies.",
  "NG-CMB-01": "Lagos's Citizens' Mediation Bureau (the page also uses the older 'Centre' name): mediation is free, confidential and voluntary, covers landlord/tenant disputes among others, and a reached agreement is a binding MOU. Reach it by petition, walk-in, referral, court order, phone 08118161620 or email cmcikeja01@gmail.com; hours are 8am–4pm, Monday–Friday, with 18 offices including the Alausa, Ikeja headquarters. Lagos State only — other states' centres are separate bodies.",
  "NG-LASRERA-01": "LASRERA's complaint form: your complaint details (up to 3,500 characters) and supporting documents — a description for each document, at most 5 files of 120kb or less, PDF, PNG or JPG only. The form states no fee or response timeline. Lagos State only.",
  "NG-LANDS-01": "The Lagos Lands Bureau homepage carries three notices: deed stamping now happens at the Lands Bureau; a title search is not mandatory for registering land documents; and a National ID card is a primary means of identification. It publishes no Certificate of Occupancy steps, land-search procedure or fees.",
  "NG-NAFDAC-01": "NAFDAC's page lists the documents and steps for micro/cottage/kitchen-scale registration (apply → inspection → sampling → approval → collect certificate) with a 90-working-day timeline for those steps. Its tariff table is dated 1 February 2020 — the totals on it (₦36,737.50 micro-scale food; ₦41,000 micro-scale cosmetics) are 2020 figures, not today's tariff.",
  "NG-NAFDAC-02": "NAFDAC's MSME page uses the national policy bands: Micro — fewer than 10 employees; Small — 10–49; Medium — 50–199. A reduced micro/small-scale tariff mentioned on the page ran for only three months from 15 May 2020, so NAFDAC fees from that period should be treated as dated.",
  "NG-SON-01": "SON explains SONCAP: imports are verified and tested in the exporting country by approved firms; products that meet the standards get a SONCAP Certificate, others get a Non-Conformity Report. Importers of regulated products need both a Product Certificate and a SONCAP Certificate — for Form M and for Customs clearance respectively. The page states no validity periods or processing times.",
  "NG-SON-02": "SON's own fee list, in US dollars: Product Certificate 1 (unregistered) $500; Product Certificate 2 (registered) $1,000; Product Certificate 3 (licensed) $2,000; new product $350; amendment $100; Non-Conformity Report $350. The page does not say who pays (exporter or importer) or state a SONCAP Certificate fee.",
  "NG-NEPC-01": "NEPC's portal: exporting requires NEPC registration, done only on its e-registration platform. Fees stated: new certificate ₦13,500; renewal ₦7,500; late renewal ₦12,500. Certificates are issued within one working day of confirmed payment; the first certificate lasts two years, then renews yearly. Document lists are published for limited companies, co-operatives and government/NGO entities — no business-name list is published on this page.",
  "NG-GTB-02": "GTBank's corporate account-opening pack lists: board resolution, CAC certificate, Memorandum & Articles, Forms CO7 and CO2, passport photographs and ID for signatories and directors, Tax Identification Number, SCUML registration where applicable, and two references. It states no opening balance. The file is served from a file-hosting service rather than GTBank's own domain, and GTBank's site does not link to it — so it carries no Verified badge.",
  "NG-ACCESS-01": "Access Bank's corporate page states an opening balance of ₦50,000, no minimum balance, and a requirements list including proof of address, 2 references, 2 passport photographs, signatories' ID and BVN, CAC documents, board resolution and a search report. Its list differs from GTBank's — each bank's requirements are its own.",
  "NG-NIPO-01": "The Trademark Registry (Ministry of Industry, Trade and Investment, Abuja): a mark must be distinctive and not deceptive, illegal, immoral or similar to existing marks. After filing and examination, accepted applications are advertised in the Trademark Journal, open to opposition for two months; registration lasts seven years, then renews every fourteen. The page states no fee amounts or overall timeline.",
  "NG-NIS-04": "NIS's CERPAC page: foreigners residing for a year or more (employees, business owners, students, dependants, retirees 65+) may be eligible. Apply online, upload passport, visa and supporting documents, pay online, then give biometrics at an NIS office. Fees stated: USD 2,000 for employed foreigners, USD 600 for students, free for foreigners married to Nigerian citizens; other categories' fees are not stated, and no timeline is given.",
  "NG-NCAA-01": "NCAA's passenger-rights summary: complain to the airline first, then the NCAA. Domestic delays — refreshments after 2 hours; after 3 hours, a full ticket refund. Cancellation compensation: 25% of fare (domestic) or 30% (international) unless you were told early enough, plus a full refund. Baggage liability: USD 1,000 domestic; SDR 1,288 international. Arrive 2 hours before domestic flights, 3 hours before international.",
  "NG-NERC-02": "NERC's consumer-rights page: new connections must be metered before connection; you have a right to a working meter, transparent billing and a refund when overbilled. Complain to your DisCo's nearest business unit first, then the NERC Forum Office, then the Commission by petition. The page states no meter price.",
  "NG-NERC-03": "NERC's billing FAQ: a DisCo must replace a defective meter at its own cost and must not move metered customers to estimated billing; if a replacement is not provided within a billing period, billing uses the average of your last three months. Unmetered billing is capped by the published feeder energy cap.",
  "NG-NERC-04": "This is a NERC notice from 2019. It says Meter Asset Providers help close the metering gap and that customers should expect a meter within 10 working days of paying a MAP. The prices in the notice (₦36,991.50 single-phase; ₦67,055.85 three-phase) are 2019 prices — not current; today's prices vary by DisCo and provider.",
  "NG-JAMB-03": "JAMB's portal page for change of course/institution: create a profile or sign in, choose 'Correction of Data', pay through a gateway, then provide your exam year and registration number and submit your new choices. The page states no fee amount.",
  "NG-NHIA-02": "NHIA's GIFSHIP page: who can join includes small businesses under 10 staff, associations and unions, self-employed people and families, retirees, Nigerians abroad paying for relations at home, and foreigners resident in Nigeria. Individuals join at an NHIA office and pay the annual premium online or at a bank; groups collect forms for all members. (The page still prints an old NHIS-era contact email, info@nhis.gov.ng.)",
  "NG-NHIA-03": "NHIA's GIFSHIP requirements page: each enrollee needs a NIN and a ₦1,500 ID card fee; groups need at least 10 people (₦220,000 minimum a year, ₦22,000 per extra person). Caution: the page's individual/family premium wording contradicts itself (₦66,000 stated for an individual, while its own rate works out at ₦22,000 per person) — confirm the premium at an NHIA office before paying.",
  "NG-PENCOM-03": "PenCom's 2023 booklet on RSA transfers: you may move your RSA to another PFA once every 365 days, free of charge, through the receiving PFA; requests are processed in quarterly batches. You cannot cancel a transfer after starting it, and PFAs are forbidden from offering inducements to switch. PenCom's own FAQ pages do not link to this booklet, so it carries no Verified badge.",
  "NG-PENCOM-04": "PenCom explains the two retirement routes: programmed withdrawal (periodic sums across your expected lifespan) and annuity (an income bought from an approved life insurer, paid for life). Access to the RSA begins at retirement; retiring at 50 or older gives immediate access.",
  "NG-LWC-01": "Lagos Water Corporation's page: bills can be paid online, at any bank branch or at its offices. Its printed list of designated banks is out of date (it still names banks that no longer trade under those names) — check the current list on lagoswater.org. The page states no tariff or complaint procedure.",
  "NG-LWC-02": "The Corporation's E-Services page lists four services: apply for a new water connection, view statements, view bills and view readings. It states no eligibility rules, fees or timelines.",
  "NG-NAICOM-01": "NAICOM's FAQ: complain to your insurer first; if that fails, file via the 'Report a Complaint' form on NAICOM's website or email complaints@naicom.gov.ng with your policy details and documents. NAICOM also runs a 'Verify an Operator' check for licensed insurers and brokers. The FAQ states no complaint fee or timeline.",
};

export const CONTACT_PUBLIC_NOTES: Record<string, string> = {
  "nafdac": "NAFDAC publishes two phone lines on its own website: 0700-1-NAFDAC (0700-1-623322) for enquiries and 0800-1-NAFDAC (0800-1-623322) for complaints. No email is listed here because none was confirmed on NAFDAC's site.",
  "access-bank": "Some articles elsewhere cite complaintunit@accessbankplc.com, but that address does not appear on Access Bank's own site, so it is not listed here.",
  "zenith-bank": "Addresses like customerservice@zenithbank.com appear in third-party articles but are not confirmed on Zenith Bank's own site, so they are not listed here.",
  "first-bank": "FirstBank's current group site uses @firstbankgroup.com mailboxes; the @firstbanknigeria.com addresses listed here are the ones in the bank's own published complaint policy. The bank's pages do not yet agree with each other, so this entry is not marked verified.",
  "wema-bank": "We found this mailbox only in Wema's app-store listings and a hosted annual report — not on a second page of wemabank.com — so this entry is not marked verified.",
  "union-bank": "Titan Trust Bank has merged into Union Bank — Titan Trust customers now use Union Bank's channels.",
  "providusunity-bank": "Providus Bank and Unity Bank now operate together as ProvidusUnity Bank.",
  "jaiz-bank": "Jaiz Bank's own site does not publish a customer complaint email. Use the bank's app or a branch, then the CBN.",
  "globus-bank": "Globus Bank's site publishes ethics and data-protection mailboxes, but no general customer complaint email.",
  "moniepoint-mfb": "The phone numbers and contact page here are from moniepoint.com itself. Do not trust Moniepoint support email addresses published anywhere else.",
  "opay": "OPay's official site publishes phone lines but no complaint email.",
  "palmpay": "PalmPay's site does not publish a consumer complaint email or phone. Use the in-app support, then the CBN.",
  "mtn-nigeria": "MTN publishes its customer-care mailboxes on its group domain, @mtn.com — they are listed exactly as MTN publishes them.",
  "airtel-nigeria": "Airtel publishes this mailbox on its official contact page. We found no second official page publishing it, so this entry is not marked verified.",
  "glo": "Glo's own support page publishes helplines only — no complaint email. Any 'Glo customer care email' you see elsewhere is not from Glo.",
  "9mobile": "We could not confirm any contact on 9mobile's own site, so none is listed. care@9mobile.com.ng is widely quoted elsewhere but is not confirmed by 9mobile itself. Reports of a rebrand to 'T2' are also unconfirmed by the network.",
  "bedc": "BEDC's older (2022) policy listed a different complaint address; the 2024 policy's address is the one listed here.",
  "ibedc": "We found this mailbox on IBEDC's own site but on no second IBEDC page, so this entry is not marked verified.",
  "ikeja-electric": "A third-party guide cites customerservice@ikejaelectric.com — that is not the address Ikeja Electric's own site publishes, so it is not listed.",
  "kaduna-electric": "Kaduna Electric's own FAQ publishes info@kadelectric.ng, but the support addresses on that domain could not be found on any official page, so only info@kadunaelectric.com is listed here.",
  "kedco": "This mailbox appears in the footer of KEDCO's own homepage, but on no second KEDCO page, so this entry is not marked verified.",
  "yedc": "We could not find this mailbox on any other page of YEDC's own site, so this entry is not marked verified.",
  "axa-mansard": "One older AXA Mansard page prints the address with three Cs ('cccare@'); the company's complaint policy and current pages use ccare@axamansard.com, which is what is listed.",
  "arm-pension": "This mailbox is published on the ARM group's official site, which directs pension customers to it.",
  "stanbic-ibtc-pensions": "The PFA's own site publishes its mailbox on the Stanbic IBTC group domain, @stanbicibtc.com — listed exactly as published.",
  "premium-pension": "PenCom lists Premium Pension as a licensed PFA with this website, but no customer email or phone could be read on the site itself, so none is listed rather than copying a directory site.",
  "coronation-registrars": "Published on Coronation Registrars' own self-service FAQ. This is the registrar for the Dangote Refinery share offer.",
  "cardinalstone-registrars": "This address is published in CardinalStone's own FAQ and in the footer of its registrars site. The SEC directs former Skye Bank shareholders to this registrar.",
  "greenwich-registrars": "Older company documents still show @gtlregistrars.com addresses from before the rename to Greenwich; the current site publishes @greenwichregistrars.com. The two sets still appear side by side, so this entry is not marked verified.",
  "meristem-registrars": "Meristem Registrars' own site could not be reached, so this email is taken from NGX's official document library — AGM notices naming Meristem Registrars with this address and website.",
  "sec-nigeria": "The SEC is the escalation point for registrars, brokers and listed companies. Its site runs the unclaimed-dividends search and a 'Find a Registered Operator' check — use them to confirm who regulates your operator.",
  "nerc": "NERC's Forum Offices page lists a forum email for each city — use the forum for your area. A headquarters complaints email appears in secondary sources but is not confirmed on NERC's site, so it is not listed. States with their own electricity regulator (like Lagos) no longer use NERC Forum Offices.",
  "naicom": "Complain to your insurer first — NAICOM's FAQ says it steps in after the insurer's own process. This mailbox appears on NAICOM's FAQ page only, so this entry is not marked verified.",
  "pencom": "PenCom's complaints@pencom.gov.ng appears in a PenCom press release, while info@pencom.gov.ng is also confirmed in its Revised Service Charter 2025 — the complaints address appears in no second PenCom publication, so this entry is not marked verified.",
  "ndpc": "This is the escalation route for data misuse — for example a digital lender sharing your contacts or photos. Complain to the lender first, then the NDPC (and the FCCPC lender taskforce).",
  "nrs": "NRS is the current name of the agency formerly called FIRS. Caution: NRS's site footer shows different contact details (contactus@nrs.gov.ng / 09070328377) from its complaint pages — check which applies before you write.",
  "cac": "CAC's FAQ also lists general-enquiry mailboxes, but they could not be quoted exactly from the page, so only the complaint address — published in two CAC documents — is listed.",
  "nis": "NIS publishes this SERVICOM mailbox on its own contact pages. Passport-application support is handled separately.",
  "nimc": "Both mailboxes and the hotline are published in NIMC's own Service Charter (February 2026), which also names nimc.esupport.ng as the complaint portal. This entry is not marked verified yet.",
};

/** Keyed `${guideSlug}|${index}` — the entry's position in the guide's
 *  history array. The coverage test pins every entry. */
export const HISTORY_PUBLIC_NOTES: Record<string, string> = {
  "get-an-affidavit|0": "First edition, prepared from the institution’s published service information.",
  "authenticate-documents-for-use-abroad|0": "First edition, prepared from the institution’s published service information.",
  "print-jamb-admission-letter|0": "First edition, prepared from the institution’s published service information.",
  "verify-nepc-exporter-certificate|0": "First edition, prepared from the institution’s published service information.",
  "renew-nepc-exporter-certificate|0": "First edition, prepared from the institution’s published service information.",
  "find-lagos-probate-services|0": "First edition, prepared from the institution’s published service information.",
  "verify-a-registered-company|0": "First edition, prepared from the institution’s published service information.",
  "verify-a-nafdac-registration|0": "First edition, prepared from the institution’s published service information.",
  "validate-police-character-certificate|0": "First edition, prepared from the institution’s published service information.",
  "failed-bank-transfer|0": "Test version published so the guide could be checked end to end. No fee or deadline is stated in it.",
  "first-passport-application|0": "First version, prepared from the Nigeria Immigration Service's own pages.",
  "nin-first-enrolment|0": "First version, prepared from NIMC's NIN page. Enrolment is free — that is stated on NIMC's own page.",
  "cac-business-name-registration|0": "First version, prepared from the CAC's iCRP FAQ. That page mixes its new process with older sections showing a ₦500 figure, so no CAC fee is stated as confirmed in this guide.",
  "telecom-complaint-escalation|0": "First version, prepared from the NCC's Consumer Portal procedure page. That page does not say the Consumer Affairs Bureau is free of charge, so this guide makes no fee claim.",
  "electricity-estimated-billing-complaint|0": "First version, prepared from NERC's complaints FAQ. Electricity regulation now varies by state — the guide flags that where it matters.",
  "verify-a-stockbroker-ngx|0": "First version, prepared from the SEC's and NGX's own pages. Education only — no investment advice, no product names, no return figures.",
  "government-loans-and-support-for-small-business|0": "First version, prepared from BOI, CBN, SMEDAN and LSETF pages. No application fee is stated, because none of those pages states one; the BOI homepage gives no eligibility list or application steps, so this guide states neither.",
  "get-your-tax-id|0": "First version, using the tax authority's current names as verified on its own site: Nigeria Revenue Service (formerly FIRS), its Rev360 platform (formerly TaxPro Max), and the Joint Revenue Board (formerly Joint Tax Board). No fee is stated — neither the NRS nor LIRS pages state one for Tax ID or PayerID creation.",
  "nin-id-card-after-enrolment|0": "First version. The only NIMC source covering the card is its January 2019 FAQ, so every card claim in this guide is dated to 2019 and today's card process is stated as not confirmed.",
  "renew-your-nigerian-passport|0": "First version, prepared from the NIS Passports page (renewal section). That page states no fee, so none is stated here; it has no lost-or-stolen replacement section, so that route is not covered.",
  "correct-your-nin-details|0": "First version, prepared from NIMC's self-service modifications page and its Modifications (Adults) page. The two channels are kept separate: the online page states no fees; the ₦500/₦15,000 figures belong to the in-person channel only.",
  "correct-your-nin-details|1": "NIMC's fees page was found to state different modification fees (₦2,000 per field; ₦28,574 for date of birth) from its modifications page (₦500 per field; ₦15,000). Both sets stand as NIMC publishes them, so this guide now shows both as not confirmed.",
  "drivers-licence-new-and-renewal|0": "First version, prepared from the FRSC driver's licence portal. That page publishes no fee amounts, so none are stated (figures quoted on other sites are not confirmed). Payment confirmation sits with each state's Board of Internal Revenue.",
  "get-a-birth-certificate|0": "First version, prepared from the NPC's FAQ page. The FAQ states no fee amounts, so none are stated here.",
  "voter-registration-and-pvc|0": "First version, prepared from INEC's voter-registration portal, which currently states that the registration exercise has ended. Steps from the closed exercise are not presented as current.",
  "police-character-certificate|0": "First version, prepared from the POSSAP homepage. That page confirms the service and how requests work but states no fee, validity period or timeline — widely circulated figures (₦30,000, 3 months, 72 hours) come from elsewhere and are not stated here.",
  "unauthorised-debit|0": "This guide was split out so unauthorised debits and ATM dispense errors have separate guides — they are different journeys. The 72-hour dispense-error rule sits in the ATM guide. No unauthorised-debit timeline is stated, because the CBN pages behind this guide state none.",
  "jamb-utme-registration-basics|0": "First version, prepared from JAMB's own homepage and mandate page. Dates are quoted exactly as JAMB displayed them — re-confirm on jamb.gov.ng. Fees and ePIN steps are not stated, because JAMB's pages do not state them.",
  "nysc-mobilisation-registration-basics|0": "First version, prepared from NYSC's own registration and exemption pages. The ₦2,786.24 charge is NYSC's own figure, and it is optional — collecting from your school is free. No batch dates or timetable are stated, because NYSC's pages state none.",
  "health-insurance-nhia-enrolment|0": "First version, prepared from NHIA's own homepage. It confirms the current name — National Health Insurance Authority (the scheme formerly run as NHIS). Enrolment steps and prices are not stated: the homepage states neither, and prices quoted elsewhere conflict.",
  "open-a-pension-rsa|0": "First version, prepared from PenCom's own FAQ booklet and web FAQ. Education only. Contribution rates are not stated, because PenCom's own pages give conflicting figures.",
  "neco-ssce-registration-and-results|0": "First version, prepared from NECO's own homepage and results portal. Dates are quoted as NECO announced them; no registration fee or token price is stated, because NECO's pages state neither.",
  "atm-swallowed-my-card|0": "First version, prepared from the CBN's complaint-framework sources, with the practical ATM steps stated without invented timelines.",
  "atm-debited-no-cash|0": "First version. No reversal timeline was stated, because the sources behind it did not confirm a universal dispense-error deadline.",
  "atm-debited-no-cash|1": "Combined with the dispense-error material from the former joint guide: this guide now carries the CBN's 72-hour ATM dispense-error rule, dated to the CBN's 2018 FAQ it comes from. No current universal deadline is claimed.",
  "sent-money-to-wrong-account|0": "First version. The consent and court-order limits are stated carefully as general guidance.",
  "pos-failed-but-debited|0": "First version — the customer's view of a failed POS transaction. A separate guide covers POS agents and merchants.",
  "pos-agent-customer-dispute|0": "First version — the POS agent/merchant view, companion to the customer POS guide.",
  "account-restricted-post-no-debit|0": "First version. Restriction reasons beyond KYC are described in general terms.",
  "reactivate-dormant-account|0": "First version, prepared from the CBN's July 2024 dormant-accounts FAQ.",
  "dispute-excess-bank-charges|0": "First version. The charge figures are the December 2019 revision of the CBN's Guide to Charges, dated as such in the guide.",
  "bvn-enrolment-and-linking|0": "First version, prepared from NIBSS's and the CBN's BVN pages.",
  "bvn-enrolment-and-linking|1": "This guide became the single BVN hub: it now also carries the safety material (a BVN has no expiry; a BVN is not an account number; NIBSS's confidentiality warning). BVN retrieval sits in the find-your-bvn guide, and record changes in the name-mismatch guide.",
  "find-your-bvn|0": "First version. No USSD fee is quoted, because NIBSS's page states none.",
  "find-your-bvn|1": "Combined with the BVN-retrieval material from the former joint guide — the *565*0# code is dated to the CBN's 2015 release it comes from, alongside NIBSS's current contact-centre route.",
  "bvn-name-mismatch-correction|0": "First version. The document list is framed as 'ask your bank for its exact list' — no universal list is stated.",
  "bvn-name-mismatch-correction|1": "Combined with the BVN record-change material from the former joint guide, including the CBN's rule that record changes need clearance.",
  "account-tiers-explained|0": "First version: the Tier 1 caps and document list are labelled as coming from the CBN's Payment Service Bank framework. Where the 2021 framework and the December 2023 BVN/NIN circular differ, this guide follows the 2023 position.",
  "account-tiers-explained|1": "Second draft combined in: the purpose of tiered KYC, the upgrade route, and the rule that bank-specific caps are not generalised.",
  "account-tiers-explained|2": "The two tier-account drafts were combined into this one guide, keeping the Payment Service Bank scope labels and the December 2023 position. The former open-a-tier-1-bank-account address now redirects here.",
  "card-blocked-or-pin-forgotten|0": "First version. No per-bank reset instructions and no fee are quoted — reset routes differ by bank, so the guide routes you to your own bank's confirmed contacts.",
  "loan-app-harassment-and-defamation|0": "First version, prepared from the FCCPC's lender register and its 2025 digital-lending rules.",
  "complain-about-a-loan|0": "First version, built on the CBN/FCCPC complaint framework.",
  "bank-app-or-ussd-not-working|0": "First version. Channel details are given per bank rather than generalised.",
  "if-your-bank-fails-ndic|0": "First version, prepared from NDIC's own May 2024 coverage-review statement.",
  "escalate-complaint-to-cbn|0": "First version, following the same escalation pattern as the failed-transfer guide.",
  "receive-money-from-abroad|0": "First version. The list of licensed transfer operators it uses is the CBN's list dated February 2021, labelled as such.",
  "microfinance-vs-commercial-bank|0": "First version. Education only — no institution is recommended.",
  "savings-fixed-deposit-treasury-bills-basics|0": "First version. Education only — no advice and no return figures.",
  "dividend-not-paid-trace-and-claim|0": "First version. Education only.",
  "unclaimed-dividends-explained|0": "First version, prepared from the SEC's own circular and FAQ. The Unclaimed Funds Trust Fund position is stated exactly as the SEC states it — registrars must keep honouring claims for now; the guide does not claim the Fund itself is operating.",
  "dematerialise-paper-share-certificates|0": "First version. Its CSCS source is an article from 2016, dated as such in the guide.",
  "find-your-companys-registrar|0": "First version. Share-name harmonisation is described as a general process, with the exact document list left to each registrar — no registrar-specific steps are invented.",
  "dividend-enquiry-with-registrar|0": "First version. The details a registrar may legitimately ask for are drawn from the SEC's own process; no registrar-specific document list is invented.",
  "nigeria-visa-and-entry-basics|0": "First version, prepared only from the NIS's visa-classes page and FAAN's FAQ. No fee is stated (the NIS page publishes none), and the page lists no visa-on-arrival class — the guide says exactly that.",
  "arriving-at-a-nigerian-international-airport|0": "First version, covering Nigeria's international gateways (Lagos, Abuja, Port Harcourt, Kano, Enugu). The immigration → baggage → customs sequence is labelled in the guide as the standard terminal layout — FAAN's FAQ does not publish an arrivals procedure.",
  "getting-a-nigerian-sim-as-a-visitor|0": "First version, prepared from the NCC's own FAQ for foreigners — the visitor passport route is officially published there, so the guide states it.",
  "money-in-nigeria-for-visitors|0": "First version. Its foreign-exchange material rests on the CBN's December 2025 bureau-de-change licensing release. No exchange-rate figures appear anywhere in the guide.",
  "network-codes-that-work-everywhere|0": "First version. Every code comes from the NCC's own harmonised list; per-network extras are listed only where the network itself publishes them.",
  "default-sim-pins-change-yours-now|0": "First version. Only MTN's default PIN is stated, because only MTN's own page states one. Airtel, Glo and 9mobile defaults are not stated — lists elsewhere conflict and no network's own page confirms them.",
  "set-up-sim-lock|0": "First version, prepared from MTN's SIM security page and Samsung's and Apple's own support pages.",
  "puk-and-blocked-sim-recovery|0": "First version: the MTN route from MTN's own page, the never-guess warnings from Apple's support page, and the all-network route via the NCC's harmonised 300 code. Airtel, Glo and 9mobile PUK routes are not stated — no network's own page confirms them.",
  "check-if-a-phone-is-genuine|0": "First version, prepared from the NCC's approved-handsets register. Reports of an NCC device-checker code were not used — no NCC page confirms one.",
  "sim-swap-fraud-protect-yourself|0": "First version. Freeze/deactivate codes are stated only for UBA and FirstBank, whose own pages publish them (using FirstBank's own wording, 'deactivate your number on USSD'). Codes for other banks circulating in secondary lists were not used.",
  "emergency-numbers-in-nigeria|0": "First version, structured state by state: every state carries 112; Lagos also carries its verified state number, 767. Oyo's 615 is not listed — it appears in police statements and state graphics but was not confirmed on the Oyo State Government's own site.",
  "getting-around-nigerian-cities|0": "First version, structured per city with Lagos as the first covered entry; other cities are marked in the guide as not yet covered. Cowry card and BRT fares are not stated — LAMATA's pages do not publish them.",
  "doing-business-in-nigeria-as-a-foreigner|0": "First version, prepared from the NIPC's own FAQ, cross-linking the CAC guides for the company-registration side.",
  "staying-safe-and-who-to-call-in-nigeria|0": "First version. This guide deliberately prints no emergency number itself — it routes you to the emergency-numbers guide, and says so openly.",
  "waec-certificate-and-result-problems|0": "First version, prepared from WAEC's own sources. WAEC's two sources give different local Confirmation of Result fees (₦19,500 and ₦10,000), so no local confirmation fee is stated as confirmed. Result-checking steps are not stated — WAEC's result site did not provide them.",
  "reprint-or-replace-your-nin-slip|0": "First version, prepared from NIMC's re-issuance page and fees page. The two pages state different amounts (₦500 vs ₦600; ₦500 vs ₦1,000 per field after a modification), so no re-issuance fee is stated as confirmed. This guide covers the slip only — not detail changes or the e-ID card.",
  "vehicle-registration-and-number-plates|0": "First version, prepared from the FRSC's NVIS pages. Those pages publish no fees or timelines, so none are stated. Change of ownership is not covered — no procedure for it appears on those pages.",
  "lagos-tenancy-dispute-mediation|0": "First version, prepared from the Lagos Ministry of Justice's Citizens' Mediation Bureau page. The Bureau's page also uses the older 'Centre' name — both names are shown, neither corrected. Lagos State only.",
  "lagos-lasrera-real-estate-complaint|0": "First version, prepared from LASRERA's complaint form. Only what the form itself shows is described; it states no fee, timeline or mediation outcome, so none is stated here. Lagos State only.",
  "nafdac-product-registration-for-small-businesses|0": "First version, prepared from NAFDAC's own small-business pages. Fees are stated only as NAFDAC's tariff dated 1 February 2020, flagged as dated wherever they appear; today's tariff is not confirmed.",
  "soncap-for-importers|0": "First version, prepared from SON's own FAQ pages. Those pages do not state certificate validity periods, processing times, the regulated-product list, or who pays the Product Certificate fee — so this guide states none of them.",
  "register-as-an-exporter-with-nepc|0": "First version, prepared from NEPC's own e-registration portal page, which states the fees, the two-year first validity and the one-working-day issuance timeline. The portal publishes no document list for business names/sole traders, and the guide says so rather than filling the gap.",
  "open-a-business-bank-account|0": "First version, prepared from GTBank's and Access Bank's own corporate account pages. The banks' requirements are stated separately, not merged: Access states a ₦50,000 opening balance and adds a search report and proof of address; GTBank's documents state no opening balance.",
  "register-a-trademark|0": "First version, prepared from the Nigerian Industrial Property Office's trademark page, which publishes the filing requirements and procedure. That page states no fees and no overall timeline, so none are stated here.",
  "cerpac-residence-permit-for-foreigners|0": "First version, prepared from the NIS's CERPAC page. Fees are stated only for the categories NIS publishes, and no processing timeline is promised, because the page states none.",
  "airline-passenger-rights-nigeria|0": "First version, prepared from the NCAA homepage's passenger-rights summary. Only that published summary is stated — no refund payment deadline is promised, because the page states none.",
  "prepaid-meter-through-map|0": "First version, prepared from NERC's consumer-rights and billing pages and its 2019 MAP notice (used only for the MAP duty and the 10-working-day installation provision). No meter price is stated: the 2019 prices are historical.",
  "jamb-change-of-course-or-institution|0": "First version, prepared from JAMB's own portal instructions for Correction of Data. No fee is stated — the instructions publish no amount.",
  "enrol-in-nhia-gifship|0": "First version, prepared from NHIA's own GIFSHIP pages. NHIA's requirements page contradicts itself on the individual premium (₦66,000 stated, against its own ₦22,000-per-person rate) — the guide names the inconsistency and tells readers to confirm the amount before paying. NHIA publishes no processing time for GIFSHIP, so none is stated.",
  "transfer-your-rsa-to-another-pfa|0": "First version, prepared from PenCom's 2023 FAQ booklet on RSA transfers. Education only — nothing here recommends which PFA to choose.",
  "programmed-withdrawal-vs-retiree-life-annuity|0": "First version, prepared from PenCom's own retirement-benefits FAQ and its 2020 FAQ booklet. Education only — the guide states PenCom's definitions and rules and recommends neither option.",
  "pay-your-lagos-water-bill|0": "First version, prepared from Lagos Water Corporation's own pages. The payment page's bank list is visibly out of date (it names banks that no longer trade under those names), so the guide does not reproduce it. No tariff, due date or complaint procedure is stated, because the Corporation's pages state none. Lagos only.",
  "complain-to-fccpc-about-a-product-or-service|0": "First version, prepared from the FCCPC's own complaint-handling page. The 1–45 day redress window is the FCCPC's own statement. No filing fee is stated — the page states none.",
  "complain-about-an-insurance-company-naicom|0": "First version, prepared from NAICOM's own FAQ page. No fee or timeline is stated — NAICOM's FAQ states neither.",
};

export function sourcePublicNote(source: SourceRec): string | null {
  const explicit = SOURCE_PUBLIC_NOTES[source.registryCode];
  if (explicit) return explicit;
  if (/^NG-HDI-SERVICE-\d+$/.test(source.registryCode)) return "Official service information checked on "+source.retrievedAt+". Confirm current instructions with the institution.";
  return null;
}

export function contactPublicNote(contact: ComplaintContact): string | null {
  return CONTACT_PUBLIC_NOTES[contact.id] ?? null;
}

export function historyPublicNote(guideSlug: string, index: number): string | null {
  return HISTORY_PUBLIC_NOTES[`${guideSlug}|${index}`] ?? null;
}

/**
 * The ONLY public wording for a claim's internal evidence status.
 * Record builders that ship claim data to the browser (fee checker,
 * document checklist) must pass statuses through this mapper — the raw
 * enum (needs_review, conflict, …) is workshop language and must never
 * reach a page, not even inside a data payload.
 */
export function evidenceStatusLabel(status: string): string {
  switch (status) {
    case "human_reviewed": return "Checked by a human reviewer";
    case "conflict": return "Sources disagree — not confirmed";
    case "needs_review": return "Taken from the official source — not yet human-reviewed";
    default: return "Not yet human-reviewed";
  }
}
