import Link from "next/link";
import type { SourceRec } from "@/lib/data";
import { VerificationNote } from "@/components/verification";
import { CategoryIcon, IconChecklist, IconClock, IconCostTag, IconLetter, IconLifebuoy } from "@/components/icons";
export function StatusLabel({ status }: { status: string }) {
  const label: Record<string, string> = { needs_review: "Needs review — not yet human-reviewed", "published-test": "Test guide — published for checking this service", preview: "Preview only — not published", human_reviewed: "Human reviewed", draft: "In preparation — short answer only; the full guide is still being checked" };
  return <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-medium"><span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-amber-warn" />{label[status] ?? status}</span>;
}
export function Warning({ children }: { children: React.ReactNode }) {
  return <div role="note" className="rounded-md border border-amber-warn/40 bg-amber-bg p-4 text-[0.95rem]"><strong>Watch out:</strong> {children}</div>;
}
export function SourcePanel({ sources }: { sources: SourceRec[] }) {
  return (<section aria-labelledby="sources-h" className="mt-10 border-t-2 border-pine pt-6">
    <h2 id="sources-h" className="font-serif text-2xl font-bold">Sources — the trust colophon</h2>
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
        <p className="mt-2 text-sm text-ink-soft [overflow-wrap:anywhere]">Note: {s.caveat}</p>
        <VerificationNote source={s} />
      </li>))}</ul>
    <p className="mt-5 border-t border-line pt-3 font-mono text-[0.85rem] text-ink-soft">
      Colophon: set from the sources above, each retrieved from the publisher&apos;s own site and checked on the date shown. If any source changes, this guide is flagged for review — it is never silently edited.
    </p></section>);
}
/**
 * Guide anatomy: "You will need" + cost/time, shown BEFORE the steps so a
 * visitor knows what to gather and what it costs before they start.
 * Cost/duration fall back to an honest "Not confirmed" — never invented.
 */
export function YouWillNeed({ items, cost, duration }: { items?: string[]; cost: string | null; duration: string | null }) {
  return (<section aria-labelledby="need-h" className="mt-6 rounded-md border border-line bg-white p-5">
    <h2 id="need-h" className="flex items-center gap-2 font-serif text-xl font-bold"><IconChecklist className="h-6 w-6 text-pine" />You will need</h2>
    {items?.length ? <ul className="mt-3 list-disc space-y-1 pl-6">{items.map((i) => <li key={i}>{i}</li>)}</ul>
      : <p className="mt-2">Nothing special — just the details of what happened (dates, amounts and any reference numbers).</p>}
    <dl className="mt-4 grid grid-cols-1 gap-3 text-[0.95rem] sm:grid-cols-2">
      <div className="flex gap-2"><IconCostTag className="mt-0.5 h-5 w-5 text-pine" /><div><dt className="font-semibold">What it costs</dt><dd>{cost ?? "Not confirmed — we do not state a fee we cannot cite."}</dd></div></div>
      <div className="flex gap-2"><IconClock className="mt-0.5 h-5 w-5 text-pine" /><div><dt className="font-semibold">How long it takes</dt><dd>{duration ?? "Not confirmed — it depends on your case. We do not invent deadlines."}</dd></div></div>
    </dl>
  </section>);
}
/**
 * Guide anatomy: every guide ends with "Still stuck?" — the escalation route,
 * the matching letter tool, and the official source, so nobody hits a dead end.
 * For draft guides the caller renders the honest stub instead (see guide page).
 */
export function StillStuck({ escalationText, escalationHref, escalationLabel, letterHref, letterLabel, officialSource }: {
  escalationText: string; escalationHref?: string; escalationLabel?: string;
  letterHref?: string; letterLabel?: string; officialSource?: SourceRec;
}) {
  return (<section aria-labelledby="stuck-h" className="mt-10 rounded-md border border-pine/40 bg-mint-soft p-5">
    <h2 id="stuck-h" className="flex items-center gap-2 font-serif text-2xl font-bold"><IconLifebuoy className="h-6 w-6 text-pine" />Still stuck?</h2>
    <p className="mt-2">{escalationText}</p>
    <ul className="mt-3 space-y-2">
      {escalationHref && escalationLabel ? <li><a className="touch inline-flex max-w-full items-center gap-2 whitespace-normal text-left leading-snug [overflow-wrap:anywhere] rounded-md bg-pine px-4 font-semibold text-white hover:bg-pine-dark" href={escalationHref} target="_blank" rel="noopener noreferrer"><IconLifebuoy />{escalationLabel}</a></li> : null}
      {letterHref ? <li><Link className="touch inline-flex items-center gap-2 rounded-md border border-pine bg-white px-4 font-semibold text-pine" href={letterHref}><IconLetter />{letterLabel ?? "Write the complaint letter (free tool)"}</Link></li> : null}
    </ul>
    {officialSource ? <VerificationNote source={officialSource} /> : null}
  </section>);
}
/**
 * Facts strip (Concept B "Specimen Panel"): the four facts a visitor needs
 * before starting — Cost / How long / You will need / Last checked — set at
 * full size at the top of every guide. An unconfirmed fact is printed at
 * the same dignity as a confirmed one ("Not confirmed", never hidden,
 * never invented).
 */
export function FactsStrip({ cost, duration, needCount, lastChecked }: {
  cost: string | null; duration: string | null; needCount: number; lastChecked: string | null;
}) {
  const fact = (label: string, value: React.ReactNode) => (
    <div className="border-l-2 border-pine/30 pl-3">
      <dt className="text-sm font-semibold uppercase tracking-wide text-ink-soft">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
  const unconfirmed = (what: string) => (
    <span><span className="font-serif text-xl font-bold">Not confirmed</span>
      <span className="block text-[0.95rem] text-ink-soft">We do not state a {what} we cannot cite — check the official source below.</span></span>
  );
  return (
    <section aria-label="Key facts" className="mt-6 rounded-md border border-line bg-white p-5">
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fact("What it costs", cost ? <span className="text-[1.05rem]">{cost}</span> : unconfirmed("fee"))}
        {fact("How long it takes", duration ? <span className="text-[1.05rem]">{duration}</span> : unconfirmed("deadline"))}
        {fact("You will need", <span className="text-[1.05rem]">{needCount > 0 ? `${needCount} things — tick them off just below, before you start.` : "Nothing special — just the details of what happened."}</span>)}
        {fact("Last checked", <span className="text-[1.05rem]">{lastChecked ?? "Not yet checked — treat every link on this page with care."}</span>)}
      </dl>
    </section>
  );
}
export function GuideCard({ slug, title, summary, badge, categorySlug, headingLevel = 3 }: { slug: string; title: string; summary: string; badge?: string; categorySlug?: string; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (<article className="rounded-md border border-line bg-white p-5">
    {badge ? <p className="mb-2"><StatusLabel status={badge} /></p> : null}
    <Heading className="font-serif text-xl font-bold"><Link className="underline-offset-4 hover:underline" href={`/guides/${slug}`}>{categorySlug ? <CategoryIcon slug={categorySlug} className="mr-2 inline h-6 w-6 align-[-0.25em] text-pine" /> : null}{title}</Link></Heading>
    <p className="mt-2 text-ink-soft">{summary}</p>
    <p className="mt-3"><Link className="touch inline-flex items-center font-semibold text-pine underline" href={`/guides/${slug}`}>Open this guide</Link></p>
  </article>);
}
export function EmptyState({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-md border border-dashed border-line bg-white p-6"><h2 className="font-serif text-xl font-bold">{title}</h2><div className="mt-2 text-ink-soft">{children}</div></div>;
}
