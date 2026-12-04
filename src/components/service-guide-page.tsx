import Link from "next/link";
import type { Guide, SourceRec } from "@/lib/data";
import { SERVICE_MARKS } from "@/lib/service-guides";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CategoryIcon, IconArrow, IconChecklist, IconLink, IconShieldCheck, IconWarning } from "@/components/icons";
import { GuideSteps, NeedChecklist, type StepView } from "@/components/guide-experience";
import { SaveGuideButton, Feedback } from "@/components/client";
import { ShareRow } from "@/components/share";
import { isGenuineVerified } from "@/lib/verification";
import { sourcePublicNote } from "@/lib/public-notes";

const fmtDate = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z")) : null;

/**
 * Service-guide page (ADR-015 tier). Trust is carried by a visible strip
 * directly under the title — what this guide is, whose published process
 * it follows, when the information was checked, and whether the source
 * link itself is verified genuine — never by small print. Steps carry no
 * per-step source lines: the guide has one source, shown once, honestly,
 * in the Sources panel (testing panel PR #2, majors 1–2).
 */
export function ServiceGuidePage({ guide: g, sources }: { guide: Guide; sources: SourceRec[] }) {
  const source = sources[0];
  const verified = source ? isGenuineVerified(source) : false;
  const checked = fmtDate(g.retrievedAt) ?? fmtDate(source?.lastCheckedAt ?? null);
  const steps: StepView[] = g.steps.map((s) => ({ id: s.id, text: s.text, evidence: [] }));
  return (
    <article className="service-guide">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Topics", href: "/topics" }, { label: g.title }]} />
      <header className="service-guide-hero">
        <p className="service-guide-kicker"><CategoryIcon slug={g.categorySlug} className="h-6 w-6" /> {g.jurisdiction}</p>
        <h1>{g.title}</h1>
        <p className="service-guide-summary">{g.summary}</p>
        <div className="mt-4 rounded-md border border-pine/40 bg-mint-soft p-4 text-[0.95rem]" role="note" aria-label="About this service guide">
          <p className="flex items-start gap-2">
            <IconShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-pine" />
            <span>
              <strong>Service guide.</strong>{" "}
              {source ? <>The steps follow the process published by <strong>{source.publisher}</strong>. </> : null}
              {checked ? <>Information checked {checked}. </> : null}
              Service guides are published from the institution&rsquo;s own published process; they are not independently reviewed. If anything looks wrong, tell us below.
            </span>
          </p>
          {source ? (
            verified ? (
              <p className="mt-2 flex items-start gap-2">
                <IconShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-pine" />
                <span><strong>Link verified genuine.</strong> We confirmed {source.domain} against a second official page{checked ? ` on ${checked}` : ""}.</span>
              </p>
            ) : (
              <p className="mt-2 flex items-start gap-2 rounded-sm border border-amber-warn/50 bg-amber-bg p-2">
                <IconWarning className="mt-0.5 h-5 w-5 shrink-0" />
                <span><strong>Link not yet independently verified.</strong> This page is on the institution&rsquo;s own domain, but we have not yet confirmed it from a second official page. Check the address carefully before entering personal details: <strong>{source.domain}</strong>.</span>
              </p>
            )
          ) : null}
        </div>
        <div className="service-guide-jump no-print">
          <a href="#steps" className="ui-primary">Start guide <IconArrow className="h-4 w-4" /></a>
          <SaveGuideButton slug={g.slug} title={g.title} />
          <a href="#official-service" className="underline text-pine">Official service</a>
        </div>
      </header>
      <div className="service-guide-layout">
        <div className="min-w-0">
          <NeedChecklist slug={g.slug} version={g.version} items={g.youWillNeed} />
          <GuideSteps slug={g.slug} version={g.version} steps={steps} />
          <section className="ui-panel mt-6">
            <h2 className="font-serif text-2xl font-bold">If you need help</h2>
            <ul className="mt-3 space-y-2">{g.failureAdvice.map((t) => <li key={t}>{t}</li>)}</ul>
            <Link href={g.slug === "get-an-affidavit" ? "/tools/affidavit" : "/tools/dynamic-letter-studio"} className="ui-secondary mt-4">{g.slug === "get-an-affidavit" ? "Find other affidavit services" : "Write an enquiry"}</Link>
          </section>
          <section className="mt-6 ui-note">
            <h2 className="flex items-center gap-2 font-semibold"><IconShieldCheck className="h-5 w-5" />Stay safe</h2>
            <p className="mt-2">{g.scamWarning}</p>
          </section>
          <ShareRow title={g.title} path={"/guides/" + g.slug} />
          <Feedback slug={g.slug} />
        </div>
        <aside className="service-guide-aside">
          <section id="official-service" className="ui-panel scroll-mt-24">
            <h2>{verified ? "Official service" : "Service link"}</h2>
            {source ? (
              <>
                <div className="mt-3">
                  {verified && SERVICE_MARKS[source.registryCode] === "MFA"
                    ? <img className="service-guide-logo" src="https://foreignaffairs.gov.ng/images/Logo_OnWhite.png" alt="Ministry of Foreign Affairs" width={220} height={51} loading="lazy" referrerPolicy="no-referrer" />
                    : null}
                  <div className="service-guide-authority">
                    <span aria-hidden="true" className="service-guide-mark">{SERVICE_MARKS[source.registryCode] ?? "NG"}</span>
                    <p className="font-semibold text-sm">{source.publisher}</p>
                  </div>
                </div>
                <a className="ui-primary mt-4 w-full" href={source.url} target="_blank" rel="noopener noreferrer">
                  {verified ? "Open official service" : "Open the service page"} <IconArrow className="h-4 w-4" />
                </a>
                <p className="mt-2 text-sm text-ink-soft">{source.domain}</p>
                {verified
                  ? <p className="mt-2 text-sm"><span className="inline-flex items-center gap-1 font-medium text-pine"><IconShieldCheck className="h-4 w-4" /> Verified genuine</span></p>
                  : <p className="mt-2 flex items-start gap-2 text-sm"><IconWarning className="mt-0.5 h-4 w-4 shrink-0" /><span>Not yet independently verified — check the address carefully before entering personal details.</span></p>}
              </>
            ) : <p className="mt-2 text-sm">Contact the issuing organisation directly.</p>}
          </section>
          <section className="ui-panel">
            <h2 className="flex items-center gap-2"><IconChecklist className="h-5 w-5 text-pine" /> At a glance</h2>
            <dl className="mt-3">
              <dt>Location</dt><dd>{g.jurisdiction}</dd>
              <dt>Cost</dt><dd>{g.costOfficial ?? "The institution does not publish this fee online — it is confirmed when you use the service."}</dd>
              <dt>Processing time</dt><dd>{g.durationText ?? "The institution does not publish a processing time for this service."}</dd>
              <dt>Information checked</dt><dd>{checked ?? "Not recorded"}</dd>
            </dl>
          </section>
          <section className="ui-panel">
            <h2 className="flex items-center gap-2"><IconLink className="h-5 w-5 text-pine" /> Source for this guide</h2>
            <ul className="mt-3 space-y-3">
              {sources.map((s) => {
                const note = sourcePublicNote(s);
                return (
                  <li key={s.registryCode} className="text-sm">
                    {isGenuineVerified(s)
                      ? <a className="font-semibold underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
                      : <span className="font-semibold">{s.title}</span>}
                    <p className="text-sm text-ink-soft">{s.publisher}</p>
                    {note ? <p className="mt-1 text-sm text-ink-soft">{note}</p> : null}
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-sm text-ink-soft">Independent HowDoI service navigation based on official information. Not an official application or professional approval. <Link href="/methodology" className="underline">Our methodology</Link>.</p>
          </section>
        </aside>
      </div>
    </article>
  );
}
