# Design Concept B — "World-Class Public Service"

**Authors:** Dare (Editorial Layout & Typography) with Lola (Colorist)
**Status:** Concept for owner decision — research + design direction only. No site code changed.
**One-line thesis:** HowDoI should look the way a well-run public institution *feels* when it works: calm, exact, warm — where the beauty is the visible discipline of the page, and the proof of trustworthiness is set in the same type as the advice itself.

> **Amendment — 3 Dec 2026 (owner decision):** the owner rejected aso-oke as the site's ornament ("seems boring"). Aso-oke and all woven-band/textile ornament are **removed** from this concept. Concept B's ornament discipline is now: **no decorative ornament at all — type, whitespace and structural rules only.** The logo clear-space unit (§15.3) is likewise changed from a band height to a type-based unit (the wordmark's own cap-height).

The other direction (Concept A) reaches for delight through richness. This direction reaches for it through **restraint executed so precisely that it becomes the spectacle**. The references below are the best public-service design systems on earth. None of them is flashy. All of them are trusted by hundreds of millions of people. Our job is to take their craft, refuse their coldness, and let Nigerian warmth — voice, warm paper, plain human language — supply the temperature they lack.

---

## 1. Inspiration — sourced live, with the exact move to borrow

Every source below was visited or retrieved during this research pass (3 Dec 2026). For each: the craft move we steal, what we reject, and the Nigerian warmth fix.

### 1.1 GOV.UK Design System (United Kingdom)
- **URLs:** https://design-system.service.gov.uk/styles/spacing/ · https://design-system.service.gov.uk/patterns/step-by-step-navigation/
- **Borrow — the numbered spacing scale.** GOV.UK uses ten spacing units (0, 5, 10, 15, 20, 25, 30, 40, 50, 60px) with a *responsive* variant that shrinks the large units on small screens (unit 9 is 40px on mobile, 60px on desktop). Designers and developers refer to the **unit number, never the pixel**. This is the single most transferable craft move in public-service design: rhythm becomes a shared language, and every page built by a different person still breathes at the same rate.
- **Borrow — step-by-step navigation anatomy.** Numbered steps as *tasks* ("a chunk a user can complete in one sitting"), each step expandable, journeys allowed to span agencies. Our guide steps and life-event pages adopt this grammar directly: a step is a sitting, not a paragraph.
- **Borrow — the two-thirds measure.** Main content capped at two-thirds width; nothing on GOV.UK is ever set edge-to-edge.
- **Reject:** the deliberate visual austerity — black/white/yellow, crown formality, a voice that must never smile. GOV.UK can afford coldness; it *is* the state. HowDoI is an independent guide standing *beside* the state, helping people face it. Coldness from us reads as one more office that does not care.
- **Warmth fix:** keep GOV.UK's skeleton (scale, measure, step grammar) and clothe it in warm paper, deep green and a human voice — the page structure says "institution", the Pidgin line inside it says "person".

### 1.2 USWDS — U.S. Web Design System (United States)
- **URLs:** https://designsystem.digital.gov/design-tokens/typesetting/overview/ · https://cartisien.com/journal/uswds
- **Borrow — typesetting tokens and the measure rule.** USWDS treats type as *tokens* (family + size + line-height chosen together, never separately) and codifies line length: most text 45–90 characters, **66 characters as the long-form target**. Our reading column already sits near this; Concept B makes it law (see §3).
- **Borrow — the five principles, especially "Earn trust" and "Start with real user needs."** USWDS names trust as a *design output*, not a marketing claim — earned by clarity about who runs the service and by protecting people's information. That is precisely HowDoI's verification and privacy architecture, stated as a principle.
- **Borrow — grade-difference contrast thinking.** USWDS colour grades are spaced so a 50-grade gap predicts AA contrast. We adopt the discipline (every text pairing in §5 is measured, not eyeballed) without importing their palette.
- **Reject:** the token machinery's complexity (normalisation tables, two-tier settings) — engineering theatre for a site our size. And its default Public Sans look is exactly the AI-default typography the owner has banned.
- **Warmth fix:** tokens as a *short printed table* in this doc and in CSS custom properties — ten values, not a framework.

### 1.3 Estonia — eesti.ee state portal & the Veera design system
- **URLs:** https://nortal.com/insights/seamless-service-design-for-estonian-state-portal/ · https://www.helmes.com/reference/transforming-estonias-state-portal-the-impact-of-micro-frontend-architecture-on-e-services/
- **Borrow — organise by life event and topic, never by institution.** eesti.ee's founding insight: *"a person does not have to know which institution to turn to"* — 500+ services organised around family, business, life events. HowDoI already mirrors this (topics + life events); Concept B elevates it to the homepage's primary structure (§8) instead of treating it as a secondary section.
- **Borrow — one design system (Veera) behind every state surface**, so a citizen learns the pattern once. Our equivalent: one guide anatomy, one verification treatment, one step grammar — across 37 states and every sector. Consistency *is* the accessibility feature.
- **Reject:** Estonia's model depends on login, ID-cards and personal data dashboards. HowDoI's non-negotiables forbid compulsory signup and collecting personal data — we borrow the organisation, never the account.
- **Warmth fix:** where Estonia personalises by *data*, we personalise by *recognition* — the visitor's own words (Pidgin search phrases, "bank chop my money") reflected back as legitimate entry points.

### 1.4 Canada.ca (Canada)
- **URLs:** https://design.canada.ca/style-guide/ · https://www.unfairly.ai/brand-guidelines/canada/
- **Borrow — "Recognize the source" as an explicit trust pillar.** Canada.ca's research conclusion: a common official identity and consistent navigation *are* the trust signal — people decide a page is genuine by its sameness with pages they already trust. For HowDoI this cuts both ways and is strategically vital: our pages must be so consistent that a visitor can spot a *fake* HowDoI-style page (or a fake bank page) by what is missing.
- **Borrow — plain-language law with numbers attached:** most important information first, sentences targeted under 15–20 words, one idea per paragraph, task completion as the test of every page.
- **Reject:** bilingual-mandate machinery and federal-identity rigidity (mandatory signature blocks) — formality that serves the Crown, not the reader.
- **Warmth fix:** Canada's "recognizable source" becomes our **recognizable evidence** — see §6: the verification treatment is identical on every page, so sameness itself teaches trust.

### 1.5 New Zealand — Govt.nz / NZ Government Design System & Digital Service Design Standard
- **URLs:** https://www.digital.govt.nz/standards-and-guidance/design-and-ux/new-zealand-government-design-system · https://www.digital.govt.nz/standards-and-guidance/digital-service-design-standard
- **Borrow — one high-visibility focus ring, defined once as a shared token, applied uniformly to every interactive element.** NZ's system is known for exactly this: focus visibility treated as identity, not as a browser default left to chance. Our current focus handling (blue on paper, mint on pine — already contrast-repaired) gets promoted to a named, celebrated token.
- **Borrow — principle 9: "Design for our unique constitutional and cultural environment."** NZ writes cultural specificity into the *standard itself*. Our equivalent clause: Nigerian English and Pidgin are first-class content, and state-level difference is surfaced, never smoothed.
- **Reject:** NZ's system has been public *alpha* since 2019 — a cautionary tale. A design system that never ships 1.0 helps no one. Concept B is deliberately small enough to finish.
- **Warmth fix:** cultural environment is not a principle in a PDF for us; it is the visitor's own language in the search box and the warm paper every page sits on.

### 1.6 NHS Digital Service Manual (United Kingdom — health)
- **URLs:** https://service-manual.nhs.uk/content/how-we-write · https://service-manual.nhs.uk/content/formatting · https://service-manual.nhs.uk/content/standard-for-creating-health-content
- **Borrow — evidence as a writing rule: numbers, not adjectives.** The NHS content standard in one line: *"It takes X weeks"*, never *"it can take a long time"*; *"4 out of 5 people"*, never *"a good chance"*. Translated to HowDoI: every claim carries its figure, fee, or the honest words **"Not confirmed"** — set with the same typographic dignity as a confirmed fact, never whispered.
- **Borrow — reading-age discipline** (aim 9–11, ceiling 11–14 for hard material) and the formatting law: bold sparingly, never for emphasis-by-volume; emphasis is achieved by *front-loading sentences and using headings* — i.e., by layout, Dare's department, not by shouting in bold.
- **Borrow — the standard's publication gates:** named clinical checker, planned review cycle, version control and archiving, publisher made clear. This is HowDoI's editorial gate (Efe → Sule → Yewande → human reviewer) wearing its public-service clothes.
- **Reject:** clinical neutrality — NHS must not use metaphor and must stay neutral. HowDoI explains *bureaucracy*, not symptoms; a well-judged human sentence ("No wahala — here is the first thing to do") is our clarity tool, not a risk.
- **Warmth fix:** NHS precision + a named human tone. Exact about facts, warm about people.

### 1.7 The Pudding — visual essays (editorial craft)
- **URLs:** https://www.storybench.org/pudding-structures-stories-visual-essays/ · https://github.com/calvin-archastro/skills/blob/HEAD/visualize-data/references/research.md
- **Borrow — "source + method at the moment of the claim, not a graveyard footer."** The Pudding's research summary names this as a house rule: evidence appears where the claim is made. This is the editorial seed of §6 — our citations move *into* the step, typeset as part of the step's furniture, not exiled to a source list at the bottom that nobody reads.
- **Borrow — thesis in the first screen.** Every Pudding essay states its conclusion up top, then proves it. Our guide equivalent: the first screen answers "what do I do first, what will it cost, how long" before any step begins (the current "Start" button + You-will-need panel already lean this way; Concept B makes it the designed centrepiece).
- **Reject:** scrollytelling, scroll-jacking, heavy JavaScript, custom interaction per story. On low-end Android over expensive data, interaction-as-argument is exclusion dressed as craft. Also rejected: playfulness that leaks into grave subjects.
- **Warmth fix:** we take the *evidence placement* and the *thesis-first structure*, and deliver them in static, printable, works-with-JS-off pages. The wow is that nothing moves and everything is clear.

### 1.8 Print annual-report design (editorial print craft)
- **URLs:** https://brandcohouse.com/blog/annual-report-design/ · https://ahadigitalmarketing.com/business/minimalism-annual-report-design-key-principles/
- **Borrow — typography as the core aesthetic once ornament is stripped:** two typefaces maximum, one grid set up *before* content, baseline alignment, **tabular figures in every table so digits line up in columns**, highlight figures set large in the brand colour, and the cover rule — *name, theme, one idea, at least a third of the page empty*.
- **Borrow — whitespace as a focus instrument:** isolating a crucial figure inside generous negative space "dramatically increases its visual weight" — our cost/duration facts and the verified-genuine stamp get exactly this treatment.
- **Reject:** tactile luxury signalling (foil, embossing, heavy stock) and photography-led covers — print vanity that does not survive a ₦-data-budget phone screen, and stock photography of "happy customers" is banned outright.
- **Warmth fix:** the annual report's *paper* becomes our paper — warm #FAF9F5 is literally the colour of good uncoated stock, and the print stylesheet is designed as the report's second edition, not an afterthought (§7.4).

---

## 2. The concept in one paragraph

**A page of HowDoI should feel like a well-set page of a trusted reference book that happens to be alive.** One reading column, ruled by a strict spacing rhythm; headings in a serif with editorial character; facts — cost, time, jurisdiction — presented as a designed *specimen panel* rather than a metadata afterthought; every claim carrying its evidence visibly, in the same type, at the moment it is made; verification rendered as a craftsman's stamp, not a legal disclaimer. Colour is rationed so strictly that when mint appears, it *means* something (this is checked, this is safe, this is yours to do). The visitor should feel the calm of a document made by people who checked. **Breathtaking, here, is the intake of breath when a frightened person realises: this is clear, this is real, I can do this.**

---

## 3. Typography — verdicts with reasons (Dare)

**Keep the owner's chosen faces. Change the implementation, not the cast.**

| Role | Face | Verdict | Reason |
|---|---|---|---|
| Display / headings | **Newsreader** | **Keep** | Owner-selected (Fraunces rejected, Newsreader chosen); a text serif with genuine editorial character — optical sizes, real italics — that reads as *publication*, not *app*. It is our single strongest anti-"government form" signal. |
| UI / body | **Libre Franklin** | **Keep** | A Franklin Gothic revival: the historical voice of public notices, newspapers and wayfinding — authority without coldness, superb at small sizes, and emphatically not an AI-default face. |
| Data / mono | **Courier Prime** | **Keep, ration hard** | Reserved for exactly three jobs: official domains (`cbn.gov.ng`), reference numbers, and figures in evidence panels. Mono = "this is a literal string, copy it exactly" — a trust device, never body text. |

**Required implementation change (flagged honestly):** the current stylesheet still falls back to Georgia/system stacks in its font tokens. Concept B requires Newsreader + Libre Franklin + Courier Prime to be *actually loaded and bound* to the tokens (self-hosted or system-delivered per the spec's font decision), with Georgia/system as fallback only. A concept whose typefaces exist only on paper is the failure mode both our skills exist to refuse.

### 3.1 The type scale (tokens — size / line-height, mobile → desktop)

Adapted from GOV.UK's discipline (few sizes, each with its line-height, responsive at one breakpoint) and USWDS's measure rule:

| Token | Size | Line-height | Use |
|---|---|---|---|
| `display` | 40 → 56px | 1.05 | Homepage question only. Once per site. |
| `h1` | 32 → 42px | 1.12 | Guide title (Newsreader, semibold) |
| `lede` | 20 → 22px | 1.45 | The one-paragraph summary under every H1 (Libre Franklin) |
| `h2` | 24 → 28px | 1.2 | Section headings (Newsreader) |
| `h3` | 19 → 21px | 1.3 | Step titles, panel headings (Libre Franklin, semibold) |
| `body` | 17.5px | 1.6 | Body text — floor is 17px; nothing readable is ever smaller than 15px |
| `small` | 15px | 1.5 | Evidence lines, captions, metadata |
| `micro` | 13px | 1.45 | Folio furniture only (breadcrumbs, version line) — never content |
| `figure` | 28 → 36px | 1.1 | Cost/duration/jurisdiction facts in the specimen panel (Newsreader numerals) |

Rules: **no size exists that is not in this table** (GOV.UK's law); sentence case everywhere; bold is rationed per NHS — headings and the first action verb of a step, never whole sentences; italics belong to Newsreader alone (book/act names, the Pidgin gloss line).

### 3.2 Measure and column

- Reading column: **66 characters target, 72ch hard ceiling** (USWDS measure 2; spec's ~72ch) — the current `.reading` 44rem is retained.
- Everything outside the column (evidence rail, §6) is *furniture*, never a second text column competing for the eye.

---

## 4. Whitespace & spacing system

**Adopt GOV.UK's numbered scale, verbatim in structure, as our only spacing language:**

| Unit | Mobile | Desktop | Typical job |
|---|---|---|---|
| 1 | 5px | 5px | Hairline offsets |
| 2 | 10px | 10px | Icon-to-label gap |
| 3 | 15px | 15px | Within-panel padding (small) |
| 4 | 15px | 20px | Paragraph-to-paragraph |
| 5 | 15px | 25px | Panel padding |
| 6 | 20px | 30px | Step-to-step within a group |
| 7 | 25px | 40px | Block-to-block |
| 8 | 30px | 50px | Section-to-section |
| 9 | 40px | 60px | Page-chapter breaks (before Steps, before Sources) |

Laws:
1. **No margin or padding may be a number that is not a unit.** (This ends the current drift of `mt-3 / mt-5 / mt-8 / mt-10` mixed ad hoc.)
2. **Space is spent on separation, not decoration.** The largest gaps on the page surround the two things that matter most: the specimen panel (facts) and the step list.
3. **Panels earn their borders.** A box is drawn only around something the visitor must *act on or verify* (facts panel, confirm-it-yourself, still-stuck). Everything else sits on the paper, separated by air and a hairline rule — the annual-report lesson: grids and whitespace, not card-clutter.
4. Density budget (Dare's doctrine): a guide page should never *look* full. If content overflows the rhythm, the guide splits (e.g., "Part 1: complain to your bank / Part 2: escalate to CBN") — type never shrinks, gaps never collapse.

---

## 5. Colour discipline (Lola)

**Three colours work. Two decorate. One warns. Nothing else exists.**

Measured contrast (WCAG, computed for this concept — not eyeballed):

| Pairing | Ratio | Verdict |
|---|---|---|
| Pine #103D32 on paper #FAF9F5 | 11.49 : 1 | AAA — headings, links, key text |
| Ink #172923 on paper | 14.47 : 1 | AAA — body text |
| White on pine | 12.10 : 1 | AAA — primary buttons, header |
| Mint #B9F3C8 on pine | 9.63 : 1 | AAA — text/marks *on pine only* |
| Pine on mint-soft #E7F9EC | 11.04 : 1 | AAA — verification panels |
| Amber text #8A5A00 on amber-bg #FDF3D7 | 5.36 : 1 | AA — the *only* amber text pairing allowed |
| Ink-soft #43554D on paper | 7.54 : 1 | AAA — secondary text |

### 5.1 The behaviour rules

1. **Pine is the voice of authority.** Headings, links, primary actions, the header. Where pine speaks, the institution is speaking.
2. **Paper is the room.** #FAF9F5 everywhere; white is reserved *inside* the specimen panel and step cards so they read as documents laid on the table — a subtle, constant metaphor: official paper on warm paper.
3. **Mint is a verb, not a colour.** Mint (and mint-soft) appears **only** where something has been *checked or confirmed*: the verified-genuine stamp, the confirm-it-yourself panel, a completed checklist. Mint never decorates a heading, never fills a marketing block. Scarcity is what makes a visitor learn, within two pages, "green glow = this was verified." (Mint on paper is 1.19:1 — it is *never* a text colour on paper; the ramp law: mint is a ground for pine, or a mark on pine, nothing else.)
4. **Amber is rationed to danger and doubt.** Unverified links, scam warnings, broken links. One amber element per page is the budget; two means the page itself has a problem to fix. A lighter amber tint (#C98F1B family, 2.68:1) may appear only as a background tint inside that single warning element — never as text, and never as decoration anywhere else.
5. **There is no ornament.** This concept has **no decorative ornament of any kind** — no textile band, no pattern, no motif. The page's visual identity is carried entirely by type (Newsreader display, the type scale of §3), whitespace (the rhythm of §4) and structural hairline rules that separate real sections. A rule is drawn only where it marks a genuine boundary (header foot, section break, table head); it is structure, not decoration. Nigerian identity is carried by voice, language and warm paper — not by applied ornament.
6. **No colour drift.** Every hex in the build must trace to this table (Lola's provenance law). A near-pine invented by a tired developer at 2 a.m. is a defect, hunted in review like a typo in a fee figure.

---

## 6. Citations & verification — the beautiful trust feature

This is Concept B's centrepiece, and its biggest departure from the current build. Today, sources sit under each step as small grey text ("Source: … — status: …") and verification lives in bordered boxes. Correct, honest — and visually indistinguishable from fine print. **We promote evidence to a designed feature with a name:**

### 6.1 The Evidence Line (replaces per-step source text)

Each step ends with a single composed line, set in `small`, ruled above by a hairline:

> **Evidence** — Central Bank of Nigeria, *complaints guidance* · `cbn.gov.ng` · checked 3 Dec 2026 · ✓ Verified genuine

- "Evidence" is a fixed label in Libre Franklin caps — the same word on every guide, learnable like a folio.
- The domain is set in Courier Prime — the literal string the visitor can type and compare, letter by letter.
- Evidence status is a *word*, never a code: `Verified genuine` / `Not yet verified` / `Link broken` / `Do not use`.
- On wide screens the Evidence Line may sit in a shallow right rail aligned to its step (the annual-report sidenote position); on mobile it sits directly under the step it proves. Same content, two postures, one grammar.

### 6.2 The Verified Stamp

"Verified genuine" is rendered as a **stamp, not a badge**: a small pine-shield mark + the words in Newsreader italic, slightly letterspaced, on mint-soft — the visual register of an embossed seal on a certificate. It is the only element on the site allowed this treatment, it appears only where Sule's `genuine_verified` verdict + corroboration exist (the code guard already enforces this), and its scarcity is protected by §5.1 rule 3. A visitor who has seen the stamp twice will look for it the third time — that looking *is* the trust behaviour we exist to teach.

### 6.3 The Trust Colophon (replaces the Sources panel's box-stack)

At the foot of every guide, one composed block — set like the colophon of a printed book:

> **About the facts in this guide**
> Checked against 2 official sources · Last checked 3 December 2026 · Guide version 3 · [Change history]
> Followed by the sources themselves as a *bibliography* — numbered, hanging indent, publisher, title, domain in mono, checked date, stamp where earned.

A bibliography is a solved, centuries-old design problem. Treating sources as one elevates them from UI debris to the book's apparatus — and it scales to 20 sources without visual collapse, which the current one-box-per-source panel does not.

### 6.4 "Not confirmed" set with dignity

Where a fee or timeline is unconfirmed, the specimen panel prints **Not confirmed** in the same Newsreader `figure` size as a real ₦ amount would occupy. The NHS rule (numbers, not adjectives) plus a layout rule: *an honest gap is typeset like a fact, because it is one.* Nothing on the page should make a visitor feel the absence is a failure of the page — it is the page keeping its promise.

---

## 7. Component craft

### 7.1 Steps — the sitting unit

- Steps are **not cards in a grid**; they are a numbered sequence on the paper, separated by unit-7 air and a hairline, with the numeral set large in Newsreader (28px) hanging in the left margin — the contents-page numeral grammar from editorial practice. The current build's boxed step-cards flatten into sameness; hanging numerals give the page a spine the eye can travel.
- One action per step (GOV.UK task rule). Step title is the action, verb-first ("Complain to your bank first"). Body under it: what to do, what to expect, then the Evidence Line.
- The checklist is not a separate widget below the steps — **the step numeral itself becomes the checkbox** (tap the numeral, it fills pine with a mint tick; progress stated in words: "2 of 6 done"). Progress lives where the work is. (Print: numerals revert to print, ticks to empty squares.)
- Conditional branches ("If the bank says no…") are set as indented sub-steps with an amber-free pine "If…" eyebrow — never a new page, never a modal.

### 7.2 Tables & lists

- Tables are rare and earn their place (fees by tier, DisCo by state, registrar by company). Grammar from annual-report practice: **no vertical rules, hairline horizontal rules only, figures tabular and right-aligned, row labels in Libre Franklin semibold, header row in caps `micro` over a double rule** — the book-table style (Booktabs) that every well-set report uses. Zebra striping is banned; whitespace rows breathe instead (row padding unit 3).
- Definition lists (the facts panel) use hanging labels: label in caps `micro`, value in `figure`/body — labels never wider than values deserve.
- Bulleted lists: pine square markers (6px), indent unit 5, one idea per bullet, NHS sentence discipline.

### 7.3 Icons — restraint as policy

- The existing hand-drawn SVG set (24px grid, single stroke weight) is the right instinct; Concept B **cuts it to a working set of twelve** for content pages: search, bank, ID card, phone, bolt (electricity), chart (investing), checklist, letter, shield-check, warning, blocked, clock, cost-tag. Section icons may live on the homepage/topics index only.
- Laws: icons never carry meaning alone (always paired with a word); icons never appear inside body text except the shield in the Evidence Line; no icon is ever animated; no new icon is drawn until Lola and Dare both sign its stroke weight against the set. An icon system you can count is an icon system a visitor can learn.
- The full identity treatment — how the crew-produced icon system and institution monogram tiles sit inside this concept — is specified in §15. This section states the restraint budget; §15 states the placement law.

### 7.4 Print — the second edition

Guides will be printed — in cyber cafés, in offices, by POS agents for customers. The print stylesheet is designed, not defaulted: A4, paper→white, pine→black for body (pine retained only for the stamp and headings if colour printing), steps with checkbox squares, the Trust Colophon intact, URLs printed in full in mono after every link (a printed page must keep the verification promise — the domain *is* the content), page footer folio: *"HowDoI · [Guide title] · Version N · Checked [date] · Page X of Y"*. A printed guide that still teaches "check the domain" is a scam-fighter that works offline.

---

## 8. The guide page, redesigned on paper (section by section)

Worked example: **Failed bank transfer** (`/guides/failed-bank-transfer`).

1. **Folio line** (`micro`, ink-soft): `Banking & Money — Transfers` · right-aligned: `Guide v3 · Checked 3 Dec 2026`. (Replaces today's two status pills — status is furniture, not a headline.)
2. **H1** (Newsreader 42px): *Failed bank transfer: money left your account, person never received it* — the visitor's event, not the institution's process name. Pidgin gloss in Newsreader italic directly beneath, `lede`-sized, ink-soft: *"Bank debit you, but the person no see money? Na this guide be that."*
3. **Lede** (one paragraph, ≤ 3 sentences, NHS discipline): what happened, that it is fixable, who fixes it first.
4. **The Specimen Panel** — the page's designed centrepiece. A white document-card, double-ruled top border in pine, containing the facts as a specimen: **Cost — Not confirmed** · **Time — complain to your bank first; escalation exists** · **Where — All Nigeria** · **You will need** (the checklist of items, set as a hanging list). Facts get `figure` type; "Not confirmed" gets it too (§6.4). One primary action button sits in the panel's foot: **Start: complain to your bank first ↓** — pine, white text, the only filled button on the page.
5. **Confirm-it-yourself strip** — demoted from a big mint box to a *numbered three-line strip* on mint-soft, full column width, shield mark at left: check the address ends `cbn.gov.ng` / compare on CBN's own page / never enter PIN or OTP. It recurs identically on every guide — Canada's "recognize the source" applied to a behaviour.
6. **Steps** (§7.1 grammar): hanging Newsreader numerals, verb-first titles, Evidence Line closing each step. The step that opens the CBN portal carries the portal's own Evidence Line *with the unverified wording set at full size* — honesty at the exact moment of maximum temptation to overclaim.
7. **If the normal path does not work** — a plain ruled section, no box: the failure routes as a short list, each with its Evidence Line.
8. **Scam warning** — the page's single amber element (§5.1 rule 4): amber-bg panel, amber text pairing (5.36:1), warning icon, three sentences maximum. Its rarity is its volume.
9. **Still stuck?** — set as a closing *colophon-style block* on mint-soft: escalation route (CBN), the letter tool, the complaint contact — each with domain in mono. This is the last designed thing on the page, and it should feel like a door held open, not a footer.
10. **Trust Colophon** (§6.3): bibliography of sources, version, change-history link, feedback line ("Spot an error? Tell us — corrections are published"). Feedback is part of the colophon because a book that prints its corrections policy is a book you trust.

What disappears vs. today: the stack of bordered boxes (facts card, confirm box, step cards, warning box, sources boxes) — five competing rectangles — replaced by **one panel, one strip, one sequence, one warning, one colophon**. The page's silhouette becomes recognisable from a metre away. That silhouette *is* the brand.

---

## 9. Homepage treatment

The homepage is a **contents page**, and Dare's doctrine applies: it is the page the whole publication is judged by.

1. **The Question, set like a cover.** Newsreader `display` (56px): *"What do you need to do today?"* — with the tagline as a standfirst in italic beneath. At least a third of the first screen is empty paper (the annual-report cover rule). Beneath the standfirst, a single pine hairline rule marks the end of the cover and the start of the contents — a structural rule, not an ornament; the cover has no graphic decoration, and its confidence comes from type and empty paper.
2. **Search as the page's one instrument.** A single large field (56px tall) with the search icon, placeholder in the visitor's words, and beneath it — set as a contents-style index, not chips — three example problems as *ruled index lines* with dotted leaders to their topics, the way a book's contents points to chapters. (The current pill-chips read as app UI; index lines read as a publication.)
3. **Topics as a true index.** Two-column contents grammar: section numeral (Newsreader, pine), title (semibold), one-line description (ink-soft), guide count in mono at the line's end. No cards. A contents page that looks typed is a failure; a contents page that looks *set* is the whole concept in miniature.
4. **Life events** as a second, shorter index under the rule *"Start from what happened"* — Estonia's lesson, typeset.
5. **One editorial pick, treated as a feature.** Instead of a grid of guide cards, a single featured guide gets the magazine treatment: large Newsreader headline, lede, Evidence Line visible *on the homepage* — teaching the trust grammar before the visitor ever opens a guide.
6. **The trust promise as a closing colophon**, mirroring the guide's: how checking works, in three lines, with the methodology link. The homepage ends the way every guide ends — sameness, again, as the trust signal.

---

## 10. Three quiet wow moments

Delight here is never a flourish. It is the moment clarity does something the visitor did not expect from a website about bureaucracy.

1. **The stamp that was earned.** A visitor following the failed-transfer guide reaches the CBN guidance link and finds the Verified Stamp — then, two steps later, finds the CBN portal link honestly marked *Not yet verified*, at full size, with the reason. The wow is not the green; it is the discovery that **the site refuses to flatter itself** — it marks its own homework in public. People screenshot honesty like that. Nobody screenshots a gradient.
2. **"Not confirmed," set like a headline.** In the specimen panel, the missing fee is printed at 36px in Newsreader — the exact size a real price would get. Every other site hides what it doesn't know in footnotes or invents a number. Ours gives the gap a headline's dignity. The visitor's intake of breath: *these people will not lie to me, even by typography.*
3. **The printed page that still protects you.** Someone prints the guide at a business centre; the paper copy carries full domains in mono, checkbox squares, the checked-date and the three confirm-it-yourself lines. Days later, offline, a stranger's "CBN link" arrives by SMS — and the printed page on the wall teaches the check that exposes it. The wow is a design decision (print as second edition, §7.4) quietly working in the physical world, where most scams are actually fought.

---

## 11. Risks — and how the concept defends itself

| Risk | Defence |
|---|---|
| **Reads as boring** — restraint curdles into blandness | Boredom comes from *sameness without rhythm*. The concept's rhythm is aggressive: display serif at 42–56px, hanging numerals, one mint event per page, one amber event per page, and hairline rules that fall only on real structural boundaries. A page with a strict event budget cannot be bland; it can only be calm. Calm is the product. |
| **Reads as government** — visitors mistake us for (or lump us with) the agencies | Three deliberate separations: warm paper (no government site in Nigeria sits on warm paper), the Pidgin gloss line under every H1 (no ministry writes that), and the Trust Colophon's plain statement of independence + corrections policy. We borrow the state's *craft* while visibly not being the state. |
| **Restraint reads as "unfinished" next to richer Concept A** | The concept must be judged on a *full guide page*, not a homepage mock: restraint compounds over 2,000 words; decoration compounds into noise over the same distance. |
| **Serif everywhere slows scanning** | Newsreader is banned below `h3` and from all data; Libre Franklin carries UI, steps' bodies and tables. Serif is for titles, figures and the stamp — voice, not wallpaper. |
| **Design-system ambition stalls (the NZ alpha trap)** | The entire system is this document: 9 type tokens, 9 spacing units, 7 colour pairings, 12 icons, 5 page furniture pieces. If it cannot be written on two pages, it is too big — it can, so it isn't. |
| **Warmth drifts into folksiness** | Warmth lives in *voice and one artefact* (warm paper). Layout, evidence and figures stay austere. The moment a layout decision is made "for warmth", it is wrong — warmth is content's job. |

---

## 12. Accessibility wins

- **Contrast with headroom:** every text pairing measures ≥ 5.36:1, most ≥ 7.5:1 (AAA) — the palette was *selected* so restraint and accessibility are the same decision (§5 table).
- **Focus as identity:** one focus treatment site-wide (NZ's lesson), 3px, mint on pine / blue #0B5FFF on paper (4.87:1), never removed, never restyled per component.
- **Type floor:** body 17.5px, nothing content-bearing under 15px — above WCAG's expectations and matched to low-end Android rendering.
- **Structure is the accessibility:** hanging-numeral steps are a real `<ol>`; Evidence Lines are text, not images; the stamp's meaning is in words beside the mark (never icon/colour alone — the existing guard); tables use proper header cells and the book-table grammar screen readers handle best.
- **Works with JS off, prints accessibly, honours reduced motion** (nothing in this concept moves at all — the strongest reduced-motion compliance is a design that never needed motion).
- **Reading age 9–11 discipline** (NHS) applied to ledes and step bodies; Pidgin gloss is *additional*, never a replacement that could strand a reader.

---

## 13. How it scales — many guides, 37 states, many sectors

- **One anatomy, infinite guides.** The guide page has exactly ten sections (§8). A new guide is a *filling*, not a design. The 100th guide costs the design system nothing; the visitor's learned pattern pays out 100 times.
- **State variation without redesign.** State difference is a *specimen-panel fact* ("Where — Lagos · this differs by state") plus, where needed, a state table in the book-table grammar (§7.2). 37 states are rows, not pages-with-new-layouts. The IA crew's sector → sub-section → institution tree maps directly onto the contents-index grammar of §9 — the index simply grows more lines, set the same way.
- **The evidence grammar is data-driven already.** Evidence Lines and stamps render from the registry's verdict fields; Sule verifying 50 more links changes zero layouts. Trust scales because it is typeset data, not artwork.
- **Print scales for free.** One print stylesheet serves every guide; the folio carries title/version/date from data.
- **The failure mode to guard:** as sectors multiply, pressure will come to give each sector "its own look". Refuse it (Estonia's Veera lesson, Canada's sameness research). Sectors differ in *content and icon*, never in rhythm, type, or evidence treatment. The day Banking looks different from Immigration is the day the trust grammar starts over.

---

## 14. What Concept B asks the builders to change (for costing — not done here)

1. Bind Newsreader / Libre Franklin / Courier Prime to the font tokens (replace Georgia/system primaries).
2. Replace ad-hoc spacing utilities with the 9-unit responsive scale as CSS custom properties/utilities.
3. Rebuild the guide page to the §8 silhouette: specimen panel, confirm strip, hanging-numeral steps with integrated checklist, single amber budget, Trust Colophon bibliography (replacing per-source boxes).
4. Promote the verification rendering to Evidence Line + Verified Stamp treatments (§6) — same data, same guards.
5. Rebuild the homepage as a contents page (§9).
6. Write the print stylesheet to §7.4.
7. Cut the in-content icon set to the twelve (§7.3).

## 15. Logo, wordmark & icon identity — integration rules

**Assets note:** a dedicated logo & icon identity crew is producing, in parallel, **3 real SVG logo directions, a full icon system, and institution monogram tiles** (original monogram tiles in our own style — *never* reproductions of real institutions' logos; using a bank's or agency's actual logo would imply endorsement and borrow trust we have not earned). This concept does **not** design a rival mark. It specifies how whichever direction the owner chooses will *live* inside the public-service system — because in this direction, a logo's beauty is proven by how little it needs to do.

### 15.1 The wordmark's job in this system

In Concept B the wordmark is a **folio element, not a hero**. It behaves the way a newspaper's nameplate behaves on an inside page: present, identical, unhurried — the publication's name spoken at conversational volume. The page's display type (the visitor's question on the homepage, the guide's H1) always outranks it. A wordmark that competes with the visitor's problem has failed this concept, however beautiful it is in isolation.

### 15.2 Placement law

| Surface | Placement | Size | Behaviour |
|---|---|---|---|
| Site header | Left, on paper — never on a pine-filled bar | Cap-height ≈ 20px (wordmark width ~110–130px) | Identical on every page, every state, every sector. No seasonal, sector or campaign variants — sameness is the trust signal (§1.4). |
| Homepage | Header position only. The cover (§9) is carried by the Question in `display` type + whitespace and a single structural rule — **the logo is not enlarged for the homepage.** | Same as header | A bigger logo on the homepage is the one move this concept forbids itself; the cover's confidence comes from whitespace and type. |
| Guide pages | Header only; never repeated inside the guide body | Same as header | The guide's internal identity furniture is the folio line (§8.1) and the Trust Colophon — the colophon may carry a small wordmark at its foot, print-style, ≤ 14px cap-height. |
| Print edition | Folio footer, beside guide title/version/date (§7.4) | ≤ 12pt | Wordmark in black on print; the shield/stamp keeps pine. |
| Favicon / app icon | The mark alone (no wordmark text) | 16–180px set | Must survive 16px: if the chosen direction's mark does not read at 16px, the crew's simplified small-size variant is used — never a shrunken full lockup. |
| Social / share cards | Wordmark + mark, bottom-left, on paper | Cap-height ≈ 24px at card scale | Never over photography (we use none); never on mint. |

### 15.3 Clear space, minimum size, colourways

- **Clear space:** **one cap-height of the wordmark itself** on all sides (at the header size in §15.2, cap-height ≈ 20px) — a type-based unit that scales automatically wherever the wordmark is set, replacing the former band-height unit. The wordmark never touches a rule or another element; the header's structural rule sits *below* the header, separated from the wordmark by that clear space, so mark and structure never merge into a logo-with-decoration.
- **Minimum size:** wordmark never below 90px wide on screen / 25mm in print; below that, the mark alone.
- **Colourways — exactly three:** (1) pine wordmark on paper (default, ~95% of appearances); (2) paper/white wordmark on pine (header-inverse and print covers only); (3) black on white (print body pages, fax-grade reproduction, partner documents). **Forbidden colourways:** mint wordmark on paper (1.19:1 — fails everything), amber wordmark (amber is danger's colour, §5.1), gradient or multicolour versions, the mark recoloured per sector or per state.
- **Never:** rotated, outlined, drop-shadowed, set in a different typeface "just for a campaign", placed inside a button, or used as a watermark behind content.

### 15.4 Icon language — how the crew's system sits inside the restraint budget

The identity crew's full icon system replaces §7.3's provisional twelve as the *asset source*; this concept's *usage law* does not change:

1. **One stroke weight, one grid, one corner language** across the whole set — if the crew's system ships 24px-grid / single-weight stroke icons (as the current hand-drawn set does), that becomes constitutional: no filled, duotone or two-weight icons may join later without amending this concept.
2. **Sizes — three only:** 20px inline with `small` text (Evidence Line shield), 24px beside `h3`/list labels, 32px on index/contents entries (§9). No other sizes; an icon at a fourth size is a defect.
3. **Colour:** icons are pine or ink, currentColor only. The sole exceptions are semantic and already defined: mint shield-on-pine for the Verified Stamp treatment, amber for the warning icon inside the page's single amber element. An icon is never mint on paper, never amber for decoration.
4. **When icons are forbidden:**
   - Inside body paragraphs and step body text (sole exception: the Evidence Line shield, §6.1).
   - In the specimen panel — facts are set in type; an icon beside a fee figure is noise beside the page's most important numbers.
   - In the Trust Colophon and bibliography — apparatus is type-only, like a printed book's.
   - In error/scam contexts beyond the single warning icon — fear is communicated by words and the one amber budget, never by a gallery of alarm icons.
   - As bullet markers (bullets are the pine squares of §7.2; icon-bullets are app-UI, not publication).
   - Anywhere an icon would be the *only* carrier of meaning (the standing law: icon + word, or word alone).
5. **Icon + word pairing geometry:** icon left, word right, gap = spacing unit 2 (10px), baseline-aligned to the word's cap-height — identical in header nav, index lines, buttons and the Still-stuck block.

### 15.5 Institution monogram tiles

The crew's monogram tiles (e.g. a tile bearing "CBN" or an MTN monogram drawn in our style) have exactly **two lawful homes** in this concept:

- **The complaint-contacts directory and institution pages** — as index furniture: tile (32–40px, paper ground, pine monogram in Libre Franklin semibold, hairline border) + institution name in words + its Evidence/verification line. The tile helps a visitor *find* their institution in a long list; it never vouches for it — the verification wording does that, in type, beside it.
- **Search results** — small (24px) tile as a scanning aid where results are grouped by institution (§9's labelled-grouping rule).

**Forbidden for tiles:** inside guide steps (a tile beside a step reads as the institution endorsing that step), beside the Verified Stamp (two trust marks together halve each other), in the header, as favicons, or anywhere sized/placed to resemble the institution's real logo. Tiles are set in *our* typeface and *our* colours precisely so they read as HowDoI's index cards — a filing system, not a wall of borrowed crests. Where an institution has no verified entry yet, its tile still appears in the directory (coverage honesty) with "Not yet verified" in words — the tile's presence must never imply a status its line denies.

### 15.6 What the builders change (addition to §14)

8. Adopt the identity crew's chosen logo direction + icon system + monogram tiles under §15's placement, size, colourway and forbidden-use law; retire any icon outside the crew's system; add the §15 colourway/minimum-size checks to design review.

---

*— Dare (Editorial Layout & Typography), with Lola (Colorist). Colour ratios measured, not assumed. Type set in this document's imagination at 66 characters, like everything else we ship.*
