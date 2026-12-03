import { defineCloudflareConfig } from "@opennextjs/cloudflare";
// HowDoI on Cloudflare Pages (test deployment only — see docs/CLOUDFLARE_PAGES.md).
// No KV/R2/D1 bindings in this test build: content is the in-code repository (ADR-002),
// feedback persistence is local-only and returns errors rather than pretending to store on Pages.
export default defineCloudflareConfig({});
