"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchSite, type SearchResultType, type SearchSort } from "@/lib/search";
import type { QuickAnswer } from "@/lib/smart-search";
import { CATEGORIES, STATES, guideSectionLabel, sectionBySlug, type AudienceTag } from "@/lib/data";
import { getLinkVerification } from "@/lib/verification";
import { GuideCard, EmptyState } from "@/components/ui";
import { SectionIcon } from "@/components/icons";
import { PopularSearchChips, SearchBox } from "@/components/search-box";

// Search results page (polish round, 2026-12-04): one local index,
// results grouped by kind — Guides / Tools / Contacts / Official links.
// Smart layer (2026-12-04): a deterministic intent classification orders
// the groups (a contact question leads with Contacts; a code question
// with Tools), a quick-answer card appears ONLY for facts the registry
// has genuine-verified, and a did-you-mean correction is offered when a
// near-miss spelling found nothing. Draft guides surface in their own
// clearly labelled "Guides in preparation" group (testing panel fix,
// 2026-12-04, B1/M3/M4/M5) — never mixed into the verified Guides group.
// Language rule (owner, 2026-12-04): this page speaks plain English only.
function QuickAnswerCard({ qa }: { qa: QuickAnswer }) {
  return (
    <section aria-labelledby="qa-h" className="mt-6 rounded-md border-2 border-pine bg-mint-soft p-5">
      <h2 id="qa-h" className="text-sm font-semibold uppercase tracking-wide text-pine">Quick answer — checked against the official source</h2>
      <p className="mt-2 font-serif text-xl font-bold">{qa.title}</p>
      <p className="mt-1 font-mono text-3xl font-bold text-pine">{qa.value}</p>
      <p className="mt-2">{qa.detail}</p>
      <p className="mt-3 text-sm text-ink-soft">
        Source: {qa.sourceLabel} · <strong>Verified genuine</strong>{qa.checkedDate ? ` · checked ${qa.checkedDate}` : ""}
      </p>
      <p className="mt-2"><Link className="touch inline-flex items-center font-semibold text-pine underline" href={qa.href}>{qa.hrefLabel}</Link></p>
    </section>
  );
}

