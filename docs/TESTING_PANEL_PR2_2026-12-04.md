# Testing Panel — PR #2 Round (4 December 2026)

**Mode run: BRANCH BUILD.** The PR #2 branch (`feature/actual-service-guides` @ `a3c5f7a`) was built locally in a clean worktree on the home filesystem (`npm ci` clean, `build:static` succeeded, 322 pages) and served locally at `localhost:8931`. Production was **not** touched; nothing was merged or deployed. The platform execution-risk flag that halted the earlier merge crew did **not** trip for this panel.

**Panel:** Bisi (first-timer), Emeka (distress), Yetunde (diaspora), Jonas (foreign visitor), Mama Ronke (elderly), Tobi (accessibility), Farouk (security skeptic), Risi (trader). Method: each persona worked real tasks against the local build (page fetches + the site's own shipped search/generation code simulated where the UI is JS-only). No live browser or screen-reader session was available to the panel — items that need one are listed under "Still owed".

**Harness artifact (not a site finding):** the plain Python static server used locally does not resolve extensionless URLs — `/guides/<slug>/` returned a directory listing and the real pages live at `.html` paths. Every persona hit this; all tested the real pages. Cloudflare Pages resolves clean URLs (verified on prior production deploys), so this is recorded as a test-environment artifact, **not** counted in the severities below.

---

## Panel verdict on the service-guide tier

**The panel does NOT support shipping the service-guide tier as-is. Four changes are named first** (details below):

1. **Reconcile POSSAP** — the validation guide presents possap.gov.ng as verified "Official service" while the site's own registry (NG-NPF-01) marks it UNVERIFIED, and the older Police Character guide on the same site says the opposite. One portal, one verdict.
2. **Give service-guides a visible, honest trust strip** — every persona looked for a badge/status at the top of the page and found only small print at the bottom. The tier needs its own stated label (e.g. "Service guide — steps taken from the official source, checked 4 Dec 2026 · Not yet independently reviewed"), not silence.
3. **Fix the search gate** — service-guides and hubs do not surface for the words real people type ("probate", "authenticate documents abroad", "police certificate check", "LSETF loan", "BOI financing", "money to expand my shop").
4. **Answer cost/time or say plainly that the institution doesn't publish them** — "Check the current official fee" / "Confirm with the issuing organisation" on guide after guide reads as unfinished, and the PTAD module never states the consequence of missing confirmation (pension suspension).

The hubs and the 68-type Correspondence Studio are broadly shippable after the list-ordering and categorisation fixes below.

**Severity totals (site findings, deduplicated): 4 blockers · 13 majors · 12 minors · 8 delights.**

---

## Blockers

### B1. Search does not surface the new content for natural queries (Yetunde, Jonas, Risi)
The service-guide search gate only matches a full exact title phrase or a complete alias phrase; hub entries score too weakly for institution names.
- "authenticate documents abroad" → authentication guide does **not** surface. "probate" → probate guide does **not** surface (Yetunde, simulating the shipped `search.ts` gate).
- "police certificate check" → validation guide does **not** surface; "is this document real" → nothing (Jonas, running the site's own `searchSite()`).
- "LSETF loan" scores 6.0 vs the 18 threshold → Business Hub does **not** surface; "BOI financing" 6.4 → no; "money to expand my shop" → 0.0. Only "business loan" (24.2) works (Risi).
**Fix:** token-level matching for service-guides like normal guides; add plain-word aliases ("probate", "document authentication", "police certificate check", "LSETF loan", "BOI loan", "money for my business / expand my shop / restock"); regression tests for these exact queries.

### B2. POSSAP presented as verified while the site's own registry says UNVERIFIED (Farouk; Jonas noted the contradiction)
NG-HDI-SERVICE-8 marks possap.gov.ng `genuine_verified` with a claimed police.gov.ng corroboration link that the main registry's same-day check (NG-NPF-01) says was **not found**. The new validation guide calls it "Official service", links it live, and drops the older guide's fake-site / type-it-yourself / never-pay-a-personal-account warning — on the guide scammers fake most, for urgent visa/job applicants.
**Fix:** revert NG-HDI-SERVICE-8 to `unverified` (or produce the actual police.gov.ng corroboration and update NG-NPF-01 so both agree); restore the old guide's warning verbatim on the validation guide; do not ship until the two registries agree. (This is exactly the reconciliation the owner's Option A already requires from Sule's pass.)

### B3. Cost and processing time are non-answers across the service-guides (Emeka — blocker; Yetunde, Bisi, Risi — same pattern)
Affidavit, JAMB admission letter, document authentication, probate and others all read: Cost — "Check the current official fee"; Processing time — "Confirm with the issuing organisation." Users cannot plan money or deadlines; Emeka: *"Dem say 'Check the current official fee' — check am where? Na me dey check, na dem suppose tell me."*
**Fix:** publish the institution's stated fee/timeframe with the checked date where the source states them; where it does not, say so explicitly ("the MFA publishes no fee on its service page — you will see the amount before you pay") instead of the placeholder rows. Farouk's counterpoint stands: inventing no figure was correct — the fix is stating the position, not inventing numbers.

### B4. PTAD "I Am Alive": the consequence of missing confirmation is never stated (Mama Ronke)
The Retirement Hub's only timing line is "Check your assigned confirmation schedule directly with PTAD." Nowhere does it say a pension may be suspended if confirmation is missed, or what to do if the window has passed — the single fact a pensioner came for.
**Fix:** one plain sentence at the top of Timing, checked against PTAD's actual rule: what happens if you miss your date, and that late confirmation is still possible / how to restore payment.

---

## Majors

1. **No visible trust signal on service-guides; what exists is buried.** (All personas.) "Information checked 2026-12-04" sits in the At-a-glance box or at the foot in 12px; per-step source lines are small print. Fix: compact trust strip directly under the title — status, checked date, source institution, methodology link. Mama Ronke: *"If you are sure of your thing, say it at the top, big, where an old woman can see it."*
2. **"Sources for this step" is synthetic** (Farouk): one source is programmatically attached to every step, creating the appearance of per-step checking that did not happen. Fix: real per-step evidence, or relabel "Source for this guide".
3. **POSSAP validation steps are unsupported and too thin** (Farouk, Jonas): the retrieved record describes *requesting* a certificate, not the validation flow the steps describe; no menu label, no "where the document number sits", no list of fields to compare, and "if no record appears, contact the police" with no channel and no forged-vs-typo distinction. Fix: cite the page that publishes the validation procedure; add the number location, the 3–4 comparison fields, and an "If no record appears" box (re-check → retry → named contact route; no-record is a warning sign, not proof of forgery). Also explain POSSAP and what a Police Character Certificate *is* in the guide's opening line (Jonas blocker-adjacent: neither is explained anywhere on the validation page).
4. **Schemes hub: no OPEN / NOT CONFIRMED status per scheme** (Emeka). FSB and NDE admit no opening is confirmed, yet look identical to actionable NELFUND and carry the same "Open official service" button. Fix: status badge at the top of each card + a summary table; unconfirmed schemes get "Read official information" only.
5. **Studio's 68-issue list buries the target issues by default** (Emeka, Bisi, Mama Ronke, Risi). Government scheme status enquiry is ~62nd, general information enquiry is last of 68, NELFUND ~45th, pension arrears 55th; the list is flat with no group headings (Tobi confirms: no `<optgroup>`). The Find-an-issue search + Purpose/Category filters rescue it *if discovered*. Fix: "Most used" top row, generic fallbacks pinned in a "Not sure? Start here" box at the top, category headings/optgroups in the list, and a one-line hint to use the finder.
6. **PTAD missing from the Studio's organisation suggestions** (Mama Ronke): suggestions offer RSA pension companies (ARM, Stanbic IBTC Pension…) — the wrong system for a PTAD pensioner — and two look-alike pension issues (39 vs 55) can trap. Fix: add PTAD; pre-fill organisation/department for PTAD issues; one-line hints under retiree issues.
7. **LSETF/BOI enquiries filed under "Schemes & opportunities", not "Business"** (Risi): a trader filtering by Business misses the loan letters. Fix: dual-list under "Business & other"; pin a "Popular for business" row.
8. **Authentication guide has no from-abroad route and circular steps** (Yetunde, Jonas): no embassy/proxy/postal route, no statement on whether presence in Nigeria is required; Step 3 is "Follow the official service instructions"; no apostille/Hague/legalisation explainer; document categories never listed. Fix: an "If you are outside Nigeria" section from the MFA source, named submission channel/location, categories by document type, and a 3-line authentication-vs-legalisation explainer.
9. **Probate guide silently assumes you are in Lagos** (Yetunde): no Registry address, no remote/lawyer/representative route, and "re-sealing" — the most diaspora-relevant service — is named but never explained; documents list is three vague items. Fix: published location/contact, an "Applying from outside Nigeria" line, one plain sentence per service (probate / letters of administration / re-sealing), and the registry-published starting documents.
10. **Hubs give no loan amounts and no timelines** (Risi): LSETF categories state no ₦ range; BOI no amounts; timelines admitted "not established" only in body text. Fix: an "Amounts" line per category from the product page (or an explicit "amounts vary — see the product table" with a deep link); state "not published" in the Timing heading itself. The 9% LSETF figure *is* sourced (product page + checked date) but should name which products it covers, beside the figure.
11. **PTAD module has no phone number or human route** (Mama Ronke); **NAFDAC guide links the portal home, not the verification page, and gives no contact for a mismatch** (Risi). Fix: official phone/address in "If you need help" (tap-to-call), deep-link the actual verification service, and "don't sell / quarantine / keep the invoice" advice for a failed check.
12. **Studio drafts open with a circular sentence and carry no sender contact block** (Bisi, Risi, Yetunde): "I am writing to enquire about nelfund student loan enquiry"; the letter has only the sender's name — no optional address/email/phone (or business name for business letters), so a posted letter from abroad has no reply route. Fix: a natural object phrase per issue for the template; one optional contact-details field printed under the signature (letter format); business name/address/phone for business-category letters.
13. **Two competing buttons on hub modules** (Mama Ronke): "Open official service" and "Prepare enquiry or application" side by side, unexplained. Fix: order and label them ("Step 1: Go to the official portal" primary; the letter as a plainer secondary link with a when-to-use line).

## Minors (condensed)
- Affidavit Step 1 needs a 3-line "Which court do I need?" explainer with common examples; move the other-jurisdictions finder link under the intro (Emeka).
- Student Hub links to zero guides, though NELFUND depends on JAMB details and a JAMB guide exists — add per-module "Related guides" (Bisi).
- Studio letter date is generated in Africa/Lagos regardless of the writer's timezone (Yetunde).
- Nothing under 14px on service-guide pages; the trust-bearing source line is currently 12px (Mama Ronke, Tobi concurs on small-print risk).
- Studio form: no `aria-describedby`/error markup visible in SSR; validation announcement unproven by markup; one live region sits on a `<button>`; unlabelled `<aside>`/nested `<header>` (Tobi).
- Latent CSS foot-guns: `text-danfo` (1.65:1 on white) and `text-gold` (3.15:1) utilities ship unused — delete or lint-ban them before a future page fails AA by accident (Tobi).
- MFA logo is genuine (hotlinked from foreignaffairs.gov.ng, CSP-allowlisted) but permission is undocumented and a rename breaks the page silently — document provenance/permission, add a load-failure fallback; never treat the logo itself as a trust signal (Farouk).
- Studio privacy warning appears once at the top of a long flow — repeat at the Generate/Send step (Farouk; the hard-block on secret-shaped input and the `role="alert"` already exist).
- CAC business-name guide is still a short-answer stub ("full guide not published yet") while the LSETF SME journey depends on CAC records — prioritise the full guide (Risi).
- NAFDAC guide: add what a real registration number looks like and where it sits on the pack (Risi).
- "The reviewed information did not establish a fee" is lawyer-talk — say it plainly once confirmed (Mama Ronke).
- Probate/authentication audience line is a placeholder ("People seeking this official service") — name executors, next-of-kin, beneficiaries abroad (Yetunde).

## Delights (keep, and copy the patterns)
- **Fees discipline across all 9 guides: not one invented naira** (Farouk) — the restraint is the trust.
- **Hub → Studio deep links pre-select the issue** (`?issue=nelfund-enquiry`, `?issue=lsetf-enquiry`…) — removes exactly the search low-confidence users fail (Bisi, Risi).
- **NELFUND's plain honesty**: "An interest-free education loan, not a scholarship or grant"; "that is not approval or disbursement time" (Bisi).
- **Studio privacy engineering**: hard-blocks secret-shaped input, redacts patterns, no upload, no trackers, mailto-only export — the "stays on your phone" promise holds in code (Farouk).
- **Guide checklist/step accessibility pattern**: label-wrapped native checkboxes, sr-only step numbers, polite progress status, native `<details>` sources (Tobi); Studio labelling 14/14 controls with real labels, native elements throughout, live-region result count (Tobi).
- **The older PCC guide's scam warning** — specific, names the fraud patterns ("never transfer a 'police certificate fee' to a personal account") — restore it on the validation guide (Jonas, Farouk).
- **Homepage problem chips** ("Get an affidavit", "My transfer failed") speak the visitor's own words (Emeka).
- **Anti-agent warnings** on schemes/LSETF ("Do not pay unofficial registration agents", loans "not free grants") (Emeka, Risi).

## Per-persona headline verdicts
- **Bisi** — Student Hub + NELFUND: PASS (one line — "not a scholarship or grant" — did the teaching). Studio: PASS with effort (hub pre-selection saved her; cold, the 68-list buries students ~45th). JAMB guide followable; trust line must move to the top.
- **Emeka** — Affidavit guide finds him fast, steps clear; but no fee, no time, no top badge → "I go still waka go court." Schemes hub FAIL on open-vs-information; Studio list order FAIL.
- **Yetunde** — Studio PASS (no Nigerian-phone trap — delight). Authentication FAIL, probate FAIL, search BLOCKER, trust FAIL. "If my sister hadn't sent me the direct link on WhatsApp, HowDoI simply does not exist for this problem."
- **Jonas** — Validation task FAIL: POSSAP never explained, steps too thin to perform the check, and his own words ("police certificate check") never surface the guide. PCC short-answer page's scam warning is a delight.
- **Mama Ronke** — Retirement Hub findable, steps clear, letter respectful and sendable; BLOCKER: missing-confirmation consequence unstated; no phone number — "I would call my son" is the failure line. Readability PASS (17px/1.65); small print too small.
- **Tobi** — Markup-level a11y: **no blockers, no majors provable** on hub/guide/studio; heading order, landmarks, labels (68 options confirmed, 14/14 controls labelled), contrast pairs all pass; minors on optgroups, validation markup, latent danfo/gold text utilities. Live screen-reader/keyboard session still never run — not a WCAG sign-off.
- **Farouk** — Fees PASS, Studio PASS, logo provenance PASS; POSSAP BLOCKER and badge-honesty majors: "A real domain with an unearned 'official' stamp is more dangerous than a fake one, because I stop checking."
- **Risi** — Hub honest, documents list would start her gathering papers; but no amounts, no timeline, no human route, and "LSETF loan" doesn't find the hub → "I go still waka go LSETF office ask person."

## Still owed (cannot be settled by this panel)
- A live-browser pass: search rendering/ranking on the real front door, Studio filters at 360px, 200%-zoom reflow, sticky-nav overlap.
- A real screen-reader session (NVDA/VoiceOver) — never run in this project; Tobi's audit is markup-level only.
- Sule's verification pass on the 9 sources (owner's Option A condition) — the panel's POSSAP finding (B2) is the user-facing face of the same issue.

*Panel coordinator: Kamsi. Production untouched; PR #2 not merged; this report is the panel's only change.*
