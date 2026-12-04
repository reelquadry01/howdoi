# Contacts coverage + smart Studio routing — 2026-12-04

Owner instruction: "More contact details needed for newer categories — the
mailing tools for enquiries and complaints needs to be very smart and
dynamic."

## Phase 0 — coverage audit (BEFORE, measured against the live routing code)

Method: for each of the 68 Correspondence Studio issue types, the composer
was driven with the institution the issue names (or a representative
institution for its route) and the resolution recorded.

| State | Count |
|---|---|
| Verified recipient offered | 19 |
| Unverified-only (entry exists, no address offered) | 1 (identity → NIMC) |
| Nothing | 48 |

All 11 newer-category issues that name an institution resolved to NOTHING:
NELFUND enquiry, scholarship enquiry, PTAD enquiry, gratuity, pension
arrears, NDE, LSETF, BOI, civil-service promotion (OHCSF), IPPIS payroll,
FHC affidavit. The remaining "nothing" states are issues whose recipient
is the user's own counterparty (landlord, employer, school, seller) —
honest by design.

## Phase 1 — contacts added (15 entries; registry 66 → 81, verified 46 → 54)

Official sources only; Sule's standard (own-site listing = the bar,
independent official corroboration = the Verified genuine label).

### Corroborated → genuine_verified (8)

| Institution | Channels added | Source → corroboration |
|---|---|---|
| PTAD | info@ptad.gov.ng (enquiries), complaints@ptad.gov.ng (complaints), 0800-2255-7823 toll-free, +234 9 462 1700, 22 Katsina Ala Crescent, Maitama, Abuja; dept: Pensioner Support Services Department | PenCom's PTAD profile (its regulator, PRA 2014 s.48) → PTAD's own contact page (same mailboxes) |
| SERVICOM Office | info@servicom.gov.ng (service-failure complaints vs federal MDAs), 08106419581, 08153566084, Federal Secretariat Phase 3, Abuja | servicom.gov.ng complaints procedure → servicom.gov.ng contact page |
| Bank of Industry | customercare@boi.ng, 0700 225 5264, BOI Building 23 Marina Lagos; dept: Customer Care Department | boi.ng customer support → boi.ng privacy policy |
| NDE | info@nde.gov.ng, +2349086672349, Plot 1076 Gudu District, Abuja | nde.gov.ng ask-question page (site-wide header) → nde.gov.ng certificate-verification page |
| NEPC | enquiry@nepc.gov.ng, info@nepc.gov.ng, +2347019460996, +2347051621328, Plot 424 Aguiyi Ironsi St, Maitama | nepc.gov.ng page footer → second nepc.gov.ng page footer |
| LSETF | info@lsetf.ng, 02017000945, 16 Billings Way, Oregun, Ikeja | lsetf.ng news page → lsetf.ng Eko Hub page |
| Ministry of Foreign Affairs | info@foreignaffairs.gov.ng, +234952365223, Tafawa Balewa House, Abuja; dept: Consular and Legal Department | MFA Rabat mission contact block → MFA Beirut mission contact block |
| Lagos State Judiciary | support@lagosjudiciary.gov.ng, +2348164633298, Oba Akinjobi Way, Ikeja; dept: Probate Registry | lagosjudiciary.gov.ng probate page → lagosjudiciary.gov.ng FAQ page |

### Listed from a single official source → unverified, honestly flagged (7)

| Institution | Channels added | Source |
|---|---|---|
| NELFUND | info@nelf.gov.ng; House 12, Plot 103/104, Monrovia St, Wuse 2, Abuja | NELFUND's own official statement published by the NUC (nelf.gov.ng is a script-driven app; its mailbox could not be read on the site itself — Meristem pattern) |
| Dept. of Scholarship Awards, FME (formerly Federal Scholarship Board) | fsb@education.gov.ng, +234 816 3653 484, Federal Secretariat, Abuja | education.gov.ng scholarship department page |
| Industrial Training Fund (ITF) | servicom@itf.gov.ng (SERVICOM desk), 08037014684, P.M.B. 2199, Miango Road, Jos | ITF Service Charter (itf.gov.ng) |
| OHCSF | info@ohcsf.gov.ng, Block A, Federal Secretariat Phase II, Abuja; dept: Service Delivery Department | ohcsf.gov.ng contact page |
| OAGF (IPPIS) | info@oagf.ng (as printed in OAGF circulars), Treasury House, Garki, Abuja; dept: IPPIS Department | OAGF 2026 promotion circular (oagf.gov.ng) |
| NECO | info@neco.gov.ng, support@neco.gov.ng, Km 8 Bida Road, Minna | neco.gov.ng FAQ |
| JAMB | fct@jamb.gov.ng (FCT zonal office), 0700-5262-922, HQ Bwari Abuja; support route = ticketing portal support.jamb.gov.ng | jamb.gov.ng offices page |

