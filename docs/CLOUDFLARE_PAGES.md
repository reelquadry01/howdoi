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
| 2026-12-03 | Pages direct upload of assembled OpenNext output (`wrangler pages deploy`) | See git history / session report for the outcome of the fallback attempt. |

## To complete the deploy (owner/operator options)
1. Widen the Cloudflare token to include Workers Scripts: Edit (and Pages: Edit), then re-run `npm run pages:build && npm run pages:deploy`; **or**
2. Connect the private GitHub repo `reelquadry01/howdoi` in the Cloudflare dashboard (Pages → Create → Connect to Git) with build command `npx opennextjs-cloudflare build` — dashboard Git integration uses Cloudflare's own build credentials; **or**
3. Keep testing locally (`npm run build && npm start`) until the owner picks an option.

## Environment variables for the Pages test (set as encrypted Pages vars, never in repo)
- `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` — only if admin login is wanted on the test site.
- `NEXT_PUBLIC_SITE_URL=https://howdoi-b97.pages.dev` — for canonical/sitemap URLs.
Known Pages limitation: feedback/guide-request file storage (`data/*.jsonl`) is local-only; on Workers there is no writable filesystem, so those endpoints need the Postgres/D1 cutover (ADR-002) before they can store on Pages. The test deploy must not claim they persist there.
