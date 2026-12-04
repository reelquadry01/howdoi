# Clarity pass — 2026-12-04

Owner instruction: "ensure clarity, not so bulky content." The site had
grown dense: the same facts stated two or three times on one journey,
whole sections duplicating other sections, and long lists standing
between the visitor and the answer. This pass declutters; it does not
redesign (brand system untouched) and deletes no sourced fact —
duplicates were removed only where the same fact is stated elsewhere on
the same page, and requirement lists were moved behind native
disclosure (log below).

## Audit — before → after

Measured on the static export: visible words in `<main>` ("visible"
excludes the bodies of collapsed `<details>`), HTML weight, section
count.

| Page | Before | After | Change |
|---|---|---|---|
| Home | 686 words · 145 KB · 8 sections | 600 words · 133 KB · 7 sections | −13% words, −8% weight, one section and ~12 card elements gone |
| Hub — Students | 1,037 visible words · 107 KB | 1,012 visible words · 106 KB | −2% (see hub note — a larger cut was tried and reverted on persona evidence) |
| Hub — Business | 894 visible words · 96 KB | 876 visible words · 95 KB | −2% |
| Hub — Retirees | 617 visible words · 83 KB | 606 visible words · 82 KB | −2% |
| Service guide — affidavit | 1,072 words · 103 KB | 1,055 words · 102 KB | −17 words (de-duplication) |
| Service guide — JAMB letter | 1,005 words · 103 KB | 988 words · 101 KB | −17 words |
| Guide — failed bank transfer | 2,012 words (1,829 visible) · 147 KB · 15 sections | 1,968 words (1,785 visible) · 144 KB · 14 sections | −44 words, one section gone |
| Tools directory | 1,257 words (762 visible) · 114 KB | unchanged | already disclosure-based — see "not slimmed" |

## What changed, per surface

### Homepage (`src/app/page.tsx`)
- Removed the "Solve a problem" action card — it duplicated the hero
  aside ("Not sure where to start?" → same Smart Assist destination).
  The aside remains the single route.
- Removed the whole "Everyday utilities" section (4 calculator cards).
  Those tools already live, grouped, on /tools, which the sections
  above it link to twice. The homepage is a front door, not a second
  tools directory.
- Tightened the trust section copy (22 → 17 words).

### Service guides (`src/components/service-guide-page.tsx`)
The verification fact was stated **three times**: hero trust strip,
aside "Official service" panel, aside "Source for this guide" panel.
- The hero trust strip stays (testing panel PR #2 required it visible
  at the top). The aside panel keeps the institution mark, publisher,
  the official-service button and the domain — its repeated
  verified/unverified paragraph is gone.
- "At a glance" drops its "Information checked" row (the strip states
  the checked date). Location, cost and processing time stay.
- The source panel's closing line shortened to one sentence.

### Published-test guide (`src/app/guides/[slug]/page.tsx`)
- The 4-cell metadata grid under the facts strip restated the folio
  line (jurisdiction, version, checked date) and the status pill
  (review pending) a second time. It is now ONE line carrying only
  what appears nowhere else: who the guide is for, the human-review
  state, and the change-history link.
- Removed the "Verified sources" signboard strip that sat directly
  above the Sources panel listing the same sources with verification
  notes. The panel (with per-source VerificationNote) and the facts
  strip (last-checked date) carry the facts once.
- Draft-stub intro paragraph tightened (49 → 35 words).
- **Panel reorder (added after the Emeka spot-check):** when a guide
  has real sourced requirements, the Requirements block stays before
  the steps. When it has none, the "Requirements not confirmed" panel
  now renders BELOW the steps — a panel whose whole message is "we
  have nothing to add" should not gate Step 1. The panel is
  unchanged, still on the page; word count identical, position moved.

