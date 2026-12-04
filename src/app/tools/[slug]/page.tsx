import { notFound } from "next/navigation"; import Link from "next/link"; import type { Metadata } from "next";
import { CALCULATORS } from "@/lib/everyday-calculators";
import { EverydayCalculator } from "@/components/everyday-calculator";
import { TemplateForm } from "@/components/letter-engine";
import { TEMPLATES, blankTemplateText, templateBySlug } from "@/lib/templates";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareRow } from "@/components/share";
import { TranslateLinks } from "@/components/language";
export function generateStaticParams() { return [...TEMPLATES,...CALCULATORS].map((t) => ({ slug: t.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const calc = CALCULATORS.find(d=>d.slug===slug); if(calc) return {title:calc.title,description:calc.desc}; const t = templateBySlug(slug);
  return { title: t ? t.title : "Tool not found", description: t ? `${t.title} — a free HowDoI tool. The letter is created on your device; nothing you type is sent to us.` : undefined,
    openGraph: t ? { title: t.title, description: "A free HowDoI tool — created on your device, nothing sent to us.", type: "website", url: `/tools/${t.slug}`, siteName: "HowDoI", locale: "en_NG", images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: `HowDoI — ${t.title}` }] } : undefined,
    twitter: t ? { card: "summary_large_image", title: t.title, images: ["/brand/og.png"] } : undefined };
}
export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const calc = CALCULATORS.find(d=>d.slug===slug); if(calc) return <div className="ui-page"><div className="ui-page-header"><Breadcrumbs items={[{label:"Home",href:"/"},{label:"Free tools",href:"/tools"},{label:calc.title}]}/><h1 className="ui-page-title">{calc.title}</h1><p className="ui-page-description">{calc.desc}</p></div><EverydayCalculator slug={slug}/><ShareRow title={calc.title} path={"/tools/"+slug}/></div>; const t = templateBySlug(slug); if (!t) notFound();
  return (<div className="ui-page"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }, { label: t.title }]} /><h1 className="ui-page-title">{t.title}</h1>
  <p className="mt-2">A few answers in, a complete letter out — created on your device, without AI. This is a general template, not an official form.</p>
  {t.guideSlug ? <p className="mt-2">Read the steps first in the <Link className="underline font-semibold" href={`/guides/${t.guideSlug}`}>{t.guideLabel}</Link>.</p> : null}
  <p className="mt-3 text-sm"><Link href="/tools/dynamic-letter-studio" className="underline">Different issue? Explore the smart letter and email studio.</Link></p><div className="mt-6"><TemplateForm slug={t.slug} /></div>
  <details className="mt-10 rounded-md border border-line bg-white p-5">
    <summary className="touch cursor-pointer font-semibold">No JavaScript? Copy this blank template and fill it in by hand</summary>
    <p className="mt-2 text-sm text-ink-soft">This blank version is honestly just a form to copy — the automatic letter above needs JavaScript, this one does not.</p>
    <pre className="mt-3 whitespace-pre-wrap font-serif text-[0.95rem]">{blankTemplateText(t)}</pre>
  </details>
  <ShareRow title={t.title} path={`/tools/${t.slug}`} />
  <TranslateLinks path={`/tools/${t.slug}`} /></div>);
}
