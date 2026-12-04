import type { Guide,SourceRec } from "@/lib/data";
import { getLinkVerification } from "@/lib/verification";
import { evidenceStatusLabel } from "@/lib/public-notes";
export function requirementRecords(guides:Guide[],sources:SourceRec[]){
 const byCode=new Map(sources.map(s=>[s.registryCode,s]));
 return guides.filter(g=>g.status!=="preview"&&g.requirements).map(g=>({slug:g.slug,title:g.title,scope:g.jurisdiction,reviewed:Boolean(g.reviewer&&g.humanReviewedAt),groups:(["eligibility","documents","preChecks","fees"] as const).map(key=>({key,items:(g.requirements?.[key]??[]).flatMap((item,index)=>{const claim=g.claims.find(c=>c.id===item.claimId);if(!claim||!claim.sourceCodes.length)return [];return [{id:key+"-"+index,text:item.text,conflict:claim.evidenceStatus==="conflict",evidenceLabel:evidenceStatusLabel(claim.evidenceStatus),sources:claim.sourceCodes.flatMap(code=>{const s=byCode.get(code);if(!s)return [];const v=getLinkVerification(s);return [{name:s.publisher,url:v.verdict==="genuine_verified"?s.url:null,date:v.lastChecked}];})}];}).filter(item=>item.sources.length>0)})).filter(group=>group.items.length>0)})).filter(g=>g.groups.length>0);
}
export type RequirementRecord=ReturnType<typeof requirementRecords>[number];
export function calendarDays(start:string,end:string):number|null {
 if(!isDate(start)||!isDate(end))return null;
 return (Date.parse(end)-Date.parse(start))/86400000;
}
function isDate(value:string){return /^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;}
export function addCalendarDays(start:string,days:number):string|null {
 if(!isDate(start)||!Number.isInteger(days)||Math.abs(days)>36500)return null;
 const d=new Date(Date.parse(start)+days*86400000);const result=d.toISOString().slice(0,10);return isDate(result)?result:null;
}
