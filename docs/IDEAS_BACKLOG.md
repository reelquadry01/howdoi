# HowDoI — Ideas Backlog (Adaugo, Product Strategist)

**Date:** 2026-12-03 · **Status:** PROPOSALS ONLY. Nothing here is approved scope, in build, or promised. The owner decides; Tunde/the crew sequence only what he approves.
**Ground rules (spec §1, non-negotiable):** free essentials, no signup wall, no invented facts/fees, verified-genuine links only, cross-sector + federal AND state coverage, Nigerian-looking, low-end phone / low-data friendly, never collect NIN/BVN/OTP/PIN/passwords or ID uploads.
**Already built — not re-proposed here:** search (synonyms/Pidgin/misspellings), failed-transfer guide, local checklist, a basic (static) letter generator, admin + publication gate, source-monitor worker, official-links registry, visitor-facing verification UI (VerificationNote/Badge + "How to confirm this yourself" box, per-guide).

> **Owner-approved flagship — IN BUILD (not a proposal): Dynamic complaint-letter generator.** Approved by the owner on 2026-12-03 and being built now; it upgrades the basic static letter generator above. Design: a few fields in → a unique, situation-adapted draft out; **100% local, no AI**; conditional and escalation paragraphs that appear based on the visitor's answers (e.g. first complaint vs. already complained with a reference vs. escalating to the regulator); approved phrasing variants only (no free-generated claims, fees or deadlines); a **mailto "open in your email app"** action alongside copy/print/download. First templates: **failed transfer (upgrade of the existing one), billing dispute, telecom complaint.** Everything in §G below is follow-on ranking *after* this flagship ships — those remain proposals.

---

## Top 5 for owner decision

| # | Idea | Recommendation | Effort | Why it ranks here |
|---|---|---|---|---|
| 1 | **Check a Link** — standalone visitor link-checker tool (§A1) | Do now | M | Extends the trust core we just built into the place scams actually arrive: SMS/WhatsApp. Highest trust + shareability per naira of effort. |
| 2 | **Scam-spotting pattern library + "Is this message real?" guides** (§B1) | Do now | S–M | Fake bank alerts, fake recruitment and fake FRSC messages are a lived daily problem; content, not code — Efe/Temi/Yewande can ship it inside the existing guide system. |
| 3 | **WhatsApp-native sharing pack** (§C1) | Do now | S | Nigerians share help on WhatsApp, not by copying URLs. Cheap, no integration, directly serves diaspora-to-home helping. |
| 4 | **All-states rollout — Lagos = wave 1** (§D5, plan: `docs/ALL_STATES_ROLLOUT.md`) | Do next | M–L (Lagos); L per later wave | Owner instruction 2026-12-03: ALL 36 states + FCT are in scope. Lagos is wave 1 (deep first), not the whole scope; waves 2–6 run by geopolitical region, each state published only after its own sources pass Efe → Sule → Yewande. |
| 5 | **Tips jar ("Support HowDoI") — after pilot, not before** (§E1) | Do next | S | The owner's stated earning model, but only honest once real visitors exist to support it. Sequencing is the idea, not the button. |

---

## A. Visitor link-verification experience

### A1. Check a Link — paste any link, get a plain verdict
- **Pitch:** A visitor pastes a link from an SMS/WhatsApp message; the tool explains the domain in plain words, compares it against the genuine domains in our verified registry, and lists red flags — without opening/fetching the link server-side beyond a safe, SSRF-guarded check, and **without storing the pasted link**.
- **Helps:** Anyone sent a "bank / FRSC / job offer" link — the exact moment of danger, especially older users and jobseekers.
- **Effort:** M (registry lookup + rule-based red-flag explanations + guarded fetch; no AI needed).
- **Risk:** Medium — a wrong "looks fine" is dangerous. Verdict language must be honest: "matches the genuine domain we verified on [date]" or "we cannot confirm this link", never "this link is safe". False confidence is worse than no tool.
- **Recommendation:** **Do now.**
- **Evidence that would change the call:** Pilot users pasting links and misunderstanding the verdict as a guarantee (observed in task tests) → redesign language or park; registry too small to match most pasted links → sequence after registry growth (D-wave).

