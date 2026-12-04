import type { Metadata } from "next";
import { Newsreader, Libre_Franklin, Courier_Prime } from "next/font/google";
import "./globals.css";
import { SwRegister } from "@/components/sw-register";
import { MobileBottomNav, SiteFooter, SiteHeader } from "@/components/chrome";
import { LanguageProvider, SkipLink } from "@/components/language";
import { GoogleTranslateLoader } from "@/components/google-translate-loader";
import { SITE_URL } from "@/lib/site";
import {topicsMenu,toolsMenu,contactsMenu,stateJumpGroups} from "@/lib/dropdowns";

/* The product's real faces (Concept B §3) — bound properly, not left to
   Georgia/system fallbacks: Newsreader (display), Libre Franklin (UI/body),
   Courier Prime (domains, references, figures). No AI-default typefaces.
   Polish round (2026-12-04): Newsreader gains optical sizing (opsz axis)
   so poster-scale headlines and guide titles set tighter and lighter;
   Libre Franklin gains 500 for deliberate label weight. display:"swap"
   everywhere — text is never invisible while a font loads. */
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader", display: "swap" });
const libreFranklin = Libre_Franklin({ subsets: ["latin"], variable: "--font-libre", display: "swap" });
const courierPrime = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier", display: "swap", preload:false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "HowDoI — Life doesn’t come with a manual. Now it does.", template: "%s · HowDoI" },
  description: "Free, plain-language Nigerian guides with sources you can check: what to do, where to go, what to prepare, and what to do if something goes wrong.",
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/brand/question-path/favicon.svg", type: "image/svg+xml" }] },
  openGraph: { title: "HowDoI", description: "Free, source-checked guides for everyday tasks in Nigeria.", type: "website", locale: "en_NG", siteName: "HowDoI", url: "/", images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "HowDoI — Life doesn’t come with a manual. Now it does." }] },
  twitter: { card: "summary_large_image", title: "HowDoI", description: "Free, source-checked guides for everyday tasks in Nigeria.", images: ["/brand/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  /* <html lang> starts "en" (the authoritative version); the Tier-1
     LanguageProvider updates it on-device when a visitor picks
     Yorùbá/Hausa/Igbo/Français/العربية/Português/Español — and sets
     dir="rtl" for Arabic (chrome only; content stays LTR English).
     hreflang alternates are NOT declared: there are
     no separate translated URLs — Tier 1 is an on-device chrome choice
     and Tier 2 lives on the translation service's domain, so there is
     nothing valid for hreflang to point at. */
  return (<html lang="en" className={`${newsreader.variable} ${libreFranklin.variable} ${courierPrime.variable} font-sans`}><body className="flex min-h-screen flex-col">
    <LanguageProvider>
    <SkipLink />
    <SiteHeader menus={{topics:topicsMenu(),tools:toolsMenu().map(g=>({heading:g.heading,tools:g.tools.map(({href,title})=>({href,title}))})),contacts:contactsMenu(),states:stateJumpGroups()}} />
    <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
    <div className="pine-rule" aria-hidden="true" />
    <SiteFooter />
    <MobileBottomNav />
    <SwRegister />
    </LanguageProvider>
    {/* Google Translate element (owner decision 2026-12-04, ADR-014):
        the site's ONE third-party script, pinned in
        src/lib/google-translate.ts. Loads only after a visitor requests translation;
        if Google is unreachable the site stays English
        and fully usable. */}
    <GoogleTranslateLoader />
    </body></html>);
}
