// Smart search (owner instruction 2026-12-04: "searches, guides smarter").
//
// RULE-BASED INTELLIGENCE ONLY. The standing rule stands: no ungrounded AI,
// no LLM answers. Every behaviour here is deterministic and sourced:
//   1. INTENT — the query is classified from phrasing patterns (including
//      the problem-language visitors actually type). Intent only REORDERS
//      and BOOSTS registry results; it never creates an answer.
//   2. ENTITY — institution names and aliases are recognised from the
//      registries themselves (contacts, institution groups, guide data).
//   3. QUICK ANSWERS — a card is shown ONLY when the registry already
//      proves the fact: the source behind it must be genuine_verified
//      (Sule's corroboration rule, via getLinkVerification /
//      getContactVerification). Unproven → no card, just results.
//   4. DID YOU MEAN — near-miss spellings are matched against the known
//      vocabulary (guide titles/aliases, synonym keys, institution names)
//      with the existing trigram machinery.
// LANGUAGE RULE (owner, 2026-12-04): Pidgin and problem-language patterns
// live here ONLY as comprehension signals — they are never displayed back
// to the visitor. All user-facing strings in this module are plain English.
import { GUIDES, INSTITUTION_GROUPS, SOURCES, guideBySlug, sourceByCode, type Guide } from "./data";
import { COMPLAINT_CONTACTS, ESCALATION_CHAINS, contactById, getContactVerification, primaryEmail, type ComplaintContact, type ContactSector } from "./contacts";
import { BANK_USSD_CODES, NETWORK_CODES, type CodeEntry } from "./codes";
import { getLinkVerification, isGenuineVerified } from "./verification";
import { SYNONYMS, normalize, trigramSimilarity } from "./search";
import { primarySubSectionOf } from "./taxonomy";

// ── 1. Intent ────────────────────────────────────────────────────────────────
export type SearchIntent = "fix-problem" | "find-contact" | "check-code" | "learn" | "complain" | "verify";

const INTENT_PATTERNS: { intent: SearchIntent; re: RegExp }[] = [
  { intent: "verify", re: /\b(legit|genuine|real one|registered|verify|verification|is (it|this|that) (safe|real|fake)|scam|fake|trust)\b/ },
  { intent: "find-contact", re: /\b(e-?mail|phone|contact|customer care|helpline|call centre|call center|number to call|how (do|can) i (reach|contact|call))\b/ },
  { intent: "check-code", re: /\b(ussd|short ?code|code for|code to|dial)\b/ },
  { intent: "complain", re: /\b(complain|complaint|report (to|am|it)|escalat|refund|redress)\b/ },
  { intent: "learn", re: /^(what|why|explain|meaning|difference|how does|how do|is it)\b/ },
];

