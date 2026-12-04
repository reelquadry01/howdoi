"use client";
import { useState } from "react";

/**
 * Filter bar for topic listing pages (owner instruction 2026-12-04:
 * more drop-downs across the board). Progressive enhancement over the
 * server-rendered guide cards, same pattern as the complaint-contacts
 * filter: the full listing is readable without JS; these native selects
 * only hide/reorder the already-rendered cards (each wrapped server-side
 * in a [data-topic-guide] element carrying its audiences, title and
 * latest source-check date).
 *  - "Go to a part of this topic": jump to a sub-section on this page.
 *  - "Show guides for": audience filter (resident / diaspora / visitor).
 *  - "Sort guides": page order, A–Z, or recently checked (latest
 *    source-check date behind the guide; guides sort within their own
 *    sub-section, never across sub-sections).
 */
export function TopicGuideFilter({ subsections }: { subsections: { slug: string; title: string }[] }) {
  const [audience, setAudience] = useState("all");
  const [sort, setSort] = useState("order");
  const [status, setStatus] = useState("");

  const apply = (aud: string, srt: string) => {
    const wrappers = [...document.querySelectorAll<HTMLElement>("[data-topic-guide]")];
    let visible = 0;
    wrappers.forEach((w) => {
      const show = aud === "all" || (w.dataset.audiences ?? "").split(" ").includes(aud);
      w.hidden = !show;
      if (show) visible += 1;
    });
    const byParent = new Map<Element, HTMLElement[]>();
    wrappers.forEach((w) => {
      const p = w.parentElement;
      if (p) byParent.set(p, [...(byParent.get(p) ?? []), w]);
    });
    byParent.forEach((list) => {
      const sorted = [...list].sort((a, b) => {
        if (srt === "az") return (a.dataset.title ?? "").localeCompare(b.dataset.title ?? "");
        if (srt === "checked") return (b.dataset.checked ?? "").localeCompare(a.dataset.checked ?? "") || Number(a.dataset.idx ?? 0) - Number(b.dataset.idx ?? 0);
        return Number(a.dataset.idx ?? 0) - Number(b.dataset.idx ?? 0);
      });
      sorted.forEach((w) => w.parentElement?.appendChild(w));
    });
    setStatus(wrappers.length ? `Showing ${visible} of ${wrappers.length} guides on this page.` : "");
  };

  const jump = (slug: string) => {
    if (!slug) return;
    document.getElementById(slug)?.scrollIntoView({ block: "start" });
    window.location.hash = slug;
  };

  return (
    <div className="no-print mt-5 rounded-md border border-line bg-white p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="tg-jump" className="font-medium">Go to a part of this topic</label>
          <select id="tg-jump" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" defaultValue="" onChange={(e) => jump(e.target.value)}>
            <option value="">Choose a part…</option>
            {subsections.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="tg-audience" className="font-medium">Show guides for</label>
          <select id="tg-audience" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={audience} onChange={(e) => { setAudience(e.target.value); apply(e.target.value, sort); }}>
            <option value="all">Everyone</option>
            <option value="resident">Residents — living in Nigeria</option>
            <option value="diaspora">Diaspora — Nigerians abroad</option>
            <option value="visitor">Visitors &amp; foreigners</option>
          </select>
        </div>
        <div>
          <label htmlFor="tg-sort" className="font-medium">Sort guides</label>
          <select id="tg-sort" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={sort} onChange={(e) => { setSort(e.target.value); apply(audience, e.target.value); }}>
            <option value="order">Page order</option>
            <option value="az">A–Z</option>
            <option value="checked">Recently checked</option>
          </select>
        </div>
      </div>
      {status ? <p role="status" className="mt-2 text-sm text-ink-soft">{status}</p> : null}
    </div>
  );
}
