"use client";
import { useState } from "react";
import { renderLetter, missingFields, BLANK, BEFORE_YOU_SEND, BEFORE_YOU_SEND_REPEAT, templateBySlug, type FieldSchema, type Values } from "@/lib/templates";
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
    <p className="mt-1 italic">What you type here stays on your phone — it does not go anywhere, and we do not keep it.</p>
    <p className="mt-1">Never add your PIN, password, OTP, BVN, NIN or full account/card number.</p>
  </div>);
}
export const PRIVACY_REPEAT = "Privacy reminder: this letter was made only on this device. It was not sent to HowDoI and is not stored anywhere — copy, print or download it now if you want to keep it.";

/** "Before you send" checklist — UI chrome above the letter. Since
 *  2026-12-04 guidance lives ONLY here and in the panel below, never inside
 *  the letter text (the in-letter marker system was removed at the owner's
 *  instruction — the markers made the letter look dirty). */
export function BeforeYouSendChecklist() {
  return (<div className="mt-4 rounded-md border border-amber-warn/40 bg-amber-bg p-4" role="note" aria-label="Before you send">
    <p><strong>Before you send — check these three things:</strong></p>
    <ol className="mt-1 list-decimal pl-5">
      {BEFORE_YOU_SEND.map((item) => <li key={item}>{item}</li>)}
    </ol>
    <p className="mt-1 italic">{BEFORE_YOU_SEND_REPEAT}</p>
    <p className="mt-1 text-sm">Anything you have not filled in yet shows in the letter as a <strong>blank line</strong> — the list below tells you exactly which blanks are still empty.</p>
  </div>);
}

const friendlyLabel = (label: string) => label.replace(/\s*\(optional\)\s*/i, "").trim();

/** "Still to fill in" panel — UI chrome beside the letter, NEVER part of
 *  copy / download / mailto output. Lists each field whose absence leaves a
 *  blank in the letter, by its friendly label; it shrinks as the visitor
 *  fills the form and becomes a quiet "complete" note when none are left. */
export function StillToFillIn({ slug, values }: { slug: string; values: Values }) {
  const template = templateBySlug(slug)!;
  const missing = missingFields(template, values);
  if (!missing.length) {
    return (<div className="mt-4 rounded-md border border-pine/40 bg-mint-soft p-4" role="status" aria-label="Letter complete">
      <p><strong>Your letter is complete</strong> — every blank is filled in. Read it once before you send it.</p>
    </div>);
  }
  return (<div className="mt-4 rounded-md border border-amber-warn/40 bg-amber-bg p-4" role="note" aria-label="Still to fill in">
    <p><strong>Still to fill in:</strong></p>
    <ul className="mt-1 list-disc pl-5">
      {missing.map((f) => <li key={f.id}>{friendlyLabel(f.label)}</li>)}
    </ul>
    <p className="mt-1 text-sm">Fill these in the form above and create the letter again — or print the letter and write them in by hand.</p>
  </div>);
}

/** Render letter text with its underscore blanks styled as writing lines.
 *  The text itself stays plain (copy/download/mailto use it untouched);
 *  only the on-screen presentation is styled. */
export function LetterText({ text }: { text: string }) {
  const parts = text.split(BLANK);
  return (<>{parts.map((part, i) => (<span key={i}>{part}{i < parts.length - 1 ? <span className="letter-blank" role="img" aria-label="blank — still to fill in">{BLANK}</span> : null}</span>))}</>);
}

const PRIOR_IDS = ["priorComplaintDate", "priorRef"];

