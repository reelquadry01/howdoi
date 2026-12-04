import { issueById,validDate,type IssueId } from "@/lib/problem-tools";
export type IssueMatch={issue:IssueId;label:string;score:number};
const patterns: [IssueId,RegExp[]][]=[
 ["fraud",[/\b(?:fraud|unauthori[sz]ed|unauthori[sz]ed debit|stolen card|account hacked|did not authori[sz]e|no authori[sz]e)\b/i,/\b(?:i did not|i didn't|i no)\s+(?:make|do|approve|send)\s+(?:this|that|the|am)\b/i]],
 ["transfer",[/\b(?:failed|pending|hanging|hang|stuck|reversal)\b/i,/\b(?:transfer|debited|debit alert|bank chop|no see money)\b/i,/\b(?:not received|did not receive|never arrived|no receive|no reach)\b/i]],
 ["electricity",[/\b(?:nepa|disco|electricity|meter|prepaid|estimated bill|light bill|ikeja electric)\b/i]],
 ["telecom",[/\b(?:mtn|airtel|glo|9mobile|telecom|network|data bundle|data deduction|airtime|subscription)\b/i]],
 ["consumer",[/\b(?:refund|seller|merchant|defective|undelivered|fake product|item not delivered)\b/i]],
 ["rent",[/\b(?:landlord|tenancy|tenant|rent|caution fee|rental deposit)\b/i]],
 ["pension",[/\b(?:pension|pfa|pencom|retirement savings)\b/i]],
 ["insurance",[/\b(?:insurance|insurer|naicom|policy claim)\b/i]],
 ["investing",[/\b(?:dividend|registrar|stockbroker|unclaimed shares|investment complaint)\b/i]]
];
export function detectIssue(input:string):IssueMatch[]{
 const q=input.slice(0,500).normalize("NFKC").replace(/[’‘]/g,"'").replace(/\s+/g," ").trim();
 if(!q)return [];
 return patterns.map(([issue,rules])=>({issue,label:issueById(issue)!.label,score:rules.reduce((n,r)=>n+Number(r.test(q)),0)})).filter(m=>m.score>0).sort((a,b)=>Number(b.issue==="fraud")-Number(a.issue==="fraud")||b.score-a.score);
}
const common=["Record the date and a brief description of what happened","Keep the original receipt, agreement or service record","Keep a copy of the complaint and any response","Keep the complaint tracking reference privately"];
const byIssue:Partial<Record<IssueId,string[]>>={
 transfer:["Transaction receipt or debit alert","Transaction reference and amount","Recipient's confirmation if available"],
 fraud:["Contact the bank immediately through a known official channel","Record the disputed transactions and time","Keep any suspicious messages without opening their links"],
 electricity:["Recent bills and meter readings, if applicable","Meter or account details for your own records"],
 telecom:["Relevant service or billing history","Provider ticket number and screenshots"],
 consumer:["Proof of purchase and agreed terms","Evidence of defect or non-delivery"],
 rent:["Tenancy agreement, payment records and correspondence","Relevant photographs if safe to obtain"],
 pension:["PFA statement and relevant correspondence"],
 insurance:["Policy documents and claim correspondence"],
 investing:["Registrar or broker correspondence and relevant statements"]
};
export function evidenceItems(issue:IssueId){return [...(byIssue[issue]??[]),...common];}
const esc=(s:string)=>s.replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
export function calendarReminder(date:string,uid:string,now=new Date()):string|null{
 if(!validDate(date)||!/^\w[\w-]{0,99}$/.test(uid)||!Number.isFinite(now.getTime()))return null;
 const next=new Date(Date.parse(date)+86400000).toISOString().slice(0,10);
 if(!validDate(next))return null;
 const day=(d:string)=>d.replaceAll("-","");
 return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//HowDoI//Personal reminders//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+uid+"@howdoi.local","DTSTAMP:"+now.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z"),"DTSTART;VALUE=DATE:"+day(date),"DTEND;VALUE=DATE:"+day(next),"SUMMARY:"+esc("HowDoI: follow up on your case"),"DESCRIPTION:"+esc("Personal follow-up date. Review your case and the applicable escalation rules."),"END:VEVENT","END:VCALENDAR",""].join("\r\n");
}
