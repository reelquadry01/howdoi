# Refinement round — 2026-12-04 (Lola, colour lead · Bayo · Kamsi)

Owner ruling: **"No need for the whole state. Look into the colors as well."**
Recorded as ADR-013 in DECISIONS.md.

## 1. States presentation

- **Homepage:** the full 36+FCT `StatesSignboard` board is gone. In its place,
  one quiet line in a hairline-ruled section: *"Made for all of Nigeria —
  guides roll out state by state, starting with Lagos, and each state gets
  its own checked sources."* + link to /states. Verified in the built export:
  homepage HTML contains the line once and the board headline zero times.
- **/states page:** unchanged in substance — it keeps the board and the
  per-state slot cards as the honest rollout record (board headline present
  once in its HTML).
- **Navigation:** "States" moved from `PRIMARY_NAV` to `SECONDARY_NAV`
  (footer "Explore" already listed it; mobile menu shows secondary items).
  Justification: the owner demoted states as a headline feature; the primary
  bar now carries the five working destinations (Topics, Tools, Codes,
  Contacts, New to Nigeria). States stays one tap away via the homepage
  line, the footer and the mobile menu — nothing became unreachable.
  The mobile bottom nav never contained States and still doesn't (five
  thumb destinations).
- **Untouched, deliberately:** `STATE_REGISTRY`, per-state slots/waves,
  state routing, and the rule that Lagos facts are never copied to another
  state. Presentation only.
- Tests: `tests/polish.test.ts` nav expectation updated honestly;
  `tests/refinement.test.ts` pins the new presentation (homepage line, no
  board component; /states keeps it; bottom nav has no States).

## 2. Colour audit & changes (Lola)

Base harmony verdict: pine/paper/ink and the long-reading pages sit well
together — no base shade changed. The real problems were discipline leaks
and one foreign hue:

| # | Change | Reason |
|---|--------|--------|
| 1 | `--color-focus` #0b5fff → **#0b2c24 (pine-dark)** | The blue was the only non-palette hue in the system and managed just 2.36:1 on pine. Pine-dark on paper is **14.24:1**. Mint focus on pine surfaces retained (9.63:1). |
| 2 | `--color-ochre` token **removed** | It duplicated `--color-gold` (#c98f1b) exactly — two names, one colour, drift waiting to happen. |
| 3 | Tailwind default amber (`amber-50/500/600`) **eliminated** from letter-engine + tools-client | Two different yellows (Tailwind's #fffbeb/#f59e0b family vs brand #fdf3d7/#8a5a00) sat pages apart and clashed. All warnings now use `amber-warn`/`amber-bg` tokens (5.36:1). Pinned by test. |
| 4 | Hero: eyebrow + headline emphasis mint → **danfo**; "Common problems" label mint → **white**; hero chip borders mint → **white/35** | Saturated mint is the verification signal; it was doing decoration in the hero, diluting the meaning of every "Verified genuine" mint on the site. Danfo on pine (6.53:1) is the signboard-paint emphasis. Mint-soft stays as the pale body tint on pine (11.04:1) — it reads as paper-on-pine, not as a signal. |
| 5 | Bottom-nav active pill danfo → **pine, white icon** | The pill was the largest block of saturated yellow on *every* mobile page — heat became noise. Danfo now concentrates where it means energy: hero button/rule, screen blocks, step signposts, nav underline. White-on-pine 12.1:1. |
| 6 | Support "Before you send" note amber-bg → **mint-soft + pine border** | The note is a *verification* act (match the account name) — and once bank details are filled, /support would otherwise carry two amber blocks, breaking the one-warning-per-page budget. The scam warning keeps the page's amber. Pine on mint-soft 11.04:1. |

**Held (no change, re-verified):** danfo is still never text/status on
paper (1.76:1 — forbidden pairing, confirmed unused); mint appears in
saturated form only in verification contexts (Verified Sources strip,
stamp, verified washes); step signpost chips keep danfo with ink numerals
(8.22:1) — that is the guide's identity moment, frequency is one column.

Contrast evidence (computed, WCAG luminance):
`docs/audit-evidence/refinement-contrast.json` — every changed pairing
passes its requirement.

## 3. Small fixes in the same surfaces ("etc" sweep)

- Footer: removed the redundant `border-t border-line` — the 4px pine rule
  directly above it already separates footer from content (double rule).
- `blend.tsx` StatesSignboard doc comment updated to its new /states-only
  role; chrome.tsx bottom-nav comment updated for the pine pill.
- globals.css token comments rewritten so the discipline (mint =
  verification, danfo = paint on pine, one amber) matches what the code
  now actually does.

## 4. Evidence

- Tests: **206/206 pass** (8 new refinement tests; polish nav test updated).
- Typecheck clean; production build (`next build`) passes; static export
  builds.
- Screenshots (headless Chromium, pre-change export vs new export):
  `docs/audit-evidence/refinement-before-{home,guide}-{360,1440}.png` and
  `refinement-after-{home,guide}-{360,1440}.png` — visually inspected:
  danfo hero emphasis, white label, pine bottom-nav pill all render as
  designed; no layout shift in the hero.
- Not deployed — redeploy is Osas's separate step.
