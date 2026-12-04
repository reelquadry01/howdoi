# HowDoI — Translate Options (2026-12-04)

Owner instructions: "Maybe include translate options" · "Include
foreign languages" · "Enable google translate" · "Include more".
Crew: Adaugo (product) · Temi (language) · Chidi (build) · Yewande
(accuracy review).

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

Languages: **13 Tier-1 languages** (English default/authoritative +
Yorùbá, Hausa, Igbo, Français, العربية, Português, Español, 中文
（简体）, Deutsch, हिन्दी, Italiano, 日本語）, **3 machine-translation-
only languages** (Fulfulde, Kanuri, Tiv), and **2 recorded as not
shippable** (Efik, Edo). The full, current table is in "Language
table (round 2)" below — it is the single source the Google
Translate widget's `includedLanguages` is drawn from. The foreign
four of round 1b were added on the owner's instruction: French
matters most — Nigeria is ringed by francophone neighbours; Arabic
serves northern Nigeria and Middle-East visitors; Portuguese and
Spanish cover Lusophone/Hispanophone visitors and diaspora routes.
Round 2 ("Include more") added five world languages as Tier 1 and
the next tier of Nigerian languages as MT-only (decisions and basis
in the round-2 section). Pidgin is deliberately NOT a site language
(owner ruling 2026-12-04: the site's voice is plain English; these
options are visitor-chosen languages).

## Coverage (Tier 1)

58 dictionary keys (55 + the three switcher group labels added in
round 2), **fully translated for all twelve non-English Tier-1
languages** — the fallback allowlist is empty and a test fails if a
key is ever added untranslated without being allowlisted here with a
reason. String counts: 58 keys × 13 languages = 754 strings
(696 non-English).

Eight keys across four languages are recorded in
`IDENTICAL_TRANSLATIONS` because the correct translation is spelled
identically to the English (French "Menu", "Codes", "Guides";
Portuguese "Menu"; German "Codes"; Italian "Menu", "Home",
"Privacy") — the completeness test treats exactly those, and no
others, as translated, and fails if an entry there ever stops being
identical.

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
| Yorùbá | 58 | Temi | Yes | **Pending** |
| Hausa | 58 | Temi | Yes | **Pending** |
| Igbo | 58 | Temi | Yes | **Pending** |
| Français | 58 | Temi | Yes | **Pending** |
| العربية | 58 | Temi (Modern Standard Arabic) | Yes | **Pending** |
| Português | 58 | Temi (European-leaning) | Yes | **Pending** |
| Español | 58 | Temi | Yes | **Pending** |
| 中文（简体） | 58 | Temi | Yes | **Pending** |
| Deutsch | 58 | Temi | Yes | **Pending** |
| हिन्दी | 58 | Temi | Yes | **Pending** |
| Italiano | 58 | Temi | Yes | **Pending** |
| 日本語 | 58 | Temi | Yes | **Pending** |

Fulfulde, Kanuri and Tiv have NO dictionary strings (Tier 2 only —
see the round-2 section); there is nothing to sign off until a
checked translation is commissioned.

Strings were kept short and simple deliberately. The highest-stakes
string is the privacy notice; it was translated in full, not
summarised, in all twelve Tier-1 languages (tests assert every
language carries the full body, the repeat line, and the PIN/OTP
warning, and the round-1b foreign four the PIN/BVN warning).

## lang / hreflang notes

- `<html lang>` starts as `en` and updates on-device to the chosen
  language (`yo` / `ha` / `ig` / `fr` / `ar` / `pt` / `es` /
  `zh-Hans` / `de` / `hi` / `it` / `ja`) so screen readers switch
  voice; `<html dir>` updates with it (`rtl` only for Arabic).
  Language names in the switcher and Tier-2 links carry their own
  `lang` attributes and are shown in their own scripts (Français,
  العربية, Português, Español, 中文（简体）, हिन्दी, 日本語…).
  Choosing an MT-only language (Fulfulde / Kanuri / Tiv) leaves
  `lang="en"` and `dir="ltr"` — the interface is English; only the
  Tier-2 link order changes.
- **hreflang is not applicable**: there are no separate translated
  URLs to point it at. Tier 1 is one URL with an on-device chrome
  choice; machine translation lives in the widget or on the
  translation service's domain. Declaring hreflang alternates would
  point search engines at URLs that do not exist as translated
  documents — so none are declared, deliberately.

## Owner decision 2026-12-04 — Google Translate element ENABLED

Owner instruction: "Enable google translate." This supersedes the
no-third-party-JS preference **for translation specifically** (the
Tier-2 design above was built to avoid embedding Google code; the
owner has now decided otherwise, and this section + ADR-014 record
that). Crew: Chidi (build) · Damilola (security/privacy) · Kamsi (QA).

**Integration.** `GoogleTranslateLoader` (root layout, mounted once)
loads Google's translate element — the site's ONLY third-party
script, pinned by exact URL in `src/lib/google-translate.ts`
(`translate.google.com/translate_a/element.js?cb=googleTranslateElementInit`).
A beforeInteractive inline script defines the init callback first;
the element script itself loads afterInteractive. Initialisation:
`pageLanguage: "en"`, `layout: SIMPLE`, `autoDisplay: false`, and
`includedLanguages` **derived from the site's own language tables**
— the Tier-1 LOCALES plus the MT-only list, each under its Google
code: yo, ha, ig, fr, ar, pt, es, zh-CN, de, hi, it, ja, ff, kr,
tiv — so the widget offers exactly the languages the site offers,
and never Efik/Edo, which Google does not support. Labelled controls ("Translate" + the
gadget) sit in the header (md+), the mobile menu, and the footer;
the gadget's own "Powered by Google Translate" attribution is kept
(Google's terms). CSS hides Google's top banner frame and undoes
its body offset (the standard fix); the gadget select is recoloured
on the dark header.

**Conflict behaviour (the two systems never double-translate).**
The Tier-1 dictionary switcher owns the CHROME; the Google widget
translates CONTENT. Every dictionary-driven surface carries
`notranslate` + `translate="no"`: header, mobile bottom nav,
footer, skip link, facts strip, guide reading controls, search
furniture, the TranslateLinks section itself — and, on privacy
grounds, the tools' PrivacyAssurance notice and the generated-
letter zone (a visitor's letter is their document, written from
checked templates: it is never machine-translated and never sent
to Google; form values are not page text in any case). The two
controls are independent and labelled as what they are: "Language"
(dictionary) and "Translate" (Google).

**Privacy disclosure (Damilola).** /privacy now states plainly:
the script loads from Google's servers when a page loads, Google
may set cookies (including the language-choice cookie), choosing a
language sends the page's words to Google under Google's Privacy
Policy (linked), HowDoI receives none of it, tool input is marked
so the translator skips it, and the English version is the checked
one. The old privacy line claiming "no third-party trackers on
letter/tool pages" was amended — it would have become untrue.
The footer control repeats the short disclaimer beside the widget.

**CSP (Damilola).** Both policy copies (next.config.ts and
public/_headers — a test pins them identical) now allow ONLY
Google's Translate hosts beyond 'self': script/style/img/font/
connect for translate.google.com, translate.googleapis.com and
www.gstatic.com as the widget needs them, plus
`frame-src https://translate.google.com`. `frame-ancestors 'none'`
and everything else are unchanged.

**Verification — honest status.** Full suite 291/291, typecheck
clean, static export builds with the script referenced exactly
once. In a REAL RENDER (headless Chromium, production export):
the script tag is injected, the init callback is defined, both
always-present slots are in the DOM — **and the request to
translate.google.com then fails at the TLS boundary of this
sandbox's network** (`ERR_SSL_PROTOCOL_ERROR`; the same browser
profile cannot complete TLS to any Google host, while curl via
the egress proxy can). So: the gadget initialising and a page
actually translating were **NOT verified here — the sandbox
cannot reach Google's script in an interactive browser**, and no
one should claim otherwise. What WAS verified in the same render
is the degradation path: with the script unreachable the slot
stays empty and collapses (`display:none`, 0×0), the header keeps
its normal 57px, and the page is complete in English
(screenshot: docs/audit-evidence/gt-widget-blocked-degradation-1440.png).
**Owed:** one live check from a network that reaches Google
(e.g. the owner's phone on the deployed test site) confirming the
gadget renders and French/Yoruba selections translate content
while the chrome stays dictionary-owned. Also observed in the
render, unattributed and NOT caused by the widget (which never
loaded): a React hydration warning (#418) exists on the homepage
of the current build — flagged for the parent crew.

## Tests

`tests/i18n.test.ts`: dictionary completeness for all twelve
non-English Tier-1 locales (or explicit allowlist / recorded
identical translation), disclaimer present in all thirteen Tier-1
languages (each naming the English version in its own words),
full-privacy-notice assertions for every Tier-1 language, Arabic as
the only RTL locale + the provider setting `<html dir>`, switcher
grouping + rendered optgroups, MT-only languages have no dictionary
and selecting one keeps the interface English, Efik/Edo offered
nowhere, switcher persistence is localStorage-only with `<html
lang>` updates, no network calls and no third-party script in the
Tier-1/Tier-2 surfaces themselves (the owner-approved widget lives
in the layout/chrome under its own crew's tests), Tier-2 URL builder
(incl. Google's zh-CN code), rendered Tier-2 section contains all
fifteen target links + the disclaimer and never the words "verified
genuine", and Tier-2 placement on every guide/tool page.
`tests/i18n.test.ts`: 19 tests. Full suite on the merged tree
(rounds 1b + 2, on top of the drop-downs round): 286 tests, all
passing; typecheck and lint clean; `next build` and the static
export both pass.

---

## Language table (round 2) — THE current list

Owner instruction: "Include more." This table is explicit and
current as of 2026-12-04 (all rows in master) and is the source for
the Google Translate widget's `includedLanguages`.

**Widget `includedLanguages`** (targets; page language is English):
`yo, ha, ig, fr, ar, pt, es, zh-CN, de, hi, it, ja, ff, kr, tiv`
**Explicitly NOT included:** `efi` (Efik) and `bin` (Edo) — Google
Translate does not support them, so neither the widget nor our
Tier-2 links can offer them (see below).

| Language | Switcher label | Tier | Interface dictionary | Google MT code | Native sign-off | Status |
|---|---|---|---|---|---|---|
| English | English | Source (authoritative) | — (original) | en | — | Live since v1 |
| Yorùbá | Yorùbá | 1 | Yes — 58 keys, privacy in full | yo | Pending | Round 1 |
| Hausa | Hausa | 1 | Yes — 58 keys, privacy in full | ha | Pending | Round 1 |
| Igbo | Igbo | 1 | Yes — 58 keys, privacy in full | ig | Pending | Round 1 |
| French | Français | 1 | Yes — 58 keys, privacy in full | fr | Pending | Round 1b |
| Arabic | العربية | 1 | Yes — 58 keys, privacy in full; RTL chrome | ar | Pending | Round 1b |
| Portuguese | Português | 1 | Yes — 58 keys, privacy in full | pt | Pending | Round 1b |
| Spanish | Español | 1 | Yes — 58 keys, privacy in full | es | Pending | Round 1b |
| Chinese (Simplified) | 中文（简体） | 1 | Yes — 58 keys, privacy in full | zh-CN | Pending | Round 2 |
| German | Deutsch | 1 | Yes — 58 keys, privacy in full | de | Pending | Round 2 |
| Hindi | हिन्दी | 1 | Yes — 58 keys, privacy in full | hi | Pending | Round 2 |
| Italian | Italiano | 1 | Yes — 58 keys, privacy in full | it | Pending | Round 2 |
| Japanese | 日本語 | 1 | Yes — 58 keys, privacy in full | ja | Pending | Round 2 |
| Fulfulde | Fulfulde | 2 only | **No — interface stays English** | ff | n/a (no dictionary) | Round 2 |
| Kanuri | Kanuri | 2 only | **No — interface stays English** | kr | n/a (no dictionary) | Round 2 |
| Tiv | Tiv | 2 only | **No — interface stays English** | tiv | n/a (no dictionary) | Round 2 |
| Efik | — (not offered) | — | No | — (unsupported) | — | **Not shippable — see below** |
| Edo | — (not offered) | — | No | — (unsupported) | — | **Not shippable — see below** |

**Switcher grouping** (16 offered options): English stands alone as
the default; then optgroups *Nigerian languages* (Yorùbá, Hausa,
Igbo), *World languages* (the other Tier-1 languages), and *More
languages — machine translation* (Fulfulde, Kanuri, Tiv). Group
labels are themselves dictionary keys, so they follow the visitor's
Tier-1 choice. Evidence:
[docs/audit-evidence/i18n-switcher-grouped.png](audit-evidence/i18n-switcher-grouped.png)
— an open-listbox render of the production grouping data (a native
select popup cannot be captured in a page screenshot).
Selecting an MT-only language stores a separate on-device
preference (`howdoi-mt-lang`); the interface stays English and the
Tier-2 section puts that language's link first. For MT-only
languages the disclaimer beside the links stays in the interface
language (English, unless a Tier-1 locale is chosen) — the page's
own machine translation carries the content.

### Per-language tier decisions and basis (round 2)

- **Chinese (Simplified), German, Hindi, Italian, Japanese → Tier 1.**
  Basis: the crew can produce careful, checked translations of
  short interface strings in these languages in-house, to the same
  standard as rounds 1/1b (drafted by Temi, reviewed in-house for
  plain meaning and tone, privacy notice translated in full, native
  sign-off still pending — the standing gate before promotion
  beyond the test site). Chinese uses locale code `zh`, `lang`
  `zh-Hans`, and Google's MT code `zh-CN`.
- **Fulfulde, Kanuri, Tiv → Tier 2 only.** Basis: the next tier of
  Nigerian languages by speaker population, and Google Translate
  supports all three (added June 2024; codes ff / kr / tiv, verified
  against Google's supported-language list) — but the crew cannot
  responsibly produce CHECKED dictionary translations for them
  in-house, and machine-generated strings are never presented as
  checked translations. So: no dictionary, English interface,
  MT links for content, visibly grouped as machine-translation in
  the switcher. Upgrading any of them to Tier 1 requires a
  commissioned/native-reviewed translation, not a generation pass.
- **Efik, Edo → not shippable this round.** Basis: Google Translate
  does not support either language (checked 2026-12-04: both appear
  only on Google's old "in development" list, never in the
  supported list — so the widget cannot offer them either), and the
  crew cannot produce checked dictionaries for them. Recorded in
  `UNAVAILABLE_LANGUAGES` in `src/lib/i18n.ts` with reasons, and a
  test pins that they are offered nowhere. Revisit if Google adds
  support or a checked translation is commissioned.

### Merge outcome (rounds 1b + 2)

The two rounds were built in parallel and merged by rebase. The
fr/ar/pt/es dictionaries received round 2's three group keys at
merge time (strings in the table's languages, reviewed with this
round), and the two identical-spelling mechanisms were unified into
`IDENTICAL_TRANSLATIONS` (fr, pt, de, it entries). Arabic's RTL
handling is unaffected by round 2 (all round-2 Tier-1 languages are
LTR; MT-only selection forces locale `en`).
