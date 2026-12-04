"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchSite } from "@/lib/search";
import { CATEGORIES, STATES, guideSectionLabel, sectionBySlug } from "@/lib/data";
import { getLinkVerification } from "@/lib/verification";
import { GuideCard, EmptyState } from "@/components/ui";
import { SectionIcon } from "@/components/icons";
import { PopularSearchChips, SearchBox } from "@/components/search-box";

// Search results page (polish round, 2026-12-04): one local index,
// results grouped by kind — Guides / Tools / Contacts / Official links.
// The guide group keeps the state/topic filters and the honest
// no-result behaviour. Testing-panel fix (2026-12-04, B1/M3/M4/M5):
// draft guides now surface in their own clearly labelled "Guides in
// preparation" group — their short-answer pages are already public, and
// hiding them sent a NIN question to a TIN result and a POS question to
// nothing. They are never mixed into the verified Guides group.
export function SearchClient() {
  const sp = useSearchParams();
  const q = sp.get("q") ?? "";
  const state = sp.get("state") ?? undefined;
  const category = sp.get("category") ?? undefined;
  const r = searchSite(q, { category, state });
  const results = r.guides;
  const verdictWords: Record<string, string> = { genuine_verified: "Verified genuine", unverified: "Not yet verified", fake_or_suspicious: "Flagged — do not use", broken: "Link broken" };
  return (<div className="reading">
    <h1 className="font-serif text-4xl font-bold">Search</h1>
    <div className="mt-5"><SearchBox id="s-q" variant="page" initialValue={q} shortcut /></div>
    <form action="/search" role="search" aria-label="Refine search" className="mt-4">
      <input type="hidden" name="q" value={q} />
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label htmlFor="s-state" className="font-medium">State (optional)</label>
        <select id="s-state" name="state" defaultValue={state ?? "Nationwide (federal)"} className="touch mt-1 w-full rounded-md border border-line bg-white p-3">{STATES.map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><label htmlFor="s-cat" className="font-medium">Topic (optional)</label>
        <select id="s-cat" name="category" defaultValue={category ?? ""} className="touch mt-1 w-full rounded-md border border-line bg-white p-3"><option value="">All topics</option>{CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}</select></div>
      </div>
      <button className="touch mt-3 rounded-md border border-pine px-5 font-semibold text-pine" type="submit">Apply filters</button>
    </form>

    {!q ? (<div className="mt-8 space-y-6">
      <p className="text-ink-soft">Type what you need to do — in English or Pidgin. Suggestions appear as you type, and everything is searched on this device.</p>
      <PopularSearchChips />
      <p className="text-ink-soft">Or browse <Link className="font-semibold text-pine underline" href="/topics">topics</Link>, <Link className="font-semibold text-pine underline" href="/tools">free tools</Link> and <Link className="font-semibold text-pine underline" href="/complaint-contacts">complaint contacts</Link>.</p>
    </div>) : (<>
    <div role="status" aria-live="polite" className="mt-6">
      <p className="text-ink-soft">{r.total ? `${r.total} result${r.total > 1 ? "s" : ""} for “${q}”.` : r.draftGuides.length ? `No verified guide matches “${q}” yet — but ${r.draftGuides.length === 1 ? "a guide is" : "guides are"} in preparation below.` : `No verified guide matches “${q}”.`}</p>
    </div>

    {results.length ? <div className="mt-4 space-y-8">{[...new Set(results.map((x) => guideSectionLabel(x.guide)))].map((label) => { const group = results.filter((x) => guideSectionLabel(x.guide) === label); const sec = sectionBySlug(group[0].guide.sectionSlug); return (
      <section key={label} aria-label={`Guides — ${label}`}>
        <h2 className="flex items-center gap-2 font-serif text-2xl font-bold">{sec ? <SectionIcon slug={sec.slug} className="h-6 w-6 text-pine" /> : null}Guides — {label}</h2>
        <div className="mt-3 space-y-4">{group.map((x) => (<div key={x.guide.slug}><GuideCard slug={x.guide.slug} title={x.guide.title} summary={x.guide.summary} badge={x.guide.status} categorySlug={x.guide.categorySlug} headingLevel={3} /><p className="mt-1 text-sm text-ink-soft">Why this result: {x.reason} · {x.guide.jurisdiction}</p></div>))}</div>
      </section>); })}</div> : null}

    {r.draftGuides.length ? (<section aria-labelledby="sr-drafts" className="mt-10">
      <h2 id="sr-drafts" className="font-serif text-2xl font-bold">Guides in preparation</h2>
      <p className="mt-1 text-ink-soft">These guides are still being checked, so they carry a short answer from the official source — no steps yet. We will not rush them out half-checked.</p>
      <div className="mt-3 space-y-4">{r.draftGuides.map((x) => (<div key={x.guide.slug}><GuideCard slug={x.guide.slug} title={x.guide.title} summary={x.guide.summary} badge={x.guide.status} categorySlug={x.guide.categorySlug} headingLevel={3} /><p className="mt-1 text-sm text-ink-soft">Why this result: {x.reason} · {x.guide.jurisdiction}</p></div>))}</div>
    </section>) : null}

    {r.tools.length ? (<section aria-labelledby="sr-tools" className="mt-10">
      <h2 id="sr-tools" className="font-serif text-2xl font-bold">Tools</h2>
      <ul className="mt-3 space-y-3">{r.tools.map((x) => (<li key={x.tool.href} className="rounded-md border border-line bg-white p-4">
        <Link className="touch inline-flex items-center font-serif text-lg font-bold text-pine underline-offset-4 hover:underline" href={x.tool.href}>{x.tool.title}</Link>
        <p className="mt-1 text-ink-soft">{x.tool.desc}</p></li>))}</ul></section>) : null}

    {r.contacts.length ? (<section aria-labelledby="sr-contacts" className="mt-10">
      <h2 id="sr-contacts" className="font-serif text-2xl font-bold">Contacts</h2>
      <ul className="mt-3 space-y-3">{r.contacts.map((x) => { const v = verdictWords[x.contact.verdict] ?? x.contact.verdict; return (<li key={x.contact.id} className="rounded-md border border-line bg-white p-4">
        <Link className="touch inline-flex items-center font-serif text-lg font-bold text-pine underline-offset-4 hover:underline" href={`/complaint-contacts#${x.contact.id}`}>{x.contact.name} — complaint contact</Link>
        <p className="mt-1 text-ink-soft">{x.sectorLabel} · {x.contact.officialDomain} · {v}</p></li>); })}</ul></section>) : null}

    {r.sources.length ? (<section aria-labelledby="sr-sources" className="mt-10">
      <h2 id="sr-sources" className="font-serif text-2xl font-bold">Official links</h2>
      <ul className="mt-3 space-y-3">{r.sources.map((x) => { const v = getLinkVerification(x.source); return (<li key={x.source.registryCode} className="rounded-md border border-line bg-white p-4">
        <a className="touch inline-flex items-center font-serif text-lg font-bold text-pine underline-offset-4 hover:underline" href={x.source.url} target="_blank" rel="noopener noreferrer">{x.source.publisher} — {x.source.title}</a>
        <p className="mt-1 text-ink-soft"><span className="font-mono">{x.source.domain}</span> · {verdictWords[v.verdict] ?? v.verdict}{v.lastChecked ? ` · checked ${v.lastChecked}` : ""}</p></li>); })}</ul></section>) : null}

    {!r.total && !r.draftGuides.length ? (<div className="mt-6 space-y-5"><EmptyState title="We do not have a verified guide for that yet">
      <p>No wahala — it does not mean your problem is not real. We will not invent an answer or send you to a random agent. You can <Link className="underline font-semibold" href="/request-guide">request this guide</Link> so we research it properly, or browse <Link className="underline font-semibold" href="/topics">topics</Link>.</p></EmptyState>
      <PopularSearchChips />
    </div>) : null}
    </>)}
  </div>);
}
