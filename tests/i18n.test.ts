import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DICTIONARIES, FALLBACK_ALLOWLIST, LOCALES, machineTranslateUrl, translate, type DictKey } from "@/lib/i18n";
import { TranslateLinks } from "@/components/language";

const read = (p: string) => readFileSync(p, "utf8");
const KEYS = Object.keys(DICTIONARIES.en) as DictKey[];

describe("Tier-1 dictionary completeness", () => {
  it("has exactly the four locales: en (authoritative), yo, ha, ig — no Pidgin", () => {
    expect(LOCALES.map((l) => l.code)).toEqual(["en", "yo", "ha", "ig"]);
  });

  it("every chrome key is translated in yo/ha/ig, or explicitly allowlisted for English fallback", () => {
    for (const locale of ["yo", "ha", "ig"] as const) {
      for (const key of KEYS) {
        const v = DICTIONARIES[locale][key];
        const translated = typeof v === "string" && v.trim().length > 0 && v !== DICTIONARIES.en[key];
        expect(translated || FALLBACK_ALLOWLIST.includes(key), `${locale}.${key}`).toBe(true);
      }
    }
    // The allowlist itself must stay honest: nothing on it that IS translated.
    for (const key of FALLBACK_ALLOWLIST) {
      expect(DICTIONARIES.yo[key]).toBe(DICTIONARIES.en[key]);
    }
  });

  it("translate() falls back to English for a missing key, never blank", () => {
    for (const key of KEYS) expect(translate("yo", key).trim().length).toBeGreaterThan(0);
  });

  it("the machine-translation disclaimer exists in all four languages", () => {
    for (const l of LOCALES) expect(DICTIONARIES[l.code].mtNote).toMatch(/English|Gẹ̀ẹ́sì|Turanci|Bekee/);
    expect(DICTIONARIES.en.mtNote).toContain("Machine translation — it can make mistakes.");
    expect(DICTIONARIES.en.mtNote).toContain("The English version is the checked one");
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
  it("no page or component loads a translation-service script or iframe", () => {
    const surfaces = ["src/app/layout.tsx", "src/components/chrome.tsx", "src/components/language.tsx", "src/app/guides/[slug]/page.tsx"];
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

  it("renders links for yo/ha/ig in a new tab, WITH the disclaimer beside them, and never calls the result verified", () => {
    const html = renderToStaticMarkup(createElement(TranslateLinks, { path: "/guides/failed-bank-transfer" }));
    for (const tl of ["tl=yo", "tl=ha", "tl=ig"]) expect(html).toContain(tl);
    expect(html).toContain('target="_blank"');
    expect(html).toContain("Machine translation — it can make mistakes.");
    expect(html).toContain("The English version is the checked one; confirm important steps in English.");
    expect(html.toLowerCase()).not.toContain("verified genuine");
    // Language names carry their own lang attributes for screen readers.
    expect(html).toContain('lang="yo"');
    expect(html).toContain('lang="ha"');
    expect(html).toContain('lang="ig"');
  });

  it("is placed on every guide and every tool-content page", () => {
    expect(read("src/app/guides/[slug]/page.tsx")).toContain("<TranslateLinks");
    expect(read("src/app/tools/[slug]/page.tsx")).toContain("<TranslateLinks");
    for (const slug of ["check-a-link", "check-a-message", "find-your-registrar", "loan-cost-calculator", "savings-goal-calculator"]) {
      expect(read(`src/app/tools/${slug}/page.tsx`), slug).toContain("<TranslateLinks");
    }
  });
});
