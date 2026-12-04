import { notFound } from "next/navigation"; import Link from "next/link";
import type { Metadata } from "next";
import { INSTITUTION_GROUPS_TAXONOMY, institutionBySlug, sectionBySlug, subSectionBySlug, guidesInSubSection } from "@/lib/taxonomy";
import { guideBySlug } from "@/lib/data";
import { contactByInstitutionName } from "@/lib/contacts";
import { GuideCard, EmptyState } from "@/components/ui";
import { Breadcrumbs } from "@/components/breadcrumbs";
export function generateStaticParams() { return INSTITUTION_GROUPS_TAXONOMY.flatMap((g) => g.institutions.map((i) => ({ slug: i.slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const inst = institutionBySlug(slug); if (!inst) return {};
  return { title: inst.name, alternates: { canonical: `/institutions/${inst.slug}` } };
}
export default async function InstitutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const inst = institutionBySlug(slug); if (!inst) notFound();
  const contact = contactByInstitutionName(inst.name);
  const group = inst.group; const section = sectionBySlug(group.sectionSlug);
  const specific = inst.guideSlugs.map((s) => guideBySlug(s)!).filter(Boolean);
  const general = group.subSectionSlug ? guidesInSubSection(group.subSectionSlug) : [];
  return (<div className="reading">
  <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Institutions", href: "/institutions" }, { label: section?.title ?? group.title, href: `/topics/${group.sectionSlug}` }, { label: inst.name }]} />
  <h1 className="mt-2 font-serif text-4xl font-bold">{inst.name}</h1>
  <p className="mt-2 text-ink-soft">{group.note}</p>
  <section aria-labelledby="spec-h" className="mt-6"><h2 id="spec-h" className="font-serif text-xl font-bold">Guides for {inst.name}</h2>
  {specific.length ? <div className="mt-3 space-y-4">{specific.map((g) => <GuideCard key={g.slug} slug={g.slug} title={g.title} summary={g.summary} badge={g.status} headingLevel={3} />)}</div>
  : <div className="mt-3"><EmptyState title={`No ${inst.name}-specific guide yet`}>Guides written for one institution appear here. The general guides below apply to every {group.title === "Networks" ? "network" : group.title === "Banks" ? "bank" : "provider"}.</EmptyState></div>}</section>
  {general.length ? (<section aria-labelledby="gen-h" className="mt-8"><h2 id="gen-h" className="font-serif text-xl font-bold">General guides that apply</h2>
  <p className="mt-1 text-sm text-ink-soft">From {section?.title} — {subSectionBySlug(group.subSectionSlug ?? "")?.title}:</p>
  <div className="mt-3 space-y-4">{general.map((g) => <GuideCard key={g.slug} slug={g.slug} title={g.title} summary={g.summary} badge={g.status} headingLevel={3} />)}</div></section>) : null}
  <section aria-labelledby="contact-h" className="mt-8"><h2 id="contact-h" className="font-serif text-xl font-bold">Complaint contacts</h2>
  <p className="mt-1"><Link className="underline font-semibold" href={contact?`/complaint-contacts#contact-${contact.id}`:"/complaint-contacts"}>Find complaint contact options for {inst.name}</Link>.</p></section>
  </div>);
}
