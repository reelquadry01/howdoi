import type { Metadata } from "next"; import { InfoPage } from "@/components/info";
export const metadata: Metadata = { title: "Privacy" };
export default function Page() { return (<InfoPage title="Privacy — in plain language">
<p><strong>You do not need an account</strong> to read guides, use checklists or create letters.</p>
<p><strong>On your device only:</strong> saved guides, checklist ticks and anything you type into a letter stay in your browser. Letter contents are never sent to HowDoI and are not saved automatically. You can clear everything on the <a className="underline" href="/saved">Saved page</a>.</p>
<p><strong>What we do receive:</strong> only what you choose to send — feedback and guide requests. Before storage, we automatically remove account-number, phone, email and ID-number-like patterns. Never include PINs, OTPs, passwords, or your NIN/BVN in any message to us; we never ask for them.</p>
<p><strong>What we do not do:</strong> no sale of personal data, no session-replay or advertising trackers, and no third-party trackers on letter/tool pages.</p>
<p>This page describes this test build&apos;s actual data flows. A full Nigeria Data Protection Act assessment with qualified advice is required before any public launch; this page is not a claim of legal compliance.</p>
</InfoPage>); }