### Hubs (`src/app/tools/service-hubs/[slug]/page.tsx`)
- Removed the duplicated hero kicker ("Practical information for
  Nigeria") — the page kicker above it already names the hub.
- The line under the action buttons was first deleted as waffle, then
  restored in tightened form ("The letter is for when the portal
  cannot answer your question.", 11 words vs 21) after the persona
  spot-check found its absence made the second button *more*
  confusing, not less.
- **Tried and reverted:** eligibility + documents lists were moved
  behind one native disclosure per service (visible words fell
  15–23%). The persona spot-check (below) rated hiding the
  preparation list a Major for the hub's core audience, so both lists
  are visible again — consistent with the guide pages, where "You
  will need" is never hidden. The surviving hub cut is small (~2%);
  the metric yielded to the audience.

### Shared component (flagged, minimal)
`ConfirmYourselfBox` (`src/components/verification.tsx`, used on guide
pages only): its middle lines were in Pidgin, against the owner's
standing plain-English ruling, and wordier than needed. Rewritten in
plain English at ~⅔ the length; the three checks themselves unchanged.

## Disclosure log — factual text moved behind a tap

| What | Where | Disclosure label | Outcome |
|---|---|---|---|
| "Who can apply or use this service" (eligibility list) and "Prepare these records" (documents list), per service | All 6 hub pages, every service panel | "Who can apply and what to prepare — full lists" | **REVERTED before shipping.** Moved behind the disclosure in the first build of this pass; the persona spot-check (Mama Ronke, below) rated hiding the preparation list a Major — it is needed *before* Step 1. Both lists ship visible. Nothing from this pass remains behind disclosure. |

Nothing else was moved behind disclosure in this pass. Fees,
deadlines, consequences (incl. the PTAD suspension warning), scam
warnings, trust strips and primary steps were NOT hidden anywhere.

## Deliberately NOT slimmed
- **Tools directory** — already progressive: every tool's limitation
  note sits behind an "About this tool" disclosure (762 of 1,257
  words visible), with search + category filters first. Its bulk is
  catalogue size, not stacking.
- **Topics index** (351 words) — already light.
- **Guide "Still stuck?" stack** (StillStuck + contact note +
  escalation ladder) — three blocks, but each does a different job
  (route, contact, sequence) and the ladder is generated from the
  contacts registry; merging them is a redesign, not decluttering.
- **Draft-guide stubs** — YouWillNeed + RequirementsBlock can both
  appear; merging them needs per-guide data work, not a layout pass.
- **SourcePanel per-source detail** — the evidence trail is the
  product's trust claim; its long public notes already sit behind
  "Additional source information" disclosures.

## Persona spot-check

**Mama Ronke (elderly user) — Retirement Hub, before vs after.**
On the critical facts she passed both builds: service, Open status
and the suspension warning found "without opening anything extra" —
*"Missing your confirmation suspends your pension until you complete
it. That one I read twice."* The disclosure version of this pass
failed her: *"This is not extra reading. This is arriving-unprepared
information… A clean page that sends me out unprepared is worse than
a fuller page I can read straight through."* Verdict: **BEFORE,
narrowly** — so the disclosure was reverted (see log) and the
shipped page keeps her lists visible. Her other findings are
pre-existing, not caused by this pass, and are referred, not fixed
here: two competing action buttons (Major — hub action design), no
PTAD phone number (Major — the standing unverified-contacts gap,
with the contacts workstream), "No fee is published" vs the plain
word "Free" (cannot say Free unsourced — honesty rule stands), and
no stated duration for the confirmation itself (hub data content).

**Emeka (Nigerian in distress) — homepage + failed-transfer guide.**
Homepage: his problem chip found instantly in both builds —
*"My transfer failed"* — and AFTER is cleaner below it (minor win):
*"BEFORE pushes extra noise at me… AFTER don remove 'Solve a
problem' and the whole Everyday utilities block."* Guide: AFTER
reaches Step 1 faster, "but only a little — the same long corridor,
just with one door removed" (the slimmed metadata line and the
dropped Verified-sources strip). His blockers are pre-existing and
outside this pass, recorded honestly: three "Not confirmed" answers
before Step 1 (cost, time, requirements — the site's never-invent
rule; the requirements panel has since been moved below the steps,
above), no bank phone number on the page (referred to the contacts
workstream), the "Test guide" pill (panel-mandated wording from an
earlier round), and the tick-box feel of the need checklist.
**One finding is NOT actioned, deliberately:** Emeka rated the
removal of Pidgin from the ConfirmYourselfBox a Major — *"In distress
I read Pidgin first — removing it is a step backwards."* The owner's
standing language ruling (plain English everywhere; Pidgin only as
internal search synonyms, glossary content, or a quoted scam example)
governs over the persona's preference, so the plain-English rewrite
stands. The tension is recorded here for the owner to see, not
silently overridden in either direction.

## Verification
- Clean worktree at master + this pass only: `npm test` 363 passed /
  5 skipped pre-build; after `npm run build:static`, **368/368**
  (export scans included). Typecheck clean.
- Screenshots at 390px: docs/audit-evidence/clarity-*-390.png
  (home, failed-transfer guide, students hub — before/after; affidavit
  service guide — after).
- Note: the main working tree currently carries the Studio contacts
  crew's uncommitted changes; their in-flight state fails 4 tests
  (contacts registry ×2, search honest-no-result ×2) in the main tree
  only. Those failures do not exist in this pass's clean worktree and
  are not touched here.