### A2. "Genuine domain" cards for the top 30 institutions
- **Pitch:** One short page per major institution (CBN, major banks, NIMC, NIS, CAC, FRSC, SEC/NGX, NRS (formerly FIRS), JAMB, WAEC) showing only: its genuine domain(s), its genuine app name, what it will never ask for — each fact claim-evidenced and Sule-verified.
- **Helps:** Visitors doing a 10-second check before tapping anything; also the data backbone for A1.
- **Effort:** S–M (reuses registry + verification model; mainly editorial).
- **Risk:** Low–medium — a card that goes stale is a liability; needs review-due dates like guides.
- **Recommendation:** **Do next** (feeds A1; start with the 12 registry sources already seeded).
- **Evidence that would change the call:** Search/query logs showing visitors rarely look up institutions by name → fold cards into guides instead of standalone pages.

### A3. Screenshot-a-message explainer (no upload)
- **Pitch:** Instead of uploading a screenshot (privacy + storage), a guided self-check: "Read your message and tick what you see" — urgency threats, wrong domain, requests for OTP/PIN, payment-to-gift-card — ending in a plain risk summary and the relevant guide.
- **Helps:** People who receive scam texts but cannot judge a URL at all.
- **Effort:** S (static decision-tree content, P1 decision-tree machinery not required for a simple version).
- **Risk:** Low — it advises, it never certifies a message as genuine.
- **Recommendation:** **Do next.**
- **Evidence that would change the call:** If A1 pilot shows users can handle links directly, this becomes redundant → park.

### A4. Browser-style warning interstitial on outbound official links
- **Pitch:** Already partly covered by the verification note; extend only if data shows visitors tap through without reading — a one-line "You are going to complaintsportal.cbn.gov.ng — checked [date]" pause page.
- **Helps:** Distracted users on small screens.
- **Effort:** S. **Risk:** Medium — interstitials train click-through blindness and slow the main task; could harm more than help.
- **Recommendation:** **Park.**
- **Evidence that would change the call:** Pilot observation that verification notes are systematically ignored before tapping official links.

---

## B. Scam-spotting

### B1. Scam pattern library — named, dated, sourced patterns
- **Pitch:** Short guides per live pattern — fake "your account will be blocked" bank alerts, fake FRSC violation notices, fake recruitment (fake NIS/FRSC/army/customs forms asking for fees), fake BVN-update links, fake loan/investment (incl. fake NGX/SEC) schemes, fake "dispatcher" delivery fees — each with: what the real process is, the genuine domain, what the real agency never does, what to do if you already paid/clicked.
- **Helps:** Everyone; recruitment scams hit young jobseekers hardest, bank-alert scams hit traders and older users.
- **Effort:** S–M per pattern (editorial; patterns sourced from FCCPC/CBN/NCC public advisories — news is context only, never sole authority, per source policy).
- **Risk:** Medium — patterns mutate; every pattern page needs a "first seen / last confirmed" date and a review cadence, and must never name a real firm as a scammer without primary evidence.
- **Recommendation:** **Do now** — start with 4 patterns: blocked-account bank alert, FRSC notice, recruitment fee, BVN-update link.
- **Evidence that would change the call:** If advisories from regulators dry up and patterns can't be evidenced, slow the cadence rather than publish unevidenced warnings.

### B2. Seasonal scam calendar
- **Pitch:** Timed warnings tied to predictable waves — JAMB/WAEC result & admission season, NYSC mobilisation, government recruitment rounds, festive-season bank alerts, tax-filing season.
- **Helps:** Students, corps members, parents — at the exact week they are targeted.
- **Effort:** S (editorial calendar on top of B1). **Risk:** Low.
- **Recommendation:** **Do next.**
- **Evidence that would change the call:** Query/feedback data showing no seasonal spikes for our audience → drop to ad-hoc warnings.

