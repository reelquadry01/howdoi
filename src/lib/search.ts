import { publishedGuides, type Guide } from "./data";
// Local search mirrors the Postgres contract in db/migrations/0002_search.sql:
// weighted title > aliases > steps/category, trigram-style fuzzy tolerance, curated synonyms.
export const SYNONYMS: Record<string, string[]> = {
  nepa: ["electricity", "billing", "light"],
  light: ["electricity", "billing"],
  "light bill": ["electricity", "billing"],
  "money hanging": ["failed transfer", "pending transfer"],
  "money hang": ["failed transfer", "pending transfer", "hanging"],
  "bank chop my money": ["failed transfer", "debited", "not received"],
  "bank chop": ["failed transfer", "debited"],
  "chop my money": ["failed transfer", "debited", "not received"],
  hanging: ["failed", "pending", "transfer"],
  debited: ["failed transfer", "debit"],
  reversal: ["failed transfer"],
  "no see money": ["failed transfer", "not received"],
  "person no see money": ["failed transfer", "not received"],
  transfar: ["transfer"], tranfer: ["transfer"], trasfer: ["transfer"], faild: ["failed"], recieve: ["receive", "received"],
  // Draft-guide synonyms (guides stay unpublished until review passes; synonyms are ready for that day and harmless while draft)
  pali: ["passport"], "international passport": ["passport"], pasport: ["passport"],
  "get nin": ["nin", "enrolment"], "nin registration": ["nin", "enrolment"],
  "biz name": ["business name", "cac"], "register business": ["business name", "cac", "registration"],
  "network dey chop": ["telecom", "complaint", "data"], "data deduction": ["telecom", "complaint"],
  "crazy bill": ["estimated", "billing", "electricity"], "bill too high": ["estimated", "billing"],
  "is this broker legit": ["stockbroker", "registered", "sec"], "buy shares": ["stockbroker", "ngx"],
  // Institution renames (2025 tax reform, verified on nrs.gov.ng 2026-12-03 — ADR-010):
  // old names stay as search aliases ONLY; current name is used for display everywhere.
  firs: ["nrs", "tax", "revenue"], "federal inland revenue": ["nrs", "tax", "revenue"],
  nrs: ["tax", "revenue"], "nigeria revenue service": ["tax", "revenue"],
  "taxpro max": ["rev360", "nrs", "tax"], taxpromax: ["rev360", "nrs", "tax"],
  rev360: ["nrs", "tax", "selfservice"],
  jtb: ["jrb", "tax"], "joint tax board": ["joint revenue board", "tax"], "joint revenue board": ["tax"],
  // Business & Money Essentials wave (draft guides, 2026-12-03):
  "fg grant": ["government", "loan", "business", "support"], "fg loan": ["government", "loan", "business"],
  "government money": ["loan", "business", "support"], "boi loan": ["bank of industry", "loan", "business"],
  "money for my business": ["loan", "business", "support"], "business loan": ["loan", "business", "lsetf"],
  "get tin": ["tax id", "nrs", "lirs"], "tin number": ["tax id"], "i need tin": ["tax id"],
  "nin card": ["nin", "id card", "enrolment"], "id card": ["nin", "card"], "plastic nin": ["nin", "card"],
  "collect my nin card": ["nin", "card"],
  // Wave 2A draft guides (2026-12-03):
  "passport don expire": ["passport", "renewal"], "renew pali": ["passport", "renewal"], "expired passport": ["passport", "renewal"],
  "change nin name": ["nin", "correction", "modification"], "nin correction": ["nin", "details", "modification"],
  "wrong date of birth": ["nin", "correction", "date of birth"], "nin no correct": ["nin", "correction"],
  "drivers licence": ["licence", "frsc", "driving"], "driving licence": ["licence", "frsc"],
  "licence don expire": ["licence", "renewal"], "learn drive": ["licence", "driving school"],
  "birth certificate": ["npc", "birth", "attestation"], "pikin birth": ["birth", "certificate", "npc"],
  "register to vote": ["voter", "pvc", "inec"], "voter card": ["pvc", "inec", "voter"],
  "police clearance": ["police", "character", "certificate"], "police certificate": ["police", "character", "possap"],
  japa: ["police", "character", "passport"],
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
// Distinct-problem guard (audit 2026-12-03, spec §4 journey A): these are DIFFERENT problems
// from a failed transfer — unauthorised debit, mistaken recipient, ATM/cash faults, excess
// charges, opening an account. The bare word "debited" must not pull them into the
// failed-transfer guide. Suppress that guide when a distinct marker appears WITHOUT a
// failed-transfer core marker. The guide's own failureAdvice still signposts these users
// once they land on it deliberately.
export const DISTINCT_PROBLEM_MARKERS = ["unauthorised", "unauthorized", "unauthorised debit", "wrong account", "wrong recipient", "wrong person account", "atm", "swallowed", "cash not dispensed", "excess charges", "excess bank charges", "bank charges refund", "open a bank account", "open an account", "opening a bank account"];
export const FAILED_TRANSFER_CORE_MARKERS = ["failed", "faild", "hanging", "hang", "pending", "pendng", "not received", "no see", "no reach", "not arrived", "never received", "did not receive", "not reach", "reversal"];
export function isDistinctProblem(q: string): boolean {
  const n = normalize(q);
  if (!DISTINCT_PROBLEM_MARKERS.some((m) => n.includes(m))) return false;
  return !FAILED_TRANSFER_CORE_MARKERS.some((m) => n.includes(m));
}
export interface SearchResult { guide: Guide; score: number; reason: string; }
export function searchGuides(rawQuery: string, opts: { category?: string; state?: string } = {}): SearchResult[] {
  const q = normalize(rawQuery); if (!q) return [];
  const terms = expandQuery(rawQuery);
  const results: SearchResult[] = [];
  for (const guide of publishedGuides()) {
    if (guide.slug === "failed-bank-transfer" && isDistinctProblem(rawQuery)) continue;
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
