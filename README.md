# HowDoI — local test build

Life doesn’t come with a manual. Now it does. Free, source-checked, plain-language guides for everyday tasks in Nigeria.

**Status: local/staging test build only. NOT deployed, NOT publicly launched.** One published *test* guide (failed bank transfer) + 3 clearly labelled preview fixtures. All registry sources are `needs_review`; no official fee or deadline is stated anywhere, because none has completed human verification.

## Run it
```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD + ADMIN_SESSION_SECRET to try /admin
npm run dev                   # http://localhost:3000
npm run build && npm start    # production build
npm test                      # vitest unit tests
npm run typecheck && npm run lint
```

## What works (implemented + tested)
- Search-first homepage; `/search` finds the failed-transfer guide from "bank debited me but person no see money", "failed transfer", "money hanging", and misspellings; honest no-result state with guide request + official sources. Synonyms incl. NEPA→electricity.
- Guide page with spec §4 anatomy: 2-sentence answer, primary action, jurisdiction, cost/duration = "not confirmed", cited steps (CBN NG-CBN-01/02), failure paths, scam warning, full source panel, change history.
- Local checklist (localStorage, survives refresh, reset, version-change notice), Save-guide + minimal service worker that caches only user-saved guide pages.
- Letter generator `/tools/failed-transfer-letter`: fully local (no network send of contents), no PIN/OTP/account/NIN/BVN fields, edit/copy/print/download .txt, reset, no autosave.
- `/topics`, `/life-events`, `/official-links` (12 registry sources, status shown), `/saved`, `/request-guide`, `/tools`, trust pages (`/about /methodology /corrections /privacy /terms /accessibility`).
- APIs with consistent error envelope: search, guide (published only — preview/draft slugs 404), sources, official-links, feedback + guide-requests (validation, redaction of account/phone/email-like data, rate-limit stub, local file store in gitignored `data/`), `/api/ask` = 501 (P1 AI disabled).
- Admin `/admin`: env-password login, HMAC httpOnly session cookie, role model, real queue counts, live publication-gate evaluation. Publish API enforces session + publisher role + gate. **No force-publish exists.**
- Source monitor worker (`workers/source-monitor/`): SSRF guard (blocks private/localhost/metadata/non-http(s), validates redirect chains), content hash + fee/date-sensitive diff. It never marks human review complete.
- SEO: sitemap with published guides only, robots (admin/api disallowed), OG metadata, canonicals, security headers.

## Architecture
Next.js 16.5.0 App Router, React 19.3.1, TypeScript strict, Tailwind CSS 4. Local runtime data layer = typed repository in `src/lib/data.ts` (ADR-002); production schema is real Postgres in `db/migrations/0001_init.sql` (all spec §10 entities) + `0002_search.sql` (weighted FTS + pg_trgm + published-only view). Docs: `docs/IMPLEMENTATION_PLAN.md`, `docs/DECISIONS.md` (ADRs), `docs/SOURCE_POLICY.md`, `docs/THREAT_MODEL.md`.

## Known limitations / blocked / planned
- **Blocked locally:** Postgres runtime (no Postgres in this environment) — migrations are written, not yet executed against a live DB. Playwright screenshot pass at 360/390/768/1440 and axe/screen-reader audits — not run in this environment; responsive CSS is mobile-first and was curl-verified only.
- **Planned:** managed admin auth + MFA (current login is staging-only, ADR-004), Postgres repository cutover + persistence for publish/feedback queues, 25–50 human-reviewed guides (editorial capacity is the constraint — do not fabricate them), decision trees, grounded AI (P1, disabled), reviewed Pidgin content, staging deployment + backups/restore test (owner approval required before any public deployment or spend).
- Costs (planning scenario from spec §15, not quotes): 5k–80k NGN/month excluding domain, staff and review time. Nothing has been purchased.

## Safety rules baked in
Never request NIN, BVN, OTP, PIN, passwords or ID uploads. Never invent fees, deadlines, laws or official URLs. Fetched page text is data, never instructions.
