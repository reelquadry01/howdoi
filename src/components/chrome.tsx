"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BOTTOM_NAV, PRIMARY_NAV, SECONDARY_NAV, isNavActive } from "@/lib/site";
import { IconBook, IconCard, IconClose, IconHome, IconLetter, IconMapPin, IconMenu, IconPhone, IconSearch } from "@/components/icons";
import { SearchBox } from "@/components/search-box";
import { ContactsMenu, MobileNavExtras, ToolsMenu, TopicsMenu, type HeaderMenus } from "@/components/header-menus";
import { LanguageSwitcher, useLanguage } from "@/components/language";
import { GoogleTranslateControl } from "@/components/google-translate";
import type { DictKey } from "@/lib/i18n";

/** Tier-1 chrome labels by href (2026-12-04): nav keeps short labels;
 * the footer uses its fuller labels for the same destinations. */
const NAV_KEYS: Record<string, DictKey> = {
  "/": "home", "/topics": "navTopics", "/tools": "navTools", "/codes": "navCodes",
  "/complaint-contacts": "navContacts", "/new-to-nigeria": "navNewToNigeria",
  "/states": "navStates", "/life-events": "navLifeEvents", "/official-links": "navOfficialLinks",
  "/saved": "navSaved", "/search": "search",
};
const FOOTER_LINK_KEYS: Record<string, DictKey> = {
  "/topics": "navTopics", "/tools": "linkFreeTools", "/codes": "linkCodesDirectory",
  "/complaint-contacts": "linkComplaintContacts", "/states": "navStates", "/new-to-nigeria": "navNewToNigeria",
  "/search": "search", "/life-events": "navLifeEvents", "/official-links": "navOfficialLinks",
  "/institutions": "linkInstitutions", "/saved": "linkSavedOnDevice", "/request-guide": "linkRequestGuide",
  "/methodology": "linkMethodology", "/corrections": "linkCorrections", "/about": "linkAbout",
  "/support": "linkSupport", "/privacy": "linkPrivacy", "/terms": "linkTerms", "/accessibility": "linkAccessibility",
};

const BOTTOM_ICONS: Record<string, (p: { className?: string }) => React.ReactNode> = {
  "/": IconHome, "/topics": IconBook, "/tools": IconLetter, "/codes": IconCard, "/complaint-contacts": IconPhone,
};

/**
 * SiteHeader (polish round, 2026-12-04): ONE compact sticky row —
 * logo · primary nav (desktop) · search toggle · menu (mobile).
 * The old header wrapped nav + a full search form into ~⅓ of a 360px
 * first fold; now the bar is 56px, search opens as a panel below it,
 * and the current section is marked with a danfo underline + aria-current.
 */
export function SiteHeader({menus}:{menus:HeaderMenus}) {
  const pathname = usePathname() ?? "/";
  const { t } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const linkCls = (active: boolean) =>
    `touch relative inline-flex items-center rounded px-3 text-[0.95rem] font-medium hover:bg-pine-dark ${active ? "text-white after:absolute after:inset-x-3 after:bottom-1 after:h-[3px] after:bg-mint" : "text-mint-soft"}`;
  return (
    /* notranslate: header chrome is owned by the Tier-1 dictionary
       switcher — Google Translate skips it and translates content
       only (division of labour, src/lib/google-translate.ts). */
    <header translate="no" className="site-chrome notranslate sticky top-0 z-50 border-b border-line bg-white text-ink">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-2 min-[260px]:px-4">
        <Link prefetch={false} href="/" className="touch inline-flex items-center gap-2 font-sans text-xl font-bold leading-none tracking-tight text-pine" aria-label="HowDoI home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/question-path/mark.svg" alt="" width="26" height="26" className="shrink-0" />
          HowDoI
        </Link>
        <nav aria-label="Main" className="ml-2 hidden items-center gap-0.5 xl:flex">
          {PRIMARY_NAV.map((item) => { const active = isNavActive(item, pathname); return (
            <span key={item.href} className="inline-flex items-center">
              <Link prefetch={false} href={item.href} aria-current={active ? "page" : undefined} className={linkCls(active)}>{t(NAV_KEYS[item.href] ?? "home")}</Link>
              {item.href === "/topics" ? <TopicsMenu sections={menus.topics} /> : item.href === "/tools" ? <ToolsMenu groups={menus.tools} /> : item.href === "/complaint-contacts" ? <ContactsMenu sectors={menus.contacts} /> : null}
            </span>); })}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <span className="hidden md:inline-flex"><LanguageSwitcher /></span>
          
          <button type="button" aria-label={t("search")} className="touch inline-flex items-center gap-2 rounded px-2 font-medium hover:bg-pine-dark min-[260px]:px-3" aria-expanded={searchOpen} aria-controls="header-search-panel" onClick={() => { setSearchOpen((v) => !v); setMenuOpen(false); }}>
            <IconSearch className="h-5 w-5" /><span className="hidden sm:inline">{t("search")}</span>
          </button>
          <button type="button" aria-label={t("menu")} className="touch inline-flex items-center gap-2 rounded px-2 font-medium hover:bg-pine-dark min-[260px]:px-3 xl:hidden" aria-expanded={menuOpen} aria-controls="header-menu-panel" onClick={() => { setMenuOpen((v) => !v); setSearchOpen(false); }}>
            {menuOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}<span className="hidden min-[260px]:inline">{t("menu")}</span>
          </button>
        </div>
      </div>
      {searchOpen ? (
        <div id="header-search-panel" className="border-t border-line bg-white px-4 pb-4 pt-3">
          <div className="mx-auto w-full max-w-3xl"><SearchBox id="hdr-q" variant="header" shortcut autoFocus /></div>
        </div>
      ) : null}
      {menuOpen ? (
        <nav id="header-menu-panel" aria-label="Menu" className="border-t border-white/15 bg-pine px-4 py-2 text-white xl:hidden">
          <ul className="mx-auto grid w-full max-w-6xl gap-0.5 sm:grid-cols-2">
            {[...PRIMARY_NAV, ...SECONDARY_NAV].map((item) => { const active = isNavActive(item, pathname); return (
              <li key={item.href}><Link prefetch={false} href={item.href} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}
                className={`touch flex items-center rounded px-3 font-medium hover:bg-pine-dark ${active ? "bg-pine-dark text-white" : "text-mint-soft"}`}>{t(NAV_KEYS[item.href] ?? "home")}{active ? <span className="ml-2 h-2 w-2 rounded-full bg-danfo" aria-hidden="true" /> : null}</Link></li>); })}
          </ul>
          <p className="mx-auto mt-2 w-full max-w-6xl px-3 pb-1 md:hidden"><LanguageSwitcher /></p>
          <div className="mx-auto w-full max-w-6xl px-3 pb-2 2xl:hidden"><GoogleTranslateControl id="google-translate-menu" /></div>
          <MobileNavExtras sections={menus.topics} groups={menus.states} />
        </nav>
      ) : null}
    </header>
  );
}

