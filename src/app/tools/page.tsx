import Link from "next/link"; import type { Metadata } from "next";
import { CALCULATORS } from "@/lib/everyday-calculators";
import { ToolFinder } from "@/components/tool-finder";
import { IconBank, IconChart, IconChecklist, IconLetter, IconLifebuoy, IconPiggy, IconShieldCheck, IconWarning } from "@/components/icons";
export const metadata: Metadata = { title: "Free tools" };

type ToolCard = { href: string; title: string; desc: string; doesNot: string; Icon: (p: { className?: string }) => React.ReactNode };
type ToolGroup = { heading: string; blurb: string; tools: ToolCard[] };

const GROUPS: ToolGroup[] = [
  { heading: "Solve & track", blurb: "Find your next step, check official fees and keep track of your complaint.", tools: [
    {href:"/tools/evidence-checklist",title:"Complaint evidence checklist",desc:"Prepare supporting records before complaining or following up.",doesNot:"No documents are uploaded; requirements vary by case.",Icon:IconChecklist},
    { href: "/tools/document-checklist", title: "Document & eligibility checklist", desc: "See source-backed requirements and tick what you have ready.", doesNot: "It does not determine eligibility or approve an application.", Icon: IconChecklist },
    { href: "/tools/deadline-calculator", title: "Date and deadline calculator", desc: "Count or add calendar days for personal planning.", doesNot: "It does not determine legal deadlines, business days or holidays.", Icon: IconChart },
    { href: "/tools/complaint-centre", title: "Complaint Resolution Centre", desc: "Track complaints, follow-up dates and progress on this device.", doesNot: "It does not submit complaints or notify you automatically.", Icon: IconChecklist },
    { href: "/tools/smart-assist", title: "Smart Problem Solver", desc: "Find a practical next step for your situation and the right guide or tool.", doesNot: "It does not decide your legal rights or guarantee resolution.", Icon: IconLifebuoy },
    { href: "/tools/official-fees", title: "Official Fee Checker", desc: "Find published fee evidence, conflicts and unconfirmed costs.", doesNot: "It does not guarantee that a quoted fee is current.", Icon: IconChart },
    { href: "/tools/institution-finder", title: "Institution Finder", desc: "Find the relevant provider or regulator by issue and sector.", doesNot: "It does not establish jurisdiction or verify every contact live.", Icon: IconBank },
  ] },
  {
    heading: "Write & complain",
    blurb: "Answer a few questions and get a complete letter, made on your device. You send it yourself, through the institution's own channel — HowDoI never submits anything for you.",
    tools: [
      { href: "/tools/failed-transfer-letter", title: "Failed bank transfer complaint letter", desc: "Create a letter on your device and send it through your bank's own channel.", doesNot: "It does not contact your bank or move any money.", Icon: IconLetter },
      { href: "/tools/electricity-billing-letter", title: "Electricity billing dispute letter", desc: "Draft template — dispute an estimated or wrong bill with your DisCo, on your device.", doesNot: "It does not change your bill or meter reading.", Icon: IconLetter },
      { href: "/tools/telecom-complaint-letter", title: "Telecommunications complaint letter", desc: "Draft template — data deductions, unwanted subscriptions, poor service; provider first, NCC escalation when you already complained.", doesNot: "It does not file the complaint with your network or the NCC.", Icon: IconLetter },
      { href: "/tools/unauthorised-debit-letter", title: "Unauthorised debit notification", desc: "Draft template — also call or visit your bank's official channel immediately; do not rely on a letter alone.", doesNot: "It does not block your card or reverse a debit.", Icon: IconLetter },
      { href: "/tools/consumer-refund-letter", title: "Consumer refund request letter", desc: "Draft template — defective, undelivered or misdescribed purchases.", doesNot: "It does not guarantee a refund or contact the seller.", Icon: IconLetter },
      { href: "/tools/general-request-letter", title: "General request letter", desc: "Draft template — a plain formal letter to any office or organisation.", doesNot: "It does not replace an official form where the office requires one.", Icon: IconLetter },
    ],
  },
  {
    heading: "Check & stay safe",
    blurb: "Helpers for the messages and links that worry you. They point out danger signs — they can never promise that a link or message is safe.",
    tools: [
      { href: "/tools/check-a-link", title: "Check a link", desc: "Paste a link from an SMS, WhatsApp message or email. We compare its address with verified official domains and flag fake-address tricks.", doesNot: "It cannot guarantee any link. If in doubt, type the address yourself.", Icon: IconShieldCheck },
      { href: "/tools/check-a-message", title: "Check a suspicious message", desc: "Paste a strange message and see its red flags explained in plain words — threats, rushing, OTP requests, fake grants.", doesNot: "It never declares a message safe. No red flags found still means: be careful.", Icon: IconWarning },
    ],
  },
  { heading: "Household calculators", blurb: "Plan electricity and data usage with your own figures.", tools: CALCULATORS.filter(d=>d.group==="Household").map(d=>({href:"/tools/"+d.slug,title:d.title,desc:d.desc,doesNot:d.note,Icon:IconChart})) },
  {
    heading: "Money calculators",
    blurb: "Simple maths, done on your device. Education only — not financial advice, and no product is recommended.",
    tools: [
      ...CALCULATORS.filter(d=>d.group==="Money").map(d=>({href:"/tools/"+d.slug,title:d.title,desc:d.desc,doesNot:d.note,Icon:IconChart})),
      { href: "/tools/loan-cost-calculator", title: "Loan cost calculator", desc: "See what a loan really costs — monthly payment, total repaid and total interest — for flat and reducing-balance loans.", doesNot: "It does not include lender fees or penalties. Check your lender's own figures in writing.", Icon: IconChart },
      { href: "/tools/savings-goal-calculator", title: "Savings goal calculator", desc: "Work out what to save every month to reach a target in the time you have.", doesNot: "It does not open a savings account or guarantee any interest.", Icon: IconPiggy },
    ],
  },
  {
    heading: "Find contacts",
    blurb: "The right place to complain, from our verified registries.",
    tools: [
      { href: "/tools/find-your-registrar", title: "Find your registrar", desc: "Name the company, and where an official source publishes it, we name the registrar that handles its dividends and share certificates.", doesNot: "It never guesses a registrar. If a mapping is not officially published, it shows you how to find out.", Icon: IconChecklist },
      { href: "/complaint-contacts", title: "Complaint contacts directory", desc: "Official complaint emails, phones and portals for banks, telcos, DisCos, insurers, pension funds, registrars and agencies — grouped by sector.", doesNot: "Use the institution’s own channels when direct contact information is unavailable.", Icon: IconBank },
      { href: "/official-links", title: "Official links directory", desc: "Verified genuine links to official services, grouped by category, with the date each was last checked.", doesNot: "The directory lists corroborated destinations; always check the page before entering information.", Icon: IconLifebuoy },
    ],
  },
];

