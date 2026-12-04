import Link from "next/link";
import { NETWORK_CODES, BANK_USSD_CODES, EMERGENCY_CONTACTS, codesAnchorSlug } from "@/lib/codes";
import { sourceByCode } from "@/lib/data";

// Codes directory sections (split 2026-12-04, testing panel m6): the
// directory used to render everything on /codes (~157KB HTML). The three
// sections now live here so /codes (emergency numbers + overview) and the
// /codes/networks and /codes/banks subpages share one rendering — the data
// and listing discipline in src/lib/codes.ts are unchanged.

export function EmergencySection() {
  return (
    <section aria-labelledby="emergency-h">
      <h2 id="emergency-h" className="font-serif text-2xl font-bold">Emergency numbers — by state</h2>
      <p className="mt-2 text-ink-soft">
        <strong>112</strong> is the national emergency number everywhere (NCC Emergency
        Communications Centres, toll-free; centres are being activated state by state), and{" "}
        <strong>122</strong> is the FRSC&apos;s toll-free line for road emergencies nationwide.
        A state gets its own number below only when that state&apos;s own government publishes
        one — we never copy Lagos&apos;s 767 onto another state.
      </p>
      <ul className="mt-4 space-y-2">
        {EMERGENCY_CONTACTS.map((e) => (
          <li key={e.stateCode} id={`state-${e.stateCode}`} data-emergency-row={e.stateCode} className="scroll-mt-24 border-b border-ink/10 pb-2">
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
    </section>
  );
}

export function NetworkCodesSection() {
  const ncc = sourceByCode("NG-NCC-04");
  return (
    <section aria-labelledby="network-h">
      <h2 id="network-h" className="font-serif text-2xl font-bold">Network codes — by network</h2>
      <p className="mt-2 text-ink-soft">
        The core codes are the NCC&apos;s harmonised short codes
        {ncc ? <> (<a className="underline" href={ncc.url}>NCC Consumer Portal</a>)</> : null} —
        the same on every network since 2023.
      </p>
      {NETWORK_CODES.map((n) => (
        <section key={n.network} id={`network-${codesAnchorSlug(n.network)}`} data-network-block={codesAnchorSlug(n.network)} className="mt-8 scroll-mt-24">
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
    </section>
  );
}

export function BankCodesSection() {
  return (
    <section aria-labelledby="bank-h">
      <h2 id="bank-h" className="font-serif text-2xl font-bold">Bank USSD codes — by bank</h2>
      <p className="mt-2 text-ink-soft">
        A bank&apos;s code is listed only when the bank publishes it on its own official website.
        For every other bank, use the bank&apos;s app, its official site, or the complaint
        contacts directory — do not trust code lists on blogs.
      </p>
      <ul className="mt-4 space-y-2">
        {BANK_USSD_CODES.map((b) => (
          <li key={b.bank} id={`bank-${codesAnchorSlug(b.bank)}`} data-bank-row={codesAnchorSlug(b.bank)} className="scroll-mt-24 border-b border-ink/10 pb-2">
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
    </section>
  );
}

export function CodesSubNav({ current }: { current: "overview" | "networks" | "banks" }) {
  const items = [
    { key: "overview" as const, href: "/codes", label: "Emergency numbers & overview" },
    { key: "networks" as const, href: "/codes/networks", label: "Network codes" },
    { key: "banks" as const, href: "/codes/banks", label: "Bank USSD codes" },
  ];
  return (
    <nav aria-label="Codes directory sections" className="mt-6">
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.key}>
            {i.key === current ? (
              <span aria-current="page" className="inline-flex items-center rounded-full bg-pine px-4 py-2 font-semibold text-white">{i.label}</span>
            ) : (
              <Link className="inline-flex items-center rounded-full border border-pine px-4 py-2 font-semibold text-pine" href={i.href}>{i.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
