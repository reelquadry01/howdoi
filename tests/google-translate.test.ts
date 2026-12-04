import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GOOGLE_TRANSLATE_SCRIPT_SRC, googleTranslateIncludedLanguages } from "@/lib/google-translate";
import { LOCALES, MT_ONLY_LANGUAGES } from "@/lib/i18n";
import { GoogleTranslateSlot } from "@/components/google-translate";

const read = (p: string) => readFileSync(p, "utf8");
const srcFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? srcFiles(p) : [p];
  });

describe("Google Translate element (owner decision 2026-12-04, ADR-014)", () => {
  it("pins the ONE approved third-party script by exact URL", () => {
    expect(GOOGLE_TRANSLATE_SCRIPT_SRC).toBe(
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit",
    );
  });

  it("the element.js URL literal appears in exactly one file in src/", () => {
    const hits = srcFiles("src").filter((f) => read(f).includes("translate_a/element.js"));
    expect(hits).toEqual(["src/lib/google-translate.ts"]);
  });

  it("the loader is mounted once from the root layout and uses the pinned constant, never a second literal", () => {
    const layout = read("src/app/layout.tsx");
    expect(layout).toContain("GoogleTranslateLoader");
    const loader = read("src/components/google-translate-loader.tsx");
    expect(loader).toContain("GOOGLE_TRANSLATE_SCRIPT_SRC");
    expect(loader).toContain("__howdoiRequestTranslate");
    expect(loader).toContain("script.src=GOOGLE_TRANSLATE_SCRIPT_SRC");
    expect(loader).toContain('document.head.appendChild(script)');
    expect(loader).not.toContain("translate_a/element.js");
  });

  it("offers exactly the site's own language tables (derived, never hand-listed twice)", () => {
    const included = googleTranslateIncludedLanguages().split(",");
    // Tier-1 locales (zh under Google's zh-CN code), then the
    // MT-only languages under their recorded Google codes.
    const tier1 = LOCALES.map((l) => l.code).filter((c) => c !== "en").map((c) => (c === "zh" ? "zh-CN" : c));
    expect(included).toEqual([...tier1, ...MT_ONLY_LANGUAGES.map((l) => l.mtCode)]);
    expect(included).toEqual(["yo", "ha", "ig", "fr", "ar", "pt", "es", "zh-CN", "de", "hi", "it", "ja", "ff", "kr", "tiv"]);
    expect(included).not.toContain("en");
    // Efik/Edo are NOT offered — Google Translate does not support them.
    expect(included).not.toContain("efi");
    expect(included).not.toContain("bin");
  });

  it("CSP allows only Google's Translate hosts beyond 'self' — identical in next.config.ts and public/_headers", () => {
    const fromConfig = read("next.config.ts").match(/Content-Security-Policy", value: "([^"]+)"/)?.[1];
    const fromHeaders = read("public/_headers").match(/Content-Security-Policy: (.+)/)?.[1]?.trim();
    expect(fromConfig).toBeTruthy();
    expect(fromHeaders).toBe(fromConfig);
    const scriptSrc = fromConfig!.match(/script-src ([^;]+)/)?.[1] ?? "";
    const externalScriptHosts = scriptSrc.split(/\s+/).filter((t) => t.startsWith("https://"));
    expect(externalScriptHosts).toEqual([
      "https://translate.google.com",
      "https://translate.googleapis.com",
      "https://www.gstatic.com",
    ]);
    expect(fromConfig).toContain("frame-src https://translate.google.com");
    expect(fromConfig).toContain("frame-ancestors 'none'");
  });

  it("dictionary chrome is notranslate — the two systems never double-translate", () => {
    const chrome = read("src/components/chrome.tsx");
    // header, mobile bottom nav, footer roots + both widget controls
    expect(chrome.match(/notranslate/g)?.length).toBeGreaterThanOrEqual(4);
    expect(read("src/components/facts-strip.tsx")).toContain("notranslate");
    expect(read("src/components/language.tsx")).toContain("notranslate");
    expect(read("src/components/guide-experience.tsx")).toContain("notranslate");
    expect(read("src/components/search-box.tsx")).toContain("notranslate");
  });

  it("visitor-typed content is notranslate: the privacy notice and the generated letter", () => {
    const letter = read("src/components/letter-engine.tsx");
    expect(letter).toContain('className="notranslate rounded-md border border-pine/40 bg-mint-soft');
    expect(letter).toContain('className="notranslate result-in mt-6"');
  });

  it("the gadget slot degrades gracefully: empty, silent, no error UI when Google never loads", () => {
    const html = renderToStaticMarkup(createElement(GoogleTranslateSlot, { id: "google-translate-test" }));
    expect(html).toContain('id="google-translate-test"');
    expect(html).toContain("howdoi-gt-slot");
    expect(html.replace(/<[^>]+>/g, "").trim()).toBe("");
  });

  it("the privacy page discloses the widget plainly, with Google's policy linked", () => {
    const privacy = read("src/app/privacy/page.tsx");
    expect(privacy).toContain("Google Translate");
    expect(privacy).toContain("https://policies.google.com/privacy");
    expect(privacy).toContain("The English version of every page is the checked one");
    expect(privacy).toContain("never receives anything you type into our tools");
  });

  it("the footer control keeps the machine-translation disclaimer beside the widget", () => {
    const control = read("src/components/google-translate.tsx");
    expect(control).toContain("machine translation can make mistakes");
    expect(control).toContain("the English version is the checked one");
    expect(control).toContain('href="/privacy"');
  });
});
