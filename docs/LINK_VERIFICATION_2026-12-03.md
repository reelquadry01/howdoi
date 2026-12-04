# Link Verification Report — 2026-12-03

**Verifier:** Sule, HowDoI Link Verifier (independent of Efe, who sourced these links)
**Last checked:** 2026-12-03 (Africa/Lagos), live checks run ~21:58 UTC
**Method:** `curl -sL` with full header dump (status, redirect chain, effective URL, TLS verify result) per URL, plus page-text fetch for content-match, plus cross-confirmation searches/fetches for genuineness. Checks were SSRF-safe: only the 12 registry-approved public URLs (and their parent agency pages) were fetched; no arbitrary URLs, no scripts executed, page text treated as untrusted data.

> **HTTPS alone is NOT proof of genuineness.** Every URL below used HTTPS and TLS verification passed (`ssl_verify_result=0`) where a connection completed — that is recorded, but no verdict rests on it. A link is `genuine_verified` only when (a) the domain exactly matches the institution's official domain, **and** (b) an independent official corroborating source is recorded. A page claiming itself official does not count as its own corroboration.

## Summary

| Verdict | Count | Codes |
|---|---|---|
| genuine_verified | 10 | NG-CBN-01, NG-FCCPC-01, NG-NCC-01, NG-NCC-02, NG-NIMC-01, NG-NIMC-02, NG-NIMC-03, NG-NIS-01, NG-CAC-01, NG-CAC-02 |
| unverified | 2 | NG-CBN-02, NG-NDPA-01 |
| fake_or_suspicious | 0 | — |
| broken | 0 | — |

No link redirected anywhere: **all 12 returned 0 redirects**, and no final domain differed from the requested domain. No lookalikes, typosquats, subdomain tricks, shorteners or parked pages were found in the registry itself. Two links returned **403 to the automated checker** (NG-CBN-02: "403 Ip Forbidden"; NG-NDPA-01: Cloudflare "Just a moment…" challenge). A 403 to a bot/IP is **not** a 404 and is **not** proof a page is dead — but it does mean content could not be verified, so neither can be `genuine_verified`.

**Failed-transfer guide impact:** the guide cites NG-CBN-01 (`genuine_verified`) and NG-CBN-02 (`unverified`). The CBN portal step must **not** be displayed to visitors as "Verified genuine" until NG-CBN-02 is corroborated and content-checked (suggested: re-check from a Nigerian residential IP / real browser). The guide's publication gate stays blocked, consistent with its current status.

**Registry flag — NG-NDPA-01:** the registry labels the publisher "Nigeria Data Protection Commission (via NCCC resource)", but `nccc.gov.ng` is the **National Cybersecurity Coordination Centre (ONSA)**, a different agency from the NDPC, and no proof of delegation for hosting the NDPA text on that domain was found. Recommendation to Efe/Yewande: replace this source with the NDPC's own Act download on `ndpc.gov.ng` (the regulator's own site, which multiple sources confirm hosts the NDPA 2023) and re-verify. Until then this link stays `unverified` / `needs_review` and must not be presented as an official NDPC source.

---

## Per-link structured data (drop-in for guide/official-links UI)

```json
[
  {"registryCode":"NG-CBN-01","url":"https://www.cbn.gov.ng/FinInc/FinLit/LodgeComplaint.html","domain":"cbn.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://www.cbn.gov.ng/supervision/cpdcomgt.html","corroboratingSourceLabel":"CBN — Complaints Management (Consumer Protection) page, cbn.gov.ng"},
  {"registryCode":"NG-CBN-02","url":"https://complaintsportal.cbn.gov.ng/","domain":"complaintsportal.cbn.gov.ng","verdict":"unverified","lastChecked":"2026-12-03","corroboratingSourceUrl":null,"corroboratingSourceLabel":null},
  {"registryCode":"NG-FCCPC-01","url":"https://fccpc.gov.ng/consumers/complaint-handling/","domain":"fccpc.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://fccpc.gov.ng/about-us/faqs/","corroboratingSourceLabel":"FCCPC — FAQs page, fccpc.gov.ng (describes filing via the FCCPC website portal)"},
  {"registryCode":"NG-NCC-01","url":"https://consumer.ncc.gov.ng/consumer-complaints/procedure-to-file-a-complaint/","domain":"consumer.ncc.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://www.ncc.gov.ng/about-ncc/servicom-charter","corroboratingSourceLabel":"NCC — Servicom Charter, ncc.gov.ng (consumer complaint procedures + online complaint form)"},
  {"registryCode":"NG-NCC-02","url":"https://consumer.ncc.gov.ng/consumer-complaints/complaint-form","domain":"consumer.ncc.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://www.ncc.gov.ng/about-ncc/servicom-charter","corroboratingSourceLabel":"NCC — Servicom Charter, ncc.gov.ng (directs consumers to the online Complaint Form)"},
  {"registryCode":"NG-NIMC-01","url":"https://nimc.gov.ng/nin/","domain":"nimc.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://nimc.gov.ng/pdfs/FAQs_January_2019.pdf","corroboratingSourceLabel":"NIMC — FAQs (official PDF on nimc.gov.ng, directs the public to www.nimc.gov.ng for enrolment)"},
  {"registryCode":"NG-NIMC-02","url":"https://nimc.gov.ng/self-service-modifications/","domain":"nimc.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://nimc.gov.ng/pdfs/nimc-service-charter-february-2026.pdf","corroboratingSourceLabel":"NIMC — Service Charter (official PDF on nimc.gov.ng, references the Self-Service Portal for modifications)"},
  {"registryCode":"NG-NIMC-03","url":"https://nimc.gov.ng/nin/nin-modifications-adults/","domain":"nimc.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://nimc.gov.ng/pdfs/FAQs_January_2019.pdf","corroboratingSourceLabel":"NIMC — FAQs (official PDF on nimc.gov.ng, §3 Modification + fee appendix)"},
  {"registryCode":"NG-NIS-01","url":"https://passport.immigration.gov.ng/","domain":"passport.immigration.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://punchng.com/use-only-official-passport-visa-websites-nis-tells-nigerians-foreigners/","corroboratingSourceLabel":"NIS public statement (via Punch): NIS names https://passport.immigration.gov.ng as its only authorised passport platform"},
  {"registryCode":"NG-CAC-01","url":"https://www.cac.gov.ng/services/company-registration","domain":"cac.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://www.cac.gov.ng/","corroboratingSourceLabel":"CAC — homepage, cac.gov.ng (the Commission's own site; registration is its stated mandate)"},
  {"registryCode":"NG-CAC-02","url":"https://icrp.cac.gov.ng/","domain":"icrp.cac.gov.ng","verdict":"genuine_verified","lastChecked":"2026-12-03","corroboratingSourceUrl":"https://www.cac.gov.ng/services/company-registration","corroboratingSourceLabel":"CAC — Company Registration services page, cac.gov.ng (portal is a subdomain of CAC's own domain)"},
  {"registryCode":"NG-NDPA-01","url":"https://nccc.gov.ng/resources/nigeria-data-protection-act-2023","domain":"nccc.gov.ng","verdict":"unverified","lastChecked":"2026-12-03","corroboratingSourceUrl":null,"corroboratingSourceLabel":null}
]
```

"Verified genuine" may be shown to visitors **only** for `genuine_verified` rows. `unverified` rows stay visibly labelled unverified / needs review.

---

## Per-link detail

