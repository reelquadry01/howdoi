import type { CorroboratingSource, LinkVerdict, SourceRec } from "@/lib/data";

export interface LinkVerification {
  verdict: LinkVerdict;
  /** Date (YYYY-MM-DD) Sule last checked this link, or null if never checked. */
  lastChecked: string | null;
  /** Independent official source that confirms this link is genuine, or null. */
  corroboratingSource: CorroboratingSource | null;
}

/**
 * Normalise a source's visitor-facing genuineness verification.
 *
 * Defaults are honest: a source with no verification fields is `unverified`,
 * never checked, with no corroboration. A source recorded as
 * `genuine_verified` WITHOUT a corroborating official source is downgraded
 * to `unverified` here — no link may be labelled "Verified genuine" on
 * HowDoI's word alone. Sule's report flips verdicts by writing the fields
 * in src/lib/data.ts (verdict + lastCheckedAt + corroboratingSource).
 */
export function getLinkVerification(source: SourceRec): LinkVerification {
  const corroboratingSource = source.corroboratingSource ?? null;
  let verdict: LinkVerdict = source.linkVerdict ?? "unverified";
  if (verdict === "genuine_verified" && !corroboratingSource) {
    verdict = "unverified";
  }
  return {
    verdict,
    lastChecked: source.lastCheckedAt ?? source.retrievedAt ?? null,
    corroboratingSource,
  };
}

export const isGenuineVerified = (source: SourceRec): boolean =>
  getLinkVerification(source).verdict === "genuine_verified";
