import type { Metadata } from "next";
import { DeadlineCalculator } from "@/components/deadline-calculator";
export const metadata:Metadata={title:"Date and deadline calculator"};
export default function Page(){return <div className="reading"><h1 className="font-serif text-3xl font-bold">Date and deadline calculator</h1><p className="mt-2">Work out calendar dates and day counts for personal planning.</p><DeadlineCalculator/></div>}
