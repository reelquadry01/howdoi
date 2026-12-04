import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareRow } from "@/components/share";
import { TranslateLinks } from "@/components/language";
import { CheckLinkTool } from "@/components/tools-client";
export const metadata: Metadata = { title: "Check a link", robots: { index: false } };
export default function CheckALinkPage() {
  return (
    <div className="reading">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }, { label: "Check a link" }]} />
      <h1 className="font-serif text-3xl font-bold">Check a link</h1>
      <p className="mt-2">Someone sent you a link and you are not sure it is real? Paste it here. We compare its address with the official domains we have verified as genuine, and we point out the tricks fake addresses use. This is a helper, not a guarantee — no tool can promise a link is safe.</p>
      <div className="mt-6"><CheckLinkTool /></div>
      <details className="mt-10 rounded-md border border-line bg-white p-5">
        <summary className="touch cursor-pointer font-semibold">No JavaScript? Check the link yourself with these steps</summary>
        <ol className="mt-3 list-decimal space-y-2 pl-6">
          <li>Press and hold the link (or hover on a computer) to see its full address without opening it.</li>
          <li>Read the ending: the owner is the part just before .com or .ng. An address must END with the institution&rsquo;s real domain — extra words after it mean a different owner.</li>
          <li>Compare the spelling letter by letter with the address on the institution&rsquo;s own app, card or statement.</li>
          <li>If anything asks for your PIN, OTP or password, close it. That alone settles it: it is a scam.</li>
        </ol>
      </details>
      <ShareRow title="Check a link" path="/tools/check-a-link" />
      <TranslateLinks path="/tools/check-a-link" />
    </div>
  );
}
