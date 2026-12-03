# Editorial Review — 2026-12-03 batch (Yewande, fact-check reviewer)

Crew: Efe (research) → Temi (writing) → **Yewande (review, separate pass)**.
Rule applied to every guide below: **verdict = DEFER — do not publish.** All six stay
`status: "draft"` in `src/lib/data.ts`, so public search, the public guide API and the
sitemap exclude them (verified: search/API filter on `published-test` only; guide pages
for non-published slugs render an "unpublished" notice with no steps). No guide in this
batch has `humanReviewedAt` set — a retrieval date is not a review date.

Publication gate check for all six (lib/evidence): would fail today on
`claim_missing_approved_evidence` + `claim_not_human_reviewed` for every claim, and
`missing_review_due_date`. That is correct behaviour.

## Sources verified live on 2026-12-03 (browser fetch, exact pages)
| Code | Page | Result |
|---|---|---|
| NG-NIS-02 (new) | immigration.gov.ng/passports/ | Live. Adult/minor/naturalisation/registration requirements + fresh steps. **No fee on page.** |
| NG-NIS-01 | passport.immigration.gov.ng (portal, linked from NG-NIS-02) | Registered as portal source; portal itself is a transactional app, content not text-fetched. |
| NG-NIMC-01 | nimc.gov.ng/nin/ | Live. Enrolment definition, eligibility, **"Enrolling for and obtaining the NIN is FREE"**, slips, guard-your-NIN advice. |
| NG-CAC-03 (new) | icrp.cac.gov.ng/support/faq/ | Live. New iCRP reservation + BN registration steps. **Internal conflict — see below.** |
| NG-CAC-01 | cac.gov.ng/services/company-registration | Opened; served a company-conversion section, NOT BN registration. **Not cited for BN steps.** Caveat updated in registry. |
| NG-NCC-01 | consumer.ncc.gov.ng/consumer-complaints/procedure-to-file-a-complaint/ | Live. Provider-first, 622 toll-free, portal, written route + zonal offices (Lagos address included). |
| NG-NERC-01 (new) | nerc.gov.ng/faq/complaints-and-redress-procedure/ | Live. CCU written complaint + acknowledgement, 15-working-day expectation, Forum, head office. |
| NG-SEC-01 (new) | sec.gov.ng/for-investors/find-a-registered-operator/ | Live (65-page register). Verify credentials/scope/status + SEC's own due-diligence warning. |
| NG-NGX-01 (new) | ngxgroup.com/ngx-download/status-of-trading-license-holders-2/ | Live download page; list "as at 16 November 2026". Status categories seen via NGX list reporting; PDF itself not parsed line-by-line in this pass. |

## Conflicts & gaps found
1. **CAC fee conflict (material).** The iCRP FAQ mixes the new iCRP flow with older CRP
   sections stating a ₦500 name-availability fee and a different account portal
   (services.cac.gov.ng). Secondary sources variously put BN registration at ₦10,000 or
   ₦20,000. **Resolution: no CAC fee stated anywhere in the guide (`costOfficial: null`).**
   Needs a current CAC fee-schedule page before any fee can be published.
2. **NIS fee unverified.** Secondary sources report revised passport fees effective
   1 Sept 2025, but the NIS primary page fetched states no fee. **Guide states no fee.**
   Needs the NIS fee page/portal price confirmation at review.
3. **NCC "free" wording not on the fetched procedure page.** "CAB services are FREE OF
   CHARGE" appears on a separate NCC FAQ page (seen in search results, not fetched as a
   source in this batch). **Guide makes no fee claim**; 622 is described as toll-free
   because the procedure page itself labels it "622 Toll Free Contact Center".
4. **Electricity state-regulator variance — UNRESOLVED.** NERC's procedure is federal.
   The spec (§4 Journey C) forbids assuming NERC regulates every state/provider. The
   draft carries an explicit in-guide Lagos/state check step and stays unpublished until
   the Lagos route (state regulator vs NERC) is verified from a primary Lagos source.
5. **NIN supporting documents.** The NIMC NIN page fetched does not list the adult
   supporting-document set. The draft deliberately does **not** list documents; a NIMC
   enrolment-requirements source must be added before publishing.
6. **NGX list granularity.** NGX claim is limited to "NGX publishes the status list,
   last updated 16 Nov 2026" — firm-level statuses were not individually verified.

## Per-guide review verdicts (Yewande)
| Guide | Claims | Verdict | Blocking reasons |
|---|---|---|---|
| first-passport-application | 3, all NG-NIS-02/01, needs_review | DEFER | Fee unconfirmed (gap 2); high-risk identity doc — needs human reviewer sign-off + review-due date |
| nin-first-enrolment | 6, all NG-NIMC-01, needs_review | DEFER | Supporting-document source missing (gap 5); high-risk — human sign-off required. Fee claim (FREE) is properly cited to the primary page |
| cac-business-name-registration | 3, NG-CAC-02/03, needs_review | DEFER | Fee conflict unresolved (gap 1) — guide correctly states no fee |
| telecom-complaint-escalation | 2, NG-NCC-01, needs_review | DEFER | Closest to publishable; still needs human review + review-due date; do not add "free" until FAQ page is a registered fetched source |
| electricity-estimated-billing-complaint | 3, NG-NERC-01, needs_review | DEFER | State-regulator variance unresolved (gap 4) — publishing the federal route alone would mislead Lagos users |
| verify-a-stockbroker-ngx | 3, NG-SEC-01/NG-NGX-01, needs_review | DEFER | High-risk finance: publication requires a qualified finance reviewer per reviewer skill; education-only framing and no-advice/no-returns language verified present |

## Notes
- Every guide: 2-sentence summary, primary action first, failure path, scam warning,
  jurisdiction tagged, Pidgin-inclusive aliases added (also added to search synonyms).
- No guide asks the user for NIN, BVN, OTP, PIN or any identifier, consistent with spec §1.
- Next actions (owner/editorial, not this crew): Lagos electricity regulator source;
  CAC fee schedule; NIS fee confirmation; NIMC enrolment-requirements page; human
  reviewers assigned per guide with review-due dates.
