"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { canonicalUrl } from "@/lib/site";
import { LANGUAGE_GROUPS, LOCALES, LOCALE_STORAGE_KEY, MT_ONLY_LANGUAGES, MT_PREF_STORAGE_KEY, isLocale, isMtOnlyCode, isRtlLocale, machineTranslateUrl, translate, type DictKey, type Locale } from "@/lib/i18n";

/**
 * Tier-1 language system (2026-12-04). The chosen locale lives ONLY
 * on the device (localStorage "howdoi-lang") — no network, no account.
 * Prerendered HTML is English (the authoritative version); on load the
 * provider reads the saved choice and re-renders the chrome, also
 * setting <html lang> so screen readers use the right voice.
 * Without JS the site stays English — stated in the translation doc.
 *
 * Round 2: the switcher also offers MACHINE-TRANSLATION-ONLY
 * languages (Fulfulde, Kanuri, Tiv). Choosing one does NOT pretend
 * to translate the interface — the chrome stays English — it stores
 * an MT preference (localStorage "howdoi-mt-lang") so the Tier-2
 * links section puts that language first. The two choices are kept
 * separate so the tier difference stays honest.
 */
interface LangCtx { locale: Locale; setLocale: (l: Locale) => void; mtPref: string | null; setMtPref: (c: string | null) => void; t: (k: DictKey) => string }
const Ctx = createContext<LangCtx>({ locale: "en", setLocale: () => {}, mtPref: null, setMtPref: () => {}, t: (k) => translate("en", k) });
export const useLanguage = () => useContext(Ctx);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Lazy init (the guide-progress pattern): prerendered HTML is English;
  // the client reads the saved choice on first render — no effect
  // setState, no flash of wrong chrome beyond hydration.
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return "en";
    try { const saved = localStorage.getItem(LOCALE_STORAGE_KEY); return isLocale(saved) ? saved : "en"; } catch { return "en"; }
  });
  const [mtPref, setMtPrefState] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    try { const saved = localStorage.getItem(MT_PREF_STORAGE_KEY); return isMtOnlyCode(saved) ? saved : null; } catch { return null; }
  });
  useEffect(() => {
    document.documentElement.lang = LOCALES.find((l) => l.code === locale)?.htmlLang ?? "en";
    // RTL (round 1b): Arabic flips the INTERFACE chrome only —
    // dir="rtl" makes the header, nav, footer and switcher lay out
    // right-to-left. Guide CONTENT stays LTR English (Tier 2 opens
    // externally), which is stated plainly in the translation doc.
    document.documentElement.dir = isRtlLocale(locale) ? "rtl" : "ltr";
  }, [locale]);
  const setMtPref = (c: string | null) => {
    setMtPrefState(c);
    try { if (c) localStorage.setItem(MT_PREF_STORAGE_KEY, c); else localStorage.removeItem(MT_PREF_STORAGE_KEY); } catch { /* ignore */ }
  };
  const setLocale = (l: Locale) => {
    setLocaleState(l);
    setMtPref(null);
    try { localStorage.setItem(LOCALE_STORAGE_KEY, l); } catch { /* ignore */ }
  };
  return <Ctx.Provider value={{ locale, setLocale, mtPref, setMtPref, t: (k) => translate(locale, k) }}>{children}</Ctx.Provider>;
}

/** Skip link (client so its label follows the Tier-1 choice). */
export function SkipLink() {
  const { t } = useLanguage();
  return <a href="#main" translate="no" className="skip-link notranslate">{t("skip")}</a>;
}

/**
 * The switcher: a native <select> — keyboard- and screen-reader-
 * accessible by default, 44px+ target via the .touch class, works
 * in the dark header and the light footer (variant prop).
 * Round 2 grouping: English stands alone as the default, then
 * <optgroup>s — Nigerian languages and World languages (checked
 * Tier-1 interface), then "More languages — machine translation"
 * for the MT-only languages, so a visitor can see BEFORE choosing
 * that those translate page content only, not the interface.
 */
