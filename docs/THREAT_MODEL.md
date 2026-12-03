# Threat Model (spec §13)
Assets: published guidance integrity, admin credentials/session, feedback store, source registry.
Threats & controls:
- Admin takeover: env secret, constant-time compare, httpOnly SameSite=Lax signed cookie, rate-limited login, MFA required in production (planned).
- Stored XSS: React escaping only; no dangerouslySetInnerHTML; CSP + security headers in next.config.ts.
- SQL injection: production layer must use parameterised queries only (migration/repo contract); local layer has no SQL.
- SSRF (source monitor): workers/source-monitor/guard.ts — http(s) only, blocks localhost/private/link-local/metadata IPs incl. 169.254.169.254, resolves-and-checks hostnames where possible, validates every redirect hop, size/time limits. Unit-tested.
- Prompt injection: AI disabled (P1); fetched page text is data, never instructions.
- Sensitive data leakage: feedback/request redaction of account-number/BVN/NIN/phone/card-like patterns before storage or logging; letter contents never leave the browser; no trackers on tool pages.
- Draft exposure: public API/search/sitemap read only published versions; draft/preview slugs return 404 from public API.
- Spam: length bounds, validation, per-IP in-memory rate-limit stub (production: shared store, planned).
