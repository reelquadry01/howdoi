# Letter templates — engine, privacy, and updatability

## Engine
`src/lib/templates/` — typed schemas + deterministic rendering, 100% local, no AI.
Same situation in = same letter out; different situation = materially different
letter (conditional prior-complaint/escalation paragraphs, 2–3 approved variants
per paragraph). Templates: failed transfer, electricity billing dispute,
telecom complaint, unauthorised debit, consumer refund, general request — all
`reviewStatus: "draft"` (Yewande AI-reviewed 2026-12-03; named human review pending).

## "State the part to delete" — markers & clean copy (owner instruction, 2026-12-03)

A generated draft is a **working draft**. Anything in it that is guidance for
the visitor — not words for the institution — is marked so a first-time user
cannot miss it. The mechanism lives in the engine
(`src/lib/templates/engine.ts`), so all six templates inherit it; no template
hand-edits its own markers.

- **Guidance block first.** Every marked draft opens with
  `[DELETE THIS BLOCK BEFORE SENDING — BEFORE YOU SEND: 1) … 2) … 3) …]` —
  the same three-item checklist the tool UI renders above the draft
  (`BeforeYouSendChecklist`, plain language + Pidgin line).
- **Instruction lines** (the template's closing note, the safety reminder)
  render as `[DELETE THIS LINE BEFORE SENDING — …]`.
- **Unfilled placeholders** render as `[DELETE OR REPLACE: <label>]`
  (e.g. `[DELETE OR REPLACE: your bank name]`, `[DELETE OR REPLACE: amount]`).
- **Conditional / optional paragraphs** (any paragraph with a `when`
  condition, or flagged `optional`) carry the header note
  `[DELETE THIS PARAGRAPH IF IT DOES NOT APPLY TO YOU]` in the marked draft.
- **Clean version.** `cleanLetterText()` strips every DELETE-marked
  line/block and every bracketed placeholder (a placeholder inside a sentence
  loses only the token, never the sentence). `renderLetter` returns both:
  `body`/`fullText` (marked) and `cleanBody`/`cleanFullText`/`cleanSubject`.
  In the tool UI, **Copy clean version**, **Download clean version** and
  **Open in my email app** (mailto) all use the clean version — computed live
  from the editor, so it follows the visitor's own edits; the marked draft
  remains available as "Copy / Download working draft" for editing.
- **Tests** (`tests/templates-engine.test.ts`) prove, for all six templates,
  filled and unfilled: the marked draft contains the markers, and the clean
  version contains no `[DELETE` text and no bracketed placeholder.
- **Yewande clarity review (2026-12-03):** marker wording passes — every
  marker starts with the word DELETE, says *when* (before sending / if it
  does not apply), and the checklist says *why* (the lines are instructions
  for the visitor; the institution should never see them). One-read test:
  a first-time user can tell, without help, which lines are theirs to remove.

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
