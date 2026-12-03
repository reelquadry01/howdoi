import Link from "next/link";
import { CATEGORIES, LIFE_EVENTS, publishedGuides, sectionsForCategory } from "@/lib/data";
import { GuideCard } from "@/components/ui";
import { CategoryIcon, IconLetter, IconSearch } from "@/components/icons";
export default function Home() {
  const featured = publishedGuides();
  return (<div>
    <section className="reading hero-wash -mx-4 px-4 pb-8 pt-2 rounded-b-lg">
      <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">What do you need to do today?</h1>
      <p className="mt-3 text-lg text-ink-soft">Life doesn&apos;t come with a manual. Now it does. Free guides for everyday wahala in Nigeria — bank transfers, NIN, CAC, NEPA bills — with sources you can check yourself. No sign-up, no charge, no agent fees.</p>
      <form action="/search" role="search" className="mt-6">
        <label htmlFor="home-q" className="font-medium">Describe your problem in your own words</label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input id="home-q" name="q" type="search" className="touch w-full rounded-md border border-line bg-white px-4 text-lg" placeholder="My bank debited me but the money didn't arrive" />
          <button type="submit" className="touch shrink-0 rounded-md bg-pine px-6 font-semibold text-white hover:bg-pine-dark"><IconSearch className="mr-2 inline h-5 w-5 align-[-0.2em]" />Search</button>
        </div>
        <p className="mt-2 text-sm text-ink-soft">Try: “bank debited me but person no see money” — Pidgin and everyday wording work. Describe am as e happen; we go find the guide.</p>
      </form>
      <div className="mt-5" role="group" aria-labelledby="examples-h">
        <p id="examples-h" className="text-sm font-medium">Common problems right now:</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {[["I sent ₦50,000 and the person never received it", "bank debited me but person no see money"], ["NEPA estimated bill is too high", "nepa estimated billing"], ["How do I correct my NIN date of birth?", "nin correction"], ["Register a business name with CAC", "cac registration"]].map(([label, q]) => (
            <li key={q}><a className="touch inline-flex items-center rounded-full border border-pine bg-white px-4 py-2 text-[0.95rem] font-medium text-pine hover:bg-mint-soft" href={`/search?q=${encodeURIComponent(q)}`}>{label}</a></li>))}
        </ul>
      </div>
      <div className="pattern-diamonds mt-7" aria-hidden="true" />
    </section>
    <section aria-labelledby="popular-h" className="mt-12">
      <h2 id="popular-h" className="font-serif text-2xl font-bold">Editorial picks</h2>
      <p className="text-ink-soft">Chosen by our editors for this test release — not ranked by popularity data, because we do not have any yet.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{featured.map((g) => <GuideCard key={g.slug} slug={g.slug} title={g.title} summary={g.summary} badge={g.status} categorySlug={g.categorySlug} />)}</div>
    </section>
    <section aria-labelledby="topics-h" className="mt-12"><h2 id="topics-h" className="font-serif text-2xl font-bold">Topics</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{CATEGORIES.map((c) => (<li key={c.slug} className="rounded-md border border-line bg-white p-4">
        <Link className="touch inline-flex items-center gap-2 font-semibold text-pine underline" href={`/topics/${c.slug}`}><CategoryIcon slug={c.slug} className="h-6 w-6" />{c.title}</Link><p className="mt-1 text-ink-soft">{c.description}</p>
        {sectionsForCategory(c.slug).length ? <ul className="mt-2 space-y-1">{sectionsForCategory(c.slug).map((s) => <li key={s.slug}><Link className="touch inline-flex items-center text-[0.95rem] font-medium text-pine underline" href={`/topics/${c.slug}#${s.slug}`}>{s.title}</Link></li>)}</ul> : null}</li>))}</ul></section>
    <section aria-labelledby="life-h" className="mt-12"><h2 id="life-h" className="font-serif text-2xl font-bold">Life events</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">{LIFE_EVENTS.map((e) => (<li key={e.slug} className="rounded-md border border-line bg-white p-4">
        <Link className="touch inline-flex items-center font-semibold text-pine underline" href={`/life-events/${e.slug}`}>{e.title}</Link><p className="mt-1 text-ink-soft">{e.description}</p></li>))}</ul></section>
    <section aria-labelledby="tools-h" className="mt-12"><h2 id="tools-h" className="font-serif text-2xl font-bold">Free tools</h2>
      <div className="mt-4 rounded-md border border-line bg-white p-5"><h3 className="font-serif text-xl font-bold"><IconLetter className="mr-2 inline h-6 w-6 align-[-0.25em] text-pine" />Failed transfer complaint letter</h3>
      <p className="mt-1 text-ink-soft">Create a complaint letter on your own device. Nothing you type is sent to us.</p>
      <p className="mt-3"><Link className="touch inline-flex items-center font-semibold text-pine underline" href="/tools/failed-transfer-letter">Create the letter</Link></p></div></section>
    <section className="mt-12 rounded-md bg-mint-soft p-5 reading"><h2 className="font-serif text-xl font-bold">How to trust a guide here</h2>
      <p className="mt-1">Every guide shows its sources, when they were last checked, and what is <strong>not confirmed</strong> — we would rather say that than invent a fee or a deadline. <Link className="underline font-semibold" href="/methodology">Read our methodology</Link>.</p></section>
  </div>);
}