### B3. "Already sent money / shared OTP?" — damage-limitation guide
- **Pitch:** A calm, step-ordered rescue guide: call your bank first (genuine numbers via A2 cards), freeze channels, preserve evidence, report to bank/FCCPC/police — with no blame language and no promise of recovery.
- **Helps:** Victims in the first hour, when correct order matters most.
- **Effort:** S. **Risk:** Medium — must be reviewed carefully (financial harm context); never state recovery timelines/fees that aren't evidenced.
- **Recommendation:** **Do now** (pairs with B1; small, high-value).
- **Evidence that would change the call:** Reviewer (Yewande) cannot evidence the bank-reporting sequence per bank → publish only the generic regulator-evidenced version, or hold.

### B4. Community scam reports / user-submitted examples
- **Pitch:** Let visitors submit scam messages for a public gallery.
- **Helps:** In theory, everyone.
- **Effort:** L (moderation, defamation, PII redaction, abuse). **Risk:** High — unmoderated submissions can carry real people's phone numbers, defame real firms, and be gamed by scammers themselves.
- **Recommendation:** **Park** (spec §3 puts moderated community at P2, after trust and capacity).
- **Evidence that would change the call:** A staffed moderation rota + legal review exists → reconsider as a moderated, redacted, delayed-publication queue only.

---

## C. Distribution: WhatsApp, low-data, offline, languages

### C1. WhatsApp sharing pack
- **Pitch:** Every guide gets: a pre-written WhatsApp share text (2-line summary + link + genuine domain), a one-screen shareable summary image generated from the guide's own verified content, and a "send to someone" prompt phrased for diaspora-to-family helping.
- **Helps:** The diaspora helper sending guidance home; community volunteers and librarians (spec §3 secondary users).
- **Effort:** S (share intents + a template; no WhatsApp Business API, no bot). **Risk:** Low — summaries must be generated from the published version only, so a withdrawn guide stops generating fresh shares.
- **Recommendation:** **Do now.**
- **Evidence that would change the call:** Analytics (aggregate only) showing shares happen by screenshot instead → invest in the printable/summary view (C2) instead of share text.

### C2. Printable / low-data guide view
- **Pitch:** A print stylesheet + ultra-light text view (near-zero JS/CSS) per guide for community desks, cybercafés and printing for parents.
- **Helps:** Offline-by-paper households; volunteers printing for others.
- **Effort:** S. **Risk:** Low — printed copies go stale; every print must carry "Checked [date] — confirm at howdoi… before acting".
- **Recommendation:** **Do next.**
- **Evidence that would change the call:** Pilot desks saying they share by phone only → park.

### C3. Offline guide packs (extend current save-one-guide)
- **Pitch:** Grow the existing user-selected save-offline into named packs ("Going to the bank", "School & exams", "Start a business") a user deliberately downloads for a trip with no data.
- **Helps:** Travellers to government offices, rural users, NYSC members posted away.
- **Effort:** M (builds on ADR-006 service worker; must show cached date + stale warning, already required). **Risk:** Medium — stale offline guidance is the core risk; packs must expire/warn loudly.
- **Recommendation:** **Do next.**
- **Evidence that would change the call:** Saved-guide usage near zero in pilot → keep single-guide save only.

### C4. Language roadmap — Pidgin first, then Yoruba, Hausa, Igbo
- **Pitch:** Reviewed Pidgin versions of the top 10 guides first (native-speaker reviewed, never machine-labelled "verified"), then Yoruba (Lagos/South-West + Lagos state wave), then Hausa and Igbo, each gated on a named native-speaker reviewer.
- **Helps:** The majority who think in these languages first; Pidgin search synonyms already prove demand in miniature.
- **Effort:** M per language tranche (translation + review, not engineering). **Risk:** Medium — a mistranslated fee/step is worse than English-only; no reviewer = no publication, per spec §1.
- **Recommendation:** **Do next** (Pidgin top-10), **park** Hausa/Igbo until reviewers are recruited.
- **Evidence that would change the call:** A qualified reviewer volunteering for Hausa/Igbo earlier → re-sequence by reviewer availability, not by preference.

### C5. USSD / SMS / WhatsApp bot versions
- **Pitch:** Non-web channels for feature-phone users.
- **Helps:** In theory, the least-connected users.
- **Effort:** L + running costs + a paid shortcode/provider. **Risk:** High — cost, provider dependency, and a bot that can be impersonated; also conflicts with the "no fake official channel" trust posture.
- **Recommendation:** **Park.**
- **Evidence that would change the call:** Pilot data showing a large audience segment that cannot reach the web version at all, plus a funded partner covering shortcode costs.

