import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { SUPPORT_CONFIG, supportLinkDomain, supportPaymentsReady } from "@/lib/support";

const read = (p: string) => readFileSync(p, "utf8");

describe("support config — owner to fill, nothing invented", () => {
  it("ships EMPTY: no payment route renders until the owner supplies real details", () => {
    expect(SUPPORT_CONFIG.bankTransfer).toBeNull();
    expect(SUPPORT_CONFIG.tipLink).toBeNull();
    expect(supportPaymentsReady()).toBe(false);
  });

  it("supportPaymentsReady turns true only when a route is supplied", () => {
    expect(supportPaymentsReady({ bankTransfer: { bankName: "X", accountNumber: "Y", accountName: "Z" }, tipLink: null, publishedNote: null })).toBe(true);
    expect(supportPaymentsReady({ bankTransfer: null, tipLink: { url: "https://example.com/tip", label: "Tip" }, publishedNote: null })).toBe(true);
  });

  it("contains no account-number-shaped strings in the config or the page source", () => {
    // A Nigerian account number is 10 digits; any run of 6+ digits in these
    // sources would mean somebody hard-coded payment-shaped data.
    const digitRun = /\d{6,}/;
    expect(read("src/lib/support.ts")).not.toMatch(digitRun);
    expect(read("src/app/support/page.tsx")).not.toMatch(digitRun);
    expect(read("src/components/support-client.tsx")).not.toMatch(digitRun);
  });
});

describe("support page renders from config, honestly", () => {
  const page = read("src/app/support/page.tsx");
  it("is config-driven and carries the set-up fallback for empty config", () => {
    expect(page).toContain("SUPPORT_CONFIG");
    expect(page).toContain("Support options are being set up");
    expect(page).toContain("on this page only");
  });
  it("states what support never buys and carries the anti-impersonation safety copy", () => {
    expect(page).toContain("No priority help");
    expect(page).toContain("No influence on content");
    expect(page).toContain("never</strong> message you asking for a tip");
    expect(page).toContain("PIN, OTP, password, NIN or BVN");
    expect(page).toContain("it is a scam");
  });
  it("tells senders to confirm the account name matches before sending", () => {
    expect(page).toContain("confirm the account name your bank shows matches");
  });
});

describe("tip link domain honesty", () => {
  it("shows the exact domain, www stripped", () => {
    expect(supportLinkDomain("https://www.buymeacoffee.com/howdoi")).toBe("buymeacoffee.com");
    expect(supportLinkDomain("https://flutterwave.com/pay/example")).toBe("flutterwave.com");
  });
  it("returns null for an unparseable URL instead of guessing", () => {
    expect(supportLinkDomain("not a url")).toBeNull();
  });
});

describe("entry points are quiet and in the agreed places only", () => {
  it("footer links to /support", () => {
    // Footer is SiteFooter in chrome.tsx since the Tier-1 language build
    // (2026-12-04): links are href lists, labels come from the dictionary.
    const chrome = read("src/components/chrome.tsx");
    expect(chrome).toContain('"/support"');
    expect(chrome).toContain('"linkSupport"');
    expect(read("src/lib/i18n.ts")).toContain('linkSupport: "Support HowDoI"');
  });
  it("about page carries one quiet support line", () => {
    expect(read("src/app/about/page.tsx")).toContain('href="/support"');
  });
  it("homepage carries a support card below the main content", () => {
    const home = read("src/app/page.tsx");
    expect(home).toContain('href="/support"');
    expect(home.indexOf('href="/support"')).toBeGreaterThan(home.indexOf("How to trust a guide here"));
  });
  it("no support entry point on tool pages or the complaint flow", () => {
    for (const f of ["src/app/tools/page.tsx", "src/components/letter-engine.tsx", "src/components/tools-client.tsx"]) {
      expect(read(f)).not.toContain('href="/support"');
    }
  });
});
