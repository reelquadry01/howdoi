import { SOURCES } from "@/lib/data";
import { getLinkVerification } from "@/lib/verification";
import {
  REGISTRAR_MAPPINGS,
  contactById,
  type ComplaintContact,
  type RegistrarMapping,
} from "@/lib/contacts";

/**
 * Pure logic for the free tools (check-a-link, check-a-message, calculators,
 * find-your-registrar). Everything here runs locally — no network, no
 * storage. The checkers are HEURISTICS: they can say a link matches a
 * verified official domain, or that something looks wrong, but they can
 * never guarantee a link or a message is genuine.
 */

// ─── Verified genuine domains (data-driven from the source registry) ──────

export interface VerifiedDomain {
  /** Registrable domain, e.g. "cbn.gov.ng". */
  domain: string;
  publisher: string;
  lastCheckedAt: string | null;
}

/** Domains Sule has verified genuine (verdict + corroboration required —
 *  getLinkVerification downgrades anything else, so this list can never
 *  contain an un-corroborated domain). Updating the registry updates this. */
export function verifiedDomains(): VerifiedDomain[] {
  const byDomain = new Map<string, VerifiedDomain>();
  for (const s of SOURCES) {
    if (getLinkVerification(s).verdict !== "genuine_verified") continue;
    const domain = s.domain.toLowerCase();
    if (!byDomain.has(domain)) {
      byDomain.set(domain, { domain, publisher: s.publisher, lastCheckedAt: s.lastCheckedAt ?? null });
    }
  }
  return [...byDomain.values()];
}

/** Every domain in the registry, verified or not — used only to spot
 *  lookalikes of institutions HowDoI knows about. */
function knownDomains(): string[] {
  return [...new Set(SOURCES.map((s) => s.domain.toLowerCase()))];
}

// ─── Domain helpers ───────────────────────────────────────────────────────

const MULTI_LABEL_SUFFIXES = ["gov.ng", "com.ng", "org.ng", "edu.ng", "mil.ng", "co.uk", "org.uk", "com.au"];

export function extractHost(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;
  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(candidate);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || /[\\\s]/.test(raw)) return null;
    const host = url.hostname.toLowerCase();
    // A real host is dot-separated alphanumeric/hyphen labels with a
    // letters-only ending — anything else is not a link we can check.
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(host)) return null;
    return host;
  } catch {
    return null;
  }
}

/** Registrable domain: "www.cbn.gov.ng" → "cbn.gov.ng", "a.b.example.com" → "example.com". */
export function registrableDomain(host: string): string {
  const labels = host.split(".").filter(Boolean);
  if (labels.length <= 2) return host;
  const lastTwo = labels.slice(-2).join(".");
  if (MULTI_LABEL_SUFFIXES.includes(lastTwo)) return labels.slice(-3).join(".");
  return lastTwo;
}

/** The distinctive label of a registrable domain: "cbn.gov.ng" → "cbn". */
function coreLabel(domain: string): string {
  const labels = domain.split(".");
  const suffixLen = MULTI_LABEL_SUFFIXES.includes(labels.slice(-2).join(".")) ? 2 : 1;
  return labels.slice(0, labels.length - suffixLen).join("").replace(/-/g, "");
}

function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

// ─── Check a link ─────────────────────────────────────────────────────────

export type LinkCheckKind = "verified_match" | "lookalike" | "shortener" | "unknown" | "invalid";

export interface LinkCheckResult {
  kind: LinkCheckKind;
  /** The host that was checked, or null when the input could not be read as a link. */
  host: string | null;
  /** For a verified match: the registry entry it matched. */
  matchedDomain: VerifiedDomain | null;
  /** Plain-language red flags / observations. Never a guarantee. */
  flags: string[];
  /** The honest bottom line, in plain words. */
  headline: string;
}

