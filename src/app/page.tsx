import Link from "next/link";
import { CATEGORIES, LIFE_EVENTS, publishedGuides } from "@/lib/data";
import { CategoryIcon, IconArrow, IconBank, IconChart, IconCheck, IconChecklist, IconChevronRight, IconLetter, IconLifebuoy, IconLink, IconShieldCheck, IconSteps } from "@/components/icons";
import { SearchBox } from "@/components/search-box";
import { SERVICE_HUBS } from "@/lib/service-hubs";
import { TOOL_CATALOG } from "@/lib/site";

const QUICK_TASKS = [
 ["My transfer failed","failed bank transfer"],["Correct my NIN","nin correction"],
 ["Dispute my electricity bill","nepa estimated billing"],["Register a business","cac registration"],["Get an affidavit","affidavit"]
];
const ACTIONS = [
 {slug:"smart-assist",title:"Solve a problem",desc:"Get a practical action plan for your situation.",Icon:IconLifebuoy},
 {slug:"complaint-centre",title:"Track a complaint",desc:"Manage progress and follow-up dates.",Icon:IconChecklist},
 {slug:"dynamic-letter-studio",title:"Write a letter or email",desc:"Prepare complaints, requests and follow-ups.",Icon:IconLetter},
 {slug:"official-fees",title:"Check official fees",desc:"Find published service costs and their sources.",Icon:IconChart},
 {slug:"institution-finder",title:"Find who to contact",desc:"Identify the relevant provider or complaint channel.",Icon:IconBank},
 {slug:"document-checklist",title:"Prepare documents",desc:"See what to gather before you apply.",Icon:IconSteps}
];
const TOPICS = ["banking-money","identity-documents","utilities","consumer-telecom","business","home-and-land","work-pensions","education-exams"];
const EVERYDAY = [{slug:"budget-calculator",Icon:IconChart},{slug:"rent-calculator",Icon:IconChecklist},{slug:"electricity-calculator",Icon:IconChart},{slug:"check-a-link",Icon:IconShieldCheck}];

