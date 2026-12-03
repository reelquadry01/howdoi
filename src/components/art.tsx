/**
 * Concept C spot scenes — uli-line illustrations: a swelling, tapering line
 * (approximated with mixed stroke widths + round caps), flat brand palette
 * (pine / mint / paper / ink + ONE ochre warmth accent), dignified Nigerian
 * settings. SVG only, inline, no photos, no new fonts. Weight discipline
 * (Concept C budgets are law): each scene is a handful of paths; the whole
 * set stays well under the 60KB per-page illustration budget and the hero
 * wall under 25KB of art. Decorative: aria-hidden, meaning never by image
 * alone — every scene sits beside a text caption/link.
 */
type P = { className?: string };
const pine = "#103D32", mint = "#B9F3C8", paper = "#FAF9F5", ink = "#172923", ochre = "#C98F1B";

/** The hanging parcel: a transfer sent, not yet landed (failed transfer).
 *  Two-state (Concept C, built under ADR-012): while `landed` is false the
 *  parcel hangs mid-air on its dotted path; when the reader has marked every
 *  guide step done, the parcel group lands (CSS transform transition on the
 *  .parcel group — see globals.css) and the dotted path fades back. */
export function SceneTransfer({ className = "h-full w-full", landed = false }: P & { landed?: boolean }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 200 120" className={className} role="presentation">
      <rect x="14" y="18" width="44" height="84" rx="7" fill={paper} stroke={pine} strokeWidth="3.5" />
      <path d="M24 34h24M24 46h16" stroke={pine} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="36" cy="88" r="4" fill={ochre} />
      <path className={landed ? "parcel-path parcel-path-landed" : "parcel-path"} d="M66 44 C 92 30, 112 34, 132 48" fill="none" stroke={pine} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" />
      <path d="M128 40l8 10-12 2" fill="none" stroke={pine} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g className={landed ? "parcel parcel-landed" : "parcel"}>
        <rect x="140" y="52" width="34" height="26" rx="2" fill={mint} stroke={pine} strokeWidth="3" />
        <path d="M140 60h34M157 52v26" stroke={pine} strokeWidth="2.2" />
        <path d="M157 52 C 154 38, 146 34, 140 38 M157 52 C 160 38, 168 34, 174 38" fill="none" stroke={ochre} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <path d="M14 108h172" stroke={pine} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M150 92 q6 -6 12 0 q6 6 12 0" fill="none" stroke={pine} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Person holding up an ID card (NIN / identity). */
export function SceneIdentity({ className = "h-full w-full" }: P) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 200 120" className={className} role="presentation">
      <circle cx="62" cy="34" r="13" fill={paper} stroke={pine} strokeWidth="3.2" />
      <path d="M40 108 v-22 a22 16 0 0 1 44 0 v22" fill={mint} stroke={pine} strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M82 62 C 98 56, 106 50, 116 42" fill="none" stroke={pine} strokeWidth="3.4" strokeLinecap="round" />
      <g>
        <rect x="112" y="18" width="66" height="44" rx="5" fill={paper} stroke={pine} strokeWidth="3.2" />
        <circle cx="128" cy="34" r="6" fill={mint} stroke={pine} strokeWidth="2.2" />
        <path d="M121 52 a7 5 0 0 1 14 0 M142 30h26M142 40h26M142 50h18" stroke={pine} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <rect x="112" y="18" width="66" height="9" rx="4" fill={ochre} opacity="0.85" />
      </g>
      <path d="M14 108h172" stroke={pine} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** POS kiosk: agent, umbrella, card machine (payments / POS problems). */
export function ScenePos({ className = "h-full w-full" }: P) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 200 120" className={className} role="presentation">
      <path d="M28 44 Q100 6 172 44" fill={mint} stroke={pine} strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M100 26v14" stroke={pine} strokeWidth="2.6" />
      <path d="M44 108 V62 h112 v46" fill="none" stroke={pine} strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M36 62h128" stroke={pine} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="76" cy="80" r="8" fill={paper} stroke={pine} strokeWidth="2.6" />
      <path d="M62 108 a14 10 0 0 1 28 0" fill={paper} stroke={pine} strokeWidth="2.6" />
      <g>
        <rect x="112" y="72" width="26" height="36" rx="4" fill={paper} stroke={pine} strokeWidth="2.8" />
        <rect x="117" y="78" width="16" height="9" fill={mint} stroke={pine} strokeWidth="1.8" />
        <path d="M118 94h14M118 100h9" stroke={pine} strokeWidth="2" strokeLinecap="round" />
        <path d="M125 72 q2 -10 12 -12" fill="none" stroke={ochre} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <path d="M14 108h172" stroke={ink} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

/** Danfo bus front (transport / everyday Lagos). */
export function SceneDanfo({ className = "h-full w-full" }: P) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 200 120" className={className} role="presentation">
      <rect x="38" y="22" width="124" height="66" rx="10" fill="#F5B301" stroke={pine} strokeWidth="3.4" />
      <path d="M46 34h108v20H46z" fill={paper} stroke={pine} strokeWidth="2.6" />
      <path d="M100 34v20" stroke={pine} strokeWidth="2.4" />
      <path d="M38 66h124" stroke={pine} strokeWidth="3" />
      <circle cx="62" cy="76" r="6" fill={paper} stroke={pine} strokeWidth="2.4" />
      <circle cx="138" cy="76" r="6" fill={paper} stroke={pine} strokeWidth="2.4" />
      <path d="M84 74h32" stroke={pine} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="58" cy="94" r="9" fill={ink} /><circle cx="142" cy="94" r="9" fill={ink} />
      <circle cx="58" cy="94" r="3.6" fill={paper} /><circle cx="142" cy="94" r="3.6" fill={paper} />
      <path d="M14 104h172" stroke={pine} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20 22 q6 -8 14 -2 M166 14 q8 -4 14 2" fill="none" stroke={pine} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
