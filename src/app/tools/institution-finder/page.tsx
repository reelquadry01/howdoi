import type { Metadata } from "next";
import { InstitutionFinder } from "@/components/institution-finder";
import { COMPLAINT_CONTACTS,getContactVerification } from "@/lib/contacts";
export const metadata: Metadata={title:"Institution Finder"};
export default function Page(){return <div className="ui-page"><div className="ui-page-header"><p className="ui-page-kicker"><a className="underline" href="/tools">Free tools</a> / Find contacts</p><h1 className="ui-page-title">Institution Finder</h1><p className="ui-page-description">Find relevant institutions and complaint channels using the existing contact registry.</p></div><InstitutionFinder institutions={COMPLAINT_CONTACTS.map(c=>({id:c.id,name:c.name,sector:c.sector,domain:c.officialDomain,verified:getContactVerification(c).verdict==="genuine_verified"}))}/></div>}