function SectionHead({id,title,desc,href,label}:{id:string;title:string;desc:string;href:string;label:string}){
 return <div className="landing-section-head"><div><h2 id={id}>{title}</h2><p>{desc}</p></div><Link prefetch={false} className="landing-more" href={href}>{label}<IconArrow className="h-4 w-4 shrink-0"/></Link></div>;
}
export default function Home(){
 const topics=TOPICS.flatMap(slug=>CATEGORIES.filter(c=>c.slug===slug));
 const featured=publishedGuides().filter(g=>g.status==="service-guide").slice(0,3);
 return <div className="landing">
 <section className="landing-hero" aria-labelledby="home-h">
   <div className="min-w-0">
     <p className="landing-eyebrow"><span className="landing-dot" aria-hidden="true"/> Everyday help, made for Nigeria</p>
     <h1 id="home-h">What do you need help with today?</h1>
     <p className="landing-lede">Find clear answers, practical tools and the right people to contact. Free, independent help for everyday life in Nigeria.</p>
     <div className="landing-search"><SearchBox id="home-q" variant="hero" shortcut /></div>
     <p className="landing-hint">Use your own words. Leave out account numbers, PINs and personal details.</p>
     <ul className="landing-quick" aria-label="Common problems">{QUICK_TASKS.map(([label,q])=><li key={q}><Link prefetch={false} href={"/search?q="+encodeURIComponent(q)}>{label}<IconChevronRight className="h-3.5 w-3.5 shrink-0"/></Link></li>)}</ul>
   </div>
   <aside className="landing-assist" aria-labelledby="assist-h">
     <span className="landing-assist-icon" aria-hidden="true"><IconLifebuoy className="h-6 w-6"/></span>
     <h2 id="assist-h">Not sure where to start?</h2><p>Tell us what happened. We’ll help you find the next step.</p>
     
     <Link prefetch={false} className="landing-cta" href="/tools/smart-assist">Find my next step <IconArrow className="h-4 w-4 shrink-0"/></Link>
   </aside>
 </section>
 <ul className="landing-trust" aria-label="HowDoI principles"><li><IconCheck className="h-4 w-4"/> Free to use</li><li><IconShieldCheck className="h-4 w-4"/> Sources you can check</li><li><IconChecklist className="h-4 w-4"/> No sign-up required</li></ul>
 <section aria-labelledby="act-h"><SectionHead id="act-h" title="Get things done" desc="Choose a tool and take the next step." href="/tools" label="All tools"/>
 <ul className="landing-actions">{ACTIONS.map(({slug,title,desc,Icon})=><li key={slug}><Link prefetch={false} className="landing-action" href={"/tools/"+slug}><span className="landing-icon" aria-hidden="true"><Icon className="h-5 w-5"/></span><span className="landing-action-copy"><strong>{title}</strong><span>{desc}</span></span><IconChevronRight className="landing-chevron h-4 w-4 shrink-0"/></Link></li>)}</ul></section>
 <section aria-labelledby="hubs-h"><SectionHead id="hubs-h" title="Find help for your situation" desc="Detailed service information, not just links." href="/tools/service-hubs" label="All service hubs"/><ul className="landing-actions">{SERVICE_HUBS.map(h=><li key={h.slug}><Link prefetch={false} className="landing-action" href={"/tools/service-hubs/"+h.slug}><span className="landing-icon"><CategoryIcon slug={h.category} className="h-5 w-5"/></span><span className="landing-action-copy"><strong>{h.title}</strong><span>{h.desc}</span></span><IconChevronRight className="h-4 w-4 shrink-0"/></Link></li>)}</ul></section>
 <section aria-labelledby="topics-h"><SectionHead id="topics-h" title="Browse by topic" desc="Find guidance for the things that matter to you." href="/topics" label="All topics"/>
 <ul className="landing-topics">{topics.map(c=><li key={c.slug}><Link prefetch={false} className="landing-topic" href={"/topics/"+c.slug}><CategoryIcon slug={c.slug} className="h-6 w-6 shrink-0 text-pine"/><span>{c.title}</span><IconChevronRight className="landing-chevron h-4 w-4 shrink-0"/></Link></li>)}</ul></section>
 <section aria-labelledby="tools-h"><SectionHead id="tools-h" title="Everyday utilities" desc="Simple tools for your money, home and online safety." href="/tools" label="Explore tools"/>
 <ul className="landing-utilities">{EVERYDAY.map(({slug,Icon})=>{const tool=TOOL_CATALOG.find(t=>t.href==="/tools/"+slug);return tool?<li key={slug}><Link prefetch={false} className="landing-utility" href={tool.href}><span className="landing-icon" aria-hidden="true"><Icon className="h-5 w-5"/></span><strong>{tool.title}</strong><span className="landing-small">{tool.desc}</span><span className="landing-open">Open tool <IconArrow className="h-4 w-4"/></span></Link></li>:null;})}</ul></section>
 {featured.length?<section aria-labelledby="guides-h"><SectionHead id="guides-h" title="Useful guides" desc="Practical guidance for everyday situations." href="/topics" label="Browse guides"/><ul className="grid gap-3">{featured.map(g=><li key={g.slug}><Link prefetch={false} className="landing-guide" href={"/guides/"+g.slug}><div><strong>{g.title}</strong><p className="landing-small mt-1">{g.summary}</p><p className="landing-hint">{g.status==="published-test"?"Test guide · review pending":"Read guide"}</p></div><IconChevronRight className="h-5 w-5 shrink-0 text-pine"/></Link></li>)}</ul></section>:null}
 <section aria-labelledby="life-h"><SectionHead id="life-h" title="Life events" desc="Explore related tasks in one place." href="/life-events" label="All life events"/><ul className="landing-life">{LIFE_EVENTS.slice(0,4).map(e=><li key={e.slug}><Link prefetch={false} href={"/life-events/"+e.slug}>{e.title}<IconChevronRight className="h-4 w-4 shrink-0"/></Link></li>)}</ul></section>
 <section className="landing-source" aria-labelledby="source-h"><div className="flex items-start gap-3"><span className="landing-icon" aria-hidden="true"><IconShieldCheck className="h-6 w-6"/></span><div><h2 id="source-h">How to trust a guide here</h2><p className="landing-small mt-2">HowDoI is independent. Our guides link to original sources, and important uncertainties are explained where they affect your next step.</p></div></div><div className="landing-source-links"><Link prefetch={false} href="/official-links"><IconLink className="h-4 w-4"/>Official resources<IconArrow className="ml-auto h-4 w-4"/></Link><Link prefetch={false} href="/methodology"><IconChecklist className="h-4 w-4"/>Our methodology<IconArrow className="ml-auto h-4 w-4"/></Link></div></section>
 <div className="landing-end"><p>Made for all of Nigeria — guidance is expanding state by state, starting with Lagos. <Link prefetch={false} href="/states">See coverage</Link>.</p><p>Can’t find what you need? <Link prefetch={false} href="/request-guide">Request a guide</Link>. If HowDoI helped, you can <Link prefetch={false} href="/support">support our work</Link>.</p></div>
 </div>;
}
