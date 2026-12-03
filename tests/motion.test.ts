import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allDone } from "@/lib/guide-progress";

/**
 * Motion system guards (ADR-012). The hard limits are testable:
 *  - every @keyframes block animates transform/opacity ONLY (CLS-safe);
 *  - the global reduced-motion kill rule exists and disables animation
 *    and transition outright;
 *  - the two-state parcel lands only when every step is marked done.
 */
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

function keyframeBodies(source: string): string[] {
  const bodies: string[] = [];
  const re = /@keyframes\s+[\w-]+\s*\{/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(source)) !== null) {
    let depth = 1; let i = re.lastIndex; const start = i;
    while (i < source.length && depth > 0) {
      if (source[i] === "{") depth++; else if (source[i] === "}") depth--;
      i++;
    }
    bodies.push(source.slice(start, i - 1));
  }
  return bodies;
}

describe("motion system (ADR-012)", () => {
  it("keyframes animate transform/opacity only — no layout properties, ever", () => {
    const bodies = keyframeBodies(css);
    expect(bodies.length).toBeGreaterThanOrEqual(5); // rise-in, block-in, stamp-in, step-in, arrow-in
    for (const body of bodies) {
      const props = [...body.matchAll(/([a-z-]+)\s*:/g)].map((x) => x[1]);
      for (const p of props) expect(["transform", "opacity"]).toContain(p);
    }
  });

  it("reduced motion kills all animation and transitions globally", () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?animation: none !important/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?transition: none !important/);
  });

  it("no animation loops forever (nothing may flash or distract)", () => {
    expect(css).not.toMatch(/animation[^;]*infinite/);
  });

  it("parcel lands only when every step is done (allDone)", () => {
    const ids = ["a", "b", "c"];
    expect(allDone({}, ids)).toBe(false);
    expect(allDone({ a: true, b: true }, ids)).toBe(false);
    expect(allDone({ a: true, b: true, c: true }, ids)).toBe(true);
    expect(allDone({}, [])).toBe(false); // empty guide never lands
    expect(allDone({ a: true, b: true, c: true, extra: true }, ids)).toBe(true);
  });

  it("the guide page wires the two-state parcel, not a static scene", () => {
    const page = readFileSync(new URL("../src/app/guides/[slug]/page.tsx", import.meta.url), "utf8");
    expect(page).toContain("GuideParcel");
    const art = readFileSync(new URL("../src/components/art.tsx", import.meta.url), "utf8");
    expect(art).toContain("parcel-landed");
  });
});
