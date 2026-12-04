import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DICTIONARIES, FALLBACK_ALLOWLIST, IDENTICAL_TRANSLATIONS, LOCALES, RTL_LOCALES, isRtlLocale, machineTranslateUrl, translate, type DictKey, type Locale } from "@/lib/i18n";
import { TranslateLinks } from "@/components/language";

const read = (p: string) => readFileSync(p, "utf8");
const KEYS = Object.keys(DICTIONARIES.en) as DictKey[];
const NON_EN = LOCALES.map((l) => l.code).filter((c) => c !== "en") as Exclude<Locale, "en">[];

describe("Tier-1 dictionary completeness", () => {
  it("has exactly the eight locales: en (authoritative), yo, ha, ig, fr, ar, pt, es — no Pidgin", () => {
    expect(LOCALES.map((l) => l.code)).toEqual(["en", "yo", "ha", "ig", "fr", "ar", "pt", "es"]);
  });

  it("every chrome key is translated in all seven non-English locales, or explicitly allowlisted for English fallback", () => {
    for (const locale of NON_EN) {
      for (const key of KEYS) {
        const v = DICTIONARIES[locale][key];
        // A key counts as translated when it is non-empty and differs
        // from English — OR is recorded in IDENTICAL_TRANSLATIONS,
        // where the correct word is genuinely spelled the same
        // (French "Menu"/"Codes"/"Guides", Portuguese "Menu").
        const identicalOk = (IDENTICAL_TRANSLATIONS[locale] ?? []).includes(key) && v === DICTIONARIES.en[key];
        const translated = typeof v === "string" && v.trim().length > 0 && (v !== DICTIONARIES.en[key] || identicalOk);
        expect(translated || FALLBACK_ALLOWLIST.includes(key), `${locale}.${key}`).toBe(true);
      }
    }
    // The allowlist itself must stay honest: nothing on it that IS translated.
    for (const key of FALLBACK_ALLOWLIST) {
      expect(DICTIONARIES.yo[key]).toBe(DICTIONARIES.en[key]);
    }
    // IDENTICAL_TRANSLATIONS must stay honest too: every entry really
    // is spelled identically to the English in that locale.
    for (const [locale, keys] of Object.entries(IDENTICAL_TRANSLATIONS)) {
      for (const key of keys ?? []) {
        expect(DICTIONARIES[locale as Locale][key], `${locale}.${key}`).toBe(DICTIONARIES.en[key]);
      }
    }
  });

  it("translate() returns a non-blank string for every key in every locale", () => {
    for (const locale of LOCALES.map((l) => l.code)) {
      for (const key of KEYS) expect(translate(locale, key).trim().length).toBeGreaterThan(0);
    }
  });

  it("the machine-translation disclaimer exists in all eight languages", () => {
    // Each language's note names the English version in its own words.
    const anchors: Record<Locale, string> = {
      en: "English", yo: "Gẹ̀ẹ́sì", ha: "Turanci", ig: "Bekee",
      fr: "anglaise", ar: "الإنجليزية", pt: "inglesa", es: "inglés",
    };
    for (const l of LOCALES) expect(DICTIONARIES[l.code].mtNote, l.code).toContain(anchors[l.code]);
    expect(DICTIONARIES.en.mtNote).toContain("Machine translation — it can make mistakes.");
    expect(DICTIONARIES.en.mtNote).toContain("The English version is the checked one");
  });

  it("the full privacy notice is translated (not summarised) in the four foreign languages", () => {
    for (const locale of ["fr", "ar", "pt", "es"] as const) {
      // Full text, comparable in substance to the English original:
      // a long body, the short repeat, and the never-share warning.
      expect(DICTIONARIES[locale].privacyBody.length).toBeGreaterThan(200);
      expect(DICTIONARIES[locale].privacyRepeat.trim().length).toBeGreaterThan(0);
      expect(DICTIONARIES[locale].privacyNever).toContain("PIN");
      expect(DICTIONARIES[locale].privacyNever).toContain("BVN");
    }
  });
});

