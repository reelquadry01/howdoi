import type { Metadata } from "next";
import { SmartAssist } from "@/components/smart-assist";
import { GUIDES, STATE_REGISTRY } from "@/lib/data";
export const metadata: Metadata={title:"Smart Problem Solver"};
export default function Page(){return <div className="reading"><h1 className="font-serif text-3xl font-bold">Smart Problem Solver</h1><p className="mt-2">Answer a few questions to find your next step, useful tools and relevant guidance.</p><SmartAssist states={STATE_REGISTRY.map(s=>s.name)} guideSlugs={GUIDES.filter(g=>g.status!=="preview").map(g=>g.slug)}/></div>}
