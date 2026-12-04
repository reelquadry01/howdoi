import type {Metadata} from "next";
import {DynamicLetterStudio} from "@/components/dynamic-letter-studio";
import {COMPLAINT_CONTACTS} from "@/lib/contacts";
import {LETTER_ISSUES} from "@/lib/dynamic-letters";
export const metadata:Metadata={title:"Smart letter and email studio",description:"Create issue-specific complaint letters, formal requests and follow-ups, with editable recipients."};
export default function Page(){return <div className="ui-page"><div className="ui-page-header"><h1 className="ui-page-title">Smart letter &amp; email studio</h1><p className="ui-page-description">Choose from {LETTER_ISSUES.length} everyday issues or create a custom request. Draft and edit your correspondence privately.</p></div><DynamicLetterStudio institutions={COMPLAINT_CONTACTS.map(c=>({name:c.name,sector:c.sector}))}/></div>;}
