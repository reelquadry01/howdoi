# Requirements Audit — 2026-12-04

Owner instruction (2026-12-04): "add requirements to where needed." Every guide in the
library (65 records in `GUIDES`, including 3 preview fixtures) was audited for whether the
real-world process behind it has requirements — eligibility, documents, fees/amounts a
source states, and pre-checks — and whether the guide's OWN sourced claims support stating them.

## The rule applied

A requirement is stated only when a claim already in the guide (with registry sources)
supports it. Each item in the new structured `requirements` field references its claim by
`claimId`; a test (`tests/smart-search.test.ts`) proves every item resolves to a claim with
at least one registry source. Where no source states requirements, the guide's page shows
"Requirements not confirmed — check with the institution before you go" and routes to the
official directories. No plausible list was invented for any guide. All guides remain in
their current status (draft/preview/published-test) — the publication gate is untouched.

## Result

- **27 guides gained a sourced Requirements block** (74 items in total).
- **38 guides are 'not confirmed'**, each with the reason recorded below.
- The block renders on the guide page (full and in-preparation views), grouped as:
  Who qualifies / Documents to bring or upload / Fees and amounts stated by the source /
  Check before you start — each item naming its source (publisher + domain).
- `FactsStrip` now counts the structured requirements where a guide has them.
- All six letter templates gained a "What to have ready" list beside the form (never
  inside the letter).

## Added — sourced requirements

| Guide | Status | Groups added (items) |
|---|---|---|
| `first-passport-application` — Apply for your first Nigerian passport | draft | Documents (2), Pre-checks (1) |
| `nin-first-enrolment` — Enrol for your NIN for the first time | draft | Eligibility (1), Fees/amounts (1), Pre-checks (2) |
| `cac-business-name-registration` — Register a business name with CAC | draft | Documents (1), Pre-checks (1) |
| `government-loans-and-support-for-small-business` — Government loans and support for a small business | draft | Eligibility (2), Documents (1), Fees/amounts (1) |
| `get-your-tax-id` — Get your Tax ID (NRS and Lagos LIRS) | draft | Documents (2), Pre-checks (2) |
| `renew-your-nigerian-passport` — Renew your Nigerian passport | draft | Documents (1), Pre-checks (1) |
| `correct-your-nin-details` — Correct your NIN details (name, date of birth, phone, address) | draft | Documents (2), Fees/amounts (1), Pre-checks (1) |
| `drivers-licence-new-and-renewal` — Get a driver's licence — first issue and renewal | draft | Eligibility (1), Documents (1), Pre-checks (1) |
| `get-a-birth-certificate` — Get a birth certificate (NPC) — children, and attestation for adults | draft | Eligibility (1), Documents (2), Pre-checks (1) |
| `unauthorised-debit` — Money left your account without your permission (unauthorised debit) | draft | Documents (1), Fees/amounts (1), Pre-checks (2) |
| `jamb-utme-registration-basics` — Register for JAMB UTME — the basics | draft | Pre-checks (2) |
| `nysc-mobilisation-registration-basics` — NYSC mobilisation — registration basics for graduates | draft | Eligibility (2), Documents (1), Fees/amounts (1), Pre-checks (3) |
| `health-insurance-nhia-enrolment` — Health insurance through NHIA — what is covered and how enrolment works | draft | Eligibility (1) |
| `open-a-pension-rsa` — Open a pension account (RSA) — the basics | draft | Eligibility (1), Documents (1), Pre-checks (2) |
| `neco-ssce-registration-and-results` — NECO SSCE — registration dates and how result checking works | draft | Pre-checks (1) |
| `account-restricted-post-no-debit` — My account was restricted (Post-No-Debit) — what to do | draft | Pre-checks (1) |
| `reactivate-dormant-account` — Reactivate a dormant bank account | draft | Eligibility (1), Documents (1) |
| `bvn-enrolment-and-linking` — Enrol for a BVN and link it to your bank accounts | draft | Documents (1), Pre-checks (1) |
| `bvn-name-mismatch-correction` — Fix a BVN name or date-of-birth mismatch | draft | Pre-checks (2) |
| `account-tiers-explained` — Tier 1, Tier 2 and Tier 3 accounts — and how to open a basic Tier 1 account | draft | Documents (1), Fees/amounts (1), Pre-checks (1) |
| `dividend-not-paid-trace-and-claim` — My dividend was not paid — how to trace and claim it | draft | Documents (1) |
| `dematerialise-paper-share-certificates` — Old paper share certificates: move them into a CSCS account | draft | Documents (1) |
| `find-your-companys-registrar` — Which registrar handles my company? (and fixing name mismatches) | draft | Documents (1) |
| `dividend-enquiry-with-registrar` — Making a dividend enquiry with your registrar: what they legitimately need | draft | Documents (1) |
| `nigeria-visa-and-entry-basics` — Nigeria visa and entry basics for visitors | draft | Eligibility (1), Documents (1), Pre-checks (2) |
| `getting-a-nigerian-sim-as-a-visitor` — Getting a Nigerian SIM card as a visitor | draft | Eligibility (2), Documents (1), Pre-checks (1) |
| `doing-business-in-nigeria-as-a-foreigner` — Doing business in Nigeria as a foreigner: registration basics | draft | Eligibility (1), Documents (1), Fees/amounts (1) |

