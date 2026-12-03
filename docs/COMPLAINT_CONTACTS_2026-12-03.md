# Complaint Contacts Database — build & verification report (2026-12-03)

Owner instruction: *"we should also have the database of bank inquiries complaints. Not just bank, different complaint mails."* Plus the investing-layer addition (registrars, CSCS, SEC, NGX) and the IA steer: the directory is **sector-first** (Banks / Telcos / Electricity DisCos / Insurance / Pensions / Investing — registrars & market / Government agencies), then **per institution** — each bank, network, DisCo and registrar has its own entry. Sector labels and order match the official-links/guides grouping so visitors learn one system.

Crew: Efe (research, primary sources only) + Sule (verifier rules) + Yewande (review — see verdict at the end).

## What was built

- **`src/lib/contacts.ts`** — the registry (single source of truth). Per institution: name, formerly-called name, sector, official domain (+ any extra email domain the institution itself publishes, with the reason), complaint emails with labels, phones, complaint page/portal URL, `sourcePageUrl` (the official page the contact is published on), `lastCheckedAt`, genuineness verdict fields (same model as link verification), and letter-tool match names. Also `ESCALATION_CHAINS` per sector and `REGISTRAR_MAPPINGS` (company → registrar, officially sourced only).
- **Guard (`getContactVerification`)** — mirrors `getLinkVerification`: a `genuine_verified` verdict without a corroborating official source is downgraded to `unverified` at render, and any email whose domain falls outside the institution's allowed domains also forces a downgrade. Locked in by `tests/contacts.test.ts`.
- **Directory page `/complaint-contacts`** — server-rendered, fully readable without JS: sector picker first (icon + label + count, 44px+ targets), then each sector's institutions as individual cards with emails (mailto), phones, official complaint portal, verification label, "where we found it" source link, notes, and the sector escalation route with a link to the regulator's own entry. A client filter (search + sector) progressively enhances the server-rendered list. Added to the sitemap.
- **Letter-tool integration** — `TemplateForm` resolves the picked institution against the registry (`contactByInstitutionName`, which also resolves every `INSTITUTION_GROUPS` pick-list name, including parenthetical short forms like FCMB/UBA/IE). When an email exists, the mailto "Open in my email app" pre-fills it as recipient and a notice beside the button shows the address, its domain, and — since nothing is corroborated yet — **"Not yet verified"** wording. No email is hard-coded in any template. When there is no match, the UI says no address was pre-filled and tells the visitor to check the institution's own site.
- **`ComplaintContactNote` component** (`src/components/complaint-contact-note.tsx`) — the "Still stuck?" registry block (complaint email + verification label + escalation) for guide pages. **Follow-up needed:** wiring it into `src/app/guides/[slug]/page.tsx` was NOT done in this pass because that file (and `src/components/ui.tsx`) carries another crew's uncommitted work; the component is ready and the guide-page change is a one-line render per guide once that work lands.

## Verification rule applied (hard)

An email is listed ONLY if published on the institution's OWN official website or its regulator's official listing. Email domain must match the institution's verified official domain (or a domain the institution itself publishes for that mailbox — recorded in `additionalEmailDomains` with the reason in `notes`: MTN @mtn.com via mtn.ng, Airtel @ng.airtel.com via airtel.com.ng, Stanbic IBTC Pensions @stanbicibtc.com via stanbicibtcpension.com, ProvidusUnity @providusunitybank.com via providusbank.com, ARM Pension @armpension.com via arm.com.ng). A free-mail (gmail/yahoo/…) "complaint email" is excluded and recorded below.

**All 61 entries are `unverified` in this pass** — own-site publication is the listing bar, but Sule's independent corroboration (the second half of `genuine_verified`) has not been run on contacts yet, so the UI honestly shows "Not yet verified" everywhere. Verified count: **0**, by design, until Sule's corroboration pass.

## Coverage counts (listed = entry exists; with-email = at least one own-site email)

| Sector | Institutions listed | With email | Without email (honest gaps) | Verified genuine | Excluded / flagged |
|---|---|---|---|---|---|
| Banks | 22 | 17 | 5 (Jaiz, Globus, Moniepoint, OPay, PalmPay) | 0 | 3 third-party-only addresses not listed (see below) |
| Telcos | 4 | 2 (MTN, Airtel) | 2 (Glo — helplines only on its own site; 9mobile — site unreachable) | 0 | 1 (9mobile care@ — third-party only) |
| Electricity DisCos | 11 | 11 | 0 | 0 | 3 (Kaduna domain-mismatch pair, Ikeja variant, BEDC superseded address) |
| Insurance | 3 | 3 | 0 | 0 | 1 (AXA "cccare@" typo variant on an old page) |
| Pensions | 3 | 2 | 1 (Premium Pension — site unreadable) | 0 | 0 |
| Investing — registrars & market | 10 | 8 | 2 (CardinalStone — email script-hidden; Meristem — site unreachable) | 0 | 1 (Meristem info@ — old third-party lists only) |
| Government agencies | 8 | 7 | 1 (NERC HQ email unconfirmed on nerc.gov.ng; forum route listed instead) | 0 | 0 |
| **Total** | **61 institutions** | **50** | **11** | **0** | **9 items** |

(Registry total is 61 entries: SEC Nigeria sits in Investing as the market escalation point; CBN/FCCPC/NCC/NERC/NDIC/NAICOM/PenCom/NDPC are the 8 Government entries.)

