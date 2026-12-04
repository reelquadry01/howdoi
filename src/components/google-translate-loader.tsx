import Script from "next/script";
import { GOOGLE_TRANSLATE_SCRIPT_SRC, googleTranslateIncludedLanguages } from "@/lib/google-translate";

/**
 * Loads the Google Translate element ONCE, from the root layout.
 *
 * Two scripts, both pinned to the one owner-approved URL
 * (src/lib/google-translate.ts):
 *  1. A tiny beforeInteractive inline script that defines the
 *     element's init callback BEFORE the Google script can arrive.
 *     The callback initialises every `.howdoi-gt-slot` on the page;
 *     `window.__howdoiGtInitSlot` lets a slot that mounts later
 *     (e.g. inside the mobile menu) initialise itself.
 *  2. Google's element.js itself (afterInteractive — the page is
 *     fully usable before, and if Google is blocked or unreachable
 *     the slots simply stay empty: no error UI, no layout hole,
 *     the site stays English).
 *
 * The inline code is deliberately plain DOM JS with no imports: it
 * must run before hydration, and the language list is baked in from
 * the site's own i18n table at build time.
 */
export function GoogleTranslateLoader() {
  const included = googleTranslateIncludedLanguages();
  const initCode = `
window.__howdoiGtInitSlot = function (id) {
  var el = document.getElementById(id);
  if (!el || el.getAttribute("data-gt-init")) return;
  if (!(window.google && google.translate && google.translate.TranslateElement)) return;
  el.setAttribute("data-gt-init", "1");
  new google.translate.TranslateElement(
    { pageLanguage: "en", includedLanguages: "${included}", layout: google.translate.TranslateElement.InlineLayout.SIMPLE, autoDisplay: false },
    id
  );
};
window.googleTranslateElementInit = function () {
  var slots = document.querySelectorAll(".howdoi-gt-slot");
  for (var i = 0; i < slots.length; i++) window.__howdoiGtInitSlot(slots[i].id);
};`;
  return (
    <>
      {/* beforeInteractive in the App Router ROOT LAYOUT is the documented
          placement (node_modules/next/dist/docs script.md); the eslint rule's
          pages-router wording predates it. */}
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script id="howdoi-gt-init" strategy="beforeInteractive">{initCode}</Script>
      <Script id="howdoi-gt-element" src={GOOGLE_TRANSLATE_SCRIPT_SRC} strategy="afterInteractive" />
    </>
  );
}
