"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { TopicsMenuSection, StateJumpGroup } from "@/lib/dropdowns";
import type { ContactSector } from "@/lib/contacts";
export type HeaderMenus={topics:TopicsMenuSection[];states:StateJumpGroup[];tools:{heading:string;tools:{href:string;title:string}[]}[];contacts:{key:ContactSector;label:string;count:number;href:string}[]};
import { IconChevronDown } from "@/components/icons";

/**
 * Header drop-down menus (owner instruction 2026-12-04: "More drop down
 * options across board"). Every list here is derived from the
 * registries/taxonomy via lib/dropdowns — adding a section, tool,
 * contact sector or state to the data adds it to these menus.
 *
 * Pattern: the top-level destination stays a plain link (as before);
 * beside it a <details> disclosure adds the drop-down. <details> is
 * deliberate — the menus open and are fully usable with NO JavaScript
 * (native disclosure, keyboard-focusable summary), and a route change
 * closes any open menu. Panels are plain link lists (no menu roles —
 * these are navigation, not application menus).
 */
function useCloseOnRoute(ref: React.RefObject<HTMLDetailsElement | null>) {
  const pathname = usePathname();
  useEffect(() => { if (ref.current) ref.current.open = false; }, [pathname, ref]);
}

const summaryCls = "touch inline-flex cursor-pointer list-none items-center rounded px-1 text-ink-soft hover:bg-surface-soft [&::-webkit-details-marker]:hidden";
const panelCls = "absolute left-0 top-full z-50 mt-1 max-h-[70vh] overflow-auto rounded-md border border-line bg-white p-3 text-ink shadow-lg";
const panelLinkCls = "touch flex items-center rounded px-2 py-1.5 font-medium text-pine underline-offset-4 hover:bg-mint-soft hover:underline";
const panelSubCls = "touch flex items-center rounded px-2 py-1 text-[0.92rem] text-ink-soft underline-offset-4 hover:bg-mint-soft hover:text-pine hover:underline";

export function TopicsMenu({sections}:{sections:HeaderMenus["topics"]}) {
  const ref = useRef<HTMLDetailsElement>(null); useCloseOnRoute(ref);

  return (
    <details ref={ref} className="relative">
      <summary className={summaryCls} aria-label="Show topics menu"><IconChevronDown className="h-4 w-4" /></summary>
      <div className={`${panelCls} w-[36rem] max-w-[92vw]`}>
        <p><Link prefetch={false} className={`${panelLinkCls} font-bold`} href="/topics">All topics</Link></p>
        <div className="mt-1 grid gap-x-4 sm:grid-cols-2">
          {sections.map((sec) => (
            <div key={sec.slug} className="mt-2">
              <Link prefetch={false} className={`${panelLinkCls} font-serif text-[1.05rem] font-bold`} href={sec.href}>{sec.title}</Link>
              <ul>{sec.subs.map((sub) => (<li key={sub.slug}><Link prefetch={false} className={panelSubCls} href={sub.href}>{sub.title}</Link></li>))}</ul>
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}

export function ToolsMenu({groups}:{groups:HeaderMenus["tools"]}) {
  const ref = useRef<HTMLDetailsElement>(null); useCloseOnRoute(ref);

  return (
    <details ref={ref} className="relative">
      <summary className={summaryCls} aria-label="Show tools menu"><IconChevronDown className="h-4 w-4" /></summary>
      <div className={`${panelCls} w-80 max-w-[92vw]`}>
        <p><Link prefetch={false} className={`${panelLinkCls} font-bold`} href="/tools">All free tools</Link></p>
        {groups.map((g) => (
          <div key={g.heading} className="mt-2">
            <p className="px-2 text-[0.8rem] font-semibold uppercase tracking-wide text-ink-soft">{g.heading}</p>
            <ul>{g.tools.map((t) => (<li key={t.href}><Link prefetch={false} className={panelSubCls} href={t.href}>{t.title}</Link></li>))}</ul>
          </div>
        ))}
      </div>
    </details>
  );
}

export function ContactsMenu({sectors}:{sectors:HeaderMenus["contacts"]}) {
  const ref = useRef<HTMLDetailsElement>(null); useCloseOnRoute(ref);

  return (
    <details ref={ref} className="relative">
      <summary className={summaryCls} aria-label="Show contacts menu"><IconChevronDown className="h-4 w-4" /></summary>
      <div className={`${panelCls} w-80 max-w-[92vw]`}>
        <p><Link prefetch={false} className={`${panelLinkCls} font-bold`} href="/complaint-contacts">All complaint contacts</Link></p>
        <ul className="mt-1">{sectors.map((s) => (
          <li key={s.key}><Link prefetch={false} className={panelLinkCls} href={s.href}>{s.label} <span className="ml-1 text-sm font-normal text-ink-soft">({s.count})</span></Link></li>
        ))}</ul>
        <p className="mt-2 border-t border-line pt-2"><Link prefetch={false} className={panelLinkCls} href="/institutions">Browse institutions A–Z</Link></p>
      </div>
    </details>
  );
}

/** States quick-jump: a native select over all 36 states + FCT from
 *  STATE_REGISTRY, grouped by region. Selecting navigates to that
 *  state's card on /states. Without JS the select is inert and the
 *  plain /states link beside it still works — no dead end. */
function StateJumpSelect({ id = "state-jump", dark = false,groups }: { id?: string; dark?: boolean;groups:HeaderMenus["states"] }) {

  return (
    <div>
      <label htmlFor={id} className={`font-medium ${dark ? "text-white" : ""}`}>Jump to a state</label>
      <select
        id={id}
        className="touch mt-1 w-full rounded-md border border-line bg-white p-3 text-ink"
        defaultValue=""
        onChange={(e) => { if (e.target.value) window.location.href = e.target.value; }}
      >
        <option value="">Choose a state…</option>
        {groups.map((g) => (
          <optgroup key={g.region} label={g.region}>
            {g.states.map((s) => (<option key={s.code} value={s.href}>{s.name}</option>))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

/** Extra drop-downs for the mobile header menu: topic sections and the
 *  states jump, so phone visitors get the same breakdown as desktop. */
export function MobileNavExtras({sections,groups}:{sections:HeaderMenus["topics"];groups:HeaderMenus["states"]}) {

  return (
    <div className="mx-auto mt-3 w-full max-w-6xl space-y-3 px-3 pb-2">
      <details className="rounded-md border border-white/15">
        <summary className="touch flex cursor-pointer list-none items-center px-3 font-medium text-mint-soft [&::-webkit-details-marker]:hidden">
          Browse topics by section <IconChevronDown className="ml-1 h-4 w-4" />
        </summary>
        <ul className="px-3 pb-3">
          {sections.map((sec) => (
            <li key={sec.slug} className="mt-2">
              <Link prefetch={false} className="touch flex items-center font-semibold text-white underline-offset-4 hover:underline" href={sec.href}>{sec.title}</Link>
              <ul className="ml-3">{sec.subs.map((sub) => (<li key={sub.slug}><Link prefetch={false} className="touch flex items-center py-0.5 text-[0.95rem] text-mint-soft underline-offset-4 hover:underline" href={sub.href}>{sub.title}</Link></li>))}</ul>
            </li>
          ))}
        </ul>
      </details>
      <StateJumpSelect id="state-jump-mobile" dark groups={groups} />
    </div>
  );
}
