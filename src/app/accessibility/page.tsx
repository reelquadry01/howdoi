import type { Metadata } from "next"; import { InfoPage } from "@/components/info";
export const metadata: Metadata = { title: "Accessibility" };
export default function Page() { return (<InfoPage title="Accessibility">
<p>HowDoI targets WCAG 2.2 AA: semantic landmarks and headings, a skip link, visible keyboard focus, labelled controls, at least 44-pixel touch targets where practical, no information carried by colour alone, reduced-motion support, and pages that reflow at narrow widths and 200% zoom.</p>
<p>Guide content and source links are server-rendered and readable with JavaScript disabled; checklists and letter tools need JavaScript and say so by their behaviour.</p>
<p><strong>Honest status:</strong> automated and manual accessibility testing for this test build is incomplete — axe and screen-reader passes are planned before any public launch (see the project README). If any page is hard for you to use, please report it through the feedback controls on that guide.</p>
</InfoPage>); }
