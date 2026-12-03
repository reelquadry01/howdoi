import { notFound } from "next/navigation"; import { CATEGORIES, GUIDES } from "@/lib/data"; import { GuideCard, EmptyState } from "@/components/ui";
export function generateStaticParams() { return CATEGORIES.map((c) => ({ slug: c.slug })); }
export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const cat = CATEGORIES.find((c) => c.slug === slug); if (!cat) notFound();
  const guides = GUIDES.filter((g) => g.categorySlug === slug);
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">{cat.title}</h1><p className="mt-2 text-ink-soft">{cat.description}</p>
  <div className="mt-6 space-y-4">{guides.length ? guides.map((g) => <GuideCard key={g.slug} slug={g.slug} title={g.title} summary={g.summary} badge={g.status} />) : <EmptyState title="No guides here yet">Guides are added only after source review.</EmptyState>}</div></div>); }
