import { publishedGuides, type Guide } from "./data";
// Local search mirrors the Postgres contract in db/migrations/0002_search.sql:
// weighted title > aliases > steps/category, trigram-style fuzzy tolerance, curated synonyms.
export const SYNONYMS: Record<string, string[]> = {
  nepa: ["electricity", "billing", "light"],
  light: ["electricity", "billing"],
  "light bill": ["electricity", "billing"],
  "money hanging": ["failed transfer", "pending transfer"],
  hanging: ["failed", "pending", "transfer"],
  debited: ["failed transfer", "debit"],
  reversal: ["failed transfer"],
  "no see money": ["failed transfer", "not received"],
  "person no see money": ["failed transfer", "not received"],
  transfar: ["transfer"], tranfer: ["transfer"], trasfer: ["transfer"], faild: ["failed"], recieve: ["receive", "received"],
};
export function normalize(q: string): string { return q.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(); }
export function expandQuery(q: string): string[] {
  const n = normalize(q); const terms = new Set<string>([n, ...n.split(" ").filter(Boolean)]);
  for (const [k, vals] of Object.entries(SYNONYMS)) if (n.includes(k)) vals.forEach((v) => { terms.add(v); v.split(" ").forEach((w) => terms.add(w)); });
  return [...terms];
}
function trigrams(s: string): Set<string> { const p = `  ${s} `; const out = new Set<string>(); for (let i = 0; i < p.length - 2; i++) out.add(p.slice(i, i + 3)); return out; }
export function trigramSimilarity(a: string, b: string): number {
  const A = trigrams(normalize(a)), B = trigrams(normalize(b)); if (!A.size || !B.size) return 0;
  let inter = 0; A.forEach((t) => { if (B.has(t)) inter++; }); return inter / (A.size + B.size - inter);
}
export interface SearchResult { guide: Guide; score: number; reason: string; }
export function searchGuides(rawQuery: string, opts: { category?: string; state?: string } = {}): SearchResult[] {
  const q = normalize(rawQuery); if (!q) return [];
  const terms = expandQuery(rawQuery);
  const results: SearchResult[] = [];
  for (const guide of publishedGuides()) {
    if (opts.category && guide.categorySlug !== opts.category) continue;
    if (opts.state && opts.state !== "Nationwide (federal)" && !guide.jurisdiction.includes("nationwide") && !guide.jurisdiction.includes(opts.state)) continue;
    let score = 0; const reasons: string[] = [];
    const title = normalize(guide.title);
    if (title.includes(q)) { score += 50; reasons.push("Title match"); }
    for (const alias of guide.aliases) {
      const a = normalize(alias);
      if (a === q || q.includes(a) || a.includes(q)) { score += 45; reasons.push(`Matches “${alias}”`); }
      else if (terms.some((t) => t.length > 2 && a.includes(t))) score += 12;
      score += trigramSimilarity(q, a) * 20;
    }
    for (const t of terms) { if (t.length > 2 && title.includes(t)) score += 10; }
    const body = normalize([guide.summary, ...guide.steps.map((s) => s.text), guide.categorySlug].join(" "));
    for (const t of terms) if (t.length > 3 && body.includes(t)) score += 3;
    score += trigramSimilarity(q, title) * 15;
    if (score >= 18) results.push({ guide, score: Math.round(score * 10) / 10, reason: reasons[0] ?? "Related wording in this guide" });
  }
  return results.sort((a, b) => b.score - a.score || a.guide.title.localeCompare(b.guide.title)).slice(0, 10);
}
