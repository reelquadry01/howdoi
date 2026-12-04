"use client";
import { useLanguage } from "@/components/language";

/**
 * Facts strip (Concept B "Specimen Panel"), extracted from ui.tsx
 * (2026-12-04) so its four labels can follow the Tier-1 language
 * choice: What it costs / How long it takes / You will need /
 * Last checked. The VALUES stay as authored in English — they are
 * guide content, and content translation is Tier 2 (machine, labelled).
 * An unconfirmed fact is printed at the same dignity as a confirmed
 * one ("Not confirmed", never hidden, never invented).
 */
export function FactsStrip({ cost, duration, needCount, lastChecked }: {
  cost: string | null; duration: string | null; needCount: number; lastChecked: string | null;
}) {
  const { t } = useLanguage();
  const fact = (label: string, value: React.ReactNode) => (
    <div className="border-l-2 border-pine/30 pl-3">
      <dt className="text-sm font-semibold uppercase tracking-wide text-ink-soft">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
  const unconfirmed = (what: string) => (
    <span><span className="font-serif text-xl font-bold">{t("factNotConfirmed")}</span>
      <span className="block text-[0.95rem] text-ink-soft">We do not state a {what} we cannot cite — check the official source below.</span></span>
  );
  return (
    /* notranslate: the strip is Tier-1 dictionary chrome (labels and
       the "Not confirmed" wording) — Google Translate skips it. */
    <section aria-label="Key facts" translate="no" className="notranslate mt-6 rounded-md border border-line bg-white p-5">
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fact(t("factCost"), cost ? <span className="text-[1.05rem]">{cost}</span> : unconfirmed("fee"))}
        {fact(t("factDuration"), duration ? <span className="text-[1.05rem]">{duration}</span> : unconfirmed("deadline"))}
        {fact(t("factNeed"), <span className="text-[1.05rem]">{needCount > 0 ? `${needCount} things — tick them off just below, before you start.` : "Nothing special — just the details of what happened."}</span>)}
        {fact(t("factChecked"), <span className="text-[1.05rem]">{lastChecked ?? "Not yet checked — treat every link on this page with care."}</span>)}
      </dl>
    </section>
  );
}