## Excluded / flagged items (with reasons)

1. **Kaduna Electric — info@kadelectric.ng, support@kadelectric.ng** — appear on a Kaduna Electric page but on a *different domain* (kadelectric.ng) from the company's own kadunaelectric.com. Domain mismatch → excluded from complaint contacts; only info@kadunaelectric.com listed.
2. **Access Bank — complaintunit@accessbankplc.com** — appears only in third-party articles; not on accessbankplc.com. Not listed.
3. **Zenith Bank — customerservice@zenithbank.com, customercare@zenithbank.com** — third-party articles only; not confirmed on zenithbank.com. Not listed.
4. **9mobile — care@9mobile.com.ng** — widely quoted by third parties as sourced from 9mobile, but no 9mobile.com.ng page could be retrieved (site unreachable in this pass). Not listed until confirmed on the network's own site. A reported rebrand to "T2" is likewise unconfirmed.
5. **Ikeja Electric — customerservice@ikejaelectric.com** — cited by a third-party guide; IE's own site publishes customercare@ikejaelectric.com. Variant not listed.
6. **BEDC — customercare@beninelectric.com** — from BEDC's superseded 2022 policy; the 2024 policy publishes customercomplaints@beninelectric.com, which is listed instead.
7. **Meristem Registrars — info@meristemregistrars.com** — old third-party lists only; Meristem's own site unreachable in this pass. Not listed.
8. **AXA Mansard — cccare@axamansard.com** (three Cs) — printed on one older AXA page; the company's complaint-handling policy and current pages use ccare@axamansard.com, which is listed.
9. **KEDCO site template leftovers** — kedco.ng carries unrelated template content (including a gmail address for a "team member" and fake UK city-gov contacts). None of it is listed; only the site-wide footer customercare@kedco.ng + 0700 5555 1111 are. Flagged here because the same sloppiness is exactly what impersonators exploit.
10. **First Bank domain drift (not an exclusion)** — the bank's complaint policy (@firstbanknigeria.com) and the group site (@firstbankgroup.com) publish different domain variants. The policy addresses are listed; the drift is noted on the entry for Sule's corroboration pass.

**No gmail/yahoo free-mail complaint email was found being promoted for any covered institution in this pass** — excluded-suspicious count on the free-mail rule specifically: **0 found, 0 listed**. The exclusions above are domain-mismatch / third-party-only / superseded items.

## Company → registrar mapping (honest coverage)

SEC Nigeria does **not** publish a complete company→registrar table, so no full mapping was built (building one from blogs would break the hard rule). `REGISTRAR_MAPPINGS` contains only officially published mappings: NGX Group → DataMax (NGX Group's own AGM notice), defunct Skye Bank → CardinalStone (SEC circular), defunct Afribank → Carnation Registrars (SEC circular). The directory tells visitors the reliable route for any other company: the company's annual report / NGX filing, SEC's "Find a Registered Operator", and SEC's unclaimed-dividends search.

## Name-currency notes found during research

- **Providus Bank + Unity Bank → ProvidusUnity Bank** (merged; the complaints page itself says so). One entry covers both pick-list names.
- **Titan Trust Bank → merged into Union Bank**; Union's entry matches the Titan Trust pick-list name.
- **GTL Registrars → Greenwich Registrars & Data Solutions** (formerly-called recorded; legacy @gtlregistrars.com mailboxes in old documents noted).

## Gaps & follow-ups

- 9mobile, Meristem Registrars: own sites unreachable — re-check from a Nigerian IP / real browser.
- CardinalStone Registrars: email is published on its FAQ but script-hidden from text extraction — needs a real-browser read.
- Moniepoint / OPay / PalmPay / Jaiz / Globus / Premium Pension: no readable own-site complaint email — entries are honest about it; in-app/branch + regulator routes shown.
- NRS, CAC, NIS, NIMC complaint contacts were not researched in this pass (they are in the official-links directory); add entries when their own contact pages are fetched.
- Sule corroboration pass on all 61 entries is the gate to any "Verified genuine" label.
- Guide-page `ComplaintContactNote` wiring (blocked on parallel crew's uncommitted guide-page work — see above).
- NERC headquarters complaints email: only secondary sources quote it; forum-offices route listed instead.

## Yewande review verdict

**DEFER — publish the directory as "Not yet verified" only.** The registry's sourcing discipline is sound (every listed email traces to the institution's own site, with the page recorded), the exclusions are correctly conservative, and the UI never claims verification that has not happened. No entry may be labelled "Verified genuine", and no guide may present a registry email as confirmed, until Sule's independent corroboration pass is recorded per entry. The honest gaps (9mobile, Meristem, CardinalStone email, PalmPay) are preferable to filled-in guesses.

## Tests

`tests/contacts.test.ts` (9 tests): registry integrity (unique ids, check dates), email-domain rule incl. free-mail ban, source-page rule (own site / regulator only), coverage (11 DisCos, 4 telcos, all sectors populated), escalation chains resolve to real entries, guard downgrade behaviour, letter-tool lookup for every pick-list bank/DisCo/telco, registrar-mapping sourcing, and a lock that no entry renders genuine_verified in this pass. Full suite: **95/95 pass**; typecheck and lint clean; production build verified (see commit).