export function SearchClient() {
  const sp = useSearchParams();
  const q = sp.get("q") ?? "";
  const state = sp.get("state") ?? undefined;
  const category = sp.get("category") ?? undefined;
  const audience = (sp.get("audience") || undefined) as AudienceTag | undefined;
  const type = (sp.get("type") || undefined) as SearchResultType | undefined;
  const sort = (sp.get("sort") || undefined) as SearchSort | undefined;
  const r = searchSite(q, { category, state, audience, type, sort });
  // Counts for the Type drop-down come from the same search WITHOUT the
  // type filter — the numbers beside each option are the real result
  // counts for this query, never estimates.
  const counts = searchSite(q, { category, state, audience });
  const typeCounts = {
    all: counts.guides.length + counts.draftGuides.length + counts.tools.length + counts.contacts.length + counts.sources.length,
    guides: counts.guides.length + counts.draftGuides.length,
    tools: counts.tools.length, contacts: counts.contacts.length, sources: counts.sources.length,
  };
  const results = r.guides;
  const verdictWords: Record<string, string> = { genuine_verified: "Verified genuine", unverified: "Not yet verified", fake_or_suspicious: "Flagged — do not use", broken: "Link broken" };

  const guidesSection = results.length ? <div key="guides" className="mt-4 space-y-8">{[...new Set(results.map((x) => guideSectionLabel(x.guide)))].map((label) => { const group = results.filter((x) => guideSectionLabel(x.guide) === label); const sec = sectionBySlug(group[0].guide.sectionSlug); return (
    <section key={label} aria-label={`Guides — ${label}`}>
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold">{sec ? <SectionIcon slug={sec.slug} className="h-6 w-6 text-pine" /> : null}Guides — {label}</h2>
      <div className="mt-3 space-y-4">{group.map((x) => (<div key={x.guide.slug}><GuideCard slug={x.guide.slug} title={x.guide.title} summary={x.guide.summary} badge={x.guide.status} categorySlug={x.guide.categorySlug} headingLevel={3} /><p className="mt-1 text-sm text-ink-soft">Why this result: {x.reason} · {x.guide.jurisdiction}</p></div>))}</div>
    </section>); })}</div> : null;

  const draftsSection = r.draftGuides.length ? (<section key="drafts" aria-labelledby="sr-drafts" className="mt-10">
    <h2 id="sr-drafts" className="font-serif text-2xl font-bold">Guides in preparation ({r.draftGuides.length})</h2>
    <p className="mt-1 text-ink-soft">These guides are still being checked, so they carry a short answer from the official source — no steps yet. We will not rush them out half-checked.</p>
    <div className="mt-3 space-y-4">{r.draftGuides.map((x) => (<div key={x.guide.slug}><GuideCard slug={x.guide.slug} title={x.guide.title} summary={x.guide.summary} badge={x.guide.status} categorySlug={x.guide.categorySlug} headingLevel={3} /><p className="mt-1 text-sm text-ink-soft">Why this result: {x.reason} · {x.guide.jurisdiction}</p></div>))}</div>
  </section>) : null;

  const toolsSection = r.tools.length ? (<section key="tools" aria-labelledby="sr-tools" className="mt-10">
    <h2 id="sr-tools" className="font-serif text-2xl font-bold">Tools ({r.tools.length})</h2>
    <ul className="mt-3 space-y-3">{r.tools.map((x) => (<li key={x.tool.href} className="rounded-md border border-line bg-white p-4">
      <Link className="touch inline-flex items-center font-serif text-lg font-bold text-pine underline-offset-4 hover:underline" href={x.tool.href}>{x.tool.title}</Link>
      <p className="mt-1 text-ink-soft">{x.tool.desc}</p></li>))}</ul></section>) : null;

  const contactsSection = r.contacts.length ? (<section key="contacts" aria-labelledby="sr-contacts" className="mt-10">
    <h2 id="sr-contacts" className="font-serif text-2xl font-bold">Contacts ({r.contacts.length})</h2>
    <ul className="mt-3 space-y-3">{r.contacts.map((x) => { const v = verdictWords[x.contact.verdict] ?? x.contact.verdict; return (<li key={x.contact.id} className="rounded-md border border-line bg-white p-4">
      <Link className="touch inline-flex items-center font-serif text-lg font-bold text-pine underline-offset-4 hover:underline" href={`/complaint-contacts#${x.contact.id}`}>{x.contact.name} — complaint contact</Link>
      <p className="mt-1 text-ink-soft">{x.sectorLabel} · {x.contact.officialDomain} · {v}</p></li>); })}</ul></section>) : null;

  const sourcesSection = r.sources.length ? (<section key="sources" aria-labelledby="sr-sources" className="mt-10">
    <h2 id="sr-sources" className="font-serif text-2xl font-bold">Official links ({r.sources.length})</h2>
    <ul className="mt-3 space-y-3">{r.sources.map((x) => { const v = getLinkVerification(x.source); return (<li key={x.source.registryCode} className="rounded-md border border-line bg-white p-4">
      {v.verdict === "genuine_verified" ? <a className="touch inline-flex items-center font-serif text-lg font-bold text-pine underline-offset-4 hover:underline" href={x.source.url} target="_blank" rel="noopener noreferrer">{x.source.publisher} — {x.source.title}</a> : <p className="font-serif text-lg font-bold">{x.source.publisher} — {x.source.title} (not confirmed)</p>}
      <p className="mt-1 text-ink-soft"><span className="font-mono">{x.source.domain}</span> · {verdictWords[v.verdict] ?? v.verdict}{v.lastChecked ? ` · checked ${v.lastChecked}` : ""}</p></li>); })}</ul></section>) : null;

  const sectionByKey: Record<string, React.ReactNode> = { guides: guidesSection, drafts: draftsSection, tools: toolsSection, contacts: contactsSection, sources: sourcesSection };
  const ORDER: Record<string, string[]> = {
    "find-contact": ["contacts", "guides", "drafts", "tools", "sources"],
    "check-code": ["tools", "guides", "drafts", "contacts", "sources"],
    "verify": ["sources", "guides", "drafts", "tools", "contacts"],
    "complain": ["guides", "drafts", "contacts", "tools", "sources"],
  };
  const order = ORDER[r.intent] ?? ["guides", "drafts", "tools", "contacts", "sources"];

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
        <div><label htmlFor="s-audience" className="font-medium">Audience (guides)</label>
        <select id="s-audience" name="audience" defaultValue={audience ?? ""} className="touch mt-1 w-full rounded-md border border-line bg-white p-3">
          <option value="">Everyone</option>
          <option value="resident">Residents — living in Nigeria</option>
          <option value="diaspora">Diaspora — Nigerians abroad</option>
          <option value="visitor">Visitors &amp; foreigners</option>
        </select></div>
        <div><label htmlFor="s-type" className="font-medium">Show only</label>
        <select id="s-type" name="type" defaultValue={type ?? ""} className="touch mt-1 w-full rounded-md border border-line bg-white p-3">
          <option value="">Everything ({typeCounts.all})</option>
          <option value="guides">Guides ({typeCounts.guides})</option>
          <option value="tools">Tools ({typeCounts.tools})</option>
          <option value="contacts">Contacts ({typeCounts.contacts})</option>
          <option value="sources">Official links ({typeCounts.sources})</option>
        </select></div>
        <div><label htmlFor="s-sort" className="font-medium">Sort by</label>
        <select id="s-sort" name="sort" defaultValue={sort ?? "best"} className="touch mt-1 w-full rounded-md border border-line bg-white p-3">
          <option value="best">Best match</option>
          <option value="az">A–Z</option>
          <option value="checked">Recently checked</option>
        </select></div>
      </div>
      <button className="touch mt-3 rounded-md border border-pine px-5 font-semibold text-pine" type="submit">Apply filters</button>
    </form>

    {!q ? (<div className="mt-8 space-y-6">
      <p className="text-ink-soft">Type what you need to do, in your own words. Suggestions appear as you type, and everything is searched on this device.</p>
      <PopularSearchChips />
      <p className="text-ink-soft">Or browse <Link className="font-semibold text-pine underline" href="/topics">topics</Link>, <Link className="font-semibold text-pine underline" href="/tools">free tools</Link> and <Link className="font-semibold text-pine underline" href="/complaint-contacts">complaint contacts</Link>.</p>
    </div>) : (<>
    <div role="status" aria-live="polite" className="mt-6">
      <p className="text-ink-soft">{r.total ? `${r.total} result${r.total > 1 ? "s" : ""} for “${q}” — ${r.guides.length} guide${r.guides.length === 1 ? "" : "s"}${r.draftGuides.length ? `, ${r.draftGuides.length} in preparation` : ""}, ${r.tools.length} tool${r.tools.length === 1 ? "" : "s"}, ${r.contacts.length} contact${r.contacts.length === 1 ? "" : "s"}, ${r.sources.length} official link${r.sources.length === 1 ? "" : "s"}.` : r.draftGuides.length ? `No verified guide matches “${q}” yet — but ${r.draftGuides.length === 1 ? "a guide is" : "guides are"} in preparation below.` : `No verified guide matches “${q}”.`}</p>
    </div>

    {r.quickAnswer ? <QuickAnswerCard qa={r.quickAnswer} /> : null}

    {r.suggestion ? (
      <p className="mt-6 rounded-md border border-line bg-white p-4">
        Did you mean <Link className="font-semibold text-pine underline" href={`/search?q=${encodeURIComponent(r.suggestion)}`}>“{r.suggestion}”</Link>?{" "}
        <span className="text-ink-soft">We could not find anything under the spelling you used — this close match is in our guides.</span>
      </p>
    ) : null}

    {order.map((key) => sectionByKey[key])}

    {!r.total && !r.draftGuides.length ? (<div className="mt-6 space-y-5"><EmptyState title="We do not have a verified guide for that yet">
      <p>That does not mean your problem is not real. We will not invent an answer or send you to a random agent. You can <Link className="underline font-semibold" href="/request-guide">request this guide</Link> so we research it properly, or browse the topics below.</p></EmptyState>
      <section aria-labelledby="sr-topics">
        <h2 id="sr-topics" className="font-serif text-2xl font-bold">Nearest topics</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">{CATEGORIES.map((c) => (<li key={c.slug}><Link className="touch flex items-center rounded-md border border-line bg-white px-4 font-semibold text-pine" href={`/topics/${c.slug}`}>{c.title}</Link></li>))}</ul>
      </section>
      <PopularSearchChips />
    </div>) : null}
    </>)}
  </div>);
}
