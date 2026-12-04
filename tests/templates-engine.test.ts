import { describe, it, expect, vi, afterEach } from "vitest";
import { TEMPLATES, templateBySlug, renderLetter, blankTemplateText, missingFields, findSensitiveValues, BEFORE_YOU_SEND, BLANK, type Values } from "@/lib/templates";

const base: Values = { fullName: "Ada Example", institution: "Example Bank", amount: "25000", date: "2026-12-01", reference: "TRX123", situation: "not-received", resolution: "reverse", contact: "" };
const ft = templateBySlug("failed-transfer-letter")!;

describe("dynamic letter engine — determinism", () => {
  it("same inputs produce exactly the same letter, subject and variant key", () => {
    const a = renderLetter(ft, base); const b = renderLetter(ft, { ...base });
    expect(a.fullText).toBe(b.fullText); expect(a.variantKey).toBe(b.variantKey);
    expect(a.subject).toContain("₦25,000"); expect(a.subject).toContain("1 December 2026");
    expect(a.body).toContain("complaint tracking reference");
  });
  it("every template renders with only its few fields filled", () => {
    for (const t of TEMPLATES) {
      const v: Values = { institution: "Example Org", amount: "10000", date: "2026-11-02", situation: t.fields.find((f) => f.id === "situation")?.options?.[0]?.value ?? "", resolution: t.resolutions[0].value };
      const r = renderLetter(t, v);
      expect(r.body.length).toBeGreaterThan(200); expect(r.subject.length).toBeGreaterThan(5);
      expect(t.reviewStatus).toBe("draft"); expect(t.reviewedBy).toContain("Yewande");
      for (const f of t.fields) expect(f.id.toLowerCase()).not.toMatch(/pin|otp|bvn|nin|password|accountnumber/);
    }
  });
});

describe("situation toggles change the letter appropriately", () => {
  it("prior complaint adds prior + escalation paragraphs; first complaint has neither", () => {
    const first = renderLetter(ft, base);
    expect(first.body).not.toContain("formal escalation"); expect(first.body).not.toContain("follow-up to my earlier complaint"); expect(first.body).not.toContain("first reported this");
    const follow = renderLetter(ft, { ...base, priorComplaintDate: "2026-11-20", priorRef: "CMP-9" });
    expect(follow.body).toContain("CMP-9"); expect(follow.body.toLowerCase()).toContain("escalat");
    expect(follow.fullText).not.toBe(first.fullText); expect(follow.variantKey).not.toBe(first.variantKey);
  });
  it("pending situation adds the pending paragraph only for that situation", () => {
    const pending = renderLetter(ft, { ...base, situation: "pending" });
    expect(pending.body.toLowerCase()).toContain("pending");
    expect(renderLetter(ft, base).body).not.toContain("still showing as pending");
  });
  it("resolution choice changes the ask", () => {
    expect(renderLetter(ft, { ...base, resolution: "complete" }).body).toContain("complete the transfer");
    expect(renderLetter(ft, { ...base, resolution: "reverse" }).body).toContain("reverse the money");
  });
  it("electricity + telecom drafts carry their escalation routes only after a prior complaint", () => {
    const elec = templateBySlug("electricity-billing-letter")!;
    expect(renderLetter(elec, { institution: "Example DisCo", amount: "48000", date: "2026-11-01", situation: "estimated", resolution: "recalculate" }).body).not.toContain("formal escalation");
    expect(renderLetter(elec, { institution: "Example DisCo", amount: "48000", date: "2026-11-01", situation: "no-supply", resolution: "adjust", priorComplaintDate: "2026-11-10" }).body.toLowerCase()).toContain("regulator");
    const tel = templateBySlug("telecom-complaint-letter")!;
    const t2 = renderLetter(tel, { institution: "Example Mobile", date: "2026-11-05", situation: "billing", resolution: "refund", priorRef: "T-77" });
    expect(t2.body).toContain("Nigerian Communications Commission"); expect(t2.body).toContain("did not subscribe");
  });
});

