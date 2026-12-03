import { describe, it, expect } from "vitest";
import { GUIDES, LIFE_EVENTS, GLOSSARY_TERMS, guideBySlug, guideAudiences, guidesForAudience } from "@/lib/data";

const NEW_SLUGS = [
  "nigeria-visa-and-entry-basics",
  "arriving-at-a-nigerian-international-airport",
  "getting-a-nigerian-sim-as-a-visitor",
  "money-in-nigeria-for-visitors",
  "getting-around-nigerian-cities",
  "doing-business-in-nigeria-as-a-foreigner",
  "staying-safe-and-who-to-call-in-nigeria",
];

describe("New to Nigeria collection — audience tagging", () => {
  it("audience tags exist and default to resident", () => {
    const tagged = GUIDES.filter((g) => g.audiences);
    expect(tagged.length).toBeGreaterThanOrEqual(NEW_SLUGS.length);
    for (const g of GUIDES) expect(guideAudiences(g).length).toBeGreaterThan(0);
    for (const g of tagged) for (const t of g.audiences!) expect(["resident", "diaspora", "visitor"]).toContain(t);
  });
  it("every New to Nigeria guide is tagged visitor and stays a draft behind the gate", () => {
    for (const slug of NEW_SLUGS) {
      const g = guideBySlug(slug);
      expect(g, slug).toBeTruthy();
      expect(guideAudiences(g!), slug).toContain("visitor");
      expect(g!.status).toBe("draft");
      expect(g!.humanReviewedAt).toBeNull();
      expect(g!.categorySlug).toBe("visiting-nigeria");
    }
  });
  it("the life event cross-links existing guides instead of duplicating them", () => {
    const ev = LIFE_EVENTS.find((e) => e.slug === "new-to-nigeria");
    expect(ev).toBeTruthy();
    for (const slug of [...NEW_SLUGS, "receive-money-from-abroad", "emergency-numbers-in-nigeria"]) {
      expect(ev!.guideSlugs, slug).toContain(slug);
      expect(guideBySlug(slug), slug).toBeTruthy();
    }
    // no duplicate guide was created for the cross-linked topics
    expect(GUIDES.filter((g) => g.slug === "receive-money-from-abroad").length).toBe(1);
  });
  it("visitor surfacing works through the tag, not copies", () => {
    const visitor = guidesForAudience("visitor").map((g) => g.slug);
    for (const slug of NEW_SLUGS) expect(visitor).toContain(slug);
    expect(visitor).toContain("receive-money-from-abroad");
  });
  it("glossary is editorial-sized and clearly informal", () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(24);
    const terms = GLOSSARY_TERMS.map((t) => t.term);
    for (const t of ["wahala", "NEPA", "I dey come", "POS", "danfo", "go-slow"]) expect(terms).toContain(t);
    for (const t of GLOSSARY_TERMS) { expect(t.meaning.length).toBeGreaterThan(10); expect(t.example.length).toBeGreaterThan(5); }
  });
  it("visitor money guide states no exchange-rate figure", () => {
    const g = guideBySlug("money-in-nigeria-for-visitors")!;
    const text = JSON.stringify(g);
    expect(text).not.toMatch(/₦1,?\d{3} (to|per) (the )?(dollar|pound|euro)/i);
    expect(g.summary).toContain("no exchange-rate figures");
  });
});
