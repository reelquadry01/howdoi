# Cloudflare Pages — test deployment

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