describe("no editorial machinery in the letter (owner instruction 2026-12-04 — supersedes the DELETE markers)", () => {
  const filledFor = (t: (typeof TEMPLATES)[number]): Values => ({ fullName: "Ada Example", institution: "Example Org", amount: "10000", date: "2026-11-02", reference: "REF-1", situation: t.fields.find((f) => f.id === "situation")?.options?.[0]?.value ?? "", resolution: t.resolutions[0].value, priorComplaintDate: "2026-10-01", priorRef: "P-1", contact: "ada@example.com" });
  it("the letter contains no DELETE text and no bracketed instructions — every template, filled and unfilled", () => {
    for (const t of TEMPLATES) {
      for (const v of [filledFor(t), {} as Values]) {
        const r = renderLetter(t, v);
        for (const text of [r.subject, r.body, r.fullText]) {
          expect(text, t.slug).not.toContain("DELETE");
          expect(text, t.slug).not.toContain("[");
          expect(text, t.slug).not.toContain("]");
        }
        expect(r.body.length, t.slug).toBeGreaterThan(100);
      }
    }
  });
  it("there is ONE version of the letter — no marked/clean split remains", () => {
    const r = renderLetter(ft, base) as unknown as Record<string, unknown>;
    expect(r.cleanBody).toBeUndefined(); expect(r.cleanSubject).toBeUndefined(); expect(r.cleanFullText).toBeUndefined();
    expect(r.markedBody).toBeUndefined(); expect(r.markedFullText).toBeUndefined();
  });
  it("unfilled values render as the clean underscore blank, in body and subject", () => {
    const r = renderLetter(ft, { ...base, institution: "", amount: "", date: "", reference: "" });
    expect(r.body).toContain(BLANK);
    expect(r.subject).toContain(BLANK);
    const empty = renderLetter(ft, {});
    expect(empty.body.trimEnd().endsWith(BLANK)).toBe(true); // the signature line is a blank
    expect(BLANK).toBe("____________");
  });
  it("filled values appear in the letter and leave no blank behind", () => {
    for (const t of TEMPLATES) {
      const r = renderLetter(t, filledFor(t));
      expect(r.body, t.slug).not.toContain(BLANK);
      expect(r.subject, t.slug).not.toContain(BLANK);
      expect(r.body, t.slug).toContain("Example Org");
      expect(r.body, t.slug).toContain("Ada Example");
    }
    expect(renderLetter(ft, base).body).toContain("₦25,000");
  });
  it("the Still-to-fill-in list matches exactly the unfilled blank-leaving fields, per template", () => {
    const expected: Record<string, string[]> = {
      "failed-transfer-letter": ["fullName", "institution", "amount", "date"],
      "electricity-billing-letter": ["fullName", "institution", "amount", "date"],
      "telecom-complaint-letter": ["fullName", "institution", "date"],
      "unauthorised-debit-letter": ["fullName", "institution", "amount", "date"],
      "consumer-refund-letter": ["fullName", "institution", "amount", "date"],
      "general-request-letter": ["fullName", "institution"],
    };
    for (const t of TEMPLATES) {
      expect(missingFields(t, {}).map((f) => f.id), t.slug).toEqual(expected[t.slug]);
      expect(renderLetter(t, {}).missing, t.slug).toEqual(expected[t.slug]);
      expect(missingFields(t, filledFor(t)), t.slug).toEqual([]);
      expect(renderLetter(t, filledFor(t)).missing, t.slug).toEqual([]);
      // Filling one field shrinks the list by exactly that field.
      const one = missingFields(t, { [expected[t.slug][0]]: "x" }).map((f) => f.id);
      expect(one, t.slug).toEqual(expected[t.slug].slice(1));
    }
  });
  it("optional paragraphs are present if and only if their form control is on", () => {
    // The prior-complaint control = the prior date / reference answers.
    const off = renderLetter(ft, base);
    expect(off.body).not.toContain("first reported this"); expect(off.body.toLowerCase()).not.toContain("escalat");
    const on = renderLetter(ft, { ...base, priorComplaintDate: "2026-11-20" });
    expect(on.body).toContain("20 November 2026"); // either approved prior-paragraph variant
    expect(on.body.toLowerCase()).toContain("escalat");
    expect(on.body).not.toContain(BLANK); // a ref-only or date-only prior answer never leaves a mid-sentence blank
    const refOnly = renderLetter(ft, { ...base, priorRef: "CMP-9" });
    expect(refOnly.body).toContain("CMP-9"); expect(refOnly.body).not.toContain(BLANK);
    // Situation paragraphs follow the situation select, nothing else.
    expect(renderLetter(ft, { ...base, situation: "pending" }).body.toLowerCase()).toContain("pending");
    expect(off.body).not.toContain("still showing as pending");
  });
  it("the checklist wording no longer mentions DELETE, and guidance lives in the UI source, not the letter", () => {
    for (const item of BEFORE_YOU_SEND) expect(item).not.toContain("DELETE");
    const src = readFileSync("src/components/letter-engine.tsx", "utf8");
    expect(src).not.toContain("DELETE");
    expect(src).not.toContain("cleanLetterText");
    expect(src).toContain("BeforeYouSendChecklist");
    expect(src.indexOf("<BeforeYouSendChecklist />")).toBeGreaterThan(src.indexOf("Your letter"));
    expect(src).toContain("StillToFillIn");
    expect(src).toContain("Still to fill in");
    expect(src).toContain("Your letter is complete");
    expect(src).toContain("letter-blank");
    expect(src).toContain("Copy letter");
    // Mailto uses the one letter text directly — no derived second version.
    expect(src).toContain("subject={subject} body={letter}");
    const recipients = readFileSync("src/components/letter-recipients.tsx", "utf8");
    expect(recipients).toContain("recipientMailto(to, cc, subject, body)");
    const routing = readFileSync("src/lib/letter-recipients.ts", "utf8");
    expect(routing).toContain("encodeURIComponent(body)");
  });
});

