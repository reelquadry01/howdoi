import { notFound } from "next/navigation";
import type { Metadata } from "next"; import { LIFE_EVENTS, guideBySlug } from "@/lib/data"; import { GuideCard } from "@/components/ui"; import { sectionPathLabel, sectionOfGuide } from "@/lib/taxonomy"; import Link from "next/link";
export function generateStaticParams() { return LIFE_EVENTS.map((e) => ({ slug: e.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const ev = LIFE_EVENTS.find((e) => e.slug === slug); if (!ev) return {};
  return { title: ev.title, description: ev.description, alternates: { canonical: `/life-events/${ev.slug}` } };
}
export default async function LifeEventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const ev = LIFE_EVENTS.find((e) => e.slug === slug); if (!ev) notFound();
  const guides = ev.guideSlugs.map((s) => guideBySlug(s)!).filter(Boolean);
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">{ev.title}</h1><p className="mt-2 text-ink-soft">{ev.description}</p>
  <div className="mt-6 space-y-4">{guides.map((g) => (<div key={g.slug}><GuideCard slug={g.slug} title={g.title} summary={g.summary} badge={g.status} headingLevel={2} />
  {sectionPathLabel(g.slug) ? <p className="mt-1 text-sm text-ink-soft">In the topics breakdown: <Link className="underline font-semibold" href={`/topics/${sectionOfGuide(g.slug)?.slug}`}>{sectionPathLabel(g.slug)}</Link></p> : null}</div>))}</div>
  <p className="mt-6 text-sm text-ink-soft">Life events link into the topics breakdown — the guides themselves live there, in exactly one place each.</p></div>); }
