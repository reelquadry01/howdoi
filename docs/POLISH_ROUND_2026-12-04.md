# Polish Round — Navigation, UI/UX, Type, Share, Search (2026-12-04)

Crew: Bayo (lead) · Dare (type/layout) · Kamsi (a11y/QA) · Chidi (build).
Owner instruction: "Improve Navigations, UI/UX, clean interface, good font
styling, social media shareable icons, search improvement." The design
BLEND stands — this is refinement, not redesign. Autonomy mandate applied:
decisions below were made by the crew and are recorded here.

## 1. Navigation
- **Slim sticky header (57px, one row):** logo · primary nav (desktop) ·
  Search toggle · Menu (mobile). The old header wrapped nav + a full
  search form into ~⅓ of a 360px first fold; the hero H1 now starts at
  173px on a 360×740 screen (was below the fold's top third). Search
  opens as a panel under the bar; the menu is a two-column panel.
- **Primary nav** is the owner's six: Topics, Tools, Codes, Contacts,
  States, New to Nigeria — current section gets a danfo underline +
  `aria-current="page"`. A new **/states** page was built so "States"
  is a real destination (signboard + per-state slot status, honest
  placeholders; Lagos facts never copied).
- **Mobile bottom navigation: YES** (Bayo/Kamsi decision). Home, Topics,
  Tools, Codes, Contacts — 56px targets, safe-area padded, active item
  on a danfo pill. Rationale: most visitors are one-handed on phones;
  primary sections were 2+ taps away via the header menu, now 1 tap
  from anywhere. Desktop is unchanged (bar hidden ≥md).
- **Breadcrumbs** on guide pages (published + draft stub), institution
  pages (replacing the ad-hoc line), all tool pages, and /states.
- **Footer regrouped** into Explore / Help / How we work / Your rights.
- **Tap depth re-audited** by crawling the static export (168 pages):
  every key page ≤2 taps from home; **no page on the site is deeper
  than 3 taps.**

## 2. UI/UX — clean interface
- One spacing rhythm: section-to-section margin normalised (2.5rem step
  where no explicit margin exists), cards keep the single p-5 step and
  hairline `border-line` discipline; redundant chrome removed (the
  header search form, the duplicate footer columns).
- Consistent states: buttons/links share hover + press behaviour from
  the motion system; `:focus-visible` was already global and is now
  exercised by every new control (combobox, bottom nav, share row).
- Empty states: search page with no query now shows popular searches +
  browse routes instead of a bare prompt; honest no-result state kept
  and gains popular-search chips.
- **Weight (HTML gzip, static export):** home 18,269 → **18,531 B
  (+1.4%)**; guide 16,975 → **18,928 B (+11.5%)** — the guide delta is
  the share row + breadcrumbs + the (shared) bottom nav markup, paid
  once per page for the new capabilities. No new assets, no new fonts
  beyond the Newsreader variable axis.

## 3. Font styling (Dare)
- Newsreader now loads as a **variable font with the `opsz` axis**:
  optical sizing on, display letter-spacing −0.011em, h1/h2 line-height
  1.12 with balanced wrapping. Libre Franklin gains weight **500** so
  UI labels (500/600) are deliberate, distinct from body (400).
- Body stays 17px/1.65 at the 44rem (≈66ch) measure. Mono is reserved
  for data (domains, codes, folios) and now carries tabular numerals;
  tables get tabular figures too.
- `display: "swap"` on all three faces — no invisible-text flash.
  No new typefaces; the no-AI-default-fonts rule stands.

## 4. Social share
- **ShareRow** on every published guide and every tool page (letter
  tools + the five standalone tools): native share sheet first where
  `navigator.share` exists, then labelled buttons — **WhatsApp**
  (chat-bubble icon in our 24-grid style, never the WhatsApp logo),
  X, Facebook, Telegram, Email, Copy link (with "Link copied"
  feedback). Plain platform share URLs; **no trackers, no share
  counts, no third-party JS** (test-locked).
- Per-guide Open Graph now carries the OG image + Twitter
  `summary_large_image` (previously article OG had no image and no
  Twitter card); letter-tool pages gain full OG/Twitter meta. The
  WhatsApp summary card stays as-is.

## 5. Search improvement
- **Unified local index** (`searchSite`): Guides / Tools / Contacts /
  Official links, grouped identically in the combobox suggestions and
  on the /search page. Guides keep the strict published-only +
  distinct-problem behaviour; contacts/tools/sources use the same
  synonym + trigram machinery.
- **Instant suggestions** as you type (no network), grouped, with
  **recent searches** on-device (max 5, clearable) and **popular
  searches** chips (editorial picks — labelled honestly; no usage
  data exists).
- **Keyboard/ARIA:** combobox semantics (`aria-expanded`,
  `aria-activedescendant`), ArrowUp/Down, Enter opens, **Esc clears**,
  **"/" focuses** the header/page search. No-JS fallback intact: the
  control is a plain GET form.
- **Tolerance extended:** new synonyms for typos (`faled`, `trasnfer`,
  `debitd`, `reversa`) and Pidgin (`money no land`, `dem debit me`,
  `i don send money`, `alert no enter`…); the distinct-problem guard
  gained tier-account phrasings after a regression catch.
- **Regression set: 70 → 97 queries. In-scope top-3: 55/55 = 100%.
  Honest no-result: 42/42.**

## Verification
- Full suite **198/198** (incl. 14 new polish tests), typecheck clean,
  lint clean on touched files, production build + static export pass.
- Playwright (static export, Chromium): **19/19 checks** — header
  height, first fold, bottom nav show/hide, combobox behaviour
  (suggestions for a typo query, arrow keys, Esc), breadcrumbs, share
  row, grouped search, no-JS completeness, tap-depth crawl.
- **axe: 0 violations** (full ruleset) on home, guide, search, tools,
  states, complaint-contacts and the letter tool. Two violations found
  and fixed during the pass: the header search toggle needed an
  aria-label (its text hides on small screens) and a pre-existing
  `role="status"` on a `<figcaption>` moved to `aria-live`.
- Screenshots: `docs/audit-evidence/polish-home-360.png`,
  `polish-home-1440.png`, `polish-header-search-360.png`,
  `polish-guide-390.png`, `polish-search-390.png`.
- One honest test change: `tests/support.test.ts` footer assertion now
  matches the data-driven FOOTER_GROUPS entry (same link, new shape).
- Not deployed — redeploy is Osas's separate step.
