# Editorial Review — Wave 2A (2026-12-03)

Crew: Efe (research) / Temi (writing) / Yewande (review). All sources fetched live on
2026-12-03 from primary official pages only. Every guide below is `status: "draft"`,
`humanReviewedAt: null`, and every claim is `needs_review`. **Yewande verdict for the
whole wave: DEFER — nothing publishes.** No named human reviewer or review-due date
exists yet for any guide; several are high-risk (identity, travel documents).

New registry sources added (all `linkVerdict` unset → visitor-facing **unverified**;
Sule has not corroborated them): NG-FRSC-01, NG-INEC-01, NG-NPC-01, NG-NPF-01.
Caveats on NG-NIS-02, NG-NIMC-02 and NG-NIMC-03 were expanded after full re-fetch.

Also in this wave: the guide page's "How to confirm this yourself" box is no longer
hardcoded to CBN — it now derives its domain/authority from each guide's primary
(first-cited) source, so future guides inherit the correct box automatically.

---

## 1. Renew your Nigerian passport (`renew-your-nigerian-passport`) — DEFER

- **Source:** NG-NIS-02 (NIS Passports page, Renewal section), NG-NIS-01 (portal).
- **Claims (2):** renewal route for expired *or* unexpired validity (online application;
  uploads = NPC birth certificate or high-court age declaration, state of origin
  certificate, passport datapage; pay; book appointment; submit slips in person);
  appearance **with the passport booklet** for photograph/biometric capture.
- **Fee:** none stated — the NIS page states no fee. `costOfficial: null`.
- **Scope limit, stated inside the guide:** the fetched NIS page has **no lost/stolen
  replacement section**, so replacement is expressly NOT covered. Correction of Errors
  and Change of Data exist on the same page and are signposted, not merged into renewal.
- **Why DEFER:** high-risk identity/travel document; no human reviewer assigned.

## 2. Correct your NIN details (`correct-your-nin-details`) — DEFER

- **Sources:** NG-NIMC-02 (online self-service modifications), NG-NIMC-03 (in-person
  Modifications — Adults). **Channels kept strictly separate** in steps, claims and
  the fee field — the single most important editorial rule for this guide.
- **Claims (7):** online fields (name, phone, DoB, address); online DoB flow (Paystack
  payment → NPC certificate number validates → DoB auto-filled, non-editable; NPC
  attestation cert if born before 1992, NPC birth certificate if after); online
  supporting documents per field; in-person mandatory requirements (original NIN slip,
  Remita RRR printout, signed application letter, supporting document); in-person fees
  (**₦500 per field; DoB ₦15,000, processing only, non-refundable, via TSA/Remita**);
  in-person process (return in 2–5 working days or more; replacement card within
  3 months where the card is affected); non-updatable fields list.
- **Conflict/channel risk recorded:** the online page states **no fee amounts**. The
  ₦500/₦15,000 figures belong only to the in-person channel as published on
  NG-NIMC-03 and are labelled as such everywhere they appear, including
  `costOfficial`. Reviewer must re-check both pages at publish time — NIMC has
  changed modification fees before, and the two channels must never be merged.
- **Supersedes** the `correct-nin-details-preview` fixture (left untouched).
- **Why DEFER:** high-risk identity; fee figures need a publish-time re-fetch.

## 3. Get a driver's licence — first issue and renewal (`drivers-licence-new-and-renewal`) — DEFER

