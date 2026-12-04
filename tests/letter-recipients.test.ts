import { describe, it, expect } from "vitest";
import { defaultRecipientIssue, recipientSuggestions, parseRecipients, recipientMailto } from "@/lib/letter-recipients";

describe("complaint recipient routing", () => {
  it("uses the verified provider for first complaints without external recipients", () => {
    const r = recipientSuggestions("Access Bank", "banking", false);
    expect(r.primary?.address).toBe("contactcenter@accessbankplc.com");
    expect(r.regulators).toEqual([]); expect(r.internal).toEqual([]);
  });
  it("suggests the internal ombudsman and CBN only for follow-up", () => {
    const r = recipientSuggestions("Access Bank", "banking", true);
    expect(r.internal.map((p) => p.address)).toContain("cc-ombudsman@accessbankplc.com");
    expect(r.regulators.map((p) => p.address)).toEqual(["cpd@cbn.gov.ng"]);
  });
  it("routes by issue without using unrelated regulator addresses", () => {
    expect(defaultRecipientIssue("telecom-complaint-letter", "")).toBe("telecom");
    expect(recipientSuggestions("", "telecom", true).regulators.map((p) => p.address)).toEqual(["consumerportal@ncc.gov.ng"]);
    expect(recipientSuggestions("", "consumer", true).regulators.map((p) => p.address)).toEqual(["contact@fccpc.gov.ng"]);
    expect(recipientSuggestions("", "digital-lender", true).regulators.map((p) => p.address)).toEqual(["lenderstaskforce@fccpc.gov.ng"]);
    expect(recipientSuggestions("", "privacy", true).regulators.map((p) => p.address)).toEqual(["dpo@ndpc.gov.ng"]);
    expect(recipientSuggestions("", "electricity", true).regulators).toEqual([]);
    expect(recipientSuggestions("", "insurance", true).regulators).toEqual([]);
  });
  it("does not prefill an unverified or mismatched institution", () => {
    expect(recipientSuggestions("NIMC", "general", false).primary).toBeUndefined();
    expect(recipientSuggestions("Access Bank", "telecom", false).primary).toBeUndefined();
    expect(recipientSuggestions("Unknown Seller", "consumer", false).primary).toBeUndefined();
  });
  it("encodes mail headers and deduplicates addresses", () => {
    const url = recipientMailto("Bank@example.com", "bank@example.com; cc@example.com", "Issue\nBcc: unexpected", "Body & details");
    expect(url).not.toBeNull();
    expect(url).toContain("mailto:bank%40example.com?");
    expect(url).toContain("&cc=cc%40example.com");
    expect(url).toContain("body=Body%20%26%20details");
    expect(url).not.toContain("%0A");
    expect(recipientMailto("bad", "", "x", "y")).toBeNull();
    expect(recipientMailto("", "", "x", "y")).toBeNull();
    expect(parseRecipients("a@example.com\r\nBcc: b@example.com").valid).toBe(false);
  });
});
