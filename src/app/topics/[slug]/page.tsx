import { notFound } from "next/navigation"; import Link from "next/link";
import type { Metadata } from "next"; import { CATEGORIES, GUIDES, guideAudiences } from "@/lib/data"; import { GuideCard, EmptyState } from "@/components/ui";
import { guideCheckedDate } from "@/lib/dropdowns";
import { TopicGuideFilter } from "@/components/topic-guide-filter";
import { SECTIONS, CATEGORY_TO_SECTION, primarySubSectionOf, guidesInSubSection, subSectionCounts, sectionOfGuide, INSTITUTION_GROUPS_TAXONOMY } from "@/lib/taxonomy";
export function generateStaticParams() { return CATEGORIES.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const cat = CATEGORIES.find((c) => c.slug === slug); if (!cat) return {};
  return { title: cat.title, description: cat.description, alternates: { canonical: `/topics/${cat.slug}` } };
}
export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const cat = CATEGORIES.find((c) => c.slug === slug); if (!cat) notFound();
  const section = SECTIONS.find((s) => s.slug === CATEGORY_TO_SECTION[slug]);
  // Investing keeps its own topic URL but is a sub-section of Banking & Money.
  const subs = slug === "investing-basics" ? (section?.subSections.filter((x) => x.slug === "shares-brokers" || x.slug === "dividends") ?? [])
    : (section?.subSections ?? []);
  const crossFiled = GUIDES.filter((g) => g.categorySlug === slug && primarySubSectionOf(g) && !subs.some((x) => x.slug === primarySubSectionOf(g)));
  const groupsHere = INSTITUTION_GROUPS_TAXONOMY.filter((g) => g.sectionSlug === section?.slug && (slug !== "investing-basics" || g.slug === "registrars"));
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">{section && slug !== "investing-basics" ? section.title : cat.title}</h1><p className="mt-2 text-ink-soft">{cat.description}</p>
  {slug === "investing-basics" ? <p className="mt-1 text-sm text-ink-soft">Investing is a sub-section of <Link className="underline font-semibold" href="/topics/banking-money">Banking &amp; Money</Link> — this page is a shortcut into it.</p> : null}
  {slug === "identity-documents" ? <section className="ui-panel mt-5" aria-labelledby="affidavit-topic"><h2 id="affidavit-topic" className="font-serif text-2xl font-bold">Affidavits and sworn declarations</h2><p className="mt-2 text-ink-soft">Change of name, declaration of age, lost documents and other personal declarations.</p><Link className="ui-primary mt-3" href="/tools/affidavit">Find affidavit services</Link></section> : null}
  <TopicGuideFilter subsections={subs.map((s) => ({ slug: s.slug, title: s.title }))} />
  {subs.map((sub) => { const gs = guidesInSubSection(sub.slug); const c = subSectionCounts(sub.slug); return (
    <section key={sub.slug} id={sub.slug} aria-labelledby={`sub-${sub.slug}`} className="mt-8 scroll-mt-24">
      <h2 id={`sub-${sub.slug}`} className="font-serif text-2xl font-bold">{sub.title}</h2>
      <p className="mt-1 text-ink-soft">{sub.description}</p>
      <p className="mt-1 text-sm text-ink-soft">{c.total} guide{c.total === 1 ? "" : "s"}{c.draft ? ` (${c.draft} in draft — shown for review, not published)` : ""}</p>
      <div className="mt-4 space-y-4">{gs.length ? gs.map((g, i) => (<div key={g.slug} data-topic-guide="" data-audiences={guideAudiences(g).join(" ")} data-title={g.title} data-checked={guideCheckedDate(g) ?? ""} data-idx={i}><GuideCard slug={g.slug} title={g.title} summary={g.summary} badge={g.status} headingLevel={3} /></div>))
        : <EmptyState title="No guides here yet">Guides are added only after source review. <Link className="underline font-semibold" href="/request-guide">Request this guide</Link>.</EmptyState>}</div>
    </section>); })}
  {crossFiled.length ? (<section aria-labelledby="cross-h" className="mt-8"><h2 id="cross-h" className="font-serif text-xl font-bold">Filed under another section</h2>
  <ul className="mt-2 space-y-2">{crossFiled.map((g) => (<li key={g.slug}><Link className="underline font-semibold" href={`/guides/${g.slug}`}>{g.title}</Link> <span className="text-sm text-ink-soft">— lives in {sectionOfGuide(g.slug)?.title}; linked here so nothing is lost.</span></li>))}</ul></section>) : null}
  {groupsHere.map((g) => (<section key={g.slug} aria-labelledby={`grp-${g.slug}`} className="mt-8"><h2 id={`grp-${g.slug}`} className="font-serif text-2xl font-bold">By {g.title.toLowerCase()}</h2>
  <p className="mt-1 text-ink-soft">{g.note}</p>
  <ul className="mt-3 grid gap-2 sm:grid-cols-2">{g.institutions.map((i) => (<li key={i.slug} className="rounded-md border border-line bg-white p-3"><Link className="touch font-semibold text-pine underline" href={`/institutions/${i.slug}`}>{i.name}</Link></li>))}</ul></section>))}
  </div>); }