### C6. Radio / community-desk partnership scripts
- **Pitch:** Short, sourced radio scripts and desk posters (QR + genuine domain in large print) for the top guides, offered free to community radio and libraries.
- **Helps:** Low-literacy and offline audiences through trusted local voices.
- **Effort:** S–M (writing + design; distribution is partner-led). **Risk:** Low–medium — brand must not be presented as government; partners get the methodology page, not just logos.
- **Recommendation:** **Do next.**
- **Evidence that would change the call:** No partner interest after a small outreach round → keep posters downloadable only.

---

## D. Content expansion priorities

Sequencing logic: demand (search gaps + lived frequency) × harm-if-wrong guidance is absent × source availability. Every item below is a *draft-until-reviewed* guide in the existing system — Efe researches, Temi writes, Yewande reviews, Sule verifies links. Nothing publishes on research alone.

### D1. Banking & money completion set — Do next (S–M each)
Failed-transfer is live as a test guide; complete the cluster: unauthorised debit (urgent pathway), mistaken-recipient transfer, ATM cash-not-dispensed, excessive charges, account-blocked/ restriction reasons and how to query them. Highest-frequency, highest-anxiety cluster in the spec §12 backlog.

### D2. Identity & immigration — Do next (M each)
NIN enrolment + each correction type as separate guides (name, phone, DOB — never merged, per spec journey B), passport first application / renewal / lost passport (domestic vs overseas routes separated), visa-adjacent *preparation* only (document readiness, genuine appointment channels) — never eligibility determinations.

### D3. Work, recruitment & education — Do next (M)
Verify a recruitment advert is genuine (pairs with B1), JAMB/WAEC genuine portals and result-checking, NYSC mobilisation document prep, certificate retrieval from institutions — each with genuine-domain cards (A2).

### D4. Finance & NGX, carefully — Do next (M)
"Before you invest" cluster: verify a stockbroker/investment firm is SEC-licensed, what the NGX is in plain language, how dividends/unclaimed dividends work, spotting unlicensed schemes (B1 tie-in). **Education only — no recommendations, no return figures, no "best stocks" content, ever.** Risk: medium-high if tone slips into advice; Yewande gate must include a no-advice check.

### D5. Lagos state wave = wave 1 of the all-states rollout — Do next (M–L, Top 5 #4)
> Scope note (2026-12-03): Lagos is the first wave of `docs/ALL_STATES_ROLLOUT.md`, which covers all 36 states + FCT. This section describes wave 1 only; it is not the whole state scope.
Lagos first because the owner, the pilot audience and reviewer access are there: LASRRA/resident registration, Lagos tenancy basics (state law, evidenced), LASTMA/FRSC — state vs federal roles explained, Lagos health insurance (LASHMA) enrolment, Lagos business permits vs federal CAC (which is which), state tax (LIRS) basics. Each guide tags jurisdiction NG-LAG explicitly and states where a rule is Lagos-only.

### D6. After Lagos: all-states rollout by region — SUPERSEDED by docs/ALL_STATES_ROLLOUT.md
- **Owner instruction 2026-12-03:** all 36 states + FCT are in scope — Lagos is **wave 1**, not the whole scope. The earlier "park the sequence" recommendation below is superseded.
- **Phasing (ALL_STATES_ROLLOUT.md):** wave 2 = FCT + rest of South West; wave 3 = South South + South East; wave 4 = North Central; wave 5 = North West; wave 6 = North East. Demand evidence may re-order waves 2–6; wave 1 does not move.
- **Per state, non-negotiable:** Efe research → Sule genuineness → Yewande review on that state's OWN sources before anything publishes; Lagos facts are never copied onto another state.
- **Effort:** L per state. **Risk:** Medium — spreading thin produces shallow, stale state content; the wave structure exists precisely to prevent that.

