import Link from "next/link"; import type { Metadata } from "next";
import { INSTITUTION_GROUPS_TAXONOMY, CONTACTS_ONLY_SECTORS, sectionBySlug } from "@/lib/taxonomy";
export const metadata: Metadata = { title: "Institutions — find yours", description: "Find your bank, network, DisCo or registrar in the HowDoI breakdown." };
export default function InstitutionsPage() {
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Find your institution</h1>
  <p className="mt-2 text-ink-soft">Most people start from <em>their</em> bank, network or DisCo — not from a topic. Pick yours below. Contact details for each institution are being verified against the institution&apos;s own official site; until then, use the <Link className="underline font-semibold" href="/official-links">official links directory</Link>.</p>
  {INSTITUTION_GROUPS_TAXONOMY.map((g) => (<section key={g.slug} aria-labelledby={`ig-${g.slug}`} className="mt-8">
    <h2 id={`ig-${g.slug}`} className="font-serif text-2xl font-bold">{g.title}</h2>
    <p className="mt-1 text-ink-soft">{g.note}</p>
    <p className="mt-1 text-sm text-ink-soft">Part of: <Link className="underline" href={`/topics/${g.sectionSlug}`}>{sectionBySlug(g.sectionSlug)?.title}</Link> · {g.institutions.length} institutions</p>
    <ul className="mt-3 grid gap-2 sm:grid-cols-2">{g.institutions.map((i) => (<li key={i.slug} className="rounded-md border border-line bg-white p-3">
      <Link className="touch font-semibold text-pine underline" href={`/institutions/${i.slug}`}>{i.name}</Link></li>))}</ul></section>))}
  <section aria-labelledby="ig-later" className="mt-10"><h2 id="ig-later" className="font-serif text-2xl font-bold">More sectors in the contacts directory</h2>
  <ul className="mt-3 space-y-2">{CONTACTS_ONLY_SECTORS.map((s) => (<li key={s.slug} className="rounded-md border border-line bg-white p-4"><strong>{s.title}</strong> — {s.examples} <span className="text-sm text-ink-soft">(contacts being verified)</span></li>))}</ul></section>
  </div>);
}
