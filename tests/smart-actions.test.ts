import {describe,it,expect} from "vitest";
import {detectIssue,evidenceItems,calendarReminder} from "@/lib/smart-actions";
describe("smart actions",()=>{
 it("understands common Nigerian phrases",()=>{expect(detectIssue("my bank debit me but person no see money")[0]?.issue).toBe("transfer");expect(detectIssue("NEPA estimated bill")[0]?.issue).toBe("electricity");expect(detectIssue("landlord withheld rent deposit")[0]?.issue).toBe("rent");});
 it("prioritises fraud and does not guess unknown issues",()=>{expect(detectIssue("unauthorised debit transfer failed")[0]?.issue).toBe("fraud");expect(detectIssue("hello")).toEqual([]);});
 it("offers issue-specific evidence without asking for values",()=>expect(evidenceItems("transfer")).toContain("Transaction receipt or debit alert"));
 it("exports a generic all-day calendar event with exclusive end",()=>{const r=calendarReminder("2026-12-31","case-1",new Date("2026-12-01T12:00:00Z"));expect(r).toContain("DTSTART;VALUE=DATE:20261231");expect(r).toContain("DTEND;VALUE=DATE:20270101");expect(r).toContain("DTSTAMP:20261201T120000Z");expect(calendarReminder("2026-02-30","case-1")).toBeNull();expect(calendarReminder("2026-12-01","x\nSUMMARY:injected")).toBeNull();});
});
