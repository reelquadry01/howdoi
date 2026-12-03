import { describe, it, expect } from "vitest";
import { searchGuides } from "@/lib/search";
import data from "./search-regression.json";

interface Row { q: string; expect: string | null; cat: string; state?: string; category?: string }
const rows = data.queries as Row[];

// Runnable regression runner: `npm test -- search-regression` (part of the normal suite).
// Also prints the measured top-3 hit rate so the number in docs/AUDIT_2026-12-03.md is reproducible.
describe(`search regression set (${rows.length} queries)`, () => {
  it("has at least 60 queries", () => { expect(rows.length).toBeGreaterThanOrEqual(60); });

  it("in-scope queries find the expected guide in the top 3 at >=90%", () => {
    const inScope = rows.filter((r) => r.expect);
    const misses: string[] = [];
    let hits = 0;
    for (const r of inScope) {
      const top3 = searchGuides(r.q, { state: r.state, category: r.category }).slice(0, 3).map((x) => x.guide.slug);
      if (top3.includes(r.expect!)) hits++;
      else misses.push(`${r.q} -> [${top3.join(", ") || "no results"}]`);
    }
    console.log(`search regression: in-scope top-3 ${hits}/${inScope.length} = ${Math.round((hits / inScope.length) * 100)}%`);
    if (misses.length) console.log(`misses:\n${misses.join("\n")}`);
    expect(hits / inScope.length).toBeGreaterThanOrEqual(0.9);
  });

  it("out-of-scope queries return no guide (honest no-result, no invented answer)", () => {
    const out = rows.filter((r) => !r.expect);
    const bad: string[] = [];
    for (const r of out) {
      const res = searchGuides(r.q, { state: r.state, category: r.category });
      if (res.length) bad.push(`${r.q} -> [${res.map((x) => x.guide.slug).join(", ")}]`);
    }
    if (bad.length) console.log(`false positives:\n${bad.join("\n")}`);
    expect(bad).toEqual([]);
  });
});
