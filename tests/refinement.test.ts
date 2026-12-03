import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

/**
 * Refinement round (2026-12-04) — owner: "No need for the whole state.
 * Look into the colors as well." These tests pin the presentation and
 * colour-token decisions so they cannot silently drift back.
 */
describe("refinement — states presentation", () => {
  it("homepage carries the quiet rollout line, not the whole-states board", () => {
    const home = read("src/app/page.tsx");
    expect(home).not.toContain("StatesSignboard");
    expect(home).toContain("Made for all of Nigeria");
    expect(home).toContain('href="/states"');
  });
  it("/states page still renders the board as the rollout record", () => {
    expect(read("src/app/states/page.tsx")).toContain("StatesSignboard");
  });
  it("bottom nav never carried States (five working destinations)", () => {
    const site = read("src/lib/site.ts");
    const bottom = site.slice(site.indexOf("BOTTOM_NAV"));
    expect(bottom).not.toContain('"/states"');
  });
});

describe("refinement — colour tokens (Lola)", () => {
  const css = read("src/app/globals.css");
  it("focus colour is pine-dark, not the removed foreign blue", () => {
    expect(css).toContain("--color-focus: #0b2c24");
    expect(css).not.toMatch(/--color-focus:\s*#0b5fff/);
  });
  it("gold/ochre duplication is consolidated to one token", () => {
    expect(css).toContain("--color-gold: #c98f1b");
    expect(css).not.toMatch(/--color-ochre:/);
  });
  it("no component uses Tailwind's default amber palette (brand tokens only)", () => {
    for (const f of ["src/components/letter-engine.tsx", "src/components/tools-client.tsx", "src/components/ui.tsx", "src/components/verification.tsx"]) {
      const src = read(f);
      expect(src, f).not.toMatch(/amber-(50|100|500|600|700)\b/);
    }
  });
  it("hero emphasis on pine is danfo; saturated mint is not decorative there", () => {
    const home = read("src/app/page.tsx");
    const hero = home.slice(0, home.indexOf("Concept C hero wall"));
    expect(hero).not.toContain("text-mint\"");
    expect(hero).not.toContain("border-mint");
    expect(hero).toContain("text-danfo");
  });
  it("bottom-nav active pill is pine, not danfo", () => {
    const chrome = read("src/components/chrome.tsx");
    expect(chrome).toContain('active ? "bg-pine text-white"');
    expect(chrome).not.toContain('active ? "bg-danfo"');
  });
});