export function LanguageSwitcher({ variant = "header" }: { variant?: "header" | "footer" }) {
  const { locale, setLocale, mtPref, setMtPref, t } = useLanguage();
  const english = LOCALES.find((l) => l.code === "en")!;
  return (
    <span className="inline-flex items-center gap-2">
      <label htmlFor={variant === "header" ? "lang-switch-header" : "lang-switch-footer"} className={variant === "header" ? "sr-only" : "font-medium"}>{t("language")}</label>
      <select id={variant === "header" ? "lang-switch-header" : "lang-switch-footer"} value={mtPref ?? locale}
        onChange={(e) => {
          const v = e.target.value;
          if (isLocale(v)) setLocale(v);
          else if (isMtOnlyCode(v)) { setLocale("en"); setMtPref(v); }
        }}
        aria-label={t("language")}
        className={`touch rounded px-2 font-medium ${variant === "header" ? "border border-white/30 bg-pine-dark text-white" : "border border-line bg-white text-ink"}`}>
        <option value={english.code} lang={english.htmlLang}>{english.label}</option>
        {LANGUAGE_GROUPS.map((g) => (
          <optgroup key={g.id} label={t(g.labelKey)}>
            {g.options.map((o) => <option key={o.code} value={o.code} lang={o.htmlLang}>{o.label}</option>)}
          </optgroup>
        ))}
      </select>
    </span>
  );
}

/**
 * TIER 2 — machine translation of page CONTENT: the FALLBACK route.
 * Plain links (rendered server-side, so they work without JS) that
 * open Google Translate's view of this page in a NEW TAB. Owner
 * update 2026-12-04 ("Enable google translate"): the Google
 * Translate ELEMENT, integrated site-wide by a separate crew, is now
 * the PRIMARY in-place content-translation route; these links remain
 * as the no-JS / external fallback and carry the disclaimer. The
 * disclaimer beside the links is part of the component and
 * test-locked: the English version is the checked one, and no
 * verified stamp or wording carries over to any translated view.
 */
export function TranslateLinks({ path }: { path: string }) {
  const { t, mtPref } = useLanguage();
  const url = canonicalUrl(path);
  // Every offered language: Tier-1 locales (minus English) plus the
  // MT-only languages. If the visitor picked an MT-only language in
  // the switcher, its link comes first. Efik and Edo are absent on
  // purpose — Google Translate does not support them (see
  // UNAVAILABLE_LANGUAGES in lib/i18n.ts); no broken links.
  const targets: { code: string; label: string; htmlLang: string }[] = [
    ...LOCALES.filter((l) => l.code !== "en").map((l) => ({ code: l.code as string, label: l.label, htmlLang: l.htmlLang })),
    ...MT_ONLY_LANGUAGES.map((l) => ({ code: l.code, label: l.label, htmlLang: l.htmlLang })),
  ];
  if (mtPref) targets.sort((a, b) => (a.code === mtPref ? -1 : b.code === mtPref ? 1 : 0));
  return (
    /* notranslate: this section is dictionary chrome ABOUT translation;
       its language names must stay in their own scripts, never be
       machine-translated themselves. */
    <section aria-label={t("mtHeading")} translate="no" className="notranslate mt-10 rounded-md border border-line bg-white p-5">
      <h2 className="font-serif text-xl font-bold">{t("mtHeading")}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {targets.map((l) => (
          <li key={l.code}>
            <a className="touch inline-flex items-center rounded-md border border-pine px-4 font-semibold text-pine hover:bg-mint-soft"
              href={machineTranslateUrl(url, l.code)} target="_blank" rel="noopener noreferrer" lang={l.htmlLang}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.95rem] text-ink-soft">{t("mtNote")}</p>
    </section>
  );
}

/** Client-path variant for the standalone tool pages. */
export function TranslateLinksHere() {
  const pathname = usePathname() ?? "/";
  return <TranslateLinks path={pathname} />;
}
