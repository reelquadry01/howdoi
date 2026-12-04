"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BOTTOM_NAV, PRIMARY_NAV, SECONDARY_NAV, isNavActive } from "@/lib/site";
import { IconBook, IconCard, IconClose, IconHome, IconLetter, IconMapPin, IconMenu, IconPhone, IconSearch } from "@/components/icons";
import { SearchBox } from "@/components/search-box";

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
export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const linkCls = (active: boolean) =>
    `touch relative inline-flex items-center rounded px-3 text-[0.95rem] font-medium hover:bg-pine-dark ${active ? "text-white after:absolute after:inset-x-3 after:bottom-1 after:h-[3px] after:bg-danfo" : "text-mint-soft"}`;
  return (
    <header className="sticky top-0 z-50 border-b border-pine-dark bg-pine text-white shadow-sm">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-2 min-[260px]:px-4">
        <Link href="/" className="touch inline-flex items-center gap-2 font-serif text-[1.35rem] font-bold leading-none" aria-label="HowDoI home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/question-path/mark-reversed.svg" alt="" width="26" height="26" className="shrink-0" />
          HowDoI
        </Link>
        <nav aria-label="Main" className="ml-2 hidden items-center gap-0.5 lg:flex">
          {PRIMARY_NAV.map((item) => { const active = isNavActive(item, pathname); return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={linkCls(active)}>{item.label}</Link>); })}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button type="button" aria-label="Search" className="touch inline-flex items-center gap-2 rounded px-2 font-medium hover:bg-pine-dark min-[260px]:px-3" aria-expanded={searchOpen} aria-controls="header-search-panel" onClick={() => { setSearchOpen((v) => !v); setMenuOpen(false); }}>
            <IconSearch className="h-5 w-5" /><span className="hidden sm:inline">Search</span>
          </button>
          <button type="button" aria-label="Menu" className="touch inline-flex items-center gap-2 rounded px-2 font-medium hover:bg-pine-dark min-[260px]:px-3 lg:hidden" aria-expanded={menuOpen} aria-controls="header-menu-panel" onClick={() => { setMenuOpen((v) => !v); setSearchOpen(false); }}>
            {menuOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}<span className="hidden min-[260px]:inline">Menu</span>
          </button>
        </div>
      </div>
      {searchOpen ? (
        <div id="header-search-panel" className="border-t border-white/15 bg-pine px-4 pb-4 pt-3">
          <div className="mx-auto w-full max-w-3xl"><SearchBox id="hdr-q" variant="header" shortcut autoFocus dark /></div>
        </div>
      ) : null}
      {menuOpen ? (
        <nav id="header-menu-panel" aria-label="Menu" className="border-t border-white/15 bg-pine px-4 py-2 lg:hidden">
          <ul className="mx-auto grid w-full max-w-6xl gap-0.5 sm:grid-cols-2">
            {[...PRIMARY_NAV, ...SECONDARY_NAV].map((item) => { const active = isNavActive(item, pathname); return (
              <li key={item.href}><Link href={item.href} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}
                className={`touch flex items-center rounded px-3 font-medium hover:bg-pine-dark ${active ? "bg-pine-dark text-white" : "text-mint-soft"}`}>{item.label}{active ? <span className="ml-2 h-2 w-2 rounded-full bg-danfo" aria-hidden="true" /> : null}</Link></li>); })}
          </ul>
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
  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {BOTTOM_NAV.map((item) => { const active = isNavActive(item, pathname); const Icon = BOTTOM_ICONS[item.href] ?? IconMapPin; return (
          <li key={item.href} className="min-w-0">
            <Link href={item.href} aria-current={active ? "page" : undefined}
              className={`flex min-h-14 w-full flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 text-[0.78rem] font-semibold ${active ? "text-pine" : "text-ink-soft"}`}>
              <span className={`flex h-7 w-8 items-center justify-center rounded-full min-[360px]:w-10 ${active ? "bg-pine text-white" : ""}`}><Icon className="h-5 w-5" /></span>
              <span className="max-w-full truncate">{item.label}</span>
            </Link>
          </li>); })}
      </ul>
    </nav>
  );
}
