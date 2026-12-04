# Cloudflare Pages — test deployment

## REPEATABLE DEPLOY PROCESS (current, verified 2026-12-04)

**Manual direct-upload (works today, no GitHub secrets needed):**
1. Sync: `git fetch origin && git merge --ff-only origin/master` (preserve any uncommitted local edits; never force-push).
2. Build in a clean worktree **on the home filesystem** (a /tmp worktree once failed on the 512MB tmpfs during `npm ci`): `git worktree add --detach ~/workspace/howdoi-deploy-<sha> <sha>`.
3. Validate in the worktree: `npm ci` → `npm test` → `npm run typecheck` → `NEXT_PUBLIC_SITE_URL=https://howdoi-b97.pages.dev npm run build:static`. **Run `npm test` again AFTER the build** — the export-scan tests (public-notes, codes-selectors) only execute when `out/` exists; without a build they skip silently and leaks pass unnoticed (learned 2026-12-04: CI's "347 passed, 5 skipped" hid two real failures).
4. Deploy the existing project (never create a new one): `python3 ~/workspace/custom-connectors/custom.legacy-cloudflare/bin/cf-pages-deploy.py /home/hatch/workspace/howdoi-deploy-<sha>/out howdoi` (absolute path — the helper's legacy cwd makes relative paths fail). Uses the stored Cloudflare connector credential; never print or commit it.
5. Verify on the **production alias** https://howdoi-b97.pages.dev after it flips (allow ~1 minute): key routes 200 + feature markers; grep served pages for leak patterns (`needs_review`, `re-fetched`, staff names).
6. Remove the worktree when done.

**CI deploy (`.github/workflows/deploy-pages.yml`):** builds, validates, uploads the build as a run artifact, then deploys via wrangler. Both repository secrets were configured on 2026-12-04 (names only — values live in the owner's Cloudflare/GitHub accounts and never pass through this repo or its docs):
- `CLOUDFLARE_API_TOKEN` — a token with Pages: Edit on the account that owns project `howdoi` (set 2026-12-04T15:26:53Z)
- `CLOUDFLARE_ACCOUNT_ID` — that account's ID (set 2026-12-04T15:09:29Z)

**CI proof run (2026-12-04):** the merge of PR #2 (merge commit `11fa181`) triggered run [47373472426](https://github.com/reelquadry01/howdoi/actions/runs/47373472426) — the first master push with both secrets in place. CI's own test/typecheck/build steps passed and the **deploy step succeeded**: the production alias flipped to the PR #2 build (all new hub and guide routes verified serving 200 immediately afterwards). The run's conclusion was nevertheless *failure*: the post-deploy "Confirm public routes" step ran seconds after the deploy and hit a transient 404 while the new deployment was still propagating. Fix applied the same day: the confirm step now retries each route for up to ~3 minutes before failing. The push carrying that fix (and this note) is the second proof run; its outcome is recorded in the next "Latest deploy" entry. `.github/workflows/validate.yml` (PR validation) needs no secrets.

**Latest deploy (2026-12-04, Osas):** commit `11fa181` — the merge of PR #2 (service-guide tier, ADR-015) — deployed by CI (run 47373472426; see the proof-run note above), production alias verified serving all new routes. Validation at the merge commit: 368/368 tests post-build (0 skipped, export present), typecheck clean, 319 HTML pages. Previous deploy: commit `c3cec25` (deployment https://7eb5420c.howdoi-b97.pages.dev; 352/352 tests, 294 HTML pages; hydration #418 fix and purge round 2).

## Setup in repo
- `wrangler.toml` — project name `howdoi`, OpenNext worker entry `.open-next/worker.js`, `nodejs_compat`, ASSETS binding.
- `open-next.config.ts` — `@opennextjs/cloudflare` (v1.20.19) config, no KV/R2/D1 bindings.
- Scripts: `npm run pages:build` (opennextjs-cloudflare build), `npm run pages:deploy` (opennextjs-cloudflare deploy).
- Pages project **created** via the stored Cloudflare connector credential on 2026-12-03: project `howdoi`, subdomain **howdoi-b97.pages.dev**.

## Deploy attempt log
| Date | Path | Result |
|---|---|---|
| 2026-12-03 | `opennextjs-cloudflare deploy` (Workers-style upload via wrangler) | **Blocked**: API error on `/accounts/{id}/workers/scripts/howdoi/deployments` — "No access to the specified resource." The stored connector token can manage Pages projects (create/list verified) but lacks Workers Scripts deploy access, which the OpenNext deploy path requires. |
| 2026-12-03 | Pages direct upload of assembled OpenNext output (`wrangler pages deploy`, full `.open-next` tree as `_worker.js` advanced mode, Pages-format wrangler.toml with `nodejs_compat` inside the upload dir) | **Uploaded successfully** (deployment URLs issued, production alias howdoi-b97.pages.dev) **but the Worker returns HTTP 500 on every route.** Reproduced locally under `wrangler dev` (workerd): `Error: Dynamic require of "/.next/server/functions-config-manifest.json" is not supported` from NextNodeServer.getMiddlewareConfig inside the OpenNext server bundle. Assessment: version incompatibility between @opennextjs/cloudflare 1.20.19 and Next.js 16.5.0's server manifest loading — NOT an auth, config or code error (the same build serves correctly under `next start`). **The pages.dev test site is therefore NOT yet usable.** Fix paths: (a) upgrade @opennextjs/cloudflare when it supports Next 16.5, (b) pin Next to the adapter's supported range (conflicts with the security-patch floor — owner/CTO call), or (c) test on a Node host (e.g. Render free tier) where `npm start` already works. Do not claim the Pages test is live until a route returns 200. |

## To complete the deploy (owner/operator options)
1. Widen the Cloudflare token to include Workers Scripts: Edit (and Pages: Edit), then re-run `npm run pages:build && npm run pages:deploy`; **or**
2. Connect the private GitHub repo `reelquadry01/howdoi` in the Cloudflare dashboard (Pages → Create → Connect to Git) with build command `npx opennextjs-cloudflare build` — dashboard Git integration uses Cloudflare's own build credentials; **or**
3. Keep testing locally (`npm run build && npm start`) until the owner picks an option.

## Environment variables for the Pages test (set as encrypted Pages vars, never in repo)
- `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` — only if admin login is wanted on the test site.
- `NEXT_PUBLIC_SITE_URL=https://howdoi-b97.pages.dev` — for canonical/sitemap URLs.
Known Pages limitation: feedback/guide-request file storage (`data/*.jsonl`) is local-only; on Workers there is no writable filesystem, so those endpoints need the Postgres/D1 cutover (ADR-002) before they can store on Pages. The test deploy must not claim they persist there.

## RESOLVED — static-export test deployment LIVE (2026-12-03, Osas, howdoi-devops)

Owner delegated the choice ("do what you think is best"). Decision, in the order evaluated:

1. **Adapter upgrade — exhausted.** `@opennextjs/cloudflare` latest on npm is **1.20.19**, the version already installed. There is no newer adapter to upgrade to.
2. **Downgrade Next — REJECTED.** The Next.js security floor (local-nextjs-frontend-builder skill): Next 16.0.x needs ≥16.0.11 and React ≥19.2.4 for the RSC RCE (CVE-2025-55182, CVSS 10) and later DoS fixes. Pinning Next into OpenNext 1.20.19's older supported range would breach that floor. Not done.
3. **Static export — CHOSEN and LIVE.** Most HowDoI content is static (in-code catalogue, ADR-002). Changes made:
   - `/search` and `/official-links` now run **client-side** over the in-code catalogue (`src/components/search-client.tsx`, `official-links-client.tsx`, wrapped in Suspense) — fully functional with no server, in both builds.
   - `src/app/sitemap.ts` / `robots.ts` gained `export const dynamic = "force-static"`; `guides/[slug]/history` gained `generateStaticParams()` (both also correct in the Node build).
   - `next.config.ts`: `output: "export"` only when `HOWDOI_STATIC_EXPORT=1`; security headers move to `public/_headers` on Pages (verified live: CSP, X-Frame-Options, Referrer-Policy present).
   - `scripts/build-static.mjs` (`npm run build:static`) stashes server-only routes (`src/app/api`, `src/app/admin`) out of the export build and always restores them. `npm run pages:deploy-static` builds + direct-uploads `out/` to the Pages project.
   - Deploy used the stored connector's Pages direct-upload helper with an **absolute** path (the helper's legacy hardcoded cwd makes relative paths fail).

**Live verification (curl, 2026-12-03 ~22:10 UTC):**

| URL | Status |
|---|---|
| https://howdoi-b97.pages.dev/ | **200** (hero "What do you need to do today?" present) |
| https://howdoi-b97.pages.dev/search?q=failed+transfer | **200** |
| https://howdoi-b97.pages.dev/guides/failed-bank-transfer | **200** ("Not confirmed" cost, bank-first action present) |
| /topics, /official-links, /tools, /about, /life-events | **200** |
| /admin | 404 — expected on the static test (see trade-offs) |

Deployment-specific URL: https://984ab0e5.howdoi-b97.pages.dev (also 200 on all three key routes).

**Trade-offs of the static test (truthful):** `/admin` and `/api/*` do not exist on pages.dev; feedback and guide-request forms show their existing "could not be recorded" state there — nothing is silently lost or faked. Search, guides, checklist, letter generator, topics, life events and the official-links directory all work. The full server version remains the default Node build (`npm run build && npm start`, verified passing after these changes) for a Node host or for when OpenNext supports Next 16.5.

**Test note:** at the time of this deploy the suite showed 37/39 passing; the 2 failures are in the parallel SEO/research workstream's in-flight files (registry count 12→17 in `src/lib/data.ts`, and their new `tests/search-regression.test.ts` out-of-scope expectations vs new draft guides) — not in the deployment changes, which do not touch search logic or seed data. Owners of those files to reconcile.