### NG-CBN-01 — CBN, "Lodge a complaint" guidance
- URL: https://www.cbn.gov.ng/FinInc/FinLit/LodgeComplaint.html · Expected domain: `cbn.gov.ng`
- HTTP status: **200** · Redirect chain: none (0 redirects) · Final domain: `www.cbn.gov.ng` · HTTPS: yes, TLS verify OK
- Domain match: **exact** — page sits on the CBN's own official domain; no off-domain hop
- Content match: **yes** — title "Complaint Lodgment | Central Bank of Nigeria"; body is the bank-first complaint guide (complain to your institution first, escalate to CBN Consumer Protection Department if unresolved), which is exactly what the guide's `claim-bank-first` and `claim-cbn-escalation` cite it for. Note the page's own timelines (2 weeks / 30 days for charges & loans) are on the page — the HowDoI guide correctly does not restate a single universal deadline
- Corroboration: CBN's separate Complaints Management page on cbn.gov.ng (above) describes the same institution-first → CPD escalation process
- **Verdict: genuine_verified**

### NG-CBN-02 — CBN Complaint Management Portal
- URL: https://complaintsportal.cbn.gov.ng/ · Expected domain: `complaintsportal.cbn.gov.ng`
- HTTP status: **403 "Ip Forbidden"** ("Web App - Unavailable") to both curl and the page fetcher · Redirect chain: none · Final domain: unchanged · HTTPS: connection established, TLS OK — but see genuineness note
- Domain match: host is a true subdomain of `cbn.gov.ng` (only the domain owner can create it; a subdomain scan also lists it under cbn.gov.ng) — no lookalike or off-domain redirect
- Content match: **could not be checked** — the server refuses this checker's IP, so the portal's actual content was not seen. Third-party guides describe it as CBN's Consumer Complaints Management System, but third-party description is not corroboration
- Corroboration: **none recorded** — no link to this portal was found on cbn.gov.ng pages fetched/searched in this run
- **Verdict: unverified** — live domain under CBN's own domain, but uncorroborated and content-unchecked; stays `needs_review`, must not be presented as verified official. Not `broken` (403-to-bot ≠ dead) and not `fake_or_suspicious` (no impersonation evidence). Re-check from a Nigerian IP / real browser and look for a parent-site link from cbn.gov.ng

### NG-FCCPC-01 — FCCPC, complaint handling
- URL: https://fccpc.gov.ng/consumers/complaint-handling/ · Expected domain: `fccpc.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact** — FCCPC's own domain; page banner itself reads "An official website of the Nigerian Government" (recorded, but not used as proof)
- Content match: **yes** — page describes the FCCPC web-based complaint portal, tracking code by email, and the 1–45 day redress window; matches the cited complaint-handling topic
- Corroboration: FCCPC's own FAQs page (distinct page, above) describes filing a complaint via the website portal/email/walk-in, consistent with this page
- **Verdict: genuine_verified**

### NG-NCC-01 — NCC, procedure to file a complaint
- URL: https://consumer.ncc.gov.ng/consumer-complaints/procedure-to-file-a-complaint/ · Expected domain: `consumer.ncc.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact** — subdomain of the NCC's own `ncc.gov.ng`
- Content match: **yes** — "Procedure To File A Complaint — NCC Consumer Portal": provider-first, then NCC via 622 toll-free, portal, or written complaint to the EVC, Consumer Affairs Bureau; matches the cited provider-first pathway
- Corroboration: (1) NCC parent site homepage (ncc.gov.ng) carries a "Consumer Portal / Consumer Affairs Bureau" section linking out to `consumer.ncc.gov.ng`; (2) NCC Servicom Charter on ncc.gov.ng sets out the same complaint procedure
- **Verdict: genuine_verified**

### NG-NCC-02 — NCC, consumer complaint form
- URL: https://consumer.ncc.gov.ng/consumer-complaints/complaint-form · Expected domain: `consumer.ncc.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact** — same NCC subdomain as NG-NCC-01
- Content match: **yes** — page is the actual complaint form (ticket ID, service provider, complaint type/description fields). HowDoI links out only and does not replicate its personal-data fields, per registry caveat
- Corroboration: same as NG-NCC-01 — parent ncc.gov.ng links to the consumer portal, and the Servicom Charter directs consumers to "our online Complaint Form"
- **Verdict: genuine_verified**

### NG-NIMC-01 — NIMC, NIN enrolment
- URL: https://nimc.gov.ng/nin/ · Expected domain: `nimc.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact** — NIMC's own domain
- Content match: **yes** — "The National Identification Number (NIN)": enrolment, eligibility (all citizens/legal residents from age 0), "Enrolling for and obtaining the NIN is FREE", collection at enrolment centres; matches the cited enrolment topic
- Corroboration: NIMC's official FAQ PDF hosted on nimc.gov.ng directs applicants to www.nimc.gov.ng and describes the same enrolment process
- **Verdict: genuine_verified**

### NG-NIMC-02 — NIMC, self-service modifications
- URL: https://nimc.gov.ng/self-service-modifications/ · Expected domain: `nimc.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact**
- Content match: **yes** — page describes online modification of name, phone, date of birth and address, and itself links the actual portal at `selfservicemodification.nimc.gov.ng` (also a true nimc.gov.ng subdomain). Drift note: the page's process is Paystack/NPC-certificate based — any HowDoI guide must follow this page, not the older in-person process, for the online route
- Corroboration: NIMC Service Charter PDF on nimc.gov.ng references the Self-Service Portal for modifications; NIMC has also publicly warned (Mar 2025 statement, widely reported) that modifications should only be done on its official self-service portal
- **Verdict: genuine_verified**

### NG-NIMC-03 — NIMC, NIN modifications (adults)
- URL: https://nimc.gov.ng/nin/nin-modifications-adults/ · Expected domain: `nimc.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact**
- Content match: **yes, with a scope warning** — this is the **in-person / enrolment-centre** adult modification process (walk in, Remita, ₦500 per field, ₦15,000 for date of birth), a different channel from NG-NIMC-02's online self-service. The fees on this page match NIMC's FAQ appendix (₦500 modifications, ₦15,000 DoB), so no fee drift was detected against that source — but the two NIMC pages must never be merged into one workflow (registry caveat stands)
- Corroboration: NIMC FAQ PDF on nimc.gov.ng, §3 Modification + Appendix II fees
- **Verdict: genuine_verified** (genuine and on-topic; the channel-confusion risk is an editorial issue for Yewande, not a link-genuineness failure)

### NG-NIS-01 — NIS, passport application portal
- URL: https://passport.immigration.gov.ng/ · Expected domain: `passport.immigration.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact** — subdomain of the NIS's own `immigration.gov.ng`
- Content match: **yes** — "Nigerian Immigration Services | Passport": fresh application, renewal/re-issue, correction of data, appointment booking; matches the cited domestic passport portal
- Corroboration: NIS has publicly stated (statement carried by Punch, above) that "the only authorised platform for passport payments for Nigerians (at home and in diaspora) is https://passport.immigration.gov.ng"; the NIS parent site immigration.gov.ng presents the same online passport application service
- **Verdict: genuine_verified**

### NG-CAC-01 — CAC, company registration services
- URL: https://www.cac.gov.ng/services/company-registration · Expected domain: `cac.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact** — CAC's own domain
- Content match: **yes, with a presentation note** — page is headed "Company Registration" with step-by-step registration content; the text extractor landed first on a sub-section (conversion/re-registration of private companies), so a human opening it should confirm the general steps are prominent. Topic match holds; no fee schedule was taken from this page (registry caveat stands)
- Corroboration: CAC homepage on the same official domain presents company/business registration as the Commission's service
- **Verdict: genuine_verified**

