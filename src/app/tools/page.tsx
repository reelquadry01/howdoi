import Link from "next/link"; import type { Metadata } from "next";
export const metadata: Metadata = { title: "Free tools" };
const TOOLS = [
  { slug: "failed-transfer-letter", title: "Failed bank transfer complaint letter", desc: "Create a letter on your device and send it through your bank's own channel.", live: true },
  { slug: "unauthorised-debit-letter", title: "Unauthorised debit notification", desc: "Planned — use your bank's urgent official channel today; do not wait for this tool.", live: false },
  { slug: "telecom-complaint-letter", title: "Telecommunications complaint letter", desc: "Planned — see the NCC sources in the official links directory.", live: false },
  { slug: "consumer-refund-letter", title: "Consumer refund request letter", desc: "Planned — see the FCCPC sources in the official links directory.", live: false },
  { slug: "general-request-letter", title: "General request letter", desc: "Planned.", live: false },
];
export default function ToolsPage() { return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Free tools</h1>
<p className="mt-2 text-ink-soft">Tools run on your device. HowDoI never submits anything to a bank or agency for you.</p>
<ul className="mt-6 space-y-3">{TOOLS.map((t) => <li key={t.slug} className="rounded-md border border-line bg-white p-5">
<h2 className="font-serif text-xl font-bold">{t.live ? <Link className="underline" href={`/tools/${t.slug}`}>{t.title}</Link> : t.title}</h2>
<p className="mt-1 text-ink-soft">{t.desc}</p>{!t.live ? <p className="mt-2 text-sm font-medium">Not available yet — no button, because it does not work yet.</p> : null}</li>)}</ul></div>); }
