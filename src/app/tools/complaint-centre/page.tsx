import type { Metadata } from "next";
import { ComplaintCentre } from "@/components/complaint-centre";
import { COMPLAINT_CONTACTS } from "@/lib/contacts";
export const metadata: Metadata={title:"Complaint Resolution Centre",robots:{index:false}};
export default function Page(){return <div className="reading"><h1 className="font-serif text-3xl font-bold">Complaint Resolution Centre</h1><p className="mt-2">Keep track of your complaint from first contact to resolution.</p><ComplaintCentre institutions={COMPLAINT_CONTACTS.map(({id,name,sector})=>({id,name,sector}))}/></div>}
