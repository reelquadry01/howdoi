import { getLinkVerification } from "./verification";
import { draftGuides, publishedGuides, guideAudiences, SOURCES, type AudienceTag, type Guide, type SourceRec } from "./data";
import { guideCheckedDate } from "./dropdowns";
import { COMPLAINT_CONTACTS, CONTACT_SECTORS, type ComplaintContact } from "./contacts";
import { TOOL_CATALOG, type ToolEntry } from "./site";
import { classifyIntent, detectEntities, quickAnswerFor, suggestCorrection, type DetectedEntity, type QuickAnswer, type SearchIntent } from "./smart-search";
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
  // Panel PR #2 (2026-12-04): how traders actually phrase the business-loan need.
  "expand my shop": ["loan", "business", "lsetf", "boi"], "expand my business": ["loan", "business", "lsetf", "boi"],
  "money to expand": ["loan", "business"], "restock my shop": ["loan", "business", "stock"],
  "grow my business": ["loan", "business"], "loan for my business": ["loan", "business", "lsetf", "boi"],
  "lsetf loan": ["lsetf", "loan", "business"], "boi financing": ["boi", "bank of industry", "financing", "loan"],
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
  // Polish round (2026-12-04): more typos + Pidgin phrasings people actually type.
  faled: ["failed"], falied: ["failed"], trasnfer: ["transfer"], transer: ["transfer"], tranfar: ["transfer"],
  debitted: ["debited"], debitd: ["debited"], reversa: ["reversal"],
  "money no land": ["failed transfer", "not received"], "money never land": ["failed transfer", "not received"],
  "e no land": ["failed transfer", "not received"], "alert no enter": ["failed transfer", "not received"],
  "dem debit me": ["failed transfer", "debited"], "bank remove my money": ["failed transfer", "debited"],
  "send money no reach": ["failed transfer", "not received"], "transfer no deliver": ["failed transfer", "not received"],
  "money wey i send": ["failed transfer", "transfer"], "i don send money": ["failed transfer", "transfer"],
  // Smart-search pass (2026-12-04): the testing panel's real phrasings.
  // These patterns are comprehension signals only — never displayed back
  // (owner language rule, 2026-12-04: site copy is plain English).
  "never reverse": ["reversal", "failed transfer"], "no see am": ["failed transfer", "not received"],
  "never see am": ["failed transfer", "not received"], "dem never": ["failed transfer"],
};
export function normalize(q: string): string { return q.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(); }
/** Words too generic to anchor a service-guide result on their own (verbs,
 *  document nouns, jurisdiction words). A service-guide anchor needs a
 *  phrase match or at least one matched term outside this set. */
