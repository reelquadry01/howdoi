import type { Metadata } from "next";
import Link from "next/link";
import { Newsreader, Libre_Franklin, Courier_Prime } from "next/font/google";
import "./globals.css";
import { SwRegister } from "@/components/client";
import { MobileBottomNav, SiteHeader } from "@/components/chrome";
import { SITE_URL } from "@/lib/site";

/* The product's real faces (Concept B §3) — bound properly, not left to
   Georgia/system fallbacks: Newsreader (display), Libre Franklin (UI/body),
   Courier Prime (domains, references, figures). No AI-default typefaces.
   Polish round (2026-12-04): Newsreader gains optical sizing (opsz axis)
   so poster-scale headlines and guide titles set tighter and lighter;
   Libre Franklin gains 500 for deliberate label weight. display:"swap"
   everywhere — text is never invisible while a font loads. */
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader", display: "swap" });
const libreFranklin = Libre_Franklin({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-libre", display: "swap" });
const courierPrime = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "HowDoI — Life doesn't come with a manual. Now it does.", template: "%s · HowDoI" },
  description: "Free, plain-language Nigerian guides with sources you can check: what to do, where to go, what to prepare, and what to do if something goes wrong.",
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/brand/question-path/favicon.svg", type: "image/svg+xml" }] },
  openGraph: { title: "HowDoI", description: "Free, source-checked guides for everyday tasks in Nigeria.", type: "website", locale: "en_NG", siteName: "HowDoI", url: "/", images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "HowDoI — Life doesn't come with a manual. Now it does." }] },
  twitter: { card: "summary_large_image", title: "HowDoI", description: "Free, source-checked guides for everyday tasks in Nigeria.", images: ["/brand/og.png"] },
};

const FOOTER_GROUPS: { heading: string; links: [string, string][] }[] = [
  { heading: "Explore", links: [["/topics", "Topics"], ["/tools", "Free tools"], ["/codes", "Codes directory"], ["/complaint-contacts", "Complaint contacts"], ["/states", "States"], ["/new-to-nigeria", "New to Nigeria"]] },
  { heading: "Help", links: [["/search", "Search"], ["/life-events", "Life events"], ["/official-links", "Official links"], ["/institutions", "Institutions"], ["/saved", "Saved on this device"], ["/request-guide", "Request a guide"]] },
  { heading: "How we work", links: [["/methodology", "Methodology & sources"], ["/corrections", "Corrections"], ["/about", "About HowDoI"], ["/support", "Support HowDoI"]] },
  { heading: "Your rights", links: [["/privacy", "Privacy"], ["/terms", "Terms"], ["/accessibility", "Accessibility"]] },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${newsreader.variable} ${libreFranklin.variable} ${courierPrime.variable}`}><body className="flex min-h-screen flex-col">
    <a href="#main" className="skip-link">Skip to main content</a>
    <SiteHeader />
    <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
    <div className="pine-rule" aria-hidden="true" />
    <footer className="border-t border-line bg-white pb-20 md:pb-0">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1"><p className="flex items-center gap-2 font-serif text-lg font-bold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/question-path/mark.svg" alt="" width="22" height="22" />HowDoI</p>
          <p className="mt-2 text-ink-soft">An independent guide service, made for Nigerians at home and abroad. Not a bank, not a government agency, and not affiliated with any of them. We never ask for your PIN, OTP, password, NIN or BVN.</p></div>
        {FOOTER_GROUPS.map((g) => (
          <nav key={g.heading} aria-label={g.heading}><p className="font-semibold">{g.heading}</p>
            <ul className="mt-2 space-y-0.5">{g.links.map(([href, label]) => (
              <li key={href}><Link className="touch inline-flex items-center text-pine underline-offset-4 hover:underline" href={href}>{label}</Link></li>))}</ul></nav>
        ))}
      </div></footer>
    <MobileBottomNav />
    <SwRegister /></body></html>);
}
