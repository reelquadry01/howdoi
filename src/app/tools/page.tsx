import Link from "next/link"; import type { Metadata } from "next"; import { IconLetter } from "@/components/icons";
export const metadata: Metadata = { title: "Free tools" };
const TOOLS = [
  { slug: "failed-transfer-letter", title: "Failed bank transfer complaint letter", desc: "Create a letter on your device and send it through your bank's own channel.", live: true },
  { slug: "electricity-billing-letter", title: "Electricity billing dispute letter", desc: "Draft template — dispute an estimated or wrong bill with your DisCo, on your device.", live: true },
  { slug: "telecom-complaint-letter", title: "Telecommunications complaint letter", desc: "Draft template — data deductions, unwanted subscriptions, poor service; provider first, NCC escalation paragraph when you already complained.", live: true },
  { slug: "unauthorised-debit-letter", title: "Unauthorised debit notification", desc: "Draft template — also call or visit your bank's official channel immediately; do not rely on a letter alone.", live: true },
  { slug: "consumer-refund-letter", title: "Consumer refund request letter", desc: "Draft template — defective, undelivered or misdescribed purchases.", live: true },
  { slug: "general-request-letter", title: "General request letter", desc: "Draft template — a plain formal letter to any office or organisation.", live: true },
];
export default function ToolsPage() { return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Free tools</h1>
<p className="mt-2 text-ink-soft">Tools run on your device. HowDoI never submits anything to a bank or agency for you.</p>
<ul className="mt-6 space-y-3">{TOOLS.map((t) => <li key={t.slug} className="rounded-md border border-line bg-white p-5">
<h2 className="font-serif text-xl font-bold"><IconLetter className="mr-2 inline h-6 w-6 align-[-0.25em] text-pine" />{t.live ? <Link className="underline" href={`/tools/${t.slug}`}>{t.title}</Link> : t.title}</h2>
<p className="mt-1 text-ink-soft">{t.desc}</p>{!t.live ? <p className="mt-2 text-sm font-medium">Not available yet — no button, because it does not work yet.</p> : null}</li>)}</ul></div>); }
