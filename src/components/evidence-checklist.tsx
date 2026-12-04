"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {ISSUES,issueById,type IssueId} from "@/lib/problem-tools";
import {evidenceItems} from "@/lib/smart-actions";
export function EvidenceChecklist(){
 const [issue,setIssue]=useState<IssueId>("transfer");const [done,setDone]=useState<number[]>([]);const [notice,setNotice]=useState("");
 useEffect(()=>{const value=new URLSearchParams(window.location.search).get("issue");if(value&&issueById(value))setIssue(value as IssueId);},[]);
 const items=evidenceItems(issue);
 return <div className="space-y-4"><p className="ui-note">This is a preparation checklist, not an official list of mandatory documents. Keep originals privately; do not upload or paste sensitive records here.</p><div><label htmlFor="evidence-issue">Your issue</label><select id="evidence-issue" className="ui-field" value={issue} onChange={e=>{setIssue(e.target.value as IssueId);setDone([]);setNotice("");}}>{ISSUES.map(i=><option key={i.id} value={i.id}>{i.label}</option>)}</select></div>
 <section className="ui-panel"><h2 className="text-lg font-semibold">Evidence to prepare</h2><p role="status" className="mt-2 text-sm text-ink-soft">{done.length} of {items.length} ready</p><progress className="mt-2 w-full" value={done.length} max={items.length} aria-label="Evidence preparation progress"/><ul className="mt-4 space-y-2">{items.map((item,i)=><li key={i}><label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md border border-line p-3 hover:bg-surface-soft"><input type="checkbox" checked={done.includes(i)} onChange={e=>setDone(old=>e.target.checked?[...old,i]:old.filter(x=>x!==i))}/><span>{item}</span></label></li>)}</ul>
 <div className="mt-4 flex flex-wrap gap-2"><button type="button" className="ui-primary" onClick={async()=>{try{await navigator.clipboard.writeText(items.map((item,i)=>(done.includes(i)?"[x] ":"[ ] ")+item).join("\n"));setNotice("Checklist copied.");}catch{setNotice("Could not copy. You can print instead.");}}}>Copy checklist</button><button type="button" className="ui-secondary" onClick={()=>window.print()}>Print / save PDF</button><button type="button" className="ui-secondary" onClick={()=>{setDone([]);setNotice("");}}>Reset</button></div><p role="status" className="mt-2 text-sm">{notice}</p></section>
 <Link className="ui-primary" href={"/tools/complaint-centre?issue="+issue}>Track this complaint</Link><p className="text-sm text-ink-soft">Your ticks are held only while this page is open. No documents are collected.</p></div>;
}