const BARE_CODE_RE = /(\*\d[\d*]*#|\b\d{3,4}\b)/;

/** Primary intent + every intent that matched, in priority order. A bare
 *  code-like token is always check-code. Problem language is the default:
 *  most visitors arrive with something broken. */
export function classifyIntent(rawQuery: string): { primary: SearchIntent; matched: SearchIntent[] } {
  const q = normalize(rawQuery);
  const matched: SearchIntent[] = [];
  if (BARE_CODE_RE.test(rawQuery.trim())) matched.push("check-code");
  for (const { intent, re } of INTENT_PATTERNS) if (re.test(q) && !matched.includes(intent)) matched.push(intent);
  if (!matched.length) matched.push("fix-problem");
  return { primary: matched[0], matched };
}

// ── 2. Entities ──────────────────────────────────────────────────────────────
export interface DetectedEntity { label: string; kind: "contact" | "institution" | "agency"; contact?: ComplaintContact }

const AGENCY_ALIASES: Record<string, string> = {
  cbn: "Central Bank of Nigeria (CBN)", nibss: "NIBSS", nimc: "NIMC", nis: "Nigeria Immigration Service",
  cac: "Corporate Affairs Commission (CAC)", ncc: "Nigerian Communications Commission (NCC)",
  fccpc: "FCCPC", sec: "Securities and Exchange Commission (SEC)", ngx: "Nigerian Exchange (NGX)",
  nerc: "NERC", jamb: "JAMB", neco: "NECO", nysc: "NYSC", nhia: "NHIA", pencom: "PenCom",
  frsc: "FRSC", inec: "INEC", npc: "National Population Commission (NPC)", ndic: "NDIC", dmo: "DMO",
  boi: "Bank of Industry (BOI)", smedan: "SMEDAN", lsetf: "LSETF", nrs: "Nigeria Revenue Service (NRS)",
  lirs: "LIRS", cscs: "CSCS", naicom: "NAICOM", nipc: "NIPC", faan: "FAAN",
};

const ENTITY_INDEX: { needle: string; entity: DetectedEntity }[] = (() => {
  const out: { needle: string; entity: DetectedEntity }[] = [];
  for (const c of COMPLAINT_CONTACTS) {
    const names = [c.name, ...(c.matchNames ?? []), ...(c.formerlyCalled ? [c.formerlyCalled] : [])];
    for (const n of names) {
      const needle = normalize(n);
      if (needle.length >= 3) out.push({ needle, entity: { label: c.name, kind: "contact", contact: c } });
    }
  }
  for (const group of Object.values(INSTITUTION_GROUPS)) {
    for (const name of group ?? []) {
      const needle = normalize(name);
      if (needle.length >= 3 && !out.some((e) => e.needle === needle)) out.push({ needle, entity: { label: name, kind: "institution" } });
    }
  }
  for (const [alias, label] of Object.entries(AGENCY_ALIASES)) out.push({ needle: alias, entity: { label, kind: "agency" } });
  // Common abbreviations visitors actually type, bound to registry entries.
  const ABBREVIATIONS: [string, string][] = [["gtb", "gtbank"], ["gt bank", "gtbank"]];
  for (const [abbr, contactId] of ABBREVIATIONS) {
    const c = COMPLAINT_CONTACTS.find((x) => x.id === contactId);
    if (c) out.push({ needle: abbr, entity: { label: c.name, kind: "contact", contact: c } });
  }
  for (const n of ["MTN", "Airtel", "Glo", "9mobile"]) out.push({ needle: normalize(n), entity: { label: `${n} Nigeria`, kind: "institution" } });
  // Longest first so "guaranty trust bank" wins over "gtbank"-length fragments.
  return out.sort((a, b) => b.needle.length - a.needle.length);
})();

export function detectEntities(rawQuery: string): DetectedEntity[] {
  const q = ` ${normalize(rawQuery)} `;
  const found: DetectedEntity[] = [];
  for (const { needle, entity } of ENTITY_INDEX) {
    if (q.includes(` ${needle} `) || q.includes(` ${needle}`) && q.trimEnd().endsWith(needle)) {
      if (!found.some((f) => f.label === entity.label)) found.push(entity);
    }
  }
  return found;
}

// ── 3. Quick answers (genuine_verified or nothing) ──────────────────────────
export interface QuickAnswer {
  kind: "emergency" | "code" | "contact";
  title: string;
  value: string;
  detail: string;
  href: string;
  hrefLabel: string;
  sourceLabel: string;
  checkedDate: string | null;
}

function verifiedSource(code: string) {
  const s = sourceByCode(code);
  return s && isGenuineVerified(s) ? s : null;
}

function codeAnswer(entry: CodeEntry, scope: string): QuickAnswer | null {
  if (entry.status !== "listed" || !entry.code || !entry.sourceCode) return null;
  const src = verifiedSource(entry.sourceCode);
  if (!src) return null;
  const v = getLinkVerification(src);
  return {
    kind: "code",
    title: entry.purpose,
    value: entry.code,
    detail: `${scope} — as published by ${src.publisher}. ${entry.note}`,
    href: "/codes",
    hrefLabel: "See the codes directory",
    sourceLabel: `${src.publisher} · ${src.domain}`,
    checkedDate: v.lastChecked,
  };
}

const PURPOSE_CODE_RULES: { re: RegExp; code: string }[] = [
  { re: /\b(data balance|balance of my data)\b/, code: "*323#" },
  { re: /\b(borrow (airtime|data|credit))\b/, code: "*303#" },
  { re: /\b(airtime balance|check (my )?balance)\b/, code: "*310#" },
  { re: /\b(do not disturb|dnd)\b/, code: "2442" },
  { re: /\b(link (my )?nin|sim registration|register (my )?sim)\b/, code: "*996#" },
  { re: /\b(customer care|call centre|call center|help ?line|help desk)\b/, code: "300" },
  { re: /\b(port (my )?number|number portability|move (my )?number)\b/, code: "3232" },
  { re: /\b(stop (a |the )?service|unsubscribe|value[- ]added)\b/, code: "*305#" },
  { re: /\b(recharge|top ?up)\b/, code: "*311*VoucherPIN#" },
  { re: /\b(share (airtime|data))\b/, code: "*321#" },
  { re: /\b(buy (a )?data|data plan)\b/, code: "*312#" },
];

export function quickAnswerFor(rawQuery: string, intent: SearchIntent, entities: DetectedEntity[]): QuickAnswer | null {
  const q = normalize(rawQuery);
  const raw = rawQuery.trim();

  // Emergency numbers — NCC (112) and FRSC (122), each behind its own source.
  if (/\bemergency\b/.test(q) || raw === "112") {
    const src = verifiedSource("NG-NCC-06");
    if (src) {
      const v = getLinkVerification(src);
      return { kind: "emergency", title: "Emergency number — anywhere in Nigeria", value: "112", detail: "The toll-free national emergency number. The NCC's Emergency Communications Centres route 112 calls to the response agencies in your state.", href: "/codes", hrefLabel: "See emergency numbers for your state", sourceLabel: `${src.publisher} · ${src.domain}`, checkedDate: v.lastChecked };
    }
  }
  if (/\b(frsc|road (accident|emergency|safety))\b/.test(q)) {
    const src = verifiedSource("NG-FRSC-02");
    if (src) {
      const v = getLinkVerification(src);
      return { kind: "emergency", title: "FRSC road emergency line", value: "122", detail: "The Federal Road Safety Corps' toll-free emergency line, published on its own contact pages.", href: "/codes", hrefLabel: "See the codes directory", sourceLabel: `${src.publisher} · ${src.domain}`, checkedDate: v.lastChecked };
    }
  }

  // BVN retrieval code — NIBSS's own published answer.
  if (/\b565\b/.test(raw) || (/\bbvn\b/.test(q) && /\b(get|find|check|retrieve|know|see)\b/.test(q))) {
    const src = verifiedSource("NG-NIBSS-02");
    if (src) {
      const v = getLinkVerification(src);
      return { kind: "code", title: "Get your BVN", value: "*565*0#", detail: "Dial this from the phone number you enrolled with — NIBSS's own published answer. Otherwise, visit your bank.", href: "/guides/find-your-bvn", hrefLabel: "Open the BVN guide (in preparation)", sourceLabel: `${src.publisher} · ${src.domain}`, checkedDate: v.lastChecked };
    }
  }

  // Harmonised-code purposes (network-neutral questions only: if the visitor
  // named a bank and asks for a balance code, that is a different question).
  const harmonised = NETWORK_CODES[0].entries;
  for (const rule of PURPOSE_CODE_RULES) {
    if (rule.re.test(q)) {
      const entry = harmonised.find((e) => e.code === rule.code);
      if (entry) { const a = codeAnswer(entry, "Every network (NCC harmonised code)"); if (a) return a; }
    }
  }

  // A bare code token: what is this code / is this the code for X.
  const token = raw.match(/\*\d[\d*]*#/)?.[0] ?? (/^\d{3,4}$/.test(raw) ? raw : null);
  if (token) {
    for (const net of NETWORK_CODES) {
      const entry = net.entries.find((e) => e.code === token);
      if (entry) { const a = codeAnswer(entry, net.network); if (a) return a; }
    }
    const bank = BANK_USSD_CODES.find((b) => b.ussdCode === token);
    if (bank?.sourceCode) {
      const src = verifiedSource(bank.sourceCode);
      if (src) {
        const v = getLinkVerification(src);
        return { kind: "code", title: `${bank.bank} USSD code`, value: token, detail: bank.note, href: "/codes", hrefLabel: "See the codes directory", sourceLabel: `${src.publisher} · ${src.domain}`, checkedDate: v.lastChecked };
      }
    }
  }

  // A verified complaint contact for the institution the visitor named.
  if (intent === "find-contact" || intent === "complain") {
    const contact = entities.find((e) => e.contact)?.contact;
    if (contact && getContactVerification(contact).verdict === "genuine_verified") {
      const email = primaryEmail(contact);
      const phone = contact.phones[0];
      if (email || phone) {
        const v = getContactVerification(contact);
        return {
          kind: "contact",
          title: `${contact.name} — complaint contact`,
          value: email ?? phone!,
          detail: `${email && phone ? `Phone: ${phone}. ` : ""}Published on the institution's own official site (${contact.officialDomain}) and independently corroborated.`,
          href: `/complaint-contacts#${contact.id}`,
          hrefLabel: "See all complaint contacts for this institution",
          sourceLabel: `${contact.name} · ${contact.officialDomain}`,
          checkedDate: v.lastChecked,
        };
      }
    }
  }
  return null;
}

// ── 4. Did you mean ──────────────────────────────────────────────────────────
let VOCABULARY_CACHE: string[] | null = null;
/** Lazily built (this module and search.ts import each other; the
 *  vocabulary must not be computed during module initialisation). */
function vocabulary(): string[] {
  if (VOCABULARY_CACHE) return VOCABULARY_CACHE;
  const words = new Set<string>();
  const addText = (t: string) => normalize(t).split(" ").forEach((w) => { if (w.length >= 4) words.add(w); });
  for (const g of GUIDES) { addText(g.title); g.aliases.forEach(addText); }
  Object.keys(SYNONYMS).forEach(addText);
  for (const c of COMPLAINT_CONTACTS) { addText(c.name); (c.matchNames ?? []).forEach(addText); }
  for (const s of SOURCES) addText(s.publisher);
  VOCABULARY_CACHE = [...words];
  return VOCABULARY_CACHE;
}

/** Correct near-miss spellings word by word against the known vocabulary.
 *  Returns the corrected query, or null when nothing is confidently close.
 *  A correction is only offered when the corrected query is different. */
export function suggestCorrection(rawQuery: string): string | null {
  const q = normalize(rawQuery);
  if (!q) return null;
  // Whole-phrase: a known alias the visitor nearly typed.
  for (const g of GUIDES) {
    for (const a of g.aliases) {
      const an = normalize(a);
      if (an !== q && trigramSimilarity(q, an) >= 0.72) return an;
    }
  }
  let changed = false;
  const fixed = q.split(" ").map((w) => {
    if (w.length < 4 || vocabulary().includes(w)) return w;
    let best: string | null = null; let bestScore = 0;
    for (const v of vocabulary()) {
      if (Math.abs(v.length - w.length) > 2) continue;
      const s = trigramSimilarity(w, v);
      if (s > bestScore) { bestScore = s; best = v; }
    }
    // Trigrams underrate one-letter insertions ("transfar" → "transfer");
    // a small edit distance is the second, independent signal.
    if (!best || bestScore < 0.6) {
      let dBest: string | null = null; let dMin = Infinity;
      for (const v of vocabulary()) {
        if (Math.abs(v.length - w.length) > 2) continue;
        const d = editDistance(w, v);
        if (d < dMin) { dMin = d; dBest = v; }
      }
      if (dBest && dMin <= (w.length >= 7 ? 2 : 1)) { changed = true; return dBest; }
      return w;
    }
    if (best && bestScore >= 0.6) { changed = true; return best; }
    return w;
  });
  return changed ? fixed.join(" ") : null;
}

function editDistance(a: string, b: string): number {
  const m = a.length, n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

// ── 5a. Related problems (journey-aware, curated + taxonomy fallback) ───────
const RELATED_JOURNEYS: Record<string, string[]> = {
  "failed-bank-transfer": ["unauthorised-debit", "sent-money-to-wrong-account", "atm-debited-no-cash", "escalate-complaint-to-cbn"],
  "unauthorised-debit": ["failed-bank-transfer", "card-blocked-or-pin-forgotten", "dispute-excess-bank-charges", "escalate-complaint-to-cbn"],
  "sent-money-to-wrong-account": ["failed-bank-transfer", "unauthorised-debit", "escalate-complaint-to-cbn"],
  "atm-debited-no-cash": ["atm-swallowed-my-card", "pos-failed-but-debited", "failed-bank-transfer"],
  "atm-swallowed-my-card": ["atm-debited-no-cash", "card-blocked-or-pin-forgotten", "pos-failed-but-debited"],
  "pos-failed-but-debited": ["pos-agent-customer-dispute", "atm-debited-no-cash", "failed-bank-transfer"],
  "pos-agent-customer-dispute": ["pos-failed-but-debited", "failed-bank-transfer", "escalate-complaint-to-cbn"],
  "dispute-excess-bank-charges": ["unauthorised-debit", "escalate-complaint-to-cbn", "failed-bank-transfer"],
  "escalate-complaint-to-cbn": ["failed-bank-transfer", "unauthorised-debit", "dispute-excess-bank-charges"],
  "bvn-enrolment-and-linking": ["find-your-bvn", "bvn-name-mismatch-correction", "account-tiers-explained"],
  "find-your-bvn": ["bvn-enrolment-and-linking", "bvn-name-mismatch-correction"],
  "bvn-name-mismatch-correction": ["bvn-enrolment-and-linking", "correct-your-nin-details"],
  "account-tiers-explained": ["bvn-enrolment-and-linking", "account-restricted-post-no-debit", "microfinance-vs-commercial-bank"],
  "account-restricted-post-no-debit": ["account-tiers-explained", "reactivate-dormant-account", "bvn-enrolment-and-linking"],
  "reactivate-dormant-account": ["account-restricted-post-no-debit", "account-tiers-explained"],
  "card-blocked-or-pin-forgotten": ["atm-swallowed-my-card", "unauthorised-debit", "sim-swap-fraud-protect-yourself"],
  "sim-swap-fraud-protect-yourself": ["set-up-sim-lock", "puk-and-blocked-sim-recovery", "unauthorised-debit"],
  "set-up-sim-lock": ["default-sim-pins-change-yours-now", "puk-and-blocked-sim-recovery", "sim-swap-fraud-protect-yourself"],
  "default-sim-pins-change-yours-now": ["set-up-sim-lock", "puk-and-blocked-sim-recovery"],
  "puk-and-blocked-sim-recovery": ["set-up-sim-lock", "default-sim-pins-change-yours-now", "sim-swap-fraud-protect-yourself"],
  "nin-first-enrolment": ["nin-id-card-after-enrolment", "correct-your-nin-details", "get-your-tax-id"],
  "correct-your-nin-details": ["nin-first-enrolment", "bvn-name-mismatch-correction", "nin-id-card-after-enrolment"],
  "nin-id-card-after-enrolment": ["nin-first-enrolment", "correct-your-nin-details"],
  "first-passport-application": ["renew-your-nigerian-passport", "police-character-certificate", "nin-first-enrolment"],
  "renew-your-nigerian-passport": ["first-passport-application", "police-character-certificate"],
  "telecom-complaint-escalation": ["network-codes-that-work-everywhere", "getting-a-nigerian-sim-as-a-visitor"],
  "dividend-not-paid-trace-and-claim": ["unclaimed-dividends-explained", "find-your-companys-registrar", "dividend-enquiry-with-registrar"],
  "unclaimed-dividends-explained": ["dividend-not-paid-trace-and-claim", "find-your-companys-registrar", "dematerialise-paper-share-certificates"],
  "find-your-companys-registrar": ["dividend-not-paid-trace-and-claim", "dividend-enquiry-with-registrar", "unclaimed-dividends-explained"],
  "dividend-enquiry-with-registrar": ["find-your-companys-registrar", "dividend-not-paid-trace-and-claim"],
  "dematerialise-paper-share-certificates": ["find-your-companys-registrar", "unclaimed-dividends-explained"],
  "complain-about-a-loan": ["loan-app-harassment-and-defamation", "dispute-excess-bank-charges", "escalate-complaint-to-cbn"],
  "loan-app-harassment-and-defamation": ["complain-about-a-loan", "unauthorised-debit"],
  "getting-a-nigerian-sim-as-a-visitor": ["telecom-complaint-escalation", "network-codes-that-work-everywhere", "emergency-numbers-in-nigeria"],
  "nigeria-visa-and-entry-basics": ["arriving-at-a-nigerian-international-airport", "getting-a-nigerian-sim-as-a-visitor", "money-in-nigeria-for-visitors"],
};

/** Journey-aware related guides: the curated map first (what a person with
 *  this problem plausibly meets next), then the guide's own sub-section,
 *  then its category. Preview fixtures are never recommended. */
export function relatedProblemsFor(guide: Guide, limit = 4): Guide[] {
  const out: Guide[] = [];
  const push = (slug: string) => {
    const g = guideBySlug(slug);
    if (g && g.slug !== guide.slug && g.status !== "preview" && !out.some((x) => x.slug === g.slug)) out.push(g);
  };
  (RELATED_JOURNEYS[guide.slug] ?? []).forEach(push);
  const sub = primarySubSectionOf(guide);
  if (sub) GUIDES.filter((g) => primarySubSectionOf(g) === sub).forEach((g) => push(g.slug));
  GUIDES.filter((g) => g.categorySlug === guide.categorySlug).forEach((g) => push(g.slug));
  return out.sort((a, b) => Number(b.status === "published-test" || b.status === "service-guide") - Number(a.status === "published-test" || a.status === "service-guide")).slice(0, limit);
}

// ── 5b. Escalation ladder (generated from the contacts registry chains) ────
export interface LadderStep { label: string; detail: string; contactId: string | null }

const GUIDE_SECTOR: Partial<Record<string, ContactSector>> = {
  "banking-money": "banks", "investing-basics": "investing",
  "consumer-telecom": "telcos", "utilities": "discos",
};

export function escalationLadderFor(guide: Guide): { sector: ContactSector; steps: LadderStep[] } | null {
  const sector = GUIDE_SECTOR[guide.categorySlug];
  if (!sector) return null;
  const chain = ESCALATION_CHAINS.find((c) => c.sector === sector);
  if (!chain) return null;
  const firstSentence = chain.route.split(". ")[0] + ".";
  const rest = chain.route.slice(firstSentence.length).trim();
  const steps: LadderStep[] = [
    { label: sector === "banks" ? "Start with your own bank" : sector === "telcos" ? "Start with your network" : sector === "discos" ? "Start with your DisCo" : "Start with the institution", detail: firstSentence, contactId: null },
    { label: `Escalate to ${chain.regulatorName}`, detail: rest || chain.route, contactId: chain.regulatorContactId },
  ];
  if (sector === "banks" || sector === "investing") {
    const backstop = ESCALATION_CHAINS.find((c) => c.sector === "government")!;
    steps.push({ label: "Backstop: the FCCPC", detail: "For a general consumer complaint that no sector regulator will own, the Federal Competition and Consumer Protection Commission (FCCPC) is the backstop.", contactId: backstop.regulatorContactId });
  }
  return { sector, steps };
}

// ── 5c. Guide → letter tool (the visitor's likely next action) ─────────────
export const GUIDE_LETTER_TOOL: Record<string, { href: string; label: string }> = {
  "failed-bank-transfer": { href: "/tools/failed-transfer-letter", label: "Write the complaint letter (free tool)" },
  "unauthorised-debit": { href: "/tools/unauthorised-debit-letter", label: "Write the unauthorised-debit letter (free tool)" },
  "electricity-estimated-billing-complaint": { href: "/tools/electricity-billing-letter", label: "Write the billing dispute letter (free tool)" },
  "telecom-complaint-escalation": { href: "/tools/telecom-complaint-letter", label: "Write the telecom complaint letter (free tool)" },
};
export const letterToolForGuide = (slug: string) => GUIDE_LETTER_TOOL[slug] ?? null;

export { contactById };