export default function ToolsPage() {
  return (
    <div className="ui-page">
      <h1 className="ui-page-title">Free tools</h1>
      <p className="mt-2 text-ink-soft">Tools run on your device. The Complaint Resolution Centre saves only your chosen case details in this browser; other tool inputs are not automatically saved. HowDoI never submits a complaint for you.</p>
      <ToolFinder entries={GROUPS.flatMap(g=>g.tools.map(t=>({href:t.href,title:t.title,desc:t.desc,group:g.heading})))}/>
      {GROUPS.map((g) => (
        <section key={g.heading} className="mt-10" aria-labelledby={`tools-${g.heading.replace(/[^a-z]+/gi, "-").toLowerCase()}`}>
          <h2 id={`tools-${g.heading.replace(/[^a-z]+/gi, "-").toLowerCase()}`} className="font-serif text-2xl font-bold">{g.heading}</h2>
          <p className="mt-1 text-ink-soft">{g.blurb}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {g.tools.map(({ href, title, desc, doesNot, Icon }) => (
              <li key={href} className="ui-panel flex flex-col">
                <span className="ui-action-icon" aria-hidden="true"><Icon className="h-5 w-5" /></span><h3 className="mt-3 text-base font-semibold"><Link className="text-pine underline" href={href}>{title}</Link></h3>
                <p className="mt-1 text-ink-soft">{desc}</p>
                <p className="mt-3 border-t border-line pt-3 text-sm text-ink-soft">{doesNot}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
