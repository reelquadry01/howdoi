import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  DICTIONARIES, FALLBACK_ALLOWLIST, IDENTICAL_TRANSLATIONS, LANGUAGE_GROUPS, LOCALES,
  MT_ONLY_LANGUAGES, RTL_LOCALES, UNAVAILABLE_LANGUAGES, isMtOnlyCode, isRtlLocale,
  machineTranslateUrl, mtCodeFor, translate, type DictKey, type Locale,
} from "@/lib/i18n";
import { LanguageSwitcher, TranslateLinks } from "@/components/language";

const read = (p: string) => readFileSync(p, "utf8");
const KEYS = Object.keys(DICTIONARIES.en) as DictKey[];
const TIER1: Locale[] = ["en", "yo", "ha", "ig", "fr", "ar", "pt", "es", "zh", "de", "hi", "it", "ja"];
const NON_EN = TIER1.filter((l) => l !== "en");

describe("Tier-1 dictionary completeness", () => {
  it("Tier-1 locales are en (authoritative) + yo/ha/ig + fr/ar/pt/es + zh/de/hi/it/ja — no Pidgin", () => {
    expect(LOCALES.map((l) => l.code)).toEqual(TIER1);
    expect(Object.keys(DICTIONARIES).sort()).toEqual([...TIER1].sort());
  });

  it("every chrome key is translated in every Tier-1 locale, or explicitly allowlisted for English fallback", () => {
    for (const locale of NON_EN) {
      for (const key of KEYS) {
        const v = DICTIONARIES[locale][key];
        // A key counts as translated when it is non-empty and differs
        // from English — OR is recorded in IDENTICAL_TRANSLATIONS,
        // where the correct word is genuinely spelled the same
        // (French "Menu"/"Codes"/"Guides", Portuguese "Menu", German
        // "Codes", Italian "Menu"/"Home"/"Privacy").
        const identicalOk = (IDENTICAL_TRANSLATIONS[locale] ?? []).includes(key) && v === DICTIONARIES.en[key];
        const translated = typeof v === "string" && v.trim().length > 0 && (v !== DICTIONARIES.en[key] || identicalOk);
        expect(translated || FALLBACK_ALLOWLIST.includes(key), `${locale}.${key}`).toBe(true);
      }
    }
    // The allowlist itself must stay honest: nothing on it that IS translated.
    for (const key of FALLBACK_ALLOWLIST) {
      expect(DICTIONARIES.yo[key]).toBe(DICTIONARIES.en[key]);
    }
    expect(FALLBACK_ALLOWLIST).toEqual([]);
    // IDENTICAL_TRANSLATIONS must stay honest too: every entry really
    // is spelled identically to the English in that locale.
    for (const [locale, keys] of Object.entries(IDENTICAL_TRANSLATIONS)) {
      for (const key of keys ?? []) {
        expect(DICTIONARIES[locale as Locale][key], `${locale}.${key}`).toBe(DICTIONARIES.en[key]);
      }
    }
  });

  it("the privacy notice is translated IN FULL in every Tier-1 locale (not summarised, not English)", () => {
    for (const locale of NON_EN) {
      const d = DICTIONARIES[locale];
      expect(d.privacyBody, `${locale}.privacyBody`).not.toBe(DICTIONARIES.en.privacyBody);
      // Chinese script is compact: a full translation is ~110 chars.
      const minLen = locale === "zh" ? 100 : 120;
      expect(d.privacyBody.trim().length, `${locale}.privacyBody length`).toBeGreaterThanOrEqual(minLen);
      expect(d.privacyTitle, `${locale}.privacyTitle`).not.toBe(DICTIONARIES.en.privacyTitle);
      expect(d.privacyRepeat, `${locale}.privacyRepeat`).not.toBe(DICTIONARIES.en.privacyRepeat);
      expect(d.privacyNever, `${locale}.privacyNever`).not.toBe(DICTIONARIES.en.privacyNever);
      // The secrets warning survives translation in every language.
      expect(d.privacyNever).toContain("PIN");
      expect(d.privacyNever).toContain("OTP");
    }
    // The round-1b foreign languages carry the long-form body.
    for (const locale of ["fr", "ar", "pt", "es"] as const) {
      expect(DICTIONARIES[locale].privacyBody.length).toBeGreaterThan(200);
      expect(DICTIONARIES[locale].privacyNever).toContain("BVN");
    }
  });

  it("translate() returns a non-blank string for every key in every locale", () => {
    for (const locale of LOCALES.map((l) => l.code)) {
      for (const key of KEYS) expect(translate(locale, key).trim().length).toBeGreaterThan(0);
    }
  });

  it("the machine-translation disclaimer exists in every Tier-1 language", () => {
    // Each language's note names the English version in its own words.
    const anchors: Record<Locale, string> = {
      en: "English", yo: "Gẹ̀ẹ́sì", ha: "Turanci", ig: "Bekee",
      fr: "anglaise", ar: "الإنجليزية", pt: "inglesa", es: "inglés",
      zh: "英文", de: "englische", hi: "अंग्रेज़ी", it: "inglese", ja: "英語",
    };
    for (const l of LOCALES) expect(DICTIONARIES[l.code].mtNote, l.code).toContain(anchors[l.code]);
    expect(DICTIONARIES.en.mtNote).toContain("Machine translation — it can make mistakes.");
    expect(DICTIONARIES.en.mtNote).toContain("The English version is the checked one");
  });
});

