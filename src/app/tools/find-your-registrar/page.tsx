import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShareRow } from "@/components/share";
import { TranslateLinks } from "@/components/language";
import { FindRegistrarTool } from "@/components/tools-client";
export const metadata: Metadata = { title: "Find your registrar", robots: { index: false } };
export default function FindRegistrarPage() {
  return (
    <div className="reading">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }, { label: "Find your registrar" }]} />
      <h1 className="font-serif text-3xl font-bold">Find your registrar</h1>
      <p className="mt-2">Dividends, share certificates and name corrections are handled by the company&rsquo;s registrar — not by the company itself and not by your broker. Type the company name and we will name its registrar only where an official source publishes that mapping. Where we cannot confirm it, we show you how to find out instead of guessing.</p>
      <div className="mt-6"><FindRegistrarTool /></div>
      <ShareRow title="Find your registrar" path="/tools/find-your-registrar" />
      <TranslateLinks path="/tools/find-your-registrar" />
    </div>
  );
}
