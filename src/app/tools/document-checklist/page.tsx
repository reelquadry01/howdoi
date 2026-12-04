import type { Metadata } from "next";
import { DocumentChecklist } from "@/components/document-checklist";
import { GUIDES,SOURCES } from "@/lib/data";
import { requirementRecords } from "@/lib/preparation-tools";
export const metadata:Metadata={title:"Document & eligibility checklist"};
export default function Page(){return <div className="ui-page"><div className="ui-page-header"><p className="ui-page-kicker"><a className="underline" href="/tools">Free tools</a> / Prepare</p><h1 className="ui-page-title">Document &amp; eligibility checklist</h1><p className="ui-page-description">Know what to gather before you apply. Check each requirement and its source.</p></div><DocumentChecklist records={requirementRecords(GUIDES,SOURCES)}/></div>}
