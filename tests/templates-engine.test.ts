import { describe, it, expect, vi, afterEach } from "vitest";
import { TEMPLATES, templateBySlug, renderLetter, blankTemplateText, cleanLetterText, findSensitiveValues, BEFORE_YOU_SEND, DELETE_PARAGRAPH_NOTE, type Values } from "@/lib/templates";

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

describe("DELETE markers and the clean version (owner instruction 2026-12-03)", () => {
  it("every template's marked draft opens with the Before-you-send DELETE block and carries DELETE-marked instruction lines", () => {
    for (const t of TEMPLATES) {
      const v: Values = { institution: "Example Org", amount: "10000", date: "2026-11-02", situation: t.fields.find((f) => f.id === "situation")?.options?.[0]?.value ?? "", resolution: t.resolutions[0].value };
      const r = renderLetter(t, v);
      expect(r.body.startsWith("[DELETE THIS BLOCK BEFORE SENDING"), t.slug).toBe(true);
      for (const item of BEFORE_YOU_SEND) expect(r.body, t.slug).toContain(item);
      expect(r.body, t.slug).toContain("[DELETE THIS LINE BEFORE SENDING — NOTE TO YOU, NOT TO THE INSTITUTION:");
      expect(r.body, t.slug).toContain("[DELETE THIS LINE BEFORE SENDING — REMINDER:");
      expect(r.markedBody, t.slug).toBe(r.body); expect(r.markedFullText, t.slug).toBe(r.fullText);
    }
  });
  it("unfilled values are [DELETE OR REPLACE: …] placeholders in the marked draft", () => {
    const r = renderLetter(ft, { ...base, institution: "", amount: "", date: "", reference: "" });
    expect(r.body).toContain("[DELETE OR REPLACE: your bank name]");
    expect(r.subject).toContain("[DELETE OR REPLACE: amount]");
    expect(r.subject).toContain("[DELETE OR REPLACE: date]");
  });
  it("conditional paragraphs carry the delete-if-not-applicable note in the marked draft, and only there", () => {
    const follow = renderLetter(ft, { ...base, priorComplaintDate: "2026-11-20", priorRef: "CMP-9" });
    expect(follow.body).toContain(DELETE_PARAGRAPH_NOTE);
    expect(follow.cleanBody).not.toContain(DELETE_PARAGRAPH_NOTE);
    expect(follow.cleanBody).toContain("CMP-9");
  });
  it("clean version contains no DELETE text and no unfilled placeholders — for every template, filled and unfilled", () => {
    for (const t of TEMPLATES) {
      const filled: Values = { fullName: "Ada Example", institution: "Example Org", amount: "10000", date: "2026-11-02", reference: "REF-1", situation: t.fields.find((f) => f.id === "situation")?.options?.[0]?.value ?? "", resolution: t.resolutions[0].value, priorComplaintDate: "2026-10-01", priorRef: "P-1", contact: "ada@example.com" };
      for (const v of [filled, {} as Values]) {
        const r = renderLetter(t, v);
        expect(r.cleanBody, t.slug).not.toContain("[DELETE");
        expect(r.cleanBody, t.slug).not.toContain("[");
        expect(r.cleanFullText, t.slug).not.toContain("[DELETE");
        expect(r.cleanSubject, t.slug).not.toContain("[");
        expect(r.cleanBody.length, t.slug).toBeGreaterThan(100);
        expect(r.body, t.slug).toContain("[DELETE");
      }
    }
  });
  it("cleanLetterText strips multi-line DELETE blocks, single DELETE lines and placeholders, and keeps real content", () => {
    const messy = ["[DELETE THIS BLOCK BEFORE SENDING — BEFORE YOU SEND:", "1) Delete every line marked DELETE.]", "Dear Sir/Madam,", "[DELETE THIS LINE BEFORE SENDING — a note]", "I paid [DELETE OR REPLACE: amount] to [DELETE OR REPLACE: the seller] yesterday.", "[DELETE THIS PARAGRAPH IF IT DOES NOT APPLY TO YOU]", "This paragraph stays."].join("\n");
    const clean = cleanLetterText(messy);
    expect(clean).not.toContain("[DELETE"); expect(clean).not.toContain("[");
    expect(clean).toContain("Dear Sir/Madam,"); expect(clean).toContain("This paragraph stays.");
    expect(clean).toContain("I paid to yesterday.");
  });
  it("the marked draft stays deterministic, markers included", () => {
    const a = renderLetter(ft, base); const b = renderLetter(ft, { ...base });
    expect(a.markedFullText).toBe(b.markedFullText); expect(a.cleanFullText).toBe(b.cleanFullText);
  });
  it("the tool UI shows the Before-you-send checklist above the draft and defaults mail/clean buttons to the clean version", () => {
    const src = readFileSync("src/components/letter-engine.tsx", "utf8");
    expect(src).toContain("BeforeYouSendChecklist");
    expect(src.indexOf("<BeforeYouSendChecklist />")).toBeGreaterThan(src.indexOf("Your letter"));
    expect(src).toContain("Copy clean version");
    expect(src).toContain("cleanLetterText(letter)");
    expect(src).toContain("body=${encodeURIComponent(cleanBody)}");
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
  it("shows the assurance before the form, with the Pidgin line, and repeats it at the output", () => {
    expect(src).toContain("Your information stays on your phone");
    expect(src).toContain("Wetin you type here dey stay for your phone");
    expect(src).toContain("PRIVACY_REPEAT");
    expect(src.indexOf("<PrivacyAssurance />")).toBeLessThan(src.indexOf("<form"));
  });
  it("the tool component makes no network call and persists nothing — the notice does not overclaim", () => {
    expect(src).not.toContain("fetch(");
    expect(src).not.toContain("localStorage");
    expect(src).not.toContain("sessionStorage");
  });
});
