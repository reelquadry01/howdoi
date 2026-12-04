import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareRow } from "@/components/share";
import { TranslateLinks } from "@/components/language";
import { CheckMessageTool } from "@/components/tools-client";
export const metadata: Metadata = { title: "Check a suspicious message", robots: { index: false } };
export default function CheckAMessagePage() {
  return (
    <div className="reading">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }, { label: "Check a suspicious message" }]} />
      <h1 className="font-serif text-3xl font-bold">Check a suspicious message</h1>
      <p className="mt-2">Paste an SMS, WhatsApp message or email that is worrying you. We look for the red flags scammers commonly use — threats, rushing, requests for codes, fake grants — and explain each one in plain words. This checker can find warning signs; it can never declare a message safe.</p>
      <div className="mt-6"><CheckMessageTool /></div>
      <details className="mt-10 rounded-md border border-line bg-white p-5">
        <summary className="touch cursor-pointer font-semibold">No JavaScript? The five questions to ask any strange message</summary>
        <ol className="mt-3 list-decimal space-y-2 pl-6">
          <li>Does it ask for an OTP, PIN, password or card number? If yes, it is a scam — full stop.</li>
          <li>Does it threaten to block your account, BVN or line? Real institutions do not settle that by message.</li>
          <li>Does it rush you — &ldquo;immediately&rdquo;, &ldquo;within 2 hours&rdquo;, &ldquo;last chance&rdquo;? Rushing is the trick.</li>
          <li>Does it promise money — a grant, a prize, doubled deposits — if you pay or click first? That money does not exist.</li>
          <li>Can you confirm it through a channel you open yourself — your bank app, a branch, the institution&rsquo;s real website? If not, do nothing.</li>
        </ol>
      </details>
      <ShareRow title="Check a suspicious message" path="/tools/check-a-message" />
      <TranslateLinks path="/tools/check-a-message" />
    </div>
  );
}
