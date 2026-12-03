import Link from "next/link"; import type { Metadata } from "next"; import { LIFE_EVENTS } from "@/lib/data";
export const metadata: Metadata = { title: "Life events" };
export default function LifeEventsPage() { return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Life events</h1>
<p className="mt-2 text-ink-soft">Start from what is happening in your life, not from an agency name.</p>
<ul className="mt-6 space-y-3">{LIFE_EVENTS.map((e) => <li key={e.slug} className="rounded-md border border-line bg-white p-5"><Link className="touch inline-flex font-serif text-xl font-bold text-pine underline" href={`/life-events/${e.slug}`}>{e.title}</Link><p className="mt-1 text-ink-soft">{e.description}</p></li>)}</ul></div>); }
