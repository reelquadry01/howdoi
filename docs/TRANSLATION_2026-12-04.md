# HowDoI — Translate Options (2026-12-04)

Owner instructions: "Maybe include translate options" · "Include
foreign languages" · "Enable google translate". Crew: Adaugo
(product) · Temi (language) · Chidi (build) · Yewande (accuracy
review).

## Design: tiers, visibly distinct

Adaugo's backlog listed machine-translated "verified" editions under
NOT-to-build, because a translation error inside official instructions
could cost a visitor money or a deadline. This build respects that line:

- **Tier 1 — interface translation (ours, checked).** The site's chrome
  is translated in a curated dictionary (`src/lib/i18n.ts`): header and
  bottom-nav labels, search furniture (placeholder, button, recent /
  popular labels, suggestion group names), the facts-strip labels
  (What it costs / How long it takes / You will need / Last checked /
  Not confirmed), the guide reading controls (Read all / Step by step /
  I have done this step), the tools' privacy notice (full text), the
  footer (headings, link labels, blurb), the skip link, and the Tier-2
  section heading + disclaimer. Applied on-device from a language
  switcher (header on desktop, mobile menu, and footer); the choice is
  stored only in `localStorage` (`howdoi-lang`). No network, no
  third-party code in this tier, works in the static export. Without JS
  the site is English — the prerendered, authoritative version.
- **Content machine translation — primary route: the Google Translate
  element.** On the owner's direct instruction ("Enable google
  translate", 2026-12-04), a separate crew integrated the Google
  Translate element site-wide (ADR-014): it translates page CONTENT in
  place and is the primary content-translation route. It is the site's
  one deliberate third-party script. Tier 1 above is unaffected — the
  checked interface dictionary remains ours, and the widget is told to
  skip dictionary chrome (notranslate markers) where the crews have
  marked it.
- **Tier 2 links — the no-JS / external fallback.** Every guide page
  and every tool-content page (6 letter tools + 5 standalone tools)
  still carries a "Read this page in another language" section: plain
  links that open Google Translate's view of that page in a **new
  tab**. They work without JS and outside the widget. Beside the
  links, in every language, stands: *"Machine translation — it can
  make mistakes. The English version is the checked one; confirm
  important steps in English."* No translated view — widget or link —
  is ever described as a verified edition, and no verification wording
  from our pages is claimed for it.

Languages (8): **English (default, authoritative), Yorùbá, Hausa,
Igbo, Français, العربية (Arabic), Português, Español.** The foreign
four were added on the owner's instruction: French matters most —
Nigeria is ringed by francophone neighbours; Arabic serves northern
Nigeria and Middle-East visitors; Portuguese and Spanish cover
Lusophone/Hispanophone visitors and diaspora routes. Pidgin is
deliberately NOT a site language (owner ruling 2026-12-04: the site's
voice is plain English; these options are visitor-chosen languages).

## Coverage (Tier 1)

55 dictionary keys, **fully translated for all seven non-English
languages** — the fallback allowlist is empty and a test fails if a
key is ever added untranslated without being allowlisted here with a
reason. String counts: 55 keys × 8 languages = 440 strings
(385 non-English; 220 of them in the four foreign languages,
55 per language).

Four French/Portuguese keys are recorded in `IDENTICAL_TRANSLATIONS`
because the correct translation is spelled identically to the English
(French "Menu", "Codes", "Guides"; Portuguese "Menu") — the
completeness test treats exactly those, and no others, as translated.

## RTL (Arabic)

Arabic is the one right-to-left locale (`RTL_LOCALES = ["ar"]`).
Selecting it sets `dir="rtl"` on `<html>` alongside `lang="ar"`, so
the INTERFACE chrome — header, nav, bottom nav, footer, switcher —
lays out right-to-left. Guide CONTENT stays LTR English on our pages
(it is only ever translated by the widget or the Tier-2 links), and
that is stated plainly here rather than hidden. Evidence
(Playwright, production build, Arabic pre-selected on-device):
[docs/audit-evidence/i18n-arabic-home-390.png](audit-evidence/i18n-arabic-home-390.png)
— header flipped (logo right, menu left), bottom nav fully Arabic
with Home on the right, search button reads بحث; and
[docs/audit-evidence/i18n-arabic-home-1440.png](audit-evidence/i18n-arabic-home-1440.png)
— desktop nav fully Arabic, switcher showing العربية selected.
`document.documentElement.dir === "rtl"` and scroll width equals the
viewport width at both sizes.

