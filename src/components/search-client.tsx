"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchGuides } from "@/lib/search";
import { CATEGORIES, STATES, SOURCES, guideSectionLabel, sectionBySlug } from "@/lib/data";
import { GuideCard, EmptyState } from "@/components/ui";
import { SectionIcon } from "@/components/icons";

// Client-side search: the guide catalogue is an in-code repository (ADR-002),
// so search runs entirely in the browser. This keeps /search fully functional
// on the static Cloudflare Pages test deployment, with no server required.
export function SearchClient() {
  const sp = useSearchParams();
  const q = sp.get("q") ?? "";
  const state = sp.get("state") ?? undefined;
  const category = sp.get("category") ?? undefined;
  const results = searchGuides(q, { category, state });
  const relevantSources = SOURCES.filter((s) => q && (s.title.toLowerCase().includes(q.toLowerCase().split(" ")[0] ?? "") || (q.toLowerCase().includes("nin") && s.registryCode.includes("NIMC")) || (q.toLowerCase().includes("bank") && s.registryCode.includes("CBN")))).slice(0, 3);
  return (<div className="reading">
    <h1 className="font-serif text-3xl font-bold">Search guides</h1>
    <form action="/search" role="search" className="mt-5 space-y-3">
      <div><label htmlFor="s-q" className="font-medium">What do you need to do?</label>
      <div className="mt-1 flex flex-col gap-2 sm:flex-row"><input id="s-q" name="q" type="search" defaultValue={q} className="touch w-full rounded-md border border-line bg-white px-4" />
      <button className="touch rounded-md bg-pine px-6 font-semibold text-white" type="submit">Search</button></div></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label htmlFor="s-state" className="font-medium">State (optional)</label>
        <select id="s-state" name="state" defaultValue={state ?? "Nationwide (federal)"} className="touch mt-1 w-full rounded-md border border-line bg-white p-3">{STATES.map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><label htmlFor="s-cat" className="font-medium">Topic (optional)</label>
        <select id="s-cat" name="category" defaultValue={category ?? ""} className="touch mt-1 w-full rounded-md border border-line bg-white p-3"><option value="">All topics</option>{CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}</select></div>
      </div></form>
    <div role="status" aria-live="polite" className="mt-6">
      {q ? <p className="text-ink-soft">{results.length ? `${results.length} guide${results.length > 1 ? "s" : ""} found for “${q}”.` : `No verified guide matches “${q}”.`}</p> : <p className="text-ink-soft">Type what you need to do — in English or Pidgin — and press Search.</p>}
    </div>
    {results.length ? <div className="mt-4 space-y-8">{[...new Set(results.map((r) => guideSectionLabel(r.guide)))].map((label) => { const group = results.filter((r) => guideSectionLabel(r.guide) === label); const sec = sectionBySlug(group[0].guide.sectionSlug); return (
      <section key={label} aria-label={label}>
        <h2 className="flex items-center gap-2 font-serif text-xl font-bold">{sec ? <SectionIcon slug={sec.slug} className="h-6 w-6 text-pine" /> : null}{label}</h2>
        <div className="mt-3 space-y-4">{group.map((r) => (<div key={r.guide.slug}><GuideCard slug={r.guide.slug} title={r.guide.title} summary={r.guide.summary} badge={r.guide.status} categorySlug={r.guide.categorySlug} headingLevel={3} /><p className="mt-1 text-sm text-ink-soft">Section: {label} · Why this result: {r.reason} · {r.guide.jurisdiction} · Source status: needs review</p></div>))}</div>
      </section>); })}</div>
    : q ? (<div className="mt-4 space-y-5"><EmptyState title="We do not have a verified guide for that yet">
      <p>No wahala — it does not mean your problem is not real. We will not invent an answer or send you to a random agent. You can <Link className="underline font-semibold" href="/request-guide">request this guide</Link> so we research it properly, browse <Link className="underline font-semibold" href="/topics">topics</Link>, or check the official sources below.</p></EmptyState>
      {relevantSources.length ? (<section aria-labelledby="rel-h"><h2 id="rel-h" className="font-serif text-xl font-bold">Official sources that may help</h2>
      <ul className="mt-2 space-y-2">{relevantSources.map((s) => <li key={s.registryCode}><a className="underline font-semibold" href={s.url} target="_blank" rel="noopener noreferrer">{s.publisher} — {s.title}</a> <span className="text-sm text-ink-soft">({s.domain}; status: needs review)</span></li>)}</ul></section>) : null}
    </div>) : null}
  </div>);
}
