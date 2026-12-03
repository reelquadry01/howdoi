import { notFound } from "next/navigation";
import { guideBySlug, GUIDES } from "@/lib/data";
export function generateStaticParams() { return GUIDES.map((g) => ({ slug: g.slug })); }
export default async function HistoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = guideBySlug(slug); if (!g) notFound();
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Change history — {g.title}</h1>
  <p className="mt-2 text-ink-soft">Public changes only. Private editorial notes are never shown here.</p>
  {g.history.length ? <ol className="mt-5 space-y-3">{g.history.map((h) => <li key={h.date} className="rounded-md border border-line bg-white p-4"><p className="font-semibold">{h.date}</p><p>{h.note}</p></li>)}</ol>
  : <p className="mt-5">No public versions yet — this guide has not been published.</p>}</div>);
}
