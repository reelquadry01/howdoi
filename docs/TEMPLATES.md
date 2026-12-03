# Letter templates — engine, privacy, and updatability

## Engine
`src/lib/templates/` — typed schemas + deterministic rendering, 100% local, no AI.
Same situation in = same letter out; different situation = materially different
letter (conditional prior-complaint/escalation paragraphs, 2–3 approved variants
per paragraph). Templates: failed transfer, electricity billing dispute,
telecom complaint, unauthorised debit, consumer refund, general request — all
`reviewStatus: "draft"` (Yewande AI-reviewed 2026-12-03; named human review pending).

## Privacy assurance (owner-approved, on every tool)
Every tool page shows a **Privacy Assurance** notice *before* the form, in plain
language with a Pidgin line, and repeats it briefly at the draft output:

> Your information stays on your phone — rest assured. Everything you type in
> this tool stays on this device. It is not sent to HowDoI, not stored on any
> server, and nothing is saved… *Wetin you type here dey stay for your phone —
> e no dey go anywhere, and we no dey keep am.*

The wording is tool-scoped and matches technical reality: the tool component
(`src/components/letter-engine.tsx`) holds form state in memory only — no
network call, no browser storage — and `tests/templates-engine.test.ts`
guards exactly that (fails if the component ever gains a fetch or persistence
call). The notice makes **no** claim about other parts of the site: guide
checklists, for example, deliberately save tick-box progress on the device,
and say so on their own page.

## Updatability — pick-lists are data, not code
Institution lists, complaint-type (situation) options, resolution options and
every other pick-list in the tools are **data-driven from the data layer**
(`src/lib/data.ts`):

- `TOOL_PICK_LISTS[templateSlug]` — situations + resolutions for every template.
  Template definitions reference these lists directly; they contain no
  pick-list literals of their own (guarded by a same-object test).
- `INSTITUTION_GROUPS` — `banks`, `discos` (all 11 DisCos), `telcos`, and
  `offices`, where `offices` is **derived from the source registry**
  (`SOURCES` publishers), so a new registry publisher appears automatically.
- Institution fields are pick-or-type (a suggestion list, never a wall): a
  visitor whose bank/DisCo is not listed can still type it and get a letter.

**To update a tool, update the registry/data (with editorial review) — the
tools follow.** No template or UI code change is needed, so lists cannot go
stale in code while the registry moves on.
