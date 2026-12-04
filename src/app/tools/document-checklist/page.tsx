import type { Metadata } from "next";
import { DocumentChecklist } from "@/components/document-checklist";
import { GUIDES,SOURCES } from "@/lib/data";
import { requirementRecords } from "@/lib/preparation-tools";
export const metadata:Metadata={title:"Document & eligibility checklist"};
export default function Page(){return <div className="reading"><h1 className="font-serif text-3xl font-bold">Document &amp; eligibility checklist</h1><p className="mt-2">Know what to gather before you apply. Check each requirement and its source.</p><DocumentChecklist records={requirementRecords(GUIDES,SOURCES)}/></div>}
