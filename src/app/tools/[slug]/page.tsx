import { notFound } from "next/navigation"; import Link from "next/link"; import type { Metadata } from "next"; import { LetterForm } from "@/components/client";
export const metadata: Metadata = { title: "Failed transfer complaint letter", robots: { index: false } };
export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; if (slug !== "failed-transfer-letter") notFound();
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Failed bank transfer complaint letter</h1>
  <p className="mt-2">For the full steps, read the <Link className="underline font-semibold" href="/guides/failed-bank-transfer">failed bank transfer guide</Link> first. This is a general template, not an official bank form.</p>
  <div className="mt-6"><LetterForm /></div></div>); }
