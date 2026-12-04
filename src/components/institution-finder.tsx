"use client";
import { useState } from "react";
import Link from "next/link";
import { ISSUES, issueById, type IssueId } from "@/lib/problem-tools";
export function InstitutionFinder({ institutions }: { institutions:{id:string;name:string;sector:string;domain:string;verified:boolean}[] }) {
 const [issue,setIssue]=useState<IssueId>("transfer");const [q,setQ]=useState("");const i=issueById(issue)!;
 const matches=institutions.filter(c=>(!i.sector||c.sector===i.sector)&&[c.name,c.domain].join(" ").toLowerCase().includes(q.trim().toLowerCase()));
 return <div className="mt-5 space-y-4"><label htmlFor="finder-issue" className="block font-medium">Type of problem</label><select id="finder-issue" className="w-full rounded-md border border-line bg-white p-3" value={issue} onChange={e=>{setIssue(e.target.value as IssueId);setQ("");}}>{ISSUES.map(x=><option key={x.id} value={x.id}>{x.label}</option>)}</select>
 <section className="rounded-md border border-line bg-white p-4"><h2 className="font-serif text-xl font-bold">Who to approach</h2><p className="mt-2">Start with the provider or organisation involved. Potential escalation: {i.regulator}. Check its applicable rules and jurisdiction before submitting a complaint.</p>{issue==="electricity"?<p className="mt-2 text-sm">Regulator depends on the state and service area. No generic escalation address is assumed.</p>:null}</section>
 <label htmlFor="finder-q">Search provider or institution</label><input id="finder-q" type="search" className="w-full rounded-md border border-line bg-white p-3" value={q} onChange={e=>setQ(e.target.value)} placeholder="Institution name" />
 {!i.sector?<p className="text-sm text-ink-soft">No single provider sector applies here; search for a specific organisation or browse the directory.</p>:null}
 <p role="status" className="text-sm">{matches.length} matching registry entries</p><ul className="space-y-2">{matches.slice(0,40).map(c=><li key={c.id} className="rounded-md border border-line bg-white p-3"><Link className="touch inline-flex items-center font-semibold text-pine underline" href={"/complaint-contacts#"+c.id}>{c.name}</Link><p className="text-sm text-ink-soft">{c.domain} · {c.verified?"Registry corroborated":"Not independently corroborated"}</p></li>)}</ul><Link href="/complaint-contacts" className="font-semibold underline">Browse all complaint contacts</Link></div>;
}