### D7. Health & security services — Do next, narrow (M)
Health: NHIA enrolment basics, finding genuine hospital/insurance channels, medical-report/document processes. Security: verifying a police-related request is genuine, reporting channels (evidenced), what genuine FRSC/customs/police recruitment and notices look like (B1 tie-in). **No medical advice, no legal determinations** — preparation and genuine-channel guidance only. Risk: medium — highest reviewer bar; defer any topic a qualified reviewer can't check.

### D8. Business cluster completion — Do next (S–M)
Business name vs company (decision guide), post-registration obligations, verifying a registered business is genuine (CAC public search), TIN/tax registration preparation. Pairs naturally with D5 Lagos permits.

---

## E. Trust & earning (never paywall essentials — spec §15)

### E1. Tips jar — "Support HowDoI" (Top 5 #5)
- **Pitch:** A voluntary tips page (Paystack/Flutterwave link or bank transfer details) with a plain statement of what money funds (reviews, hosting), published running-cost summary, and zero feature gating.
- **Helps:** The project's sustainability; grateful users who ask how to support.
- **Effort:** S. **Risk:** Low–medium — payment details themselves become a scam target ("fake HowDoI account number"); the page needs the same genuine-verification treatment as any bank detail we publish, and amounts/costs stated must be real.
- **Recommendation:** **Do next — after the pilot has real visitors.** Building it before anyone uses the site is decoration.
- **Evidence that would change the call:** Users spontaneously asking how to donate during pilot → move to do-now.

### E2. Disclosed sponsorship of guide collections
- **Pitch:** A sponsor funds *review capacity* for a collection (e.g. "Student guides, supported by X"), labelled on every page, with a published rule: sponsors never see drafts early, never change a claim, never rank in search.
- **Helps:** Sustainability without ads or paywalls.
- **Effort:** M (policy + contracts, not code). **Risk:** Medium-high — perceived capture is the trust killer; needs the editorial-independence policy published *before* the first sponsor.
- **Recommendation:** **Do next** (policy first, sponsor later).
- **Evidence that would change the call:** Any sponsor asking for claim/link influence → walk away; that refusal is itself the evidence the policy works.

### E3. Institutional licensing / API for banks, schools, NGOs, LGA desks
- **Pitch:** Institutions license the verified guide content/API (with review dates and genuine-domain data) for their own help desks, under a licence that forces freshness dates to travel with the content.
- **Helps:** Sustainability at scale; multiplies reach through trusted local institutions.
- **Effort:** L (API, licence terms, freshness enforcement). **Risk:** Medium — stale third-party copies carrying our name; licence must allow withdrawal of superseded versions.
- **Recommendation:** **Park until 25–50 reviewed guides exist** — there is not yet enough verified inventory to license honestly.
- **Evidence that would change the call:** An institution approaches us first with a concrete use case → pilot with one partner, one collection.

### E4. Optional advanced document packs (paid)
- **Pitch:** Spec §15 allows optional advanced packs; free templates stay free — a paid pack would need to be clearly *extra* (e.g. worked multi-letter bundles).
- **Helps:** Marginal revenue.
- **Effort:** M. **Risk:** Medium — the line between "advanced extra" and "essential, paywalled" blurs under revenue pressure; high mission-drift risk for low return.
- **Recommendation:** **Park.**
- **Evidence that would change the call:** Repeated user requests for a specific bundle that is genuinely beyond the free templates, with the free path still complete without it.

### E5. Advertising / affiliate links
- **Recommendation:** **Do NOT build** — see §F.

---

## F. What NOT to build, and why

