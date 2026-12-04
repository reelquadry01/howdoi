// Dynamic complaint-letter engine — types.
// 100% local, deterministic, NO AI. Approved phrasing variants only:
// the engine never invents fees, deadlines, laws or promises of an outcome.
export type FieldKind = "text" | "date" | "amount" | "select" | "short-text";
export interface FieldSchema {
  id: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  hint?: string;
  options?: { value: string; label: string }[];
  autoComplete?: string;
  /** Key into INSTITUTION_GROUPS in the data layer — renders pick-or-type suggestions. */
  listGroup?: string;
  maxLength?: number;
  /** True when leaving this field empty leaves a visible blank line in the
   *  letter (the value is written into the letter wherever it appears).
   *  These fields — and only these — are listed by the tool's
   *  "Still to fill in" panel while they are empty. Optional fields whose
   *  paragraphs simply stay out of the letter are NOT flagged. */
  showsBlankWhenEmpty?: boolean;
}
export type Values = Record<string, string>;
export interface Paragraph {
  id: string;
  /** Return false to omit the paragraph entirely (conditional paragraphs). */
  when?: (v: Values) => boolean;
  /** True when the paragraph only applies in some situations even though it
   *  is not conditional in code. Optionality is expressed through the FORM
   *  (a select, a field, the "I already complained" toggle) — since
   *  2026-12-04 nothing about it is ever written into the letter text. */
  optional?: boolean;
  /** 2–3 APPROVED variants. Engine picks one deterministically from the situation inputs. */
  variants: ((v: Values, h: Helpers) => string)[];
}
export interface Helpers {
  ph: (value: string, label: string) => string;
  date: (iso: string) => string;
  amount: (raw: string) => string;
  today: () => string;
}
export interface TemplateDef {
  slug: string;
  title: string;
  institutionLabel: string;
  guideSlug: string | null;
  guideLabel: string | null;
  /** draft = variants written and AI-reviewed by Yewande; still awaiting named human review. */
  reviewStatus: "draft";
  reviewedBy: string;
  reviewNote: string;
  fields: FieldSchema[];
  /** "What to have ready" — practical items to gather before filling the
   *  form, shown beside the form (never inside the letter). Only where it
   *  genuinely applies (smart-guides pass, 2026-12-04). */
  haveReady?: string[];
  resolutions: { value: string; label: string }[];
  subject: (v: Values, h: Helpers) => string;
  paragraphs: Paragraph[];
  closingNote: string;
}
export interface RenderedLetter {
  /** The letter's subject. Unfilled values appear as the plain underscore
   *  blank — never as bracketed instructions. */
  subject: string;
  /** THE letter — the only version there is. It contains no guidance, no
   *  markers and no editorial machinery: copy, download and mailto all use
   *  exactly this text. Unfilled values are underscore blanks. */
  body: string;
  fullText: string;
  variantKey: string;
  warnings: string[];
  /** Ids of the `showsBlankWhenEmpty` fields still empty for these values —
   *  the data behind the tool's "Still to fill in" panel (UI only). */
  missing: string[];
}
