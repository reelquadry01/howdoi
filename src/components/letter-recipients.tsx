"use client";
import { useState } from "react";
import Link from "next/link";
import { defaultRecipientIssue, ISSUE_OPTIONS, parseRecipients, recipientMailto, recipientSuggestions, type RecipientIssue, type RecipientSuggestion } from "@/lib/letter-recipients";

const fieldClass = "ui-field [overflow-wrap:anywhere]";
export function LetterRecipients({ slug, institution, priorComplaint, subject, body, initialIssueOverride, letterKind }: { slug: string; institution: string; priorComplaint: boolean; subject: string; body: string; initialIssueOverride?: RecipientIssue; letterKind?: string }) {
  const initialIssue = initialIssueOverride ?? defaultRecipientIssue(slug, institution);
  const [issue, setIssue] = useState<RecipientIssue>(initialIssue);
  const [followUp, setFollowUp] = useState(false);
  const [to, setTo] = useState(recipientSuggestions(institution, initialIssue, false, { kind: letterKind }).primary?.address ?? "");
  const [cc, setCc] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [feedback, setFeedback] = useState("");
  const routing = recipientSuggestions(institution, issue, followUp && priorComplaint, { kind: letterKind });
  const mailto = recipientMailto(to, cc, subject, body);
  const valid = parseRecipients(to).valid && parseRecipients(cc).valid;
  const addresses = [...parseRecipients(to).addresses, ...parseRecipients(cc).addresses];
  const choices = [...routing.provider, ...routing.internal, ...routing.regulators];
  const hasManual = addresses.some((a) => !choices.some((p) => p.address.toLowerCase() === a));
  const hasRegulator = addresses.some((a) => routing.regulators.some((p) => p.address.toLowerCase() === a));
  const add = (address: string, target: "to" | "cc") => {
    const other = target === "to" ? cc : to;
    const current = target === "to" ? to : cc;
    if (parseRecipients(current).addresses.includes(address.toLowerCase()) || parseRecipients(other).addresses.includes(address.toLowerCase())) return;
    const next = [current.trim(), address].filter(Boolean).join(", ");
    if (target === "to") setTo(next); else setCc(next);
    setConfirmed(false);
  };
  const changeIssue = (next: RecipientIssue) => {
    setIssue(next); setFollowUp(false); setCc(""); setConfirmed(false); setTo(recipientSuggestions(institution, next, false, { kind: letterKind }).primary?.address ?? "");
  };
  const renderSuggestion = (p: RecipientSuggestion) => <li key={p.address} className="rounded-md border border-line bg-white p-3">
    <p className="font-semibold">{p.institution}</p><p className="text-sm text-ink-soft">{p.purpose}</p>
    <p className="mt-1 text-sm font-mono [overflow-wrap:anywhere]">{p.address}</p>
    {p.reason ? <p className="mt-1 text-sm text-ink-soft">{p.reason}</p> : null}
    <p className="mt-1 text-sm">{p.basis === "verified" ? <strong>Verified genuine contact</strong> : <strong>Listed — not yet verified</strong>} · <a className="underline" href={p.sourceUrl} target="_blank" rel="noopener noreferrer">Official source</a> · Registry checked {p.checkedAt}</p>
    <div className="mt-2 flex flex-wrap gap-2">
      {p.kind !== "regulator" ? <button type="button" className="touch rounded-md border border-pine px-3 text-sm font-semibold text-pine disabled:opacity-50" onClick={() => add(p.address, "to")} disabled={addresses.includes(p.address.toLowerCase())}>Add to To</button> : null}
      <button type="button" className="touch rounded-md border border-pine px-3 text-sm font-semibold text-pine disabled:opacity-50" onClick={() => add(p.address, "cc")} disabled={addresses.includes(p.address.toLowerCase())}>Add to Cc</button>
    </div>
  </li>;
  return <section className="no-print mt-5 ui-panel" aria-labelledby="recipient-h" translate="no">
    <h3 id="recipient-h" className="font-serif text-xl font-bold">Who should receive this email?</h3>
    <p className="mt-1 text-sm text-ink-soft">We suggest relevant complaint contacts for your issue. You decide who receives the letter; nothing is sent automatically.</p>
    <label className="mt-3 block font-medium" htmlFor="recipient-issue">Issue category</label>
    <select id="recipient-issue" className={fieldClass} value={issue} onChange={(e) => changeIssue(e.target.value as RecipientIssue)}>{ISSUE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
    <p className="mt-3 text-sm"><strong>Institution:</strong> {institution || "Not specified"}.</p>
    {routing.contact?.departments?.length ? <p className="mt-1 text-sm text-ink-soft">Departments at this institution: {routing.contact.departments.join("; ")}. If your letter is printed, address it to the department that fits your issue.</p> : null}
    {routing.contact?.address ? <p className="mt-1 text-sm text-ink-soft">Postal address published by the institution: {routing.contact.address}.</p> : null}
    {!routing.compatible ? <p className="mt-2 text-sm text-ink-soft">This institution does not match the selected issue category, so no mailbox is suggested. Check the category above, or confirm the address through the institution’s own website and enter it manually.</p> : null}
    {routing.compatible && !routing.primary && !routing.listed.length ? <p className="mt-2 text-sm text-ink-soft">No appropriate independently corroborated mailbox was found for this institution and issue. Confirm the address through the institution’s own website, then enter it manually.</p> : null}
    {routing.contact && !routing.contact.emails.length && routing.contact.phones.length ? <p className="mt-2 text-sm text-ink-soft">This institution publishes phone lines rather than an email address: {routing.contact.phones.join(", ")}. You can still prepare your letter here and read or hand it over during the call or a visit.</p> : null}
    {issue === "fraud" ? <p className="mt-2 text-sm font-semibold">For unauthorised transactions, contact your bank urgently through its official app or phone; do not wait for an email reply.</p> : null}
    <label htmlFor="recipient-to" className="mt-4 block font-medium">To — primary recipient(s)</label>
    <input id="recipient-to" className={fieldClass} value={to} onChange={(e) => { setTo(e.target.value); setConfirmed(false); }} placeholder="complaints@example.com" inputMode="email" autoComplete="off" spellCheck={false} />
    <label htmlFor="recipient-cc" className="mt-3 block font-medium">Cc — optional copied parties</label>
    <input id="recipient-cc" className={fieldClass} value={cc} onChange={(e) => { setCc(e.target.value); setConfirmed(false); }} placeholder="Add only relevant parties" inputMode="email" autoComplete="off" spellCheck={false} />
    <p className="mt-1 text-sm text-ink-soft">Separate addresses with commas or semicolons. All To and Cc recipients can read the letter and see one another's addresses.</p>
    {routing.provider.length ? <details className="mt-4"><summary className="touch cursor-pointer font-semibold">Institution mailboxes ({routing.provider.length})</summary><ul className="mt-2 space-y-2">{routing.provider.map(renderSuggestion)}</ul></details> : null}
    {routing.listed.length ? <div className="mt-4"><p className="font-semibold text-sm">Listed by the institution — not yet verified</p><p className="mt-1 text-sm text-ink-soft">This address is published by the institution itself, but we have not yet confirmed it from a second official source. Check it on the institution’s own website before you send anything sensitive, and tick the confirmation below if you add it.</p><ul className="mt-2 space-y-2">{routing.listed.map(renderSuggestion)}</ul></div> : null}
    {priorComplaint ? <label className="mt-4 flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={followUp} onChange={(e) => { setFollowUp(e.target.checked); setCc(""); setConfirmed(false); }} /><span>I have already complained and checked that escalation is appropriate for my case. Show optional escalation contacts.</span></label> : <p className="mt-4 text-sm">Start with the provider. To see escalation suggestions, add the earlier complaint date or reference in the letter form and generate again.</p>}
    {followUp && priorComplaint ? <div className="mt-3 space-y-2">
      <p className="text-sm">Only copy a regulator when relevant and after checking its escalation rules. A Cc is not necessarily a formal complaint; a separate submission may be required.</p>
      {routing.internal.length ? <><p className="font-semibold text-sm">Internal escalation</p><ul className="space-y-2">{routing.internal.map(renderSuggestion)}</ul></> : null}
      {routing.regulators.length ? <><p className="font-semibold text-sm">Relevant regulator — optional Cc</p><ul className="space-y-2">{routing.regulators.map(renderSuggestion)}</ul></> : <p className="text-sm text-ink-soft">{issue === "electricity" ? "The correct escalation body depends on your state and service area. We do not guess a Forum Office or state regulator email." : "No independently corroborated escalation mailbox is available for this category."}</p>}
    </div> : null}
    <p className="mt-3 text-sm"><Link href="/complaint-contacts" className="underline font-semibold">Browse official complaint contacts and escalation routes</Link></p>
    {!valid ? <p role="alert" className="mt-2 text-sm text-red-700">Enter valid email addresses (up to ten per field).</p> : null}
    {hasManual || hasRegulator ? <label className="mt-3 flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} /><span>I independently checked the additional addresses and confirm that each recipient needs to see this information.</span></label> : null}
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {mailto && (!(hasManual || hasRegulator) || confirmed) ? <a className="ui-primary" href={mailto}>Open in my email app</a> : <button type="button" className="ui-primary opacity-50" disabled>Open in my email app</button>}
      <button type="button" className="ui-secondary" disabled={!valid || !to.trim()} onClick={async () => { try { await navigator.clipboard.writeText("To: " + parseRecipients(to).addresses.join(", ") + "\nCc: " + parseRecipients(cc).addresses.filter((a) => !parseRecipients(to).addresses.includes(a)).join(", ")); setFeedback("Recipients copied."); } catch { setFeedback("Could not copy. Select and copy the addresses manually."); } }}>Copy recipients</button>
    </div>
    <p role="status" className="mt-1 text-sm">{feedback}</p>
    <p className="mt-2 text-sm text-ink-soft">Your email app opens with To, Cc, subject and letter filled in. Review all details and remove unnecessary personal information before sending. HowDoI never sends your email.</p>
  </section>;
}
