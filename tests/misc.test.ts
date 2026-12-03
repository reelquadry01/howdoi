import { describe, it, expect } from "vitest";
import { generateFailedTransferLetter, EMPTY_LETTER, assertNoForbiddenFields } from "@/lib/templates";
import { redactSensitive } from "@/lib/redact";
import { assertSafeUrl, diffContent, validateRedirectChain } from "../workers/source-monitor/guard";
import { SOURCES, publishedGuides } from "@/lib/data";
describe("letter generation (local)", () => {
  const letter = generateFailedTransferLetter({ ...EMPTY_LETTER, bankName: "Example Bank", amount: "₦25,000", date: "2026-12-01", reference: "TRX123" });
  it("includes amount, date, reference and tracking request", () => { expect(letter).toContain("₦25,000"); expect(letter).toContain("TRX123"); expect(letter).toContain("complaint tracking reference"); });
  it("uses placeholders, never invents values, when fields are blank", () => { const blank = generateFailedTransferLetter(EMPTY_LETTER); expect(blank).toContain("[amount"); expect(blank).not.toContain("₦25,000"); });
  it("template schema has no PIN/OTP/account fields", () => { expect(() => assertNoForbiddenFields(Object.keys(EMPTY_LETTER))).not.toThrow(); expect(() => assertNoForbiddenFields(["pin"])).toThrow(); });
});
describe("redaction", () => {
  it("removes account-number-like sequences", () => { const r = redactSensitive("my account is 0123456789 please help"); expect(r.text).not.toContain("0123456789"); expect(r.redactions.length).toBeGreaterThan(0); });
  it("removes phone and email", () => { const r = redactSensitive("call 08025332438 or a@b.com"); expect(r.text).not.toContain("08025332438"); expect(r.text).not.toContain("a@b.com"); });
  it("leaves ordinary text alone", () => { expect(redactSensitive("the transfer failed yesterday").redactions).toEqual([]); });
});
describe("source monitor SSRF guard", () => {
  it("allows the CBN https URL", () => { expect(assertSafeUrl("https://www.cbn.gov.ng/FinInc/FinLit/LodgeComplaint.html").hostname).toBe("www.cbn.gov.ng"); });
  it.each(["http://localhost/admin", "http://127.0.0.1/", "http://169.254.169.254/latest/meta-data/", "http://10.0.0.5/", "http://192.168.1.1/", "ftp://example.com/x", "file:///etc/passwd", "https://metadata.google.internal/"])("blocks %s", (u) => { expect(() => assertSafeUrl(u)).toThrow(); });
  it("blocks a redirect chain that lands on a private IP", () => { expect(() => validateRedirectChain(["https://example.com/", "http://172.16.0.9/"])).toThrow(); });
  it("detects a fee change as major diff", () => { const d = diffContent("<p>Fee is 100 naira</p>", "<p>Fee is 200 naira, deadline 30 days</p>"); expect(d.changed).toBe(true); expect(d.severity).toBe("major"); });
  it("identical content is unchanged", () => { expect(diffContent("<p>Same</p>", "<p>Same</p>").changed).toBe(false); });
});
describe("seed integrity", () => {
  it("registry has all spec §6.5 sources (12 rows), all needs_review", () => { expect(SOURCES).toHaveLength(12); expect(SOURCES.every((s) => s.verificationStatus === "needs_review")).toBe(true); });
  it("published test guide states no fee and no duration", () => { const g = publishedGuides()[0]; expect(g.costOfficial).toBeNull(); expect(g.durationText).toBeNull(); });
});
