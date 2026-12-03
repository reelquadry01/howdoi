import Link from "next/link"; import type { Metadata } from "next"; import { CATEGORIES, GUIDES } from "@/lib/data";
export const metadata: Metadata = { title: "Topics" };
export default function TopicsPage() { return (<div><h1 className="font-serif text-3xl font-bold">Topics</h1>
<div className="mt-6 grid gap-4 sm:grid-cols-2">{CATEGORIES.map((c) => (<section key={c.slug} className="rounded-md border border-line bg-white p-5">
<h2 className="font-serif text-xl font-bold"><Link className="underline" href={`/topics/${c.slug}`}>{c.title}</Link></h2><p className="mt-1 text-ink-soft">{c.description}</p>
<p className="mt-2 text-sm">{GUIDES.filter((g) => g.categorySlug === c.slug && g.status === "published-test").length} published test guide(s)</p></section>))}</div></div>); }
