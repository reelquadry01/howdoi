"use client";
import { useEffect, useState } from "react";
import { generateFailedTransferLetter, EMPTY_LETTER, type LetterFields } from "@/lib/templates";

function readStored<T>(key: string, fallback: T): T { if (typeof window === "undefined") return fallback; try { const raw = window.localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; } }
export function Checklist({ slug, version, steps }: { slug: string; version: number; steps: { id: string; text: string }[] }) {
  const key = `howdoi-checklist-${slug}`;
  const [initial] = useState(() => readStored<{ version?: number; done?: Record<string, boolean> }>(key, {}));
  const [done, setDone] = useState<Record<string, boolean>>(initial.done ?? {});
  const changed = initial.version !== undefined && initial.version !== version; const loaded = true;
  const persist = (next: Record<string, boolean>) => { setDone(next); try { localStorage.setItem(key, JSON.stringify({ guideSlug: slug, version, done: next, savedAt: new Date().toISOString() })); } catch {} };
  const count = steps.filter((s) => done[s.id]).length;
  return (<section aria-labelledby="checklist-h" className="no-print mt-10 rounded-md border border-line bg-white p-5">
    <h2 id="checklist-h" className="font-serif text-2xl font-bold">Your checklist</h2>
    <p className="mt-1 text-ink-soft" role="status" aria-live="polite">{loaded ? `${count} of ${steps.length} done. Saved on this device only.` : "Loading your saved progress…"}</p>
    {changed ? <p className="mt-2 rounded bg-amber-bg p-3 text-sm">This guide changed since you last saved progress. Your ticks were kept for steps that still exist — check each step again.</p> : null}
    <ul className="mt-4 space-y-2">{steps.map((s) => (
      <li key={s.id}><label className="touch flex cursor-pointer items-start gap-3 rounded border border-line p-3 hover:bg-mint-soft">
        <input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={!!done[s.id]} onChange={(e) => persist({ ...done, [s.id]: e.target.checked })} />
        <span className={done[s.id] ? "line-through opacity-70" : ""}>{s.text}</span></label></li>))}</ul>
    <button type="button" className="touch mt-4 rounded-md border border-pine px-4 py-2 font-semibold text-pine hover:bg-mint-soft" onClick={() => persist({})}>Reset checklist</button>
    <button type="button" className="touch ml-2 mt-4 rounded-md border border-line px-4 py-2" onClick={() => window.print()}>Print checklist</button>
  </section>);
}

export function SaveGuideButton({ slug, title }: { slug: string; title: string }) {
  const [saved, setSaved] = useState<boolean>(() => readStored<{ slug: string }[]>("howdoi-saved", []).some((x) => x.slug === slug));
  const toggle = async () => {
    try { const list = JSON.parse(localStorage.getItem("howdoi-saved") ?? "[]"); const next = saved ? list.filter((x: { slug: string }) => x.slug !== slug) : [...list, { slug, title, savedAt: new Date().toISOString() }];
      localStorage.setItem("howdoi-saved", JSON.stringify(next)); setSaved(!saved);
      if (!saved && "serviceWorker" in navigator) { const reg = await navigator.serviceWorker.ready.catch(() => null); reg?.active?.postMessage({ type: "CACHE_GUIDE", url: `/guides/${slug}` }); }
    } catch {}
  };
  return <button type="button" aria-pressed={saved} onClick={toggle} className="touch no-print rounded-md border border-pine px-4 py-2 font-semibold text-pine hover:bg-mint-soft">{saved ? "Saved on this device — tap to remove" : "Save this guide on this device"}</button>;
}

