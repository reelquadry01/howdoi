import type { Metadata } from "next";
import { NETWORK_CODES, BANK_USSD_CODES, EMERGENCY_CONTACTS, CODES_CHECKED_AT } from "@/lib/codes";
import { sourceByCode } from "@/lib/data";

export const metadata: Metadata = {
  title: "Codes directory — network codes, bank USSD and emergency numbers",
  description: "The codes that work on every Nigerian network, bank USSD codes confirmed on each bank's own site, and emergency numbers for all 36 states and the FCT. If a code is not confirmed from the official source, this page says so instead of guessing.",
};

// Codes directory (Codes, Devices & Security section, 2026-12-03).
// Data lives in src/lib/codes.ts. Listing rule, enforced there and pinned by
// tests/codes.test.ts: a code appears only when the institution's OWN
// official source publishes it — otherwise the row honestly says
// "not confirmed" / "under review" instead of borrowing a blog figure.
export default function CodesDirectory() {
  const ncc = sourceByCode("NG-NCC-04");
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">Codes directory</h1>
      <p className="mt-4 text-ink-soft">
        Network codes, bank USSD codes and emergency numbers — each one shown only when the
        institution&apos;s own official source publishes it, with the source and the date we
        checked (last checked {CODES_CHECKED_AT}). Where we could not confirm a code from the
        official source, the row says so plainly. We never copy codes from blogs.
      </p>

      <h2 className="mt-10 font-serif text-2xl font-bold">Network codes — by network</h2>
      <p className="mt-2 text-ink-soft">
        The core codes are the NCC&apos;s harmonised short codes
        {ncc ? <> (<a className="underline" href={ncc.url}>NCC Consumer Portal</a>)</> : null} —
        the same on every network since 2023.
      </p>
      {NETWORK_CODES.map((n) => (
        <section key={n.network} className="mt-8">
          <h3 className="font-serif text-xl font-bold">{n.network}</h3>
          <ul className="mt-3 space-y-2">
            {n.entries.map((e) => (
              <li key={e.purpose} className="border-b border-ink/10 pb-2">
                <span className="font-medium">{e.purpose}:</span>{" "}
                {e.status === "listed" ? (
                  <><span className="font-mono font-bold">{e.code}</span>{" "}
                    <span className="text-ink-soft">— confirmed from {e.sourceUrl ? <a className="underline" href={e.sourceUrl}>the official source</a> : "the official source"}, checked {e.lastCheckedAt}.</span></>
                ) : (
                  <span className="text-ink-soft">Not confirmed. {e.note}</span>
                )}
                {e.status === "listed" && e.purpose.startsWith("Default SIM PIN") ? (
                  <span className="block text-ink-soft">{e.note}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h2 className="mt-12 font-serif text-2xl font-bold">Bank USSD codes — by bank</h2>
      <p className="mt-2 text-ink-soft">
        A bank&apos;s code is listed only when the bank publishes it on its own official website.
        For every other bank, use the bank&apos;s app, its official site, or the complaint
        contacts directory — do not trust code lists on blogs.
      </p>
      <ul className="mt-4 space-y-2">
        {BANK_USSD_CODES.map((b) => (
          <li key={b.bank} className="border-b border-ink/10 pb-2">
            <span className="font-medium">{b.bank}:</span>{" "}
            {b.status === "listed" ? (
              <><span className="font-mono font-bold">{b.ussdCode}</span>{" "}
                <span className="text-ink-soft">— confirmed from {b.sourceUrl ? <a className="underline" href={b.sourceUrl}>the bank&apos;s own site</a> : "the bank's own site"}, checked {b.lastCheckedAt}.</span></>
            ) : (
              <span className="text-ink-soft">Under review. {b.note}</span>
            )}
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-serif text-2xl font-bold">Emergency numbers — by state</h2>
      <p className="mt-2 text-ink-soft">
        <strong>112</strong> is the national emergency number everywhere (NCC Emergency
        Communications Centres, toll-free; centres are being activated state by state), and{" "}
        <strong>122</strong> is the FRSC&apos;s toll-free line for road emergencies nationwide.
        A state gets its own number below only when that state&apos;s own government publishes
        one — we never copy Lagos&apos;s 767 onto another state.
      </p>
      <ul className="mt-4 space-y-2">
        {EMERGENCY_CONTACTS.map((e) => (
          <li key={e.stateCode} className="border-b border-ink/10 pb-2">
            <span className="font-medium">{e.stateName}:</span>{" "}
            <span className="font-mono font-bold">112</span>
            {e.stateNumber ? (
              <>{" "}and <span className="font-mono font-bold">{e.stateNumber}</span>{" "}
                <span className="text-ink-soft">({e.stateService}) — confirmed from the state&apos;s official source, checked {e.lastCheckedAt}.</span></>
            ) : (
              <span className="text-ink-soft"> — no separate state line verified yet. {e.note}</span>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-10 text-ink-soft">
        See also the guides: network codes that work on every network, default SIM PINs,
        setting SIM lock, PUK recovery, checking a phone is genuine, SIM swap fraud, and
        emergency numbers — all under Consumer &amp; telecom and Security &amp; devices.
      </p>
    </div>
  );
}
