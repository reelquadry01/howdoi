"use client";
import { useState } from "react";
import { bankCodeOptions, emergencyStateJumpGroups, networkCodeOptions } from "@/lib/dropdowns";

/**
 * Selectors for the codes directory (finishing the dropdowns build,
 * owner instruction 2026-12-04 — the /codes selectors were deferred
 * while the page was being split; the split has landed, so they go in
 * now). Every option is derived from the codes registry via
 * lib/dropdowns — adding a state, network or bank to the data adds it
 * to the selector.
 *
 * No-JS fallback: the anchor ids exist in the server-rendered HTML and
 * the full listing stays visible, so a fragment URL
 * (/codes#state-NG-LA, /codes/networks#network-mtn-nigeria,
 * /codes/banks#bank-guaranty-trust-bank-gtbank) jumps with NO
 * JavaScript, and the page is fully usable without these selects.
 * With JS the selects jump, and on the two subpages they also filter
 * to the chosen block (the "All …" option restores the full list).
 */

const selectCls = "touch mt-1 w-full rounded-md border border-line bg-white p-3 text-ink";

/** Jump to one block on a page: scroll it into view and set the hash,
 *  so the jump is shareable and survives a reload. */
function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ block: "start" });
  window.location.hash = id;
  return true;
}

export function EmergencyStateSelect() {
  const groups = emergencyStateJumpGroups();
  const [status, setStatus] = useState("");
  const jump = (code: string) => {
    if (!code) { setStatus(""); return; }
    const name = groups.flatMap((g) => g.states).find((s) => s.code === code)?.name ?? code;
    if (jumpTo(`state-${code}`)) setStatus(`Jumped to ${name} — its emergency numbers are below.`);
  };
  return (
    <div className="no-print mt-5 rounded-md border border-line bg-white p-4">
      <label htmlFor="codes-state" className="font-medium">Jump to a state&apos;s emergency numbers</label>
      <select id="codes-state" className={selectCls} defaultValue="" onChange={(e) => jump(e.target.value)}>
        <option value="">Choose a state…</option>
        {groups.map((g) => (
          <optgroup key={g.region} label={g.region}>
            {g.states.map((s) => (<option key={s.code} value={s.code}>{s.name}</option>))}
          </optgroup>
        ))}
      </select>
      <p className="mt-2 text-sm text-ink-soft">All 37 states are listed below — 112 works everywhere. This just jumps to one.</p>
      {status ? <p role="status" className="mt-1 text-sm text-ink-soft">{status}</p> : null}
    </div>
  );
}

export function NetworkCodeSelect() {
  const options = networkCodeOptions();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("");

  const apply = (slug: string) => {
    const blocks = [...document.querySelectorAll<HTMLElement>("[data-network-block]")];
    blocks.forEach((b) => { b.hidden = slug !== "" && b.dataset.networkBlock !== slug; });
    if (!slug) { setStatus(""); return; }
    const opt = options.find((o) => o.slug === slug);
    if (opt) setStatus(`Showing ${opt.label} only — ${opt.detail}. Choose “All networks” to see the rest.`);
    jumpTo(`network-${slug}`);
  };

  // A shared fragment link (/codes/networks#network-mtn-nigeria) scrolls
  // to the block natively with NO JavaScript (the anchor id is in the
  // server HTML); the selector filters when the visitor chooses.
  return (
    <div className="no-print mt-5 rounded-md border border-line bg-white p-4">
      <label htmlFor="codes-network" className="font-medium">Show codes for one network</label>
      <select id="codes-network" className={selectCls} value={value} onChange={(e) => { setValue(e.target.value); apply(e.target.value); }}>
        <option value="">All networks</option>
        {options.map((o) => (<option key={o.slug} value={o.slug}>{o.label}</option>))}
      </select>
      {status ? <p role="status" className="mt-2 text-sm text-ink-soft">{status}</p> : null}
    </div>
  );
}

export function BankCodeSelect() {
  const options = bankCodeOptions();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("");

  const apply = (slug: string) => {
    const rows = [...document.querySelectorAll<HTMLElement>("[data-bank-row]")];
    rows.forEach((r) => { r.hidden = slug !== "" && r.dataset.bankRow !== slug; });
    if (!slug) { setStatus(""); return; }
    const opt = options.find((o) => o.slug === slug);
    if (opt) {
      setStatus(opt.detail === "Under review"
        ? `Showing ${opt.label} only — its USSD code is under review, not listed. Choose “All banks” to see the rest.`
        : `Showing ${opt.label} only — USSD ${opt.detail}. Choose “All banks” to see the rest.`);
    }
    jumpTo(`bank-${slug}`);
  };

  // A shared fragment link (/codes/banks#bank-...) scrolls to the row
  // natively with NO JavaScript; the selector filters when chosen.
  return (
    <div className="no-print mt-5 rounded-md border border-line bg-white p-4">
      <label htmlFor="codes-bank" className="font-medium">Show the USSD code for one bank</label>
      <select id="codes-bank" className={selectCls} value={value} onChange={(e) => { setValue(e.target.value); apply(e.target.value); }}>
        <option value="">All banks</option>
        {options.map((o) => (<option key={o.slug} value={o.slug}>{o.label}</option>))}
      </select>
      {status ? <p role="status" className="mt-2 text-sm text-ink-soft">{status}</p> : null}
    </div>
  );
}
