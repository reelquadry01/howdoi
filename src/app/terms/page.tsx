import type { Metadata } from "next"; import { InfoPage } from "@/components/info";
export const metadata: Metadata = { title: "Terms" };
export default function Page() { return (<InfoPage title="Terms of use">
<p>HowDoI provides general guidance only. It is not legal, financial or medical advice, and it does not guarantee that a bank, agency or provider will resolve your case.</p>
<p>Official decisions, fees and timelines belong to the responsible organisation. Always check the linked official source before acting, especially where a guide says a fact is “not confirmed”.</p>
<p>HowDoI is independent and is not affiliated with any bank, agency or regulator it links to. External links open the organisation&apos;s own site; HowDoI is not responsible for their content or availability.</p>
<p>Do not use HowDoI forms to send anyone your PIN, OTP, password, or full card, account, NIN or BVN numbers.</p>
</InfoPage>); }
