import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { searchSite } from "@/lib/search";
import { PRIMARY_NAV, SECONDARY_NAV, BOTTOM_NAV, TOOL_CATALOG, canonicalUrl } from "@/lib/site";

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

describe("polish round — navigation", () => {
  it("primary nav carries the five working destinations (States demoted 2026-12-04, owner: 'No need for the whole state')", () => {
    expect(PRIMARY_NAV.map((n) => n.href)).toEqual(["/topics", "/tools", "/codes", "/complaint-contacts", "/new-to-nigeria"]);
    expect(SECONDARY_NAV.map((n) => n.href)).toContain("/states");
  });
  it("bottom nav is five thumb destinations starting at Home", () => {
    expect(BOTTOM_NAV).toHaveLength(5);
    expect(BOTTOM_NAV[0].href).toBe("/");
  });
  it("every primary nav href has a real route directory", () => {
    for (const n of [...PRIMARY_NAV, ...BOTTOM_NAV]) {
      if (n.href === "/") continue;
      expect(() => read(`src/app${n.href}/page.tsx`), n.href).not.toThrow();
    }
  });
  it("header is one compact sticky row (h-14), not the old wrapped block", () => {
    const chrome = read("src/components/chrome.tsx");
    expect(chrome).toContain("sticky top-0");
    expect(chrome).toContain("h-14");
    expect(chrome).toContain("aria-current");
    expect(chrome).toContain("pb-[env(safe-area-inset-bottom)]");
  });
});

describe("polish round — typography", () => {
  it("Newsreader is bound with optical sizing and swap; no AI-default faces", () => {
    const layout = read("src/app/layout.tsx");
    expect(layout).toContain('axes: ["opsz"]');
    expect(layout).toContain('display: "swap"');
    const css = read("src/app/globals.css");
    expect(css).toContain("font-optical-sizing: auto");
    expect(css).toContain("tabular-nums");
    expect(css).not.toMatch(/font-family:[^;]*\bInter\b/);
  });
  it("body measure stays ~66ch at 17px", () => {
    const css = read("src/app/globals.css");
    expect(css).toContain("font-size: 1.0625rem");
    expect(css).toContain(".reading { max-width: 44rem; }");
  });
});

describe("polish round — share", () => {
  const share = read("src/components/share.tsx");
  it("uses plain platform share URLs, labelled, no trackers or third-party JS", () => {
    for (const frag of ["wa.me/?text=", "twitter.com/intent/tweet", "facebook.com/sharer/sharer.php", "t.me/share/url", "mailto:?subject="]) expect(share).toContain(frag);
    expect(share).toContain("navigator.share");
    expect(share).toContain("navigator.clipboard.writeText");
    expect(share).not.toMatch(/googletagmanager|connect\.facebook|analytics/);
  });
  it("canonical URLs come from one helper", () => {
    expect(canonicalUrl("/guides/x")).toMatch(/^https?:\/\/.+\/guides\/x$/);
  });
  it("guide and tool pages render the share row", () => {
    expect(read("src/app/guides/[slug]/page.tsx")).toContain("<ShareRow");
    expect(read("src/app/tools/[slug]/page.tsx")).toContain("<ShareRow");
    expect(read("src/app/tools/check-a-link/page.tsx")).toContain("<ShareRow");
  });
});

describe("polish round — unified search", () => {
  it("groups results by kind for a banking query", () => {
    const r = searchSite("failed bank transfer");
    expect(r.guides.length).toBeGreaterThan(0);
    expect(r.tools.some((t) => t.tool.href.includes("failed-transfer-letter"))).toBe(true);
    expect(r.total).toBe(r.guides.length + r.tools.length + r.contacts.length + r.sources.length);
  });
  it("finds complaint contacts by institution name", () => {
    const r = searchSite("gtbank");
    expect(r.contacts.some((c) => /guaranty|gtbank/i.test(c.contact.name) || c.contact.matchNames.some((m) => /gtbank/i.test(m)))).toBe(true);
  });
  it("finds tools by plain wording", () => {
    expect(searchSite("check if a link is a scam").tools.some((t) => t.tool.href === "/tools/check-a-link")).toBe(true);
    expect(searchSite("how much will a loan cost me").tools.some((t) => t.tool.href === "/tools/loan-cost-calculator")).toBe(true);
  });
  it("tool catalogue entries all resolve to real routes", () => {
    for (const t of TOOL_CATALOG) {
      if (t.href === "/codes") { expect(() => read("src/app/codes/page.tsx")).not.toThrow(); continue; }
      const slug = t.href.replace("/tools/", "");
      const candidates = [`src/app/tools/${slug}/page.tsx`, "src/app/tools/[slug]/page.tsx"];
      expect(candidates.some((c) => { try { read(c); return true; } catch { return false; } }), t.href).toBe(true);
    }
  });
  it("empty query returns no groups (no invented suggestions)", () => {
    const r = searchSite("   ");
    expect(r.total).toBe(0);
  });
});
