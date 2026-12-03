# HowDoI — Logo & Icon Identity

**Author:** Lola (logo & brand-identity designer), art direction Bayo · 2026-12-03
**Status:** Three directions delivered as production SVG for owner decision. Recommendation in §7.
**Tool honesty:** No Figma account is connected in this environment and Figma was **not** used. Masters are hand-built SVG (vector, Figma-importable) under `public/brand/`, with PNG previews rendered from those exact SVGs via Sharp/librsvg. §8 is a rebuild spec precise enough for a Figma designer to reproduce every asset 1:1.

> **Owner rejection recorded (2026-12-03):** the earlier woven / aso-oke / selvedge logo direction was **cancelled by the owner ("boring — fix all")** and does not appear here. No textile, weave or selvedge language is used in any mark or icon in this document. Icons are clean single-weight line icons with no woven detail.

---

## 1. The three directions

All directions share: the wordmark **HowDoI** in Newsreader Bold (the product's display face — no AI-default fonts), pine `#103D32` / mint `#B9F3C8` / paper `#FAF9F5` / ink `#172923`, and one gold `#C98F1B` accent point. Marks were explored in monochrome first; colour is seasoning, not structure.

### Direction A — "The Question Path" (`public/brand/question-path/`)
The name is a question, so the mark is one: a true Newsreader Bold **?** — the actual glyph outline extracted from the font file, not a redraw — whose full stop is replaced by a **gold diamond**: the point where the question lands. *The question, ending in a certain answer.*
- **Works:** instantly explains the product to a first-time visitor; the serif ? is unlike any Nigerian bank/fintech mark (all geometric sans); the diamond dot survives as a gold point at small sizes; pairs naturally with the wordmark (same typeface, mark and name are one voice).
- **Fails/risks:** a ? can read "confusion/FAQ" if used carelessly in UI (rule: the mark is brand-only, never a help icon — the help icon is the lifebuoy, §4); serif detail thins at 16px (mitigated in the favicon variant, §3).

### Direction B — "The Open Manual" (`public/brand/open-manual/`)
An open book drawn in one confident outline — the tagline made literal: *Life doesn't come with a manual. Now it does.* A gold diamond sits on the spine where the answer opens; faint page lines suggest real content, not a blank book. Nigerian geometry enters only as the diamond — a form found across Nigerian modernist screens and grilles.
- **Works:** warmest and most welcoming; the meaning needs no explanation in any language; prints beautifully; the manual metaphor extends to guide headers and print/PDF covers.
- **Fails/risks:** book marks are a well-populated category (libraries, edtech) — least distinctive of the three; the outline **struggles at 16px** even after simplification (§3) — it reads as "a book-ish glyph," not crisply as a book.

### Direction C — "The Guiding Star" (`public/brand/guiding-star/`)
A bold eight-point star built from pure geometry — two rotated squares' worth of points, in the language of **Nigerian modernist architecture** (the star/diamond grilles and screen walls of mid-century Nigerian public buildings) — with a paper diamond and gold core at its centre: the fixed point you navigate by. *When you don't know the way, follow the star.*
- **Works:** the strongest pure silhouette; survives any size, any single colour, embroidery, stamp, stencil; endlessly extensible (zone/state variants by point treatment).
- **Fails/risks:** the most abstract — says "guidance" only after the story is told, nothing at first glance; star/compass marks exist in logistics and energy brands, so distinctiveness rests on the diamond-core construction; can feel colder than A/B.

Each direction ships: `mark.svg` (colour), `mark-mono.svg` (one-colour ink), `mark-reversed.svg` (mint/paper for pine fields), `lockup-horizontal.svg` (+ reversed), `lockup-stacked.svg`, `favicon.svg` (app-icon tile). Previews: `public/brand/previews/direction-*.png`.

## 2. Colour versions (all directions)

| Version | Construction | Use |
|---|---|---|
| Colour on paper | Pine mark, gold accent, paper/transparent ground | Default, light surfaces |
| Reversed | Mint primary, paper secondary, gold accent kept | Pine / pine-night fields only |
| Mono | Everything ink `#172923`, accent included | Print, photocopy, single-colour jobs, fax-era reality |
| Favicon tile | Pine rounded tile (rx 14/64), mark in mint, gold accent | Browser tab, home-screen, app lists |

Gold is decorative/large only — never text, never a status colour on its own (WCAG: gold on paper is 3.1:1).

## 3. Favicon legibility test — actually rendered

Each `favicon.svg` was rendered at 64 / 32 / **16 px** and the 16px render was inspected pixel-for-pixel (see the bottom-right of each preview sheet — the 16px original is shown beside a ×6 nearest-neighbour blow-up).

| Direction | 32px | 16px | Verdict |
|---|---|---|---|
| A — Question Path | Crisp ? + gold point | ? still unmistakable; diamond reads as a gold dot | **Pass** |
| B — Open Manual | Book reads clearly | After a favicon-only simplification (stroke 4.2→5.6, page lines removed, diamond enlarged): reads as an open-book glyph, spine visible; fine detail gone | **Marginal pass** — weakest of the three |
| C — Guiding Star | Crisp star | Star silhouette intact; centre core merges into one light point | **Pass** |

Rule that follows: below 24px, always use `favicon.svg` (the simplified tile), never the full mark.

## 4. Icon system (`public/brand/icons/` — 26 icons delivered)

**Construction spec (matches the live `src/components/icons.tsx` set):**
- 24×24 grid, **single stroke weight 1.8**, round caps and joins, `stroke="currentColor"`, no fills except pin-dot details, 2px minimum internal gaps, drawn on whole/half pixels.
- Corner language: 2px radius on rectangles — the same radius family as the marks' favicon tile (14/64 ≈ 5/24, softened to 2 at icon scale).
- **No woven or textile detail anywhere** (owner rejection, see header). One silhouette per icon, describable over the phone.
- Icons are **always paired with a text label** in UI; meaning is never carried by icon or colour alone. Decorative instances are `aria-hidden`; functional meaning comes from the surrounding link/button text.

**Delivered set (26):** `search` · `transfers` · `atm-card` · `pos` · `accounts-bvn` (ID card) · `charges` (receipt) · `loans` (banknote) · `investing` (chart + coin) · `savings` (piggy) · `telecom` (signal arcs) · `electricity` (bolt) · `identity` (person) · `business` (briefcase) · `education` (mortarboard) · `health` (cross in circle) · `verified` (shield-check) · `unverified` (shield-question — a shield *asking*, never a broken shield: unverified ≠ bad) · `letter` (document) · `checklist` · `phone` · `email` (envelope) · `escalation` (rising steps + arrow) · `location` (pin) · `print` · `share` (share nodes — **generic share glyph, not the WhatsApp logo**; WhatsApp is a trademark and the button's label says "Share on WhatsApp") · `help` (lifebuoy — the "Still stuck?" icon; deliberately *not* a question mark, to protect Direction A's mark).
Contact sheet: `public/brand/previews/icon-sheet.png`.

## 5. Institution monogram tiles (`public/brand/monograms/`)

Institutions get **monogram tiles, never their real logos** — reproducing a bank's or agency's logo would be a trademark problem and, worse, an impersonation risk on a trust site (our page must never look like *their* page).

**Spec:** 64×64, radius 14, pine field; initials in Newsreader Bold, paper, optically centred (advance-width measured per string, not eyeballed); one 24×3 gold rule beneath the initials; 1–3 characters (4 only at reduced size per the rebuild spec). State tiles use the same construction with the state code (e.g. FCT) — one system covers 37 states and every institution.
**Examples delivered:** `cbn.svg` · `mtn.svg` · `gtb.svg` (GTBank's initials) · `fct.svg`. Sheet: `public/brand/previews/monogram-sheet.png`.

## 6. Usage rules

- **Clearspace:** on all sides, the height of the gold diamond (A), the diamond on the spine (B), or the star's centre diamond (C) ×2. Nothing — type, edges, other logos — enters it.
- **Minimum sizes:** full mark 24px digital / 8mm print; lockup-horizontal 96px wide; below that, favicon tile only. Icons: 20px minimum with label, 24px preferred.
- **Placement:** colour version on paper/light only; reversed on pine/pine-night only; mono when the medium allows one colour. Never place the colour mark on photography or patterned backgrounds.
- **Don'ts:** don't stretch, rotate, re-colour, add shadows/gradients, rearrange lockups, set the wordmark in another typeface, use the mark as a UI help icon, or place any institution's real logo beside the mark in a way that implies partnership or endorsement.
- **Co-branding line** (methodology/footer contexts): "Independent. Not a bank, not a government agency." — the mark must never sit inside anything that reads as an official seal.

## 7. Recommendation — ship Direction A, "The Question Path"

Scored honestly (5 = best):

| Criterion | A — Question Path | B — Open Manual | C — Guiding Star |
|---|---|---|---|
| Trust | 5 — a question is honest; it promises an answer, not authority it hasn't earned | 4 — warm, but "manual" can over-promise completeness | 3 — confident, but abstract confidence is what institutions (and scams) project |
| Distinctiveness | 5 — a serif ? with a diamond full stop; no Nigerian finance/public brand owns this | 2 — books are everywhere | 3 — strong silhouette, known family |
| Favicon survival | 5 — pass at 16px | 3 — marginal pass | 5 — pass at 16px |
| Scalability (37 states, sub-sections) | 4 — the diamond dot becomes the system accent: state tiles, section markers, the verified point | 4 — book extends to print/PDF covers beautifully | 5 — star variants generate endlessly |
| **Total** | **19** | **13** | **16** |

**Why A:** HowDoI's whole product is a person asking a question in their own words and getting a checked answer. A is the only mark that *is* that sentence — and because the mark is drawn from the same Newsreader face as the headlines, the logo, the guide titles and the wordmark speak in one voice at zero extra font cost. Its gold diamond gives the system a ownable accent (the "answer point") that the icon set, monogram tiles and verification stamp can all share. C is the right fallback if the owner wants maximum boldness over meaning; B should not ship as the primary mark (favicon + distinctiveness), though its book belongs inside the product as the print/guide motif.

## 8. Rebuild spec (for Figma or any vector tool)

- **Mark canvas:** 64×64. A: Newsreader Bold "?" glyph outline, scaled 0.0401 from font units (2000 upm), positioned x 12.4, baseline transform y 58.5; dot replaced by diamond centred (30.6, 52.4), 15.2 wide × 15.2 tall, gold. B: book path per `mark.svg` coordinates, stroke 4.2 pine, fill mint-soft `#E7F9EC`, spine stroke 3.4, page lines stroke 2.3 at 45% pine, diamond 9×10 gold at (32, 34.5). C: 8-point star, centre (32,32), outer R 28, inner R 11.5, points every 45° starting −90°; centre diamond 18×18 paper, core diamond 7.6×7.6 gold.
- **Wordmark:** Newsreader Bold, "HowDoI", 40px in a 64-tall lockup, letter-spacing −1px, baseline 45; measured advance 157.6px at 40px. Horizontal lockup: mark at x 0, wordmark at x 80, canvas 246×64. Stacked: mark at 75% centred top, wordmark centred beneath, canvas 200×122.
- **Favicon tile:** 64×64, radius 14, pine; mark scaled 0.8 centred (B: 0.9, stroke 5.6, no page lines, diamond 11×11).
- **Monogram tile:** 64×64, radius 14, pine; initials Newsreader Bold 22px paper, baseline y 37, centred by measured advance; gold rule 24×3 at (20, 45).
- **Icons:** 24 grid, stroke 1.8 round caps/joins, currentColor, rect radius 2.
- **Fonts:** Newsreader (700) and Libre Franklin — both open-licensed, already the product's faces.

## 9. Files

```
public/brand/question-path/   mark, mark-mono, mark-reversed, favicon,
                              lockup-horizontal (+reversed), lockup-stacked
public/brand/open-manual/     (same 7 files)
public/brand/guiding-star/    (same 7 files)
public/brand/icons/           26 × SVG (currentColor)
public/brand/monograms/       cbn, mtn, gtb, fct
public/brand/previews/        direction-a/b/c sheets, icon-sheet, monogram-sheet
```
Assets live in `public/` because the site (including the static Pages export) serves `public/` at the root — they will be available at `/brand/…` with no code change. No existing site files were modified; wiring the chosen mark into the header/favicon is a follow-up for the implementing crew once the owner picks a direction.