describe("RTL (Arabic)", () => {
  it("Arabic is the only RTL locale", () => {
    expect(RTL_LOCALES).toEqual(["ar"]);
    expect(isRtlLocale("ar")).toBe(true);
    for (const c of ["en", "yo", "ha", "ig", "fr", "pt", "es"] as const) expect(isRtlLocale(c)).toBe(false);
  });
  it("the provider sets <html dir> from the locale (rtl for Arabic, ltr otherwise)", () => {
    const lang = read("src/components/language.tsx");
    expect(lang).toContain("document.documentElement.dir");
    expect(lang).toContain("isRtlLocale");
  });
});

describe("Tier-1 switcher persistence + plumbing", () => {
  const lang = read("src/components/language.tsx");
  it("persists the choice on-device only (localStorage), and sets <html lang>", () => {
    expect(lang).toContain("LOCALE_STORAGE_KEY");
    expect(lang).toContain("localStorage.setItem");
    expect(lang).toContain("localStorage.getItem");
    expect(lang).toContain("document.documentElement.lang");
  });
  it("makes no network calls and embeds no third-party script", () => {
    expect(lang).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon/);
    expect(lang).not.toMatch(/<script|Script\s+from\s+"next\/script"/);
    expect(read("src/lib/i18n.ts")).not.toMatch(/fetch\(|https?:\/\/(?!translate\.google\.com)/);
  });
  it("the switcher is a native select (keyboard/screen-reader accessible) in header + footer", () => {
    expect(lang).toContain("<select");
    expect(lang).toContain('aria-label={t("language")}');
    const chrome = read("src/components/chrome.tsx");
    expect(chrome).toContain("<LanguageSwitcher />");
    expect(chrome).toContain('<LanguageSwitcher variant="footer" />');
  });
  it("the Tier-1/Tier-2 language surfaces themselves load no translation-service script or iframe", () => {
    // Scope note (2026-12-04): the Google Translate ELEMENT is being
    // integrated site-wide by a separate crew on the owner's direct
    // instruction ("Enable google translate") and will live in the
    // layout/chrome. That widget is NOT part of these surfaces: the
    // dictionary and the fallback links must stay third-party-free.
    const surfaces = ["src/components/language.tsx", "src/app/guides/[slug]/page.tsx"];
    for (const f of surfaces) {
      expect(read(f), f).not.toMatch(/translate\.google\.com\/translate_a|translate\.googleapis|element\.js/);
    }
  });
});

describe("Tier-2 machine-translation links", () => {
  it("builds a plain Google Translate page URL per target language", () => {
    const u = machineTranslateUrl("https://howdoi-b97.pages.dev/guides/failed-bank-transfer", "yo");
    expect(u).toContain("https://translate.google.com/translate?");
    expect(u).toContain("tl=yo");
    expect(u).toContain(encodeURIComponent("https://howdoi-b97.pages.dev/guides/failed-bank-transfer"));
  });

  it("renders links for all seven target languages in a new tab, WITH the disclaimer beside them, and never calls the result verified", () => {
    const html = renderToStaticMarkup(createElement(TranslateLinks, { path: "/guides/failed-bank-transfer" }));
    for (const tl of ["tl=yo", "tl=ha", "tl=ig", "tl=fr", "tl=ar", "tl=pt", "tl=es"]) expect(html).toContain(tl);
    expect(html).toContain('target="_blank"');
    expect(html).toContain("Machine translation — it can make mistakes.");
    expect(html).toContain("The English version is the checked one; confirm important steps in English.");
    expect(html.toLowerCase()).not.toContain("verified genuine");
    // Language names carry their own lang attributes for screen readers,
    // and the foreign languages are named in their own scripts.
    for (const lg of ["yo", "ha", "ig", "fr", "ar", "pt", "es"]) expect(html).toContain(`lang="${lg}"`);
    expect(html).toContain("Français");
    expect(html).toContain("العربية");
    expect(html).toContain("Português");
    expect(html).toContain("Español");
  });

  it("is placed on every guide and every tool-content page", () => {
    expect(read("src/app/guides/[slug]/page.tsx")).toContain("<TranslateLinks");
    expect(read("src/app/tools/[slug]/page.tsx")).toContain("<TranslateLinks");
    for (const slug of ["check-a-link", "check-a-message", "find-your-registrar", "loan-cost-calculator", "savings-goal-calculator"]) {
      expect(read(`src/app/tools/${slug}/page.tsx`), slug).toContain("<TranslateLinks");
    }
  });
});
