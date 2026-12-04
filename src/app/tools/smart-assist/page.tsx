import type { Metadata } from "next";
import { SmartAssist } from "@/components/smart-assist";
import { GUIDES, STATE_REGISTRY } from "@/lib/data";
export const metadata: Metadata={title:"Smart Problem Solver"};
export default function Page(){return <div className="ui-page"><div className="ui-page-header"><p className="ui-page-kicker"><a className="underline" href="/tools">Free tools</a> / Solve</p><h1 className="ui-page-title">Smart Problem Solver</h1><p className="ui-page-description">Answer a few questions to find your next step, useful tools and relevant guidance.</p></div><SmartAssist states={STATE_REGISTRY.map(s=>s.name)} guideSlugs={GUIDES.filter(g=>g.status!=="preview").map(g=>g.slug)}/></div>}