const SHORTENER_DOMAINS = new Set([
  "bit.ly", "tinyurl.com", "t.co", "goo.gl", "rb.gy", "cutt.ly", "shorturl.at",
  "is.gd", "ow.ly", "buff.ly", "tiny.cc", "rebrand.ly", "s.id", "short.gy", "bl.ink",
]);

const FREE_MAIL_OR_HOSTING = ["sites.google.com", "forms.gle", "docs.google.com", "weebly.com", "wixsite.com", "blogspot.com", "wordpress.com", "netlify.app", "vercel.app", "github.io", "firebaseapp.com", "web.app"];

export function checkLink(input: string): LinkCheckResult {
  const host = extractHost(input);
  if (!host) {
    return {
      kind: "invalid", host: null, matchedDomain: null,
      flags: ["We could not read that as a web address. Check that you pasted the whole link."],
      headline: "We could not read that link — do not tap it until you can see its real address.",
    };
  }
  const flags: string[] = [];
  const reg = registrableDomain(host);
  const raw = input.trim();
  if (/^http:\/\//i.test(raw)) {
    return { kind: "unknown", host, matchedDomain: null, flags: ["This address uses unencrypted HTTP. Do not enter personal or financial information."], headline: "We cannot confirm this link over an unencrypted connection." };
  }
  if (host.split(".").some((label) => label.startsWith("xn--"))) {
    return { kind: "unknown", host, matchedDomain: null, flags: ["This hostname contains encoded international characters. It may imitate another address."], headline: "We cannot confirm this address. Check the actual hostname independently." };
  }
  // A specifically unverified or flagged subdomain must never inherit a
  // positive verdict from its verified parent. Use the most specific records.
  const matchingSources = SOURCES.filter((s) => host === s.domain.toLowerCase() || host.endsWith("." + s.domain.toLowerCase()));
  const specificLength = Math.max(0, ...matchingSources.map((s) => s.domain.length));
  const specific = matchingSources.filter((s) => s.domain.length === specificLength);
  if (specific.length && specific.some((s) => ["fake_or_suspicious", "broken"].includes(getLinkVerification(s).verdict)) && !specific.some((s) => getLinkVerification(s).verdict === "genuine_verified")) {
    return { kind: "unknown", host, matchedDomain: null, flags: ["The most specific registry entry has a broken or suspicious link. Do not use it without independent confirmation."], headline: "We cannot confirm this destination." };
  }
  if (specific.length && !specific.some((s) => getLinkVerification(s).verdict === "genuine_verified")) {
    return { kind: "unknown", host, matchedDomain: null, flags: ["This specific domain has not been verified, even if its parent domain is recognised."], headline: "We cannot confirm this address. Use the institution's published contact channels instead." };
  }

  if (SHORTENER_DOMAINS.has(reg) || SHORTENER_DOMAINS.has(host)) {
    return {
      kind: "shortener", host, matchedDomain: null,
      flags: [
        "This is a shortened link. It hides the real address it will open, so nobody can confirm where it goes from the link alone.",
        "Scammers use shortened links to hide fake bank and government addresses.",
      ],
      headline: "Be careful — this link hides its real destination.",
    };
  }

  // 1) Exact or subdomain match against a verified genuine domain.
  for (const vd of verifiedDomains()) {
    if (host === vd.domain || host.endsWith(`.${vd.domain}`)) {
      return {
        kind: "verified_match", host, matchedDomain: vd, flags,
        headline: `This hostname matches a recognised domain of ${vd.publisher} (${vd.domain}). The page itself has not been checked.`,
      };
    }
  }

  // 2) Subdomain trick: a known official domain appears inside the address
  //    but is NOT the real ending, e.g. cbn.gov.ng.evil.com.
  for (const known of knownDomains()) {
    if (host.includes(`.${known}.`) || host.startsWith(`${known}.`)) {
      flags.push(
        `The address contains "${known}" in the middle, but the real destination is the ending after it. Real ${known} addresses END with ${known} — nothing after it. This is a known fake-address trick.`,
      );
      return { kind: "lookalike", host, matchedDomain: null, flags, headline: "Do not use this link — it is pretending to be an official address." };
    }
  }

  // 3) Lookalike spelling of a known official domain (small edit distance).
  //    Best match wins — NOT first match in registry order (testing panel
  //    2026-12-04, finding M6: "nimc-gov.ng" was explained as a copy of
  //    ncc.gov.ng because NCC comes first in the registry and the true twin
  //    nimc.gov.ng scored 0 on the joined-letters candidate, which the old
  //    dist>0 rule skipped). A punctuation-only difference (hyphen moved or
  //    added, letters identical when joined) is the strongest lookalike
  //    signal of all, so a joined distance of 0 counts when the registrable
  //    domains themselves differ. Ties break toward the longest shared
  //    opening of the core label, so the explanation names the institution
  //    the address is actually imitating.
  const inputCore = coreLabel(reg);
  const inputJoined = reg.replace(/[^a-z0-9]/g, "");
  let best: { knownReg: string; dist: number; prefix: number } | null = null;
  for (const known of knownDomains()) {
    const knownReg = registrableDomain(known);
    if (knownReg === reg) continue;
    const knownJoined = knownReg.replace(/[^a-z0-9]/g, "");
    const dist = Math.min(
      levenshtein(inputCore, coreLabel(knownReg)),
      levenshtein(inputJoined, knownJoined),
      levenshtein(inputCore, knownJoined),
    );
    let prefix = 0;
    const kc = coreLabel(knownReg);
    while (prefix < inputCore.length && prefix < kc.length && inputCore[prefix] === kc[prefix]) prefix++;
    if (dist <= 2 && inputCore.length >= 3 && (!best || dist < best.dist || (dist === best.dist && prefix > best.prefix))) {
      best = { knownReg, dist, prefix };
    }
  }
  if (best) {
    flags.push(
      `This address is spelled almost like ${best.knownReg}, an official domain we know — but it is not the same. One or two letters are different. Fake addresses are often spelled this way on purpose.`,
    );
    return { kind: "lookalike", host, matchedDomain: null, flags, headline: "Do not use this link — it looks like a copy of an official address." };
  }

  // 4) Other red flags that still leave the verdict "unknown".
  if (/^xn--/.test(host) || host.split(".").some((l) => l.startsWith("xn--"))) {
    flags.push("The address uses coded characters (it starts with xn--). Fake addresses use this to imitate real letters. Treat it as suspicious.");
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    flags.push("The address is a row of numbers (an IP address), not a name. Official Nigerian banks and agencies do not send complaint or login links as numbers.");
  }
  if (FREE_MAIL_OR_HOSTING.some((d) => host === d || host.endsWith(`.${d}`))) {
    flags.push("This link opens on a free website-builder or form service. A real bank or government agency publishes its forms on its own official domain — not on a free service.");
  }
  if (host.split(".").length >= 4) {
    flags.push("The address has many parts before the main domain. Read it from the right: the part just before .com / .ng is who really owns the page.");
  }

  return {
    kind: "unknown", host, matchedDomain: null, flags,
    headline: "We cannot confirm this address. It is not in our verified list — that does not prove it is fake, and we cannot guarantee any link.",
  };
}

