import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareRow } from "@/components/share";
import { TranslateLinks } from "@/components/language";
import { SavingsGoalTool } from "@/components/tools-client";
export const metadata: Metadata = { title: "Savings goal calculator", robots: { index: false } };
export default function SavingsGoalPage() {
  return (
    <div className="reading">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }, { label: "Savings goal calculator" }]} />
      <h1 className="font-serif text-3xl font-bold">Savings goal calculator</h1>
      <p className="mt-2">Rent, school fees, a business start, a wedding — tell this calculator the amount and the time you have, and it works out what to put aside every month to reach it.</p>
      <div className="mt-6"><SavingsGoalTool /></div>
      <details className="mt-10 rounded-md border border-line bg-white p-5">
        <summary className="touch cursor-pointer font-semibold">No JavaScript? How the maths works</summary>
        <p className="mt-2">With no interest: monthly saving = the amount you need ÷ the number of months. If you add an interest assumption, the monthly amount is a little smaller because the interest helps — but interest is never guaranteed, so plan as if it may not come.</p>
      </details>
      <ShareRow title="Savings goal calculator" path="/tools/savings-goal-calculator" />
      <TranslateLinks path="/tools/savings-goal-calculator" />
    </div>
  );
}
