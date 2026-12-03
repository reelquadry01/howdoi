# Fixtures
Seed content lives in `src/lib/data.ts` (local repository, ADR-002). Status rules:
- `failed-bank-transfer` = published-test fixture for the vertical slice; claims are needs_review, fees/durations null (never invented).
- 3 preview fixtures (NIN correction, business registration, electricity billing) are NEVER returned by public search/API/sitemap and their guide pages state they are unpublished.
Postgres seed equivalent belongs with the migrations at production cutover.
