import type { Metadata } from "next";
import Link from "next/link";
import { STATE_REGISTRY } from "@/lib/data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StatesSignboard } from "@/components/blend";

export const metadata: Metadata = {
  title: "States — all 36 states + FCT",
  description: "HowDoI is built for every Nigerian state, not Lagos alone. Each state gets its own verified sources before anything is published for it.",
  alternates: { canonical: "/states" },
};

/**
 * States index (polish round, 2026-12-04): the primary-nav "States"
 * destination. The signboard shows the whole 37-state system; below it,
 * each state's institution slots are listed with their honest status —
 * a slot with no verified source says so, and Lagos facts are never
 * copied onto another state.
 */
export default function StatesPage() {
  const regions = [...new Set(STATE_REGISTRY.map((s) => s.region))];
  return (<div>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "States" }]} />
    <h1 className="font-serif text-4xl font-bold">States</h1>
    <p className="reading mt-3">Federal services work the same everywhere; state services — tax, electricity, tenancy, local schemes — do not. Every state below gets its own researched, verified sources before we publish state-specific guidance for it.</p>
    <StatesSignboard />
    {regions.map((region) => (
      <section key={region} aria-labelledby={`st-${region}`} className="mt-10">
        <h2 id={`st-${region}`} className="font-serif text-2xl font-bold">{region}</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STATE_REGISTRY.filter((s) => s.region === region).map((s) => (
            <li key={s.code} id={`state-${s.code}`} className="scroll-mt-24 rounded-md border border-line bg-white p-4">
              <p className="flex items-baseline justify-between gap-2">
                <span className="font-serif text-lg font-bold">{s.name}</span>
                <span className="font-mono text-sm text-ink-soft">{s.code}</span>
              </p>
              <p className="mt-1 text-[0.95rem] text-ink-soft">{s.coverage === "in_progress" ? "Worked example · in progress" : `Wave ${s.wave} · sources being verified`}</p>
              <ul className="mt-2 space-y-1 text-[0.95rem]">
                {s.slots.map((slot) => (
                  <li key={slot.kind} className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-medium">{slot.label}:</span>
                    {slot.institutionName
                      ? (slot.url
                        ? <a className="font-semibold text-pine underline" href={slot.url} target="_blank" rel="noopener noreferrer">{slot.institutionName}</a>
                        : <span className="font-semibold">{slot.institutionName} <span className="font-normal text-ink-soft">(source retrieved — see official links)</span></span>)
                      : <span className="text-ink-soft">Not yet verified — no source published here yet</span>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    ))}
    <p className="reading mt-10">Looking for a federal service instead? Start with <Link className="font-semibold text-pine underline" href="/topics">topics</Link> or the <Link className="font-semibold text-pine underline" href="/official-links">official links directory</Link>.</p>
  </div>);
}
