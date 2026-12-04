# HowDoI — Translate Options (2026-12-04)

Owner instruction: "Maybe include translate options." Crew: Adaugo (product) ·
Temi (language) · Chidi (build) · Yewande (accuracy review).

## Design: two tiers, visibly distinct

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
  third-party code, works in the static export. Without JS the site is
  English — the prerendered, authoritative version.
- **Tier 2 — guide content (machine translation, honestly labelled).**
  Every guide page and every tool-content page (6 letter tools + 5
  standalone tools) carries a "Read this page in another language"
  section: plain links that open Google Translate's view of that page
  in a **new tab**. No third-party JS is embedded in our pages; nothing
  is tracked by us. Beside the links, in every language, stands:
  *"Machine translation — it can make mistakes. The English version is
  the checked one; confirm important steps in English."* The translated
  view is never described as a verified edition, and no verification
  wording from our pages is claimed for it.

Languages: **English (default, authoritative), Yorùbá, Hausa, Igbo.**
Pidgin is deliberately NOT a site language (owner ruling 2026-12-04:
the site's voice is plain English; these options are visitor-chosen
languages).

## Coverage (Tier 1)

55 dictionary keys, **fully translated for all three languages** —
the fallback allowlist is empty and a test fails if a key is ever
added untranslated without being allowlisted here with a reason.

String counts: 55 keys × 4 languages = 220 strings (165 non-English).

## What remains English-only, and why

- **Guide and tool CONTENT** (titles, steps, facts values, letters):
  content is Tier 2 by design — accuracy risk. Facts-strip *labels*
  translate; the values under them are content and stay English until
  a human-reviewed edition exists.
- **Headings and body copy inside pages** (e.g. "Still stuck?",
  "You will need" checklist heading, section headings on hub pages,
  breadcrumbs, share-row labels, the search RESULTS page furniture):
  not yet in the dictionary. This is the honest scope of v1: the
  always-visible chrome + the highest-trust notices. Extending the
  dictionary is a string-by-string job, not a redesign.
- **Institution names, domains, codes, amounts**: never translated —
  they are identifiers, and changing them would break verification.
- **Popular-search chip labels and suggestion titles**: content
  (guide/tool titles), so English; the furniture around them translates.

## Accuracy risk & review status (Yewande)

The Yorùbá/Hausa/Igbo strings were drafted by Temi and reviewed
in-house for plain meaning and tone; strings were kept short and
simple deliberately. **They have not yet had native-speaker human
sign-off** — that review is the gate before this is promoted beyond
the test site, and this doc is where its result will be recorded.
The highest-stakes string is the privacy notice; it was translated in
full, not summarised, in all three languages.

## lang / hreflang notes

- `<html lang>` starts as `en` and updates on-device to `yo` / `ha` /
  `ig` when a visitor chooses, so screen readers switch voice.
  Language names in the switcher and Tier-2 links carry their own
  `lang` attributes.
- **hreflang is not applicable**: there are no separate translated
  URLs to point it at. Tier 1 is one URL with an on-device chrome
  choice; Tier 2 lives on the translation service's domain. Declaring
  hreflang alternates would point search engines at URLs that do not
  exist as translated documents — so none are declared, deliberately.

## Tests

`tests/i18n.test.ts` (11 tests): dictionary completeness per language
(or explicit allowlist), disclaimer present in all four languages,
switcher persistence is localStorage-only with `<html lang>` updates,
no network calls and no third-party script/iframe anywhere in the
language surfaces, Tier-2 URL builder, rendered Tier-2 section
contains all three target links + the disclaimer and never the words
"verified genuine", and Tier-2 placement on every guide/tool page.
Full suite: see the build report (254 tests at commit time).
