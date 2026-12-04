import type { Metadata } from "next";
import { ComplaintCentre } from "@/components/complaint-centre";
import { COMPLAINT_CONTACTS } from "@/lib/contacts";
export const metadata: Metadata={title:"Complaint Resolution Centre",robots:{index:false}};
export default function Page(){return <div className="ui-page"><div className="ui-page-header"><p className="ui-page-kicker"><a className="underline" href="/tools">Free tools</a> / Track</p><h1 className="ui-page-title">Complaint Resolution Centre</h1><p className="ui-page-description">Keep track of your complaint from first contact to resolution.</p></div><ComplaintCentre institutions={COMPLAINT_CONTACTS.map(({id,name,sector})=>({id,name,sector}))}/></div>}
