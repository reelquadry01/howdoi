/**
 * Google Translate element — OWNER DECISION 2026-12-04: "Enable
 * google translate." This supersedes the translation work's earlier
 * no-third-party-JS preference FOR TRANSLATION SPECIFICALLY (see
 * docs/TRANSLATION_2026-12-04.md and ADR-014). It is the ONLY
 * third-party script the site loads, pinned here by exact URL; the
 * test suite (tests/google-translate.test.ts) fails if any other
 * file references it or if the URL drifts.
 *
 * How it divides labour with the Tier-1 dictionary (no double
 * translation): our dictionary switcher owns the site CHROME (nav,
 * footer, facts-strip labels, guide controls, the tools' privacy
 * notice) — those surfaces carry `notranslate` and Google Translate
 * skips them. The Google widget translates page CONTENT. The two
 * controls are independent and each is labelled as what it is.
 *
 * Privacy: the widget loads a Google script and, when a visitor
 * picks a language, page text is sent to Google for translation.
 * That is disclosed in plain language on /privacy. Text a visitor
 * types into the tools is NEVER part of this: the letter/checker
 * output zones are `notranslate`, and form values are not page text.
 */
import { LOCALES, MT_ONLY_LANGUAGES } from "@/lib/i18n";

/** The one approved third-party script URL, callback included. */
export const GOOGLE_TRANSLATE_SCRIPT_SRC =
  "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

/**
 * Site locale code -> Google Translate code, where they differ.
 * Locales not listed map to themselves (yo, ha, ig, fr, ar, pt, es,
 * de, hi, it, ja all use the same code in Google Translate).
 */
const GOOGLE_CODE_OVERRIDES: Record<string, string> = { zh: "zh-CN" };

/**
 * The widget's language list, derived from the site's own language
 * tables (src/lib/i18n.ts) so the two never drift apart: every
 * non-English Tier-1 locale (LOCALES), followed by the machine-
 * translation-only languages (MT_ONLY_LANGUAGES — Fulfulde, Kanuri,
 * Tiv — which Google supports even though we have no checked
 * dictionary for them), each under its Google code. pageLanguage
 * stays "en" (the authoritative, checked version). Efik and Edo
 * are absent on purpose: Google Translate does not support them
 * (see UNAVAILABLE_LANGUAGES in i18n.ts) — the widget must not
 * offer a language it cannot translate.
 */
export const googleTranslateIncludedLanguages = (): string =>
  [
    ...LOCALES.map((l) => l.code)
      .filter((c) => c !== "en")
      .map((c) => GOOGLE_CODE_OVERRIDES[c] ?? c),
    ...MT_ONLY_LANGUAGES.map((l) => l.mtCode),
  ].join(",");
