import { describe, expect, it } from "vitest";
import { STATE_REGISTRY, STATES, stateByCode, statesInWave } from "@/lib/data";

const ALL_36 = ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara"];

describe("all-states registry (36 states + FCT)", () => {
  it("has exactly 37 entries: every state plus FCT, none missing, none extra", () => {
    expect(STATE_REGISTRY).toHaveLength(37);
    const names = STATE_REGISTRY.map((s) => s.name);
    for (const s of ALL_36) expect(names).toContain(s);
    expect(names).toContain("FCT — Abuja");
  });
  it("codes are unique and NG-prefixed; visitor STATES list covers the same states", () => {
    const codes = STATE_REGISTRY.map((s) => s.code);
    expect(new Set(codes).size).toBe(37);
    for (const c of codes) expect(c).toMatch(/^NG-[A-Z]{2}$/);
    for (const s of ALL_36) expect(STATES).toContain(s);
    expect(STATES.some((s) => s.includes("FCT"))).toBe(true);
  });
  it("Lagos is wave 1 and the only state in progress; every state belongs to exactly one wave 1-6", () => {
    expect(stateByCode("NG-LA")?.wave).toBe(1);
    expect(statesInWave(1).map((s) => s.code)).toEqual(["NG-LA"]);
    expect(STATE_REGISTRY.filter((s) => s.coverage === "in_progress").map((s) => s.code)).toEqual(["NG-LA"]);
    const waved = [1, 2, 3, 4, 5, 6].flatMap((w) => statesInWave(w).map((s) => s.code));
    expect(new Set(waved).size).toBe(37);
  });
  it("no state borrows facts: unverified slots carry no invented name or URL", () => {
    for (const s of STATE_REGISTRY) {
      expect(s.slots.length).toBeGreaterThanOrEqual(5);
      for (const slot of s.slots) {
        if (slot.status === "needs_review") {
          expect(slot.institutionName).toBeNull();
          expect(slot.url).toBeNull();
          expect(slot.sourceCode).toBeNull();
        } else {
          // a filled slot must point back at a real registry source code
          expect(slot.sourceCode).toMatch(/^NG-/);
          expect(slot.institutionName).toBeTruthy();
        }
      }
    }
  });
  it("regions are the six geopolitical zones", () => {
    const regions = new Set(STATE_REGISTRY.map((s) => s.region));
    expect(regions).toEqual(new Set(["North Central", "North East", "North West", "South East", "South South", "South West"]));
  });
});
