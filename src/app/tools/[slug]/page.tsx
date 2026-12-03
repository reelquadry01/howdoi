import { notFound } from "next/navigation"; import Link from "next/link"; import type { Metadata } from "next";
import { TemplateForm } from "@/components/letter-engine";
import { TEMPLATES, blankTemplateText, templateBySlug } from "@/lib/templates";
export function generateStaticParams() { return TEMPLATES.map((t) => ({ slug: t.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const t = templateBySlug(slug);
  return { title: t ? t.title : "Tool not found", robots: { index: false } };
}
export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const t = templateBySlug(slug); if (!t) notFound();
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">{t.title}</h1>
  <p className="mt-2">A few answers in, a complete letter out — created on your device, without AI. This is a general template, not an official form.</p>
  {t.guideSlug ? <p className="mt-2">Read the steps first in the <Link className="underline font-semibold" href={`/guides/${t.guideSlug}`}>{t.guideLabel}</Link>.</p> : null}
  <div className="mt-6"><TemplateForm slug={t.slug} /></div>
  <details className="mt-10 rounded-md border border-line bg-white p-5">
    <summary className="touch cursor-pointer font-semibold">No JavaScript? Copy this blank template and fill it in by hand</summary>
    <p className="mt-2 text-sm text-ink-soft">This blank version is honestly just a form to copy — the automatic letter above needs JavaScript, this one does not.</p>
    <pre className="mt-3 whitespace-pre-wrap font-serif text-[0.95rem]">{blankTemplateText(t)}</pre>
  </details></div>);
}