describe("RTL (Arabic)", () => {
  it("Arabic is the only RTL locale", () => {
    expect(RTL_LOCALES).toEqual(["ar"]);
    expect(isRtlLocale("ar")).toBe(true);
    for (const c of NON_EN.filter((l) => l !== "ar")) expect(isRtlLocale(c)).toBe(false);
    expect(isRtlLocale("en")).toBe(false);
  });
  it("the provider sets <html dir> from the locale (rtl for Arabic, ltr otherwise)", () => {
    const lang = read("src/components/language.tsx");
    expect(lang).toContain("document.documentElement.dir");
    expect(lang).toContain("isRtlLocale");
  });
});

describe("Switcher grouping (round 2)", () => {
  it("groups are Nigerian / World / MT-only, derived from LOCALES, English in no group", () => {
    expect(LANGUAGE_GROUPS.map((g) => g.id)).toEqual(["nigerian", "world", "mt-only"]);
    const byId = Object.fromEntries(LANGUAGE_GROUPS.map((g) => [g.id, g.options.map((o) => o.code)]));
    expect(byId["nigerian"]).toEqual(["yo", "ha", "ig"]);
    expect(byId["world"]).toEqual(expect.arrayContaining(["fr", "ar", "pt", "es", "zh", "de", "hi", "it", "ja"]));
    expect(byId["world"]).toHaveLength(9);
    expect(byId["mt-only"]).toEqual(["ff", "kr", "tiv"]);
    for (const g of LANGUAGE_GROUPS) expect(g.options.map((o) => o.code)).not.toContain("en");
    // Group labels are real dictionary keys, translated everywhere.
    for (const g of LANGUAGE_GROUPS) for (const l of TIER1) expect(DICTIONARIES[l][g.labelKey].trim().length).toBeGreaterThan(0);
  });

  it("renders English first, then the three labelled optgroups with own-script names", () => {
    const html = renderToStaticMarkup(createElement(LanguageSwitcher));
    expect(html).toMatch(/<option value="en" lang="en"( selected="")?>English<\/option>/);
    expect(html).toContain('<optgroup label="Nigerian languages">');
    expect(html).toContain('<optgroup label="World languages">');
    expect(html).toContain('<optgroup label="More languages — machine translation">');
    for (const label of ["Yorùbá", "Français", "العربية", "Português", "Español", "中文（简体）", "Deutsch", "हिन्दी", "Italiano", "日本語", "Fulfulde", "Kanuri", "Tiv"]) {
      expect(html, label).toContain(label);
    }
    expect(html).toContain('lang="zh-Hans"');
    expect(html).toContain('lang="ff"');
  });
});

describe("MT-only languages (Fulfulde, Kanuri, Tiv)", () => {
  it("have NO dictionary — they are never presented as checked interface translations", () => {
    for (const l of MT_ONLY_LANGUAGES) {
      expect(isMtOnlyCode(l.code)).toBe(true);
      expect(LOCALES.map((x) => x.code)).not.toContain(l.code);
      expect(Object.keys(DICTIONARIES)).not.toContain(l.code);
    }
    expect(isMtOnlyCode("yo")).toBe(false);
    expect(isMtOnlyCode("efi")).toBe(false);
  });

  it("choosing one stores an MT preference and keeps the interface English", () => {
    const lang = read("src/components/language.tsx");
    expect(lang).toContain("MT_PREF_STORAGE_KEY");
    expect(read("src/lib/i18n.ts")).toContain('MT_PREF_STORAGE_KEY = "howdoi-mt-lang"');
    expect(lang).toContain('setLocale("en"); setMtPref(v)');
  });
});