### NG-CAC-02 — CAC registration portal (iCRP)
- URL: https://icrp.cac.gov.ng/ · Expected domain: `icrp.cac.gov.ng`
- HTTP status: **200** · Redirects: none · Final domain: unchanged · HTTPS: yes, TLS OK
- Domain match: **exact** — subdomain of CAC's own `cac.gov.ng`; only CAC can delegate subdomains of its domain
- Content match: **yes** — landing page reads "Welcome to the Official Company Registration Portal (CRP) of the Corporate Affairs Commission, Federal Republic of Nigeria", with public search, sign-up/login and registration steps (self-description recorded as content evidence, not as the corroboration)
- Corroboration: CAC's company-registration services page on cac.gov.ng (NG-CAC-01, itself genuine_verified) is the parent agency page for the registration service this portal performs
- **Verdict: genuine_verified**

### NG-NDPA-01 — "Nigeria Data Protection Act 2023" via NCCC
- URL: https://nccc.gov.ng/resources/nigeria-data-protection-act-2023 · Expected domain (as registered): `nccc.gov.ng`
- HTTP status: **403** — Cloudflare "Just a moment…" bot challenge to both curl and the page fetcher · Redirects: none · Final domain: unchanged · HTTPS: connection established
- Domain match: **problem** — the domain exactly matches the *registered* domain, but the registered publisher is wrong/misleading: `nccc.gov.ng` belongs to the **National Cybersecurity Coordination Centre (Office of the National Security Adviser)**, not the Nigeria Data Protection Commission. NCCC is a genuine .gov.ng agency (AFRINIC record ORG-NCCC1-AFRINIC; its own event portal cites the NDPA as a law it works under), so this is **not** an impersonation site — but no proof of delegation/authorisation for NCCC to serve as the NDPA's official source was found, and the Act's own regulator is the NDPC (`ndpc.gov.ng`), which hosts the Act itself
- Content match: **could not be checked** — bot challenge blocked all fetches, so whether the page still carries the Act text is unverified
- Corroboration: **none recorded** for this URL as an NDPC source
- **Verdict: unverified** — stays `needs_review`; must not be presented to visitors as an official NDPC source. Recommended fix (for Efe/Yewande, not done here): swap the registry entry to the NDPC's own Act page/download on ndpc.gov.ng and re-run this verification

---

## Failed-transfer guide — link-by-link

| Guide link | Verdict | Note |
|---|---|---|
| NG-CBN-01 (complain to your bank first; escalate to CBN CPD) | genuine_verified | Content on the page supports both claims as cited |
| NG-CBN-02 (CBN Complaint Management Portal, "open the portal" step) | unverified | Portal domain is genuinely under cbn.gov.ng, but content was 403-blocked to this checker and no parent-site corroboration was captured. Do not label "Verified genuine" in the UI; keep the guide's gate blocked pending a successful re-check |

## Checks run / tooling notes

- Source-monitor SSRF guard tests (`tests/evidence.test.ts`, incl. private-IP, metadata-host, scheme and redirect-chain cases): **passed** as part of a 28-test run (27 passed). The single failure in that run was in `tests/misc.test.ts` seed-integrity — the registry count assertion (expected 12) — because another crew's in-progress edits had expanded `SOURCES` to 17 entries (adding NG-NIS-02, NG-CAC-03, NG-NERC-01, NG-SEC-01, NG-NGX-01) during this verification. Those 5 new sources were **not** part of this job and are **not verified by this report**; the count failure is flagged here for the editorial/QA crews, not fixed here (their files, their workstream).
- This checker never updates human-review dates: every source above remains `verificationStatus: needs_review` in the data until Yewande's human review, regardless of the genuineness verdicts here. Genuineness (this report) and human content review are separate gates.
- Next scheduled re-check concept (per spec §6.3): critical links (NG-CBN-01, NG-CBN-02, NG-NIS-01, NG-CAC-02) daily; others weekly. NG-CBN-02 and NG-NDPA-01 need an out-of-band re-check first (Nigerian IP / real browser for the portal; registry replacement for NDPA).

---

# Second pass — 2026-12-03 (applied to site data)

**What changed in `src/lib/data.ts`:** Sule's 10 `genuine_verified` verdicts from the first pass above are now written into the source records (`linkVerdict`, `lastCheckedAt: 2026-12-03`, `corroboratingSource` exactly as in the drop-in JSON). The 13 sources added after the first pass were then verified Sule-style (exact official domain + live content match + independent official corroboration). Result: **23 of 25 registry sources are now `genuine_verified`**; the only unverified entries are **NG-CBN-02** (unchanged — 403 to automated checks, no parent-site corroboration; must NOT show "Verified genuine") and **NG-NDPA-01** (re-pointed, awaiting re-verification — see below).

**Method note / honesty disclosure:** checks were run with the browser page fetcher and search. Mid-run the fetcher hit an upstream rate limit (HTTP 429 from the fetch service — not from the target sites), so four corroborating homepages (NGX Group, SMEDAN, LSETF, LIRS) could not be re-fetched in this pass; for those, domain identity rests on the live-fetched target page on the exact official domain plus search-indexed official pages/documents on the same domain, as recorded per link below. No verdict rests on HTTPS alone.

