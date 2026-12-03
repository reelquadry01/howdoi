# Editorial Review — 2026-12-03 Business & Money Essentials wave (Yewande, fact-check reviewer)

Crew: Efe (research) → Temi (writing) → **Yewande (review, separate pass)**.
Rule applied to every guide below: **verdict = DEFER — do not publish.** All three stay
`status: "draft"` in `src/lib/data.ts`; public search, the public guide API and the
sitemap exclude drafts, and draft guide pages render an "unpublished" notice with no
steps. No guide has `humanReviewedAt` set — a retrieval date is not a review date.

Publication gate check for all three (lib/evidence): would fail today on
`claim_missing_approved_evidence` + `claim_not_human_reviewed` for every claim, and
`missing_review_due_date`. That is correct behaviour.

## Owner corrections applied in this wave (2026-12-03)
1. **FIRS no longer exists under that name.** The federal tax authority is the
   **Nigeria Revenue Service (NRS)** under the 2025 tax reform Acts (NRS
   (Establishment) Act 2025 repealed the FIRS (Establishment) Act 2007). Verified on
   NRS's own site, nrs.gov.ng. In the tax guide, "FIRS" appears ONLY as (a) a search
   alias and (b) one "formerly called FIRS" recognition line. Never a headline.
2. **TaxPro Max is the OLD portal name.** The current platform is **Rev360** —
   verified on NRS's own Rev360 FAQ PDF hosted on nrs.gov.ng ("Rev360 is the Nigeria
   Revenue Service's new tax administration platform… designed to replace TaxProMax as
   the unified NRS digital tax platform"), corroborated by NRS's own consultant portal
   (tcp.nrs.gov.ng, headed "Nigeria Revenue Service - Rev360") and the taxpayer
   self-service portal at selfservice.nrs.gov.ng. "TaxPro Max" appears only as a
   "formerly called" line + search alias.
3. **Joint Tax Board → Joint Revenue Board (JRB)** under the Joint Revenue Board
   (Establishment) Act 2025 (signed 26 June 2025; transition announced at the Board's
   158th meeting, 10 Dec 2025, reported on an official state revenue service site,
   eirs.gov.ng). JTB kept as alias + "formerly" line only.
4. **LIRS name UNCHANGED.** LIRS's own FAQ (fetched live) still operates as the Lagos
   Internal Revenue Service and itself cites the Nigeria Tax Act / NTAA 2025. No rename.
5. **Standing owner rule applied:** every institution/portal name in these guides was
   validated on the institution's own current site (BOI, CBN, SMEDAN, LSETF, NRS,
   LIRS, NIMC). Old names get a visible "formerly called X" reference + search alias —
   never a headline, never silently dropped where recognition helps.

## Sources verified live on 2026-12-03 (browser fetch, exact pages)
| Code | Page | Result |
|---|---|---|
| NG-CBN-03 (new) | cbn.gov.ng/dfd/msmes.html | Live. Lists MSMEDF, AGSMEIS, CIFI, TCF, NYIF, YEDP, TIES as channels for low-cost financing to women/youth entrepreneurs. **No eligibility, no application route on the page.** |
| NG-BOI-01 (new) | boi.ng | Live. Oldest/largest DFI; MyBOI Portal "NOW LIVE — Apply, track and manage your loan application process for all BOI facilities"; homepage references the FG N75 Billion MSME Intervention Program. **No eligibility list, no steps on homepage.** |
| NG-SMEDAN-01 (new) | smedan.gov.ng/our-programs/ssp/ | Live. SSP = support programme (capacity building, market access, networking, funding opportunities) for Nigerian citizens owning/managing MSMEs; applications via official SMEDAN channels as announced. **Not a direct-lending page.** |
| NG-LSETF-01 (new) | lsetf.ng/content/msme-loan-programme | Live. Main schemes 9% p.a.; Micro ₦50k–₦500k/12mo; SME ₦500k–₦5m/24–36mo; 5% equity; full requirements lists; apply via loans.lsetf.ng. LGA sub-schemes at 5% kept separate. |
| NG-NRS-01 (new) | nrs.gov.ng/uploads/FA_Qs_Rev360_*.pdf | Live, NRS's own FAQ. Rev360 replaces TaxPro Max; migration not re-registration; Tax ID auto-generated (individual at NIMC registration, corporate at CAC incorporation); retrieval at taxid.nrs.gov.ng (Individual: NIN or NINAuth Share Code; Corporate: BN/RC/IT number); go-live 30 April 2026, phased. |
| NG-NRS-02 (new) | nrs.gov.ng/taxpayer-services/get-a-tax-id | NRS service page: "go to the National Tax ID portal and provide your foundational identity (NIN for individuals and CAC Number for non-individuals)". Page renders via JS; wording confirmed against NG-NRS-01. |
| NG-LIRS-01 (new) | lirs.gov.ng/faq | Live. Individual PayerID via e-Tax (BVN + DOB → PayerID by email/SMS); corporate via CAC Reg No. + company details; Director's Tax PayerID required for corporate completion. |
| NG-NIMC-04 (new) | nimc.gov.ng/pdfs/FAQs_January_2019.pdf | Live but **DATED January 2019**. Section 4 is the only NIMC card guidance retrieved. See conflict 3. |

All eight new sources carry `linkVerdict` unset → visitor-facing status **unverified**
(Sule has not run genuineness corroboration on them; the registry-wide test still
asserts no source claims `genuine_verified`). NRS name/portal corroboration above is
editorial verification for naming, recorded here — it does NOT set Sule's link verdicts.

