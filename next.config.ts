import type { NextConfig } from "next";
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // CSP exception (ADR-014, owner decision 2026-12-04 "Enable google
  // translate"; security review by Damilola): the ONLY third-party
  // origins allowed anywhere are Google's Translate hosts, and only
  // for what the widget needs — its script (translate.google.com +
  // translate.googleapis.com + www.gstatic.com static assets), its
  // stylesheet, its attribution images, its translation API calls,
  // and its banner/menu frame (frame-src). Everything else stays
  // 'self'. The identical policy ships on Pages via public/_headers;
  // tests/google-translate.test.ts pins the two copies together.
  { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://translate.google.com https://translate.googleapis.com https://www.gstatic.com; style-src 'self' 'unsafe-inline' https://translate.googleapis.com https://www.gstatic.com; img-src 'self' data: https://foreignaffairs.gov.ng https://translate.google.com https://translate.googleapis.com https://www.gstatic.com; font-src 'self' data: https://www.gstatic.com; connect-src 'self' https://translate.google.com https://translate.googleapis.com; frame-src https://translate.google.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'" },
];
// Static-export mode (HOWDOI_STATIC_EXPORT=1) is used ONLY for the Cloudflare
// Pages test deployment (see docs/CLOUDFLARE_PAGES.md and scripts/build-static.mjs).
// In that mode the server-only routes (src/app/api, src/app/admin) are stashed
// out of the build by the script, and next.config headers() cannot apply —
// the same security headers are served on Pages via public/_headers instead.
// The default (Node) build is unchanged and keeps headers() here.
const isStaticExport = process.env.HOWDOI_STATIC_EXPORT === "1";
const nextConfig: NextConfig = {
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  ...(isStaticExport
    ? { output: "export" as const }
    : { async headers() { return [{ source: "/:path*", headers: securityHeaders }]; } }),
};
export default nextConfig;
