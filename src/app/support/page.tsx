import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_CONFIG, supportLinkDomain, supportPaymentsReady } from "@/lib/support";
import { CopyText } from "@/components/support-client";
import { IconShieldCheck, IconWarning } from "@/components/icons";

export const metadata: Metadata = {
  title: "Support HowDoI",
  description: "HowDoI is free for everyone. If a guide helped you, you can support the work voluntarily — here is what support pays for, and what it never buys.",
};

export default function SupportPage() {
  const { bankTransfer, tipLink, publishedNote } = SUPPORT_CONFIG;
  const ready = supportPaymentsReady();
  const tipDomain = tipLink ? supportLinkDomain(tipLink.url) : null;
  return (<div className="reading">
    <h1 className="font-serif text-3xl font-bold">Support HowDoI</h1>
    <div className="mt-4 space-y-4">
      <p>HowDoI is free — every guide, checklist, letter tool and directory, for everybody, with no sign-up. That will not change. If a guide helped you and you would like to say thank you, you can buy us a coffee. For most Nigerians that simply means a small bank transfer, whatever you can spare. If you cannot, that is completely fine — use the guides freely; that is what they are here for.</p>

      <h2 className="font-serif text-xl font-bold">What your support pays for</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Hosting and the tools that keep the site running.</li>
        <li>Time to check and re-check official sources, so guides stay correct when agencies change a fee, a form or a link.</li>
        <li>Research for new guides — including the states and topics we have not covered yet.</li>
      </ul>

      <h2 className="font-serif text-xl font-bold">What support never buys</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li><strong>No priority help.</strong> Support does not move your question, complaint or guide request ahead of anyone else&apos;s.</li>
        <li><strong>No influence on content.</strong> No payment changes a guide, a fee figure, a link or a verdict. Our content decisions follow evidence, not money.</li>
        <li><strong>No locked doors.</strong> Guides stay free for everyone, whether they support us or not.</li>
      </ul>

      <h2 className="font-serif text-xl font-bold">How to support</h2>
      {ready ? (<div className="space-y-4">
        {bankTransfer ? (<div className="rounded-md border border-line bg-white p-5">
          <h3 className="font-serif text-lg font-bold">Bank transfer</h3>
          <dl className="mt-3 space-y-2">
            <div><dt className="text-sm font-semibold text-ink-soft">Bank</dt><dd className="font-semibold">{bankTransfer.bankName}</dd></div>
            <div><dt className="text-sm font-semibold text-ink-soft">Account name</dt><dd><CopyText text={bankTransfer.accountName} label="Copy name" /></dd></div>
            <div><dt className="text-sm font-semibold text-ink-soft">Account number</dt><dd><CopyText text={bankTransfer.accountNumber} label="Copy number" /></dd></div>
          </dl>
          <p className="mt-3 rounded-md border border-pine/30 bg-mint-soft p-3"><strong>Before you send:</strong> confirm the account name your bank shows matches the account name above. If it is different, do not send — and please tell us through the <Link className="underline" href="/corrections">corrections page</Link>.</p>
          {publishedNote ? <p className="mt-2 text-sm text-ink-soft">{publishedNote}</p> : null}
        </div>) : null}
        {tipLink ? (<div className="rounded-md border border-line bg-white p-5">
          <h3 className="font-serif text-lg font-bold">Payment link</h3>
          <p className="mt-2"><a className="touch inline-flex items-center rounded-md bg-pine px-5 font-semibold text-white" href={tipLink.url} rel="noopener noreferrer" target="_blank">{tipLink.label}</a></p>
          {tipDomain ? <p className="mt-2 text-sm text-ink-soft">This link goes to <span className="font-mono font-bold">{tipDomain}</span> — check the address matches before you pay.</p> : null}
        </div>) : null}
      </div>) : (
        <p className="rounded-md border border-line bg-white p-5">Support options are being set up. When the transfer details are ready, they will appear <strong>on this page only</strong> — nowhere else. Thank you for even thinking of it.</p>
      )}

      <div className="rounded-md bg-amber-bg p-5">
        <h2 className="flex items-center gap-2 font-serif text-xl font-bold"><IconWarning className="h-6 w-6 shrink-0" />Stay safe from tip scams</h2>
        <ul className="mt-2 list-disc space-y-1 pl-6">
          <li>HowDoI will <strong>never</strong> message you asking for a tip — not by WhatsApp, SMS, email or social media.</li>
          <li>We will never ask for your PIN, OTP, password, NIN or BVN. No genuine tip needs any of them.</li>
          <li>Tips go <strong>only</strong> to the account or link shown on this page. If someone sends you a different account number in our name, it is a scam — do not send anything.</li>
        </ul>
        <p className="mt-3 flex items-start gap-2"><IconShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-pine" /><span>Not sure about a message claiming to be from us? Check the link with our free <Link className="font-semibold underline" href="/tools/check-a-link">Check a link</Link> tool first.</span></p>
      </div>
    </div>
  </div>);
}
