"use client";
import { useState } from "react";

/** Copy-to-clipboard for support payment details (account number / name).
 * The text stays fully visible and selectable without JS — the button is
 * only a convenience. */
export function CopyText({ text, label }: { text: string; label: string }) {
  const [note, setNote] = useState("");
  return (<span className="inline-flex flex-wrap items-center gap-2">
    <span className="font-mono font-bold">{text}</span>
    <button type="button" className="touch rounded-md bg-pine px-3 py-1.5 text-sm font-semibold text-white"
      onClick={async () => { await navigator.clipboard.writeText(text).catch(() => {}); setNote("Copied."); }}>
      {label}
    </button>
    {note ? <span className="text-sm text-ink-soft" role="status">{note}</span> : null}
  </span>);
}
