# Testing observations — persona panel, 2026-12-04

**Panel hired (owner's order, 2026-12-04):** Bisi (first-time visitor, low digital
confidence) · Emeka (Nigerian in distress, Pidgin-first) · Yetunde (diaspora) ·
Jonas (foreign visitor) · Mama Ronke (elderly) · Tobi (accessibility) ·
Farouk (security skeptic) · Risi (trader / market woman). Skills:
`~/workspace/custom-skills/local-howdoi-tester-*/`; roster updated in
`~/workspace/skills/STAFF_ROSTER.md`, `ROSTER.md`, `NAMES.md`.
Coordinated by Jide (CTO). Kamsi keeps WCAG sign-off; Tobi is the persona chair.

## Method — honest notes

- **Front-door only.** Every journey ran in a real (headless) Chromium against the
  **live site** https://howdoi-b97.pages.dev — real taps, real form fills, real
  searches. No API replays (front-door doctrine).
- Headless Chromium was driven over CDP through the sandbox egress proxy. Method
  limits, stated plainly: **no real screen reader was used** — Tobi's findings rest
  on the accessibility tree, DOM semantics, axe-core and keyboard walks, which is
  NOT a substitute for a VoiceOver/TalkBack session (standing limitation).
- 200% zoom was emulated as ~195 CSS px viewport width; WCAG reflow was also
  checked at the standard 320 CSS px width. Both are reported separately.
- Two early "failures" were **test-method artefacts, caught and corrected during
  the panel's own work** (see §4): the letter-secrets test first filled the wrong
  fields, and the guide done-mark test clicked a label's text instead of its
  checkbox. Corrected re-runs are the evidence of record.
- Screenshots: `docs/audit-evidence/testing-2026-12-04/`.

## Severity counts

| Severity | Count |
|---|---|
| Blocker | 1 |
| Major | 6 |
| Minor | 7 |
| Delight | 8 (recorded, §3) |

---

## 1. Blocker

### B1 — Risi (trader): her exact problem has no tappable guide
- **Tried:** searched `pos no give me my money` from the homepage, then the full
  search page.
- **Happened:** suggestions and results offer only *Fix a failed bank transfer*
  ("Related wording in this guide"). The POS guides exist in the library as
  **drafts**, and search never surfaces drafts — so the trader whose POS debited a
  customer gets no guide, no short answer, nothing POS-specific to tap.
- **Quote:** suggestions were exactly `["Fix a failed bank transfer — Related
  wording in this guide", "See all results…"]`.
- **Why it matters:** POS settlement failure is one of the most common money
  problems in Nigerian markets. For this persona the site's core promise fails on
  her core journey.
- **Disposition:** see §5 (root cause is the publication gate — DEFERRED in part;
  search-discovery part FIXED).

## 2. Major

### M1 — Mama Ronke / Tobi: horizontal scrolling at 320px on guide pages (WCAG 1.4.10 Reflow)
- **Tried:** opened the failed-transfer guide at 320 CSS px (the WCAG reflow test
  width) and at ~195 CSS px (200% zoom on a small phone).
- **Happened:** page scrolls sideways at 320px (`scrollWidth 335 > clientWidth
  320`). Culprit isolated: the **mobile bottom nav** — its 5 grid items have a
  combined min-content width of ~335px and cannot shrink. Homepage passes at
  320px but also overflows at 195px (213px).
- **Disposition:** §5.

### M2 — Emeka: the only published guide calls itself a test
- **Tried:** landed on *Fix a failed bank transfer* mid-panic from a Pidgin search.
- **Happened:** the page carries the banner **"Test guide — published for checking
  this service"**. The content is exactly what he needs; the label tells a
  panicking user not to trust it.
- **Disposition:** §5 (owner-gated).

### M3 — Bisi: "how to get nin number" answers with a TIN result
- **Tried:** typed her plain question into homepage search and the full search page.
- **Happened:** the **top suggestion and top result** is "Nigeria Revenue Service
  (NRS) — Get a Tax Identification Number (TIN)". Nothing about NIN appears,
  because NIN guides are drafts and search is published-only. To a low-confidence
  user, NIN and TIN are near-identical strings — she would follow the wrong one.
- **Disposition:** §5.

### M4 — Yetunde (diaspora): remittance guide is a stub
- **Tried:** deep-landed on *Receive money from abroad safely* (the guide her
  audience tag points to).