## Conflicts & gaps found
1. **LSETF rate conflict (secondary vs primary).** A secondary source claimed the
   portal FAQ states 5%. The official programme page fetched states **9% per annum**
   for the main Micro/SME schemes; 5% appears on the same page only for specific
   LGA/LCDA sub-schemes. Guide uses the primary page's 9% for the main schemes and
   does not generalise. LSETF spells LASRRA as "LASSRA" on its own page — guide uses
   the correct LASRRA spelling and the claim records the page's spelling.
2. **Tax fee claims in secondary sources rejected.** Secondary explainers variously
   claim TIN/Tax ID is "free" or give timelines (minutes/days). **No fetched NRS or
   LIRS primary page states a fee or 'free'** for Tax ID retrieval or PayerID
   creation → both guides state no fee (`costOfficial: null`). Same discipline as the
   CAC fee conflict in batch 1.
3. **NIN card evidence is dated (material).** The only NIMC document retrieved that
   covers the physical card is the **January 2019** FAQ (e-ID/GMPC, pickup at
   enrolment centre after SMS, touch.nimc.gov.ng status page, "free at first issuance
   for now"). No current NIMC page fetched explains today's card process. The guide
   dates every card claim to 2019 and states plainly that the current process is
   **not confirmed** — nothing about a current card rollout is asserted. This alone
   blocks publication.
4. **CBN intervention status uncertainty.** A secondary site claimed CBN suspended
   new applications under some intervention facilities (Dec 2023). Not verified on
   any primary page; NOT stated in the guide. The guide claims only what CBN's own
   MSMEs page lists, and explicitly notes the page gives no application route.
5. **SMEDAN "loans" in secondary sources rejected.** Specific SMEDAN-branded loan
   amounts/partnerships appear only in secondary/partner material, not on the fetched
   SMEDAN primary page. Guide describes SMEDAN strictly as a support agency per its
   own programme page.
6. **BOI depth gap.** BOI eligibility, facility-level rates and portal steps were
   NOT on the fetched homepage. Guide states only the portal's existence/purpose.
   A BOI facilities/portal source is required before any deeper BOI content.
7. **ConfirmYourselfBox wiring.** The guide-page "How to confirm this yourself" box
   is currently hardcoded for CBN on the one published guide; per-guide domain wiring
   (nrs.gov.ng, lsetf.ng, nimc.gov.ng…) is a publish-time task for the builder crew —
   noted, not silently fixed here. Draft pages do not render steps publicly anyway.

## Outdated-name sweep (owner instruction)
- **This wave:** FIRS→NRS, TaxPro Max→Rev360, JTB→JRB handled as above.
- **Flagged, not mine to fix:** registry entry **NG-NDPA-01** still points to
  nccc.gov.ng (a different agency's site) for the Nigeria Data Protection Act — Sule
  already flagged this (LINK_VERIFICATION_2026-12-03.md); recommendation stands:
  re-point to ndpc.gov.ng and re-verify. No other registry publisher names in the
  files touched by this wave were found outdated (CBN, NCC, NIMC, NIS, CAC, NERC,
  SEC, NGX, FCCPC all match their own current sites).

## Per-guide review verdicts (Yewande)
| Guide | Claims | Verdict | Blocking reasons |
|---|---|---|---|
| government-loans-and-support-for-small-business | 5 (NG-LSETF-01, NG-BOI-01, NG-CBN-03, NG-SMEDAN-01), needs_review | **DEFER** | High-risk finance: needs a named human reviewer + review-due date; BOI depth gap (conflict 6); CBN scheme status uncertainty (conflict 4). Scam warning (fake FG grants) verified present and prominent; CAC cross-link present |
| get-your-tax-id | 5 (NG-NRS-01/02, NG-LIRS-01), needs_review | **DEFER** | High-risk tax: human reviewer + review-due date required; fee position unresolved by design (conflict 2); Rev360 rollout is phased per NRS's own FAQ — reviewer must confirm the guide's migration wording still matches NRS's live FAQ at publish time |
| nin-id-card-after-enrolment | 3 (NG-NIMC-04 only), needs_review | **DEFER** | High-risk identity + **dated evidence** (conflict 3): cannot publish card guidance sourced to a 2019 FAQ until a current NIMC source confirms today's process; links/extends the NIN enrolment draft as required |

## Addendum — owner state-coverage rule (2026-12-03, applied same day)
State coverage is **all 36 states + FCT**; Lagos stays first in depth but is never
presented as universal. Applied to this wave: the tax guide's LIRS section now states
explicitly that LIRS is the Lagos example, that every state has its own internal
revenue service, and that names/portals/requirements differ by state; the credit
guide's LSETF section now states the scheme is Lagos-only and differs by state, and
routes non-Lagos readers to their own state's equivalent. The NIN card guide is a
federal (NIMC) topic and is nationwide as written. Per-state guides for other states
require per-state primary sources before drafting — Lagos facts are never copied to
another state.

## Notes
- Every guide: 2-sentence summary, primary action first, failure path, scam warning,
  jurisdiction tagged (federal + Lagos where applicable), Pidgin-inclusive aliases
  added to the guides and to `src/lib/search.ts` synonyms.
- No guide asks the user for NIN, BVN, OTP, PIN or any identifier — the tax guide
  explicitly tells users to enter their NIN only on NRS's own portal, consistent
  with spec §1.
- Next actions (owner/editorial, not this crew): assign named human reviewers +
  review-due dates for all three; fetch a BOI facilities/portal source; obtain a
  current NIMC card-issuance source; Sule genuineness pass on the eight new links;
  per-guide ConfirmYourselfBox wiring at publish time.