export const GENERIC_ANCHOR_TERMS = new Set(["check", "verify", "number", "certificate", "registration", "register", "registered", "service", "services", "online", "portal", "form", "application", "nigeria", "nigerian", "lagos", "federal", "government", "national", "state", "official", "apply", "renew", "renewal", "print", "printing", "letter", "document", "documents", "information", "process", "status", "details", "record", "records", "account", "business", "company", "name", "card", "fee", "fees", "cost", "payment", "payments", "amount", "general", "public", "people", "person", "centre", "center", "office", "agency", "commission", "authority", "today", "flight", "flights"]);
export function expandQuery(q: string): string[] {
  const n = normalize(q); const terms = new Set<string>([n, ...n.split(" ").filter(Boolean)]);
  for (const [k, vals] of Object.entries(SYNONYMS)) if (n.includes(k)) vals.forEach((v) => { terms.add(v); v.split(" ").forEach((w) => terms.add(w)); });
  return [...terms];
}
function trigrams(s: string): Set<string> { const p = `  ${s} `; const out = new Set<string>(); for (let i = 0; i < p.length - 2; i++) out.add(p.slice(i, i + 3)); return out; }
const gramsCache = new Map<string,Set<string>>();
function cachedGrams(value:string):Set<string>{
  const key=normalize(value); const hit=gramsCache.get(key); if(hit)return hit;
  const grams=trigrams(key); if(key.length<=500){if(gramsCache.size>=1024){const oldest=gramsCache.keys().next();if(!oldest.done)gramsCache.delete(oldest.value);}gramsCache.set(key,grams);}return grams;
}
export function trigramSimilarity(a: string, b: string): number {
  const A = cachedGrams(a), B = cachedGrams(b); if (!A.size || !B.size) return 0;
  let inter = 0; A.forEach((t) => { if (B.has(t)) inter++; }); return inter / (A.size + B.size - inter);
}
// Distinct-problem guard (audit 2026-12-03, spec §4 journey A): these are DIFFERENT problems
// from a failed transfer — unauthorised debit, mistaken recipient, ATM/cash faults, excess
// charges, opening an account. The bare word "debited" must not pull them into the
// failed-transfer guide. Suppress that guide when a distinct marker appears WITHOUT a
// failed-transfer core marker. The guide's own failureAdvice still signposts these users
// once they land on it deliberately.
export const DISTINCT_PROBLEM_MARKERS = ["unauthorised", "unauthorized", "unauthorised debit", "wrong account", "wrong recipient", "wrong person account", "atm", "swallowed", "cash not dispensed", "excess charges", "excess bank charges", "bank charges refund", "open a bank account", "open an account", "opening a bank account", "tier 1 account", "tier account", "open a tier", "open account"];
export const FAILED_TRANSFER_CORE_MARKERS = ["failed", "faild", "hanging", "hang", "pending", "pendng", "not received", "no see", "no reach", "not arrived", "never received", "did not receive", "not reach", "reversal"];
export function isDistinctProblem(q: string): boolean {
  const n = normalize(q);
  // POS problems are their own journey (POS guides exist as drafts). The
  // marker is word-boundary matched so "deposit"/"possible" never trip it.
  const hasPosMarker = /(^|\s)pos(\s|$)/.test(n);
  if (!hasPosMarker && !DISTINCT_PROBLEM_MARKERS.some((m) => n.includes(m))) return false;
  return !FAILED_TRANSFER_CORE_MARKERS.some((m) => n.includes(m));
}
export interface SearchResult { guide: Guide; score: number; reason: string; }
function searchInGuides(list: Guide[], rawQuery: string, opts: { category?: string; state?: string; audience?: AudienceTag }, scoring: { bodyWeight?: number } = {}): SearchResult[] {
  const bodyWeight = scoring.bodyWeight ?? 3;
  const q = normalize(rawQuery); if (!q) return [];
  const terms = expandQuery(rawQuery);
  const results: SearchResult[] = [];
  const distinct = isDistinctProblem(rawQuery);
  for (const guide of list) {
    if (guide.slug === "failed-bank-transfer" && distinct) continue;
    if (opts.category && guide.categorySlug !== opts.category) continue;
    if (opts.audience && !guideAudiences(guide).includes(opts.audience)) continue;
    if (opts.state && opts.state !== "Nationwide (federal)" && !guide.jurisdiction.includes("nationwide") && !guide.jurisdiction.includes(opts.state)) continue;
    let score = 0; const reasons: string[] = [];
    const title = normalize(guide.title);
    // Service guides (panel PR #2 blocker B1/B3, ADR-015): the branch's
    // exact-phrase gate meant "probate" or "police certificate check" never
    // surfaced them at all. They now score like other published guides, BUT
    // a service guide must also earn a lexical anchor from its title or
    // aliases: a phrase match, or >=30 anchor points that include at least
    // one DISTINCTIVE term (title terms capped at +20, one alias-term bonus
    // of +12; generic words — check, number, lagos, nigeria… — never anchor
    // alone). Body text and trigram fuzz can rank a service guide, never
    // create its relevance: without the anchor, "weather in lagos today"
    // matched the probate guide and "check my bvn number" matched NAFDAC's.
    let anchorScore = 0; let anchorPhrase = false; let anchorDistinctive = false; let aliasTermBonus = false; let titleTermPoints = 0;
    if (title.includes(q)) { score += 50; anchorScore += 50; anchorPhrase = true; reasons.push("Title match"); }
    for (const alias of guide.aliases) {
      const a = normalize(alias);
      if (a === q || q.includes(a) || a.includes(q)) { score += 45; anchorScore += 45; anchorPhrase = true; reasons.push(`Matches “${alias}”`); }
      else if (!aliasTermBonus && terms.some((t) => t.length >= 4 && a.includes(t))) { score += 12; anchorScore += 12; aliasTermBonus = true; }
      score += trigramSimilarity(q, a) * 20;
    }
    for (const t of terms) {
      if (t.length > 2 && title.includes(t)) { score += 10; if (titleTermPoints < 20) { anchorScore += 10; titleTermPoints += 10; } }
      if (t.length >= 4 && !GENERIC_ANCHOR_TERMS.has(t) && (title.includes(t) || guide.aliases.some((al) => normalize(al).includes(t)))) anchorDistinctive = true;
    }
    const body = normalize([guide.summary, ...guide.steps.map((s) => s.text), guide.categorySlug].join(" "));
    for (const t of terms) if (t.length > 3 && body.includes(t)) score += bodyWeight;
    score += trigramSimilarity(q, title) * 15;
    const anchored = anchorPhrase || (anchorScore >= 30 && anchorDistinctive);
    if (score >= 18 && (guide.status !== "service-guide" || anchored)) results.push({ guide, score: Math.round(score * 10) / 10, reason: reasons[0] ?? "Related wording in this guide" });
  }
  return results.sort((a, b) => b.score - a.score || a.guide.title.localeCompare(b.guide.title)).slice(0, 10);
}
export function searchGuides(rawQuery: string, opts: { category?: string; state?: string; audience?: AudienceTag } = {}): SearchResult[] {
  return searchInGuides(publishedGuides(), rawQuery, opts);
}
/** Draft guides (still in review) — surfaced ONLY in a clearly labelled
 *  "in preparation" group, never mixed into verified results (testing
 *  panel 2026-12-04: B1/M3/M4/M5 — a NIN question was answered with a TIN
 *  result and a POS question with nothing, because drafts were invisible
 *  to search even though their short-answer pages are public). The
 *  distinct-problem guard still applies via searchInGuides. */
