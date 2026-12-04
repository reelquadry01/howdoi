import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICE_HUBS, HUB_SERVICES, type HubService } from "@/lib/service-hubs";
import { IconArrow, IconChecklist, IconLetter } from "@/components/icons";

export function generateStaticParams() { return SERVICE_HUBS.map((h) => ({ slug: h.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const h = SERVICE_HUBS.find((x) => x.slug === slug);
  return h ? { title: h.title, description: h.desc } : {};
}
function Items({ items }: { items: string[] }) {
  return <ul className="list-disc pl-5 space-y-2">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}
/** Per-scheme status (panel PR #2 major 4): a scheme whose application
 *  window could not be confirmed must never look identical to one that is
 *  open. The badge text is the module's own sourced status line. */
function StatusBadge({ s }: { s: HubService }) {
  const cls = s.status.kind === "open"
    ? "border-pine/40 bg-mint-soft text-pine"
    : s.status.kind === "unconfirmed"
      ? "border-amber-warn/50 bg-amber-bg"
      : "border-pine/25 bg-paper text-ink-soft";
  const label = s.status.kind === "open" ? "Open" : s.status.kind === "unconfirmed" ? "Not confirmed" : "Reference";
  return (
    <p className={`mt-3 inline-block rounded-md border px-3 py-2 text-sm ${cls}`}>
      <strong>{label}.</strong> {s.status.text.replace(/^(Open|Not confirmed|Reference) — /, "")}
    </p>
  );
}
const primaryLabel = (s: HubService) =>
  s.status.kind === "unconfirmed" ? "Read official information"
    : s.status.kind === "reference" ? "Read the official rules and circulars"
      : "Step 1: Go to the official portal";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = SERVICE_HUBS.find((x) => x.slug === slug);
  if (!h) notFound();
  const services = HUB_SERVICES.filter((s) => h.ids.includes(s.id));
  return (
    <article className="service-guide">
      <p className="ui-page-kicker"><Link href="/tools/service-hubs" className="underline">Service hubs</Link> / {h.title}</p>
      <header className="service-guide-hero">
        <h1>{h.title}</h1>
        <p className="service-guide-summary">{h.desc}</p>
      </header>
      <nav aria-label="Services on this page" className="ui-panel mt-4">
        <h2 className="font-semibold">Choose a service</h2>
        <ul className="mt-2 space-y-2">
          {services.map((s) => (
            <li key={s.id}>
              <a className="underline font-semibold text-pine" href={"#" + s.id}>{s.title}</a>{" "}
              <span className="text-sm text-ink-soft">— {s.status.kind === "open" ? "Open" : s.status.kind === "unconfirmed" ? "Status not confirmed" : "Reference information"}</span>
            </li>
          ))}
        </ul>
      </nav>
      {services.map((s) => (
        <section key={s.id} id={s.id} className="ui-panel mt-6 scroll-mt-24">
          <div className="service-guide-authority">
            <span className="service-guide-mark" aria-hidden="true">{s.mark}</span>
            <div>
              <p className="text-sm text-ink-soft">{s.institution} · {s.scope}</p>
              <h2 className="font-serif text-2xl font-bold">{s.title}</h2>
            </div>
          </div>
          <StatusBadge s={s} />
          <p className="mt-3">{s.summary}</p>
          {/* Clarity pass 2026-12-04, REVISED after the persona
              spot-check: eligibility + documents were briefly moved
              behind a disclosure; Mama Ronke (elderly tester) rated
              hiding the preparation list a Major — "arriving-unprepared
              information" — so both lists stay visible, like the guide
              pages' "You will need" blocks. See
              docs/CLARITY_PASS_2026-12-04.md */}
          <div className="grid gap-4 md:grid-cols-2 mt-5">
            <div><h3 className="font-semibold mb-2">Who can apply or use this service</h3><Items items={s.eligibility} /></div>
            <div><h3 className="font-semibold mb-2 flex gap-2 items-center"><IconChecklist className="h-5 w-5 text-pine" /> Prepare these records</h3><Items items={s.documents} /></div>
          </div>
          <h3 className="font-serif text-xl font-bold mt-6">Step by step</h3>
          <ol className="ui-steps mt-3 space-y-3">{s.steps.map((step, i) => <li key={step} className="flex gap-3"><span className="shrink-0 font-semibold text-pine">{i + 1}.</span><span>{step}</span></li>)}</ol>
          <div className="grid gap-3 sm:grid-cols-2 mt-5">
            <div className="ui-note"><h3 className="font-semibold">Costs and terms</h3><p className="mt-1">{s.cost}</p></div>
            <div className="ui-note"><h3 className="font-semibold">Timing and availability</h3><p className="mt-1">{s.timing}</p></div>
          </div>
          <h3 className="font-semibold mt-5 mb-2">If you need help</h3>
          <Items items={s.problems} />
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="ui-primary">{primaryLabel(s)} <IconArrow className="h-4 w-4" /></a>
            <Link href={"/tools/dynamic-letter-studio?issue=" + s.mail} className="ui-secondary"><IconLetter className="h-4 w-4" /> Prepare enquiry or application</Link>
          </div>
          <p className="mt-2 text-sm text-ink-soft">The letter is for when the portal cannot answer your question.</p>
          {s.guides?.length ? (
            <p className="mt-3 text-sm">Related guide: {s.guides.map((g, i) => <span key={g.href}>{i > 0 ? " · " : ""}<Link href={g.href} className="underline font-medium text-pine">{g.label}</Link></span>)}</p>
          ) : null}
          <p className="mt-3 text-sm text-ink-soft">Source checked {s.checked}: <a href={s.source} target="_blank" rel="noopener noreferrer" className="underline">{s.institution}</a>. HowDoI is independent; the institution determines eligibility and approval.</p>
        </section>
      ))}
      <p className="mt-6 text-sm"><Link href="/tools/service-hubs" className="underline">Browse other hubs</Link> · <Link href="/request-guide" className="underline">Request a missing service</Link></p>
    </article>
  );
}
