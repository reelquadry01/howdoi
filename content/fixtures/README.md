# Fixtures
Seed content lives in `src/lib/data.ts` (local repository, ADR-002). Status rules:
- `failed-bank-transfer` = published-test fixture for the vertical slice; claims are needs_review, fees/durations null (never invented).
- 3 preview fixtures (NIN correction, business registration, electricity billing) are NEVER returned by public search/API/sitemap and their guide pages state they are unpublished.
Postgres seed equivalent belongs with the migrations at production cutover.
- 2026-12-03 editorial batch: 6 DRAFT guides (first passport, NIN first enrolment, CAC business name, telecom/NCC escalation, electricity estimated billing, verify-a-stockbroker) added with status "draft" — same exclusion rules as previews (no public search/API/sitemap). Sources + Yewande review: docs/EDITORIAL_REVIEW_2026-12-03.md.
