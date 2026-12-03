# Editorial Review — 2026-12-03 Guide Expansion Wave 2B (Yewande, fact-check reviewer)

Crew: Efe (research, incl. four parallel research passes) → Temi (writing) → **Yewande (review, separate pass)**.
Owner trigger: "we don't have enough guides yet."
Rule applied to every guide below: **verdict = DEFER — do not publish.** All eight stay
`status: "draft"` in `src/lib/data.ts`; public search, the public guide API and the
sitemap exclude drafts. No guide has `humanReviewedAt` set — a retrieval date is not a
review date. Publication gate check for all eight (lib/evidence): would fail today on
`claim_missing_approved_evidence` + `claim_not_human_reviewed` for every claim, and
`missing_review_due_date`. That is correct behaviour.

**Result: 8 of 9 targets drafted; 1 dropped (WAEC). 17 new sources (NG-CBN-04…09,
NG-NIBSS-01/02, NG-JAMB-01/02, NG-NYSC-01/02/03, NG-NHIA-01, NG-PENCOM-01/02,
NG-NECO-01/02), all `linkVerdict` unset → visitor-facing "Not yet verified" until Sule
runs genuineness corroboration. New categories added: `education-exams`, `health`,
`work-pensions`. IA integration: the taxonomy crew mapped all eight guides into
exactly one primary sub-section each (taxonomy.test.ts green).**

## Per-guide verdicts

### 1. Open a basic (Tier 1) bank account — `open-a-tier-1-bank-account` — DEFER (high-risk finance)
- Claims (5): tier-one simple-documentation window (CBN Fin Inclusion FAQ Q4);
  PSB-framework basic information list; Dec 2023 BVN-or-NIN circular (CBN BVN page);
  PSB caps; verification conflict claim.
- **Scope discipline:** the ₦50,000 single-deposit / ₦300,000 cumulative-balance caps
  and the basic-information list are stated ONLY as CBN's Payment Service Bank
  framework figures. No general all-banks CBN page retrieved states Tier 1 caps or a
  daily limit — the guide says so and tells readers to confirm their own bank's limits.
  No opening fee claimed (costOfficial null).
- **CONFLICT recorded (claim-tier1-verification-conflict):** the July 2021 PSB text
  ("evidence of information… is not required") vs the December 2023 circular (BVN or
  NIN, electronically retrieved at onboarding). Guide follows the 2023 position.
- Publish blockers: human reviewer + review-due date; Sule verdicts on NG-CBN-04/05/09;
  a general-banks Tier 1 source, if CBN publishes one, should replace the PSB scoping.

### 2. Get your BVN — and keep it safe — `bvn-enrolment-and-safety` — DEFER (high-risk identity/finance)
- Claims (6): single identity across all banks; enrolment steps (NIBSS + CBN agree);
  no expiry (CBN press release, 10 May 2023); *565*0# retrieval (CBN 2015 release,
  **date-flagged in the step text**); BVN is not an account number (CBN 2015);
  NIBSS confidentiality rule.
- **Deliberately NOT stated:** "11-digit" (not on the CBN/NIBSS pages fetched), any
  enrolment fee or "free" (no fetched page states one — costOfficial null), any USSD
  charge. Safety framing balances NIBSS ("never share") against CBN 2015 (giving BVN
  for a legitimate transaction is safe): the guide's rule is "authorised institution,
  legitimate transaction only; never unsolicited" — heavy scam warning as briefed.
- Minor source difference noted: NIBSS says "SMS for pickup", CBN says the SMS carries
  the BVN — guide carries both wordings attributed.

### 3. Unauthorised debit & ATM dispense error — `unauthorised-debit-and-atm-dispense-error` — DEFER (high-risk finance)
- Gap check first, as briefed: the letter template existed but NO guide did — the
  published failed-transfer guide expressly routes unauthorised debits away. Guide
  drafted; no duplication.
- Claims (7): bank-first + 2 weeks / 30 days (CBN Lodge a Complaint + 2018 FAQ Q16);
  **72-hour ATM dispense rule — from CBN's 2018 CPD FAQ Q18 only, date-flagged in the
  step text** (the Lodge a Complaint page does not mention dispense errors);
  acknowledgement copy (Q33); CBN's complaint-letter checklist incl. "do NOT include
  PIN & Passwords" (NG-CBN-01); CPD escalation; CBN charges no redress fee (Q28);
  **gap claim: CBN's retrieved pages state NO unauthorised-debit-specific timeline** —
  secondary figures (3–5 working days etc.) rejected.