export function Feedback({ slug }: { slug: string }) {
  const [type, setType] = useState("helpful"); const [message, setMessage] = useState(""); const [status, setStatus] = useState("");
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setStatus("Sending…");
    const res = await fetch("/api/feedback", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ guideSlug: slug, type, message }) }).catch(() => null);
    setStatus(res?.ok ? "Thank you — your feedback was recorded for review." : "Feedback could not be recorded. Please try again."); if (res?.ok) setMessage(""); };
  return (<section aria-labelledby="fb-h" className="no-print mt-10 border-t border-line pt-6">
    <h2 id="fb-h" className="font-serif text-xl font-bold">Was this guide helpful?</h2>
    <form onSubmit={submit} className="mt-3 space-y-3">
      <fieldset><legend className="sr-only">Feedback type</legend><div className="flex flex-wrap gap-2">
        {[["helpful", "Helpful"], ["not_helpful", "Not helpful"], ["outdated", "Outdated information"], ["broken_link", "Broken link"], ["wrong_jurisdiction", "Wrong for my state"]].map(([v, l]) => (
          <label key={v} className="touch flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-3 py-2"><input type="radio" name="fbtype" value={v} checked={type === v} onChange={() => setType(v)} />{l}</label>))}
      </div></fieldset>
      <div><label htmlFor="fb-msg" className="font-medium">Anything to add? (optional)</label>
      <p id="fb-msg-hint" className="text-sm text-ink-soft">Never include account numbers, PINs, OTPs or ID numbers — they are automatically removed before storage.</p>
      <textarea id="fb-msg" aria-describedby="fb-msg-hint" className="mt-1 w-full rounded-md border border-line p-3" rows={3} maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} /></div>
      <button className="touch rounded-md bg-pine px-5 py-2 font-semibold text-white hover:bg-pine-dark" type="submit">Send feedback</button>
      <p role="status" aria-live="polite" className="text-sm">{status}</p>
    </form></section>);
}

export function LetterForm() {
  const [f, setF] = useState<LetterFields>(EMPTY_LETTER); const [letter, setLetter] = useState(""); const [note, setNote] = useState("");
  const set = (k: keyof LetterFields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const field = (id: keyof LetterFields, label: string, hint?: string, type = "text", autoComplete = "off") => (
    <div key={id}><label htmlFor={`lf-${id}`} className="font-medium">{label}</label>{hint ? <p id={`lf-${id}-hint`} className="text-sm text-ink-soft">{hint}</p> : null}
    <input id={`lf-${id}`} aria-describedby={hint ? `lf-${id}-hint` : undefined} type={type} className="mt-1 w-full rounded-md border border-line p-3" value={f[id]} onChange={set(id)} autoComplete={autoComplete} /></div>);
  return (<div>
    <div className="rounded-md border border-amber-warn/40 bg-amber-bg p-4 text-[0.95rem]"><strong>Privacy:</strong> this letter is created only on your device. Nothing you type here is sent to HowDoI or saved automatically. Never add your PIN, password, OTP, BVN, NIN or full card number.</div>
    <form className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setLetter(generateFailedTransferLetter(f)); setNote("Letter created on this device only."); }}>
      {field("fullName", "Your full name (optional)", undefined, "text", "name")}{field("bankName", "Your bank's name", undefined, "text", "organization")}
      {field("amount", "Amount", "Example: ₦25,000")}{field("date", "Date of transfer", undefined, "date")}
      {field("reference", "Transaction reference", "From your receipt or app — this is not your account number")}
      {field("priorComplaintRef", "Earlier complaint reference (if any)")}
      {field("resolution", "What you are asking the bank to do")}{field("contact", "Phone or email (only if you want it in the letter)", undefined, "text", "email")}
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="touch rounded-md bg-pine px-5 py-2 font-semibold text-white hover:bg-pine-dark">Create my letter</button>
        <button type="button" className="touch rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => { setF(EMPTY_LETTER); setLetter(""); setNote("Form cleared."); }}>Reset form</button>
      </div></form>
    {letter ? (<section aria-labelledby="letter-h" className="mt-6">
      <h2 id="letter-h" className="font-serif text-2xl font-bold">Your letter</h2><p role="status" className="text-sm text-ink-soft">{note}</p>
      <label htmlFor="letter-body" className="sr-only">Your letter — you can edit it before copying</label>
      <textarea id="letter-body" className="mt-3 w-full rounded-md border border-line bg-white p-4 font-serif" rows={16} value={letter} onChange={(e) => setLetter(e.target.value)} />
      <div className="no-print mt-3 flex flex-wrap gap-3">
        <button type="button" className="touch rounded-md bg-pine px-4 py-2 font-semibold text-white" onClick={async () => { await navigator.clipboard.writeText(letter).catch(() => {}); setNote("Copied — check it before you send it to your bank."); }}>Copy letter</button>
        <button type="button" className="touch rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => window.print()}>Print letter</button>
        <a className="touch inline-flex items-center rounded-md border border-line px-4 py-2 font-semibold" href={`data:text/plain;charset=utf-8,${encodeURIComponent(letter)}`} download="failed-transfer-complaint-letter.txt">Download as text file</a>
      </div>
      <p className="mt-3 text-sm text-ink-soft">Attachments reminder: your bank may ask for the transaction receipt — share it only through your bank&apos;s own app, branch or official channel, never through a link a stranger sends you.</p>
    </section>) : null}
  </div>);
}

