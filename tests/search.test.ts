import { describe, it, expect } from "vitest"; import { searchGuides, expandQuery } from "@/lib/search";
describe("search", () => {
  it("finds failed transfer from Pidgin phrasing", () => { expect(searchGuides("bank debited me but person no see money")[0]?.guide.slug).toBe("failed-bank-transfer"); });
  it("finds it from 'failed transfer'", () => { expect(searchGuides("failed transfer")[0]?.guide.slug).toBe("failed-bank-transfer"); });
  it("finds it from 'money hanging'", () => { expect(searchGuides("money hanging")[0]?.guide.slug).toBe("failed-bank-transfer"); });
  it("tolerates misspelling 'faild transfar'", () => { expect(searchGuides("faild transfar").length).toBeGreaterThan(0); });
  it("expands NEPA synonym to electricity", () => { expect(expandQuery("NEPA bill").join(" ")).toContain("electricity"); });
  it("returns honest empty for unsupported topic", () => { expect(searchGuides("how to get a free scholarship to canada with full funding xyz")).toEqual([]); });
  it("never returns preview/draft guides", () => { expect(searchGuides("nin correction").every((r) => (r.guide.status === "published-test" || r.guide.status === "service-guide"))).toBe(true); });
  it("state filter keeps nationwide guides", () => { expect(searchGuides("failed transfer", { state: "Lagos" }).length).toBeGreaterThan(0); });
});