/**
 * MobileBottomNav: thumb-reach bar for the 5 primary destinations.
 * Mobile only (md:hidden), safe-area padded, 56px+ targets, current
 * destination marked with a pine pill (colour tuning 2026-12-04: the
 * danfo pill was the largest block of saturated yellow on every mobile
 * page; pine marks the active stop more quietly, danfo keeps the hero
 * and step signposts). Decision (Bayo/Kamsi): YES — most
 * visitors are one-handed on phones and the primary sections were
 * 2+ taps away through the header menu; the bar makes them 1 tap
 * from anywhere. Desktop keeps the header nav only.
 */
export function MobileBottomNav() {
  const pathname = usePathname() ?? "/";
  const { t } = useLanguage();
  return (
    <nav aria-label="Primary" translate="no" className="notranslate fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {BOTTOM_NAV.map((item) => { const active = isNavActive(item, pathname); const Icon = BOTTOM_ICONS[item.href] ?? IconMapPin; return (
          <li key={item.href} className="min-w-0">
            <Link prefetch={false} href={item.href} aria-current={active ? "page" : undefined}
              className={`flex min-h-14 w-full flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 text-[0.78rem] font-semibold ${active ? "text-pine" : "text-ink-soft"}`}>
              <span className={`flex h-7 w-8 items-center justify-center rounded-full min-[360px]:w-10 ${active ? "bg-pine text-white" : ""}`}><Icon className="h-5 w-5" /></span>
              <span className="max-w-full truncate">{t(NAV_KEYS[item.href] ?? "home")}</span>
            </Link>
          </li>); })}
      </ul>
    </nav>
  );
}

const FOOTER_GROUPS: { headingKey: DictKey; links: string[] }[] = [
  { headingKey: "footerExplore", links: ["/topics", "/tools", "/codes", "/complaint-contacts", "/states", "/new-to-nigeria"] },
  { headingKey: "footerHelp", links: ["/search", "/life-events", "/official-links", "/institutions", "/saved", "/request-guide"] },
  { headingKey: "footerHowWeWork", links: ["/methodology", "/corrections", "/about", "/support"] },
  { headingKey: "footerYourRights", links: ["/privacy", "/terms", "/accessibility"] },
];

/**
 * SiteFooter (moved from layout.tsx, 2026-12-04) so headings, link
 * labels and the blurb follow the Tier-1 language choice. The
 * language switcher also lives here — reachable on every page,
 * including mobile (the header switcher is desktop-width only, with
 * a second copy in the mobile menu).
 */
export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer translate="no" className="notranslate bg-white pb-20 md:pb-0">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1"><p className="flex items-center gap-2 font-serif text-lg font-bold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/question-path/mark.svg" alt="" width="22" height="22" />HowDoI</p>
          <p className="mt-2 text-ink-soft">{t("footerBlurb")}</p>
          <p className="mt-4"><LanguageSwitcher variant="footer" /></p>
          <div className="mt-4"><GoogleTranslateControl id="google-translate-footer" variant="footer" /></div></div>
        {FOOTER_GROUPS.map((g) => (
          <nav key={g.headingKey} aria-label={t(g.headingKey)}><p className="font-semibold">{t(g.headingKey)}</p>
            <ul className="mt-2 space-y-0.5">{g.links.map((href) => (
              <li key={href}><Link prefetch={false} className="touch inline-flex items-center text-pine underline-offset-4 hover:underline" href={href}>{t(FOOTER_LINK_KEYS[href] ?? "home")}</Link></li>))}</ul></nav>
        ))}
      </div></footer>
  );
}