## Not confirmed — and why

| Guide | Status | Why no requirements are stated |
|---|---|---|
| `failed-bank-transfer` — Fix a failed bank transfer | published-test | Not confirmed — the sourced claims cover the complaint route only (your bank first, then the CBN). No source states formal requirements; the guide's practical 'You will need' list covers what to have at hand. |
| `correct-nin-details-preview` — Correct your NIN details (preview) | preview | Not confirmed — preview fixture with no claims; nothing exists to source requirements from. |
| `register-a-business-preview` — Register a business (preview) | preview | Not confirmed — preview fixture with no claims; the full CAC guide carries the sourced requirements. |
| `electricity-billing-complaint-preview` — Complain about electricity billing (preview) | preview | Not confirmed — preview fixture with no claims; the full estimated-billing guide is the live draft. |
| `telecom-complaint-escalation` — Complain about your network — and escalate to the NCC | draft | Not confirmed — the sourced claims state the complaint route (provider first, then the NCC's 622 line, portal and written channels), not eligibility, documents or fees. |
| `electricity-estimated-billing-complaint` — Complain about an estimated electricity bill | draft | Not confirmed — the sourced claims state the complaint route (DisCo Customer Care Unit, NERC Forum Office, NERC head office), not a requirements list. |
| `verify-a-stockbroker-ngx` — Investing basics: check a stockbroker is registered (SEC & NGX) | draft | Not confirmed — this is a verification process, not an application: there are no eligibility criteria, documents or fees to state. |
| `nin-id-card-after-enrolment` — Get your NIN ID card after enrolment | draft | Not confirmed — the only source is NIMC's January 2019 FAQ and the guide itself records the current card process as NOT confirmed. No requirements are stated until a current NIMC source exists. |
| `voter-registration-and-pvc` — Register to vote and get your PVC — the current position | draft | Not confirmed — INEC's portal states the Continuous Voter Registration exercise has ended; no current registration requirements are published on the source, and stating any would mislead. |
| `police-character-certificate` — Get a police character certificate (POSSAP) | draft | Not confirmed — POSSAP's fetched pages state the account and application route, but no eligibility or document list. |
| `atm-swallowed-my-card` — The ATM swallowed my card — what to do | draft | Not confirmed — a bank-complaint journey; the only sourced claims are the generic bank-first and CBN-escalation route. |
| `atm-debited-no-cash` — ATM debited me but gave no cash (dispense error) | draft | Not confirmed — a bank-complaint journey; the sourced claims cover the complaint route and the (2018, date-flagged) 72-hour ATM rule, not requirements. |
| `sent-money-to-wrong-account` — I sent money to the wrong account — what to do | draft | Not confirmed — a bank-complaint journey; the only sourced claims are the generic complaint route. |
| `pos-failed-but-debited` — POS payment failed but I was debited (customer) | draft | Not confirmed — a bank-complaint journey; the only sourced claims are the generic complaint route. |
| `pos-agent-customer-dispute` — POS agent or merchant: a customer says they were debited for a failed transaction | draft | Not confirmed — a dispute journey; the only sourced claims are the generic complaint route. |
| `dispute-excess-bank-charges` — Dispute excess or unexplained bank charges | draft | Not confirmed — the sourced claims state the CBN charges guide and the complaint route; no requirements list is stated. |
| `find-your-bvn` — Forgot your BVN? How to retrieve it safely | draft | Not confirmed — a retrieval action (dial *565*0#, or visit your bank), not an application: there are no requirements to state. |
| `card-blocked-or-pin-forgotten` — Card blocked or PIN forgotten — official recovery routes | draft | Not confirmed — a bank-service journey; the only sourced claims are the generic complaint route. |
| `loan-app-harassment-and-defamation` — A loan app is harassing or defaming me — what to do | draft | Not confirmed — a complaint/protection journey; the sourced claims state the FCCPC register and complaint process, not requirements. |
| `complain-about-a-loan` — Complain about a loan: unfair charges or terms you did not agree | draft | Not confirmed — a complaint journey; the sourced claims state lender disclosure duties and the complaint routes, not borrower requirements. |
| `bank-app-or-ussd-not-working` — Bank app or USSD is down — your official alternatives | draft | Not confirmed — a service-fault journey; the only sourced claims are the generic complaint route. |
| `if-your-bank-fails-ndic` — If your bank fails: what happens to your money (NDIC) | draft | Not confirmed — an education guide: NDIC coverage facts are stated in the guide body; there is no application to have requirements for. |
| `escalate-complaint-to-cbn` — Escalate to the CBN when your bank won't resolve your complaint | draft | Not confirmed — an escalation-route guide; the letter contents it depends on are carried, sourced, in the unauthorised-debit guide's requirements. |
| `receive-money-from-abroad` — Receive money from abroad safely (diaspora remittances) | draft | Not confirmed — the sourced claims state the CBN's approved IMTO list and the NRBVN platform; no source states recipient-side requirements. |
| `microfinance-vs-commercial-bank` — Microfinance bank vs commercial bank: what actually differs for your money | draft | Not confirmed — an education/comparison guide; account-opening requirements are carried, sourced, in the account-tiers guide. |
| `savings-fixed-deposit-treasury-bills-basics` — Savings, fixed deposits and treasury bills: the basics (education only) | draft | Not confirmed — an education guide. (DMO's minimum-subscription wording was truncated in the retrieved source, so no figure is stated.) |
| `unclaimed-dividends-explained` — Unclaimed dividends: what they are, where they go, how to claim yours | draft | Not confirmed — an explanation guide; the actionable document requirement (the e-dividend mandate form) is carried, sourced, in the dividend-not-paid and registrar guides. |
| `arriving-at-a-nigerian-international-airport` — Arriving at a Nigerian international airport: what to expect | draft | Not confirmed — an arrival guide, not an application: FAAN's sourced claims cover airport services and lost property, not entry requirements (visa requirements live in the visa guide). |
| `money-in-nigeria-for-visitors` — Money in Nigeria for visitors: naira, cards, transfers and changing currency safely | draft | Not confirmed — an education guide; the sourced claim states only that CBN-listed Bureaux De Change are authorised. No exchange rates or requirements are stated. |
| `network-codes-that-work-everywhere` — Network codes that work on every network | draft | Not confirmed — a reference guide to the NCC harmonised codes (the codes themselves live in the /codes directory); there is no process to have requirements for. |
| `default-sim-pins-change-yours-now` — Default SIM PINs — change yours now | draft | Not confirmed — a safety guide; the one factual item of that kind (MTN's published default) is the guide's subject itself, stated in its body. |
| `set-up-sim-lock` — Set up SIM lock on your phone | draft | Not confirmed — a device-settings procedure from manufacturer/network instructions; no eligibility, documents or fees exist for it. |
| `puk-and-blocked-sim-recovery` — PUK and blocked SIM: how to recover your line | draft | Not confirmed — a recovery procedure; the sourced claims describe the PUK and the routes to the network, not a requirements list. |
| `check-if-a-phone-is-genuine` — Check if a phone is genuine before you buy | draft | Not confirmed — a checking process against the NCC Approved Handsets register; nothing to apply for. |
| `sim-swap-fraud-protect-yourself` — SIM swap fraud: protect yourself, and act fast | draft | Not confirmed — a protective-actions guide; the sourced claims state defensive steps and two banks' freeze codes, not requirements. |
| `emergency-numbers-in-nigeria` — Emergency numbers in Nigeria: 112, 122 and your state | draft | Not confirmed — a reference guide (the numbers live in the /codes directory); no process, no requirements. |
| `getting-around-nigerian-cities` — Getting around Nigerian cities | draft | Not confirmed — LAMATA's retrieved pages state its role and service areas, and expressly no fares, timetables or card steps; nothing to build requirements from. |
| `staying-safe-and-who-to-call-in-nigeria` — Staying safe in Nigeria, and who to call when something goes wrong | draft | Not confirmed — a cross-linking safety guide that deliberately duplicates nothing; requirements live in the guides it links to. |

## Yewande review note

Each added item was checked against its claim: the item may shorten the claim for
readability but adds no fact, figure or document the claim does not state. Two deliberate
judgements: (1) the NIPC fee item names no figure in the requirements block — the claim's
fee wording is carried in the guide with its re-confirm note, because older figures
conflict; (2) the account-tiers fee item is labelled Payment-Service-Bank-framework-only,
exactly as its claim is scoped. Verdict: the block is fit to render on draft pages under
their existing status labels; publication of any guide still waits for the named human
reviewer, as before.
