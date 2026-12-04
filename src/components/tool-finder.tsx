"use client";
import {useState} from "react";
import Link from "next/link";
import {TOOL_CATALOG} from "@/lib/site";
type Entry={href:string;title:string;desc:string;group:string};
const aliases:Record<string,string>={"nepa":"electricity","light":"electricity","salary":"income","landlord":"rent","instalments":"instalment","installments":"instalment","ussd":"codes","money hang":"failed transfer","whatsapp":"message"};
function normal(s:string){return s.toLowerCase().normalize("NFKC").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();}
export function ToolFinder({entries}:{entries:Entry[]}){
 const [query,setQuery]=useState("");const [group,setGroup]=useState("all");
 const raw=normal(query);const search=normal(aliases[raw]??raw);const words=search.split(" ").filter(Boolean);
 const matches=entries.filter(e=>(group==="all"||e.group===group)&&words.every(w=>normal(e.title+" "+e.desc+" "+(TOOL_CATALOG.find(t=>t.href===e.href)?.keywords??"")).includes(w)));
 const active=Boolean(raw||group!=="all");
 return <section className="ui-panel mt-5"><h2 className="text-lg font-semibold">Find a tool</h2><p className="mt-1 text-sm text-ink-soft">{entries.length} tools and directories. Search or filter by category.</p><div className="mt-3 grid gap-3 sm:grid-cols-2"><div><label htmlFor="tool-query">What do you need?</label><input id="tool-query" type="search" className="ui-field" placeholder="e.g. rent, data, refund" value={query} onChange={e=>setQuery(e.target.value)}/></div><div><label htmlFor="tool-group">Category</label><select id="tool-group" className="ui-field" value={group} onChange={e=>setGroup(e.target.value)}><option value="all">All categories</option>{[...new Set(entries.map(e=>e.group))].map(g=><option key={g}>{g}</option>)}</select></div></div>{active?<div className="mt-4"><div className="flex flex-wrap items-center justify-between gap-2"><p role="status" className="text-sm font-semibold">{matches.length} matching tools</p><button type="button" className="ui-secondary" onClick={()=>{setQuery("");setGroup("all");}}>Clear filters</button></div>{matches.length?<ul className="mt-3 divide-y divide-line">{matches.map(e=><li key={e.href} className="py-3"><Link href={e.href} className="font-semibold text-pine underline">{e.title}</Link><p className="mt-1 text-sm text-ink-soft">{e.desc}</p></li>)}</ul>:<p className="mt-3 text-sm">Try a shorter phrase or browse the categories below.</p>}</div>:null}</section>;
}
