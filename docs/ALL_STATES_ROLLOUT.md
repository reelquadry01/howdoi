# All-States Rollout — 36 States + FCT

Owner instruction, 2026-12-03 (voice): *"For state, ensure to include all
states. Not just others."* — **every state is in scope.** Lagos is first in
depth; no state is out of scope, and no state is "covered" until its own
sources are verified.

## 1. Structure in place (no restructuring needed to add a state)

| Layer | What exists | State dimension |
|---|---|---|
| Runtime data (`src/lib/data.ts`) | `STATES` — visitor-facing name list used by the search state filter | Already listed all 36 states + FCT (verified 2026-12-03) |
| Runtime data (`src/lib/data.ts`) | **`STATE_REGISTRY` (new)** — 37 `StateRec` entries: `name`, `code` (ISO 3166-2:NG, e.g. `NG-LA`), `region`, `wave`, `coverage`, and 5 institution `slots` per state | Adding a state = filling its slots with verified data |
| Guides (`Guide`) | `jurisdiction` (display text) + `jurisdictionCode` (e.g. `NG-FED`) | A state guide/version uses that state's code (e.g. `NG-LA`); a guide may carry state-variance notes per state code |
| Postgres (`db/migrations/0001_init.sql`) | `jurisdictions` table: `code` unique, `level` includes `state`, `parent_id` self-reference; `guide_versions.jurisdiction_id` and `claims.jurisdiction_id` reference it | Already per-state capable — no schema change needed |
| Postgres (**`db/migrations/0003_states.sql`, new**) | Seeds `NG-FED` + all 37 state jurisdictions as children of federal, idempotently | Seed = a row exists, **not** that anything about the state is verified |

**Rule:** adding coverage for a state is a *data* task (research → verify →
review → fill slots → publish state-tagged guides). It never requires a code
or schema change. If a future need does require one, that is a design smell —
stop and re-check this document.

## 2. The 37 — registry with honest placeholders

Every state has 5 institution slots, all starting `needs_review` with
`institutionName: null` and `url: null` — **placeholders name the institution
TYPE only; specific names/URLs are never invented, guessed, or copied from
another state:**

1. **Revenue service** — state internal revenue service (state tax / payer ID)
2. **Electricity** — electricity regulator / DisCo variance for that state
3. **State schemes** — state support schemes (credit/grants/empowerment), genuine only
4. **Tenancy & local services** — state tenancy law and local-service agencies
5. **Business support** — state business-support / investment-promotion body

Only Lagos has any filled slots today, and only where a Lagos primary source
was actually retrieved on 2026-12-03: revenue (LIRS, `NG-LIRS-01`) and state
schemes (LSETF, `NG-LSETF-01`), both still at `source_retrieved`, **not**
human-reviewed. All other 36 states × 5 slots, and Lagos's remaining 3 slots,
are visibly `needs_review` — the directory shows the gap instead of hiding it.

Full machine-readable list: `STATE_REGISTRY` in `src/lib/data.ts`
(guarded by `tests/states.test.ts`: exactly 37 entries, unique codes, no
filled slot without a source code, no `needs_review` slot carrying a name).

## 3. Phased rollout — Lagos deep first, then by region

| Wave | Scope | States |
|---|---|---|
| **1** | Lagos — deep | Lagos (NG-LA) |
| **2** | FCT + rest of South West | FCT — Abuja, Ekiti, Ogun, Ondo, Osun, Oyo |
| **3** | South South + South East | Akwa Ibom, Bayelsa, Cross River, Delta, Edo, Rivers, Abia, Anambra, Ebonyi, Enugu, Imo |
| **4** | North Central | Benue, Kogi, Kwara, Nasarawa, Niger, Plateau |
| **5** | North West | Jigawa, Kaduna, Kano, Katsina, Kebbi, Sokoto, Zamfara |
| **6** | North East | Adamawa, Bauchi, Borno, Gombe, Taraba, Yobe |

Wave order is a plan, not a promise: search/feedback demand evidence can
re-order waves 2–6 (record the change and the evidence here). Wave 1 does not
move — Lagos is where the owner, pilot audience and reviewer access are.

## 4. Per-state verification workload (explicit, per state)

Nothing publishes for a state until **all three passes** are done for that
state's own sources:

| Pass | Who | Work per state |
|---|---|---|
| Research | Efe (researcher) | Retrieve primary sources for the 5 slots + any state-specific guides; record publisher, exact URL, retrieved date, effective dates; name-currency check (ADR-010: current name from the institution's own site, former name as alias + visible formerly-line) |
| Genuineness | Sule (link verifier) | Per link: exact official-domain match, independent corroboration, redirect/drift check → `genuine_verified` / `unverified` / `fake_or_suspicious` / `broken`. Unverified links are labelled as such to visitors, never dressed as official |
| Review | Yewande (fact-check reviewer) | Claim-level gate per guide: every actionable claim has approved evidence for **that state**, jurisdiction tagged, review-due date set. Author/reviewer separation holds |

**Never copy Lagos facts onto another state.** Amounts, rates, deadlines,
portals, regulator names and scheme rules from Lagos (or any state) are
evidence about *that state only*. Another state's slot stays `needs_review`
until its own source says so — similarity is not evidence. (Worked example
already in the data: the LSETF guide step tells non-Lagos readers to check
their own state's equivalent rather than assume LSETF terms apply.)

## 5. "This differs by state" — how visitors are routed

1. **State filter** on search (`STATES` list): choosing a state ranks that
   state's guides first and labels state-specific results with their state.
2. **Jurisdiction line on every guide**: federal guides say "Nigeria —
   nationwide (federal)"; state guides name the state and its code.
3. **Variance pattern inside federal guides**: where a step genuinely varies
   (electricity complaints are the live example — NERC vs a state regulator),
   the guide carries an explicit state-check step: *"This step differs by
   state — check your state's position"* and links the state slot/guide when
   one exists, or says plainly that the state position is **not yet
   confirmed** when it doesn't. Silence is not an option: an unconfirmed
   state position is labelled, never smoothed over with the federal or Lagos
   version.
4. **No auto-detection**: HowDoI never guesses a visitor's state from IP or
   device. The visitor picks; nationwide results remain visible and labelled.

## 6. Status today (2026-12-03)

- Structure: **complete** (registry, codes, migration seed, tests).
- Content: Lagos `in_progress` (2 of 5 slots source-retrieved, 0 published
  state guides); all other states `not_started` — honestly, in the open.
- Next action: finish Lagos wave 1 slots (electricity regulator position,
  tenancy, business support) through the three passes, then open wave 2.
