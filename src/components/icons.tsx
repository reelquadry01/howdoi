/**
 * HowDoI icon set — lightweight inline SVG, drawn in the brand style
 * (1.8px stroke, round caps, pine currentColor). No icon font, no images,
 * no emoji. Every icon is decorative by default (aria-hidden) and must be
 * paired with a text label — meaning is never carried by the icon alone.
 * Functional icons get their accessible name from the surrounding link/button text.
 */
type P = { className?: string };
const base = (path: React.ReactNode) =>
  function Icon({ className = "h-5 w-5 shrink-0" }: P) {
    return (
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        {path}
      </svg>
    );
  };

export const IconSearch = base(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></>);
export const IconBank = base(<><path d="M3 9.5 12 4l9 5.5" /><path d="M4 9.5V20M20 9.5V20M8.5 12v5M12 12v5M15.5 12v5M3 20h18" /></>);
export const IconIdCard = base(<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="8.5" cy="11" r="2" /><path d="M5.8 16.5c.6-1.4 1.5-2 2.7-2s2.1.6 2.7 2M14.5 9.5h4M14.5 13h4" /></>);
export const IconPhone = base(<><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M10.5 18.5h3" /></>);
export const IconBriefcase = base(<><rect x="3" y="8" width="18" height="11" rx="2" /><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>);
export const IconBolt = base(<path d="M13 2 4.5 13.5H11L9.8 22 18.5 10H12L13 2Z" />);
export const IconChart = base(<><path d="M4 20V4" /><path d="M4 20h16" /><path d="m7 15 4-5 3 3 5-6" /></>);
export const IconChecklist = base(<><path d="m4 6 1.2 1.2L7.5 5M4 12l1.2 1.2L7.5 11M4 18l1.2 1.2L7.5 17" /><path d="M11 6h9M11 12h9M11 18h9" /></>);
export const IconLetter = base(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>);
export const IconShieldCheck = base(<><path d="M12 3 5 5.8v5.4c0 4.3 2.9 7.4 7 9.3 4.1-1.9 7-5 7-9.3V5.8L12 3Z" /><path d="m9 11.5 2.2 2.2L15.5 9.5" /></>);
export const IconWarning = base(<><path d="M12 3.5 2.8 19.5h18.4L12 3.5Z" /><path d="M12 10v4.2M12 17.2v.1" /></>);
export const IconBlocked = base(<><circle cx="12" cy="12" r="8.5" /><path d="M6 6l12 12" /></>);
export const IconClock = base(<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>);
export const IconCostTag = base(<><path d="M3.5 3.5H11L20.5 13a2 2 0 0 1 0 2.8l-4.7 4.7a2 2 0 0 1-2.8 0L3.5 11V3.5Z" /><circle cx="8" cy="8" r="1.4" /></>);
export const IconSteps = base(<><path d="M4 5.5h3M4 12h3M4 18.5h3" /><path d="M11 5.5h9M11 12h9M11 18.5h9" /></>);
export const IconMapPin = base(<><path d="M12 21s-6.5-5.4-6.5-10.4a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z" /><circle cx="12" cy="10.5" r="2.3" /></>);
export const IconBook = base(<><path d="M5 3.5h13A1.5 1.5 0 0 1 19.5 5v14a1.5 1.5 0 0 1-1.5 1.5H5z" /><path d="M5 3.5A1.5 1.5 0 0 0 3.5 5v14A1.5 1.5 0 0 0 5 20.5" /><path d="M8 8h8M8 12h5" /></>);
export const IconLifebuoy = base(<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.6" /><path d="m6.2 6.2 3.4 3.4M14.4 14.4l3.4 3.4M17.8 6.2l-3.4 3.4M9.6 14.4l-3.4 3.4" /></>);
export const IconBackpack = base(<><path d="M7 8V7a5 5 0 0 1 10 0v1" /><path d="M5 8h14v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8Z" /><path d="M9 21v-6h6v6" /></>);

/* Polish round (2026-12-04): chrome + share set, same construction.
   Share icons are OURS — drawn letterforms/glyphs in the site style,
   always paired with the platform's name as text. The WhatsApp share
   button deliberately uses a chat bubble, never the WhatsApp logo. */
export const IconHome = base(<><path d="m4 11 8-7 8 7" /><path d="M6 9.5V20h12V9.5" /><path d="M10 20v-5h4v5" /></>);
export const IconMenu = base(<><path d="M4 7h16M4 12h16M4 17h16" /></>);
export const IconClose = base(<><path d="m6 6 12 12M18 6 6 18" /></>);
export const IconChevronRight = base(<path d="m9 5 7 7-7 7" />);
export const IconChevronDown = base(<path d="m5 9 7 7 7-7" />);
export const IconChat = base(<><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v8a1.5 1.5 0 0 1-1.5 1.5H12l-4.5 4v-4H5.5A1.5 1.5 0 0 1 4 13.5v-8Z" /><path d="M8 9h8M8 12h5" /></>);
export const IconXSocial = base(<><path d="M4 4l16 16M20 4 4 20" /></>);
export const IconFacebook = base(<path d="M15.5 3.5h-2.8a4 4 0 0 0-4 4V10H6v3.5h2.7v7h3.6v-7h2.7l.6-3.5h-3.3V7.7c0-.4.3-.7.7-.7h2.5V3.5Z" />);
export const IconTelegram = base(<><path d="M21 3.5 3 10.8l6.8 2.5L17.5 6l-6.3 8.6v4.9l2.8-2.7 4.5 3.2L21 3.5Z" /><path d="m9.8 13.3 7.7-7.3" /></>);
export const IconLink = base(<><path d="M10.5 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 1 0-5.7-5.7l-1.5 1.5" /><path d="M13.5 10.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 1 0 5.7 5.7l1.5-1.5" /></>);
export const IconCheck = base(<path d="m4.5 12.5 5 5L19.5 7" />);

export const IconSwap = base(<><path d="M4 7.5h13M13.5 4 17 7.5 13.5 11" /><path d="M20 16.5H7M10.5 13 7 16.5l3.5 3.5" /></>);
/* Blend additions — same construction as public/brand/icons (24 grid, 1.8
   stroke, round caps, currentColor); these mirror the identity crew's SVG
   files (pos, email, print, share, escalation, unverified) in inline form so
   they can inherit text colour, and add the Arrow — Concept A's brand glyph. */
export const IconArrow = base(<><path d="M3 12h16" /><path d="m13 5.5 6.5 6.5L13 18.5" /></>);
export const IconPos = base(<><rect x="6" y="2.5" width="12" height="19" rx="2" /><path d="M9.5 6h5M9.5 17.5h5" /><path d="M9.5 10h2M13.5 10h2M9.5 13.5h2M13.5 13.5h2" /></>);
export const IconEmail = base(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>);
export const IconPrint = base(<><path d="M7 8V3.5h10V8" /><rect x="4" y="8" width="16" height="8" rx="2" /><path d="M7 13.5h10v7H7z" /></>);
export const IconShare = base(<><circle cx="6" cy="12" r="2.6" /><circle cx="17" cy="5.5" r="2.6" /><circle cx="17" cy="18.5" r="2.6" /><path d="m8.3 10.8 6.4-4M8.3 13.2l6.4 4" /></>);
export const IconEscalation = base(<><path d="M4 20h4v-4h4v-4h4V8h4" /><path d="M5 9l6-4 4 3 5-4" /><path d="M17.5 4H20v2.5" /></>);
export const IconShieldQuestion = base(<><path d="M12 3 5 5.8v5.4c0 4.3 2.9 7.4 7 9.3 4.1-1.9 7-5 7-9.3V5.8L12 3Z" /><path d="M9.8 9.6A2.3 2.3 0 1 1 12 12v1.2M12 16.8v.1" /></>);
export const IconCard = base(<><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18M6.5 15h4" /></>);
export const IconPiggy = base(<><path d="M5 10.5A7 7 0 0 1 19 8l2-1-1 3.2A7 7 0 0 1 18 18l-1 2h-2.5l-.7-1.8a7 7 0 0 1-5.6 0L7.5 20H5l-1-2.2A7 7 0 0 1 5 10.5Z" /><circle cx="15.8" cy="11" r="0.6" /><path d="M9 4.5c1.5-1.2 3.5-1.2 5 0" /></>);

/** Section slug → icon (IA breakdown, owner instruction 2026-12-03). */
export const SECTION_ICONS: Record<string, (p: P) => React.ReactNode> = {
  "transfers-payments": IconSwap,
  "atm-cards-pos": IconCard,
  "accounts-bvn": IconIdCard,
  "charges-complaints": IconLetter,
  "loans-credit": IconBriefcase,
  "savings-basics": IconPiggy,
  "shares-brokers": IconChart,
  dividends: IconCostTag,
};
export function SectionIcon({ slug, className }: { slug: string; className?: string }) {
  const I = SECTION_ICONS[slug] ?? IconBook;
  return <I className={className} />;
}

/** Category slug → icon. Falls back to the guide/book icon. */
export const CATEGORY_ICONS: Record<string, (p: P) => React.ReactNode> = {
  "banking-money": IconBank,
  "identity-documents": IconIdCard,
  "consumer-telecom": IconPhone,
  business: IconBriefcase,
  utilities: IconBolt,
  "investing-basics": IconChart,
};
export function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  const I = CATEGORY_ICONS[slug] ?? IconBook;
  return <I className={className} />;
}