describe("sensitive-data guard", () => {
  it("blocks PIN/OTP-labelled values and long digit sequences in any field", () => {
    expect(() => renderLetter(ft, { ...base, detail: "my PIN is 1234" })).toThrow(/PIN, OTP/);
    expect(() => renderLetter(ft, { ...base, detail: "call me about 01234567890" })).toThrow();
    expect(findSensitiveValues({ detail: "my otp: 998877" })).toContain("detail");
    expect(findSensitiveValues({ detail: "the signal was poor all week" })).toEqual([]);
  });
  it("blank template (no-JS path) contains no sensitive fields and is labelled as a blank form", () => {
    const blank = blankTemplateText(ft);
    expect(blank).toContain("blank template"); expect(blank.toLowerCase()).not.toContain("enter your pin");
  });
});

describe("local-only generation", () => {
  afterEach(() => vi.restoreAllMocks());
  it("rendering makes no network call", () => {
    const fetchSpy = vi.fn(); vi.stubGlobal("fetch", fetchSpy);
    renderLetter(ft, base); renderLetter(templateBySlug("telecom-complaint-letter")!, { institution: "X", date: "2026-11-01", situation: "data", resolution: "explain" });
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

describe("invited numbers are not blocked", () => {
  it("a phone in the optional contact field and a numeric transaction reference still render", () => {
    const r = renderLetter(ft, { ...base, contact: "08030000000", reference: "123456789012345" });
    expect(r.body).toContain("08030000000");
    expect(() => renderLetter(ft, { ...base, contact: "my pin is 1234" })).toThrow();
  });
});

import { TOOL_PICK_LISTS, INSTITUTION_GROUPS, SOURCES } from "@/lib/data";
import { readFileSync } from "fs";
describe("data-driven pick-lists (updatability)", () => {
  it("every template's complaint-type options and resolutions ARE the data-layer lists (same object)", () => {
    for (const t of TEMPLATES) {
      const pick = TOOL_PICK_LISTS[t.slug]; expect(pick, t.slug).toBeDefined();
      const sit = t.fields.find((f) => f.id === "situation");
      expect(sit?.options).toBe(pick.situations);
      expect(t.resolutions).toBe(pick.resolutions);
      expect(pick.situations.length).toBeGreaterThanOrEqual(3);
    }
  });
  it("institution suggestions come from INSTITUTION_GROUPS, and offices are derived from the registry", () => {
    expect(INSTITUTION_GROUPS.banks.length).toBeGreaterThan(10);
    expect(INSTITUTION_GROUPS.discos.length).toBe(11);
    expect(INSTITUTION_GROUPS.telcos).toContain("MTN Nigeria");
    const publishers = [...new Set(SOURCES.map((s) => s.publisher))];
    expect(INSTITUTION_GROUPS.offices).toEqual(publishers);
    const groupsUsed = TEMPLATES.flatMap((t) => t.fields.map((f) => f.listGroup).filter(Boolean));
    for (const g of groupsUsed) expect(INSTITUTION_GROUPS[g as string]?.length).toBeGreaterThan(0);
  });
});
describe("privacy assurance is true for the tool component", () => {
  const src = readFileSync("src/components/letter-engine.tsx", "utf8");
  it("shows the assurance before the form, with the plain-English repeat line, and repeats it at the output", () => {
    // Since the Tier-1 language build (2026-12-04) the assurance text
    // lives in the i18n dictionary (English = authoritative) and the
    // component renders it via t(); the wording itself is unchanged.
    const dict = readFileSync("src/lib/i18n.ts", "utf8");
    expect(dict).toContain("Your information stays on your phone");
    expect(dict).toContain("What you type here stays on your phone");
    expect(src).toContain('t("privacyTitle")');
    expect(src).toContain('t("privacyRepeat")');
    expect(src).toContain("PRIVACY_REPEAT");
    expect(src.indexOf("<PrivacyAssurance />")).toBeLessThan(src.indexOf("<form"));
  });
  it("the tool component makes no network call and persists nothing — the notice does not overclaim", () => {
    expect(src).not.toContain("fetch(");
    expect(src).not.toContain("localStorage");
    expect(src).not.toContain("sessionStorage");
  });
});
