# Codes, Devices & Security — build note (2026-12-03)

Owner instruction: add sections for security codes, telecom codes, default
network PINs, setting SIM lock, identifying authentic devices — "and think of
more". Follow-up the same evening: **"Don't limit state to Lagos"** —
emergency contacts are structured per-state for all 36 states + FCT.

Crew: Efe (research) / Temi (writing) / Yewande (fact-check) / Damilola
(security review). Everything in this section is **draft**; the publication
gate is untouched and every guide below is DEFERRED (see Yewande note).

## What was built

- **Taxonomy**: `consumer-telecom` gains **Codes & shortcodes**; new section
  **Security & devices** with **SIM security**, **Is this phone genuine?** and
  **Emergency & official numbers**. Every guide has exactly one primary home.
- **Codes directory** (`src/lib/codes.ts`, page `/codes`): network codes per
  network, bank USSD per bank, emergency contacts per state — all
  data-driven, every listed entry carrying registry source + date checked.
- **11 new registry sources** (NG-NCC-04/05/06, NG-MTN-01, NG-SAMSUNG-01,
  NG-APPLE-01, NG-FRSC-02, NG-LAGOS-01, NG-GTB-01, NG-FBN-01, NG-UBA-01), all
  retrieved 2026-12-03 from the publisher's own site. None carries a
  `linkVerdict` yet — they display **unverified** until Sule's pass.
- **7 draft guides** (below).

## Directory coverage

### Networks (per network: 13 rows)
| Network | Listed | Not confirmed |
|---|---|---|
| MTN Nigeria | 12 (11 harmonised + MTN default PIN 00000, from mtn.ng) | 1 (own-number code) |
| Airtel Nigeria | 11 (harmonised set, NG-NCC-04) | 2 (own-number code, default PIN) |
| Glo (Globacom) | 11 (harmonised set) | 2 (own-number code, default PIN) |
| 9mobile | 11 (harmonised set) | 2 (own-number code, default PIN) |

The harmonised rows rest on ONE regulator source — the NCC directed every
network to implement the same 13 codes (300, 301, 302, 303, 305, 310, 311,
312, 321, 323, 2442, 3232, 996) — so one primary source honestly covers all
four networks. Network-specific items are listed only from the network's own
site: only MTN publishes a default PIN on a page we could retrieve.

### Banks (24 rows, seeded from the same INSTITUTION_GROUPS list as the
complaint-contacts registry — this directory extends that registry's
institution layer rather than duplicating a second bank list)
- **Listed (3)**: GTBank *737# (gtbank.com), FirstBank *894#
  (firstbankgroup.com), UBA *919# (ubagroup.com).