export function SavedList() {
  const [list, setList] = useState<{ slug: string; title: string; savedAt: string }[]>(() => readStored("howdoi-saved", []));
  if (!list.length) return <p className="text-ink-soft">Nothing saved yet. Open a guide and tap “Save this guide on this device”.</p>;
  return (<div><ul className="space-y-3">{list.map((x) => (<li key={x.slug} className="rounded-md border border-line bg-white p-4">
    <a className="font-semibold text-pine underline" href={`/guides/${x.slug}`}>{x.title}</a>
    <p className="text-sm text-ink-soft">Saved {new Date(x.savedAt).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}. If you saved it for offline use, the copy on this device is from that date — check online for updates. Checklist progress is on the guide page.</p></li>))}</ul>
    <button type="button" className="touch mt-5 rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => { localStorage.removeItem("howdoi-saved"); Object.keys(localStorage).filter((k) => k.startsWith("howdoi-checklist-")).forEach((k) => localStorage.removeItem(k)); setList([]); }}>Clear all saved data on this device</button></div>);
}

export function RequestGuideForm() {
  const [topic, setTopic] = useState(""); const [state, setState] = useState("Nationwide (federal)"); const [status, setStatus] = useState("");
  const submit = async (e: React.FormEvent) => { e.preventDefault();
    const res = await fetch("/api/guide-requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ topic, state }) }).catch(() => null);
    setStatus(res?.ok ? "Thank you — your request was recorded. We cannot reply individually." : "Your request could not be recorded. Please try again."); if (res?.ok) setTopic(""); };
  return (<form onSubmit={submit} className="mt-5 space-y-4">
    <div><label htmlFor="rg-topic" className="font-medium">What do you need to do?</label>
    <p id="rg-hint" className="text-sm text-ink-soft">Describe the task only — never include account numbers, ID numbers, PINs or passwords. Sensitive-looking details are removed automatically.</p>
    <textarea id="rg-topic" aria-describedby="rg-hint" required minLength={5} maxLength={500} rows={4} className="mt-1 w-full rounded-md border border-line p-3" value={topic} onChange={(e) => setTopic(e.target.value)} /></div>
    <div><label htmlFor="rg-state" className="font-medium">Which state does this apply to?</label>
    <select id="rg-state" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={state} onChange={(e) => setState(e.target.value)}>
      {["Nationwide (federal)", "Lagos", "Abuja FCT", "Kano", "Rivers", "Oyo", "Other"].map((s) => <option key={s}>{s}</option>)}</select></div>
    <button className="touch rounded-md bg-pine px-5 py-2 font-semibold text-white hover:bg-pine-dark" type="submit">Request this guide</button>
    <p role="status" aria-live="polite">{status}</p></form>);
}

export function SwRegister() { useEffect(() => { if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {}); }, []); return null; }