## NDPA registry fix (NG-NDPA-01) — DONE
- **Before:** `https://nccc.gov.ng/resources/nigeria-data-protection-act-2023` (National Cybersecurity Coordination Centre, ONSA — a different agency; no proof of delegation).
- **After:** `https://ndpc.gov.ng/` — the NDPC's own site, verified live 2026-12-03 (page title "Nigeria Data Protection Commission – NDPC"; its About/FAQ pages on the same domain present the Nigeria Data Protection Act 2023 as the Commission's governing Act).
- Publisher corrected to "Nigeria Data Protection Commission (NDPC)". **Verdict stays `unverified`** (`linkVerdict: "unverified"`, no corroboration) — Sule must re-verify this new entry, including pinning the exact Act download on ndpc.gov.ng (the Act PDF is served via the site's file host, so the precise registry URL for the Act itself needs his call).

## Second-pass per-link verdicts

| Code | Domain | Target page live + content match | Corroboration recorded | Verdict |
|---|---|---|---|---|
| NG-NIS-02 | immigration.gov.ng | Yes — Passports page: requirements + fresh-application steps, matches registry title | NIS homepage, immigration.gov.ng ("Everything Passport"; applications online) | genuine_verified |
| NG-CAC-03 | icrp.cac.gov.ng | Yes — iCRP FAQ: name reservation, AV Code, BN registration steps | CAC Company Registration services page, cac.gov.ng (NG-CAC-01, first-pass verified) | genuine_verified |
| NG-NERC-01 | nerc.gov.ng | Yes — Complaints & redress FAQ: DisCo CCU first, 15 working days, Forum, head office | NERC homepage, nerc.gov.ng (fetched live) | genuine_verified |
| NG-SEC-01 | sec.gov.ng | Yes — Find a Registered Operator: verify CMO credentials/status | SEC Nigeria homepage, sec.gov.ng (fetched live) | genuine_verified |
| NG-NGX-01 | ngxgroup.com | Yes — Status of Trading License Holders download page (list as at 16 Nov 2026) | NGX Group official site, ngxgroup.com (homepage fetch rate-limited; domain identity confirmed via the Group's own listing documents published on this domain; NGX is SEC-regulated) | genuine_verified |
| NG-CBN-03 | cbn.gov.ng | Yes — MSMEs page lists MSMEDF, AGSMEIS, CIFI, TCF, NYIF, YEDP, TIES | CBN Complaints Management page, cbn.gov.ng (distinct CBN page fetched in first pass) | genuine_verified |
| NG-BOI-01 | boi.ng | Yes — homepage: MyBOI Portal for all facilities, FG ₦75bn MSME programme | BOI About page, boi.ng ("Nigeria's oldest and most successful DFI", mandate/subsidiaries) | genuine_verified |
| NG-SMEDAN-01 | smedan.gov.ng | Yes — SSP page: capacity building, market access, funding opportunities; not a lender | SMEDAN official site, smedan.gov.ng (homepage fetch rate-limited; SSP page live on the Agency's exact .gov.ng domain; SMEDAN–CAC programme independently reported) | genuine_verified |
| NG-LSETF-01 | lsetf.ng | Yes — MSME Loan Programme: 9% p.a., Micro ₦50k–₦500k, SME ₦500k–₦5m, requirements | LSETF official site, lsetf.ng (Fund established by the Lagos State Employment Trust Fund Law 2016, per its own annual report on this domain) | genuine_verified |
| NG-NRS-01 | nrs.gov.ng | Yes — Rev360 FAQ PDF: Rev360 replaces TaxPro Max; Tax ID auto-generated, retrieval at taxid.nrs.gov.ng | NRS Get-a-Tax-ID page, nrs.gov.ng (NG-NRS-02, fetched live, consistent process) | genuine_verified |
| NG-NRS-02 | nrs.gov.ng | Yes — Get a Tax Identification Number (TIN) page on NRS's own site | NRS Rev360 FAQ PDF, nrs.gov.ng (NG-NRS-01, fetched live; describes Tax ID generation/retrieval) | genuine_verified |
| NG-LIRS-01 | lirs.gov.ng | Yes — LIRS FAQs: PayerID creation via e-Tax (BVN + DoB; corporate via CAC Reg No.) | LIRS official site, lirs.gov.ng (homepage fetch rate-limited; FAQ live on LIRS's exact domain; LSETF's Lagos-State programme page requires a LIRS Tax ID) | genuine_verified |
| NG-NIMC-04 | nimc.gov.ng | Yes — NIMC FAQs Jan 2019 PDF (fetched by Sule in pass 1 as corroboration; content retrieved by editorial crew) | NIMC NIN page, nimc.gov.ng (NG-NIMC-01, first-pass verified) | genuine_verified |

**Flag for Efe (not changed here):** NG-LIRS-01's registry URL is `http://` with social tracking parameters (`utm_source=ig…`). Recommend cleaning it to `https://lirs.gov.ng/faq` in the registry — the page is genuine either way; this pass did not alter the URL.

**Unverified after this pass:** NG-CBN-02 (unchanged, see first pass) and NG-NDPA-01 (new NDPC entry, re-verification pending). No source is `fake_or_suspicious` or `broken`.

---

# Pass 2 — 2026-12-03 (new-wave sources: banking, Wave 2B, codes, New to Nigeria + re-verifications)

**Scope:** the ~51 sources that landed after the passes above (banking wave, Wave 2B, Codes Devices & Security, New to Nigeria), the re-verification of the re-pointed NG-NDPA-01, and one more attempt at NG-CBN-02. Same Sule standard: exact official domain + live content match + independent official corroboration recorded. HTTPS alone is never proof of genuineness — no verdict in this pass rests on it.

**Result: 68 of 77 registry sources are now `genuine_verified`** (23 before this pass, **45 newly verified**). **9 stay unverified** — two with loud flags (NG-CSCS-01 staging URL, NG-CBN-13 broken/404), the CBN complaints portal (NG-CBN-02, still 403 and uncorroborated), NG-NPF-01 and NG-NHIA-01 (live and content-matching, corroboration not yet captured), and four pages the checker could not fetch at all (fetcher rate limit — a checker limitation, not a finding about those sites). Nothing was found to be a lookalike or impersonation domain (`fake_or_suspicious`: none).

**Method / honesty disclosure:** all target pages and corroborating pages were fetched live on 2026-12-03 unless stated. The fetcher again hit an upstream rate limit (HTTP 429 from the fetch service, not from target sites) part-way through the codes batch; the four unfetched pages are named below and stay unverified. Corroboration for same-institution subdomains (consumer.ncc.gov.ng, home.sec.gov.ng, contactcentre.nibss-plc.com.ng, nigeriadriverslicence.frsc.gov.ng, cvr.inecnigeria.org, results.neco.gov.ng, m.nipc.gov.ng) is the institution's own parent-domain page, fetched live, exactly as in earlier passes.

## Accounts & BVN — 13 newly verified (group was 0 verified)

| Code | Domain | Corroboration recorded | Verdict |
|---|---|---|---|
| NG-CBN-04 | cbn.gov.ng | NIBSS BVN page, nibss-plc.com.ng | genuine_verified |
| NG-CBN-05 | cbn.gov.ng | CBN Lodge a Complaint page, cbn.gov.ng (NG-CBN-01) | genuine_verified |
| NG-CBN-06 | cbn.gov.ng | CBN Lodge a Complaint page, cbn.gov.ng (NG-CBN-01) | genuine_verified |
| NG-CBN-07 | cbn.gov.ng | CBN Lodge a Complaint page, cbn.gov.ng (NG-CBN-01) — the 2018 CPD FAQ carrying the 72-hour ATM rule | genuine_verified |
| NG-CBN-08 | cbn.gov.ng | CBN Complaints Management page, cbn.gov.ng | genuine_verified |
| NG-CBN-09 | cbn.gov.ng | CBN Complaints Management page, cbn.gov.ng | genuine_verified |
| NG-CBN-10 | cbn.gov.ng | CBN BVN page, cbn.gov.ng (NG-CBN-04) | genuine_verified |
| NG-CBN-11 | cbn.gov.ng | CBN BVN page, cbn.gov.ng (NG-CBN-04) | genuine_verified |
| NG-CBN-12 | cbn.gov.ng | CBN Lodge a Complaint page, cbn.gov.ng (NG-CBN-01) | genuine_verified |
| NG-NIBSS-01 | nibss-plc.com.ng | CBN BVN page, cbn.gov.ng — names NIBSS as BVN operator/database holder | genuine_verified |
| NG-NIBSS-02 | contactcentre.nibss-plc.com.ng | NIBSS BVN page, nibss-plc.com.ng (NG-NIBSS-01) | genuine_verified |
| NG-NIBSS-03 | nibss-plc.com.ng | CBN BVN page, cbn.gov.ng (NG-CBN-04) | genuine_verified |
| NG-NIBSS-04 | nibss-plc.com.ng | NIBSS BVN page, nibss-plc.com.ng (NG-NIBSS-01) | genuine_verified |

## Dividends, shares & market — 6 newly verified (group was 0 verified)

| Code | Domain | Corroboration recorded | Verdict |
|---|---|---|---|
| NG-NDIC-01 | ndic.gov.ng | NDIC homepage, ndic.gov.ng (fetched live) — the 2 May 2024 MD/CE address on the ₦5m/₦2m coverage review | genuine_verified |
| NG-SEC-02 | home.sec.gov.ng | SEC Find a Registered Operator, sec.gov.ng (NG-SEC-01) — SEC's main domain; home. is its own subdomain | genuine_verified |
| NG-SEC-03 | home.sec.gov.ng | SEC Find a Registered Operator, sec.gov.ng (NG-SEC-01) | genuine_verified |
| NG-SEC-04 | sec.gov.ng | SEC homepage, sec.gov.ng | genuine_verified |
| NG-DMO-01 | dmo.gov.ng | DMO homepage, dmo.gov.ng (fetched live) | genuine_verified |
| NG-FCCPC-02 | fccpc.gov.ng | FCCPC FAQs, fccpc.gov.ng (NG-FCCPC-03) | genuine_verified |

## Wave 2A leftovers — 4 newly verified

| Code | Domain | Corroboration recorded | Verdict |
|---|---|---|---|
| NG-FCCPC-03 | fccpc.gov.ng | FCCPC Complaint handling, fccpc.gov.ng (NG-FCCPC-01) | genuine_verified |
| NG-FRSC-01 | nigeriadriverslicence.frsc.gov.ng | FRSC homepage, frsc.gov.ng (fetched live; driver's licence is an FRSC service; portal is its subdomain) | genuine_verified |
| NG-INEC-01 | cvr.inecnigeria.org | INEC homepage, inecnigeria.org (fetched live; links directly to cvr.inecnigeria.org) | genuine_verified |
| NG-NPC-01 | nationalpopulation.gov.ng | NPC homepage, nationalpopulation.gov.ng (fetched live) | genuine_verified |

## Education — 9 newly verified (group was 0 verified); NG-NHIA-01 held (below)

| Code | Domain | Corroboration recorded | Verdict |
|---|---|---|---|
| NG-JAMB-01 | jamb.gov.ng | JAMB Mandate page, jamb.gov.ng (NG-JAMB-02) | genuine_verified |
| NG-JAMB-02 | jamb.gov.ng | JAMB homepage, jamb.gov.ng (NG-JAMB-01) | genuine_verified |
| NG-NYSC-01 | nysc.gov.ng | NYSC homepage, nysc.gov.ng (NG-NYSC-03) | genuine_verified |
| NG-NYSC-02 | nysc.gov.ng | NYSC Online Registration page, nysc.gov.ng (NG-NYSC-01 — lists nysc.gov.ng among NYSC's official addresses) | genuine_verified |
| NG-NYSC-03 | nysc.gov.ng | NYSC Online Registration page, nysc.gov.ng (NG-NYSC-01) | genuine_verified |
| NG-PENCOM-01 | pencom.gov.ng | PenCom FAQ pages, pencom.gov.ng (NG-PENCOM-02) | genuine_verified |
| NG-PENCOM-02 | pencom.gov.ng | PenCom CPS FAQ document (official PDF), pencom.gov.ng (NG-PENCOM-01) | genuine_verified |
| NG-NECO-01 | neco.gov.ng | NECO Results portal, results.neco.gov.ng (NG-NECO-02) | genuine_verified |
| NG-NECO-02 | results.neco.gov.ng | NECO homepage, neco.gov.ng (NG-NECO-01) | genuine_verified |

## Codes, Devices & Security — 7 newly verified; 4 not fetched (below)

| Code | Domain | Corroboration recorded | Verdict |
|---|---|---|---|
| NG-NCC-04 | consumer.ncc.gov.ng | NCC Servicom Charter, ncc.gov.ng | genuine_verified |
| NG-NCC-05 | ncc.gov.ng | NCC Servicom Charter, ncc.gov.ng | genuine_verified |
| NG-NCC-06 | ncc.gov.ng | NCC Servicom Charter, ncc.gov.ng | genuine_verified |
| NG-MTN-01 | mtn.ng | MTN Nigeria homepage, mtn.ng (fetched live) — SIM-security page states MTN's default SIM PIN and SIM-lock steps | genuine_verified |
| NG-LAGOS-01 | lagosstate.gov.ng | Lagos State Citizens Gate, citizensgate.lagosstate.gov.ng (fetched via official listing) | genuine_verified |
| NG-GTB-01 | gtbank.com | GTBank homepage, gtbank.com (fetched live) | genuine_verified |
| NG-UBA-01 | ubagroup.com | UBA homepage, ubagroup.com (fetched live) | genuine_verified |

## New to Nigeria — 5 newly verified; 1 broken (below)

| Code | Domain | Corroboration recorded | Verdict |
|---|---|---|---|
| NG-NIS-03 | immigration.gov.ng | NIS homepage, immigration.gov.ng | genuine_verified |
| NG-FAAN-01 | faan.gov.ng | FAAN homepage, faan.gov.ng (fetched live) | genuine_verified |
| NG-NCC-03 | ncc.gov.ng | NCC Servicom Charter, ncc.gov.ng | genuine_verified |
| NG-NIPC-01 | m.nipc.gov.ng | NIPC homepage, nipc.gov.ng (fetched live; identical official OSIC contacts — m. is NIPC's own subdomain) | genuine_verified |
| NG-LAMATA-01 | lamata-ng.com | Lagos State Citizens Gate Departments & Agencies listing, citizensgate.lagosstate.gov.ng — lists LAMATA's website as lamata-ng.com. Non-.gov.ng domain, verified via the state government's own listing (recorded delegation proof, per spec §6.1) | genuine_verified |

## Re-verifications

| Code | Outcome |
|---|---|
| NG-NDPA-01 (ndpc.gov.ng) | **Now genuine_verified.** Homepage fetched live (Nigeria Data Protection Commission; info@ndpc.gov.ng); corroborated by the FCCPC FAQ, which names the NDPC as Nigeria's data-protection authority. The earlier "stays unverified" note in the registry caveat has been replaced. Tests updated accordingly (the verified-set pin and the NDPA/tools assertions now reflect pass 2). |
| NG-CBN-02 (complaintsportal.cbn.gov.ng) | **Still unverified — stated plainly.** Re-attempted 2026-12-03: still HTTP 403 to automated checks, and no page on cbn.gov.ng linking to this portal has been found in any pass. It must NOT show a "Verified genuine" badge. A check from a Nigerian IP / real browser is still owed. |

## ⚠️ FLAGS — read before citing anything near these

1. **NG-CSCS-01 — STAGING URL, stays unverified.** The registered URL is `https://staging.cscs.ng/2016/07/...` — the page literally titles itself "CSCS Staging". The 2016 dematerialisation article content is genuinely CSCS's, but a staging environment is not CSCS's official public address and staging content can differ from production. **Efe: replace with the production cscs.ng equivalent; Sule will re-verify. Do not present this link as CSCS's official address meanwhile.**
2. **NG-CBN-13 — BROKEN (404), stays unverified.** The registered BDC press-release URL returned HTTP 404 on cbn.gov.ng when fetched live. The document is not at that address. **Efe: re-source the correct CBN URL; do not cite until re-verified.**
3. **NG-NPF-01 (possap.gov.ng) — live, content matches, stays unverified.** The portal fetched live and is plainly the Police Specialized Services Automation Project (character-certificate service matches the guide). But no link from the Nigeria Police Force's own police.gov.ng naming possap.gov.ng was captured in this pass — only third-party coverage — so under Sule's standard the corroboration is not yet on record. Pass 3: capture the police.gov.ng cross-reference.
4. **NG-NHIA-01 (nhia.gov.ng) — live, content matches, stays unverified.** Homepage fetched (NHIA Act 2022 content; "formerly NHIS" basis confirmed). No independent official corroborating page was captured in this pass. Pass 3 item.
5. **Not fetched (checker rate limit, HTTP 429 from the fetch service — NOT a finding about these sites):** NG-SAMSUNG-01 (samsung.com/uk support — pass 3 must also confirm UK-region guidance fits Nigerian-sold devices), NG-APPLE-01 (support.apple.com en-euro variant), NG-FRSC-02 (frsc.gov.ng/contact-us — the FRSC homepage WAS fetched and is genuine, so the domain is not in doubt; this page itself is unchecked), NG-FBN-01 (firstbankgroup.com USSD page — note the registered URL contains a double slash, `ng//personal/...`; Efe to confirm the canonical URL). All four stay unverified and are queued for pass 3.

**Data changes in this pass:** `src/lib/data.ts` — 45 sources gained `linkVerdict: "genuine_verified"`, `lastCheckedAt: "2026-12-03"` and a recorded `corroboratingSource`; NG-CBN-02, NG-CSCS-01, NG-CBN-13, NG-NPF-01 and NG-NHIA-01 carry explicit `linkVerdict: "unverified"` with the reason written into each registry caveat; the four unfetched entries carry the rate-limit note in their caveats. `tests/verification.test.ts` and `tests/tools.test.ts` updated to pin the pass-2 verified set (the guard invariant — genuine_verified requires corroboration — is unchanged and green). Full suite: 184/184 tests pass; production build passes.

---

# Pass 3 — 2026-12-04 (rate-limited leftovers from pass 2 + CBN portal, third attempt)

**Scope:** the four sources pass 2 could not fetch (fetcher HTTP 429), plus one more attempt at NG-CBN-02 from a fresh angle. Fetches were spaced ~25s apart; no 429 recurred. Same Sule standard: exact official domain + live content match + independent official corroboration recorded. HTTPS alone is never proof of genuineness — no verdict in this pass rests on it.

**Result: 75 of 77 registry sources are now `genuine_verified`** (71 before this pass — 68 from pass 2 plus the three 2026-12-04 registry fixes for NG-CSCS-01, NG-CBN-13 and NG-NHIA-01 — **+4 newly verified**). **2 stay unverified:** NG-CBN-02 (portal, third attempt, still uncorroborated — see below) and NG-NPF-01 (live, corroboration still not captured). Nothing was found to be a lookalike or impersonation domain (`fake_or_suspicious`: none).

| Code | Domain | What was fetched | Corroboration recorded | Verdict |
|---|---|---|---|---|
| NG-FRSC-02 | frsc.gov.ng | Contact page fetched live 2026-12-04 — content matches (Toll Free: 122; 0700-CALL-FRSC; info@frsc.gov.ng; HQ 4 Maputo St, Zone 3, Wuse, Abuja) | FRSC homepage, frsc.gov.ng (fetched live in pass 2) | genuine_verified |
| NG-SAMSUNG-01 | samsung.com | UK support page fetched live — content matches the cited steps exactly (Biometrics and security → Other security settings → Set up SIM card lock → Lock SIM card → PIN; default PIN depends on provider / is on the SIM's original packaging). Page shows "Updated: 5th June, 2026" | Samsung homepage, samsung.com (fetched live 2026-12-04) | genuine_verified |
| NG-APPLE-01 | support.apple.com | Fetched — returned copy was crawled 2026-11-15 and matches the cited content exactly (Settings → Cellular → SIM PIN; never guess a SIM PIN or PUK; "PUK exhausted" means ask the carrier for a new SIM; published 14 January 2026 as recorded) | Apple homepage, apple.com (fetched live 2026-12-04) | genuine_verified |
| NG-FBN-01 | firstbankgroup.com | USSD page fetched live — content matches exactly (*894# Quick Banking; register/reset *894*0#; balance *894*00#; "How to Deactivate Your Mobile Number on USSD: dial *894*911#") | FirstBank Group homepage, firstbankgroup.com (fetched live 2026-12-04) | genuine_verified |
| NG-CBN-02 | complaintsportal.cbn.gov.ng | **Still unverified — third attempt.** Fresh-angle search of cbn.gov.ng complaint pages found NO link to complaintsportal: CBN's own Complaints Management page directs complainants to email cpd@cbn.gov.ng, letter, or phone — never to the portal. The portal still returns 403 to automated checks. It must NOT show a "Verified genuine" badge; a check from a Nigerian IP / real browser is still owed. | none | unverified |

## Side issues noted in pass 3 (recorded, not silently fixed)
- **Samsung UK region:** NG-SAMSUNG-01 remains Samsung's UK support page. The steps are manufacturer One UI menus, network-independent, and the guide already states they are not Nigeria-specific — that caveat stands. No Nigeria-region equivalent was substituted.
- **Apple en-euro variant:** NG-APPLE-01 remains the en-euro article. Same reasoning: manufacturer steps, region noted in the caveat.
- **FirstBank double slash:** the registered URL `firstbankgroup.com/ng//personal/ways-to-bank/ussd/` **resolves and serves the page as registered** — the double slash is functional, so the URL was left unchanged (no silent swap). Efe may still confirm the canonical form.
- **CBN portal — a new finding, not just a non-finding:** CBN's own current complaint guidance does not reference the portal at all. That weakens the portal's standing as the public route and is now recorded in the registry caveat. If the portal is ever to carry a verified badge, the corroboration must come from CBN itself naming it.

**Data changes in this pass:** `src/lib/data.ts` — the four entries gained `linkVerdict: "genuine_verified"`, `lastCheckedAt: "2026-12-04"` and a recorded `corroboratingSource`; each caveat carries the pass-3 fetch note; NG-CBN-02's caveat carries the pass-3 finding and its `lastCheckedAt` moved to 2026-12-04. `tests/verification.test.ts` updated to pin the pass-3 verified set (75 codes; the guard invariant is unchanged and green). Full suite: 206/206 tests pass; production build passes.

# Registry fixes — 2026-12-04 (Efe research + Sule verification)

Pass 2's two flagged sources are now fixed, and two held sources were re-checked. Registry total: **71 of 77 sources genuine_verified** (was 68).

## Fixed
| Code | What changed | Verdict |
|---|---|---|
| NG-CSCS-01 | URL re-pointed from `staging.cscs.ng` to the production `https://www.cscs.ng/2016/07/cscs-achieves-98-4-full-dematerialization-success-rate/` — same article, same slug, fetched live; content identical (published 2016-07-19). Corroborated by CSCS's own About page (cscs.ng), which states CSCS facilitated the full dematerialization of share certificates. | **genuine_verified** |
| NG-CBN-13 | The registered filename was missing the ` B` suffix. Live URL is `https://www.cbn.gov.ng/Out/2025/CCD/CBN%20Press%20Release%20BDCs%20081225%20B.pdf`, fetched live; content matches the claim exactly (82 BDCs, licences effective 27 Nov 2025, "only Bureaux De Change listed on the Bank's website are authorised", signed Hakama Sidi Ali, 8 Dec 2025). Corroborated by CBN's own Reforms page summarising the same release. | **genuine_verified** |
| NG-NHIA-01 | Independent official corroboration found: the Federal Ministry of Information and National Orientation (fmino.gov.ng) reports the President signing the NHIA Bill into law, repealing the NHIS Act and establishing the National Health Insurance Authority. | **genuine_verified** |

## Re-checked, still held
| Code | Outcome |
|---|---|
| NG-NPF-01 (possap.gov.ng) | **Still unverified.** No link from the Nigeria Police Force's own police.gov.ng naming possap.gov.ng was found — only third-party coverage — and police.gov.ng itself was unreachable from the checker on 2026-12-04. The corroboration is still not on record. |

## Still unverified (6 of 77)
NG-CBN-02 (complaints portal, 403 — needs Nigerian-IP/real-browser check), NG-NPF-01 (above), NG-SAMSUNG-01, NG-APPLE-01, NG-FRSC-02, NG-FBN-01 (four unfetched in pass 2 on the checker rate limit; pass 3).

**Data changes in this fix:** `src/lib/data.ts` — the three entries above gained `linkVerdict: "genuine_verified"`, `lastCheckedAt: "2026-12-04"` and a recorded `corroboratingSource`; NG-NPF-01's caveat records the re-check and its `lastCheckedAt` moved to 2026-12-04 (verdict unchanged). `tests/verification.test.ts` updated to pin the new verified set and to accept the 2026-12-04 check date for the fixed entries.

# Pass 4 — 2026-12-04 (populate-wave sources, 31 new registry entries)

**Verifier:** Sule (independent of Efe, who sourced these in the Populate Guides wave, commits `7307ced`/`747753c`). **Scope:** the 31 sources the populate wave added with no genuineness verdict (registry total now **109**). Same standard as every pass: live fetch + exact official domain + an **independent official corroborating source on record**. HTTPS alone is never proof of genuineness — no verdict in this pass rests on it.

**Result: 20 of 31 newly `genuine_verified`; 11 stay `unverified` with reasons recorded on each registry entry. Registry total: 95 of 109 `genuine_verified`, 14 unverified (the 11 below + NG-CBN-02 + NG-NPF-01). Nothing was found to be a lookalike or impersonation domain (`fake_or_suspicious`: none).** NG-FCCPC-01 was enriched by the wave but was already `genuine_verified` from pass 1 — not counted in the 31.

## Newly verified (20)

| Code | Domain | Live fetch | Corroboration recorded |
|---|---|---|---|
| NG-WAEC-02 | waecnigeria.org | 200, PDF, no redirect | WAEC Nigeria homepage, waecnigeria.org |
| NG-NIMC-05 | nimc.gov.ng | 200 (1 same-domain redirect to trailing slash); content re-confirmed live (₦500 figures, "Immediately") | NIMC Fees page, nimc.gov.ng/fees — its Re-Issuance row links directly to this page |
| NG-NIMC-06 | nimc.gov.ng | 200 (1 same-domain redirect); fees content re-confirmed live 2026-12-04 | NIMC homepage, nimc.gov.ng (links /fees) |
| NG-CMB-01 | lagosstatemoj.org | 200 | Lagos State Ministry of Justice homepage (links /cmc/) |
| NG-NAFDAC-01 | nafdac.gov.ng | 200 | NAFDAC official sitemap, nafdac.gov.ng (lists the URL) |
| NG-NAFDAC-02 | nafdac.gov.ng | 200 | NAFDAC MSME landing page (homepage-linked) links this section page |
| NG-SON-01 | son.gov.ng | 200 | SON official sitemap, son.gov.ng (lists the URL) |
| NG-SON-02 | son.gov.ng | 200 | SON official sitemap, son.gov.ng (lists the URL) |
| NG-NEPC-01 | nepc.gov.ng | 200 | NEPC homepage (links the e-Registration portal, nepc.gov.ng/ereg/) |
| NG-ACCESS-01 | accessbankplc.com | 200 | Access Bank homepage (links the Corporate Account page) |
| NG-NIPO-01 | nipo.gov.ng | 200 | NIPO homepage (links trademark.jsp) |
| NG-NIS-04 | immigration.gov.ng | 200 | NIS homepage (links the exact CERPAC page) |
| NG-NERC-02 | nerc.gov.ng | 200 | NERC homepage (the Commission's own site — same basis as NG-NERC-01) |
| NG-NERC-03 | nerc.gov.ng | 200 | NERC homepage (links the FAQ section) |
| NG-NERC-04 | nerc.gov.ng | 200 | NERC homepage (release sits in the Commission's own media section) |
| NG-JAMB-03 | portal.jamb.gov.ng | 200 | JAMB homepage, jamb.gov.ng (links portal.jamb.gov.ng) |
| NG-NHIA-02 | nhia.gov.ng | 200 | NHIA homepage (links the GIFSHIP land-insurance page) |
| NG-NHIA-03 | nhia.gov.ng | 200 | NHIA GIFSHIP page NG-NHIA-02 (links this requirements page) |
| NG-PENCOM-04 | pencom.gov.ng | 200 | PenCom FAQ index page (links this FAQ) |
| NG-NAICOM-01 | naicom.gov.ng | 200 | NAICOM homepage (links /faq-2/) |

## Held unverified (11) — reasons, also recorded on each registry entry

| Code | Reason |
|---|---|
| NG-WAEC-01 (request.waec.ng) | Live 200, content matches — but no page on WAEC's own sites (waecnigeria.org, waeconline.org.ng, waec.org all fetched and checked) was captured naming or linking the portal; third-party coverage only. Same standard as NG-CBN-02. |
| NG-FRSC-03 / 04 / 05 (nvis.frsc.gov.ng) | Live 200, content matches — but no frsc.gov.ng page was captured naming or linking NVIS (homepage checked; FRSC's own /nvis path is 404); third-party coverage only. |
| NG-GTB-02 | PDF is GTBank's documentation on its face, but it is served from a **third-party CDN host** (`gtbank-plc.files.svdcdn.com`), not GTBank's domain, and no link from gtbank.com to that host was captured (gtbank.com unreachable from the checker). Delegation unproven. |
| NG-NCAA-01 | Content fetched live via the page fetcher and matches the guide's claims exactly (curl from the checker timed out), but no independent official source naming ncaa.gov.ng was captured. |
| NG-PENCOM-03 | PDF fetched live (200) from pencom.gov.ng, but PenCom's FAQ index does not list/link the 2023 booklet in its captured HTML; no other PenCom page naming it was captured. |
| NG-LASRERA-01 | **Not live-checked** — connection from the checker failed and the page fetcher also failed; only the wave's 2025-12-13 cache exists. |
| NG-LANDS-01 | **Live check failed** — HTTP 522 (origin unreachable) today; the fetcher's only copy is dated 2024-11-29. |
| NG-LWC-01 / NG-LWC-02 | **Not live-checked** — lagoswater.org unreachable from the checker; fetcher copies are stale Aug/Sep 2026 crawls; no Lagos State listing delegating lagoswater.org to the Water Corporation was captured (Citizens Gate listing is script-driven). |

## ⚠️ NIMC fee conflict — documented, NOT resolved (Sule + Efe)

The populate wave's NG-NIMC-06 (NIMC Fees page) conflicts with NG-NIMC-03 behind the existing `correct-your-nin-details` guide. Both pages were **re-fetched live on 2026-12-04** for this review, and both figure sets stand as published on nimc.gov.ng at the same time:

| | Per updatable field | Change of date of birth |
|---|---|---|
| **NG-NIMC-03** — Modifications (Adults) page, nimc.gov.ng/nin/nin-modifications-adults/ (fetched 2026-12-03; re-fetched 2026-12-04) | **₦500** ("service Fee: N500 per field") | **₦15,000** ("The approved fee for a Change of Date of Birth request is ₦15,000"; "REMITA payment printout should be for N15,000") |
| **NG-NIMC-06** — Fees page, nimc.gov.ng/fees (fetched 2026-12-04; re-fetched 2026-12-04) | **₦2,000** ("Modifications (Adults) N2000 per updatable field") | **₦28,574** ("Date of Birth… carries its own fee of N28,574.00") |

**Action taken (marking, not choosing):** the guide gained `claim-nimc-modification-fee-conflict` (kind + evidenceStatus: `conflict`, sourced to both pages); `claim-nimc-inperson-fees` is marked `conflict`; the guide's summary, cost line, Requirements fee item, in-person step and failure advice now display **both** figure sets as **Not confirmed**. The guide's original figures were **not** swapped for the Fees page's, and no fee is stated as settled. **Which figure set is current is for the named human reviewer to decide.** Full note: `docs/EDITORIAL_REVIEW_2026-12-04_POPULATE_WAVE.md` (addendum). NG-NIMC-03's registry caveat now records the conflict; its `lastCheckedAt` moved to 2026-12-04 (re-fetch), verdict unchanged (`genuine_verified` — the page is genuinely NIMC's; the conflict is about its content, not its authenticity).

**Data changes in this pass:** `src/lib/data.ts` — 20 entries gained `genuine_verified` + corroboration; 11 gained `unverified` + recorded reasons; NIMC conflict markings above. `tests/verification.test.ts` — the pinned genuine set now includes the 20 pass-4 codes (95 total). A checker run never updates human-review dates: every `humanReviewedAt` is untouched.

---

# Pass 5 — 2026-12-04 (Sule): PR #2 service-guide sources (NG-HDI-SERVICE-0…8) + POSSAP reconciliation

**Why this pass ran:** PR #2's branch had declared all nine service sources `genuine_verified` with a generic "Related official institution page" corroboration, and had inserted its own codes into the pinned `SULE_GENUINE` set in `tests/verification.test.ts`. The merge-review crew stopped the merge. Under the owner's Option A decision (ADR-015), the self-insertion was reverted and each source was verified from scratch to the standing standard: exact official domain + independent official corroboration captured first-hand; a page is not its own corroboration.

**Result: 7 of 9 earned `genuine_verified`; 2 stay `unverified` with reasons. POSSAP reconciled to one story across both registry records.**

| Code | Service | Verdict | Corroboration captured |
|---|---|---|---|
| NG-HDI-SERVICE-0 | FHC e-affidavit portal (fhc.gov.ng) | genuine_verified | FHC's own FAQ (fhc.gov.ng/faq/) describes the E-Affidavit System in detail and links the court's online affidavit portal. Portal content matches (E-Affidavit Client Portal; submit draft → court review → download). |
| NG-HDI-SERVICE-1 | MFA document authentication (foreignaffairs.gov.ng) | **unverified** | Service page is live on the MFA's own domain and content matches (business, educational, legal documents). But the MFA homepage and /services/ index render via JavaScript — no independent MFA page naming or linking the service could be captured; searches surfaced only third-party guides and MFA mission (embassy) pages for consular services abroad. Fee figures (₦5,000/page and similar) exist only in third-party sources and were NOT used. |
| NG-HDI-SERVICE-2 | JAMB admission letter printing (portal.jamb.gov.ng) | genuine_verified | The portal's own instruction page ("INSTRUCTION: ADMISSION LETTER PRINTING") matches the record; corroboration follows the NG-JAMB-03 precedent — JAMB's homepage (jamb.gov.ng) links the JAMB portal. Fee captured first-hand from JAMB's own Payment & Services page (jamb.gov.ng): JAMB ADMISSION LETTER ₦1,000 + ₦100 CBT service charge. |
| NG-HDI-SERVICE-3 | NEPC exporter certificate verification (nepc.gov.ng) | genuine_verified | Verification portal live, title and content match ("NEPC Exporter's Certificate Verification Portal"). Corroboration: NEPC's own Importer FAQ (nepc.gov.ng/importer/faq/) Q4 directs readers to verify exporters electronically on the verification portal (pre-2017 companies verified manually via enquiries@nepc.gov.ng). |
| NG-HDI-SERVICE-4 | NEPC e-registration / certificate renewal (nepc.gov.ng) | genuine_verified | Page live; registration can only be done on this platform. Corroboration: NEPC homepage links the e-Registration portal (same basis as NG-NEPC-01). The page itself publishes the B3 cost data: new certificate ₦13,500; expired-certificate renewal ₦7,500; late renewal (after three months) ₦12,500 (excluding Remita/bank charges); certificates issued within one working day after payment confirmation; initial validity two years, then yearly renewal; collection is now download-and-print from the portal (physical collection discontinued). |
| NG-HDI-SERVICE-5 | Lagos Probate Registry portal (probate.lagosjudiciary.gov.ng) | **unverified** | Portal live and content-matched: Lagos Probate Registry Automated System (LAPRS), E-Probate notice, grant verification service, published applications; its About page identifies the Registry as a department of the High Court of Lagos State (Ikeja and Lagos divisions) for estates of deceased persons resident in Lagos State. But the parent lagosjudiciary.gov.ng site (homepage and /probatepub.html) renders via JavaScript — no independent official page naming or linking the portal could be captured; third-party legal sources uniformly cite the portal but are not official corroboration. |
| NG-HDI-SERVICE-6 | CAC public search (icrp.cac.gov.ng) | genuine_verified | Public Search page resolves with matching content. Corroboration mirrors NG-CAC-02: CAC's Company Registration services page (cac.gov.ng) presents the iCRP portal, a subdomain of CAC's own domain. |
| NG-HDI-SERVICE-7 | NAFDAC registration check | genuine_verified — **after a registry repoint** | The branch pointed at services.nafdac.gov.ng, which is the iRIMS stakeholder portal (company dossier submissions) — not the public check. The actual public service is the **NAFDAC Greenbook (greenbook.nafdac.gov.ng)**, "Nigeria's Registered Product Database", searchable by product name / NAFDAC Reg. No. / applicant name / approval date (captured first-hand). Corroboration: NAFDAC's homepage (nafdac.gov.ng) "Our Services" list links "NAFDAC Greenbook (Registered Drug Database)" to greenbook.nafdac.gov.ng. Record repointed (precedent: NG-CSCS-01 staging→production). NAFDAC's published contacts were also captured first-hand from the homepage: Enquiries 0700-1-NAFDAC (0700-1-623322), Complaints 0800-1-NAFDAC (0800-1-623322). |
| NG-HDI-SERVICE-8 | POSSAP (possap.gov.ng) | genuine_verified | Corroboration: the Nigeria Police Force's own PCC validation notice at **npf.gov.ng/news/details/528** names https://possap.gov.ng twice and publishes the exact validation procedure (select "Validate Document" → enter the unique document number → "Proceed" → the document's details display, confirming official issuance through POSSAP). Note: the fetcher served this page from a cache dated 2026-08-01; npf.gov.ng's homepage was fetched separately and confirms it is the Force's live official site. The POSSAP homepage itself lists requestable services but does not itself show the validation feature. |

## POSSAP reconciliation — NG-NPF-01

Passes 2–4 left NG-NPF-01 `unverified` because no link from police.gov.ng naming possap.gov.ng could be found — police.gov.ng is unreachable, and the Force's current official site is **npf.gov.ng**. The npf.gov.ng validation notice above is the missing corroboration. **NG-NPF-01 is now `genuine_verified` with the same corroborating source as NG-HDI-SERVICE-8** — one verdict, one story, across the registry, the older PCC guide and the validation guide. Its public note was rewritten accordingly (the old note said the Force's website does not link to the portal — no longer true). The branch had cited the right notice on the wrong domain (police.gov.ng/news/details/528); the URL is corrected to npf.gov.ng.

## Data changes in this pass

- `src/lib/service-guides.ts` — SERVICE_SOURCES: corroboration labels/URLs replaced with the real captured corroboration for the 7 earned sources; NG-HDI-SERVICE-1 and NG-HDI-SERVICE-5 set to `unverified` with `corroboratingSource: null` and the reasons recorded in their caveats; NG-HDI-SERVICE-7 repointed to the Greenbook.
- `src/lib/data.ts` — NG-NPF-01 flipped to `genuine_verified` (corroboration above; reconciliation appended to its caveat).
- `src/lib/public-notes.ts` — NG-NPF-01's public note rewritten; new plain-language notes for NG-HDI-SERVICE-1, -5, -7, -8; `sourcePublicNote` now honours explicit notes for service sources before the generic fallback.
- `tests/verification.test.ts` — the self-inserted block ("Official service source research on 2026-12-04") replaced by this pass's earned set (7 service codes + NG-NPF-01); the pinned genuine set is now 103.
- `tests/service-guides.test.ts` — the branch's blanket "every service source has a corroboratingSource" assertion replaced by the ADR-015 rule: corroboration is required exactly where a `genuine_verified` verdict is claimed, and forbidden (null) where it is not.

A checker run never updates human-review dates: every `humanReviewedAt` is untouched. All nine service guides still carry `reviewer: null` — the service-guide tier's publication basis is ADR-015, not human review, and the guides say so in their trust strip.
