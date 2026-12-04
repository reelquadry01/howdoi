"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { SiteSearchResults } from "@/lib/search";

import { POPULAR_SEARCHES } from "@/lib/site";
import { IconSearch } from "@/components/icons";
import { useLanguage } from "@/components/language";
import type { DictKey } from "@/lib/i18n";

/** Tier-1: suggestion group names follow the language choice. The
 * group KEYS stay English internally; only the display maps. */
const GROUP_KEYS: Record<string, DictKey> = {
  "Guides": "groupGuides", "Guides in preparation": "groupGuidesPrep", "Tools": "groupTools",
  "Contacts": "groupContacts", "Official links": "groupOfficialLinks",
};

/**
 * SearchBox (polish round, 2026-12-04): the one search control used in
 * the header, the homepage hero and the /search page.
 * - Progressive enhancement: it is a plain GET form to /search; with JS
 *   it gains an aria-combobox suggestion list (grouped: Guides / Tools /
 *   Contacts / Official links), recent searches (on-device, clearable)
 *   and popular-search chips. No network calls — the index is local.
 * - Keyboard: "/" focuses (opt-in via `shortcut`), ArrowUp/Down move,
 *   Enter opens the active suggestion (or submits), Esc clears/closes.
 */
const RECENT_KEY = "howdoi-recent-searches";
export function loadRecent(): string[] {
  try { const v = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]"); return Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, 5) : []; } catch { return []; }
}
export function saveRecent(q: string) {
  const clean = q.trim(); if (!clean) return;
  try { const next = [clean, ...loadRecent().filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 5); localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* private mode: no persistence, no error */ }
}
export function clearRecent() { try { localStorage.removeItem(RECENT_KEY); } catch { /* ignore */ } }

interface Suggestion { key: string; group: string; label: string; sub: string; href: string }
function suggestionsFor(q: string, r: SiteSearchResults): Suggestion[] {
  if (q.trim().length < 2) return [];
  const out: Suggestion[] = [];
  r.guides.slice(0, 4).forEach((x) => out.push({ key: `g-${x.guide.slug}`, group: "Guides", label: x.guide.title, sub: x.reason, href: `/guides/${x.guide.slug}` }));
  r.draftGuides.slice(0, 2).forEach((x) => out.push({ key: `d-${x.guide.slug}`, group: "Guides in preparation", label: x.guide.title, sub: "Short answer only — full guide still being checked", href: `/guides/${x.guide.slug}` }));
  r.tools.slice(0, 3).forEach((x) => out.push({ key: `t-${x.tool.href}`, group: "Tools", label: x.tool.title, sub: "Free tool", href: x.tool.href }));
  r.contacts.slice(0, 3).forEach((x) => out.push({ key: `c-${x.contact.id}`, group: "Contacts", label: `${x.contact.name} — complaint contact`, sub: x.sectorLabel, href: `/complaint-contacts#contact-${x.contact.id}` }));
  r.sources.slice(0, 3).forEach((x) => out.push({ key: `s-${x.source.registryCode}`, group: "Official links", label: `${x.source.publisher} — ${x.source.title}`, sub: x.source.domain, href: "/official-links" }));
  out.push({ key: "all", group: "Guides", label: `See all results for “${q.trim()}”`, sub: "Full search page", href: `/search?q=${encodeURIComponent(q.trim())}` });
  return out;
}

