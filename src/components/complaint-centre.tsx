"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { calendarReminder } from "@/lib/smart-actions";
import { CASE_KEY, ISSUES, STAGES, parseCases, dateKey, dueForFollowUp, issueById, validDate, type ComplaintCase, type IssueId, type Stage } from "@/lib/problem-tools";
const input = "ui-field";
export function ComplaintCentre({ institutions }: { institutions: { id: string; name: string; sector: string }[] }) {
  const [cases,setCases] = useState<ComplaintCase[]>([]); const [ready,setReady] = useState(false); const [notice,setNotice] = useState("");
  const [issue,setIssue] = useState<IssueId>("transfer"); const [institution,setInstitution] = useState(""); const [followUp,setFollowUp] = useState("");
  const [filter,setFilter] = useState("open"); const today = dateKey();
  useEffect(() => { try { setCases(parseCases(localStorage.getItem(CASE_KEY))); const requested=new URLSearchParams(window.location.search).get("issue"); if(requested&&issueById(requested))setIssue(requested as IssueId); } catch { setNotice("Browser storage is unavailable."); } setReady(true); }, []);
  function save(next: ComplaintCase[]) { try { localStorage.setItem(CASE_KEY,JSON.stringify(next)); setCases(next); setNotice("Saved on this device."); } catch { setNotice("Could not save. Browser storage may be disabled or full."); } }
  function update(id:string, patch:Partial<ComplaintCase>) { save(cases.map(c => c.id === id ? {...c,...patch,updated:today} : c)); }
  const current = issueById(issue)!;
  const visible = cases.filter(c => filter === "all" || (filter === "open" ? c.stage !== "resolved" : filter === "due" ? dueForFollowUp(c,today) : c.stage === "resolved"));
  return <div className="notranslate" translate="no">
    <p className="ui-note">Optional local storage only. Anyone using this browser can see saved cases. Do not enter account numbers, personal identifiers or complaint contents. This tracker does not contact institutions. You can optionally export a follow-up date to your own calendar.</p>
    <div className="mt-5 grid grid-cols-3 gap-2">{[["Open",cases.filter(c=>c.stage!=="resolved").length],["Due",cases.filter(c=>dueForFollowUp(c,today)).length],["Resolved",cases.filter(c=>c.stage==="resolved").length]].map(([label,n])=><div key={label} className="ui-kpi" data-tone={label==="Due"&&Number(n)>0?"warning":"neutral"}><p className="text-sm font-medium text-ink-soft">{label}</p><p className="ui-kpi-value">{n}</p></div>)}</div>
    <form className="mt-5 ui-panel space-y-3" onSubmit={e=>{e.preventDefault();if(!ready||cases.length>=100|| (followUp&&!validDate(followUp)))return;save([{id:crypto.randomUUID(),issue,institution,stage:"preparing",opened:today,updated:today,followUp,hasReference:false},...cases]);setFollowUp("");}}>
      <h2 className="font-serif text-xl font-bold">Start a complaint case</h2>
      <div><label htmlFor="case-issue">Issue</label><select id="case-issue" className={input} value={issue} onChange={e=>{setIssue(e.target.value as IssueId);setInstitution("");}}>{ISSUES.map(i=><option key={i.id} value={i.id}>{i.label}</option>)}</select></div>
      <div><label htmlFor="case-inst">Institution (optional)</label><select id="case-inst" className={input} value={institution} onChange={e=>setInstitution(e.target.value)}><option value="">Not listed / not yet chosen</option>{institutions.filter(i=>!current.sector||i.sector===current.sector).map(i=><option key={i.id} value={i.id}>{i.name}</option>)}</select></div>
      <div><label htmlFor="case-date">Your chosen follow-up date (optional)</label><input id="case-date" type="date" className={input} value={followUp} onChange={e=>setFollowUp(e.target.value)} /><p className="text-sm text-ink-soft">This is your own reminder date, not a regulatory deadline.</p></div>
      <button disabled={!ready||cases.length>=100} className="ui-primary disabled:opacity-50">Save case</button>
      {cases.length>=100?<p>Case limit reached. Remove an old case first.</p>:null}
    </form>
    <p role="status" className="mt-2 text-sm">{notice}</p>
    <div className="mt-6"><label htmlFor="case-filter">Show cases</label><select id="case-filter" className={input} value={filter} onChange={e=>setFilter(e.target.value)}><option value="open">Open</option><option value="due">Follow-up due</option><option value="resolved">Resolved</option><option value="all">All</option></select></div>
    {!ready?<p className="mt-3">Reading your saved cases…</p>:visible.length===0?<div className="ui-panel mt-4 text-ink-soft"><p className="font-semibold text-ink">{cases.length?"No cases match this filter":"No complaint cases yet"}</p><p className="mt-1 text-sm">{cases.length?"Choose another filter to view your cases.":"Start a case using the form above to keep track of your next steps."}</p></div>:<ul className="mt-4 space-y-4">{visible.map(c=>{const i=issueById(c.issue)!;return <li key={c.id} className="ui-panel space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-serif text-xl font-bold">{i.label}</h3><span className="ui-status" data-tone={c.stage==="resolved"?"checked":dueForFollowUp(c,today)?"warning":"neutral"}>{STAGES.find(s=>s.id===c.stage)?.label}</span></div><p className="text-sm text-ink-soft">{institutions.find(x=>x.id===c.institution)?.name??"Institution not selected"} · Opened {c.opened}</p>
      {dueForFollowUp(c,today)?<p className="ui-note" data-tone="warning">Your chosen follow-up date has arrived.</p>:null}
      <div><label htmlFor={"stage-"+c.id}>Progress</label><select id={"stage-"+c.id} className={input} value={c.stage} onChange={e=>update(c.id,{stage:e.target.value as Stage})}>{STAGES.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select></div>
      <label className="flex items-center gap-2"><input type="checkbox" checked={c.hasReference} onChange={e=>update(c.id,{hasReference:e.target.checked})}/>I have kept the complaint reference privately</label>
      <div><label htmlFor={"follow-"+c.id}>Follow-up date</label><input id={"follow-"+c.id} type="date" className={input} value={c.followUp} onChange={e=>update(c.id,{followUp:e.target.value})}/></div>
      <div className="flex flex-wrap gap-3">{c.stage!=="resolved"&&c.followUp&&calendarReminder(c.followUp,c.id)?<button type="button" className="ui-secondary" onClick={()=>{const content=calendarReminder(c.followUp,c.id);if(!content)return;const url=URL.createObjectURL(new Blob([content],{type:"text/calendar;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="howdoi-follow-up.ics";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}}>Download calendar event</button>:null}<Link className="touch inline-flex items-center font-semibold text-pine underline" href={"/tools/evidence-checklist?issue="+c.issue}>Evidence checklist</Link><Link className="touch inline-flex items-center font-semibold text-pine underline" href={"/tools/"+i.letter}>{c.stage==="preparing"?"Create complaint letter":"Prepare a follow-up letter"}</Link><Link className="touch inline-flex items-center font-semibold text-pine underline" href="/tools/institution-finder">Find contact or escalation route</Link><button type="button" className="touch underline" onClick={()=>{if(window.confirm("Delete this saved case?"))save(cases.filter(x=>x.id!==c.id));}}>Delete case</button></div>
    </li>})}</ul>}
    {cases.length>0?<button type="button" className="touch mt-6 rounded-md border border-line px-3 py-2 font-semibold" onClick={()=>{if(window.confirm("Remove all saved complaint cases from this browser?"))save([]);}}>Clear all complaint cases</button>:null}
  </div>;
}
