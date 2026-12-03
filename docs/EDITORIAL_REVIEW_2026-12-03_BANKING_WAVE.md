# Editorial Review — Banking & Money Mega-Wave (2026-12-03)

Crew: Efe (research) / Temi (writing) / Yewande (review). Owner instruction: "for banking and money you should have MORE — let's start having MANY guides", plus the dividend/shares cluster inside Banking & Money → Investing, plus the institution-level IA rule.

## Result

- **26 new draft guides** added to `src/lib/data.ts`, all `status: "draft"`, `humanReviewedAt: null`, every claim `evidenceStatus: "needs_review"`. **Nothing published.**
- **17 new source records** (NG-CBN-04…09, NG-NIBSS-01…03, NG-NDIC-01, NG-FCCPC-02…03, NG-DMO-01, NG-SEC-02…04, NG-CSCS-01), all `content_retrieved` 2026-12-03, **no `linkVerdict` set** — every new link displays "Not yet verified" until Sule corroborates.
- All 26 guides carry a `sectionSlug` in the owner's sub-section taxonomy (transfers-payments, atm-cards-pos, accounts-bvn, charges-complaints, loans-credit, savings-basics, shares-brokers, dividends) and end with a "Still stuck?" escalation + letter-template route.
- **Institution-level IA:** new `BANK_COMPLAINT_CONTACTS` registry derived from `INSTITUTION_GROUPS.banks` (24 banks) — complaint URL/email/phone all `null`, `needs_review`. Structure only: a bank's contacts may be filled solely from that bank's own official site after Sule verification. Guides with per-bank variation say so and route there instead of duplicating per-bank guides.
- Tests: **95/95 pass** (incl. taxonomy suite — all guides have exactly one primary sub-section), typecheck clean, production build passes.

## Guides drafted (26)

Banking & money (21): atm-swallowed-my-card · atm-debited-no-cash · sent-money-to-wrong-account · pos-failed-but-debited (customer) · pos-agent-customer-dispute (agent/merchant) · account-restricted-post-no-debit · reactivate-dormant-account · dispute-excess-bank-charges · bvn-enrolment-and-linking · find-your-bvn · bvn-name-mismatch-correction · account-tiers-explained · card-blocked-or-pin-forgotten · loan-app-harassment-and-defamation · complain-about-a-loan · bank-app-or-ussd-not-working · if-your-bank-fails-ndic · escalate-complaint-to-cbn · receive-money-from-abroad · microfinance-vs-commercial-bank · savings-fixed-deposit-treasury-bills-basics (education only).

Investing — dividends & shares cluster (5), companion to the existing `verify-a-stockbroker-ngx` draft (no duplication): dividend-not-paid-trace-and-claim · unclaimed-dividends-explained · dematerialise-paper-share-certificates · find-your-companys-registrar · dividend-enquiry-with-registrar.

## Dropped / not drafted (0 topics dropped outright; limits recorded instead)

Every target topic was drafted, but several carry explicit sourcing limits that Yewande must clear:

- **ATM/POS reversal timelines — NOT STATED anywhere.** No primary source retrieved confirms a universal deadline; guides say so rather than quoting the commonly circulated figures.
- **Excess charges figures are dated Dec 2019** (CBN press release on the revised Guide to Charges). A further Guide revision has been reported — figures must be re-checked against the current Guide before publication.
- **IMTO list is dated 28 Feb 2021** — used only for "CBN approves and lists IMTOs"; operator status must be re-verified at publication.
- **CSCS dematerialisation source is from 2016** (CSCS staging site) — migration-form process to be re-confirmed on CSCS's current site.
- **Dormant-account affidavit point:** the CBN FAQ retrieval was truncated mid-sentence, and secondary coverage reports a March 2026 CBN simplification circular. Guide flags the affidavit as "confirm with your bank".
- **Tier 1 limits** (₦50k single deposit / ₦300k cumulative) are stated from CBN's **PSB** framework and labelled as such — not generalised to all banks.
- **BVN USSD fee — NOT quoted.** NIBSS's own support page states no fee for *565*0#; third-party fee claims were rejected.
- **DMO's "risk-free/safest" characterisation is NOT repeated** as a HowDoI promise in the savings/T-bills guide; only the FGN's legal payment obligation is stated. No returns quoted anywhere; no investment advice.

## Overlaps skipped / coordination

- Checked the tree first: Wave 2B's BVN / account-opening / unauthorised-debit guides were **not yet in data.ts** when this wave was written. Possible future overlap: `bvn-enrolment-and-linking` vs 2B's BVN guide, and `account-tiers-explained` vs 2B's `open-a-tier-1-bank-account` (already in the taxonomy fallback map). Both of this wave's guides carry a coordination note in their history — merge/retire rather than publish both.
- Unauthorised-debit as a standalone guide was **not** duplicated (2B owns it; the taxonomy already maps `unauthorised-debit-and-atm-dispense-error` to them). This wave's `atm-debited-no-cash` is the dispense-error customer problem and cross-refers to the unauthorised-debit route.

## Yewande verdicts

**DEFER — all 26.** High-risk finance/identity content; no named human reviewer or review-due dates; specific pre-publication checks recorded per guide above (current Guide to Charges, current IMTO list, CSCS current forms, dormant affidavit wording, NDPA registry entry still pointing at nccc.gov.ng — Sule flag carried into the loan-app guide). The publication gate must keep failing on every one of these until a named human reviewer signs off.
