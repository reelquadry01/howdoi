import type { Metadata } from "next";
import Link from "next/link";
import { GLOSSARY_TERMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Nigerian terms, explained — a friendly glossary for visitors",
  description: "Everyday Nigerian words and Pidgin phrases a visitor meets — wahala, NEPA, danfo, POS, go-slow, 'I dey come' — explained in plain English. Informal language help, not official guidance.",
  alternates: { canonical: "/new-to-nigeria/glossary" },
};

export default function GlossaryPage() {
  return (
    <div className="reading">
      <p className="text-sm text-ink-soft">
        <Link className="underline font-semibold" href="/new-to-nigeria">← New to Nigeria</Link>
      </p>
      <h1 className="mt-2 font-serif text-3xl font-bold">Nigerian terms, explained</h1>
      <p className="mt-2 text-ink-soft">
        Nigerians mix English, Pidgin and local languages in everyday speech. This page explains the words a
        visitor hears first, so conversations, buses and markets make sense sooner.
      </p>
      <p className="mt-3 rounded-md border border-line bg-white p-4 text-sm text-ink-soft">
        Please note: this is informal language help, written to make Nigeria friendlier to outsiders. It is not
        official guidance — for rules, fees and procedures, use the guides in the{" "}
        <Link className="underline font-semibold" href="/new-to-nigeria">New to Nigeria</Link> collection, which are
        built from official sources.
      </p>
      <dl className="mt-6 space-y-4">
        {GLOSSARY_TERMS.map((t) => (
          <div key={t.term} className="rounded-md border border-line bg-white p-4">
            <dt className="font-serif text-lg font-bold">{t.term}</dt>
            <dd className="mt-1">{t.meaning}</dd>
            <dd className="mt-1 text-ink-soft italic">{t.example}</dd>
            {t.note ? <dd className="mt-1 text-sm text-ink-soft">{t.note}</dd> : null}
          </div>
        ))}
      </dl>
    </div>
  );
}
