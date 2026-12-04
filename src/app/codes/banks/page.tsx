import type { Metadata } from "next";
import { CODES_CHECKED_AT } from "@/lib/codes";
import { CodesSubNav, BankCodesSection } from "@/components/codes-sections";
import { BankCodeSelect } from "@/components/codes-selectors";

export const metadata: Metadata = {
  title: "Bank USSD codes — by bank",
  description: "Each Nigerian bank's USSD code, listed only where the bank publishes it on its own official website. Banks whose code we could not confirm are honestly marked under review.",
};

// Split from /codes on 2026-12-04 (testing panel m6 — page weight).
export default function BankCodesPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">Bank USSD codes</h1>
      <p className="mt-4 text-ink-soft">
        A bank&apos;s code appears here only when the bank publishes it on its own official
        website (last checked {CODES_CHECKED_AT}). Do not trust code lists on blogs.
      </p>
      <CodesSubNav current="banks" />
      <BankCodeSelect />
      <div className="mt-10">
        <BankCodesSection />
      </div>
    </div>
  );
}
