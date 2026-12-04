import type { Metadata } from "next";
import { DeadlineCalculator } from "@/components/deadline-calculator";
export const metadata:Metadata={title:"Date and deadline calculator"};
export default function Page(){return <div className="ui-page"><div className="ui-page-header"><p className="ui-page-kicker"><a className="underline" href="/tools">Free tools</a> / Plan</p><h1 className="ui-page-title">Date and deadline calculator</h1><p className="ui-page-description">Work out calendar dates and day counts for personal planning.</p></div><DeadlineCalculator/></div>}
