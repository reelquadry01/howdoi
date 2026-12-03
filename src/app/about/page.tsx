import type { Metadata } from "next"; import { InfoPage } from "@/components/info";
export const metadata: Metadata = { title: "About HowDoI" };
export default function Page() { return (<InfoPage title="About HowDoI">
<p>HowDoI helps people in Nigeria understand and complete everyday tasks: what to do, where to go, what to prepare, what it may cost, and what to do if something goes wrong.</p>
<p><strong>HowDoI is independent.</strong> It is not a bank, not a government agency, and not affiliated with any organisation it links to. It does not use official seals or government branding.</p>
<p>Essential guidance, search, checklists and basic templates are free. No account, subscription or installation is required. HowDoI never collects payments for official services and never submits applications on your behalf.</p>
<p>HowDoI is run on voluntary support. If a guide helped you, you can <a className="font-semibold underline" href="/support">support HowDoI</a> — it is entirely optional, and it never unlocks anything.</p>
<p className="rounded-md bg-amber-bg p-4"><strong>Test release notice:</strong> this build contains one test guide and clearly labelled preview fixtures. It has not been launched publicly and its content has not completed human editorial review.</p>
</InfoPage>); }
