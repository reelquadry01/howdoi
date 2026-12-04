"use client";
import { useState } from "react";
import Link from "next/link";
import type { FeeRecord } from "@/lib/problem-tools";
export function FeeChecker({ records }: { records: FeeRecord[] }) {
 const [query,setQuery]=useState("");const [filter,setFilter]=useState("known");
 const tokens=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const found=records.filter(r=>(filter==="all"||(filter==="known"&&r.status!=="unknown")||r.status===filter)&&tokens.every(t=>[r.title,r.scope,r.category,...r.aliases].join(" ").toLowerCase().includes(t))).sort((a,b)=>Number(b.status!=="unknown")-Number(a.status!=="unknown")||a.title.localeCompare(b.title));
 return <div className="mt-5"><label htmlFor="fee-query" className="font-medium">Find a service</label><input id="fee-query" type="search" className="ui-field" value={query} onChange={e=>setQuery(e.target.value)} placeholder="NIN, passport, CAC…" />
 <label htmlFor="fee-filter" className="mt-3 block">Evidence status</label><select id="fee-filter" className="ui-field" value={filter} onChange={e=>setFilter(e.target.value)}><option value="known">Available fee information</option><option value="all">All services</option><option value="source-reported">Source-reported amounts</option><option value="conflict">Conflicting information</option><option value="unknown">Not confirmed</option></select>
 <p role="status" className="mt-3 text-sm text-ink-soft">{found.length} services found. Showing up to 30; refine your search for others.</p>
 <ul className="mt-4 space-y-3">{found.slice(0,30).map(r=><li key={r.slug} className="ui-panel"><h2 className="font-serif text-xl font-bold">{r.title}</h2><p className="mt-1 text-sm text-ink-soft">{r.scope}</p><p className="ui-status mt-2" data-tone={r.status==="conflict"?"warning":"neutral"}>{r.status==="conflict"?"Conflicting figures — no confirmed fee":r.status==="source-reported"?"Source-reported amount — confirm before paying":"Fee not confirmed"}</p>
 {r.cost?<p className="mt-3 leading-relaxed">{r.cost}</p>:<p className="mt-2">No amount is confirmed by HowDoI for this service.</p>}
 {r.duration?<p className="mt-2 text-sm">Processing information: {r.duration}</p>:null}
 {r.evidence.length?<details className="mt-3"><summary className="touch cursor-pointer font-semibold">Fee evidence and official sources</summary><p className="text-sm text-ink-soft">{r.reviewed?"Human review recorded.":"Independent human review pending."}</p><ul className="mt-2 space-y-3">{r.evidence.map((e,i)=><li key={i} className="border-t border-line pt-2 text-sm"><p>{e.claim}</p><p>{e.url?<a className="underline" href={e.url} target="_blank" rel="noopener noreferrer">{e.publisher} — {e.title}</a>:<span>{e.publisher} — {e.title} (link not confirmed)</span>}</p><p className="text-ink-soft">Evidence: {e.evidenceStatus.replaceAll("_"," ")} · Link check: {e.checked??"not recorded"}</p></li>)}</ul></details>:null}
 <Link className="touch mt-2 inline-flex items-center font-semibold text-pine underline" href={"/guides/"+r.slug}>View service guide</Link></li>)}</ul>
 {found.length===0?<p className="mt-3">No matching fee information in this view. Choose All services, try a shorter search or <Link href="/request-guide" className="underline">request a guide</Link>.</p>:null}</div>;
}