// ─── Check a message (scam patterns) ──────────────────────────────────────

export interface ScamFlag {
  id: string;
  /** What was found, in plain words. */
  found: string;
  /** What to do about it. */
  advice: string;
}

interface ScamPattern extends ScamFlag { test: (text: string) => boolean; }

const has = (re: RegExp) => (t: string) => re.test(t);

export const SCAM_PATTERNS: ScamPattern[] = [
  {
    id: "asks-for-otp-or-pin",
    found: "It asks for an OTP, PIN, password or card details.",
    advice: "No bank, agency or network will ever ask for these by message. Never send them — anyone asking is trying to enter your account.",
    test: (t) => /(otp|one[\s-]?time|verification code|atm pin|\bpin\b|password|cvv|card number)/i.test(t) && /(send|share|enter|give|provide|confirm|reply|input)/i.test(t),
  },
  {
    id: "bvn-update-link",
    found: "It talks about updating, linking or verifying your BVN through a link.",
    advice: "BVN changes happen inside your bank or through official bank channels — never through a link in a message. Go to your bank yourself.",
    test: (t) => /bvn/i.test(t) && /(update|verify|link|validate|reactivat|unblock)/i.test(t),
  },
  {
    id: "account-block-threat",
    found: "It threatens that your account, BVN, line or card will be blocked, suspended or closed.",
    advice: "Threats are pressure, not information. Your bank will not close your account because of a message. Check by opening your bank app yourself or visiting a branch.",
    test: has(/(account|bvn|line|sim|card|wallet)[\s\S]{0,40}(block|blocked|suspend|deactivat|restrict|closed|frozen)/i),
  },
  {
    id: "urgency-pressure",
    found: "It rushes you — act now, within a few hours, last chance.",
    advice: "Urgency is the trick. Real offices give you time. Stop, breathe, and confirm through a channel you open yourself.",
    test: has(/(immediately|urgent(ly)?|within \d+\s*(hour|hr|minute|min)|act now|last chance|today only|before it is too late|expires today)/i),
  },
  {
    id: "click-the-link",
    found: "It pushes you to click or tap a link.",
    advice: "Do not tap it. Type the institution's address yourself, or use the Check a link tool on this page first.",
    test: (t) => /(click|tap|follow).{0,25}(link|here|below)/i.test(t) || /https?:\/\/|www\.|[a-z0-9-]+\.(com|ng|net|org|info|xyz|top|site|online)\/\S/i.test(t),
  },
  {
    id: "fake-grant-or-empowerment",
    found: "It promises a government grant, empowerment money, relief fund or cash transfer you did not apply for.",
    advice: "Real government programmes are announced on official .gov.ng sites and never ask you to pay or share details through a message link to 'release' money.",
    test: has(/(grant|empowerment|relief fund|stipend|cash transfer|palliative)[\s\S]{0,60}(apply|claim|register|₦|naira|receive)/i),
  },
  {
    id: "recruitment-fee",
    found: "It is about a job or recruitment and mentions a form, fee or payment.",
    advice: "Real government and bank recruitment does not collect fees through message links. Confirm any vacancy on the organisation's own website.",
    test: (t) => /(recruitment|vacancy|job offer|shortlist)/i.test(t) && /(fee|pay|payment|form|portal|apply)/i.test(t),
  },
  {
    id: "prize-or-lottery",
    found: "It says you have won a prize, lottery or promo you do not remember entering.",
    advice: "You cannot win a draw you never entered. Claiming the 'prize' is how they collect your money or details.",
    test: has(/(congratulations|you (have )?won|winner|lottery|promo prize|selected beneficiary)/i),
  },
  {
    id: "pay-to-receive",
    found: "It asks you to pay or send money first to receive a bigger amount, or promises to double money.",
    advice: "Money you must pay to 'unlock' money is money lost. No real scheme doubles deposits.",
    test: has(/(send|pay|deposit)[\s\S]{0,40}(receive|unlock|release|withdraw|double|profit)/i),
  },
  {
    id: "authority-impersonation",
    found: "It claims to be from an authority (CBN, NRS, NIMC, EFCC, police, your bank) and wants action through the message.",
    advice: "Authorities do not settle matters through SMS or WhatsApp links. Open the authority's real website yourself — or find its verified contacts in our directory.",
    test: (t) => /(central bank|cbn|nrs|firs|nimc|efcc|police|customs|immigration|your bank)/i.test(t) && /(click|send|pay|otp|pin|update|verify|link)/i.test(t),
  },
  {
    id: "secrecy",
    found: "It tells you to keep it secret or not tell anyone.",
    advice: "Secrecy protects the scammer, not you. Tell a family member or your bank before doing anything.",
    test: has(/(do not tell|don't tell|keep (this|it) secret|between (you and|us))/i),
  },
];

export interface ScamCheckResult {
  flags: ScamFlag[];
  /** Worst honest verdict — NEVER "this message is safe". */
  headline: string;
}

export function checkMessage(text: string): ScamCheckResult {
  const flags = SCAM_PATTERNS.filter((p) => p.test(text)).map(({ id, found, advice }) => ({ id, found, advice }));
  return {
    flags,
    headline: flags.length
      ? `This message has ${flags.length} red flag${flags.length === 1 ? "" : "s"} scammers commonly use. Do not act on it until you confirm through a channel you open yourself.`
      : "No red flags found in this message — still be careful. This checker only looks for known patterns; a message can pass and still be a scam. If it asks for money, codes or personal details, confirm through a channel you open yourself.",
  };
}

// ─── Calculators (pure maths, education only) ─────────────────────────────

export interface LoanCostResult {
  monthlyPayment: number;
  totalRepaid: number;
  totalInterest: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function loanCost(principal: number, annualRatePercent: number, months: number, method: "flat" | "reducing"): LoanCostResult {
  const P = Math.max(0, principal);
  const n = Math.max(1, Math.floor(months));
  const r = Math.max(0, annualRatePercent) / 100;
  if (method === "flat") {
    const totalInterest = P * r * (n / 12);
    const totalRepaid = P + totalInterest;
    return { monthlyPayment: round2(totalRepaid / n), totalRepaid: round2(totalRepaid), totalInterest: round2(totalInterest) };
  }
  const i = r / 12;
  if (i === 0) return { monthlyPayment: round2(P / n), totalRepaid: round2(P), totalInterest: 0 };
  const payment = (P * i) / (1 - Math.pow(1 + i, -n));
  const totalRepaid = payment * n;
  return { monthlyPayment: round2(payment), totalRepaid: round2(totalRepaid), totalInterest: round2(totalRepaid - P) };
}

export interface SavingsGoalResult {
  monthlySaving: number;
  totalSavedByYou: number;
  interestAssumed: number;
}

export function savingsGoal(target: number, months: number, annualRatePercent = 0): SavingsGoalResult {
  const T = Math.max(0, target);
  const n = Math.max(1, Math.floor(months));
  const i = Math.max(0, annualRatePercent) / 100 / 12;
  if (i === 0) return { monthlySaving: round2(T / n), totalSavedByYou: round2(T), interestAssumed: 0 };
  const monthly = (T * i) / (Math.pow(1 + i, n) - 1);
  const totalSavedByYou = monthly * n;
  return { monthlySaving: round2(monthly), totalSavedByYou: round2(totalSavedByYou), interestAssumed: round2(T - totalSavedByYou) };
}

// ─── Find your registrar ──────────────────────────────────────────────────

export interface RegistrarLookup {
  found: boolean;
  mapping: RegistrarMapping | null;
  registrar: ComplaintContact | null;
  /** All officially-published mappings we hold — shown so coverage is honest. */
  allMappings: RegistrarMapping[];
}

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

export function findRegistrar(query: string): RegistrarLookup {
  const q = normalise(query);
  const allMappings = REGISTRAR_MAPPINGS;
  if (!q) return { found: false, mapping: null, registrar: null, allMappings };
  const mapping =
    allMappings.find((m) => normalise(m.company).includes(q) || q.includes(normalise(m.company))) ??
    allMappings.find((m) => normalise(m.company).split(" ").some((w) => w.length > 3 && q.includes(w))) ??
    null;
  return {
    found: mapping !== null,
    mapping,
    registrar: mapping?.registrarContactId ? contactById(mapping.registrarContactId) ?? null : null,
    allMappings,
  };
}
