import type { Metadata } from "next";
import Link from "next/link";
import { LIFE_EVENTS, GLOSSARY_TERMS, guideBySlug, guidesForAudience } from "@/lib/data";
import { GuideCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "New to Nigeria — guides for visitors, foreigners and first-time returnees",
  description: "Visiting, moving to, or returning to Nigeria? Visa and entry basics, what to expect at the airport, getting a Nigerian SIM, money, getting around, doing business, staying safe — in plain international English, with Nigerian words explained as you meet them.",
  alternates: { canonical: "/new-to-nigeria" },
};

export default function NewToNigeriaPage() {
  const ev = LIFE_EVENTS.find((e) => e.slug === "new-to-nigeria")!;
  const guides = ev.guideSlugs.map((s) => guideBySlug(s)).filter(Boolean);
  const visitorCount = guidesForAudience("visitor").length;
  return (
    <div className="reading">
      <h1 className="font-serif text-3xl font-bold">New to Nigeria</h1>
      <p className="mt-2 text-ink-soft">{ev.description}</p>
      <p className="mt-3 text-ink-soft">
        Everything here is written in plain international English. Nigerian words are explained the first time
        they appear — for example, a <strong>NIN</strong> is a National Identity Number, a <strong>BVN</strong> is a
        Bank Verification Number, and a <strong>POS agent</strong> is a small kiosk where people withdraw cash with
        a card. Amounts in naira (₦) are always explained in words, and we never convert them at a live exchange
        rate, because rates move.
      </p>
      <div className="mt-6 space-y-4">
        {guides.map((g) => (
          <GuideCard key={g!.slug} slug={g!.slug} title={g!.title} summary={g!.summary} badge={g!.status} headingLevel={2} />
        ))}
      </div>
      <section className="mt-8 rounded-md border border-line bg-white p-5">
        <h2 className="font-serif text-xl font-bold">
          <Link className="underline" href="/new-to-nigeria/glossary">Nigerian terms, explained</Link>
        </h2>
        <p className="mt-1 text-ink-soft">
          {GLOSSARY_TERMS.length} everyday words and phrases a visitor meets — wahala, danfo, “I dey come”, POS,
          go-slow and more — explained warmly and plainly. Informal language help, not official guidance.
        </p>
      </section>
      <p className="mt-6 text-sm text-ink-soft">
        This collection currently surfaces {visitorCount} guides tagged for visitors. Guides written for residents
        that also serve visitors (for example, receiving money from abroad) are linked here rather than copied —
        every guide lives in exactly one place on HowDoI.
      </p>
    </div>
  );
}
