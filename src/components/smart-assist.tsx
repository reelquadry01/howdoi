"use client";
import { useState } from "react";
import Link from "next/link";
import { ISSUES, actionPlan, type IssueId } from "@/lib/problem-tools";
export function SmartAssist({ states, guideSlugs }: { states: string[]; guideSlugs: string[] }) {
  const [issue,setIssue]=useState<IssueId>("transfer");const [prior,setPrior]=useState(false);const [state,setState]=useState("");const p=actionPlan(issue,prior,state);
  return <div className="mt-5 space-y-4">
    <div><label htmlFor="assist-issue" className="font-medium">What are you trying to resolve?</label><select id="assist-issue" className="mt-1 w-full rounded-md border border-line bg-white p-3" value={issue} onChange={e=>setIssue(e.target.value as IssueId)}>{ISSUES.map(i=><option key={i.id} value={i.id}>{i.label}</option>)}</select></div>
    {(issue==="rent"||issue==="electricity")?<div><label htmlFor="assist-state">Where is the property or service?</label><select id="assist-state" className="mt-1 w-full rounded-md border border-line bg-white p-3" value={state} onChange={e=>setState(e.target.value)}><option value="">Choose state</option>{states.map(s=><option key={s}>{s}</option>)}</select></div>:null}
    <fieldset><legend className="font-medium">Have you already complained?</legend><div className="mt-2 flex flex-wrap gap-4"><label><input type="radio" name="assist-prior" checked={!prior} onChange={()=>setPrior(false)}/> Not yet</label><label><input type="radio" name="assist-prior" checked={prior} onChange={()=>setPrior(true)}/> Yes, unresolved</label></div></fieldset>
    <section className="rounded-md border border-line bg-white p-5" aria-labelledby="plan-h"><h2 id="plan-h" className="font-serif text-2xl font-bold">Your next steps</h2><ol className="mt-3 list-decimal space-y-3 pl-6">{p.steps.map((s,i)=><li key={i} className={i===0&&p.urgent?"font-semibold text-amber-warn":""}>{s}</li>)}</ol>
    {prior?<p className="mt-4 text-sm"><strong>Potential escalation route:</strong> {p.regulator}. Check eligibility and jurisdiction first; no deadline or outcome is assumed.</p>:null}
    {issue==="rent"&&state!=="Lagos"?<p className="mt-3 text-sm text-ink-soft">Lagos mediation guidance is not applied to other states. We do not yet have a confirmed local route for this selection.</p>:null}
    <div className="mt-4 flex flex-col gap-2">{p.guide&&guideSlugs.includes(p.guide)?<Link className="touch inline-flex items-center font-semibold text-pine underline" href={"/guides/"+p.guide}>Read the relevant guide and review status</Link>:null}<Link className="touch inline-flex items-center font-semibold text-pine underline" href={"/tools/"+p.letter}>Prepare a letter</Link><Link className="touch inline-flex items-center font-semibold text-pine underline" href="/tools/institution-finder">Find the right institution</Link><Link className="touch inline-flex items-center font-semibold text-pine underline" href="/tools/complaint-centre">Track your complaint</Link></div></section>
    <p className="text-sm text-ink-soft">General navigation help, not a determination of legal rights or eligibility. No AI or account required.</p>
  </div>;
}
