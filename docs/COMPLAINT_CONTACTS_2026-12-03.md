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

**All 61 entries are `unverified` in this pass** — own-site publication is the listing bar, but Sule's independent corroboration (the second half of `genuine_verified`) has not been run on contacts yet, so the UI honestly shows "Not yet verified" everywhere. Verified count: **0**, by design, until Sule's corroboration pass. *(Superseded the same day: the Sule corroboration pass at the end of this document verified 46 of the now-65 entries.)*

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

`tests/contacts.test.ts` (9 tests): registry integrity (unique ids, check dates), email-domain rule incl. free-mail ban, source-page rule (own site / regulator only), coverage (11 DisCos, 4 telcos, all sectors populated), escalation chains resolve to real entries, guard downgrade behaviour, letter-tool lookup for every pick-list bank/DisCo/telco, registrar-mapping sourcing, and — updated by the Sule pass below — a lock that `genuine_verified` appears only with a recorded corroborating source, no domain mismatch, and at exactly the corroborated count (46 of 65).

---

# Sule corroboration pass — 2026-12-03 (second half of genuine_verified)

Crew: Sule (independent corroboration — he did not source these entries) + Yewande reviewing outcomes. Method: for every entry with an email, a SECOND official source had to confirm it — a different page of the institution's own official site publishing the same email, or a regulator/NGX official publication naming the institution and its email/domain — plus the domain cross-check (`getContactVerification` downgrades any mismatch automatically). Blogs, forums, newspapers and third-party directories never counted, even when they quoted the institution.

## Result: 46 of 65 entries now `genuine_verified`

| Sector | Entries | Verified genuine | Still unverified | Notes |
|---|---|---|---|---|
| Banks | 22 | 15 | 7 | First Bank + Wema uncorroborated (below); 5 no-email gaps unchanged |
| Telcos | 4 | 1 (MTN) | 3 | Airtel uncorroborated; Glo no email; 9mobile still unreachable |
| Electricity DisCos | 11 | 8 | 3 | IBEDC, KEDCO, YEDC single-source only |
| Insurance | 3 | 3 | 0 | — |
| Pensions | 3 | 2 | 1 | Premium Pension: no email exists to verify |
| Investing — registrars & market | 10 | 9 | 1 | Greenwich single-source; CardinalStone + Meristem gaps closed |
| Government agencies | 12 | 8 | 4 | NAICOM + PenCom partial; NIMC single-source; NERC no email |
| **Total** | **65** | **46** | **19** | 4 new entries added (NRS, CAC, NIS, NIMC) |

**Verified (status changed unverified → genuine_verified), corroborating source recorded per entry in `contacts.ts`:** Access Bank, GTBank, Zenith Bank, UBA, FCMB, Fidelity Bank, Stanbic IBTC Bank, Sterling Bank, Ecobank Nigeria, Union Bank, Polaris Bank, Keystone Bank, Standard Chartered NG, ProvidusUnity Bank, Kuda Bank · MTN Nigeria · AEDC, BEDC, EKEDP, EEDC, Ikeja Electric, JEDC, Kaduna Electric, PHED · AIICO, Leadway, AXA Mansard · ARM Pension, Stanbic IBTC Pensions · Veritas Registrars, Coronation Registrars (via NGX), CardinalStone Registrars, DataMax Registrars (via NGX), First Registrars, Meristem Registrars (via NGX), CSCS, NGX, SEC Nigeria · CBN, FCCPC, NCC, NDIC, NDPC, NRS (new), CAC (new), NIS (new).

## Still unverified — with reasons