export function searchDraftGuides(rawQuery: string, opts: { category?: string; state?: string; audience?: AudienceTag } = {}): SearchResult[] {
  // Stricter than published search, on purpose: with ~50 drafts, the loose
  // body/trigram scoring that is harmless against one published guide
  // starts inventing relevance (a scholarship question "matched" a CAC
  // guide at 96 points). Draft results therefore get NO body-text weight
  // and must clear a lexical anchor: a query term (or its synonym
  // expansion) of 3+ letters appearing in the guide's title or aliases,
  // or a title/alias match reason. No anchor, no result — the honest
  // no-result still exists for drafts.
  const ANCHOR_STOPWORDS = new Set(["how", "the", "and", "for", "with", "can", "get", "got", "want", "need", "from", "what", "when", "where", "who", "why", "does", "did", "will", "would", "should", "into", "your", "yours", "mine", "this", "that", "them", "they", "then", "than", "but", "not", "you", "are", "was", "were", "has", "have", "had", "all", "any", "per", "via", "free"]);
  const ANCHOR_SHORT = new Set(["nin", "bvn", "pos", "atm", "sim", "cac", "tin", "pvc"]);
  const terms = expandQuery(rawQuery).filter((t) => !ANCHOR_STOPWORDS.has(t) && (t.length >= 4 || ANCHOR_SHORT.has(t)));
  // Short anchor terms (pos, atm, nin…) must match as whole words — as
  // substrings they "anchor" on unrelated words ("pos" inside "deposit"
  // pulled savings and NDIC guides into a POS query, 2026-12-04).
  const anchored = (r: SearchResult): boolean => {
    const title = normalize(r.guide.title);
    const aliases = r.guide.aliases.map((a) => normalize(a));
    return terms.some((t) => {
      if (ANCHOR_SHORT.has(t)) {
        const re = new RegExp(`(^|\\s)${t}(\\s|$)`);
        return re.test(title) || aliases.some((a) => re.test(a));
      }
      return title.includes(t) || aliases.some((a) => a.includes(t));
    });
  };
  return searchInGuides(draftGuides(), rawQuery, opts, { bodyWeight: 0 }).filter(anchored);
}

