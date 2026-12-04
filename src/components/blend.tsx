import { SOURCES, STATE_REGISTRY } from "@/lib/data";
import { getLinkVerification } from "@/lib/verification";

/**
 * Design-blend shared pieces (owner decision 2026-12-03):
 *  - ScreenBlocks: Concept A's Demas Nwoko screen-block band, HERO ONLY.
 *  - VerifiedSourcesStrip: Concept A's dated "VERIFIED SOURCES" signboard
 *    strip, fed by the real registry verdicts — counts are computed from
 *    SOURCES, never hand-written, and unverified sources are never
 *    counted as verified.
 *  - WhatsAppShareCard: Concept C's summary card treatment for the
 *    failed-transfer guide — pine header with the mark, first steps, the
 *    genuine official domain printed AS TEXT (a forwarded card still
 *    teaches the link check), no QR code.
 */

export function ScreenBlocks() {
  const cells = [
    "", "b-mint", "", "", "b-danfo", "", "", "b-mint", "", "", "", "b-paper",
    "b-danfo", "", "", "b-mint", "", "b-paper", "", "", "b-mint", "", "b-danfo", "",
  ];
  return (
    <div className="screen-blocks" aria-hidden="true">
      {cells.map((c, i) => <span key={i} className={c} style={{ "--i": i } as React.CSSProperties} />)}
    </div>
  );
}

export function VerifiedSourcesStrip({ codes }: { codes?: string[] }) {
  const pool = codes ? SOURCES.filter((s) => codes.includes(s.registryCode)) : SOURCES;
  const verified = pool.filter((s) => getLinkVerification(s).verdict === "genuine_verified");
  const dates = verified.map((s) => getLinkVerification(s).lastChecked).filter(Boolean).sort();
  const latest = dates.at(-1) ?? null;
  return (
    <section aria-label="Verified sources" className="signboard mt-10 rounded-md px-5 py-4">
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-mono text-sm font-bold uppercase tracking-widest text-mint">Verified sources</span>
        <span className="font-serif text-xl font-bold">
          {verified.length} of {pool.length} official links on this {codes ? "guide" : "site"} confirmed genuine
        </span>
      </p>
      <p className="mt-1 text-[0.95rem] text-mint-soft">
        Each one was checked against the organisation&apos;s own site{latest ? <> — latest check <strong className="text-white">{latest}</strong></> : null}.
        Anything not confirmed says “Not yet verified” beside the link — we never dress a guess up as proof.
      </p>
      <div className="danfo-rule mt-3" aria-hidden="true" />
    </section>
  );
}

/**
 * States signboard — /states page ONLY (owner ruling 2026-12-04: "No need
 * for the whole state" — the board came OFF the homepage, which now
 * carries one quiet rollout line linking here). All 36 states + FCT on
 * one board, driven by STATE_REGISTRY: this page is the honest rollout
 * record. Lagos is labelled the worked example — deepest coverage today;
 * every other state shows its wave and coverage word. A state whose
 * sources are not yet verified says so; nothing borrows Lagos's facts.
 */
export function StatesSignboard() {
  const regions = [...new Set(STATE_REGISTRY.map((s) => s.region))];
  return (
    <section aria-labelledby="states-h" className="signboard mt-12 rounded-md px-5 py-6">
      <p className="font-mono text-sm uppercase tracking-widest text-mint">Federal + state — all of Nigeria</p>
      <h2 id="states-h" className="mt-2 font-serif text-3xl font-bold">Built for all 36 states + FCT — not Lagos alone</h2>
      <p className="mt-2 max-w-3xl text-mint-soft">
        Lagos is our worked example — the deepest coverage today — but every state has its own board below.
        State rules differ (tax, electricity, tenancy, schemes), so each state gets its own verified sources
        before anything is published for it. We never copy Lagos facts onto another state.
      </p>
      {regions.map((region) => (
        <div key={region} className="mt-5">
          <h3 className="font-mono text-[0.85rem] font-bold uppercase tracking-widest text-danfo">{region}</h3>
          <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {STATE_REGISTRY.filter((s) => s.region === region).map((s) => (
              <li key={s.code} className={`state-tile rounded border px-3 py-2 ${s.coverage === "in_progress" ? "border-danfo bg-pine-dark" : "border-white/25 bg-pine-dark/60"}`}>
                <p className="flex items-baseline justify-between gap-2">
                  <span className="font-serif font-bold">{s.name}</span>
                  <span className="font-mono text-[0.8rem] text-mint">{s.code.replace("NG-", "")}</span>
                </p>
                <p className="text-[0.82rem] text-mint-soft">
                  {s.coverage === "in_progress" ? "Worked example · in progress" : `Wave ${s.wave} · sources being verified`}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="danfo-rule mt-6" aria-hidden="true" />
    </section>
  );
}

export function WhatsAppShareCard() {
  const text = encodeURIComponent(
    "Failed bank transfer? Do this first: 1) Complain to your bank and collect the complaint reference. 2) Keep your evidence (debit alert, date, amount). 3) If the bank does not resolve it, escalate to the CBN Complaint Portal — complaintsportal.cbn.gov.ng. Full checked guide: HowDoI — failed bank transfer.",
  );
  return (
    <section aria-labelledby="share-card-h" className="no-print mt-10">
      <h2 id="share-card-h" className="font-serif text-2xl font-bold">The short version — for WhatsApp</h2>
      <p className="mt-1 text-ink-soft">Forward the card on WhatsApp — the official domain is printed on it, so the warning travels with the help.</p>
      <div className="uli-frame mt-4 max-w-md rounded-md p-0">
        <div className="signboard flex items-center gap-3 px-5 py-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/question-path/mark-reversed.svg" alt="" width="30" height="30" />
          <p className="font-serif text-lg font-bold">HowDoI · Failed bank transfer</p>
        </div>
        <ol className="list-decimal space-y-2 px-8 py-4">
          <li>Complain to your bank first — and collect the complaint reference.</li>
          <li>Keep your evidence: debit alert, date, amount, the name you sent to.</li>
          <li>If the bank does not resolve it, escalate to the CBN Complaint Portal.</li>
        </ol>
        <p className="px-5 pb-5 text-[0.95rem]">
          Official portal, printed so you can check it letter by letter:{" "}
          <span className="font-mono font-bold [overflow-wrap:anywhere]">complaintsportal.cbn.gov.ng</span>
          <span className="mt-1 block text-ink-soft">Free on HowDoI — check the link yourself before you use it.</span>
        </p>
      </div>
      <p className="mt-3">
        <a className="touch inline-flex items-center rounded-md bg-pine px-5 font-semibold text-white hover:bg-pine-dark"
          href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer">
          Share on WhatsApp
        </a>
      </p>
    </section>
  );
}
