import type { Metadata } from "next";
import { CODES_CHECKED_AT } from "@/lib/codes";
import { CodesSubNav, NetworkCodesSection } from "@/components/codes-sections";
import { NetworkCodeSelect } from "@/components/codes-selectors";

export const metadata: Metadata = {
  title: "Network codes — MTN, Airtel, Glo and 9mobile",
  description: "The NCC harmonised short codes that work on every Nigerian network, plus per-network codes — each shown only where the network's own official source publishes it.",
};

// Split from /codes on 2026-12-04 (testing panel m6 — page weight).
export default function NetworkCodesPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">Network codes</h1>
      <p className="mt-4 text-ink-soft">
        Codes for MTN, Airtel, Glo and 9mobile, shown only when the network&apos;s own official
        source publishes them (last checked {CODES_CHECKED_AT}). Where we could not confirm a
        code, the row says so plainly — we never copy codes from blogs.
      </p>
      <CodesSubNav current="networks" />
      <NetworkCodeSelect />
      <div className="mt-10">
        <NetworkCodesSection />
      </div>
    </div>
  );
}
