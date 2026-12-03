import type { Metadata } from "next"; import { InfoPage } from "@/components/info";
export const metadata: Metadata = { title: "Corrections" };
export default function Page() { return (<InfoPage title="Corrections">
<p>If a guide is wrong, outdated or links to the wrong place, use the feedback controls at the bottom of that guide. Reports go to a moderation queue for a human editor.</p>
<h2 className="font-serif text-xl font-bold">Correction log</h2>
<p>No corrections have been recorded yet. This test build has one test guide (version 1, 3 December 2026) whose sources are research anchors awaiting human review — that status is shown on the guide itself, not hidden here.</p>
<p>When a dangerous error is found, the affected guide or step is withdrawn first and explained here afterwards.</p>
</InfoPage>); }
