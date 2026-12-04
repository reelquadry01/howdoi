# Letter templates — engine, privacy, and updatability

## Engine
`src/lib/templates/` — typed schemas + deterministic rendering, 100% local, no AI.
Same situation in = same letter out; different situation = materially different
letter (conditional prior-complaint/escalation paragraphs, 2–3 approved variants
per paragraph). Templates: failed transfer, electricity billing dispute,
telecom complaint, unauthorised debit, consumer refund, general request — all
`reviewStatus: "draft"` (Yewande AI-reviewed 2026-12-03; named human review pending).

## No editorial machinery in the letter (owner instruction, 2026-12-04)

**Supersession:** the 2026-12-03 "state the part to delete" marker system
(commit `4af7daf` — `[DELETE THIS LINE…]` / `[DELETE OR REPLACE: …]` markers
inside the draft, plus a `cleanLetterText()` stripper and a marked/clean
split) was **abolished** on 2026-12-04. The owner ruled the markers make the
letter look dirty: *"The DELETE OR REPLACE:… seems to make it dirt. Do it
properly."* The proper fix: **all** editorial machinery moved out of the
letter text and into the tool UI, beside the letter.

- **The letter is just a letter.** Generated text contains zero markers,
  zero bracketed instructions, no guidance block, no closing-note lines.
  `renderLetter` returns ONE version (`subject` / `body` / `fullText`);
  copy, download and mailto all use exactly that text. `cleanLetterText`
  and the `marked*` / `clean*` fields are gone.
- **Unfilled fields are clean blanks.** In plain text an unfilled value is
  the underscore blank `____________` (`BLANK` in the engine) — including a
  signature blank when no name is given. On screen the tool styles the same
  blank as a quiet writing line (`.letter-blank`: dotted rule, pale mint
  wash), so the eye finds what is missing without any instruction text.
- **Guidance lives in the UI, never in the output:**
  - the **Before you send** checklist (`BeforeYouSendChecklist`, plain
    language, with the checklist restated in one plain-English line —
    owner ruling 2026-12-04: site voice is plain English, no Pidgin)
    sits above the letter;
  - a **Still to fill in** panel lists each still-empty blank-leaving field
    by its friendly label ("Your bank name", "Amount", "Date of
    transfer"…). It is driven by `missingFields()` — fields flagged
    `showsBlankWhenEmpty` in the definitions (institution, amount, date and
    the sign-off name, per template). The panel shrinks as the form is
    filled and becomes a quiet **"Your letter is complete"** note when
    nothing is left. It is never part of copy/download/mailto;
  - each template's **closing note** is shown under the letter in an
    "A note for you — this is not part of the letter" box.
- **Optional paragraphs are form controls, not letter text.** Every
  conditional paragraph is driven by an answer: the situation select, the
  reference/detail fields — and the prior-complaint/escalation paragraphs
  by an explicit checkbox, **"I already raised this matter before"**, which
  reveals the earlier-complaint date/reference fields; unticked, those
  answers never reach the letter. Prior-paragraph variants word the date
  conditionally, so a reference-only follow-up never leaves a mid-sentence
  blank.
- **Per-template control mapping:** failed transfer / electricity / telecom
  / unauthorised debit / refund — situation select + prior-complaint toggle
  (+ reference field where the template has one); general request —
  situation select + prior-complaint toggle. Blank-leaving fields:
  institution + amount + date + name (failed transfer, electricity,
  unauthorised debit, refund); institution + date + name (telecom — its
  amount is optional colour, not a blank); institution + name (general
  request — its date is optional).
- **Tests** (`tests/templates-engine.test.ts`) prove, for all six
  templates, filled and unfilled: output contains no "DELETE" and no
  `[`/`]` instruction tokens; unfilled output contains the underscore
  blank; filled output contains the values and no blank; the
  still-to-fill-in list matches exactly the unfilled blank-leaving fields;
  optional paragraphs are present if and only if their control is on.
- **Yewande cleanliness review (2026-12-04):** the failed-transfer letter
  (filled and unfilled) reads as a letter she would send as-is — salutation,
  narrative, ask, thanks, signature; the only non-letter words on the page
  are visibly UI (checklist, panel, note box), and the blanks look like a
  form's writing lines, not annotations.

## Privacy assurance (owner-approved, on every tool)
Every tool page shows a **Privacy Assurance** notice *before* the form, in plain
language, and repeats it briefly at the draft output:

> Your information stays on your phone — rest assured. Everything you type in
> this tool stays on this device. It is not sent to HowDoI, not stored on any
> server, and nothing is saved… *What you type here stays on your phone — it
> does not go anywhere, and we do not keep it.*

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
