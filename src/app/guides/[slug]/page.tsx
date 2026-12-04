import { Fragment } from "react";
import { ServiceGuidePage } from "@/components/service-guide-page";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { guideBySlug, retiredGuideTarget, sourceByCode, GUIDES, CATEGORIES } from "@/lib/data";
import { FactsStrip, SourcePanel, StatusLabel, StillStuck, Warning, YouWillNeed } from "@/components/ui";
import { ConfirmYourselfBox, VerificationNote } from "@/components/verification";
import { getLinkVerification } from "@/lib/verification";
import { GuideParcel, GuideSteps, NeedChecklist, type StepView } from "@/components/guide-experience";
import { WhatsAppShareCard } from "@/components/blend";
import { ComplaintContactNote } from "@/components/complaint-contact-note";
import { contactByInstitutionName } from "@/lib/contacts";
import { Feedback, SaveGuideButton } from "@/components/client";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareRow } from "@/components/share";
import { TranslateLinks } from "@/components/language";
import { RequirementsBlock } from "@/components/requirements";
import { EscalationLadder } from "@/components/escalation-ladder";
import { letterToolForGuide, relatedProblemsFor } from "@/lib/smart-search";
import { requirementsCount } from "@/lib/data";
export function generateStaticParams() { return GUIDES.map((g) => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const g = guideBySlug(slug); if (!g) return {};
  return { title: g.title, description: g.summary.slice(0, 155), alternates: { canonical: `/guides/${g.slug}` }, robots: { index: g.status === "service-guide" },
    openGraph: g.status === "published-test" ? { title: g.title, description: g.summary.slice(0, 200), type: "article", url: `/guides/${g.slug}`, siteName: "HowDoI", locale: "en_NG", images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: `HowDoI — ${g.title}` }] } : undefined,
    twitter: g.status === "published-test" ? { card: "summary_large_image", title: g.title, description: g.summary.slice(0, 200), images: ["/brand/og.png"] } : undefined };
}
export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = guideBySlug(slug);
  if (!g) { const target = retiredGuideTarget(slug); if (target) redirect(`/guides/${target}`); notFound(); }
  const sources = [...new Set(g.claims.flatMap((c) => c.sourceCodes))].map((c) => sourceByCode(c)!).filter(Boolean);
  if (g.status === "service-guide") return <ServiceGuidePage guide={g} sources={sources}/>;
  const claimById = new Map(g.claims.map((c) => [c.id, c]));
  if (g.status !== "published-test") return (<div className="reading"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: CATEGORIES.find((c) => c.slug === g.categorySlug)?.title ?? "Topics", href: `/topics/${g.categorySlug}` }, { label: g.title }]} /><p><StatusLabel status={g.status} /></p>
    <h1 className="mt-3 font-serif text-3xl font-bold">{g.title}</h1><p className="mt-3">{g.summary}</p>
    <p className="mt-4">The full step-by-step guide is still being checked, so it is not published yet. Below is the short answer from official sources we have already retrieved — with the sources, so you can check everything yourself.</p>
    {g.stubPoints?.length ? (<section aria-labelledby="stub-facts-h" className="mt-6 rounded-md border border-line bg-white p-5">
      <h2 id="stub-facts-h" className="font-serif text-xl font-bold">What the official sources say</h2>
      <ul className="mt-3 space-y-3">{g.stubPoints.map((p) => { const claim = claimById.get(p.claimId); const pubs = [...new Set((claim?.sourceCodes ?? []).map((c) => sourceByCode(c)?.publisher).filter(Boolean))]; return (
        <li key={p.claimId}><p>{p.text}</p>{pubs.length ? <p className="mt-1 text-sm text-ink-soft">Source: {pubs.join("; ")}</p> : null}</li>); })}</ul>
    </section>) : null}
    {g.youWillNeed?.length ? <YouWillNeed items={g.youWillNeed} cost={g.costOfficial} duration={g.durationText} /> : null}
    <RequirementsBlock guide={g} />
    {g.scamWarning ? <div className="mt-8"><Warning>{g.scamWarning}</Warning></div> : null}
    <SourcePanel sources={sources} />
    {relatedProblemsFor(g).length ? (<section aria-labelledby="rel-stub-h" className="mt-10"><h2 id="rel-stub-h" className="font-serif text-xl font-bold">Related problems</h2>
      <ul className="mt-2 space-y-1">{relatedProblemsFor(g).map((r) => (<li key={r.slug}><Link className="touch inline-flex items-center underline font-semibold" href={`/guides/${r.slug}`}>{r.title}</Link>{r.status === "draft" || r.status === "preview" ? <span className="text-ink-soft"> (in preparation)</span> : null}</li>))}</ul></section>) : null}
    <StillStuck escalationText="Still stuck? This guide is not ready yet, so we cannot give you steps or an escalation route we have not checked. For now, go straight to the official sources listed above — and check each link carefully before you use it." /></div>);
  // Interactive experience data: per-step Evidence Lines (Concept B) built
  // from the step's claims — publisher · official domain · checked date ·
  // status in words. Server-rendered into the client component's first
  // paint, so the full guide (steps + evidence) is complete without JS.
  const verdictWords: Record<string, string> = {
    genuine_verified: "", unverified: "Use official website directly",
    fake_or_suspicious: "link flagged — do not use", broken: "link broken",
  };
  const stepViews: StepView[] = g.steps.map((s) => {
    const seen = new Set<string>();
    const evidence: StepView["evidence"] = [];
    for (const claim of s.claimIds.map((id) => claimById.get(id)!).filter(Boolean)) {
      for (const code of claim.sourceCodes) {
        if (seen.has(code)) continue; seen.add(code);
        const src = sourceByCode(code); if (!src) continue;
        const v = getLinkVerification(src);
        evidence.push({
          publisher: src.publisher, domain: src.domain, url: v.verdict === "genuine_verified" ? src.url : "",
          status: claim.evidenceStatus === "conflict" ? "Conflicting evidence" : verdictWords[v.verdict] ?? "",
          checked: v.lastChecked,
        });
      }
    }
    return { id: s.id, text: s.text, evidence };
  });
  const stepExtras: (React.ReactNode | null)[] = g.steps.map((s) => {
    if (s.id === "generate-letter") return <p key={s.id} className="no-print mt-3"><Link className="touch inline-flex items-center rounded-md border border-pine px-4 font-semibold text-pine" href="/tools/failed-transfer-letter">Open the letter generator</Link></p>;
    if (s.id === "open-portal") return <Fragment key={s.id}><p className="no-print mt-3"><a className="touch inline-flex max-w-full items-center whitespace-normal text-left leading-snug [overflow-wrap:anywhere] rounded-md bg-pine px-4 font-semibold text-white" href={sourceByCode("NG-CBN-01")!.url} target="_blank" rel="noopener noreferrer">Read CBN complaint guidance</a></p>{sourceByCode("NG-CBN-01") ? <VerificationNote source={sourceByCode("NG-CBN-01")!} /> : null}</Fragment>;
    return null;
  });
  const lastChecked = sources.map((s) => getLinkVerification(s).lastChecked).filter(Boolean).sort().at(-1)
    ?? g.history.at(-1)?.date ?? g.retrievedAt ?? null;
  // "Still stuck" complaint contact, pulled from the contacts registry by
  // matching the escalation source's publisher — never hard-coded here.
  const escalationContact = sources.map((s) => contactByInstitutionName(s.publisher)).find(Boolean) ?? null;
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
        { "@type": "ListItem", position: 2, name: CATEGORIES.find((c) => c.slug === g.categorySlug)?.title ?? "Topics", item: `${base}/topics/${g.categorySlug}` },
        { "@type": "ListItem", position: 3, name: g.title, item: `${base}/guides/${g.slug}` },
      ] },
      { "@type": "Article", headline: g.title, description: g.summary, inLanguage: "en-NG", mainEntityOfPage: `${base}/guides/${g.slug}`,
        author: { "@type": "Organization", name: "HowDoI" }, publisher: { "@type": "Organization", name: "HowDoI" },
        ...(g.history.length ? { dateModified: g.history[g.history.length - 1].date } : {}) },
    ],
  };
  return (<article className="reading">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: CATEGORIES.find((c) => c.slug === g.categorySlug)?.title ?? "Topics", href: `/topics/${g.categorySlug}` }, { label: g.title }]} />
    {/* Concept B folio line: where this guide sits, in mono, before the title. */}
    <p className="folio">{CATEGORIES.find((c) => c.slug === g.categorySlug)?.title ?? "Guide"} · {g.jurisdiction} · Version {g.version}{lastChecked ? ` · Checked ${lastChecked}` : ""}</p>
    {/* One status pill only (panel M2 rework): the published-test label now
        carries both facts — steps checked against official sources, and not
        yet finally reviewed. The old second "needs review" pill doubled the
        warning without adding information. */}
    <p className="mt-3 flex flex-wrap gap-2"><StatusLabel status={g.status} /></p>
    {/* Concept C spot scene (failed-transfer guide): the two-state hanging
        parcel — hangs until every step is marked done, then lands (ADR-012). */}
    {g.slug === "failed-bank-transfer" ? (
      <GuideParcel slug={g.slug} version={g.version} stepIds={g.steps.map((s) => s.id)} />
    ) : null}
    <h1 className="mt-3 font-serif text-4xl font-bold leading-tight">{g.title}</h1>
    <p className="mt-3 text-lg">{g.summary}</p>
    <div className="no-print mt-5 flex flex-wrap gap-3">
      <a href="#steps" className="touch inline-flex items-center rounded-md bg-pine px-5 font-semibold text-white hover:bg-pine-dark">Start the step-by-step guide</a>
      <SaveGuideButton slug={g.slug} title={g.title} /></div>
    <FactsStrip cost={g.costOfficial} duration={g.durationText} needCount={g.requirements ? requirementsCount(g) : (g.youWillNeed?.length ?? 0)} lastChecked={lastChecked} />
    {/* One compact line for the facts not carried elsewhere: who the
        guide is for, its human-review state, and the change-history
        link. Jurisdiction, version and checked date live in the folio
        line above; cost/time in the facts strip. (Clarity pass
        2026-12-04: the old 4-cell grid restated all of them again.) */}
    <p className="mt-3 text-[0.95rem] text-ink-soft">Who it is for: {g.audience} · {g.humanReviewedAt ? `Human reviewed ${g.humanReviewedAt}` : "Independent review pending"} · <Link className="underline" href={`/guides/${g.slug}/history`}>Change history</Link></p>
    <NeedChecklist slug={g.slug} version={g.version} items={g.youWillNeed} />
    {/* Clarity pass 2026-12-04 (Emeka spot-check): when a guide has real
        sourced requirements they stay here, before the steps. When it
        has none, the "Requirements not confirmed" panel moves BELOW
        the steps — a panel whose whole message is "we have nothing to
        add" should not gate Step 1. The panel itself is unchanged and
        still on the page. */}
    {g.requirements ? <RequirementsBlock guide={g} /> : null}
    {sources[0] ? <ConfirmYourselfBox domain={sources[0].domain} authority={sources[0].publisher} /> : null}
    <GuideSteps slug={g.slug} version={g.version} steps={stepViews} extras={stepExtras}
      finish={<p className="mt-1">If it still does not work: <a className="font-semibold text-pine underline" href="#still-stuck">go to Still stuck?</a> below — the CBN escalation route, the complaint contact and the free letter tool are all there.</p>} />
    {g.requirements ? null : <RequirementsBlock guide={g} />}
    <section aria-labelledby="fail-h" className="mt-10"><h2 id="fail-h" className="font-serif text-2xl font-bold">If the normal path does not work</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">{g.failureAdvice.map((f) => <li key={f}>{f}</li>)}</ul></section>
    <div className="mt-8"><Warning>{g.scamWarning}</Warning></div>
    <div id="still-stuck" className="scroll-mt-6">
    <StillStuck
      escalationText="If your bank still does not sort it out, take your complaint to the Central Bank of Nigeria (CBN). Keep your bank's complaint tracking reference — you will need it."
      escalationHref={sourceByCode("NG-CBN-01")?.url}
      escalationLabel="Read CBN complaint guidance"
      letterHref={letterToolForGuide(g.slug)?.href}
      letterLabel={letterToolForGuide(g.slug)?.label}
      officialSource={sourceByCode("NG-CBN-01")}
    />
    {escalationContact ? <ComplaintContactNote contact={escalationContact} /> : null}
    <EscalationLadder guide={g} />
    </div>
    <section aria-labelledby="related-h" className="mt-10"><h2 id="related-h" className="font-serif text-xl font-bold">Related problems</h2>
      <p className="mt-1 text-ink-soft">Problems that often sit next to this one — the same journey, one step along.</p>
      <ul className="mt-2 space-y-1">{relatedProblemsFor(g).map((r) => (<li key={r.slug}><Link className="touch inline-flex items-center underline font-semibold" href={`/guides/${r.slug}`}>{r.title}</Link>{r.status === "draft" || r.status === "preview" ? <span className="text-ink-soft"> (in preparation)</span> : null}</li>))}
      <li><Link className="touch inline-flex items-center underline font-semibold" href="/topics/banking-money">Topic: Banking &amp; money</Link></li>
      <li><Link className="touch inline-flex items-center underline font-semibold" href="/life-events/dealing-with-a-financial-problem">Life event: Dealing with a financial problem</Link></li></ul></section>
    <ShareRow title={g.title} path={`/guides/${g.slug}`} text={`${g.title} — free, source-checked guide on HowDoI: what to do, step by step.`} />
    <TranslateLinks path={`/guides/${g.slug}`} />
    {g.slug === "failed-bank-transfer" ? <WhatsAppShareCard /> : null}
    <SourcePanel sources={sources} />
    <Feedback slug={g.slug} />
  </article>);
}
