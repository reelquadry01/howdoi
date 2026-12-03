import { notFound } from "next/navigation";
import type { Metadata } from "next"; import { LIFE_EVENTS, guideBySlug } from "@/lib/data"; import { GuideCard } from "@/components/ui";
export function generateStaticParams() { return LIFE_EVENTS.map((e) => ({ slug: e.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const ev = LIFE_EVENTS.find((e) => e.slug === slug); if (!ev) return {};
  return { title: ev.title, description: ev.description, alternates: { canonical: `/life-events/${ev.slug}` } };
}
export default async function LifeEventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const ev = LIFE_EVENTS.find((e) => e.slug === slug); if (!ev) notFound();
  const guides = ev.guideSlugs.map((s) => guideBySlug(s)!).filter(Boolean);
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">{ev.title}</h1><p className="mt-2 text-ink-soft">{ev.description}</p>
  <div className="mt-6 space-y-4">{guides.map((g) => <GuideCard key={g.slug} slug={g.slug} title={g.title} summary={g.summary} badge={g.status} headingLevel={2} />)}</div></div>); }
