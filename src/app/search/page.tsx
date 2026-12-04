import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchClient } from "@/components/search-client";
export const metadata: Metadata = { title: "Search guides", robots: { index: false } };
export default function SearchPage() {
  return (<Suspense fallback={<div className="reading"><h1 className="font-serif text-3xl font-bold">Search guides</h1><p className="mt-4 text-ink-soft">Interactive search is loading. If it is unavailable, browse <a className="font-semibold underline" href="/topics">topics</a>, <a className="font-semibold underline" href="/tools">free tools</a> or <a className="font-semibold underline" href="/complaint-contacts">official contacts</a> instead.</p></div>}>
    <SearchClient />
  </Suspense>);
}
