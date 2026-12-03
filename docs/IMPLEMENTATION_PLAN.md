# HowDoI — Implementation Plan
Status key: implemented / tested / blocked / planned. Date: 2026-12-03 (Africa/Lagos). Spec: HowDoI_Muse_Build_Plan.md v1.0 (§0–§20).

## Audit (M0)
- Environment: Node v24.22.1, npm 10.9.4, git 2.43.0. No local psql found — Postgres is **blocked locally**; local runtime uses a typed in-code data layer (see DECISIONS ADR-002) and full Postgres migrations ship in `db/migrations/`.
- No existing repo; new clean project at ~/workspace/howdoi. No deployment, no purchases, no paid APIs.

## Milestones
| Milestone | Scope | Status | Exit evidence |
|---|---|---|---|
| M0 discovery | Docs, ADRs, source policy, threat model | implemented | docs/ files in repo |
| M1 foundation | SSR app, design tokens, first vertical slice (failed transfer) | implemented/tested | build + curl route checks + unit tests |
| M2 trust/CMS | Claim evidence model, publication gate (unit-tested), source-monitor SSRF guard + diff (unit-tested), feedback redaction, admin auth gate | implemented (local demo auth) / tested (gate, guard, redaction) | tests/ |
| M3 public MVP | Topics, life events, directory, tools, SEO/sitemap, saved, request-guide | implemented for slice scope; only 1 published-test guide + 3 preview fixtures (NOT 25–50 reviewed guides — editorial capacity blocked) | routes list in README |
| M4 pilot | User pilot, legal/privacy review | planned — owner decision | — |
| M5 intelligence | Decision trees, grounded AI (/api/ask returns 501, disabled), Pidgin, offline packs | planned; minimal SW save-offline implemented for user-selected guide only | — |
| M6 expand | More states/languages/community | planned | — |

## Checklist
- [x] Homepage search-first, guide anatomy §4, checklist localStorage, letter generator local-only, CBN portal link
- [x] Search synonyms/Pidgin/misspelling tolerance in code; Postgres FTS+pg_trgm in migration
- [x] 11-source registry seeded needs_review, shown on /official-links
- [x] Publication gate rejects: missing evidence, overdue review, broken critical link, missing jurisdiction, self-approval on high-risk
- [x] Feedback/guide-request validation + redaction + in-memory rate-limit stub, file store under data/ (gitignored)
- [x] Admin login (env password, httpOnly signed session cookie) — staging-only; MFA = production requirement (planned)
- [x] Sitemap published only, robots, OG metadata, security headers
- [ ] Postgres integration/staging, Playwright screenshots, axe run, real human editorial review of the test guide — blocked/planned, see README Known limitations

## GUIDE_ANATOMY — visitor-facing link verification (added 2026-12-03, owner instruction)
Every guide MUST render verification publicly, not only in Sule's internal report. Template = failed-transfer guide; all future guides inherit this.

1. **Beside every official link** (source panel, step citations, and any portal CTA button): exact destination domain in plain text, a verification note, and date last checked.
   - `Verified genuine` (✅) may ONLY render when the source's data verdict is `genuine_verified` AND a corroborating official source is recorded. Enforced in code: `getLinkVerification()` in `src/lib/verification.ts` downgrades `genuine_verified` without corroboration to `unverified`, and a unit test guards it (`tests/verification.test.ts`).
   - Corroboration is shown as "Confirmed via <publisher>" with a tappable link to the corroborating official source.
   - `unverified` links render ⚠️ **"Not yet verified — check carefully before using"** — never dressed as official. This is the current, honest state of ALL registry links, including both CBN links (still `needs_review`): Sule's report is the only thing that may flip a verdict, by writing `linkVerdict` + `lastCheckedAt` + `corroboratingSource` on the `SourceRec` in `src/lib/data.ts`.
   - `fake_or_suspicious` renders ⛔ "Do not use this link"; `broken` renders ⚠️ "This link is broken".
2. **"How to confirm this yourself" box** on every guide (`ConfirmYourselfBox`, `src/components/verification.tsx`): 3 short steps — (1) check the address/domain letter by letter, (2) compare with the same link on the authority's own page, (3) never enter PIN/OTP/password on a complaint page. Plain words, light Pidgin where natural, icons + text (never colour alone).
3. **Components**: `VerificationNote` (full note, used in `SourcePanel` and beside portal CTAs), `VerificationBadge` (compact one-liner beside inline step citations), `ConfirmYourselfBox`. All server-rendered (works without JS), 44px touch targets on links, no jargon.
4. **Data model**: `SourceRec.linkVerdict?: LinkVerdict`, `lastCheckedAt?: string | null`, `corroboratingSource?: CorroboratingSource | null` — all optional; absent = unverified / not checked / no corroboration. Verdict type: `genuine_verified | unverified | fake_or_suspicious | broken` (Sule's skill verdicts). This is separate from the editorial `verificationStatus` — retrieved/link-checked is NOT genuine-verified.
