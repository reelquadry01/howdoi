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

---

## Yewande re-review — dedupe/merge of Wave 2B ↔ Banking mega-wave overlaps (2026-12-03)

Ordered before human review so no reviewer ever sees two versions of the same journey. All surviving guides remain `status: "draft"`, every claim `needs_review` (or stricter), **verdict: DEFER — all of them, still.** Nothing was published by this merge.

### Cluster 1 — Tier accounts: MERGED into `account-tiers-explained` (v2)
- 2B's `open-a-tier-1-bank-account` is **retired** (redirects via `RETIRED_GUIDE_SLUGS`; its aliases moved into the survivor).
- Stronger sourcing kept per claim: PSB scope labels intact on every PSB-derived claim (`claim-cbn-tier1` §3.6, `claim-tier1-basic-info` §6.0, `claim-tier1-psb-caps` §6.0); the tiered-KYC purpose claim (CPD FAQ Q21) and the simple-documentation claim (Financial Inclusion FAQ Q4) both survive.
- The 2021-vs-2023 conflict claim (`claim-tier1-verification-conflict`, evidenceStatus `conflict` — the stricter label) is retained and resolved to the **December 2023** position (BVN or NIN, electronically retrieved at onboarding). The 2021 "no verification required" line is never presented as the current ID rule.
- One primary sub-section: `accounts-bvn`.

### Cluster 2 — BVN: SPLIT structure kept (banking wave's), 2B combined guide retired
- `bvn-enrolment-and-safety` is **retired** → redirects to the hub, `bvn-enrolment-and-linking` (v2). Split guides are more findable; the combined guide's content was distributed, not dropped:
  - **Hub (`bvn-enrolment-and-linking`)** carries the safety content in full: `claim-bvn-no-expiry` (2023 release), `claim-bvn-not-account` (2015 release), `claim-bvn-safety` (NIBSS privacy policy), a `keep-it-safe` step, a `no-expiry` step, and the NIBSS "no employee will ever ask" scam line.
  - **`find-your-bvn`** keeps the current NIBSS Contact Centre claim (*565*0#) AND the dated 2015 CBN claim for the same code (`claim-bvn-ussd-2015`, date-flagged) — both provenances survive.
  - **`bvn-name-mismatch-correction`** now carries the 2021-framework record-change rule (from `claim-bvn-no-expiry`'s statement) where correction readers need it.
- No claim lost: every 2B BVN claim id exists in exactly one surviving guide (checked in tests/dedupe.test.ts).

### Cluster 3 — Unauthorised debit vs ATM dispense error: SPLIT CLEANLY
- 2B's combined `unauthorised-debit-and-atm-dispense-error` is **retired** → redirects to the new **`unauthorised-debit`** guide (section `charges-complaints`), which carries only the unauthorised-debit claims, including the gap claim (`claim-no-unauth-timeline`: CBN's retrieved pages state NO unauthorised-debit-specific timeline — secondary figures remain rejected).
- **`atm-debited-no-cash`** (v2) absorbed the ATM half, including `claim-atm-72-hours` — which lives **only** there, sourced to CBN's **2018** CPD FAQ Q18 and date-flagged in the step text, exactly as the FAQ supports. Its v1 "no timeline stated" position is superseded only to that dated extent; no current universal deadline is claimed anywhere.
- The two journeys stay distinct, matching the search guard (DISTINCT_PROBLEM_MARKERS).

### Source-registry collision found and fixed (material)
The two waves had registered **duplicate source records under the same codes NG-CBN-04…09 and NG-NIBSS-01/02 — in five cases pointing at different documents** (e.g. NG-CBN-05 was both the Dormant Accounts FAQ and the PSB framework; NG-CBN-06 was both the 2019 charges release and the 2018 CPD FAQ). Since `sourceByCode` resolves first-match, several 2B claims were silently citing the wrong documents. Resolution (61 unique records, zero duplicates, pinned by tests):
- NG-CBN-04 = CBN BVN page (duplicates merged) · NG-CBN-05 = Dormant Accounts FAQ · NG-CBN-06 = 2019 charges press release · **NG-CBN-07 = 2018 CPD FAQ (single merged record: Q16/Q17/Q18/Q21/Q28/Q33)** · NG-CBN-08 = IMTO list (Feb 2021) · **NG-CBN-09 = PSB framework (single merged record: §3.6 + §6.0)**
- New codes for the 2B-only documents: **NG-CBN-10** (2023 BVN no-expiry release), **NG-CBN-11** (2015 BVN/Forex release), **NG-CBN-12** (Financial Inclusion FAQ), **NG-NIBSS-04** (NIBSS Privacy Policy). NG-NIBSS-01 = NIBSS BVN page (merged), NG-NIBSS-02 = NIBSS Contact Centre.
- Every claim in every guide now resolves to exactly one source record, and the records match the claims' locators (verified programmatically + tests/dedupe.test.ts).

### Counts after dedupe
51 guides total: **47 draft**, 1 published-test (failed-bank-transfer), 3 preview fixtures. Retired: 3 slugs (all redirect, none dead-ends). Tests: 140/140 pass (incl. 13 new dedupe tests + the 70-query search regression, still green); typecheck clean; production build passes.