- **First Bank** — partial: complaints@firstbanknigeria.com corroborated on a second FirstBank Group publication, but firstcontactcomplaints@ appears ONLY in the complaint policy while the live group site has drifted to @firstbankgroup.com variants (including a third, dotted spelling). Entry stays unverified until FirstBank's own pages settle which mailboxes are current.
- **Wema Bank** — purpleconnect@wemabank.com found only in Wema's app-store listings and an NGX-hosted annual report; no second page on wemabank.com. Not a corroborating source under the rule.
- **Airtel Nigeria** — customercare@ng.airtel.com: no second official source retrieved; NCC licensee pages name Airtel but publish neither its domain nor the email.
- **IBEDC / KEDCO / YEDC** — each email appears only on its source page (IBEDC's also in newspapers quoting it — doesn't count; KEDCO's only in its homepage footer; YEDC's on no other retrievable page).
- **NAICOM** — complaints@naicom.gov.ng appears only on NAICOM's FAQ (the source); other NAICOM pages publish info@/contact@ instead.
- **PenCom** — partial: info@pencom.gov.ng corroborated in PenCom's Revised Service Charter 2025 (§12), but complaints@pencom.gov.ng appears only in the source press release.
- **Greenwich Registrars** — info@greenwichregistrars.com only on the source Forms page; the site's older documents still publish the pre-rename @gtlregistrars.com address.
- **NIMC (new entry)** — both mailboxes rest on a single NIMC publication (Service Charter Feb 2026, §5.0); press reports quoting NIMC statements don't count.
- **No-email entries (nothing to verify):** Jaiz, Globus, Moniepoint, OPay, PalmPay, Glo, 9mobile, Premium Pension, NERC.

**No entry was flagged `fake_or_suspicious` in this pass** — every listed email traces to the institution's own site (or an NGX filing, for Meristem); the failures are single-source gaps, not impersonation evidence.

## Gaps closed

- **CardinalStone Registrars — email recovered:** `registrars@cardinalstone.com`, published in the registrar's own FAQ (email-protected in the page; printed unmasked in the footer of other cardinalstoneregistrars.com pages, which serve as the corroborating source). It sits on the group domain cardinalstone.com, recorded in `additionalEmailDomains` with the reason.
- **Meristem Registrars — email listed from NGX:** own site still unreachable, but NGX's official document library publishes info@meristemregistrars.com naming Meristem Registrars in two independent AGM filings (Conoil 56th AGM notice = source; eTranzact AGM notice = corroboration). Verified on that basis; own-site confirmation still pending.
- **9mobile — still a gap:** 9mobile.com.ng could not be retrieved again (no search results, fetch fails); care@9mobile.com.ng remains third-party-only and unlisted; the "T2" rebrand remains unconfirmed from the network or NCC.
- **Kaduna Electric @kadelectric.ng — finding updated, still not listed:** Kaduna's own FAQs page on kadunaelectric.com does publish info@kadelectric.ng, so the domain is company-used — but it sits beside placeholder-looking hotline numbers (0803 123 4567 / 0805 987 6543) and support@kadelectric.ng was found nowhere official. Caution wins: not listed.

## New government entries (own-site research, this pass)

- **NRS — Nigeria Revenue Service** (formerly FIRS): helpdesk@nrs.gov.ng + anti.corruption@nrs.gov.ng, from NRS's complaint-guidelines page, corroborated on its eService Helpdesk page → **genuine_verified**. ⚠️ NRS's site footer currently shows a different pair (contactus@nrs.gov.ng / 09070328377) — a live-browser re-check of which is current is queued; the complaint-page addresses are the listed ones.
- **CAC**: complaints@cac.gov.ng, published in CAC's procedures document and corroborated in its complaint form (CF-007) → **genuine_verified**. CAC's general-enquiry mailboxes are email-protected in its FAQ text and could not be quoted exactly — not listed.
- **NIS**: nis.servicom@nigeriaimmigration.gov.ng — NIS publishes its SERVICOM mailbox on the nigeriaimmigration.gov.ng domain from its own immigration.gov.ng contact pages (two of them) → **genuine_verified**, domain exception recorded.
- **NIMC**: nimccustomercare@nimc.gov.ng + nimcmodification@nimc.gov.ng + 0700-2255-6462, from §5.0 of NIMC's Service Charter (Feb 2026) on nimc.gov.ng; complaint portal nimc.esupport.ng as the Charter publishes it → listed, **unverified** (single source).

## Yewande review of the Sule pass

**APPROVE the 46 verdict changes; DEFER the rest.** The corroborations are genuinely independent of Efe's sourcing (different pages, regulator publications, NGX filings), the domain cross-check passes for every verified entry, and the partial cases (First Bank, PenCom) were correctly held at unverified rather than rounded up. The Meristem verdict rests on NGX filings rather than the registrar's own site — acceptable under the regulator-listing limb of the rule, and the entry says so plainly. The directory and letter tools may now show "Verified genuine" for the 46; everything else keeps "Not yet verified".
