"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {TOOL_CATALOG} from "@/lib/site";
import {IconArrow,IconChart,IconChecklist,IconLetter,IconShieldCheck,IconBank,IconSearch} from "@/components/icons";
type Entry={href:string;title:string;desc:string;group:string;note:string};
const aliases:Record<string,string>={"nepa":"electricity","light":"electricity","salary":"income","landlord":"rent","instalments":"instalment","installments":"instalment","ussd":"codes","money hang":"failed transfer","whatsapp":"message"};
const groupIcons={"Solve & track":IconChecklist,"Write & complain":IconLetter,"Check & stay safe":IconShieldCheck,"Household calculators":IconChart,"Money calculators":IconChart,"Find contacts":IconBank};
function normal(s:string){return s.toLowerCase().normalize("NFKC").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();}
export function ToolFinder({entries}:{entries:Entry[]}){
 const [query,setQuery]=useState("");const [group,setGroup]=useState("all");
 const raw=normal(query),words=normal(aliases[raw]??raw).split(" ").filter(Boolean);
 const groups=useMemo(()=>[...new Set(entries.map(e=>e.group))],[entries]);
 const index=useMemo(()=>entries.map(e=>({e,text:normal(e.title+" "+e.desc+" "+(TOOL_CATALOG.find(t=>t.href===e.href)?.keywords??""))})),[entries]);
 const matches=index.filter(({e,text})=>(group==="all"||e.group===group)&&words.every(w=>text.includes(w))).map(({e})=>e);
 const active=Boolean(raw||group!=="all");
 return <div className="directory-layout">
 <aside className="directory-filter" aria-label="Filter tools"><label htmlFor="tool-query">Find a tool</label><div className="directory-search"><IconSearch className="h-5 w-5 shrink-0"/><input id="tool-query" type="search" className="ui-field" placeholder="Rent, refund, data…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
 <fieldset className="directory-groups"><legend>Categories</legend>{["all",...groups].map(g=><label key={g} className="directory-choice"><input type="radio" name="tool-group" checked={group===g} onChange={()=>setGroup(g)}/><span>{g==="all"?"All tools":g}</span><span className="directory-count">{g==="all"?entries.length:entries.filter(e=>e.group===g).length}</span></label>)}</fieldset>
 {active?<button type="button" className="ui-secondary mt-3" onClick={()=>{setQuery("");setGroup("all");}}>Clear filters</button>:null}
 </aside>
 <div className="min-w-0"><div className="directory-results-head"><h2>{group==="all"?"All tools":group}</h2><p role="status">{matches.length} {matches.length===1?"result":"results"}</p></div>
 {matches.length?groups.filter(g=>matches.some(e=>e.group===g)).map(g=>{const Icon=groupIcons[g as keyof typeof groupIcons]??IconChecklist;return <section key={g} className="directory-section"><h3>{g}</h3><ul className="directory-list">{matches.filter(e=>e.group===g).map(e=><li key={e.href}><Link prefetch={false} className="directory-item" href={e.href}><span className="directory-icon" aria-hidden="true"><Icon className="h-5 w-5"/></span><span className="min-w-0 flex-1"><strong>{e.title}</strong><span className="directory-desc">{e.desc}</span></span><IconArrow className="h-4 w-4 shrink-0 text-pine"/></Link><details className="directory-note"><summary>About this tool</summary><p>{e.note}</p></details></li>)}</ul></section>;}):<div className="ui-panel"><h3 className="font-semibold">No matching tools</h3><p className="mt-2 text-sm text-ink-soft">Try a shorter phrase or choose another category.</p><button type="button" className="ui-secondary mt-3" onClick={()=>{setQuery("");setGroup("all");}}>Show all tools</button></div>}
 </div></div>;
}