describe("Unavailable languages (Efik, Edo) — honestly not shippable", () => {
  it("are recorded with reasons, and offered NOWHERE (no broken MT links)", () => {
    expect(UNAVAILABLE_LANGUAGES.map((l) => l.label)).toEqual(["Efik", "Edo"]);
    for (const l of UNAVAILABLE_LANGUAGES) {
      expect(l.reason).toContain("Not supported by Google Translate");
      expect(LOCALES.map((x) => x.code)).not.toContain(l.iso);
      expect(MT_ONLY_LANGUAGES.map((x) => x.code)).not.toContain(l.iso);
    }
    const html = renderToStaticMarkup(createElement(TranslateLinks, { path: "/guides/failed-bank-transfer" }));
    expect(html).not.toContain("tl=efi");
    expect(html).not.toContain("tl=bin");
    expect(html).not.toContain("Efik");
    expect(html).not.toContain(">Edo<");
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
  it("builds a plain Google Translate page URL per target language, with Google's own codes", () => {
    const u = machineTranslateUrl("https://howdoi-b97.pages.dev/guides/failed-bank-transfer", "yo");
    expect(u).toContain("https://translate.google.com/translate?");
    expect(u).toContain("tl=yo");
    expect(u).toContain(encodeURIComponent("https://howdoi-b97.pages.dev/guides/failed-bank-transfer"));
    // Chinese: Google Translate's code is zh-CN, not our locale code zh.
    expect(mtCodeFor("zh")).toBe("zh-CN");
    expect(machineTranslateUrl("https://example.com/x", "zh")).toContain("tl=zh-CN");
    // MT-only languages use the codes Google itself lists.
    expect(machineTranslateUrl("https://example.com/x", "ff")).toContain("tl=ff");
    expect(machineTranslateUrl("https://example.com/x", "kr")).toContain("tl=kr");
    expect(machineTranslateUrl("https://example.com/x", "tiv")).toContain("tl=tiv");
  });

  it("renders links for every offered language in a new tab, WITH the disclaimer, and never calls the result verified", () => {
    const html = renderToStaticMarkup(createElement(TranslateLinks, { path: "/guides/failed-bank-transfer" }));
    for (const tl of ["tl=yo", "tl=ha", "tl=ig", "tl=fr", "tl=ar", "tl=pt", "tl=es", "tl=zh-CN", "tl=de", "tl=hi", "tl=it", "tl=ja", "tl=ff", "tl=kr", "tl=tiv"]) {
      expect(html, tl).toContain(tl);
    }
    expect(html).toContain('target="_blank"');
    expect(html).toContain("Machine translation — it can make mistakes.");
    expect(html).toContain("The English version is the checked one; confirm important steps in English.");
    expect(html.toLowerCase()).not.toContain("verified genuine");
    // Language names carry their own lang attributes for screen readers,
    // and languages are named in their own scripts.
    for (const attr of ['lang="yo"', 'lang="ha"', 'lang="ig"', 'lang="fr"', 'lang="ar"', 'lang="pt"', 'lang="es"', 'lang="zh-Hans"', 'lang="de"', 'lang="hi"', 'lang="it"', 'lang="ja"', 'lang="ff"', 'lang="kr"', 'lang="tiv"']) {
      expect(html, attr).toContain(attr);
    }
    for (const label of ["Français", "العربية", "Português", "Español", "中文（简体）", "日本語", "Fulfulde"]) {
      expect(html, label).toContain(label);
    }
  });

  it("is placed on every guide and every tool-content page", () => {
    expect(read("src/app/guides/[slug]/page.tsx")).toContain("<TranslateLinks");
    expect(read("src/app/tools/[slug]/page.tsx")).toContain("<TranslateLinks");
    for (const slug of ["check-a-link", "check-a-message", "find-your-registrar", "loan-cost-calculator", "savings-goal-calculator"]) {
      expect(read(`src/app/tools/${slug}/page.tsx`), slug).toContain("<TranslateLinks");
    }
  });
});