/* --- Unified site search (polish round, 2026-12-04) -----------------------
   One local index over guides, tools, complaint contacts and official
   links, so suggestions and the /search page can group results by kind.
   Everything runs on-device from the in-code registries — no network.
   Guides keep the strict searchGuides() behaviour (distinct-problem
   guard, published-only); draft guides ride along in their own labelled
   group via searchDraftGuides (testing panel fix, 2026-12-04); the other
   groups use the same synonym/trigram machinery with a plain
   title-weighted score. */
function scoreText(q: string, terms: string[], title: string, body: string, aliases: string[] = [], strictAlias = false): number {
  const t = normalize(title); const b = normalize(body);
  let score = 0;
  if (t.includes(q)) score += 50;
  // strictAlias (hub entries): a one-word alias earns the phrase bonus only
  // when it IS the whole query — otherwise one generic word ("scholarship")
  // inside a long nonsense query would surface the hub on its own.
  for (const a of aliases) { const an = normalize(a); if (an === q || (!strictAlias || an.includes(" ")) && (q.includes(an) || an.includes(q))) score += 45; score += trigramSimilarity(q, an) * 20; }
  for (const term of terms) { if (term.length > 2 && t.includes(term)) score += 10; if (term.length > 3 && b.includes(term)) score += 3; }
  score += trigramSimilarity(q, t) * 15;
  return score;
}
export interface ToolResult { tool: ToolEntry; score: number }
export interface ContactResult { contact: ComplaintContact; sectorLabel: string; score: number }
export interface SourceResult { source: SourceRec; score: number }
export interface SiteSearchResults {
  guides: SearchResult[]; draftGuides: SearchResult[]; tools: ToolResult[]; contacts: ContactResult[]; sources: SourceResult[]; total: number;
  /** Smart layer (smart-search.ts): deterministic intent + entities, a
   *  genuine-verified-only quick answer, and a did-you-mean correction.
   *  All are ranking/display aids — none of them invents content. */
  intent: SearchIntent; entities: DetectedEntity[]; quickAnswer: QuickAnswer | null; suggestion: string | null;
}
export type SearchResultType = "guides" | "tools" | "contacts" | "sources";
export type SearchSort = "best" | "az" | "checked";
export interface SiteSearchOptions { category?: string; state?: string; audience?: AudienceTag; type?: SearchResultType; sort?: SearchSort; autocomplete?: boolean }
export function searchSite(rawQuery: string, opts: SiteSearchOptions = {}): SiteSearchResults {
  rawQuery = rawQuery.slice(0,500);
  const q = normalize(rawQuery);
  const guides = searchGuides(rawQuery, opts);
  const draftGuides = searchDraftGuides(rawQuery, opts);
  const { primary: intent } = classifyIntent(rawQuery);
  const entities = detectEntities(rawQuery);
  if (!q) return { guides, draftGuides, tools: [], contacts: [], sources: [], total: guides.length, intent, entities, quickAnswer: null, suggestion: null };
  const terms = expandQuery(rawQuery);
  const tools = TOOL_CATALOG.map((tool) => ({ tool, score: scoreText(q, terms, tool.title, `${tool.desc} ${tool.keywords}`, tool.aliases ?? [], true) + (tool.href === "/tools/affidavit" && /\b(?:affidavits?|affidvit|affadavit|sworn declaration|declaration of age|age declaration|commissioner for oaths)\b/i.test(q) ? 85 : 0) }))
    .filter((r) => r.score >= 18).sort((a, b) => b.score - a.score).slice(0, 5);
  const contacts = COMPLAINT_CONTACTS.map((contact) => {
    const sectorLabel = CONTACT_SECTORS.find((s) => s.key === contact.sector)?.label ?? contact.sector;
    const aliases = [...contact.matchNames, ...(contact.formerlyCalled ? [contact.formerlyCalled] : [])];
    let score = scoreText(q, terms, contact.name, `${sectorLabel} ${contact.officialDomain} complaint`, aliases);
    // Entity boost: the visitor named this institution — its contact leads.
    if (entities.some((e) => e.contact?.id === contact.id)) score += 30;
    if (intent === "find-contact" && entities.some((e) => e.contact?.id === contact.id)) score += 10;
    return { contact, sectorLabel, score };
  }).filter((r) => r.score >= 22).sort((a, b) => b.score - a.score).slice(0, 5);
  const sources = SOURCES.filter((source) => getLinkVerification(source).verdict === "genuine_verified").map((source) => ({ source, score: scoreText(q, terms, `${source.publisher} ${source.title}`, `${source.domain} ${source.scope}`) }))
    .filter((r) => r.score >= 22).sort((a, b) => b.score - a.score).slice(0, 5);
  // Entity boost for guides: a guide that actually deals with the named
  // institution (in its title, summary or aliases) outranks a generic one.
  const boostGuides = (list: SearchResult[]): SearchResult[] => {
    if (!entities.length) return list;
    return list.map((r) => {
      const hay = normalize(`${r.guide.title} ${r.guide.summary} ${r.guide.aliases.join(" ")}`);
      const hit = entities.some((e) => hay.includes(normalize(e.label)) || (e.contact?.matchNames ?? []).some((m) => hay.includes(normalize(m))));
      return hit ? { ...r, score: r.score + 25 } : r;
    }).sort((a, b) => b.score - a.score || a.guide.title.localeCompare(b.guide.title));
  };
  const boostedGuides = boostGuides(guides);
  const boostedDrafts = boostGuides(draftGuides);
  // Drop-down filters (owner, 2026-12-04): result TYPE keeps only its own
  // groups (drafts ride with Guides); SORT reorders inside each group —
  // "az" by title, "checked" by the latest source-check date behind each
  // guide / source (unproven dates sort last, never invented). Best match
  // (the default) is the score order computed above.
  const byTitle = (a: string, b: string) => a.localeCompare(b);
  const sortGuides = (list: SearchResult[]): SearchResult[] => {
    if (opts.sort === "az") return [...list].sort((a, b) => byTitle(a.guide.title, b.guide.title));
    if (opts.sort === "checked") return [...list].sort((a, b) => (guideCheckedDate(b.guide) ?? "").localeCompare(guideCheckedDate(a.guide) ?? "") || b.score - a.score);
    return list;
  };
  const finalGuides = opts.type && opts.type !== "guides" ? [] : sortGuides(boostedGuides);
  const finalDrafts = opts.type && opts.type !== "guides" ? [] : sortGuides(boostedDrafts);
  const finalTools = opts.type && opts.type !== "tools" ? [] : (opts.sort === "az" ? [...tools].sort((a, b) => byTitle(a.tool.title, b.tool.title)) : tools);
  const finalContacts = opts.type && opts.type !== "contacts" ? [] : (opts.sort === "az" ? [...contacts].sort((a, b) => byTitle(a.contact.name, b.contact.name)) : contacts);
  const finalSources = opts.type && opts.type !== "sources" ? [] : (opts.sort === "az"
    ? [...sources].sort((a, b) => byTitle(`${a.source.publisher} ${a.source.title}`, `${b.source.publisher} ${b.source.title}`))
    : opts.sort === "checked" ? [...sources].sort((a, b) => (b.source.lastCheckedAt ?? "").localeCompare(a.source.lastCheckedAt ?? "") || b.score - a.score) : sources);
  const total = finalGuides.length + finalTools.length + finalContacts.length + finalSources.length;
  const quickAnswer = opts.autocomplete ? null : quickAnswerFor(rawQuery, intent, entities);
  // Did-you-mean only where it helps: nothing (or almost nothing) was found.
  const suggestion = !opts.autocomplete && total === 0 && !finalDrafts.length ? suggestCorrection(rawQuery) : null;
  return { guides: finalGuides, draftGuides: finalDrafts, tools: finalTools, contacts: finalContacts, sources: finalSources, total, intent, entities, quickAnswer, suggestion };
}
