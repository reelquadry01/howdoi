"use client";
import { useSearchParams } from "next/navigation";
import { SOURCES } from "@/lib/data";
import { StatusLabel } from "@/components/ui";

// Client-side filter over the in-code source registry — keeps the directory
// fully searchable on the static Pages test deployment.
export function OfficialLinksClient() {
  const sp = useSearchParams();
  const q = sp.get("q") ?? "";
  const needle = q.toLowerCase();
  const list = SOURCES.filter((s) => !needle || `${s.publisher} ${s.title} ${s.domain}`.toLowerCase().includes(needle));
  return (<div><h1 className="font-serif text-3xl font-bold">Official links directory</h1>
  <p className="mt-2 max-w-3xl text-ink-soft">Links go straight to the organisation — never through a tracking or shortener service. Every entry shows its check status honestly: <strong>needs review</strong> means we have recorded the link as a research anchor but have not completed human verification yet.</p>
  <form action="/official-links" role="search" className="mt-5 flex max-w-xl gap-2"><label htmlFor="ol-q" className="sr-only">Search official links</label>
  <input id="ol-q" name="q" type="search" defaultValue={q} className="touch w-full rounded-md border border-line bg-white px-4" placeholder="Search by organisation, e.g. NIMC" />
  <button className="touch rounded-md bg-pine px-5 font-semibold text-white" type="submit">Search</button></form>
  <p role="status" className="mt-4 text-ink-soft">{list.length} of {SOURCES.length} entries shown.</p>
  <ul className="mt-4 grid gap-4 md:grid-cols-2">{list.map((s) => <li key={s.registryCode} className="rounded-md border border-line bg-white p-5">
  <p><StatusLabel status={s.verificationStatus} /></p>
  <h2 className="mt-2 font-serif text-lg font-bold">{s.publisher}</h2><p>{s.title}</p>
  <p className="mt-2 break-all text-sm"><a className="underline font-semibold" href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a></p>
  <p className="mt-1 text-sm text-ink-soft">{s.domain} · {s.scope} · Registry: {s.registryCode}</p>
  <p className="mt-1 text-sm text-ink-soft">Note: {s.caveat}</p></li>)}</ul></div>);
}
