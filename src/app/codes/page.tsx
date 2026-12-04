import type { Metadata } from "next";
import Link from "next/link";
import { CODES_CHECKED_AT, NETWORK_CODES, BANK_USSD_CODES } from "@/lib/codes";
import { CodesSubNav, EmergencySection } from "@/components/codes-sections";
import { EmergencyStateSelect } from "@/components/codes-selectors";

export const metadata: Metadata = {
  title: "Codes directory — emergency numbers, network codes and bank USSD",
  description: "Emergency numbers for all 36 states and the FCT — 112 everywhere — plus the codes that work on every Nigerian network and bank USSD codes confirmed on each bank's own site. If a code is not confirmed from the official source, this directory says so instead of guessing.",
};

// Codes directory (Codes, Devices & Security section, 2026-12-03).
// Data lives in src/lib/codes.ts. Listing rule, enforced there and pinned by
// tests/codes.test.ts: a code appears only when the institution's OWN
// official source publishes it — otherwise the row honestly says
// "not confirmed" / "under review" instead of borrowing a blog figure.
//
// Split 2026-12-04 (testing panel m6 — page weight): /codes used to render
// the whole directory at ~157KB HTML. The emergency numbers stay HERE, in
// full, so they are always one fetch away; network codes and bank USSD
// moved to /codes/networks and /codes/banks. All three pages share the
// section components in src/components/codes-sections.tsx.
export default function CodesDirectory() {
  const listedNetworks = NETWORK_CODES.reduce((n, x) => n + x.entries.filter((e) => e.status === "listed").length, 0);
  const listedBanks = BANK_USSD_CODES.filter((b) => b.status === "listed").length;
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">Codes directory</h1>
      <p className="mt-4 text-ink-soft">
        Emergency numbers, network codes and bank USSD codes — each one shown only when the
        institution&apos;s own official source publishes it, with the source and the date we
        checked (last checked {CODES_CHECKED_AT}). Where we could not confirm a code from the
        official source, the row says so plainly. We never copy codes from blogs.
      </p>

      <CodesSubNav current="overview" />

      <EmergencyStateSelect />

      <div className="mt-10">
        <EmergencySection />
      </div>

      <h2 className="mt-12 font-serif text-2xl font-bold">More codes</h2>
      <ul className="mt-4 space-y-3">
        <li className="rounded-md border border-line bg-white p-4">
          <Link className="font-semibold underline" href="/codes/networks">Network codes — by network</Link>
          <p className="mt-1 text-ink-soft">The NCC harmonised codes and per-network codes for MTN, Airtel, Glo and 9mobile ({listedNetworks} confirmed entries), including default SIM PIN safety.</p>
        </li>
        <li className="rounded-md border border-line bg-white p-4">
          <Link className="font-semibold underline" href="/codes/banks">Bank USSD codes — by bank</Link>
          <p className="mt-1 text-ink-soft">Each bank&apos;s USSD code, listed only where the bank publishes it on its own site ({listedBanks} confirmed so far; the rest are honestly marked under review).</p>
        </li>
      </ul>

      <p className="mt-10 text-ink-soft">
        See also the guides: network codes that work on every network, default SIM PINs,
        setting SIM lock, PUK recovery, checking a phone is genuine, SIM swap fraud, and
        emergency numbers — all under Consumer &amp; telecom and Security &amp; devices.
      </p>
    </div>
  );
}