- **Needs review (21)** — including two deliberate non-listings:
  - **Access Bank**: *901# is widely published, but the bank's own *901# help
    page could not be retrieved in this pass (attempted URL returned the
    bank's 404 page). Not listed until confirmed on accessbankplc.com.
  - **Zenith Bank**: *966# — Zenith's own USSD page exists but the fetch was
    blocked (403) on 2026-12-03. Not listed until Sule re-checks it on
    zenithbank.com (Nigerian-IP / live-browser pass recommended).

### Emergency contacts (37 rows = STATE_REGISTRY, built from it, not by hand)
- Every state + FCT: **112** (NG-NCC-06), plus FRSC **122** nationwide
  (NG-FRSC-02) in the notes.
- **State number listed: 1 — Lagos 767** (LASEMA), from lagosstate.gov.ng
  (NG-LAGOS-01).
- **Needs review: 36** — visible placeholders that say "dial 112". Oyo's 615
  is recorded in the Oyo row's note as *under review*: it appears in Oyo
  State Police Command statements and state-government graphics, but was not
  confirmed on oyostate.gov.ng itself in this pass, so it is not listed.

## Guides drafted (7) / dropped

Drafted (all `status: "draft"`):
1. `network-codes-that-work-everywhere` — Codes & shortcodes.
2. `default-sim-pins-change-yours-now` — SIM security (high risk).
3. `set-up-sim-lock` — SIM security (high risk).
4. `puk-and-blocked-sim-recovery` — SIM security (high risk).
5. `check-if-a-phone-is-genuine` — Is this phone genuine?
6. `sim-swap-fraud-protect-yourself` — SIM security (high risk).
7. `emergency-numbers-in-nigeria` — Emergency & official numbers.

Dropped / not built (honesty over coverage):
- **Fake chargers & accessories checks** — no primary source retrieved;
  backlogged, not improvised.
- **NCC Device Checker (*315#)** — reported in secondary coverage (Oct–Nov
  2026) but NOT confirmed on any NCC page retrieved; the NCC Device Checker
  page is a JS app whose text fetch returns a shell. Backlogged for a
  live-browser pass; the genuine-phone guide uses the fetched Approved
  Handsets register instead.
- **Per-network PUK routes for Airtel/Glo/9mobile** — no own-site page
  retrieved; the guide routes via harmonised 300 + the network's own shop.
- **Bank freeze codes beyond UBA/FirstBank** — GTBank/Access/Zenith freeze
  strings circulate in secondary lists only; not stated.

## Damilola — security review (per item)

1. **Harmonised codes directory** — PASS. Public regulator-published codes;
   no dual-use concern. The directory never pairs a code with a request for
   credentials; the codes guide carries the "no code asks for your PIN/OTP"
   warning.
2. **Default SIM PINs** — PASS WITH THE MANDATORY FRAMING, which is in place
   verbatim ("Change it immediately — a default PIN everyone knows is not
   protection") as the guide's lead line AND first step, and in the directory
   row itself. Rationale: the one default stated (MTN 00000) is published BY
   the operator on its own consumer help page precisely so owners can set up
   SIM lock; the defensive value (every MTN owner locking + changing) far
   outweighs the exposure, because the value is already public from the
   operator. Unpublished networks' defaults are NOT stated — blog figures
   are both unverified and conflicting, and printing them would hand out
   guesses that mostly serve attackers trying starter packs. Test-pinned.
3. **SIM lock setup** — PASS. Purely defensive; sourced from the operator and
   the two manufacturers. Includes the anti-phishing line that no agent ever
   needs your PIN.
4. **PUK recovery** — PASS. PUK values are never printed (they are unique per
   SIM); only locations (starter pack) and official routes. The guide warns
   against "PUK generator" scams and against sharing the PUK.
5. **Genuine-phone checks** — PASS. The guide explicitly warns against
   entering IMEIs into random "checker" sites (cloning risk) and keeps the
   checks on-device + on ncc.gov.ng.
6. **SIM swap fraud** — PASS. Defensive throughout; freeze routes are stated
   only from the two banks' own pages (UBA *919*9#, FirstBank *894*911# in
   the bank's own wording). No social-engineering detail beyond what a
   victim needs to recognise the pattern.
7. **Emergency numbers** — PASS. Public safety numbers from the owning
   agencies' own sites; the per-state structure prevents the real risk here —
   a wrong state's number presented as local. 622 is explicitly labelled
   "not an emergency line" to prevent misuse of a complaints channel.

## Yewande — fact-check verdict

**DEFER — all 7 guides.** Claims rest on primary sources retrieved
2026-12-03 and are internally consistent, but (a) no named human reviewer
exists yet (the standing publication blocker for the whole site), and
(b) Sule has not yet verified the 11 new sources' genuineness — they display
unverified until his pass. Specific flags for the human reviewer:
- The *#06# IMEI-display step is stated as universal handset behaviour
  without a manufacturer claim attached — attach one at review or soften.
- Samsung steps come from Samsung's UK support page (manufacturer steps,
  region-neutral) — confirm against a Samsung Nigeria page at review.
- 112 coverage: the "24 states + FCT" figure is the NCC handbook's position
  at its publication; re-check current ECC activation before publishing.
- FirstBank *894*911#: the guide uses the bank's own wording ("deactivate
  your number on USSD"), NOT the stronger "block account" wording in blogs.

## Backlog — adjacent ideas found while researching (owner asked: "think of more")

Not built — each needs its own primary-source pass first:
1. **Is this bank alert real?** — spotting fake debit/credit alert SMS and
   fake bank emails; needs CBN/bank-published fraud guidance as sources.
2. **Is this NIN slip genuine?** — NIMC's own verification routes for the NIN
   slip / e-ID; needs a retrievable NIMC verification page.
3. **Check if a phone is reported stolen** — depends on the NCC Device
   Checker (*315#) being confirmed on an NCC page (live-browser pass) or an
   NCC/NPF published stolen-device route.
4. **Fake chargers & accessories** — needs a SON or manufacturer source on
   identifying genuine chargers (fire risk makes this worth doing properly).
5. **Per-state emergency numbers, remaining 36** — a state-by-state
   verification wave against each state government's own site, following the
   STATE_REGISTRY wave order (Wave 2: FCT + South West first — Oyo 615 is
   first in that queue).
6. **Airtel / Glo / 9mobile own-site codes & defaults** — retrieve each
   network's own FAQ/help pages (Airtel FAQ, Glo FAQ, T2 site) so own-number
   codes and any published defaults can be listed properly. NOTE: 9mobile's
   reported rebrand to T2 (t2mobile.com.ng) must be verified on the
   operator's own site before any name change (ADR-010) — the taxonomy's
   institution name stays "9mobile" until then.
7. **Access & Zenith USSD re-check** — Sule pass on accessbankplc.com and
   zenithbank.com (the latter likely needs a Nigerian-IP/browser fetch).
8. **Bank freeze/USSD-deactivate codes for the remaining banks** — same
   own-site rule as the SIM-swap guide applied bank by bank; high defensive
   value, worth a dedicated wave tied to the complaint-contacts registry.
9. **Two-factor & account-recovery safety** (email/social accounts) — a
   natural sibling to SIM security once a primary-source set exists.

## Files

- `src/lib/codes.ts` (new) — the three directories + coverage helper.
- `src/app/codes/page.tsx` (new) — the visitor-facing directory page.
- `src/lib/data.ts` — 11 sources + 7 guides appended.
- `src/lib/taxonomy.ts` — Codes & shortcodes + Security & devices sections,
  guide/source mappings.
- `tests/codes.test.ts` (new) — pins the listing discipline, the verbatim
  lead line, per-state emergency coverage and draft-only status.