- **Source:** NG-FRSC-01 (FRSC Nigeria Driver's Licence portal homepage).
- **Claims (5):** first-time prerequisites (18+, completed driving school); the
  6-step process (online form → VIO test → pay online/bank → confirm at State BIR →
  FRSC DLC biometric capture → collect card at DLC/MLA/VIO); renewal window (from
  30 days before expiry) and renewal route; reissue conditions (police extract +
  sworn affidavit + prescribed fee); eNDL activation caveats.
- **Fee:** none stated — the fetched portal page publishes **no amounts**.
  Secondary schedules (₦15,000/₦21,000 etc.) were **not used**.
- **State variance flagged in the guide:** payment confirmation sits with each
  state's Board of Internal Revenue; the confirming office differs by state.
- **Naming check (ADR-010):** the portal says "Board of Internal Revenue" — quoted
  as-is. No JTB reference was imported from secondary sources (JTB is now the
  Joint Revenue Board; the portal does not use either name).
- **Why DEFER:** no human reviewer; fees outstanding (needs FRSC fee schedule page
  or portal FAQ fetch before any figure can be added).

## 4. Get a birth certificate (NPC) (`get-a-birth-certificate`) — DEFER

- **Source:** NG-NPC-01 (NPC FAQs page).
- **Claims (6):** age split (Birth Registration 0–17; Birth Attestation 18+);
  account creation (Services → Sign Up, NIN + facial verification, name must match
  NIN record, account holders 18+ only); child registration requirements (child's
  NIN + parent's attestation number; child without NIN still registrable on a
  parent/guardian's valid NIN; one parent's linked NIN surfaces the child on that
  dashboard); attestation requirements (NIN + court sworn affidavit; Check Status
  works only after completion); Certificate Reissuance for old paper certificates
  (+ dashboard reprint of pre-system attestations); download only after approval.
- **Fee:** none stated — the FAQ states no amounts. Secondary coverage of a
  ₦5,000 online fee and free under-5 centre registration was **not used**.
- **Why DEFER:** high-risk identity document; no human reviewer.

## 5. Register to vote and get your PVC (`voter-registration-and-pvc`) — DEFER

- **Source:** NG-INEC-01 (INEC CVR portal homepage).
- **Claims (3):** as at 2026-12-03 the portal states **"The Continuous Voter
  Registration (CVR) exercise has ended"**; registered voters can still check PVC
  status and find their collection centre on the portal; INEC directs readers to
  www.inecnigeria.org for official updates (portal lists iccc@inec.gov.ng and
  0700-2255-4632).
- **Deliberately narrow:** the fetched portal page carries no eligibility list and
  no registration steps, so **neither is stated** — steps and dates from the closed
  exercise were NOT recycled as current. This guide's main job today is scam
  protection (fake "PVC delivery"/paid registration) and the status check.
- **Freshness risk (highest in this wave):** this guide goes stale the moment
  INEC announces a new exercise. It must be re-checked on any INEC CVR
  announcement, before any election-period traffic.
- **Why DEFER:** time-sensitive civic content; no human reviewer.

## 6. Get a police character certificate (`police-character-certificate`) — DEFER

- **Source:** NG-NPF-01 (POSSAP homepage).
- **Claims (2):** POSSAP lists the Police Character Certificate as a public
  service (a check on whether an applicant has a criminal record); the request
  flow is Request Service/Get Started → fill the application form → make payment
  to submit; new users create an account using a recognised means of
  identification.
- **Fee / validity / timeline:** none stated — the fetched homepage publishes
  none. The widely circulated ₦30,000 fee, 3-month validity and 72-hour
  processing figures come from secondary sources and are **expressly not
  stated**; the guide warns visitors not to rely on them.
- **Evidence gap (blocking any expansion):** POSSAP's own FAQ / service-detail
  pages were not fetched in this pass. Required follow-up before this guide
  grows: fetch the POSSAP PCC service page and FAQ from possap.gov.ng itself.
- **Why DEFER:** high-risk travel/identity document on thin (homepage-only)
  evidence; no human reviewer.

---

## Dropped targets — not drafted, and why

- **Vehicle registration / change of ownership (target 3) — DROPPED.**
  No primary source could be fetched in this pass: FRSC's NVIS portal
  (nvis.frsc.gov.ng) fetch failed when the browser service rate-limited
  (HTTP 429, upstream) — only secondary sources (fee calculators, blogs,
  forums) were available, and their fee/document claims conflict with each
  other. Under Efe's rules that is not sourceable. **Requeue when:** NVIS and
  the FRSC services pages can be fetched directly, plus at least one state
  MVAA/BIR primary schedule (the process and fees are state-administered, so
  a Lagos-first state check is needed before any national framing).
- **WAEC result checking / passport appointment-issues (target 8) — DROPPED.**
  waecdirect.org was fetched, but the retrieved page contained only WAEC's
  data privacy policy — no result-checking steps, requirements or fee (e.g.
  scratch-card/token) information from WAEC itself. "Passport appointment /
  centre issues" has no distinct primary process beyond the renewal/fresh
  flows already covered. **Requeue when:** WAEC's own result-checking
  instructions page can be fetched in full.

## Cross-cutting notes

- All six guides carry Pidgin/Nigerian-English aliases and search synonyms;
  scam warnings are present on all six (money/identity involved in each).
- Institution names verified against the institutions' own current sites
  (NIS, NIMC, FRSC, NPC, INEC, NPF/POSSAP) — no renamed institution appears
  under an old name in this wave.
- No `linkVerdict` was set on any new source: all four new sources render to
  visitors as **unverified** until Sule corroborates them.
- Nothing in this wave is published. Publication still requires: named human
  reviewer per guide, review-due dates, Sule verification of the four new
  sources, and (for NIN correction and INEC) publish-time re-fetches.
