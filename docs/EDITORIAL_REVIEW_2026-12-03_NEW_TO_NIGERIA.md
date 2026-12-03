# Editorial Review — New to Nigeria collection (2026-12-03)

Crew: Efe (research) / Temi (writing) / Yewande (fact-check review).
Owner instruction: the site must also help foreigners/visitors — "New to Nigeria"
collection, plain international English first, Pidgin explained never assumed.
Owner correction applied throughout: **not Lagos-only** — airport guide covers the
major international gateways, getting-around is structured per city, money/safety/
business guides are national by default.

## Verdict summary — DEFER on every guide

No guide in this collection may publish. Every claim rests on a single retrieved
primary page (evidenceStatus `needs_review`), no named human reviewer exists yet,
and the freshness risks below are real (visa classes, BDC licence counts, NIPC fee).
Yewande verdict for all seven: **DEFER — do not publish** until (1) a named human
reviewer passes the gate, (2) Sule re-verifies the six new source records
(all currently "Not yet verified" in the UI, correctly), and (3) the per-guide
flags below are cleared.

## Sources added (all retrieved 2026-12-03, linkVerdict unset → "Not yet verified")

| Code | Source | Used for |
|---|---|---|
| NG-NIS-03 | NIS, Nigeria Visas page (immigration.gov.ng/nigerian-visa/) | Visa guide |
| NG-FAAN-01 | FAAN FAQs (faan.gov.ng/faqs/) | Airport guide, safety guide |
| NG-NCC-03 | NCC FAQ, Foreigners Living In Nigeria Or Visiting From Abroad | SIM guide |
| NG-CBN-13 | CBN press release, 82 BDCs fully licensed (8 Dec 2025) | Money guide |
| NG-NIPC-01 | NIPC FAQ (m.nipc.gov.ng/faq) | Business guide |
| NG-LAMATA-01 | LAMATA homepage (lamata-ng.com) | Getting-around guide (Lagos entry only) |

## Per-guide verdicts

1. **nigeria-visa-and-entry-basics — DEFER.** All claims trace to NIS's visa-classes
   page. No fee stated (the page publishes none — correct to omit). **Visa on
   arrival:** the NIS page lists no arrival-issued class; the guide says exactly
   that and instructs travellers not to plan on airport issuance. It does NOT
   assert VoA's policy status either way. Flag: NIS has historically operated a
   separate VoA channel — the reviewer must confirm the current position against
   NIS's eVisa portal before publication; if a VoA route is officially live, the
   guide must be rewritten, not patched.
2. **arriving-at-a-nigerian-international-airport — DEFER.** FAAN-sourced claims
   only (documents, lost items/baggage split, no shuttles, ground transport,
   exchange services, trolleys). The immigration → baggage → customs sequence is
   labelled in-guide as standard terminal layout, NOT a FAAN-published procedure
   (FAAN's FAQ does not publish one). The five gateway cities in the summary are
   orientation, not a claim — reviewer to confirm against FAAN's airport list.
3. **getting-a-nigerian-sim-as-a-visitor — DEFER (strongest sourcing in the set).**
   Single authoritative source: NCC's own foreigners FAQ. The visitor route IS
   officially published (passport tender, no prior NIN), so the guide states it —
   the "officials don't publish a visitor route" fallback was not needed.
4. **money-in-nigeria-for-visitors — DEFER.** Forex claims rest solely on CBN's
   Dec 2025 BDC licensing release. No exchange-rate figures anywhere, by design.
   Card/POS/transfer culture is editorial explanation in steps with no claims
   attached — reviewer to confirm the framing stays visibly editorial.
5. **getting-around-nigerian-cities — DEFER.** Per-city structure per the owner's
   correction. Only Lagos is sourced (LAMATA's own site: role + bus/rail service
   areas). **Deliberate gaps, stated in-guide:** no Cowry card steps, no BRT/rail
   fares or timetables (LAMATA's retrieved pages publish none); Abuja, Port
   Harcourt, Kano, Enugu marked not-yet-covered. Do not let any future editor
   fill these from blogs or memory.
6. **doing-business-in-nigeria-as-a-foreigner — DEFER.** NIPC claims all from
   NIPC's own FAQ, including its stated ₦150,000 new-registration fee and 48-hour
   typical processing. **Fee conflict flag:** older third-party write-ups quote
   different figures (e.g. ₦15,000); they were NOT used. The guide carries an
   in-text "confirm before you pay" instruction; reviewer must re-check the fee
   on nipc.gov.ng at review time. CAC side cross-links existing CAC guides.
7. **staying-safe-and-who-to-call-in-nigeria — DEFER.** Deliberately slim
   cross-linking guide (per brief: do not duplicate the Codes & Security work).
   It prints no emergency number itself; it points to the emergency-numbers
   guide in the same collection (Codes crew, draft, itself DEFERRED). FAAN/NCC/
   CBN complaint routes are the only sourced content.

## Glossary — "Nigerian terms, explained" (28 terms)

Editorial content, labelled on-page as informal language help, not official
guidance. Temi reviewed for warmth and accuracy. Terms: wahala, abeg, "how far?",
"I dey come", NEPA, go-slow, danfo, conductor, okada, keke (maruwa), POS (both
meanings, with a safety note), "flash me", recharge card, oga, "shine your eye",
"last price", mama put/buka, swallow, owambe, aso ebi, agbero, dash, japa, sabi,
chop, "sharp sharp", wetin, fuel queue. No entry states an official rule, fee or
procedure.

## Audience tagging (implementation)

- New `AudienceTag` type in `src/lib/data.ts`: `"resident" | "diaspora" | "visitor"`,
  optional `Guide.audiences` field; untagged guides default to `["resident"]` via
  `guideAudiences()`. `guidesForAudience(tag)` surfaces guides per audience.
- Tagged: the 7 new guides (visitor; airport/money/getting-around/safety also
  diaspora), plus existing guides that genuinely serve non-residents —
  receive-money-from-abroad (diaspora, visitor), failed-bank-transfer,
  nin-first-enrolment, first-passport-application, renew-your-nigerian-passport
  (resident, diaspora). Nothing was rewritten or duplicated.
- Landing: LIFE_EVENTS entry `new-to-nigeria` (renders through the existing
  life-events pages) + dedicated `/new-to-nigeria` page and
  `/new-to-nigeria/glossary` page. Taxonomy: new "New to Nigeria" section with
  five sub-sections; every new guide and source has exactly one home
  (taxonomy tests enforce this).

## Dropped / not built

- **Nothing fully dropped.** Two brief items were narrowed by sourcing, honestly:
  the airport arrivals flow (FAAN does not publish one — labelled as layout, not
  procedure) and getting-around beyond Lagos (no official source yet — marked
  not-yet-covered in the guide itself rather than padded).
- Backlog for the next research pass: NIS eVisa portal confirmation (VoA
  position), LAMATA service pages (Cowry steps, fares), Abuja/other-city
  transport authorities, FAAN airport list confirmation.
