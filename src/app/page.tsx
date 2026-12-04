import Link from "next/link";
import { CATEGORIES, LIFE_EVENTS, GUIDES, publishedGuides, sectionsForCategory } from "@/lib/data";
import { GuideCard } from "@/components/ui";
import { CategoryIcon, IconArrow, IconLetter, IconChecklist, IconLifebuoy, IconChart, IconBank } from "@/components/icons";
import { ScreenBlocks, VerifiedSourcesStrip } from "@/components/blend";
import { SearchBox } from "@/components/search-box";
import { TOOL_CATALOG } from "@/lib/site";
import { SceneDanfo, SceneIdentity, ScenePos, SceneTransfer } from "@/components/art";

export default function Home() {
  const featured = publishedGuides();
  const scenes = [
    { Art: SceneTransfer, label: "Bank debited you, but the money never arrived?", q: "bank debited me but person no see money" },
    { Art: SceneIdentity, label: "NIN, passport and ID problems", q: "nin correction" },
    { Art: ScenePos, label: "Has a POS debited you twice?", q: "pos failed but debited" },
    { Art: SceneDanfo, label: "Everyday Lagos, everyday Nigeria", q: "drivers licence renewal" },
  ];
  return (<div>
    {/* Concept A signboard hero: pine as architecture, poster-scale Newsreader,
        the Arrow's one motion moment, screen-block grid at the hero only. */}
    <section className="signboard home-hero">
      <div className="reading">
        <p className="text-sm font-semibold tracking-wide text-mint-soft">Free guides · Checked sources · No sign-up</p>
        {/* Tagline lockup (owner fix, 2026-12-04): two lines by construction —
            the problem on line one, the danfo answer on its own line. The fluid
            clamp sizes the type to the measure (line one measures ~15 units
            wide per unit of font size in Newsreader 700 with optical sizing;
            verified by render at 320/360/768/1440) so neither line wraps. */}
        <h1 className="mt-3 font-serif font-bold" style={{ "--rise-delay": "60ms" } as React.CSSProperties}><span className="block">Life doesn&rsquo;t come with a manual.</span><em className="block text-danfo">Now it does.</em></h1>
        <p className="rise-in mt-4 text-lg text-mint-soft" style={{ "--rise-delay": "120ms" } as React.CSSProperties}>What do you need to do today? Free guides for everyday problems in Nigeria — bank transfers, NIN, CAC, electricity bills — with sources you can check yourself. No agent fees, no charge.</p>
        <div className="rise-in mt-6" style={{ "--rise-delay": "180ms" } as React.CSSProperties}>
          <SearchBox id="home-q" variant="hero" dark shortcut />
          <p className="mt-2 text-sm text-mint-soft">Describe your problem in your own words — for example, “my bank debited me but the person did not receive the money”. Suggestions appear as you type — guides, tools, contacts and official links.</p>
        </div>
        <div className="rise-in mt-5 pb-6" role="group" aria-labelledby="examples-h" style={{ "--rise-delay": "240ms" } as React.CSSProperties}>
          <p id="examples-h" className="text-sm font-medium text-white">Common problems:</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {[["I sent ₦50,000 and the person never received it", "bank debited me but person no see money"], ["NEPA estimated bill is too high", "nepa estimated billing"], ["How do I correct my NIN date of birth?", "nin correction"], ["Register a business name with CAC", "cac registration"]].map(([label, q]) => (
              <li key={q}><a className="touch inline-flex items-center rounded-full border border-white/35 bg-pine-dark px-4 py-2 text-[0.95rem] font-medium text-white hover:bg-pine" href={`/search?q=${encodeURIComponent(q)}`}>{label}</a></li>))}
          </ul>
        </div>
      </div>
      <ScreenBlocks />
      <div className="danfo-rule" aria-hidden="true" />
    </section>

    <section aria-labelledby="act-h" className="mt-8">
      <h2 id="act-h" className="font-serif text-2xl font-bold">Get things done</h2>
      <p className="mt-1 text-ink-soft">Choose a free tool to move from information to action.</p>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { slug: "smart-assist", title: "Solve a problem", Icon: IconLifebuoy },
          { slug: "complaint-centre", title: "Track a complaint", Icon: IconChecklist },
          { slug: "official-fees", title: "Check official fees", Icon: IconChart },
          { slug: "institution-finder", title: "Find an institution", Icon: IconBank },
          { slug: "document-checklist", title: "Prepare documents", Icon: IconChecklist },
          { slug: "deadline-calculator", title: "Calculate dates", Icon: IconChart },
        ].map(({slug,title,Icon}) => { const item=TOOL_CATALOG.find(t=>t.href==="/tools/"+slug); return item?<li key={slug}><Link className="ui-action-card" href={item.href}><span className="ui-action-icon" aria-hidden="true"><Icon className="h-5 w-5"/></span><span className="ui-action-title">{title}<IconArrow className="h-4 w-4 shrink-0"/></span><span className="ui-action-description">{item.desc}</span></Link></li>:null; })}
      </ul>
    </section>

    {/* Concept C hero wall: small uli-line scenes of the reader's moment. */}
    <section aria-labelledby="wall-h" className="mt-10">
      <h2 id="wall-h" className="font-serif text-2xl font-bold">Start from the moment you are in</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {scenes.map(({ Art, label, q }, idx) => (
          <li key={q} className="scene-card rise-in uli-frame rounded-md p-3 pb-5" style={{ "--rise-delay": `${idx * 70}ms` } as React.CSSProperties}>
            <div className="h-28"><Art /></div>
            <p className="mt-2"><a className="touch inline-flex items-center font-semibold text-pine underline" href={`/search?q=${encodeURIComponent(q)}`}>{label}</a></p>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="popular-h" className="mt-12">
      <h2 id="popular-h" className="font-serif text-2xl font-bold">Editorial picks</h2>
      <p className="text-ink-soft">Chosen by our editors for this test release — not ranked by popularity data, because we do not have any yet.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{featured.map((g) => <GuideCard key={g.slug} slug={g.slug} title={g.title} summary={g.summary} badge={g.status} categorySlug={g.categorySlug} />)}</div>
    </section>

    {/* Concept B: topics as a contents page — index rows with dotted leaders. */}
    <section aria-labelledby="topics-h" className="mt-12"><h2 id="topics-h" className="font-serif text-2xl font-bold">Contents — topics</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {CATEGORIES.map((c) => {
          const count = GUIDES.filter((g) => g.categorySlug === c.slug).length;
          return (<li key={c.slug} className="py-3">
            <p className="leader">
              <Link className="touch inline-flex items-center gap-2 font-serif text-xl font-bold text-pine underline-offset-4 hover:underline" href={`/topics/${c.slug}`}><CategoryIcon slug={c.slug} className="h-6 w-6" />{c.title}</Link>
              <span className="dots" aria-hidden="true" />
              <span className="font-mono text-sm text-ink-soft">{count} guide{count === 1 ? "" : "s"}</span>
            </p>
            <p className="mt-1 text-ink-soft">{c.description}</p>
            {sectionsForCategory(c.slug).length ? <p className="mt-1 text-[0.95rem] leading-8">{sectionsForCategory(c.slug).map((s, i) => (
              <span key={s.slug}>{i > 0 ? " · " : ""}<Link className="py-1 font-medium text-pine underline" href={`/topics/${c.slug}#${s.slug}`}>{s.title}</Link></span>))}</p> : null}
          </li>);
        })}
      </ul></section>

    <section aria-labelledby="life-h" className="mt-12"><h2 id="life-h" className="font-serif text-2xl font-bold">Life events</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">{LIFE_EVENTS.map((e) => (<li key={e.slug} className="rounded-md border border-line bg-white p-4">
        <Link className="touch inline-flex items-center font-semibold text-pine underline" href={`/life-events/${e.slug}`}>{e.title}</Link><p className="mt-1 text-ink-soft">{e.description}</p></li>))}</ul></section>

    <section aria-labelledby="tools-h" className="mt-12"><h2 id="tools-h" className="font-serif text-2xl font-bold">Free tools</h2>
      <div className="mt-4 rounded-md border border-line bg-white p-5"><h3 className="font-serif text-xl font-bold"><IconLetter className="mr-2 inline h-6 w-6 align-[-0.25em] text-pine" />Failed transfer complaint letter</h3>
      <p className="mt-1 text-ink-soft">Create a complaint letter on your own device. Nothing you type is sent to us.</p>
      <p className="mt-3"><Link className="touch inline-flex items-center gap-2 font-semibold text-pine underline" href="/tools/failed-transfer-letter">Create the letter <IconArrow className="h-4 w-4" /></Link></p></div></section>

    {/* States — quiet line only (owner ruling 2026-12-04: "No need for the
        whole state"). The full board lives on /states as the rollout record;
        the homepage carries one honest sentence and the link. */}
    <section aria-label="Coverage across Nigeria" className="mt-12 border-y border-line py-4">
      <p className="reading">Made for all of Nigeria — guides roll out state by state, starting with Lagos, and each state gets its own checked sources. <Link className="font-semibold text-pine underline" href="/states">See how the states are rolling out</Link></p>
    </section>
    <VerifiedSourcesStrip />
    <section className="mt-8 rounded-md bg-mint-soft p-5 reading"><h2 className="font-serif text-xl font-bold">How to trust a guide here</h2>
      <p className="mt-1">Every guide shows its sources, when they were last checked, and what is <strong>not confirmed</strong> — we would rather say that than invent a fee or a deadline. <Link className="underline font-semibold" href="/methodology">Read our methodology</Link>.</p></section>

    {/* Support card (owner instruction 2026-12-03): below all main content,
        one tasteful card — never blocking a guide, never mid-task. */}
    <section aria-labelledby="support-h" className="mt-8 rounded-md border border-line bg-white p-5 reading">
      <h2 id="support-h" className="font-serif text-xl font-bold">HowDoI is free — and stays free</h2>
      <p className="mt-1 text-ink-soft">No sign-up, no paywall, no agent fees. If a guide helped you and you would like to say thank you, you can support the work — entirely optional, and it never unlocks anything.</p>
      <p className="mt-3"><Link className="touch inline-flex items-center gap-2 font-semibold text-pine underline" href="/support">Support HowDoI <IconArrow className="h-4 w-4" /></Link></p></section>
  </div>);
}
