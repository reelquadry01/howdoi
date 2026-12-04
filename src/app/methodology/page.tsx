import type { Metadata } from "next"; import { InfoPage } from "@/components/info";
export const metadata: Metadata = { title: "Methodology & sources" };
export default function Page() { return (<InfoPage title="Methodology & sources">
<p>Every claim that affects what you do — a requirement, fee, deadline, contact or procedure — must be linked to an exact source: a law, regulator, agency or the provider&apos;s own published procedure.</p>
<p>We separate four different things and show them separately: a link was checked, the content was retrieved, a human reviewed it, and it is currently applicable. A working link is not proof that guidance is current.</p>
<p>If official sources disagree, we compare their authority, effective date and scope. If we cannot resolve a conflict, the guide says <strong>“not confirmed”</strong> or withholds that step — we never guess a fee or merge two processes into one.</p>
<p>Guides move through draft → research → evidence checked → human review → approved → published. High-risk topics (money, identity, law, health) need a reviewer who is not the author. Publishing is blocked automatically when evidence is missing, a review is overdue, or a critical link is broken. There is no “force publish” button. The separately labelled failed-transfer test guide is a public beta example, not an approved production guide; it is excluded from search-engine indexing pending independent human review.</p>
<p>We watch official pages for changes, but a machine check never counts as human review.</p>
</InfoPage>); }
