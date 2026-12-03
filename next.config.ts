import type { NextConfig } from "next";
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'" },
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
