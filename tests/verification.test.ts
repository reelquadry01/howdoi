import { describe, expect, it } from "vitest";
import { SOURCES, sourceByCode, type SourceRec } from "@/lib/data";
import { getLinkVerification, isGenuineVerified } from "@/lib/verification";

const SULE_GENUINE = [
  // Sule's first pass, docs/LINK_VERIFICATION_2026-12-03.md
  "NG-CBN-01", "NG-FCCPC-01", "NG-NCC-01", "NG-NCC-02", "NG-NIMC-01",
  "NG-NIMC-02", "NG-NIMC-03", "NG-NIS-01", "NG-CAC-01", "NG-CAC-02",
  // Second pass, 2026-12-03 (sources added after Sule's first pass)
  "NG-NIS-02", "NG-CAC-03", "NG-NERC-01", "NG-SEC-01", "NG-NGX-01",
  "NG-CBN-03", "NG-BOI-01", "NG-SMEDAN-01", "NG-LSETF-01", "NG-NRS-01",
  "NG-NRS-02", "NG-LIRS-01", "NG-NIMC-04",
];

describe("visitor-facing link verification", () => {
  it("exactly the Sule-verified sources are labelled genuine_verified, each with corroboration", () => {
    const genuine = SOURCES.filter((s) => isGenuineVerified(s)).map((s) => s.registryCode).sort();
    expect(genuine).toEqual([...SULE_GENUINE].sort());
    for (const code of SULE_GENUINE) {
      const v = getLinkVerification(sourceByCode(code)!);
      expect(v.verdict).toBe("genuine_verified");
      expect(v.corroboratingSource).not.toBeNull();
      expect(v.lastChecked).toBe("2026-12-03");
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

  it("NG-NDPA-01 now points at the NDPC's own site and stays unverified pending re-verification", () => {
    const s = sourceByCode("NG-NDPA-01")!;
    expect(s.domain).toBe("ndpc.gov.ng");
    expect(s.url).toBe("https://ndpc.gov.ng/");
    expect(getLinkVerification(s).verdict).toBe("unverified");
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
