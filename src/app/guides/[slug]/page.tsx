import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { guideBySlug, sourceByCode, GUIDES } from "@/lib/data";
import { SourcePanel, StatusLabel, Warning } from "@/components/ui";
import { Checklist, Feedback, SaveGuideButton } from "@/components/client";
export function generateStaticParams() { return GUIDES.map((g) => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const g = guideBySlug(slug); if (!g) return {};
  return { title: g.title, description: g.summary.slice(0, 155), alternates: { canonical: `/guides/${g.slug}` }, robots: g.status === "published-test" ? undefined : { index: false } };
}
export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = guideBySlug(slug); if (!g) notFound();
  const sources = [...new Set(g.claims.flatMap((c) => c.sourceCodes))].map((c) => sourceByCode(c)!).filter(Boolean);
  const claimById = new Map(g.claims.map((c) => [c.id, c]));
  if (g.status !== "published-test") return (<div className="reading"><p><StatusLabel status={g.status} /></p>
    <h1 className="mt-3 font-serif text-3xl font-bold">{g.title}</h1><p className="mt-3">{g.summary}</p>
    <p className="mt-4">This guide is not published yet, so there are no steps to follow here. For the official source, use the <Link className="underline font-semibold" href="/official-links">official links directory</Link>.</p></div>);
  return (<article className="reading">
    <p className="flex flex-wrap gap-2"><StatusLabel status={g.status} /><StatusLabel status="needs_review" /></p>
    <h1 className="mt-3 font-serif text-4xl font-bold leading-tight">{g.title}</h1>
    <p className="mt-3 text-lg">{g.summary}</p>
    <div className="no-print mt-5 flex flex-wrap gap-3">
      <a href="#steps" className="touch inline-flex items-center rounded-md bg-pine px-5 font-semibold text-white hover:bg-pine-dark">Start: complain to your bank first</a>
      <SaveGuideButton slug={g.slug} title={g.title} /></div>
    <dl className="mt-6 grid grid-cols-1 gap-3 rounded-md border border-line bg-white p-5 text-[0.95rem] sm:grid-cols-2">
      <div><dt className="font-semibold">Where this applies</dt><dd>{g.jurisdiction}</dd></div>
      <div><dt className="font-semibold">Who it is for</dt><dd>{g.audience}</dd></div>
      <div><dt className="font-semibold">Official cost</dt><dd>{g.costOfficial ?? "Not confirmed — we do not state a fee we cannot cite."}</dd></div>
      <div><dt className="font-semibold">How long it takes</dt><dd>{g.durationText ?? "Not confirmed — it depends on your bank and complaint type. No universal deadline is stated."}</dd></div>
      <div><dt className="font-semibold">Last human review</dt><dd>{g.humanReviewedAt ?? "Not yet human-reviewed (test guide)"}</dd></div>
      <div><dt className="font-semibold">Guide version</dt><dd>Version {g.version} · <Link className="underline" href={`/guides/${g.slug}/history`}>Change history</Link></dd></div>
    </dl>
    <section id="steps" aria-labelledby="steps-h" className="mt-10 scroll-mt-6">
      <h2 id="steps-h" className="font-serif text-2xl font-bold">Steps</h2>
      <ol className="mt-4 space-y-4">{g.steps.map((s, i) => { const claims = s.claimIds.map((id) => claimById.get(id)!).filter(Boolean); return (
        <li key={s.id} className="rounded-md border border-line bg-white p-5">
          <p><span className="font-serif text-xl font-bold" aria-hidden="true">{i + 1}. </span><span className="sr-only">Step {i + 1}: </span>{s.text}</p>
          {claims.map((c) => (<p key={c.id} className="mt-2 text-sm text-ink-soft">Source: {c.sourceCodes.map((code) => { const src = sourceByCode(code); return src ? <a key={code} className="underline" href={src.url} target="_blank" rel="noopener noreferrer">{src.publisher} ({src.domain})</a> : code; }).reduce<React.ReactNode[]>((acc, el, idx) => idx === 0 ? [el] : [...acc, "; ", el], [])} — status: {c.evidenceStatus.replaceAll("_", " ")}</p>))}
          {s.id === "generate-letter" ? <p className="no-print mt-3"><Link className="touch inline-flex items-center rounded-md border border-pine px-4 font-semibold text-pine" href="/tools/failed-transfer-letter">Open the letter generator</Link></p> : null}
          {s.id === "open-portal" ? <p className="no-print mt-3"><a className="touch inline-flex items-center rounded-md bg-pine px-4 font-semibold text-white" href="https://complaintsportal.cbn.gov.ng/" target="_blank" rel="noopener noreferrer">Open the CBN Complaint Portal (complaintsportal.cbn.gov.ng)</a></p> : null}
        </li>); })}</ol></section>
    <Checklist slug={g.slug} version={g.version} steps={g.steps} />
    <section aria-labelledby="fail-h" className="mt-10"><h2 id="fail-h" className="font-serif text-2xl font-bold">If the normal path does not work</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">{g.failureAdvice.map((f) => <li key={f}>{f}</li>)}</ul></section>
    <div className="mt-8"><Warning>{g.scamWarning}</Warning></div>
    <section aria-labelledby="related-h" className="mt-10"><h2 id="related-h" className="font-serif text-xl font-bold">Related</h2>
      <ul className="mt-2 space-y-1"><li><Link className="underline font-semibold" href="/tools/failed-transfer-letter">Tool: failed transfer complaint letter</Link></li>
      <li><Link className="underline font-semibold" href="/topics/banking-money">Topic: Banking &amp; money</Link></li>
      <li><Link className="underline font-semibold" href="/life-events/dealing-with-a-financial-problem">Life event: Dealing with a financial problem</Link></li></ul></section>
    <SourcePanel sources={sources} />
    <Feedback slug={g.slug} />
  </article>);
}
