# Information Architecture — Separate Breakdowns (owner instruction, 2026-12-03)

Owner: *"We should have separate breakdowns"* — and, added the same evening:
a third level where a sector splits by provider — **sector → sub-section →
institution**. Nothing lives in one big mixed pile. Code: `src/lib/taxonomy.ts`
(owner-level tree) layered over the canonical Banking/Investing sub-sections
in `src/lib/data.ts` (`SECTIONS` + `guide.sectionSlug`). Every guide and
letter template has exactly **one** primary sub-section (enforced by
`tests/taxonomy.test.ts`); cross-links are allowed, duplicate listings are not.

## 1. The tree (guide counts as at 2026-12-03, drafts included and labelled in the UI)

```
Home
├─ Banking & Money                                    [section]
│  ├─ Transfers & payments problems (1)               failed-bank-transfer ★published-test
│  ├─ ATM, cards & POS (1)                            unauthorised-debit-and-atm-dispense-error
│  ├─ Accounts & BVN (2)                              open-a-tier-1-bank-account · bvn-enrolment-and-safety
│  ├─ Charges & complaints (0 — letters live here)    templates: unauthorised-debit, general-request
│  ├─ Loans & credit (1)                              government-loans-and-support-for-small-business
│  ├─ Savings & basics (0)
│  ├─ Shares & brokers (1)          ┐ owner's "Investing, dividends & shares"
│  ├─ Dividends & unclaimed money (0)┘ presented as two labelled groups so
│  │                                   dividends are findable in their own right
│  ├─ INSTITUTIONS → Banks (24)                       Access…Zenith (INSTITUTION_GROUPS.banks)
│  └─ INSTITUTIONS → Registrars & the market (14)     Veritas · Coronation · Meristem · CardinalStone ·
│                                                     GTL · Africa Prudential · Apel · Centurion · All Crown ·
│                                                     DataMax · EDC · CSCS · SEC complaints · NGX
├─ Identity & documents
│  ├─ NIN & national ID (4)         nin-first-enrolment · nin-id-card-after-enrolment ·
│  │                                correct-your-nin-details · correct-nin-details-preview
│  ├─ Passport (2)                  first-passport-application · renew-your-nigerian-passport
│  └─ Records & certificates (2)    get-a-birth-certificate · police-character-certificate
├─ Consumer & telecom
│  ├─ Network problems & escalation (1)   telecom-complaint-escalation
│  ├─ Consumer rights & refunds (0 — template: consumer-refund-letter)
│  └─ INSTITUTIONS → Networks (4)   MTN Nigeria · Airtel Nigeria · Glo (Globacom) · 9mobile
├─ Work & business
│  ├─ Registering a business (2)    cac-business-name-registration · register-a-business-preview
│  └─ Tax & Tax ID (1)              get-your-tax-id
├─ Utilities & electricity
│  ├─ Billing & meters (2)          electricity-estimated-billing-complaint · …-preview
│  └─ INSTITUTIONS → DisCos (11)    AEDC · BEDC · EKEDP · EEDC · IBEDC · Ikeja Electric ·
│                                   JEDC · Kaduna Electric · KEDCO · PHED · YEDC
├─ Education & exams
│  ├─ Exams & results (2)           jamb-utme-registration-basics · neco-ssce-registration-and-results
│  └─ NYSC (1)                      nysc-mobilisation-registration-basics
├─ Health
│  └─ Health insurance (1)          health-insurance-nhia-enrolment (state schemes differ — see guide)
├─ Work & pensions
│  └─ Pensions (1)                  open-a-pension-rsa
├─ Driving & vehicles
│  ├─ Driver's licence (1)          drivers-licence-new-and-renewal
│  └─ Vehicle documents (0)
├─ Voting & civic
│  └─ Voter registration & PVC (1)  voter-registration-and-pvc
├─ Life events → LINK into the tree above (never duplicate a guide list)
├─ Institutions index (/institutions) → one page per institution
└─ States: federal vs state, 36 states + FCT (STATE_REGISTRY — separate
   breakdown, linked, not rebuilt here; see ALL_STATES_ROLLOUT.md)
```

Cross-filed example: `government-loans-and-support-for-small-business` sits in
the catalogue under *Starting a business*, but its primary sub-section is
**Banking & Money — Loans & credit**; the Business topic page shows it once,
under "Filed under another section", as a link. It is listed in full in
exactly one place.

## 2. The institution layer (sector → sub-section → institution)

- Institution groups: **Banks** (under Banking & Money), **Registrars & the
  market** (under Dividends & unclaimed money), **Networks** (under Network
  problems & escalation), **DisCos** (under Utilities — Your DisCo).
- A guide about **one specific** institution lives under that institution
  (`Institution.guideSlugs`); a **general** guide stays at sub-section level.
  No institution-specific guides exist yet — institution pages say so
  honestly and surface the general guides that apply.
- Institution entries are **names in the breakdown only**. Complaint contacts
  are `needs_review` until the Complaint Contacts crew verifies them against
  each institution's own official site. No emails were invented for this tree.
- Pages: `/institutions` (index, grouped by sector) and
  `/institutions/<slug>` (per institution), plus "By banks / By networks /
  By DisCo" blocks on the relevant topic pages.

## 2b. Official-links directory — the SAME breakdown, for links

