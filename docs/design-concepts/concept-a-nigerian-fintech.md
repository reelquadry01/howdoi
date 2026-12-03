# Design Concept A — "Modern Nigerian Fintech"

**Direction name:** *The Woven Ledger* — the confidence of a Lagos fintech, the warmth of a woven cloth, the honesty of a public notice board.
**Author:** Bayo (Ken's designer) · 2026-12-03 · Research + concept only — no site code changed in this round.
**Status:** Proposal for owner decision. One of several competing directions; deliberately the boldest.

---

## 1. Inspiration — sourced live, with what to borrow and what to refuse

Every reference below was studied from the live source or a design-press teardown of it. The rule throughout: **borrow behaviours, not skins.** HowDoI is not selling anything; the moment it looks like it is, trust leaks.

### 1.1 Kuda × Barkas — "More Life" rebrand (Lagos, 2026)
- Sources: https://www.itsnicethat.com/articles/barkas-kuda-graphic-design-project-131026 · https://abduzeedo.com/kuda-brand-identity-masterclass-more-life-barkas · https://getappdesign.md/designs/kuda
- **Borrow:**
  - **One colour owns the brand.** Deep purple (#40196D) fills heroes, cards, app — total commitment, no hedging. Our equivalent: pine green, used at full strength on whole surfaces, not as a timid accent on white.
  - **Type as the poster.** Kuda Modena at poster scale does the identity work; photography supports. Our Newsreader at true display sizes can do the same job with an editorial (not banking) voice.
  - **Documentary photography, local photographers, unfiltered everyday moments** (friends sharing food, Lagos street scenes) — people look like the audience, not models.
  - **A custom ₦ moment** — Kuda commissioned a bespoke Naira sign inside its type system. Small, ownable, unmistakably Nigerian. We can echo this in icon/illustration details without a custom font.
- **Refuse:**
  - Condensed uppercase display shouting (Modena 800 all-caps). HowDoI's readers include first-time internet users and low-vision readers; all-caps at length destroys word-shape recognition. Our voice is calm authority, not a billboard.
  - The youth-hype register. Kuda chases "aspirational youth"; HowDoI serves a market woman in Onitsha and a grandfather in Sokoto too.

### 1.2 Flutterwave — LabaLaba identity system (Verve, 2022– )
- Sources: https://flutterwave.com/brand/Flutterwave%20Styleguide_AP_04-3.pdf · https://www.creativeboom.com/inspiration/verves-new-identity-for-flutterwave-is-a-celebration-of-african-entrepreneurial-spirit/ · https://www.transformmagazine.net/articles/2022/dutch-firm-verve-rebrands-highest-valued-african-start-up/
- **Borrow:**
  - **A modular motif system built from one named cultural root** — LabaLaba (Yoruba for butterfly) generated a whole library of patterns, motion principles and product expressions. Our root: the aso-oke weave (warp/weft, selvedge, diamond) — already seeded in the current `pattern-band` / `pattern-diamonds` CSS. Concept A promotes it from decoration to *system*: it becomes our divider, our card edge, our state motif, our loading state.
  - **The explicit rejection of "cold corporate green and blue"** in favour of warmth — validation that a green brand can still feel warm if the supporting palette carries heat (gold, ember) rather than grey.
  - **A published brand library mindset** — every asset generated from rules, so 100+ guides look like one family.
- **Refuse:**
  - The multicolour confetti palette. Flutterwave sells possibility across a continent; HowDoI must be *believable* about a fee or a deadline. Rainbow energy reads as marketing, and marketing is exactly what a scam site imitates.
  - B2C sizzle on serious content. Their audience is entrepreneurs dreaming; ours is often someone whose salary is hanging in a failed transfer. Energy at the door, sobriety at the desk.

### 1.3 Paystack — type-led confidence (paystack.com / Commerce)
- Sources: https://fontsinuse.com/uses/33936/paystack-commerce-website · https://1000logos.net/paystack-logo/
- **Borrow:**
  - **Two typefaces, three sizes each, ruthlessly applied.** Paystack Commerce set Boing Semibold for titles/headline and Graphik for everything else, in a tiny size set — and the discipline *is* the design. Concept A locks an equally small scale (§3) and forbids improvisation.
  - **Large type on mobile as a feature, not a compromise** — "on mobile, the bigger fonts make the site a delight to browse." Our audience is mobile-only; display type at 390px is where this concept lives or dies.
  - **The stacked-bars mark idea** — four horizontal bars of decreasing length = woven threads / ledger lines. Our woven-band already rhymes with this; the guide step-list (§6) borrows the "stack" as a progress visual.
- **Refuse:**
  - Blue. Entirely. Blue is Nigerian banking's default (GTBank orange aside, the field is blue/grey) and Paystack owns the credible-blue position. Pine green + mint is our differentiation; keep it.
  - Developer-cool minimalism. Paystack can assume a tech-literate reader. We cannot.

### 1.4 OPay — mass-market green saturation (cautionary reference)
- Sources: https://brandkabal.com/news/opay-vs-legacy-commercial-banks-strategy-breakdown · https://medium.com/@chrisizuamadi/when-success-becomes-the-problem-opay-and-the-question-of-institutional-trust-cc934dec4483
- **Borrow:**
  - **Meet people where they are.** OPay won by designing for the street — agent kiosks, phone-number-as-account, zero assumed knowledge. Our translation: every guide assumes the reader arrived from a WhatsApp forward, mid-panic, on a ₦60k Android phone.
  - **One unmistakable colour = instant recognition at a kiosk, a screenshot, a forwarded link.** Recognition is a safety feature for us: a look people can verify is a look scammers must work harder to fake.
- **Refuse (this is the warning label):**
  - **Maximum-density promotional shouting.** The teardown consensus is that OPay's saturated green + everything-at-once energy buys adoption but costs *institutional* trust — users call it "convenient," not "dependable." HowDoI's entire product is dependability. We take OPay's colour commitment and refuse its volume.

### 1.5 Piggyvest / Cowrywise — the single-glyph lesson
- Source: https://www.instagram.com/p/DU0e4yvjoA-/ (Guardian Life NG fintech carousel, design details per app)
- **Borrow:** each survives as **one memorable glyph** (piggy-with-keyhole, cowry spiral). Lesson for our icon system (§5): every section icon must reduce to one silhouette a user can describe over the phone — "the one with the key," "the one with the shell."
- **Refuse:** cute mascot energy on fraud/scam content, and their blue-on-blue sameness.

### 1.6 Aso-oke / ankara geometry as a pattern language
- Sources: https://www.fashionfieldnotes.com/culture/west-africa/ankara-wax-print · https://adireteems.com/shop?category=men
- **Borrow:**
  - **Structure, not print.** Real aso-oke is *woven*: warp stripes, supplementary weft, a finished selvedge edge, motifs built from the grid — never printed-on flowers. Our pattern system (§4) uses only grid-native geometry: stripes, diamonds, chevrons, checker — all generatable in pure CSS/SVG at near-zero bytes.
  - **The selvedge idea**: woven cloth has a distinct finished edge that proves it isn't cut from something else. We use a selvedge band as the literal edge of verified content (§6) — the cloth metaphor for "this was checked."
  - **Colour blocking in bands** (royal stripes next to cream checks) as the model for section colour-coding — bands, not gradients.
- **Refuse:**
  - Literal ankara floral/shell prints as backgrounds. They read as fashion/festive, fight body text, date quickly, and tip into costume. Geometry = timeless; print = costume.
  - Motif tourism — sacred/specific symbols (Ifá patterns etc.) as decoration. We use generic weave geometry only; no borrowed sacred iconography.

---

## 2. The concept in one paragraph

HowDoI becomes **a woven cloth of public knowledge**: a deep-pine field with mint light coming through it, gold thread worked sparingly through the weave, set in big editorial serif headlines that read like a trusted newspaper and plain UI type that reads like a helpful official who actually helps. Every page is recognisably *woven* — banded, edged, structured — and every claim wears its selvedge: the visible mark of being checked. It should feel like the best Nigerian fintechs feel (confident, warm, ours) while behaving like a public library (calm, sourced, free).

## 3. Palette evolution — pine, pushed

Anchor kept: **deep green #103D32**. The evolution is in *commitment and heat*: pine stops being an accent and becomes architecture; warmth enters through thread colours, never through beige-washing everything.

| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `pine` | #103D32 | Primary field: header, hero, section landings, footer | White text 11.9:1 ✓ |
| `pine-night` | #07231C | Deep field: footer base, "Still stuck?" escalation block, dark guide header variant | Mint text >12:1 ✓ |
| `mint` | #B9F3C8 | Light-through-the-weave: highlights, verified accents, text on pine | On pine 9.8:1 ✓ (never body text on paper — 1.3:1 ✗) |
| `mint-soft` | #E7F9EC | Tints, "you will need" panels | With ink text ✓ |
| `paper` | #FAF9F5 | Reading ground | Ink 14.6:1 ✓ |
| `ink` | #172923 | Body text | — |
| **`gold-thread`** (new) | #C98F1B | The woven accent: selvedge lines, diamond centres, step numerals, link underlines on dark | Decorative/large only; on paper 3.1:1 — **never body text**; darkened text-safe variant #8A5A00 (= existing amber) for small text |
| **`ember`** (new, illustration-only) | #D9552C | Heat inside illustrations and the one hero motif moment | Never UI text, never status (too close to error red at small sizes) |
| `amber-warn` | #8A5A00 on #FDF3D7 | Cautions — unchanged, it works | ✓ |

Rules:
- **60/30/10**: 60% paper/ink reading calm, 30% pine structure, 10% mint+gold signal. Ember lives inside artwork only, inside that 10%.
- **Colour is never the only signal** (Ken's ref 04): verified = mint + check glyph + the word "Verified"; caution = amber + ⚠ glyph + words. Survives colour-blindness and grayscale.
- **No gradients as decoration.** The current hero's mint wash gradient is retired in this concept; flat fields + woven bands replace it. Gradients are the #1 fintech-cliché tell and they band badly on low-end screens.
- Section colour-coding by *band pattern*, not by new hues (see §4) — 100 guides must not become 100 colours.

## 4. Pattern & texture system — "The Weave"

Three generative motifs, all pure CSS/SVG, all `aria-hidden`, total budget < 2 KB:

1. **Selvedge band** (evolution of current `pattern-band`): the striped edge. Used at: page top under header, above footer, and — critically — as the **left edge of every verified-content block**. Meaning: *finished edge = checked content.*
2. **Diamond weave** (evolution of `pattern-diamonds`): the section motif. Each top-level category gets a *variation* (diamond / chevron / checker / stripe-step) drawn from the same grid — this is how sections get identity without new colours.
3. **Thread count**: a fine 1px stripe texture at 4% opacity inside pine fields only (hero, section landings), suggesting woven texture without an image. Disabled at `prefers-reduced-transparency`-equivalent low-end fallback: media query on narrow screens keeps it (it's a static background, near-free) but it must never sit behind body text smaller than 18px.

Pattern discipline: pattern appears at **edges and thresholds** (tops, bottoms, dividers, card headers) — never as a full background behind reading text. The cloth frames the words; it never competes with them.

## 5. Typography — keep the faces, change the behaviour

**Keep all three faces. Change how hard they work.**

- **Newsreader (display)** — currently used politely at 4xl. Concept A sets headlines at true poster scale on landings (clamp 2.75–4.5rem, tight leading 1.02, −0.01em tracking) and lets the serif carry the brand the way Kuda Modena carries Kuda. Newsreader's optical sizes make it warm at scale — a newspaper you trust, not a bank ad. *Italic Newsreader is reserved for the Pidgin voice* ("No wahala — follow these steps"), giving Pidgin a distinct, dignified typographic register instead of a joke font.
- **Libre Franklin (UI/body)** — kept. It's a Franklin Gothic descendant: the typeface of government notices and newspapers — exactly the "official, but human" register. Bump body to 1.125rem/1.65 on guides; Franklin's x-height carries it on cheap screens.
- **Courier Prime (data)** — promoted from utility to *trust device*: official domains, reference numbers and "check this letter by letter" strings are set in Courier Prime. Monospace makes `cbn.gov.ng` vs `cbn-gov.ng` differences *visible* — typography as anti-scam tooling. This is the concept's quietest, smartest move.
- Scale (locked, Paystack-style discipline): display 72/44 · H1 44/36 · H2 32/28 · H3 24 · body 18/17 · small 15 · data 16 mono. Nothing else. No all-caps except 12px overline labels *inside* verification blocks where the label is data, not decoration — and even there, sentence case preferred.

Why not a custom display face (the Kuda move)? Cost, licensing, and load weight on the audience's connections — and Newsreader at scale is already distinctive in a field of geometric sans. Revisit only if the brand outgrows it.

## 6. Page treatments

### 6.1 Hero / homepage — "The front door is a cloth market stall, in the best way"
- Full-bleed **pine field** (not a wash): Newsreader headline at poster scale in paper white — *"What do you need to do today?"* — with the tagline in italic Newsreader mint: *Life doesn't come with a manual. Now it does.*
- The search box is the hero's centre of gravity: oversized (56px+), paper-white, with the placeholder written as a real person's sentence ("My bank debited me but the money no reach…"). Below it, the example-problem chips become **woven labels** — small paper tags with a gold-thread left edge.
- A full-width selvedge band closes the hero. Under it, the page returns to paper calm. One field of drama; then reading.
- Right side / below on desktop: the **"Common wahala right now"** rail — 4–5 live problem cards (failed transfer, crazy bill, NIN correction) rendered as ledger entries in Courier Prime + Franklin — the site demonstrating its own usefulness in the first screen.

### 6.2 Guide page — "The ledger page"
- Header block on paper (not pine — guides are reading surfaces; drama budget is spent at the door): category eyebrow as woven-label chip, Newsreader H1, then the **facts strip**: Cost / Time / What you will need / Last checked — as a 4-cell ledger table with hairline rules, data in Courier Prime where it's a value to copy or check.
- **Steps as a stack** (the Paystack bars, made useful): each step is a row with a gold-thread numeral, one action per step, and a thin progress thread down the left edge that fills as the checklist is ticked — the weave being woven as you complete it. Works without JS as a static numbered list.
- **Selvedge rule:** the sources/verification panel gets the selvedge band as its top border and the "How to confirm this yourself" box sits on mint-soft. Verified = a physical-looking stamp treatment: bordered, slightly rotated **0deg** (no skeuomorphic rotation — keep it honest), mint on pine-night chip with check glyph.
- "Still stuck?" escalation block is the one dark moment on the page: pine-night field, mint text, selvedge edge — it should feel like being handed to a senior officer. Letter-tool CTA inside it as a paper-white button.
- Scam warnings: amber field, ⚠ glyph, **never** ember/red styling — panic is the scammer's tool, not ours.

### 6.3 Section / breakdown cards — "Bolts of cloth"
- Category cards are **bolts**: a top band in the category's weave variation (§4.2) at full card width, title in Newsreader, plain-language description, guide count in Courier Prime ("14 guides · 3 tools"). No photos, no shadows beyond a 1px line — flat, banded, stackable.
- Institution cards (MTN, GTBank, Ikeja Electric…) get a **monogram tile**: the institution's initials in Newsreader on a pine or pattern field — *never* the institution's real logo (trademark + impersonation risk: our page must not look like their page).
- State cards: weave variation per geopolitical zone (6 variations, §9), state name, coverage status honestly stated ("12 guides" / "Still being researched").

### 6.4 Search — "Describe am as e happen"
- Search page opens with the input pre-focused, 20px text, and **live example sentences** rotating statically (no JS carousel — a static list of 3, server-rendered).
- Results are **ledger rows**, not cards: section path in small Franklin ("Banking & Money — Transfers"), title in Newsreader, one-line summary, and the trust chips (Verified sources · Last checked) in Courier Prime at the row's foot. Grouped by section with woven dividers.
- No-results state is a designed moment, not a dead end: italic Newsreader Pidgin line, what to try, and the request-a-guide route — on mint-soft, warm, unembarrassed.

### 6.5 Icons — "One silhouette, describable by phone"
- Single-weight (1.7px) line icons drawn on the existing 24px grid (extends current `icons.tsx`), stroke = currentColor, **always paired with a text label**. Category icons get one woven detail each (the bank icon's columns carry a diamond; the ID icon's card carries a selvedge stripe) — the system detail that makes them ours at zero cost.
- Verification glyphs are the brand's most-seen icons: check-in-diamond (verified), eye (confirm yourself), ⚠ triangle (caution). These three must be recognisable at 16px.
- No icon fonts, no emoji-as-UI, no illustration-style icons. Icons are wayfinding, not decoration (ref 06).

## 7. Dark vs light — the rhythm

**Light is home; dark is ceremony.** Paper for all reading. Pine fields for thresholds: header, hero, section landings, footer. Pine-night for exactly two moments: "Still stuck?" and the homepage trust/methodology band. A page may have **at most two dark fields**, and a guide page at most one (its escalation block). This scarcity is what makes the dark moments feel like authority instead of theme-park.

## 8. Photography & illustration stance

- **Photography: documentary or nothing.** Real Nigerians, real places, shot warm and unposed (the Kuda/Barkas lesson), used only on homepage/life-event landings — never inside guides (weight + distraction), never stock, never smiling-at-camera corporate. Every photo carries a caption naming place/context — captions build the "this is really Nigeria" trust.
- **Illustration: one commissioned spot style** — flat pine/mint/gold shapes with ember reserved as the single warm accent inside the artwork; used for empty states, the letter tool, and life-event headers. Geometric (weave-native), no characters with faces — faces date, exclude, and cost; geometry includes everyone.
- **Performance law:** total image budget ≤ 60 KB per page, AVIF/WebP, no hero photo on the homepage (the pine field + type *is* the hero). On 3G Lagos connections, typography arrives instantly; photography is garnish.

## 9. Micro-motion — one moment, then stillness

- **The one orchestrated moment:** on first homepage load, the selvedge band's stripes draw in left-to-right over 600ms (a thread being pulled through the weave), then never again. That's the brand's signature motion; everything else is functional.
- Functional only: checklist thread filling (120ms), accordion steps (height, 160ms), search results fade (80ms, opacity only). No parallax, no hover lifts, no card zooms — hover states are colour/underline changes only.
- `prefers-reduced-motion`: all of it off (already the site's global rule — kept). All animation is CSS transform/opacity on compositor-friendly properties; nothing animates layout. Budget: zero JS-driven animation; if it can't be done in CSS, it isn't done.

## 10. The line — where bold stops

This is a public-help site people reach mid-crisis, often via a forwarded link they half-trust. So:

- **Bold lives at thresholds** (hero, landings, cards, dividers). **Reading surfaces stay calm**: paper, ink, one action per step. If a treatment makes a guide step slower to parse, the treatment dies, however beautiful.
- **Nothing on a guide page may look like an advert or a bank's marketing page** — no promotional language near CTAs, no urgency styling, no "act now." Scam sites shout; we don't.
- **Trust marks are never decoration.** The selvedge/check treatment appears only where verification actually happened. The day pattern becomes wallpaper, it stops meaning "checked" — so pattern density is rationed by the verification system, not by taste.
- Every colour/pattern/type choice above must pass WCAG 2.2 AA at implementation, on a 360px screen, in sunlight. Breathtaking that fails in Kano sunlight is not breathtaking.

## 11. Three wow moments (first 30 seconds)

1. **The pine field + poster serif (0–3s).** The homepage opens on a full deep-green field with a huge Newsreader headline and the mint italic tagline — it looks like a Lagos fintech launch page, not a government portal. The selvedge band draws itself beneath. *Recognition: "this is ours, and it's serious."*
2. **Search that speaks first (3–15s).** The placeholder is a real person's sentence; the example chips are real wahala ("NEPA estimated bill is too high"). A first-timer who types Pidgin and instantly gets the failed-transfer guide with a mint **Verified genuine** stamp has felt the whole product promise in one interaction.
3. **The stamp of proof (15–30s).** On the guide, the facts strip reads like a ledger, the steps carry gold-thread numerals, and the sources panel wears the selvedge edge with "Confirmed via CBN — last checked 3 Dec 2026." The wow is not decoration — it's *visible evidence*. Nobody else in Nigerian public information shows their working like this.

## 12. Risks — stated plainly

| Risk | Severity | Mitigation in this concept |
|---|---|---|
| **Looking like a bank/fintech ad** → users assume selling/scams | High | §10 line: calm reading surfaces, no promo language, ember never in UI chrome, free/no-signup stated in hero subline |
| **Performance on low-end Android / 3G** | High | No hero photo, pattern = CSS/SVG < 2 KB, zero JS animation, ≤ 60 KB images/page, system-rendered fonts (Newsreader/Franklin are already webfonts — subset + `font-display: swap` mandatory) |
| **Contrast failures** (mint on paper, gold small text) | Medium | Token table locks legal pairs; gold is decorative-only with a darkened text variant; mint never text on paper |
| **Pattern fatigue / costume** at scale | Medium | Pattern rationed to edges + verified blocks; geometry only, no literal prints |
| **Pine everywhere = heavy/oppressive** on long pages | Medium | Two-dark-fields-per-page cap (§7); guides stay on paper |
| **Impersonation** — a distinctive look is also a fakeable look | Low–Med | Recognition cuts both ways; the "confirm this yourself" domain-in-mono treatment is the counter — teach the check, not just the look |

## 13. How it scales — 100+ guides, 37 states

- **Guides:** the ledger anatomy (§6.2) is a template, not a bespoke layout — guide #101 costs the same as guide #10. Section identity comes from the 7+ weave variations and monogram tiles, generated from data (`SECTIONS`/`STATE_REGISTRY`), never hand-made per guide.
- **States:** six zone weave variations (one per geopolitical zone) + state monogram tiles give all 37 states instant, honest visual identity *before* their content is complete — a state page can look intentional while truthfully saying "still being researched." FCT gets the diamond in its purest form.
- **Institutions:** monogram-tile system scales to every bank/DisCo/telco/registrar without logo licensing or impersonation risk.
- **New sections** need only: a weave variation + an icon with one woven detail + a Newsreader title style that already exists. The system, not the designer's week, does the work.
- **Print/WhatsApp:** the ledger treatment survives print (already a print stylesheet) and the selvedge band + pine header make a screenshotted guide recognisable when forwarded — the design works in the channel Nigerians actually share in.

---

*Concept A ends here. It is deliberately the loudest direction: pine as architecture, weave as system, proof as the decoration. If it wins, implementation starts from tokens (§3) and the hero (§6.1); if it loses, its verification-as-visual-language ideas (§5 mono domains, §6.2 selvedge rule) are worth stealing into whichever direction does.*
