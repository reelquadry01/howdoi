import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import {
  checkLink, checkMessage, loanCost, savingsGoal, findRegistrar, verifiedDomains,
} from "@/lib/tools";

describe("verified domain registry is data-driven from SOURCES", () => {
  it("contains only genuine_verified domains and includes cbn.gov.ng", () => {
    const domains = verifiedDomains().map((d) => d.domain);
    expect(domains).toContain("cbn.gov.ng");
    expect(domains).toContain("nimc.gov.ng");
    // NG-CBN-02 has no verdict set — its subdomain must NOT appear as its own verified entry.
    expect(domains).not.toContain("complaintsportal.cbn.gov.ng");
    // NDPA was re-pointed to ndpc.gov.ng and re-verified genuine in Sule's pass 2 (2026-12-03).
    expect(domains).toContain("ndpc.gov.ng");
  });
});

describe("check a link", () => {
  it("matches a verified official domain and its subdomains", () => {
    const exact = checkLink("https://www.cbn.gov.ng/FinInc/FinLit/LodgeComplaint.html");
    expect(exact.kind).toBe("verified_match");
    expect(exact.matchedDomain?.domain).toBe("cbn.gov.ng");
    const sub = checkLink("passport.immigration.gov.ng/apply");
    expect(sub.kind).toBe("verified_match");
  });

  it("rejects unsafe protocols, URL credentials and misleading addresses", () => {
    for (const input of ["ftp://www.cbn.gov.ng", "https://user@www.cbn.gov.ng", "https://cbn.gov.ng@evil.com", "https://evil.com\\\\@www.cbn.gov.ng"]) {
      expect(checkLink(input).kind).toBe("invalid");
    }
    expect(checkLink("http://www.cbn.gov.ng").kind).not.toBe("verified_match");
    expect(checkLink("https://complaintsportal.cbn.gov.ng/").kind).not.toBe("verified_match");
    expect(checkLink("https://xn--example-9d0b.cbn.gov.ng/").kind).not.toBe("verified_match");
  });

  it("flags the subdomain trick (official domain in the middle)", () => {
    const r = checkLink("https://cbn.gov.ng.evil.com/login");
    expect(r.kind).toBe("lookalike");
    expect(r.flags.join(" ")).toContain("END with");
  });

  it("flags a lookalike spelling", () => {
    const r = checkLink("https://cbnng.com/secure");
    expect(r.kind).toBe("lookalike");
    const r2 = checkLink("https://nimc-gov.ng/verify");
    expect(r2.kind).toBe("lookalike");
  });

  it("flags shortened links as hiding their destination", () => {
    const r = checkLink("https://bit.ly/3xYzAbc");
    expect(r.kind).toBe("shortener");
    expect(r.headline).not.toMatch(/safe/i);
  });

  it("is honest about unknown domains — never a guarantee", () => {
    const r = checkLink("https://some-random-shop.example.com/page");
    expect(r.kind).toBe("unknown");
    expect(r.headline).toContain("cannot confirm");
    expect(r.headline).toContain("cannot guarantee");
  });

  it("handles input that is not a link", () => {
    expect(checkLink("   ").kind).toBe("invalid");
    expect(checkLink("ht!tp://???").kind).toBe("invalid");
  });

  it("no verdict ever claims a link is 'safe' or 'genuine' for non-verified kinds", () => {
    for (const input of ["https://bit.ly/x", "https://unknown-shop.com", "https://cbn.gov.ng.evil.com"]) {
      const r = checkLink(input);
      expect(r.headline.toLowerCase()).not.toContain("is safe");
      expect(r.headline.toLowerCase()).not.toContain("guaranteed genuine");
    }
  });
});

describe("check a message", () => {
  const scammy = "URGENT: Dear customer, your account will be BLOCKED within 24 hours. Click the link below to update your BVN and send the OTP sent to your phone to avoid suspension: https://bit.ly/xyz";
  it("finds the red flags in a classic fake bank alert", () => {
    const r = checkMessage(scammy);
    const ids = r.flags.map((f) => f.id);
    expect(ids).toContain("asks-for-otp-or-pin");
    expect(ids).toContain("bvn-update-link");
    expect(ids).toContain("account-block-threat");
    expect(ids).toContain("urgency-pressure");
    expect(ids).toContain("click-the-link");
    expect(r.flags.length).toBeGreaterThanOrEqual(5);
  });

  it("finds fake grant and pay-to-receive flags", () => {
    const r = checkMessage("Congratulations! You have won the Federal Government empowerment grant of ₦250,000. Send ₦2,000 processing fee to receive your money now.");
    const ids = r.flags.map((f) => f.id);
    expect(ids).toContain("fake-grant-or-empowerment");
    expect(ids).toContain("pay-to-receive");
    expect(ids).toContain("prize-or-lottery");
  });

  it("a plain message has no flags — and the verdict still never says 'safe'", () => {
    const r = checkMessage("Good afternoon. Your monthly statement is ready. You can collect it at any of our branches during opening hours.");
    expect(r.flags).toHaveLength(0);
    expect(r.headline).toContain("No red flags found");
    expect(r.headline).toContain("still be careful");
    expect(r.headline.toLowerCase()).not.toMatch(/is safe|message is genuine/);
  });

  it("no message verdict anywhere claims safety", () => {
    for (const text of ["Hello, meeting moved to 3pm tomorrow.", scammy, ""]) {
      const r = checkMessage(text);
      expect(r.headline.toLowerCase()).not.toContain("this message is safe");
    }
  });
});

