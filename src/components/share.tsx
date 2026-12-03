"use client";
import { useState } from "react";
import { canonicalUrl } from "@/lib/site";
import { IconChat, IconCheck, IconEmail, IconFacebook, IconLink, IconShare, IconTelegram, IconXSocial } from "@/components/icons";

/**
 * ShareRow (polish round, 2026-12-04): per-guide / per-tool sharing.
 * - Native share sheet first on devices that have one (navigator.share).
 * - Then labelled buttons: WhatsApp (chat-bubble icon — never the
 *   WhatsApp logo), X, Facebook, Telegram, Email, Copy link.
 * - Plain platform share URLs only. No trackers, no share counts,
 *   no third-party JS. Copy feedback is text ("Link copied"), not a toast.
 */
export function ShareRow({ title, path, text }: { title: string; path: string; text?: string }) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare] = useState(() => typeof navigator !== "undefined" && typeof navigator.share === "function");
  const url = canonicalUrl(path);
  const shareText = text ?? `${title} — free, source-checked guide on HowDoI`;
  const encoded = encodeURIComponent(`${shareText} ${url}`);
  const targets = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encoded}`, Icon: IconChat },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`, Icon: IconXSocial },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, Icon: IconFacebook },
    { label: "Telegram", href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareText)}`, Icon: IconTelegram },
    { label: "Email", href: `mailto:?subject=${encodeURIComponent(title)}&body=${encoded}`, Icon: IconEmail },
  ];
  const btn = "touch inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 font-semibold text-pine hover:bg-mint-soft";
  return (
    <section aria-labelledby={`share-h-${path.replaceAll("/", "-")}`} className="no-print mt-8">
      <h2 id={`share-h-${path.replaceAll("/", "-")}`} className="font-serif text-xl font-bold">Share this</h2>
      <p className="mt-1 text-[0.95rem] text-ink-soft">Pass it to someone who needs it — sharing is free, and so is the guide.</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {canNativeShare ? (
          <li><button type="button" className={btn} onClick={() => { navigator.share({ title, text: shareText, url }).catch(() => { /* user closed the sheet */ }); }}>
            <IconShare />Share…</button></li>
        ) : null}
        {targets.map(({ label, href, Icon }) => (
          <li key={label}><a className={btn} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer"><Icon />{label}</a></li>
        ))}
        <li><button type="button" className={btn} aria-live="polite" onClick={async () => {
          try { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); }
        }}>{copied ? <IconCheck /> : <IconLink />}{copied ? "Link copied" : "Copy link"}</button></li>
      </ul>
    </section>
  );
}
