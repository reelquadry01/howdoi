import { describe, it, expect } from "vitest";
import {
  COMPLAINT_CONTACTS,
  CONTACT_SECTORS,
  ESCALATION_CHAINS,
  REGISTRAR_MAPPINGS,
  contactById,
  contactByInstitutionName,
  contactsBySector,
  emailDomain,
  getContactVerification,
  isFreeMailDomain,
  type ComplaintContact,
} from "@/lib/contacts";
import { INSTITUTION_GROUPS } from "@/lib/data";

// Complaint Contacts registry integrity (Efe/Sule rules, 2026-12-03):
// an email is listed ONLY if published on the institution's own official
// website (sourcePageUrl on the official domain or its regulator's), the
// email domain must match the institution's official domain(s), and no
// free-mail "complaint email" may ever appear.
describe("complaint contacts registry", () => {
  it("ids are unique and every entry has a sector, domain and check date", () => {
    expect(new Set(COMPLAINT_CONTACTS.map((c) => c.id)).size).toBe(COMPLAINT_CONTACTS.length);
    for (const c of COMPLAINT_CONTACTS) {
      expect(c.officialDomain, c.id).toBeTruthy();
      expect(c.lastCheckedAt, c.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(CONTACT_SECTORS.map((s) => s.key)).toContain(c.sector);
    }
  });

  it("every listed email sits on the institution's official domain(s) — never a free-mail domain", () => {
    for (const c of COMPLAINT_CONTACTS) {
      const allowed = [c.officialDomain, ...(c.additionalEmailDomains ?? [])].map((d) => d.toLowerCase());
      for (const e of c.emails) {
        const domain = emailDomain(e.address);
        expect(isFreeMailDomain(domain), `${c.id}: ${e.address}`).toBe(false);
        expect(allowed, `${c.id}: ${e.address} not on ${allowed.join("/")}`).toContain(domain);
        expect(e.address).toBe(e.address.toLowerCase());
      }
    }
  });

  it("every entry with emails cites the official page it was published on", () => {
    for (const c of COMPLAINT_CONTACTS) {
      if (c.emails.length === 0) continue;
      expect(c.sourcePageUrl, `${c.id} lists emails without a source page`).toBeTruthy();
      // The source must be the institution's own site (or a subdomain of it)
      // or the sector regulator's official site — never a third party.
      const host = new URL(c.sourcePageUrl!).hostname.replace(/^www\./, "");
      const regulatorHosts: Record<string, string[]> = {
        pensions: ["pencom.gov.ng", "arm.com.ng"],
        investing: ["sec.gov.ng", "ngxgroup.com"],
      };
      const ok =
        host === c.officialDomain ||
        host.endsWith(`.${c.officialDomain}`) ||
        (c.additionalEmailDomains ?? []).some((d) => host === d || host.endsWith(`.${d}`)) ||
        (regulatorHosts[c.sector] ?? []).some((d) => host === d || host.endsWith(`.${d}`)) ||
        // Coronation Registrars publishes on the group's coronation.ng domain.
        (c.id === "coronation-registrars" && host.endsWith("coronation.ng")) ||
        // Stanbic IBTC Bank publishes on its stanbicibtcbank.com host.
        (c.id === "stanbic-ibtc-bank" && host.endsWith("stanbicibtcbank.com")) ||
        // NELFUND's own site is a script-driven app that does not expose its
        // mailbox to reading tools; the entry is listed (unverified) from
        // NELFUND's own official statement published by the NUC.
        (c.id === "nelfund" && host === "nuc.edu.ng") ||
        // BEDC publishes its policy on its policies.* subdomain host.
        host.endsWith("beninelectric.com");
      expect(ok, `${c.id}: source ${host} is not the institution's own site`).toBe(true);
    }
  });

  it("coverage: all 11 DisCos, all 4 telcos, and every sector is populated", () => {
    expect(contactsBySector("discos")).toHaveLength(11);
    expect(contactsBySector("telcos")).toHaveLength(4);
    for (const s of CONTACT_SECTORS) {
      expect(contactsBySector(s.key).length, s.key).toBeGreaterThan(0);
    }
  });

  it("every sector has an escalation chain, and its regulator entry exists", () => {
    for (const s of CONTACT_SECTORS) {
      const chain = ESCALATION_CHAINS.find((c) => c.sector === s.key);
      expect(chain, s.key).toBeTruthy();
      if (chain!.regulatorContactId) expect(contactById(chain!.regulatorContactId), chain!.regulatorContactId).toBeTruthy();
    }
  });

  it("genuine_verified is impossible without corroboration or with a domain mismatch", () => {
    const base = COMPLAINT_CONTACTS[0];
    const noCorrob: ComplaintContact = { ...base, verdict: "genuine_verified", corroboratingSource: null };
    expect(getContactVerification(noCorrob).verdict).toBe("unverified");
    const mismatch: ComplaintContact = {
      ...base,
      verdict: "genuine_verified",
      corroboratingSource: { publisher: "X", label: "Y", url: "https://example.com" },
      emails: [{ address: "help@some-other-domain.example", label: "x" }],
    };
    const v = getContactVerification(mismatch);
    expect(v.domainMismatch).toBe(true);
    expect(v.verdict).toBe("unverified");
  });

  it("letter-tool lookup resolves every pick-list bank/DisCo/telco that has an entry", () => {
    for (const group of ["banks", "discos", "telcos"] as const) {
      for (const name of INSTITUTION_GROUPS[group]) {
        const found = contactByInstitutionName(name);
        // PalmPay is a known honest gap (entry exists, no contacts yet).
        expect(found, `${group}: ${name}`).toBeTruthy();
      }
    }
    expect(contactByInstitutionName("Guaranty Trust Bank (GTBank)")?.id).toBe("gtbank");
    expect(contactByInstitutionName("First City Monument Bank (FCMB)")?.id).toBe("fcmb");
    expect(contactByInstitutionName("United Bank for Africa (UBA)")?.id).toBe("uba");
    expect(contactByInstitutionName("Ikeja Electric (IE)")?.id).toBe("ikeja-electric");
    expect(contactByInstitutionName("Unity Bank")?.id).toBe("providusunity-bank");
    expect(contactByInstitutionName("Titan Trust Bank")?.id).toBe("union-bank");
    expect(contactByInstitutionName("A Bank That Does Not Exist")).toBeNull();
    expect(contactByInstitutionName("")).toBeNull();
  });

  it("registrar mappings are few, officially sourced, and resolve to entries where claimed", () => {
    for (const m of REGISTRAR_MAPPINGS) {
      expect(m.sourceUrl).toMatch(/^https:\/\//);
      if (m.registrarContactId) expect(contactById(m.registrarContactId), m.company).toBeTruthy();
    }
  });

  it("genuine_verified only where Sule's corroboration pass recorded a second official source (2026-12-03)", () => {
    let verified = 0;
    for (const c of COMPLAINT_CONTACTS) {
      const v = getContactVerification(c);
      if (v.verdict === "genuine_verified") {
        verified += 1;
        // The guard's conditions, asserted on the raw data too: a recorded
        // corroborating official source and no email-domain mismatch.
        expect(c.corroboratingSource, c.id).toBeTruthy();
        expect(c.corroboratingSource!.url, c.id).toMatch(/^https?:\/\//);
        expect(v.domainMismatch, c.id).toBe(false);
        expect(c.emails.length, `${c.id} verified with no email`).toBeGreaterThan(0);
      }
    }
    // Sule pass 2026-12-03: 46 of 65 entries corroborated; the rest stay
    // honestly unverified (single-source, partial, or no-email gaps).
    // 2026-12-04: a 66th entry (NAFDAC phones, from its own homepage) was
    // added unverified — the corroborated count is unchanged.
    // 2026-12-04 (newer-categories round): 15 entries added — PTAD,
    // SERVICOM, BOI, NDE, NEPC, LSETF, MFA and Lagos State Judiciary
    // corroborated (+8 verified); NELFUND, the scholarship department,
    // ITF, OHCSF, OAGF, NECO and JAMB listed unverified from single
    // official sources. Totals: 81 entries, 54 verified.
    expect(verified).toBe(54);
    expect(COMPLAINT_CONTACTS.length).toBe(81);
    for (const id of ["nrs", "cac", "nis", "nimc"]) {
      expect(contactById(id), id).toBeTruthy();
    }
    expect(getContactVerification(contactById("nimc")!).verdict).toBe("unverified");
    expect(getContactVerification(contactById("first-bank")!).verdict).toBe("unverified");
  });
});
