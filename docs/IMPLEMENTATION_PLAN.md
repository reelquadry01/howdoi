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