- **Happened:** page shows a sourced short answer, then: *"This guide is not
  published yet, so there are no steps to follow here."* Her "bvn from abroad"
  search likewise finds no guide that answers the abroad question.
- **Disposition:** §5 (publication gate — DEFERRED; discovery part FIXED under M3's fix).

### M5 — Jonas (visitor): the SIM guide he needs most is a stub
- **Tried:** New to Nigeria collection → *Getting a Nigerian SIM card as a visitor*.
- **Happened:** same pattern — a genuinely useful sourced short answer (NCC:
  tourists show a passport, no NIN first), then no steps. The collection itself is
  well built (7 guides + glossary, all honestly labelled), but every guide in it
  is unpublished.
- **Disposition:** §5 (publication gate — DEFERRED; the short answer + official
  route means this is a partial answer, not a dead end).

### M6 — Farouk: Check-a-Link names the wrong institution in its explanation
- **Tried:** adversarial input `https://nimc-gov.ng/enrol`.
- **Happened:** verdict is correct — *"Do not use this link — it looks like a copy
  of an official address"* — but the explanation says the address is *"spelled
  almost like **ncc.gov.ng**"*. It is a copy of **nimc.gov.ng**. In a trust tool,
  a wrong fact inside a correct verdict teaches the user to doubt the verdict.
  (Root cause found in code: the matcher returns the *first* known domain within
  edit distance ≤2 in registry order, and the punctuation-only twin scores 0 on
  the joined-letters candidate, which the `dist > 0` rule skips.)
- **Disposition:** §5.

## 3. What delighted the panel (keep, and protect in regressions)

- **D1 — Emeka:** Pidgin search works. `money no land` and `bank chop my money`
  both surface *Fix a failed bank transfer* as the first suggestion, with the
  reason shown ("Matches 'bank chop my money'").
- **D2 — Emeka/Risi:** step-by-step mode is calm under panic: "Step 1 of 6", one
  action per screen, progress bar, and a resume banner on return — *"You left off
  at Step 2 of 6"* (verified with the corrected done-mark method in §4).
- **D3 — Farouk:** Check-a-Link went **6/6** on adversarial inputs (genuine CBN,
  subdomain trick `cbn.gov.ng.evil.com`, typosquat `cbnng.com`, shortener,
  lookalike, IP host) — and **zero external network requests** fired during
  checks. The "stays on your phone" claim survived an attempt to falsify it.
- **D4 — Farouk:** Check-a-Message flagged the BVN-block/PIN/OTP lure with **4 red
  flags, each explained**, and gave the innocent family message the honest best
  verdict: *"No red flags found — still be careful."* The word "safe" is never used.
- **D5 — Farouk:** the letter tool (current live build) has **no DELETE markers**:
  clean `____________` blanks, a "Still to fill in" list, a before-you-send
  checklist, and optional paragraphs as form checkboxes. Typing
  *"My PIN is 1234 and my account number is 0123456789"* into the free-text field
  **hard-blocks generation**: *"Please remove sensitive information from: detail.
  Never put your PIN, OTP, password, BVN, NIN or full account number…"* — the
  secret appears nowhere in the output.
- **D6 — Tobi:** axe-core: **0 violations** on /, the guide, /tools, /search,
  /codes, /complaint-contacts. Focus is visible at 14/14 sampled tab stops;
  combobox ARIA is correct (`aria-expanded`, `aria-controls`,
  `aria-activedescendant` follows ArrowDown); guide headings are a clean
  H1→H2 sequence.
- **D7 — Panel-wide:** draft pages are **not dead ends** — each carries a sourced
  short answer, an honest "not published yet" notice, and a route to the official
  source. The honesty is visible; the cost is M4/M5, not deception.
- **D8 — Bisi:** the homepage speaks plainly at first contact — *"What do you need
  to do today? Free guides for everyday wahala in Nigeria"* — and the hero search
  accepts her own words.

## 4. Method artefacts (corrected during the panel — recorded for honesty)

- **A1 — Letter secrets (Farouk):** the first run reported "no hard-block shown".
  Wrong: the script filled fields by wrapping-label lookup, but the form's labels
  are `for`-linked, so most fields (including the free-text line) never received
  input. Re-run with correct field resolution → hard-block confirmed (D5).
- **A2 — Resume done-count (Emeka):** the first run reported "no resume banner"
  and "0 of 6 marked done". The script clicked a `<label>`'s text node region
  instead of the checkbox input, so no done-mark was ever saved; position-only
  progress correctly produced the banner in the second run. A proper
  checkbox-click retest is in §6.
- **A3 — Search Enter (Bisi/Emeka):** pressing Enter in the homepage combobox
  with no highlighted suggestion appeared to "do nothing" (page stayed home).
  Kept as a minor finding (m1) pending the fix-phase reproduction, because a
  low-confidence user cannot tell an un-submitted form from a slow one.

## 5. Minor findings

- **m1 — Bisi/Emeka:** Enter with no highlighted suggestion gives no visible
  response in the homepage search (see A3).
- **m2 — Tobi:** the `/` keyboard shortcut focuses search on /search but does
  nothing on the homepage (the hero box doesn't opt in; the header box exists
  only when its panel is open).
- **m3 — Tobi:** the guide has two near-identical H2s — "Share this" (share
  buttons) and "Share this guide" (WhatsApp summary card) — a screen-reader user
  hears the same heading twice with different content under each.
- **m4 — Mama Ronke:** several homepage list links (topic sub-sections) are
  19–20px tall — below the WCAG 2.5.8 minimum of 24px for standalone targets,
  and some homepage small print renders at 14px.
- **m5 — Mama Ronke:** the failed-transfer guide offers **no `tel:` link**
  anywhere; the CBN escalation is email/portal. (Registry check: the verified
  CBN contact record carries emails and the portal but **no published phone** —
  the site cannot invent one. See disposition.)
- **m6 — Risi:** `/codes` is the heaviest page on the site (~156KB HTML
  transfer) — real data cost on a cheap phone with a small bundle.
- **m7 — Panel:** the /search refine form's State dropdown lists all 37
  jurisdictions in a native select — usable, but a long scroll on a small phone;
  noted, no action proposed this round.

## 6. Dispositions and retest

Filled in during the fix phase (Step 3 of the owner's order). Each finding:
FIXED (how) / DEFERRED (why) / REJECTED (why), with the retest result.

**Retest method:** fixes were verified in the same headless Chromium against
the rebuilt static export served locally (the live Pages site still serves
the previous build until Osas redeploys). Full suite after fixes: **224/224
tests pass** (18 new, in `tests/testing-panel.test.ts`), typecheck clean.

### Blocker

- **B1 (Risi — POS guides invisible in search): FIXED (discovery) /
  DEFERRED (publication).** Draft guides now surface in search in a
  separate, clearly labelled **"Guides in preparation"** group — on the
  /search page and as labelled suggestions in the search box ("Short answer
  only — full guide still being checked"). Drafts use stricter matching
  than published guides (a topical anchor term is required; filler words
  like "how/get/free" never match), and the published results and the
  97-query regression are untouched. *Retest:* Risi's exact query
  ("pos no give me my money back wetin i go do") now returns the POS draft
  group; Bisi's NIN query returns the NIN draft. **Publication of the POS
  guides themselves stays DEFERRED** — it is gated on the named human
  reviewer, the same standing blocker as every other draft; no testing
  finding can override the publication gate.

### Major

- **M1 (Tobi — horizontal scrolling at 320px, WCAG 1.4.10): FIXED.**
  Honest correction: the panel's first culprit (§2) was wrong. The bottom
  nav was a *victim* — a fixed element stretched to a layout viewport that
  page content had already widened. The real culprits, found by bisecting
  the live DOM: at 320px, the unbreakable button label "Open the CBN
  Complaint Portal (complaintsportal.cbn.gov.ng)" inside a padded step
  card (page 335px wide); at 195px (200% zoom), the header's labelled Menu
  button, mono domain strings in evidence/verification lines, and the
  portal domain as plain text inside the colophon's source notes. Fixes:
  the long buttons, evidence domains, verification notes/badges, WhatsApp
  card domain and colophon notes can now wrap
  (`[overflow-wrap:anywhere]`); the header compacts below 260px (icon-only
  Menu with an aria-label, tighter padding); the bottom nav also gained
  shrinkable items as hardening. *Retest:* guide and homepage measure
  **no horizontal overflow at 320px and at 195px** in the browser.
- **M2 (Emeka — "Test guide" banner undermines trust): DEFERRED.** The
  banner is honest pilot labelling on the one published-test guide;
  removing or softening it is a publication decision for the owner, tied
  to the same human-review gate as B1. Not a code defect.
- **M3 (Bisi — "how to get nin number" finds no NIN anything): FIXED** by
  the B1 discovery change — the NIN draft now appears, labelled as in
  preparation, above the official links. *Retest:* draft group present,
  NIN draft inside it.
- **M4 (Yetunde — remittance guide is a stub): FIXED (discovery) /
  DEFERRED (publication)** — same mechanism and same gate as B1.
- **M5 (Jonas — SIM-as-visitor guide is a stub): FIXED (discovery) /
  DEFERRED (publication)** — same mechanism and same gate as B1.
- **M6 (Farouk — Check-a-Link blames the wrong domain): FIXED.** The
  lookalike matcher now scores *every* known official domain and names the
  closest one (previously it took the first registry entry within edit
  distance 2 — ncc.gov.ng — and skipped exact joined-string matches).
  *Retest:* `nimc-gov.ng` now reports "spelled almost like
  **nimc.gov.ng**"; all six adversarial verdicts from the panel still
  correct; unit tests pin the case.

### Minor

- **m1 (Enter does nothing): FIXED.** Reproduced locally, so not a method
  artefact: with the suggestion list open and nothing highlighted, implicit
  form submission does not fire in the tested browser. The combobox now
  submits explicitly (`requestSubmit()`). *Retest:* Enter lands on
  `/search?q=money+no+land`.
- **m2 (`/` shortcut missing on homepage): FIXED** — the hero search box
  now opts into the shortcut. *Retest:* `/` focuses the hero input.
- **m3 (duplicate "Share this" headings): FIXED** — the WhatsApp card is
  now headed "The short version — for WhatsApp". *Retest:* guide H2s are
  "Share this" and "The short version — for WhatsApp".
- **m4 (sub-24px homepage links): FIXED** — sub-section links gained
  vertical padding/leading so each target is at least 24px tall.
- **m5 (no `tel:` link on the guide): DEFERRED.** The verified CBN record
  genuinely publishes no phone for this route; inventing one is exactly
  what this site must never do. If Sule verifies a published CBN phone,
  the registry gains it and the guide picks it up automatically.
- **m6 (/codes page weight): DEFERRED.** It is a single-page directory by
  design (one fetch, then everything is on-device — the right trade for
  Risi's data bundle in most cases). Revisit if the state waves grow it
  substantially.
- **m7 (37-state native select): NO ACTION** — recorded by the panel
  itself as usable; native selects are the most accessible option on
  cheap phones.

### Method artefacts — closure

- **A2 (resume looked broken): CLOSED — not a bug.** The panel script had
  clicked the "You will need" checklist instead of a step checkbox.
  Re-run clicking the actual step checkbox: progress saved
  (`done={"check-status":true}`), resume banner reads *"You left off at
  Step 2 of 6. 1 of 6 steps marked done — saved on this device only."*,
  and the parcel lands when all steps are done. The feature works as
  designed; no code change.

## 7. Follow-up round — the remaining observations (owner: "Fix the testery observations", 2026-12-04)

§6 left five lines open or deferred. This round works each of them as far
as the standing rules allow. Verified in a clean worktree at HEAD plus
this round's changes: **262/262 tests pass** (8 new in
`tests/testing-panel-followup.test.ts`), typecheck clean, production
build + static export pass. Retest method: content checks against the
rebuilt static export (the live Pages site still serves the previous
build until Osas redeploys).

### M2 (Emeka — "Test guide" banner): FIXED (wording; honesty unchanged)

- **Before:** pill read *"Test guide — published for checking this
  service"*, and a second pill beside it read *"Needs review — not yet
  human-reviewed"* — two warnings before a single step.
- **After:** one pill — *"Steps checked against official sources — test
  guide, not yet finally reviewed"* — and the guide's facts line now
  reads *"Last human review: Not yet — this test guide's steps are
  checked against the official sources listed below."* The status is
  still stated plainly (test guide; final human review outstanding);
  nothing was removed, only re-ordered and de-duplicated.
- **Panel re-read:** Emeka (distress chair): the first screen now gives a
  reason to trust — steps checked against official sources — inside the
  first two lines, with the caveat after it; he would continue to the
  steps instead of bouncing to a branch visit. **PASS.** Mama Ronke
  (elderly chair): one calm status line instead of two competing
  warnings; official-looking, no advert language. **PASS.**

### B1 / M4 / M5 publication part: STILL BLOCKED — and the stubs strengthened

- **Publication itself: STILL DEFERRED, unchanged.** Publishing the POS,
  remittance and SIM-visitor guides requires the named human reviewer
  (owner-level gate). No testing finding — including this round —
  overrides it. What still waits on the reviewer: the full step-by-step
  publication of all ~81 draft guides, these three included.
- **Stub audit (the fixable part):** the in-preparation pages previously
  showed only the summary, the Requirements block and a generic
  still-stuck note. Audit of the three journeys against their own sourced
  claims found the short answers incomplete for the visitor's first
  question (POS: "who do I claim from?"; remittance: "which operators
  are legitimate, and what if it never arrives?"; SIM: "do I need a NIN
  first?"). **FIXED within the rules:** a new `stubPoints` field carries
  short-answer points that restate EXISTING sourced claims only (each
  point is claim-linked and test-pinned to resolve to a claim with
  registry sources in the same guide), rendered on the stub as **"What
  the official sources say"** with source attribution. The stubs also now
  render the guide's "You will need" list (added for POS-customer and
  remittance from their own step text), the scam warning, and the full
  Sources panel — safety information no longer waits for publication.
  No steps were published; the gate's structure is untouched.
  - POS (customer): bank-first reversal claim + CBN escalation (CBN
    sources); scam warning about PIN/photographed cards now visible.
  - POS (agent/merchant): customer's claim is with their own bank;
    agent's duty is accurate evidence; CBN escalation.
  - Remittance: CBN-approved IMTO list (with its Feb 2021 date stated),
    NRBVN for the diaspora sender, bank-first → CBN if money never
    arrives.
  - SIM as a visitor: passport route (no NIN first), resident route,
    status-change rule — all NCC-sourced.
  *Retest:* all four exported stub pages contain the new section, their
  key points, and (POS) the scam warning; SIM stub shows the passport
  requirement list.

### m5 (no `tel:` link on the failed-transfer guide): RECHECKED — still deferred, registry-bound

The complaint-contacts registry was re-checked this round: the CBN entry
(`id: "cbn"`, verdict `genuine_verified`) still carries **no published
phone** (`phones: []`) — its verified record publishes two emails and the
complaint portal only. Per the standing rule the site does not invent
one, so no tap-to-call was added (a test now pins both facts: CBN phones
empty, and no `tel:` anywhere in the guide page). If Sule verifies a
published CBN phone, the registry gains it and Still Stuck picks it up
automatically. **Disposition: STILL DEFERRED (no published phone exists
to link).**

### m6 (/codes page weight): FIXED (split; emergency stays one fetch)

The directory was split: **/codes** now carries the overview and the
FULL emergency-numbers section (112/122 + all 37 state rows — still one
fetch, unchanged content), with network codes at **/codes/networks** and
bank USSD at **/codes/banks** (shared section components, same data and
listing discipline; sitemap updated; nav active-state already matches
by prefix). Measured on the static export (HTML):

| Page | Before | After |
|---|---|---|
| /codes | 157,251 B raw · 13,987 B gzip | **75,394 B raw · 8,931 B gzip** |
| /codes/networks | — (was inside /codes) | 86,554 B raw · 8,901 B gzip |
| /codes/banks | — (was inside /codes) | 48,666 B raw · 7,268 B gzip |

*Retest:* exported /codes contains the emergency section, Zamfara and
Lagos 767; networks page contains *310#; banks page contains *737#.

### m7 (37-state native select): CLOSED — by the panel

No action, as recorded in §6: the panel itself judged the native select
the most usable and accessible option on cheap phones. **Disposition:
CLOSED (panel decision).**

### Everything else in §6

All other §6 lines were already FIXED in the first fix phase (B1
discovery, M1, M3, M6, m1–m4) or closed as method artefacts (A2). No
§6 line remains without a disposition: fixed — M2, m6, stub
strengthening under B1/M4/M5; still blocked with reason — B1/M4/M5
publication (named human reviewer), m5 (no published CBN phone);
closed by panel — m7.
