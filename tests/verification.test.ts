import { describe, expect, it } from "vitest";
import { SOURCES, sourceByCode, type SourceRec } from "@/lib/data";
import { getLinkVerification, isGenuineVerified } from "@/lib/verification";

const SULE_GENUINE = [
  // Pass 5, 2026-12-04 (Sule — PR #2 service-guide sources, under ADR-015):
  // seven of the nine service sources earned genuine_verified with independent
  // official corroboration captured first-hand. NG-HDI-SERVICE-1 (MFA document
  // authentication) and NG-HDI-SERVICE-5 (Lagos probate) stay UNVERIFIED — both
  // portals are live on their institutions' own domains, but no independent
  // official page naming or linking the service was captured (both parent
  // sites render via JavaScript). NG-HDI-SERVICE-7 was repointed from the
  // iRIMS stakeholder portal to the NAFDAC Greenbook, the actual public check.
  "NG-HDI-SERVICE-0", "NG-HDI-SERVICE-2", "NG-HDI-SERVICE-3", "NG-HDI-SERVICE-4",
  "NG-HDI-SERVICE-6", "NG-HDI-SERVICE-7", "NG-HDI-SERVICE-8",
  // Pass 5 also reconciled NG-NPF-01 (POSSAP): the NPF's own PCC validation
  // notice on npf.gov.ng names possap.gov.ng — earlier passes checked the
  // unreachable police.gov.ng and found nothing.
  "NG-NPF-01",
  // Sule's first pass, docs/LINK_VERIFICATION_2026-12-03.md
  "NG-CBN-01", "NG-FCCPC-01", "NG-NCC-01", "NG-NCC-02", "NG-NIMC-01",
  "NG-NIMC-02", "NG-NIMC-03", "NG-NIS-01", "NG-CAC-01", "NG-CAC-02",
  // Second pass, 2026-12-03 (sources added after Sule's first pass)
  "NG-NIS-02", "NG-CAC-03", "NG-NERC-01", "NG-SEC-01", "NG-NGX-01",
  "NG-CBN-03", "NG-BOI-01", "NG-SMEDAN-01", "NG-LSETF-01", "NG-NRS-01",
  "NG-NRS-02", "NG-LIRS-01", "NG-NIMC-04",
  // Pass 2, 2026-12-03 (banking wave, Wave 2B, codes, New to Nigeria, NDPA re-verification)
  "NG-CBN-04", "NG-CBN-05", "NG-CBN-06", "NG-CBN-07", "NG-CBN-08",
  "NG-CBN-09", "NG-CBN-10", "NG-CBN-11", "NG-CBN-12", "NG-NIBSS-01",
  "NG-NIBSS-02", "NG-NIBSS-03", "NG-NIBSS-04", "NG-NDIC-01", "NG-SEC-02",
  "NG-SEC-03", "NG-SEC-04", "NG-DMO-01", "NG-FCCPC-02", "NG-FCCPC-03",
  "NG-FRSC-01", "NG-INEC-01", "NG-NPC-01", "NG-JAMB-01", "NG-JAMB-02",
  "NG-NYSC-01", "NG-NYSC-02", "NG-NYSC-03", "NG-PENCOM-01", "NG-PENCOM-02",
  "NG-NECO-01", "NG-NECO-02", "NG-NCC-03", "NG-NCC-04", "NG-NCC-05",
  "NG-NCC-06", "NG-MTN-01", "NG-LAGOS-01", "NG-GTB-01", "NG-UBA-01",
  "NG-NIS-03", "NG-FAAN-01", "NG-NIPC-01", "NG-LAMATA-01", "NG-NDPA-01",
  // Registry fixes, 2026-12-04 (CSCS staging -> production URL, CBN BDC release
  // re-pointed to the live filename, NHIA corroborated via FMINO)
  "NG-CSCS-01", "NG-CBN-13", "NG-NHIA-01",
  // Pass 3, 2026-12-04 (rate-limited leftovers from pass 2, now fetched)
  "NG-SAMSUNG-01", "NG-APPLE-01", "NG-FRSC-02", "NG-FBN-01",
  // Pass 4, 2026-12-04 (populate-wave sources: 20 of 31 verified; the other 11
  // stay unverified with reasons recorded in the registry — see the Pass-4
  // section of docs/LINK_VERIFICATION_2026-12-03.md)
  "NG-WAEC-02", "NG-NIMC-05", "NG-NIMC-06", "NG-CMB-01", "NG-NAFDAC-01",
  "NG-NAFDAC-02", "NG-SON-01", "NG-SON-02", "NG-NEPC-01", "NG-ACCESS-01",
  "NG-NIPO-01", "NG-NIS-04", "NG-NERC-02", "NG-NERC-03", "NG-NERC-04",
  "NG-JAMB-03", "NG-NHIA-02", "NG-NHIA-03", "NG-PENCOM-04", "NG-NAICOM-01",
];