### Gaps that remain (named, with reasons)

- **Federal Civil Service Commission (FCSC)** — no contact could be
  captured from fcsc.gov.ng (site not retrievable in this round). Nothing
  listed; civil-service letters route via OHCSF / the officer's own MDA.
- **Federal High Court (affidavit)** — FHC publishes only a Gmail address
  for its FOI desk, which the registry excludes by rule (free-mail), and a
  partner page prints a mistyped domain. No email listed; the affidavit
  issue keeps the honest no-contact state and links the affidavit tool.
- **WAEC** — the only official mailbox captured is a data-protection
  officer address (plus an excluded Yahoo address). No general
  complaints/enquiries recipient, so no entry.
- **IPPIS direct** — no public IPPIS mailbox is published on ippis.gov.ng
  or oagf.gov.ng (the portal directs staff to their MDA's HR). Payroll
  letters route to the OAGF entry (flagged) or the MDA.
- **PTAD's own site** still blocks automated reading; its listing rests on
  PenCom's regulator profile + PTAD's contact mirror, as recorded.
- **NECO phones** — helplines quoted in secondary write-ups could not be
  read on neco.gov.ng; emails only.
- **MFA authentication desk / Lagos probate desk** — no desk-specific
  mailbox is published; letters use the general mailbox addressed to the
  named department (Consular and Legal Department / Probate Registry).

## Phase 2 — dynamic behaviours shipped

All data-driven from the registries (`src/lib/letter-recipients.ts`,
`src/lib/dynamic-letters.ts`, `src/components/letter-recipients.tsx`,
`src/components/dynamic-letter-studio.tsx`):

1. **Stage-aware primary recipient.** Enquiry → enquiries mailbox;
   complaint or follow-up → complaints mailbox (label-matched ordering).
   Driven example: PTAD enquiry leads with info@ptad.gov.ng; a PTAD
   complaint or follow-up leads with complaints@ptad.gov.ng.
2. **Issue pre-selection.** NELFUND, scholarship, NDE, LSETF and BOI issues
   now pre-select their institution (PTAD already did), so routing starts
   from the right registry entry.
3. **Listed-but-flagged suggestions.** Unverified contacts (NELFUND, NIMC,
   ITF, OHCSF, OAGF, NECO, JAMB, FSB) are now offered in their own block,
   labelled "Listed — not yet verified", never prefilled; adding one
   requires the user's independent-check confirmation before the mailto
   unlocks. Verified suggestions carry a "Verified genuine contact" label.
4. **Escalation Cc with reasons (follow-up only).** Existing regulator
   routes gained one-line reasons — a rule is stated only where a sourced
   process supports it (CBN's 2-week/30-day windows from the CBN's own
   FAQ); otherwise the line describes the body's published role. NEW:
   SERVICOM (verified) is offered as escalation Cc for follow-ups to
   federal MDAs (PTAD, NIMC, CAC, NIS, NRS, NAFDAC, NELFUND, FSB, ITF,
   OHCSF, OAGF, NDE, NEPC, MFA, JAMB, NECO) — and deliberately NOT for
   Lagos State agencies (LSETF, Lagos Judiciary) or private providers.
5. **Department + postal-address suggestions.** Where the registry records
   them, the composer shows the institution's named departments and
   published postal address (form step and recipient panel).
6. **Honest states preserved.** No contact → the panel says so plainly
   and routes to the official-channel guidance; phones-only institutions
   (NAFDAC) show their phone lines in the panel instead of a fake email;
   sector-mismatched institutions get no suggestion.

## Coverage AFTER (pinned by tests/studio-routing.test.ts)

Classifier lens (fixed organisation, else a representative institution
for the route): **verified 23 · listed 2 · none 43** — every one of the
68 issues returns exactly one state; silently empty is a test failure.

Named-institution lens (what a user typing the institution gets):

| Issue | Before | After |
|---|---|---|
| NELFUND enquiry | nothing | listed: info@nelf.gov.ng (flagged) |
| Scholarship enquiry | nothing | listed: fsb@education.gov.ng (flagged) |
| PTAD enquiry / gratuity / pension arrears | nothing | verified: info@ / complaints@ptad.gov.ng by stage; SERVICOM Cc on follow-up |
| NDE enquiry | nothing | verified: info@nde.gov.ng |
| LSETF enquiry/complaint | nothing | verified: info@lsetf.ng |
| BOI enquiry | nothing | verified: customercare@boi.ng |
| Civil-service promotion (OHCSF typed) | nothing | listed: info@ohcsf.gov.ng (flagged) |
| Payroll / IPPIS (IPPIS typed) | nothing | listed: info@oagf.ng (flagged) |
| SIWES (ITF typed) | nothing | listed: servicom@itf.gov.ng (flagged) |
| Identity (NIMC typed) | unverified-only, no address | listed: both NIMC mailboxes (flagged) |
| Affidavit (FHC typed) | nothing | nothing — honest state (see gaps) |
| Scheme status (NELFUND typed) | nothing | listed: info@nelf.gov.ng (flagged) |

All other issues are unchanged: route-representative institutions
(banks, telcos, DisCos, insurers, PFAs, registrars, NIS, NRS) still
resolve verified; counterparty-typed issues (landlord, employer, school,
seller) remain in the honest no-contact state with manual entry.

## Tests

- New: `tests/studio-routing.test.ts` (11 tests) — 68-issue coverage pin
  (23/2/43), priority-category pins, and driven spot tests: NELFUND
  enquiry, PTAD pension-arrears escalation (To/complaints mailbox,
  SERVICOM Cc, department, address), LSETF complaint (verified To; no
  federal SERVICOM for a state agency), NIMC listed-flag behaviour,
  stage ordering.
- Updated pins: registry counts 66 → 81 entries, 46 → 54 verified
  (tests/contacts.test.ts, with the NELFUND/NUC source exception recorded
  beside the existing per-entry exceptions); the two search "nonsense
  query" sentinels now pin every answer-bearing group to empty while
  acknowledging the one real FSB directory contact the word "scholarship"
  legitimately matches (tests/service-hubs.test.ts,
  tests/testing-panel.test.ts) — no invented answers still enforced.
- Full suite: 379/379 green; typecheck clean. (One transient export-scan
  failure was observed against the stale pre-build `out/` during a full
  run; it passed standalone and on re-run, and the post-build scan is the
  operative gate.)
- Post-build: static export rebuilt; export scan green on the fresh
  build; served HTML for /complaint-contacts carries the new verified
  mailboxes (PTAD, BOI, LSETF, SERVICOM) and the Studio bundle carries
  the new suggestion UI strings.
- Kamsi 390px spot-check (headless Chromium driven over CDP against the
  local export, 390×844, mobile metrics): the NELFUND flow was driven
  end-to-end (deep link → form → generate); the recipient panel rendered
  the "Listed by the institution — not yet verified" block with
  info@nelf.gov.ng; document scrollWidth = innerWidth = 390 — no
  horizontal overflow.
- Shipped as commit 69d2690; CI run 47378000756 SUCCESS (auto-deploy).
- Live verification on https://howdoi-b97.pages.dev: /complaint-contacts
  and the Studio return 200; the contacts page serves the new verified
  mailboxes (complaints@ptad.gov.ng, customercare@boi.ng,
  info@servicom.gov.ng, info@lsetf.ng) and the new postal addresses
  (PTAD Katsina Ala Crescent; LSETF 16 Billings Way); the Studio page
  serves the NELFUND institution entry and its JS bundles carry the new
  suggestion UI. The sandbox headless browser could not tunnel to the
  live host (proxy limitation of this VM), so the end-to-end drive was
  executed against the identical local export build, and the live
  surface was verified by served-HTML/bundle markers.
