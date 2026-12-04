import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareRow } from "@/components/share";
import { TranslateLinks } from "@/components/language";
import { LoanCostTool } from "@/components/tools-client";
export const metadata: Metadata = { title: "Loan cost calculator", robots: { index: false } };
export default function LoanCostPage() {
  return (
    <div className="reading">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }, { label: "Loan cost calculator" }]} />
      <h1 className="font-serif text-3xl font-bold">Loan cost calculator</h1>
      <p className="mt-2">Before you take any loan — bank, cooperative or loan app — see what it really costs: what you pay monthly, what you repay in total, and how much of that is interest. Many loan traps hide in the total, not the monthly figure.</p>
      <div className="mt-6"><LoanCostTool /></div>
      <details className="mt-10 rounded-md border border-line bg-white p-5">
        <summary className="touch cursor-pointer font-semibold">No JavaScript? How the maths works</summary>
        <p className="mt-2"><strong>Flat rate:</strong> interest = amount × yearly rate × (months ÷ 12). Add it to the amount, then divide by the months for the monthly payment.</p>
        <p className="mt-2"><strong>Reducing balance:</strong> each month you pay interest only on what you still owe, so the interest part shrinks as you repay. Ask the lender which one they use — and get the total repayable in writing.</p>
      </details>
      <ShareRow title="Loan cost calculator" path="/tools/loan-cost-calculator" />
      <TranslateLinks path="/tools/loan-cost-calculator" />
    </div>
  );
}
