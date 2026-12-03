import Link from "next/link";
import type { SourceRec } from "@/lib/data";
import { VerificationNote } from "@/components/verification";
export function StatusLabel({ status }: { status: string }) {
  const label: Record<string, string> = { needs_review: "Needs review — not yet human-reviewed", "published-test": "Test guide — published for checking this service", preview: "Preview only — not published", human_reviewed: "Human reviewed" };
  return <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-medium"><span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-amber-warn" />{label[status] ?? status}</span>;
}
export function Warning({ children }: { children: React.ReactNode }) {
  return <div role="note" className="rounded-md border border-amber-warn/40 bg-amber-bg p-4 text-[0.95rem]"><strong>Watch out:</strong> {children}</div>;
}
export function SourcePanel({ sources }: { sources: SourceRec[] }) {
  return (<section aria-labelledby="sources-h" className="mt-10 border-t border-line pt-6">
    <h2 id="sources-h" className="font-serif text-2xl font-bold">Sources</h2>
    <p className="mt-2 text-ink-soft">HowDoI is independent — not a bank or government agency. Check the original source before you act.</p>
    <ul className="mt-4 space-y-4">{sources.map((s) => (
      <li key={s.registryCode} className="rounded-md border border-line bg-white p-4">
        <p className="font-semibold">{s.publisher} — {s.title}</p>
        <p className="mt-1 break-all text-sm">Destination: <a className="underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a> <span className="text-ink-soft">({s.domain})</span></p>
        <dl className="mt-2 grid grid-cols-1 gap-1 text-sm text-ink-soft sm:grid-cols-2">
          <div><dt className="inline font-medium">Status: </dt><dd className="inline">{s.verificationStatus.replaceAll("_", " ")}</dd></div>
          <div><dt className="inline font-medium">Scope: </dt><dd className="inline">{s.scope}</dd></div>
          <div><dt className="inline font-medium">Published/effective date: </dt><dd className="inline">{s.publicationDate ?? "not confirmed"}</dd></div>
          <div><dt className="inline font-medium">Last retrieved: </dt><dd className="inline">{s.retrievedAt ?? "not yet retrieved in this test build"}</dd></div>
          <div><dt className="inline font-medium">Last human review: </dt><dd className="inline">{s.humanReviewedAt ?? "not yet human-reviewed"}</dd></div>
        </dl>
        <p className="mt-2 text-sm text-ink-soft">Note: {s.caveat}</p>
        <VerificationNote source={s} />
      </li>))}</ul></section>);
}
export function GuideCard({ slug, title, summary, badge, headingLevel = 3 }: { slug: string; title: string; summary: string; badge?: string; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (<article className="rounded-md border border-line bg-white p-5">
    {badge ? <p className="mb-2"><StatusLabel status={badge} /></p> : null}
    <Heading className="font-serif text-xl font-bold"><Link className="underline-offset-4 hover:underline" href={`/guides/${slug}`}>{title}</Link></Heading>
    <p className="mt-2 text-ink-soft">{summary}</p>
    <p className="mt-3"><Link className="touch inline-flex items-center font-semibold text-pine underline" href={`/guides/${slug}`}>Open this guide</Link></p>
  </article>);
}
export function EmptyState({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-md border border-dashed border-line bg-white p-6"><h2 className="font-serif text-xl font-bold">{title}</h2><div className="mt-2 text-ink-soft">{children}</div></div>;
}