1. **No advertising, no affiliate links, no paid ranking.** Ads on a trust product invite exactly the scam advertisers we warn against; affiliate "official-looking" links destroy the genuine-link promise. Spec §15 bars paid ranking outright.
2. **No accounts / signup for reading, saving or tools.** Local storage already covers saving; accounts add breach liability (NDPA), friction, and a database of vulnerable users for zero user benefit at this stage. (Spec P2 voluntary sync stays parked until a real cross-device need is evidenced.)
3. **No NIN/BVN/OTP/PIN collection — in any feature, ever.** Not for "verification", not for letter templates, not in Check a Link (links only, and even those aren't stored). One feature asking for an OTP would teach users the exact behaviour scammers need.
4. **No submitting applications/complaints on the user's behalf, no "agent" service, no payment of official fees through HowDoI.** We prepare and point to the genuine channel (spec §1). Acting as intermediary creates fraud liability and impersonation risk.
5. **No ungrounded AI answers.** The grounded assistant stays P1/disabled until retrieval-only, citation-validated, abstaining behaviour is proven (spec §7). A chatbot that invents a fee is worse than an honest "no guide yet" page.
6. **No native mobile app (yet).** Install friction, store costs and update lag for an audience the mobile web + offline packs already serve; an app is also trivially impersonated in screenshots/stores. Revisit only with evidenced repeat-visit data.
7. **No community forum / comments at launch.** Moderation cost and scam-seeding risk (B4) with no staffed rota; feedback + guide requests already give the signal safely.
8. **No personalised medical, legal or investment determinations.** "May qualify / check with the authority" language only (spec §7); determinations create harm and liability the review bench cannot carry.
9. **No auto-translated language editions labelled as verified.** Machine translation may exist one day as a clearly-labelled draft aid for reviewers — never as published "verified" content (spec §1).
10. **No engagement machinery** — no streaks, push-notification nudges, infinite feeds or dark patterns. HowDoI succeeds when the visitor leaves and completes their task (spec §20 principle), not when time-on-site grows.

---

## G. Letter-generator follow-on templates (proposals — flagship in §header is approved/in build)

Ranking logic for follow-ons: frequency of the underlying problem × how badly a badly-written letter hurts × how safely the template can be written from approved, evidenced phrasing only. All follow-ons inherit the flagship rules: local-only, no AI, no invented fees/deadlines, conditional/escalation paragraphs, never ask for PIN/OTP/full account number, mailto + copy/print/download.

| Rank | Template | Pitch | Helps | Effort | Risk | Recommendation |
|---|---|---|---|---|---|---|
| G1 | **Consumer refund request** | Structured refund letter for goods/services not delivered or defective, with FCCPC escalation paragraph when the seller has refused | Online shoppers, anyone denied a refund | S (reuses flagship engine + conditional logic) | Low–medium — must not state refund entitlements/timelines that aren't evidenced | **Do next** — first follow-on after flagship |
| G2 | **General request letter** | A safe all-purpose formal request (records, corrections, information) with fill-in purpose/recipient and polite-close variants | Everyone facing an office that "wants it in writing" | S | Low — generic by design; risk is only vagueness, mitigated by guidance prompts per field | **Do next** |
| G3 | **Tenancy letters** | Rent-receipt request, repair-request, and notice/response letters, Lagos-tenancy-law-aware with jurisdiction warnings | Lagos tenants (and landlords) — pairs with D5 Lagos wave | M | Medium-high — tenancy is state law and fact-sensitive; template must flag "this is a draft, not legal advice" and needs careful Yewande/legal review | **Do next, after D5 Lagos research** — do not ship before the tenancy guide is evidenced |
| G4 | **Workplace letters** | Salary-delay query, leave request, resignation, and reference request drafts in professional tone | Employees, especially first formal jobs / NYSC | S–M | Medium — employment facts vary by contract; templates must stay neutral and never assert entitlements (leave days, notice periods) as law | **Park** — ship G1/G2 first; revisit with demand data |
| G5 | **School / institution letters** | Admission-deferral, transcript-request, fee-clarification letters | Students and parents (pairs with D3) | S | Low–medium | **Park** — bundle with the education wave (D3) if it proceeds |

**What would change these calls:** guide-request/feedback data showing a dominant unmet letter need (re-rank by evidence); the flagship's usage showing visitors mostly want escalation paragraphs (prioritise templates with regulator-escalation paths — G1, G3); reviewer capacity — templates are quick to write but each is a new surface for invented-fact risk, so Yewande's review queue, not Temi's writing speed, sets the pace.

---

## How the owner should use this list
Pick from the Top 5, or name any single item by its code (e.g. "do B2"). Adaugo re-ranks this backlog after each pilot/search-data review; items move only on evidence, not enthusiasm. Effort key: S = days, M = 1–3 weeks of crew time, L = a month or more / new capability.