- Publish blocker beyond the usual: the 72-hour figure needs a current CBN source at
  human review; if none exists, the dated framing must survive editing.

### 4. JAMB UTME registration basics — `jamb-utme-registration-basics` — DEFER
- Claims (6): mandate/name (JAMB Mandate page); profile code via "NIN <number>" to
  55019/66019 from an unused GSM line (JAMB homepage FAQ, quoted verbatim); GSM number
  cannot be changed; displayed windows; NIN Alignment Service; fee gap claim.
- **Seasonal discipline:** the 2027/2028 window (3 Dec 2026 – 15 Jan 2027) and UTME
  window (15–26 Mar 2027) are quoted exactly as JAMB's homepage displayed them at
  retrieval (2026-12-03), and the guide instructs readers to re-confirm on jamb.gov.ng.
  **CONFLICT recorded:** secondary reports give the exam end as 25 March; JAMB's own
  display says 26 March — guide quotes JAMB only.
- **Omitted, not guessed:** registration fee, ePIN process, CBT-centre registration
  step — none stated on the JAMB pages fetched (press figures ₦7,200/₦8,700 rejected).
  costOfficial null. This guide goes stale fastest — review-due date must be set
  before the displayed window closes.

### 5. NYSC mobilisation registration basics — `nysc-mobilisation-registration-basics` — DEFER
- Claims (7), all from NYSC's own registration-requirements page (opened live in this
  pass; page copy crawled 2026-11-02) and exemption page (crawled 2026-11-01):
  Senate-list gate; functional email + Nigerian GSM; correct matriculation number;
  no-proxy + biometric warning + photo specs; the ₦2,786.24 charge; special cases;
  over-30 exemption under Decree 1993 s.2(1).
- **Fee honesty:** ₦2,786.24 is NYSC's own figure and is presented as OPTIONAL
  (call-up number by SMS + online printing), with NYSC's free alternative (collect
  from your school) and no-repay rule stated alongside — it is in `costOfficial`
  with that framing. No batch dates/timetable stated (none on the pages fetched).
- NYSC's exemption page spells NBTE as "NTBE" — recorded as a site typo, not copied.
  Foreign-trained route is pointed to NYSC's separate requirements, not summarised
  from third-party reproductions (the widely copied requirements text was NOT used).

### 6. Health insurance through NHIA — `health-insurance-nhia-enrolment` — DEFER (high-risk health)
- Claims (6) from NHIA's homepage only: NHIS Act (2004) + NHIA Act (2022); routes
  (organised private sector covers employee + spouse + four biological children,
  additional dependants may enrol; informal sector covered; GIFSHIP for those who are
  not civil/public servants); BHCPF + Vulnerable Fund; 10% drug co-payment; fee gap;
  LASHMA gap.
- **Name currency (ADR-010) — flagged nuance:** "National Health Insurance Authority"
  is confirmed from NHIA's own page title. The "formerly NHIS" recognition line rests
  on NHIA's own citation of the NHIS Act (2004) beside the NHIA Act (2022); NHIA's
  homepage does not literally say "formerly NHIS". Acceptable as a recognition line,
  but the human reviewer should confirm against an NHIA About/History page.
- **No enrolment steps, no premium:** NHIA's homepage states neither, and third-party
  GIFSHIP prices conflict (₦22,000 / ₦45,000 / ₦66,000). Guide instructs readers to
  confirm the premium with NHIA before paying anyone. costOfficial null.
- **LASHMA:** no LASHMA page could be retrieved (lagosstate.gov.ng failed to load;
  lashma.com firewall-blocked the fetcher). The guide carries a differs-by-state
  routing note naming LASHMA as Lagos's agency and states NOTHING about ILERA EKO
  branding, steps, USSD or prices — secondary reports conflict even on the USSD
  format. Lagos content requires a live-browser pass on LASHMA's own pages.

### 7. Open a pension account (RSA) — `open-a-pension-rsa` — DEFER (high-risk finance; education only)
- Claims (6) from PenCom's 2020 FAQ booklet: CPS coverage (public service + private
  orgs with 3+ employees; Micro Pension Plan for <3/self-employed); PenCom regulates,
  PFA holds the account; RSA documents list (Part II Q1, verbatim); PFA choice is the
  employee's exclusive right (Q7); one RSA for life (Q2); rate conflict claim.