describe("visitor-facing link verification", () => {
  it("exactly the Sule-verified sources are labelled genuine_verified, each with corroboration", () => {
    const genuine = SOURCES.filter((s) => isGenuineVerified(s)).map((s) => s.registryCode).sort();
    expect(genuine).toEqual([...SULE_GENUINE].sort());
    for (const code of SULE_GENUINE) {
      const v = getLinkVerification(sourceByCode(code)!);
      expect(v.verdict).toBe("genuine_verified");
      expect(v.corroboratingSource).not.toBeNull();
      // Passes 1–2 ran 2026-12-03; the 2026-12-04 registry fixes carry that date.
      expect(["2026-12-03", "2026-12-04"]).toContain(v.lastChecked);
    }
  });

  it("every genuine_verified source carries a corroborating source (guard invariant over real data)", () => {
    for (const s of SOURCES) {
      if (s.linkVerdict === "genuine_verified") expect(s.corroboratingSource).toBeTruthy();
    }
  });

  it("failed-transfer guide: CBN guidance link is verified genuine, the complaints portal is NOT", () => {
    const guidance = getLinkVerification(sourceByCode("NG-CBN-01")!);
    expect(guidance.verdict).toBe("genuine_verified");
    expect(guidance.corroboratingSource?.url).toContain("cbn.gov.ng");
    const portal = getLinkVerification(sourceByCode("NG-CBN-02")!);
    expect(portal.verdict).toBe("unverified");
    expect(portal.corroboratingSource).toBeNull();
  });

  it("NG-NDPA-01 points at the NDPC's own site and was re-verified genuine in pass 2", () => {
    const s = sourceByCode("NG-NDPA-01")!;
    expect(s.domain).toBe("ndpc.gov.ng");
    expect(s.url).toBe("https://ndpc.gov.ng/");
    const v = getLinkVerification(s);
    expect(v.verdict).toBe("genuine_verified");
    expect(v.corroboratingSource).not.toBeNull();
  });

  it("a source with no verification fields defaults to unverified / not checked", () => {
    const bare = { ...sourceByCode("NG-CBN-02")!, retrievedAt: null } as SourceRec;
    delete bare.linkVerdict; delete bare.lastCheckedAt; delete bare.corroboratingSource;
    const v = getLinkVerification(bare);
    expect(v.verdict).toBe("unverified");
    expect(v.lastChecked).toBeNull();
    expect(v.corroboratingSource).toBeNull();
  });

  it("genuine_verified without a corroborating source is downgraded to unverified", () => {
    const fake: SourceRec = { ...sourceByCode("NG-CBN-01")!, linkVerdict: "genuine_verified", corroboratingSource: null, lastCheckedAt: "2026-12-03" };
    expect(getLinkVerification(fake).verdict).toBe("unverified");
    expect(isGenuineVerified(fake)).toBe(false);
  });

  it("genuine_verified with corroboration is honoured (fixture only, not real data)", () => {
    const ok: SourceRec = {
      ...sourceByCode("NG-CBN-02")!, linkVerdict: "genuine_verified", lastCheckedAt: "2026-12-03",
      corroboratingSource: { label: "CBN official site", publisher: "Central Bank of Nigeria (CBN)", url: "https://www.cbn.gov.ng/" },
    };
    const v = getLinkVerification(ok);
    expect(v.verdict).toBe("genuine_verified");
    expect(v.corroboratingSource?.url).toContain("cbn.gov.ng");
    expect(isGenuineVerified(ok)).toBe(true);
  });
});
