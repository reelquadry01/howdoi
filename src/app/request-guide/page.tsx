import type { Metadata } from "next"; import { RequestGuideForm } from "@/components/client";
export const metadata: Metadata = { title: "Request a guide", robots: { index: false } };
export default function RequestGuide() { return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Request a guide</h1>
<p className="mt-2 text-ink-soft">Tell us what you need to do and we will research it against official sources. A request is not a promise — a guide is published only after human review.</p>
<RequestGuideForm /></div>); }
