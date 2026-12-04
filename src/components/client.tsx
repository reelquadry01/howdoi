"use client";
import { useEffect, useState } from "react";
import { generateFailedTransferLetter, EMPTY_LETTER, type LetterFields } from "@/lib/templates";
import { requestCategoryGroups, requestStateOptions } from "@/lib/dropdowns";
import { sectionPathLabel } from "@/lib/taxonomy";

function readStored<T>(key: string, fallback: T): T { if (typeof window === "undefined") return fallback; try { const raw = window.localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; } }
{/* The old standalone Checklist component was retired 2026-12-03: guide
    progress now lives in ONE store (lib/guide-progress) behind the
    interactive guide experience (components/guide-experience) — the
    "You will need" ticks, step done-marks and step position share it.
    The storage key (`howdoi-checklist-<slug>`) is unchanged, so progress
    saved by this older component is still read by the new one. */}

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
  const [category, setCategory] = useState(sectionPathLabel(slug) ?? "");
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setStatus("Sending…");
    const res = await fetch("/api/feedback", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ guideSlug: slug, type, message, category }) }).catch(() => null);
    setStatus(res?.ok ? "Thank you — your feedback was recorded for review." : "Feedback could not be recorded. Please try again."); if (res?.ok) setMessage(""); };
  return (<section aria-labelledby="fb-h" className="no-print mt-10 border-t border-line pt-6">
    <h2 id="fb-h" className="font-serif text-xl font-bold">Was this guide helpful?</h2>
    <form onSubmit={submit} className="mt-3 space-y-3">
      <fieldset><legend className="sr-only">Feedback type</legend><div className="flex flex-wrap gap-2">
        {[["helpful", "Helpful"], ["not_helpful", "Not helpful"], ["outdated", "Outdated information"], ["broken_link", "Broken link"], ["wrong_jurisdiction", "Wrong for my state"]].map(([v, l]) => (
          <label key={v} className="touch flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-3 py-2"><input type="radio" name="fbtype" value={v} checked={type === v} onChange={() => setType(v)} />{l}</label>))}
      </div></fieldset>
      <div><label htmlFor="fb-category" className="font-medium">What part of HowDoI is this about?</label>
      <select id="fb-category" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">General — not one topic</option>
        {requestCategoryGroups().map((g) => (<optgroup key={g.section} label={g.section}>{g.options.map((o) => <option key={o} value={o}>{o}</option>)}</optgroup>))}
        <option value="Something else">Something else</option>
      </select></div>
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
  const [cleared,setCleared] = useState(false);
  return (<div>{!list.length?<p className="text-ink-soft">No saved guides. Complaint cases may still be stored separately.</p>:null}<ul className="space-y-3">{list.map((x) => (<li key={x.slug} className="rounded-md border border-line bg-white p-4">
    <a className="font-semibold text-pine underline" href={`/guides/${x.slug}`}>{x.title}</a>
    <p className="text-sm text-ink-soft">Saved {new Date(x.savedAt).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}. If you saved it for offline use, the copy on this device is from that date — check online for updates. Checklist progress is on the guide page.</p></li>))}</ul>
    <button type="button" className="touch mt-5 rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => { if (!window.confirm("Clear saved guides, checklists and complaint cases on this device?")) return; localStorage.removeItem("howdoi-saved"); localStorage.removeItem("howdoi-complaints-v1"); Object.keys(localStorage).filter((k) => k.startsWith("howdoi-checklist-") || k.startsWith("howdoi-progress-")).forEach((k) => localStorage.removeItem(k)); setList([]); setCleared(true); }}>Clear all saved data on this device</button>{cleared?<p role="status" className="mt-2 text-sm">Saved guides, checklists and complaint cases cleared.</p>:null}</div>);
}

export function RequestGuideForm() {
  const [topic, setTopic] = useState(""); const [state, setState] = useState("Nationwide (federal)"); const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const submit = async (e: React.FormEvent) => { e.preventDefault();
    const res = await fetch("/api/guide-requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ topic, state, category }) }).catch(() => null);
    setStatus(res?.ok ? "Thank you — your request was recorded. We cannot reply individually." : "Your request could not be recorded. Please try again."); if (res?.ok) setTopic(""); };
  return (<form onSubmit={submit} className="mt-5 space-y-4">
    <div><label htmlFor="rg-topic" className="font-medium">What do you need to do?</label>
    <p id="rg-hint" className="text-sm text-ink-soft">Describe the task only — never include account numbers, ID numbers, PINs or passwords. Sensitive-looking details are removed automatically.</p>
    <textarea id="rg-topic" aria-describedby="rg-hint" required minLength={5} maxLength={500} rows={4} className="mt-1 w-full rounded-md border border-line p-3" value={topic} onChange={(e) => setTopic(e.target.value)} /></div>
    <div><label htmlFor="rg-category" className="font-medium">Which topic is it closest to?</label>
    <select id="rg-category" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={category} onChange={(e) => setCategory(e.target.value)}>
      <option value="">Choose the closest topic…</option>
      {requestCategoryGroups().map((g) => (<optgroup key={g.section} label={g.section}>{g.options.map((o) => <option key={o} value={o}>{o}</option>)}</optgroup>))}
      <option value="Something else">Something else</option>
    </select></div>
    <div><label htmlFor="rg-state" className="font-medium">Which state does this apply to?</label>
    <select id="rg-state" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={state} onChange={(e) => setState(e.target.value)}>
      {requestStateOptions().map((s) => <option key={s}>{s}</option>)}</select></div>
    <button className="touch rounded-md bg-pine px-5 py-2 font-semibold text-white hover:bg-pine-dark" type="submit">Request this guide</button>
    <p role="status" aria-live="polite">{status}</p></form>);
}

export function SwRegister() { useEffect(() => { if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {}); }, []); return null; }
