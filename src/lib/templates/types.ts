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
}
export type Values = Record<string, string>;
export interface Paragraph {
  id: string;
  /** Return false to omit the paragraph entirely (conditional paragraphs). */
  when?: (v: Values) => boolean;
  /** True when the paragraph only applies in some situations even though it is
   *  not conditional in code. Conditional (`when`) paragraphs are treated as
   *  optional too: in the marked working draft they carry the header note
   *  "[DELETE THIS PARAGRAPH IF IT DOES NOT APPLY TO YOU]" (see engine). */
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
  resolutions: { value: string; label: string }[];
  subject: (v: Values, h: Helpers) => string;
  paragraphs: Paragraph[];
  closingNote: string;
}
export interface RenderedLetter {
  /** Subject of the MARKED working draft (may contain [DELETE OR REPLACE: …] placeholders). */
  subject: string;
  /** The MARKED working draft: guidance block, DELETE-marked lines and
   *  [DELETE OR REPLACE: …] placeholders are visible so the visitor can edit. */
  body: string;
  fullText: string;
  /** Same as `body` / `fullText`, named explicitly. */
  markedBody: string;
  markedFullText: string;
  /** The CLEAN version for sending: every DELETE-marked line/block and every
   *  bracketed placeholder stripped (see cleanLetterText in the engine). */
  cleanSubject: string;
  cleanBody: string;
  cleanFullText: string;
  variantKey: string;
  warnings: string[];
}