describe("loan cost calculator (pure maths)", () => {
  it("flat rate: ₦100,000 at 10% for 12 months", () => {
    const r = loanCost(100000, 10, 12, "flat");
    expect(r.totalInterest).toBe(10000);
    expect(r.totalRepaid).toBe(110000);
    expect(r.monthlyPayment).toBe(9166.67);
  });
  it("reducing balance: ₦100,000 at 12% for 12 months", () => {
    const r = loanCost(100000, 12, 12, "reducing");
    expect(r.monthlyPayment).toBeCloseTo(8884.88, 2);
    expect(r.totalInterest).toBeCloseTo(6618.55, 1);
    expect(r.totalRepaid).toBeCloseTo(106618.55, 1);
  });
  it("zero rate means zero interest in both methods", () => {
    expect(loanCost(50000, 0, 10, "flat").totalInterest).toBe(0);
    expect(loanCost(50000, 0, 10, "reducing")).toEqual({ monthlyPayment: 5000, totalRepaid: 50000, totalInterest: 0 });
  });
  it("flat costs more than reducing at the same headline rate", () => {
    expect(loanCost(200000, 24, 12, "flat").totalInterest).toBeGreaterThan(loanCost(200000, 24, 12, "reducing").totalInterest);
  });
});

describe("savings goal calculator (pure maths)", () => {
  it("no interest: target divided by months", () => {
    const r = savingsGoal(120000, 12);
    expect(r.monthlySaving).toBe(10000);
    expect(r.totalSavedByYou).toBe(120000);
    expect(r.interestAssumed).toBe(0);
  });
  it("with an interest assumption, the monthly saving is lower and the split adds up", () => {
    const r = savingsGoal(120000, 12, 12);
    expect(r.monthlySaving).toBeLessThan(10000);
    expect(r.totalSavedByYou + r.interestAssumed).toBeCloseTo(120000, 0);
  });
});

describe("find your registrar — only officially published mappings", () => {
  it("finds NGX Group → DataMax from the official mapping", () => {
    const r = findRegistrar("NGX Group");
    expect(r.found).toBe(true);
    expect(r.mapping?.registrarName).toBe("DataMax Registrars");
    expect(r.registrar?.id).toBe("datamax-registrars");
  });
  it("finds Skye Bank → CardinalStone from the SEC circular mapping", () => {
    const r = findRegistrar("Skye Bank");
    expect(r.found).toBe(true);
    expect(r.mapping?.registrarName).toBe("CardinalStone Registrars");
  });
  it("never invents a mapping for an unlisted company", () => {
    const r = findRegistrar("Guaranty Trust");
    expect(r.found).toBe(false);
    expect(r.mapping).toBeNull();
    expect(r.allMappings.length).toBeGreaterThan(0);
  });
});

describe("tools make no network calls and store nothing", () => {
  it("the tool logic and components contain no fetch/storage APIs", () => {
    for (const file of ["src/lib/tools.ts", "src/components/tools-client.tsx"]) {
      const src = readFileSync(file, "utf8");
      expect(src).not.toContain("fetch(");
      expect(src).not.toContain("localStorage");
      expect(src).not.toContain("sessionStorage");
      expect(src).not.toContain("XMLHttpRequest");
      expect(src).not.toContain("sendBeacon");
    }
  });
  it("checking a link/message performs no fetch even if one is stubbed in", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    checkLink("https://www.cbn.gov.ng/");
    checkMessage("send the OTP now, your account will be blocked");
    expect(fetchSpy).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
  it("every tool client component renders the shared PrivacyAssurance", () => {
    const src = readFileSync("src/components/tools-client.tsx", "utf8");
    expect(src).toContain("PrivacyAssurance");
    expect((src.match(/<PrivacyAssurance \/>/g) ?? []).length).toBe(5);
  });
});
