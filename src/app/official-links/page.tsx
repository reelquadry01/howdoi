import { Suspense } from "react";
import type { Metadata } from "next";
import { OfficialLinksClient } from "@/components/official-links-client";
export const metadata: Metadata = { title: "Official links directory" };
export default function OfficialLinks() {
  return (<Suspense fallback={<div><h1 className="font-serif text-3xl font-bold">Official links directory</h1><p className="mt-4 text-ink-soft">Loading directory…</p></div>}>
    <OfficialLinksClient />
  </Suspense>);
}