export function TemplateForm({ slug }: { slug: string }) {
  const template = templateBySlug(slug)!;
  const initial: Values = { situation: template.fields.find((f) => f.id === "situation")?.options?.[0]?.value ?? "", resolution: template.resolutions[0]?.value ?? "" };
  const [v, setV] = useState<Values>(initial);
  const [letter, setLetter] = useState(""); const [subject, setSubject] = useState("");
  const [note, setNote] = useState(""); const [error, setError] = useState("");
  const [priorOn, setPriorOn] = useState(false);
  const [editing, setEditing] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  const generate = (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    // The "I already raised this before" toggle is the control for the
    // prior-complaint and escalation paragraphs: off means those answers
    // do not reach the letter at all.
    const effective: Values = priorOn ? v : { ...v, priorComplaintDate: "", priorRef: "" };
    try {
      const r = renderLetter(template, effective);
      setLetter(r.body); setSubject(r.subject); setEditing(false);
      const warn = r.warnings.length ? ` Warning: ${r.warnings.join(" ")}` : "";
      setNote(r.missing.length
        ? `Letter created on this device only. Nothing was sent anywhere. Some blanks are still empty — the “Still to fill in” list shows which.${warn}`
        : `Letter created on this device only. Nothing was sent anywhere.${warn}`);
    } catch (err) { setLetter(""); setError(err instanceof Error ? err.message : "Could not create the letter."); }
  };
  // Complaint-contacts registry: when the institution the visitor picked has
  // a registry entry with an email, pre-fill it as the mailto recipient.
  // Emails come ONLY from src/lib/contacts.ts — never hard-coded here.
  const institutionField = template.fields.find((f) => f.listGroup);
  const institutionContact = institutionField ? contactByInstitutionName(v[institutionField.id] ?? "") : null;
  const institutionEmail = institutionContact ? primaryEmail(institutionContact) : null;
  const institutionVerified = institutionContact ? getContactVerification(institutionContact).verdict === "genuine_verified" : false;
  // ONE version of the letter: the text in the preview/editor is exactly
  // what copy, download and the email app use. No marked/clean split.
  const mailto = `mailto:${institutionEmail ?? ""}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(letter)}`;

  const renderField = (f: FieldSchema) => (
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
  );
  const priorFields = template.fields.filter((f) => PRIOR_IDS.includes(f.id));
  const mainFields = template.fields.filter((f) => !PRIOR_IDS.includes(f.id));

  return (<div>
    <PrivacyAssurance />
    <p className="mt-3 text-sm text-ink-soft">Template status: <strong>Draft</strong> — {template.reviewNote}</p>
    {template.haveReady?.length ? (
      <div className="mt-4 rounded-md border border-line bg-white p-4">
        <p className="font-semibold">What to have ready</p>
        <ul className="mt-1 list-disc space-y-1 pl-6">{template.haveReady.map((h) => <li key={h}>{h}</li>)}</ul>
      </div>
    ) : null}
    <form className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={generate}>
      {mainFields.map(renderField)}
      {priorFields.length ? (
        <div className="rounded-md border border-line p-4 sm:col-span-2">
          <label htmlFor="tf-prior-toggle" className="flex items-start gap-3 font-medium">
            <input id="tf-prior-toggle" type="checkbox" className="touch mt-1 h-5 w-5 shrink-0" checked={priorOn} onChange={(e) => setPriorOn(e.target.checked)} />
            <span>I already raised this matter before
              <span className="block text-sm font-normal text-ink-soft">Tick this only if you complained or wrote before and it was not resolved — it adds a follow-up paragraph and a stronger closing line to your letter. Leave it unticked for a first complaint.</span>
            </span>
          </label>
          {priorOn ? <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">{priorFields.map(renderField)}</div> : null}
        </div>
      ) : null}
      <div>
        <label htmlFor="tf-resolution" className="font-medium">What are you asking for?</label>
        <select id="tf-resolution" className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={v.resolution ?? ""} onChange={set("resolution")}>
          {template.resolutions.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="touch rounded-md bg-pine px-5 py-2 font-semibold text-white hover:bg-pine-dark">Create my letter</button>
        <button type="button" className="touch rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => { setV(initial); setPriorOn(false); setLetter(""); setSubject(""); setEditing(false); setNote("Form cleared."); setError(""); }}>Reset form</button>
      </div>
    </form>
    {error ? <p role="alert" className="mt-4 rounded-md border border-red-300 bg-red-50 p-4 font-medium">{error}</p> : null}
    {letter ? (<section aria-labelledby="letter-h" className="result-in mt-6">
      <h2 id="letter-h" className="font-serif text-2xl font-bold">Your letter</h2>
      <p role="status" className="text-sm text-ink-soft">{note}</p>
      <p className="mt-1 text-sm font-medium">{PRIVACY_REPEAT}</p>
      <BeforeYouSendChecklist />
      <StillToFillIn slug={slug} values={v} />
      <p className="mt-4 text-sm"><strong>Subject:</strong> <LetterText text={subject} /></p>
      {editing ? (
        <>
          <label htmlFor="letter-body" className="sr-only">Your letter — you can edit it before copying</label>
          <textarea id="letter-body" className="mt-3 w-full rounded-md border border-line bg-white p-4 font-serif" rows={18} value={letter} onChange={(e) => setLetter(e.target.value)} />
        </>
      ) : (
        <div className="mt-3 whitespace-pre-wrap rounded-md border border-line bg-white p-4 font-serif" aria-label="Your letter">
          <LetterText text={letter} />
        </div>
      )}
      <div className="no-print mt-3 flex flex-wrap gap-3">
        <button type="button" className="touch rounded-md bg-pine px-4 py-2 font-semibold text-white" onClick={async () => { await navigator.clipboard.writeText(`Subject: ${subject}\n\n${letter}`).catch(() => {}); setNote("Letter copied. Read it once before you send it."); }}>Copy letter</button>
        <button type="button" className="touch rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => setEditing(!editing)}>{editing ? "Done editing — back to reading view" : "Edit the letter"}</button>
        <button type="button" className="touch rounded-md border border-pine px-4 py-2 font-semibold text-pine" onClick={() => window.print()}>Print letter</button>
        <a className="touch inline-flex items-center rounded-md border border-line px-4 py-2 font-semibold" href={`data:text/plain;charset=utf-8,${encodeURIComponent(`Subject: ${subject}\n\n${letter}`)}`} download={`${template.slug}.txt`}>Download letter</a>
        <a className="touch inline-flex items-center rounded-md bg-pine px-4 py-2 font-semibold text-white" href={mailto}>Open in my email app</a>
      </div>
      <div className="mt-4 rounded-md border border-pine/40 bg-mint-soft p-4 text-sm" role="note" aria-label="A note for you">
        <p><strong>A note for you</strong> — this is not part of the letter:</p>
        <p className="mt-1">{template.closingNote}</p>
        <p className="mt-1">Before you send, check once more that you have <strong>not</strong> included your PIN, password, OTP, BVN, NIN or full account/card number anywhere in the letter.</p>
      </div>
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
