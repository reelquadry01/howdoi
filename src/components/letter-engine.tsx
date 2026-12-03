"use client";
import { useState } from "react";
import { renderLetter, cleanLetterText, BEFORE_YOU_SEND, BEFORE_YOU_SEND_PIDGIN, templateBySlug, type Values } from "@/lib/templates";
import { INSTITUTION_GROUPS } from "@/lib/data";
import { contactByInstitutionName, getContactVerification, primaryEmail } from "@/lib/contacts";

/** Privacy assurance — shown on EVERY tool, before the form.
 *  Tool-scoped and literally true for these tools: generation is in-browser
 *  state only (tests/templates-engine.test.ts guards this component's file
 *  against any network or persistence use). It makes no claim about other parts of
 *  the site (e.g. guide checklists, which do save progress on the device). */
export function PrivacyAssurance() {
  return (<div className="rounded-md border border-pine/40 bg-mint-soft p-4 text-[0.95rem]" role="note" aria-label="Privacy assurance">
    <p><strong>Your information stays on your phone — rest assured.</strong></p>
    <p className="mt-1">Everything you type in this tool stays on this device. It is <strong>not sent to HowDoI</strong>, <strong>not stored on any server</strong>, and <strong>nothing is saved</strong> — the letter is made right here on your phone, without AI. Close this page and what you typed is gone, unless you copy, print or download the letter yourself.</p>
    <p className="mt-1 italic">Wetin you type here dey stay for your phone — e no dey go anywhere, and we no dey keep am.</p>
    <p className="mt-1">Never add your PIN, password, OTP, BVN, NIN or full account/card number.</p>
  </div>);
}
export const PRIVACY_REPEAT = "Privacy reminder: this draft was made only on this device. It was not sent to HowDoI and is not stored anywhere — copy, print or download it now if you want to keep it.";

/** "Before you send" checklist — shown ABOVE the draft. The same checklist is
 *  the draft's first DELETE-marked block in the text itself, so it travels
 *  with a copied working draft too. Wording: Temi (plain + Pidgin), reviewed
 *  by Yewande for one-read clarity. */
export function BeforeYouSendChecklist() {
  return (<div className="mt-4 rounded-md border border-amber-warn/40 bg-amber-bg p-4" role="note" aria-label="Before you send">
    <p><strong>Before you send — check these three things:</strong></p>
    <ol className="mt-1 list-decimal pl-5">
      {BEFORE_YOU_SEND.map((item) => <li key={item}>{item}</li>)}
    </ol>
    <p className="mt-1 italic">{BEFORE_YOU_SEND_PIDGIN}</p>
    <p className="mt-1 text-sm">The draft below is your <strong>working draft</strong>: lines marked <strong>DELETE</strong> are instructions for you, not part of the letter. Edit it, delete what does not apply to you — or use <strong>Copy clean version</strong> and we will remove every marked line and placeholder for you. Check the clean version once before you send it.</p>
  </div>);
}