One real bug the RTL pass found and fixed: `.skip-link` was hidden
with physical `left: -9999px`, which under `dir=rtl` becomes ~10,000px
of *scrollable* overflow and displaces the whole page. It now uses
`inset-inline-start`, the non-scrollable side in both directions
(globals.css, with the story in a comment). Known cosmetic residue:
English content sentences under an RTL page get bidi punctuation
placement (a full stop can render at the line's start) — standard
Unicode bidi behaviour for LTR text on an RTL page, not a layout
break; it disappears when content is actually translated.

## What remains English-only, and why

- **Guide and tool CONTENT** (titles, steps, facts values, letters):
  content is machine-translated (widget / Tier-2 links) by design —
  accuracy risk. Facts-strip *labels* translate; the values under
  them are content and stay English until a human-reviewed edition
  exists.
- **Headings and body copy inside pages** (e.g. "Still stuck?",
  "You will need" checklist heading, section headings on hub pages,
  breadcrumbs, share-row labels, the search RESULTS page furniture):
  not yet in the dictionary. This is the honest scope of Tier 1: the
  always-visible chrome + the highest-trust notices. Extending the
  dictionary is a string-by-string job, not a redesign.
- **Institution names, domains, codes, amounts**: never translated —
  they are identifiers, and changing them would break verification.
- **Popular-search chip labels and suggestion titles**: content
  (guide/tool titles), so English; the furniture around them translates.

## Accuracy risk & review status (Yewande)

Sign-off status per language — **native-speaker human sign-off:
NONE yet, for any language.** That review is the gate before this is
promoted beyond the test site, and this doc is where its result will
be recorded.

| Language | Strings | Drafted | In-house review (plain meaning/tone) | Native sign-off |
|---|---|---|---|---|
| Yorùbá | 55 | Temi | Yes | **Pending** |
| Hausa | 55 | Temi | Yes | **Pending** |
| Igbo | 55 | Temi | Yes | **Pending** |
| Français | 55 | Temi | Yes | **Pending** |
| العربية | 55 | Temi (Modern Standard Arabic) | Yes | **Pending** |
| Português | 55 | Temi (European-leaning) | Yes | **Pending** |
| Español | 55 | Temi | Yes | **Pending** |

Strings were kept short and simple deliberately. The highest-stakes
string is the privacy notice; it was translated in full, not
summarised, in all seven languages (a test asserts the foreign four
carry the full body, the repeat line, and the PIN/BVN warning).

## lang / hreflang notes

- `<html lang>` starts as `en` and updates on-device to the chosen
  language (`yo` / `ha` / `ig` / `fr` / `ar` / `pt` / `es`) so screen
  readers switch voice; `<html dir>` updates with it (`rtl` only for
  Arabic). Language names in the switcher and Tier-2 links carry
  their own `lang` attributes and are shown in their own scripts
  (Français, العربية, Português, Español).
- **hreflang is not applicable**: there are no separate translated
  URLs to point it at. Tier 1 is one URL with an on-device chrome
  choice; machine translation lives in the widget or on the
  translation service's domain. Declaring hreflang alternates would
  point search engines at URLs that do not exist as translated
  documents — so none are declared, deliberately.

## Tests

`tests/i18n.test.ts` (14 tests): dictionary completeness for all
seven non-English locales (or explicit allowlist / recorded identical
translation), disclaimer present in all eight languages (each naming
the English version in its own words), full-privacy-notice assertions
for the foreign four, Arabic as the only RTL locale + the provider
setting `<html dir>`, switcher persistence is localStorage-only with
`<html lang>` updates, no network calls and no third-party script in
the Tier-1/Tier-2 surfaces themselves (the owner-approved widget
lives in the layout/chrome under its own crew's tests), Tier-2 URL
builder, rendered Tier-2 section contains all seven target links +
the disclaimer and never the words "verified genuine", and Tier-2
placement on every guide/tool page. Full suite: 265 tests at the
time of this update (including the parallel crews' tests on the
combined tree).
