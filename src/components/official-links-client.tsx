"use client";
import { useSearchParams } from "next/navigation";
import { SOURCES } from "@/lib/data";
import { sourcePublicNote } from "@/lib/public-notes";
import { VerificationNote } from "@/components/verification";
import { groupSources, ungroupedSources } from "@/lib/taxonomy";
import { getLinkVerification } from "@/lib/verification";

// Grouped directory: the links follow the SAME breakdown as the guides —
// federal vs state, then sector → sub-section — with the genuineness verdict
// counted inside every group. Search filters across all groups.
export function OfficialLinksClient() {
  const sp = useSearchParams();
  const q = sp.get("q") ?? "";
  const needle = q.toLowerCase();
  const list = SOURCES.filter((s) => !needle || `${s.publisher} ${s.title} ${s.domain}`.toLowerCase().includes(needle));
  const groups = groupSources(list);
  const ungrouped = ungroupedSources(list);
  const verdictSummary = (ss: typeof list) => {
    const v = ss.filter((s) => getLinkVerification(s).verdict === "genuine_verified").length;
    return `${ss.length} link${ss.length === 1 ? "" : "s"} · ${v} verified genuine · ${ss.length - v} not yet verified`;
  };
  const card = (s: typeof list[number]) => (
    <li key={s.registryCode} className="rounded-md border border-line bg-white p-5">
      <h4 className="font-serif text-lg font-bold">{s.publisher}</h4><p>{s.title}</p>
      <p className="mt-2 break-all text-sm">{getLinkVerification(s).verdict === "genuine_verified" ? <a className="underline font-semibold" href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a> : <span>{s.url} (not an actionable link)</span>}</p>
      <p className="mt-1 text-sm text-ink-soft">{s.domain} · {s.scope}</p>
      <VerificationNote source={s} />
      {sourcePublicNote(s) ? <p className="mt-1 text-sm text-ink-soft">Note: {sourcePublicNote(s)}</p> : null}
    </li>);
  const levels: { key: "federal" | "state"; title: string }[] = [
    { key: "federal", title: "Federal — nationwide" },
    { key: "state", title: "State" },
  ];
  return (<div><h1 className="font-serif text-3xl font-bold">Official links directory</h1>
  <p className="mt-2 max-w-3xl text-ink-soft">Links go straight to the organisation — never through a tracking or shortener service. They are grouped the same way as our guides: <strong>federal vs state</strong>, then by topic and sub-section, and every group shows how many of its links are <strong>verified genuine</strong>. <strong>Not yet verified</strong> means the link is recorded but the genuineness check has not confirmed it — check carefully before using it.</p>
  <form action="/official-links" role="search" className="mt-5 flex max-w-xl gap-2"><label htmlFor="ol-q" className="sr-only">Search official links</label>
  <input id="ol-q" name="q" type="search" defaultValue={q} className="touch w-full rounded-md border border-line bg-white px-4" placeholder="Search by organisation, e.g. NIMC" />
  <button className="touch rounded-md bg-pine px-5 font-semibold text-white" type="submit">Search</button></form>
  <p role="status" className="mt-4 text-ink-soft">{list.length} of {SOURCES.length} entries shown.</p>
  {levels.map(({ key, title }) => {
    const lg = groups.filter((g) => g.level === key); if (!lg.length) return null;
    return (<section key={key} aria-labelledby={`lvl-${key}`} className="mt-10">
      <h2 id={`lvl-${key}`} className="font-serif text-2xl font-bold">{title}{key === "state" && lg[0].stateName ? ` — ${lg[0].stateName}` : ""}</h2>
      <p className="mt-1 text-sm text-ink-soft">{verdictSummary(lg.flatMap((g) => g.sources))} in this part of the directory.</p>
      {lg.map((g) => (<section key={`${g.sub.slug}-${g.level}`} aria-labelledby={`grp-${g.sub.slug}-${g.level}`} className="mt-6">
        <h3 id={`grp-${g.sub.slug}-${g.level}`} className="font-serif text-xl font-bold">{g.section.title} — {g.sub.title}</h3>
        <p className="mt-1 text-sm text-ink-soft">{verdictSummary(g.sources)}</p>
        <ul className="mt-3 grid gap-4 md:grid-cols-2">{g.sources.map(card)}</ul>
      </section>))}
    </section>);
  })}
  {ungrouped.length ? (<section aria-labelledby="grp-ungrouped" className="mt-10">
    <h2 id="grp-ungrouped" className="font-serif text-xl font-bold">Other official links</h2>
    <p className="mt-1 text-sm text-ink-soft">{verdictSummary(ungrouped)} — not yet placed in the breakdown.</p>
    <ul className="mt-3 grid gap-4 md:grid-cols-2">{ungrouped.map(card)}</ul></section>) : null}
  {!list.length ? <p className="mt-6 text-ink-soft">No official link matches “{q}”. Try the organisation&apos;s short name, e.g. NIMC, CBN, CAC.</p> : null}
  </div>);
}
