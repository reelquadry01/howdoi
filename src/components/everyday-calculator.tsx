"use client";
import { useState } from "react";
import Link from "next/link";
import { CALCULATORS, calculate, formatResult } from "@/lib/everyday-calculators";
export function EverydayCalculator({slug}:{slug:string}){
 const def=CALCULATORS.find(d=>d.slug===slug)!;
 const [values,setValues]=useState<Record<string,string>>({});const [notice,setNotice]=useState("");
 const result=calculate(slug,values);
 return <div className="space-y-4">
 <div className="workspace-grid">
 <section className="ui-panel space-y-4"><div className="workspace-heading"><h2>Your figures</h2><p>Enter your own amounts to calculate.</p></div>
 {def.fields.map(f=><div key={f.id}><label htmlFor={"calc-"+f.id}>{f.label} <span className="font-normal text-ink-soft">({f.unit})</span></label><input id={"calc-"+f.id} className="ui-field" type="number" inputMode={f.step===1?"numeric":"decimal"} min={f.min} max={f.max} step={f.step??"any"} placeholder="Enter amount" value={values[f.id]??""} onChange={e=>{setValues(old=>({...old,[f.id]:e.target.value}));setNotice("");}}/>{f.hint?<p className="text-sm text-ink-soft">{f.hint}</p>:null}</div>)}
 <button className="ui-secondary" type="button" onClick={()=>{setValues({});setNotice("");}}>Reset</button></section>
 <section className="workspace-result" aria-labelledby="calc-results"><div className="workspace-heading"><h2 id="calc-results">Your estimate</h2><p>Updates as you enter figures.</p></div><div aria-live="polite">{result?<dl className="mt-3 space-y-4">{result.map((r,i)=><div key={r.label} className={i?"border-t border-line pt-3":""}><dt className="text-sm text-ink-soft">{r.label}</dt><dd className="ui-kpi-value [overflow-wrap:anywhere]">{formatResult(r)}</dd></div>)}</dl>:<div className="workspace-empty"><p className="font-semibold">Ready when you are</p><p className="mt-1 text-sm text-ink-soft">Fill in every field to see your result. Use zero where no charge applies.</p></div>}</div>
 {result?<div className="mt-5 flex flex-wrap gap-2"><button type="button" className="ui-primary" onClick={async()=>{try{await navigator.clipboard.writeText(def.title+"\n"+result.map(r=>r.label+": "+formatResult(r)).join("\n")+"\n"+def.note);setNotice("Results copied.");}catch{setNotice("Could not copy. Select the result text instead.");}}}>Copy results</button><button type="button" className="ui-secondary" onClick={()=>window.print()}>Print / save PDF</button></div>:null}<p role="status" className="mt-2 text-sm">{notice}</p></section>
 </div><p className="ui-note">{def.note}</p><p className="text-sm text-ink-soft">Calculations run locally. Your figures are not saved by this tool.</p>
 <section className="mt-5"><h2 className="font-semibold">Related tools</h2><ul className="mt-2 space-y-2">{CALCULATORS.filter(d=>d.slug!==slug&&d.group===def.group).slice(0,3).map(d=><li key={d.slug}><Link prefetch={false} className="touch inline-flex items-center font-medium text-pine underline" href={"/tools/"+d.slug}>{d.title}</Link></li>)}</ul></section></div>;
}
