import { describe, expect, it } from "vitest";
import { SOURCES, sourceByCode, type SourceRec } from "@/lib/data";
import { getLinkVerification, isGenuineVerified } from "@/lib/verification";

describe("visitor-facing link verification", () => {
  it("no source in the registry is labelled genuine_verified yet", () => {
    // Sule has not completed an authenticity report; nothing may claim verified.
    expect(SOURCES.every((s) => !isGenuineVerified(s))).toBe(true);
    expect(SOURCES.every((s) => getLinkVerification(s).verdict !== "genuine_verified")).toBe(true);
  });

  it("CBN links in the failed-transfer guide default to unverified, no corroboration", () => {
    for (const code of ["NG-CBN-01", "NG-CBN-02"]) {
      const s = sourceByCode(code)!;
      const v = getLinkVerification(s);
      expect(v.verdict).toBe("unverified");
      expect(v.corroboratingSource).toBeNull();
    }
  });

  it("a source with no verification fields defaults to unverified / not checked", () => {
    const bare = { ...sourceByCode("NG-CBN-01")!, retrievedAt: null } as SourceRec;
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
      ...sourceByCode("NG-CBN-01")!, linkVerdict: "genuine_verified", lastCheckedAt: "2026-12-03",
      corroboratingSource: { label: "CBN official site", publisher: "Central Bank of Nigeria (CBN)", url: "https://www.cbn.gov.ng/" },
    };
    const v = getLinkVerification(ok);
    expect(v.verdict).toBe("genuine_verified");
    expect(v.corroboratingSource?.url).toContain("cbn.gov.ng");
    expect(isGenuineVerified(ok)).toBe(true);
  });
});