Owner, confirming: *"For the links and all — we have them grouped by
categories."* `/official-links` is **not** a flat list. It is grouped
**level → sector → sub-section → link**, mirroring the guide tree, with the
genuineness verdict counted inside every group ("N links · X verified
genuine · Y not yet verified"), and every card still shows its own
VerificationNote. Search filters across all groups. Grouping data:
`SOURCE_SUBSECTION` + prefix fallback in `taxonomy.ts`; a test fails if any
registry source is left ungrouped.

```
Official links (64 sources, 2026-12-03)
├─ Federal — nationwide (62)
│  ├─ Banking & Money — Charges & complaints (4 · 1 verified)
│  ├─ Banking & Money — Accounts & BVN (13 · 0 verified)
│  ├─ Banking & Money — Loans & credit (5 · 3) · Transfers & payments (2 · 0)
│  ├─ Banking & Money — Shares & brokers (2 · 2) · Dividends & unclaimed money (4 · 0)
│  ├─ Banking & Money — Savings & basics (2 · 0)
│  ├─ Identity & documents — NIN (4 · 4) · Passport (2 · 2) · Records & certificates (2 · 0)
│  ├─ Consumer & telecom — Network problems (2 · 2) · Consumer rights (2 · 1)
│  ├─ Work & business — Registering a business (3 · 3) · Tax & Tax ID (2 · 2)
│  ├─ Utilities — Billing & meters (1 · 1)
│  ├─ Education & exams — Exams & results (4 · 0) · NYSC (3 · 0)
│  ├─ Health — Health insurance (1 · 0) · Work & pensions — Pensions (2 · 0)
│  ├─ Driving & vehicles — Driver's licence (1 · 0)
│  └─ Voting & civic — Voter registration & PVC (1 · 0)
└─ State — Lagos (2)
   ├─ Banking & Money — Loans & credit (1 · 1 verified)   [LSETF]
   └─ Work & business — Tax & Tax ID (1 · 1 verified)     [LIRS]
```

Tap depth for links: Home → Official links (1) → group heading on the page →
link (2). Search on the directory page filters without adding depth. The
institution level applies to links the same way as guides: a link published
by a specific bank/DisCo/registrar will sit under that institution in the
contacts directory (§3); regulator/agency links live at sub-section level.

Honest gap the counts expose: whole groups (Accounts & BVN, Dividends,
Education) currently show **0 verified genuine** — those sources were added
by the expansion crews after Sule's last verification pass. The grouping
makes the gap visible per group instead of hiding it in one long list;
Sule's next pass works group by group.

## 3. Complaint Contacts directory — required structure (for the contacts crew)

The contacts crew (building the database) must build the SAME breakdown, not
a flat list: **sector → institution → contacts**, sectors:
Banks / Telcos / Electricity DisCos / Insurance / Pensions /
Investing — registrars & market / Government agencies. Insurance, Pensions
and Government agencies are recorded in `taxonomy.ts` as
`CONTACTS_ONLY_SECTORS` (directory sectors with no guide section yet).
A visitor picks their sector first, then the institution. Escalation routes
(bank→CBN, telco→NCC, DisCo→NERC, insurer→NAICOM, pension→PenCom,
lender→FCCPC) hang off the sector, not off individual entries.

## 4. Pages implementing this architecture

| Page | What it does |
|---|---|
| `/` (home) | Section entry points; Banking/Investing cards deep-link to `/topics/<cat>#<sub-section>` anchors |
| `/topics` | All sections (topics index) |
| `/topics/<category>` | Sub-section breakdown with per-sub-section guide counts (drafts labelled), cross-filed links, institution blocks |
| `/search` | Results **grouped by section path** ("Banking & money — Transfers & payments problems" vs "Investing basics — Dividends & unclaimed money") via `guideSectionLabel` |
| `/life-events/<slug>` | Links each guide into its topics-breakdown path; does not re-list guides as its own taxonomy |
| `/institutions`, `/institutions/<slug>` | Institution layer (new) |
| Guide pages | Unchanged routes (`/guides/<slug>`) — guides do not move when the tree changes |

## 5. Depth rule — 3 taps from home, verified

| Journey | Taps | Verdict |
|---|---|---|
| Home → topic card → guide | 2 | ✅ |
| Home → Topics → topic → guide | 3 | ✅ |
| Home → search → guide | 2 | ✅ |
| Home → topic → sub-section anchor → guide | 3 | ✅ (sub-sections are on the topic page, anchored) |
| Home → Life events → event → guide | 3 | ✅ |
| Home → Topics → topic → institution → institution-specific guide | 4 | ⚠️ **breaks the rule** |
| Home → Institutions → institution → guide | 3 | ✅ (institutions index is one tap from home nav/footer entry — see fix 1) |

**Institution-layer depth fix (agreed pattern):**
1. `/institutions` is a top-level entry (linked from the topics index and
   institution blocks), so the institution route is 3 taps, not 4.
2. Institution-specific guides are ALSO cross-linked from their parent
   sub-section on the topic page — the browse route stays ≤3 taps; the
   institution page is an aggregation view, never the only path.
3. Search results link directly to institution pages (search → institution
   = 2 taps), and the Complaint Contacts directory cross-links each
   institution to the same page.
With fixes 1–3, no guide is *only* reachable in 4 taps; the 4-tap path is a
convenience route, never the sole route.

## 6. Guides that did not fit

- `unauthorised-debit-and-atm-dispense-error` spans two sub-sections
  (ATM/cards and charges). Primary: **ATM, cards & POS** (the ATM dispense
  half is the entry point people search for); it is cross-linked from
  Charges & complaints via the unauthorised-debit letter template, whose
  primary sub-section is Charges & complaints.
- `government-loans-and-support-for-small-business` — see cross-filed note in §1.
- New categories added by Wave 2 crews mid-build (Education & exams, Health,
  Work & pensions) were given sections the same day; nothing was left
  unsectioned — `tests/taxonomy.test.ts` fails the build if a future guide
  lands without a primary sub-section.
