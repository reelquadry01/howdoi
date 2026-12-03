#!/usr/bin/env node
// Static-export build for the Cloudflare Pages TEST deployment.
// What it does, truthfully:
//  - Temporarily moves server-only routes (src/app/api, src/app/admin) out of
//    the tree — route handlers and cookie auth cannot run in a static export.
//    They remain fully functional in the default Node build (`npm run build`).
//  - Runs `next build` with HOWDOI_STATIC_EXPORT=1 (output: "export").
//  - Restores the moved routes even if the build fails.
// Trade-offs on the static test site (documented in docs/CLOUDFLARE_PAGES.md):
//  - /admin and /api/* do not exist there; feedback and guide-request forms
//    show their existing truthful "could not be recorded" state.
//  - Search and the official-links filter run client-side over the in-code
//    catalogue, so they work fully without a server.
import { execSync } from "node:child_process";
import { existsSync, renameSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const stash = path.join(root, ".static-stash");
const moves = ["api", "admin"].map((d) => ({
  from: path.join(root, "src", "app", d),
  to: path.join(stash, d),
}));

mkdirSync(stash, { recursive: true });
const moved = [];
try {
  for (const m of moves) {
    if (existsSync(m.from)) { renameSync(m.from, m.to); moved.push(m); }
  }
  execSync("npx next build", {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, HOWDOI_STATIC_EXPORT: "1", NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://howdoi-b97.pages.dev" },
  });
  console.log("\nStatic export complete: see out/");
} finally {
  for (const m of moved.reverse()) {
    if (existsSync(m.to)) renameSync(m.to, m.from);
  }
}
