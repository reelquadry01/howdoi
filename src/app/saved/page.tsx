import type { Metadata } from "next"; import { SavedList } from "@/components/client";
export const metadata: Metadata = { title: "Saved guides", robots: { index: false } };
export default function SavedPage() { return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Saved on this device</h1>
<p className="mt-2 text-ink-soft">Saved guides and checklist progress live only in this browser. Nothing is uploaded, and no account is needed.</p>
<div className="mt-6"><SavedList /></div><p className="mt-6"><a className="font-semibold underline" href="/tools/complaint-centre">Manage or clear saved complaint cases</a></p></div>); }
