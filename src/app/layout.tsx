import type { Metadata } from "next";
import Link from "next/link";
import { Newsreader, Libre_Franklin, Courier_Prime } from "next/font/google";
import "./globals.css";
import { SwRegister } from "@/components/client";
import { IconSearch } from "@/components/icons";

/* The product's real faces (Concept B §3) — bound properly, not left to
   Georgia/system fallbacks: Newsreader (display), Libre Franklin (UI/body),
   Courier Prime (domains, references, figures). No AI-default typefaces. */
const newsreader = Newsreader({ subsets: ["latin"], weight: ["500", "700"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const libreFranklin = Libre_Franklin({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-libre", display: "swap" });
const courierPrime = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "HowDoI — Life doesn't come with a manual. Now it does.", template: "%s · HowDoI" },
  description: "Free, plain-language Nigerian guides with sources you can check: what to do, where to go, what to prepare, and what to do if something goes wrong.",
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/brand/question-path/favicon.svg", type: "image/svg+xml" }] },
  openGraph: { title: "HowDoI", description: "Free, source-checked guides for everyday tasks in Nigeria.", type: "website", locale: "en_NG", siteName: "HowDoI", url: "/", images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "HowDoI — Life doesn't come with a manual. Now it does." }] },
  twitter: { card: "summary_large_image", title: "HowDoI", description: "Free, source-checked guides for everyday tasks in Nigeria.", images: ["/brand/og.png"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${newsreader.variable} ${libreFranklin.variable} ${courierPrime.variable}`}><body className="flex min-h-screen flex-col">
    <a href="#main" className="skip-link">Skip to main content</a>
    <div className="pine-rule" aria-hidden="true" />
    <header className="border-b border-line bg-pine text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="touch inline-flex items-center gap-2.5 font-serif text-2xl font-bold" aria-label="HowDoI home">
          {/* Identity Direction A — The Question Path (identity doc §6: colour
              mark on pine uses the reversed version; min lockup sizes kept). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/question-path/mark-reversed.svg" alt="" width="30" height="30" className="shrink-0" />
          HowDoI
        </Link>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-1 text-[0.95rem]">
          <Link className="touch inline-flex items-center rounded px-3 hover:bg-pine-dark" href="/topics">Topics</Link>
          <Link className="touch inline-flex items-center rounded px-3 hover:bg-pine-dark" href="/life-events">Life events</Link>
          <Link className="touch inline-flex items-center rounded px-3 hover:bg-pine-dark" href="/tools">Free tools</Link>
          <Link className="touch inline-flex items-center rounded px-3 hover:bg-pine-dark" href="/official-links">Official links</Link>
          <Link className="touch inline-flex items-center rounded px-3 hover:bg-pine-dark" href="/saved">Saved</Link>
        </nav>
        <form action="/search" role="search" className="ml-auto flex w-full max-w-xs items-center gap-2 sm:w-auto">
          <label htmlFor="hdr-q" className="sr-only">Search guides</label>
          <input id="hdr-q" name="q" type="search" placeholder="Search guides" className="touch w-full rounded-md border-0 bg-white px-3 text-ink" />
          <button className="touch rounded-md bg-mint px-4 font-semibold text-pine-dark hover:bg-white" type="submit"><IconSearch className="mr-1 inline h-4 w-4 align-[-0.15em]" />Search</button>
        </form>
      </div></header>
    <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
    <div className="pine-rule" aria-hidden="true" />
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 text-[0.95rem] sm:grid-cols-3">
        <div><p className="flex items-center gap-2 font-serif text-lg font-bold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/question-path/mark.svg" alt="" width="22" height="22" />HowDoI</p>
          <p className="mt-1 text-ink-soft">An independent guide service, made for Nigerians at home and abroad. Not a bank, not a government agency, and not affiliated with any of them. We never ask for your PIN, OTP, password, NIN or BVN.</p></div>
        <nav aria-label="Trust and policy"><p className="font-semibold">How we work</p><ul className="mt-2 space-y-1">
          <li><Link className="touch inline-flex items-center underline" href="/methodology">Methodology &amp; sources</Link></li>
          <li><Link className="touch inline-flex items-center underline" href="/corrections">Corrections</Link></li>
          <li><Link className="touch inline-flex items-center underline" href="/about">About HowDoI</Link></li>
          <li><Link className="touch inline-flex items-center underline" href="/support">Support HowDoI</Link></li></ul></nav>
        <nav aria-label="Legal and access"><p className="font-semibold">Your rights</p><ul className="mt-2 space-y-1">
          <li><Link className="touch inline-flex items-center underline" href="/privacy">Privacy</Link></li>
          <li><Link className="touch inline-flex items-center underline" href="/terms">Terms</Link></li>
          <li><Link className="touch inline-flex items-center underline" href="/accessibility">Accessibility</Link></li>
          <li><Link className="touch inline-flex items-center underline" href="/request-guide">Request a guide</Link></li></ul></nav>
      </div></footer>
    <SwRegister /></body></html>);
}
