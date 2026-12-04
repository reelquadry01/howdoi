import type {Metadata} from "next";
import {EvidenceChecklist} from "@/components/evidence-checklist";
export const metadata:Metadata={title:"Complaint evidence checklist"};
export default function Page(){return <div className="ui-page"><div className="ui-page-header"><p className="ui-page-kicker"><a href="/tools" className="underline">Free tools</a> / Prepare</p><h1 className="ui-page-title">Complaint evidence checklist</h1><p className="ui-page-description">Organise what you need before making a complaint or following up.</p></div><EvidenceChecklist/></div>;}
