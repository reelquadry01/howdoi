import type { Metadata } from "next";
import { FeeChecker } from "@/components/fee-checker";
import { GUIDES,SOURCES } from "@/lib/data";
import { feeRecords } from "@/lib/problem-tools";
export const metadata: Metadata={title:"Official Fee Checker"};
export default function Page(){return <div className="ui-page"><div className="ui-page-header"><p className="ui-page-kicker"><a className="underline" href="/tools">Free tools</a> / Check fees</p><h1 className="ui-page-title">Official Fee Checker</h1><p className="ui-page-description">Explore recorded official fee evidence. Amounts may be outdated or conflicting; confirm through the authority before paying. A recognised source link is not proof that a fee is current.</p></div><FeeChecker records={feeRecords(GUIDES,SOURCES)}/></div>}