export function TemplateForm({ slug }: { slug: string }) {
  const template = templateBySlug(slug)!;
  const initial: Values = { situation: template.fields.find((f) => f.id === "situation")?.options?.[0]?.value ?? "", resolution: template.resolutions[0]?.value ?? "" };
  const [v, setV] = useState<Values>(initial);
  const [letter, setLetter] = useState(""); const [subject, setSubject] = useState("");
  const [note, setNote] = useState(""); const [error, setError] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  const generate = (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    try {
      const r = renderLetter(template, v);
      setLetter(r.body); setSubject(r.subject);
      setNote(r.warnings.length ? `Letter created on this device only. Warning: ${r.warnings.join(" ")}` : "Letter created on this device only. Nothing was sent anywhere.");
    } catch (err) { setLetter(""); setError(err instanceof Error ? err.message : "Could not create the letter."); }
  };
  // Complaint-contacts registry: when the institution the visitor picked has
  // a registry entry with an email, pre-fill it as the mailto recipient.
  // Emails come ONLY from src/lib/contacts.ts — never hard-coded here.
  const institutionField = template.fields.find((f) => f.listGroup);
  const institutionContact = institutionField ? contactByInstitutionName(v[institutionField.id] ?? "") : null;
  const institutionEmail = institutionContact ? primaryEmail(institutionContact) : null;
  const institutionVerified = institutionContact ? getContactVerification(institutionContact).verdict === "genuine_verified" : false;
  // Clean version: derived live from whatever is in the editor right now, so
  // it follows the visitor's own edits. Mail, clean copy and clean download
  // all use it — the marked working draft never goes to the institution.
  const cleanBody = letter ? cleanLetterText(letter) : "";
  const cleanSubject = subject ? cleanLetterText(subject) : "";
  const mailto = `mailto:${institutionEmail ?? ""}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(cleanBody)}`;
  return (<div>
    <PrivacyAssurance />
    <p className="mt-3 text-sm text-ink-soft">Template status: <strong>Draft</strong> — {template.reviewNote}</p>
    <form className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={generate}>
      {template.fields.map((f) => (
        <div key={f.id} className={f.kind === "short-text" ? "sm:col-span-2" : ""}>
          <label htmlFor={`tf-${f.id}`} className="font-medium">{f.label}</label>
          {f.hint ? <p id={`tf-${f.id}-hint`} className="text-sm text-ink-soft">{f.hint}</p> : null}
          {f.kind === "select" ? (
            <select id={`tf-${f.id}`} className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={v[f.id] ?? ""} onChange={set(f.id)}>
              {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          ) : f.kind === "short-text" ? (
            <input id={`tf-${f.id}`} aria-describedby={f.hint ? `tf-${f.id}-hint` : undefined} className="mt-1 w-full rounded-md border border-line p-3" value={v[f.id] ?? ""} onChange={set(f.id)} maxLength={f.maxLength ?? 140} autoComplete="off" />
          ) : (
            <>
            <input id={`tf-${f.id}`} aria-describedby={f.hint ? `tf-${f.id}-hint` : undefined} type={f.kind === "date" ? "date" : "text"} inputMode={f.kind === "amount" ? "decimal" : undefined} className="mt-1 w-full rounded-md border border-line p-3" value={v[f.id] ?? ""} onChange={set(f.id)} maxLength={f.maxLength} autoComplete={f.autoComplete ?? "off"} list={f.listGroup ? `tf-${f.id}-list` : undefined} />
            {f.listGroup ? (<datalist id={`tf-${f.id}-list`}>{(INSTITUTION_GROUPS[f.listGroup] ?? []).map((name) => <option key={name} value={name} />)}</datalist>) : null}
            </>
          )}
        </div>
      ))}
      <div>
        <label htmlFor="tf-resolution" className="font-medium">What are you asking for?</label>
        <select id="tf-resolution" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={v.resolution ?? ""} onChange={set("resolution")}>
          {template.resolutions.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="touch rounded-md bg-pine px-5 py-2 font-semibold text-white hover:bg-pine-dark">Create my letter</button>
        <button type="button" className="touch rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => { setV(initial); setLetter(""); setNote("Form cleared."); setError(""); }}>Reset form</button>
      </div>
    </form>
    {error ? <p role="alert" className="mt-4 rounded-md border border-red-300 bg-red-50 p-4 font-medium">{error}</p> : null}
    {letter ? (<section aria-labelledby="letter-h" className="result-in mt-6">
      <h2 id="letter-h" className="font-serif text-2xl font-bold">Your letter</h2>
      <p role="status" className="text-sm text-ink-soft">{note}</p>
      <p className="mt-1 text-sm font-medium">{PRIVACY_REPEAT}</p>
      <BeforeYouSendChecklist />
      <p className="mt-3 text-sm"><strong>Subject:</strong> {subject}</p>
      <label htmlFor="letter-body" className="sr-only">Your working draft — lines marked DELETE are instructions for you; you can edit it before copying</label>
      <textarea id="letter-body" className="mt-3 w-full rounded-md border border-line bg-white p-4 font-serif" rows={18} value={letter} onChange={(e) => setLetter(e.target.value)} />
      <div className="no-print mt-3 flex flex-wrap gap-3">
        <button type="button" className="touch rounded-md bg-pine px-4 py-2 font-semibold text-white" onClick={async () => { await navigator.clipboard.writeText(`Subject: ${cleanSubject}\n\n${cleanBody}`).catch(() => {}); setNote("Clean version copied — every DELETE line and placeholder was removed. Read it once before you send it."); }}>Copy clean version</button>
        <button type="button" className="touch rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={async () => { await navigator.clipboard.writeText(`Subject: ${subject}\n\n${letter}`).catch(() => {}); setNote("Working draft copied — it still has the DELETE marks, for your editing."); }}>Copy working draft</button>
        <button type="button" className="touch rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => window.print()}>Print letter</button>
        <a className="touch inline-flex items-center rounded-md border border-line px-4 py-2 font-semibold" href={`data:text/plain;charset=utf-8,${encodeURIComponent(`Subject: ${cleanSubject}\n\n${cleanBody}`)}`} download={`${template.slug}-clean.txt`}>Download clean version</a>
        <a className="touch inline-flex items-center rounded-md border border-line px-4 py-2 font-semibold" href={`data:text/plain;charset=utf-8,${encodeURIComponent(`Subject: ${subject}\n\n${letter}`)}`} download={`${template.slug}.txt`}>Download working draft</a>
        <a className="touch inline-flex items-center rounded-md bg-pine px-4 py-2 font-semibold text-white" href={mailto}>Open in my email app</a>
      </div>
      <p className="mt-2 text-sm text-ink-soft">“Open in my email app”, “Copy clean version” and “Download clean version” all use the <strong>clean version</strong> — no DELETE lines, no placeholders. The working draft, with its marks, is only for your editing.</p>
      {institutionContact && institutionEmail ? (
        <p className="mt-3 rounded-md border border-pine/40 bg-mint-soft p-3 text-sm">
          We found <strong>{institutionContact.name}</strong> in our complaint contacts directory, so “Open in my email app” will address the letter to its official complaint email: <strong>{institutionEmail}</strong> ({institutionContact.officialDomain}).{" "}
          {institutionVerified
            ? "This contact is verified genuine."
            : <><strong>Not yet verified</strong> — we found it on the institution&apos;s own website, but our independent check is not finished. Check the address carefully before you send.</>}
        </p>
      ) : (
        <p className="mt-3 text-sm text-ink-soft">We do not have a confirmed complaint email for the institution you entered, so no address is pre-filled — check the address on the institution&apos;s own official website before you send.</p>
      )}
      <p className="mt-3 text-sm text-ink-soft">“Open in my email app” only opens your own email app with the letter filled in — HowDoI never sends mail for you. You choose the address and press send yourself.</p>
    </section>) : null}
  </div>);
}
