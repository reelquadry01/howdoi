import type { Metadata } from "next";
import { FeeChecker } from "@/components/fee-checker";
import { GUIDES,SOURCES } from "@/lib/data";
import { feeRecords } from "@/lib/problem-tools";
export const metadata: Metadata={title:"Official Fee Checker"};
export default function Page(){return <div className="reading"><h1 className="font-serif text-3xl font-bold">Official Fee Checker</h1><p className="mt-2">Explore recorded official fee evidence. Amounts may be outdated or conflicting; confirm through the authority before paying. A recognised source link is not proof that a fee is current.</p><FeeChecker records={feeRecords(GUIDES,SOURCES)}/></div>}