export function SearchBox({ id, variant = "page", initialValue = "", shortcut = false, autoFocus = false, dark = false }: {
  id: string; variant?: "header" | "hero" | "page"; initialValue?: string; shortcut?: boolean; autoFocus?: boolean; dark?: boolean;
}) {
  const { t } = useLanguage();
  const [value, setValue] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useState<string[]>(() => (typeof window === "undefined" ? [] : loadRecent()));
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [suggested, setSuggested] = useState<{query:string;items:Suggestion[]}>({query:"",items:[]});
  const query = value.trim();
  const items = open && suggested.query === query ? suggested.items : [];
  useEffect(() => {
    if (!open || query.length < 2 || query.length > 500) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const { searchSite } = await import("@/lib/search");
        if (cancelled) return;
        const next = suggestionsFor(query, searchSite(query,{autocomplete:true}));
        if (!cancelled) setSuggested({query,items:next});
      } catch { /* GET search remains usable if the suggestion chunk fails. */ }
    }, 100);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [query, open]);
  const showRecent = open && value.trim().length < 2 && recent.length > 0;

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key === "/" && t && !/INPUT|TEXTAREA|SELECT/.test(t.tagName) && !t.isContentEditable) { e.preventDefault(); inputRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shortcut]);

  const close = () => { setOpen(false); setActive(-1); };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" && items.length) { e.preventDefault(); setOpen(true); setActive((a) => (a + 1) % items.length); }
    else if (e.key === "ArrowUp" && items.length) { e.preventDefault(); setActive((a) => (a <= 0 ? items.length - 1 : a - 1)); }
    else if (e.key === "Enter" && open && active >= 0 && items[active]) { e.preventDefault(); saveRecent(value); window.location.href = items[active].href; }
    else if (e.key === "Enter" && active < 0) {
      // Testing panel 2026-12-04 (finding m1): with the suggestion list
      // open and nothing highlighted, implicit form submission does not
      // fire in the tested browsers — the visitor presses Enter and
      // nothing visibly happens. Submit explicitly instead of relying on
      // implicit submission.
      e.preventDefault(); saveRecent(value); (e.currentTarget as HTMLInputElement).form?.requestSubmit();
    }
    else if (e.key === "Escape") { if (value) { setValue(""); setActive(-1); } else close(); }
  };

  const grouped: { group: string; items: Suggestion[] }[] = [];
  for (const it of items) { const g = grouped.find((x) => x.group === it.group); if (g) g.items.push(it); else grouped.push({ group: it.group, items: [it] }); }
  let flatIdx = -1;

  return (
    <form action="/search" role="search" className="relative" onSubmit={() => saveRecent(value)}>
      <label htmlFor={id} translate="no" className={`notranslate ${variant === "header" || variant === "hero" ? "sr-only" : "font-medium"}`}>
        {variant === "header" ? t("searchLabel") : t("searchDescribe")}
      </label>
      <div className={`mt-0 flex gap-2 ${variant === "hero" ? "hero-search-row" : variant === "page" ? "mt-2 flex-col sm:flex-row" : ""}`}>
        <input ref={inputRef} id={id} name="q" type="search" maxLength={500} value={value} autoFocus={autoFocus}
          onChange={(e) => { setValue(e.target.value); setOpen(true); setActive(-1); }}
          onFocus={() => setOpen(true)} onBlur={() => window.setTimeout(close, 120)} onKeyDown={onKeyDown}
          role="combobox" aria-expanded={open && (items.length > 0 || showRecent)} aria-controls={open && items.length ? listId : undefined} aria-activedescendant={active >= 0 && items[active] ? `${listId}-${active}` : undefined} aria-autocomplete="list"
          placeholder={variant === "hero" ? "Describe your problem…" : t("searchPlaceholder")}
          className={`notranslate touch w-full min-w-0 rounded-md px-4 text-ink ${dark ? "border-0 bg-white" : "border border-line bg-white"} ${variant === "hero" ? "hero-search-input" : ""}`} />
        <button type="submit" translate="no" className={`notranslate touch inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-5 font-semibold ${variant === "hero" && dark ? "bg-danfo font-bold text-ink hover:bg-white" : "bg-pine text-white hover:bg-pine-dark"} ${variant === "hero" ? "hero-search-button" : ""}`}>
          <IconSearch className="h-5 w-5" />{t("search")}
        </button>
      </div>
      {open && showRecent ? (
        <div className="absolute inset-x-0 top-full z-40 mt-2 rounded-md border border-line bg-white p-3 text-left shadow-lg">
          <p translate="no" className="notranslate flex items-center justify-between text-sm font-semibold text-ink">{t("searchRecent")}
            <button type="button" className="touch inline-flex items-center px-2 font-medium text-pine underline" onClick={() => { clearRecent(); setRecent([]); }}>{t("searchClear")}</button></p>
          <ul className="mt-1">{recent.map((r) => (<li key={r}><Link className="touch flex items-center px-2 text-ink hover:bg-mint-soft" href={`/search?q=${encodeURIComponent(r)}`} prefetch={false}>{r}</Link></li>))}</ul>
        </div>
      ) : null}
      {open && items.length > 0 && value.trim().length >= 2 ? (
        <div id={listId} role="listbox" aria-label="Search suggestions" className="absolute inset-x-0 top-full z-40 mt-2 max-h-[70vh] overflow-auto rounded-md border border-line bg-white p-2 text-left shadow-lg">
          {grouped.map((g) => (
            <div key={g.group}>
              <p translate="no" className="notranslate px-2 pb-1 pt-2 text-[0.8rem] font-bold uppercase tracking-wider text-ink-soft">{t(GROUP_KEYS[g.group] ?? "groupGuides")}</p>
              {g.items.map((it) => { flatIdx++; const idx = flatIdx; return (
                <Link key={it.key} id={`${listId}-${idx}`} role="option" aria-selected={active === idx} href={it.href} prefetch={false}
                  onMouseEnter={() => setActive(idx)} onClick={() => saveRecent(value)}
                  className={`touch flex flex-col justify-center rounded px-3 py-1.5 ${active === idx ? "bg-mint-soft" : ""}`}>
                  <span className="font-medium leading-snug text-ink">{it.key === "all" ? `${t("seeAllResultsFor")} “${value.trim()}”` : it.label}</span>
                  <span className="text-sm leading-snug text-ink-soft">{it.sub === "Free tool" ? t("freeTool") : it.sub}</span>
                </Link>); })}
            </div>
          ))}
        </div>
      ) : null}
    </form>
  );
}

export function PopularSearchChips({ dark = false }: { dark?: boolean }) {
  const { t } = useLanguage();
  return (
    <div role="group" aria-labelledby="popular-searches-h">
      <p id="popular-searches-h" translate="no" className={`notranslate text-sm font-medium ${dark ? "text-mint" : "text-ink-soft"}`}>{t("searchPopular")}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {POPULAR_SEARCHES.map((p) => (
          <li key={p.q}><Link className={`touch inline-flex items-center rounded-full border px-4 py-2 text-[0.95rem] font-medium ${dark ? "border-mint bg-pine-dark text-white hover:bg-pine" : "border-line bg-white text-pine hover:bg-mint-soft"}`} href={`/search?q=${encodeURIComponent(p.q)}`}>{p.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
