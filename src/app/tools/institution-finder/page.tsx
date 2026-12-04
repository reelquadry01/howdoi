import type { Metadata } from "next";
import { InstitutionFinder } from "@/components/institution-finder";
import { COMPLAINT_CONTACTS,getContactVerification } from "@/lib/contacts";
export const metadata: Metadata={title:"Institution Finder"};
export default function Page(){return <div className="reading"><h1 className="font-serif text-3xl font-bold">Institution Finder</h1><p className="mt-2">Find relevant institutions and complaint channels using the existing contact registry.</p><InstitutionFinder institutions={COMPLAINT_CONTACTS.map(c=>({id:c.id,name:c.name,sector:c.sector,domain:c.officialDomain,verified:getContactVerification(c).verdict==="genuine_verified"}))}/></div>}