- **CONFLICT recorded (claim-pencom-rate-conflict):** PenCom's 2020 booklet says
  minimum 18% total (10% employer + 8% employee); PenCom's older web FAQ says
  employer minimum 7.5%. The guide states NO contribution rate (NG-PENCOM-02 carries
  `verificationStatus: "conflict"`). No RSA-opening fee stated (booklet states none;
  its "no cost" line concerns employer codes — explicitly not repurposed).

### 8. NECO SSCE registration & results — `neco-ssce-registration-and-results` — DEFER
- Claims (4) from NECO's homepage + results portal: 2027 SSCE Internal dates quoted
  exactly as NECO announced them (registration 2 Nov 2026 – 26 Feb 2027; late
  27 Feb – 5 Mar 2027 "WITHOUT ANY EXTENSION"; exam 1 Apr – 11 May 2027);
  Internal vs External definitions; token-based, account-based result checking with
  tokens purchased on results.neco.gov.ng itself.
- **No prices:** NECO states no registration fee on its homepage and no token price
  on its portal — both omitted; third-party token prices conflict and were rejected.
  No form-field step list (portal text extraction carried none).

### 9. WAEC — DROPPED from this wave
- waecdirect.org as fetched returned its privacy-policy text — no checking steps, no
  card/e-PIN requirement, no fee; waec.org.ng failed to load; the WAEC registration
  how-to page could not be fetched (rate limit). Third-party WAEC step lists and
  e-PIN prices were NOT used. Recorded as claim-waec-dropped inside the NECO guide.
- **Follow-up required:** one live-browser pass over WAECDIRECT's checker form + FAQ
  and registration.waecdirect.org before any WAEC guide is drafted.

## Overlap notice — parallel Banking & Money mega-wave (for the parent/Yewande to resolve)
While this wave was in flight, the Banking & Money mega-wave crew (commit `7484108`,
which also swept this wave's `data.ts` additions into HEAD) drafted its own banking
guides. No slug collisions, and all eight Wave 2B guides are in HEAD exactly once —
but three topical overlaps now exist between DRAFT sets and should be merged or
deliberately differentiated before any of them is human-reviewed for publication:
- `open-a-tier-1-bank-account` (2B) ↔ `account-tiers-explained` (mega-wave)
- `bvn-enrolment-and-safety` (2B) ↔ `bvn-enrolment-and-linking`, `find-your-bvn`,
  `bvn-name-mismatch-correction` (mega-wave split BVN into sub-topics; 2B is one
  combined enrolment + safety guide with the dated *565*0# claim)
- `unauthorised-debit-and-atm-dispense-error` (2B) ↔ `atm-debited-no-cash` and
  `pos-failed-but-debited` (mega-wave; the ATM half overlaps, the unauthorised-debit
  half and the CBN gap claim are 2B-only)
Nothing is published, so no visitor sees duplication yet — but the deduplication
decision should not be left to whichever set reaches human review first.

## Cross-cutting
- All institution names verified for currency from the institutions' own sites in
  this pass: CBN, NIBSS (Nigeria Inter-Bank Settlement System Plc), JAMB (Joint
  Admissions and Matriculation Board), NYSC (National Youth Service Corps), NHIA
  (National Health Insurance Authority — see the formerly-NHIS nuance above), PenCom
  (National Pension Commission), NECO (National Examinations Council). No renames
  found beyond NHIA/NHIS.
- Pidgin + plain-language aliases added per guide ("atm no pay me but dem debit me",
  "i wan write jamb", "i wan serve", "bvn na scam", …). State-variance routing:
  NHIA guide routes state schemes per state (LASHMA named for Lagos, details
  unconfirmed); NYSC foreign-trained route separated; all other guides are federal
  schemes that do not vary by state.
- Dated-source discipline: claims resting on dated documents (CBN 2015 BVN release,
  CBN 2018 CPD FAQ, PenCom 2020 booklet, NYSC pages crawled Nov 2026) are
  date-flagged in the guide text or history, not presented as freshly confirmed.
- Tests: full suite 95/95 pass (incl. taxonomy + 70-query search regression);
  typecheck clean; production build passes. Sule has NOT corroborated any of the 17
  new sources — all render "Not yet verified" to visitors, correctly.
