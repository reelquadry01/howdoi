# HowDoI

**Life doesn't come with a manual. Now it does.**

HowDoI is a free, no-signup public guide service for Nigerians at home and in the diaspora. It explains everyday official and practical tasks — bank disputes, government services, documents, money, and more — in plain English, with every fact checked against the institution's own official source before it is published.

**Live site:** https://howdoi-b97.pages.dev

## Why this exists

Getting simple things done in Nigeria often means conflicting blog posts, outdated PDFs, agents charging for information that should be free, and outright scams imitating official services. HowDoI's answer is a guide you can trust at a glance:

- **Verified, not scraped.** Every guide is checked against the institution's official domain, corroborated by an independent source, and shows the exact domain, the date it was last checked, and a "how to confirm this yourself" box. HTTPS alone is never treated as proof.
- **Plain English.** Written for a first-time visitor with low digital confidence, and tested with accessibility and low-end-device users in mind.
- **Interactive.** Each guide offers a step-by-step mode alongside read-all, so you can follow it one action at a time.
- **Private by design.** The letter tools (68 letter types — complaints, requests, applications) generate the finished letter entirely on the user's device. Nothing typed is sent to a server or stored.
- **Free, forever.** No accounts, no paywall for essentials. The project is sustained by voluntary tips and sponsorship.

## What's inside

- 9 published service guides (with more behind a named human-review gate), 6 topic hubs and 8 modules
- A contacts registry of 81 institutions, 54 independently verified
- 68 fill-in letter types with on-device generation
- Coverage that starts deep in Lagos and extends state by state across all 36 states + FCT, with per-state sources verified before anything is published
- 379 automated tests covering content integrity, link verification, accessibility semantics and the letter system

## Tech

Next.js (App Router), TypeScript, Tailwind CSS, deployed on Cloudflare Pages. Content is data-driven; the letter system is test-locked so unfilled fields render as clean writing lines and optional paragraphs stay opt-in.

## Run it locally

```bash
npm install
cp .env.example .env.local   # placeholder values are fine for the public site
npm run dev                  # http://localhost:3000
npm test                     # vitest suite
npm run typecheck && npm run lint
```

## Contributing

Corrections are the most valuable contribution: if a guide is wrong or out of date, open an issue with the official source that contradicts it. New guides go through the same verification and human-review gate as everything else — see `docs/` for the editorial and source policies.

## License

MIT — see [LICENSE](LICENSE).
