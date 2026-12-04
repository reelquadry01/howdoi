import {describe,it,expect} from "vitest";
import {requirementRecords,calendarDays,addCalendarDays} from "@/lib/preparation-tools";
import {GUIDES,SOURCES} from "@/lib/data";
import {letterRtf} from "@/lib/letter-export";
describe("preparation tools",()=>{
 it("uses only requirements with matching evidence",()=>{const records=requirementRecords(GUIDES,SOURCES);expect(records.length).toBeGreaterThan(0);expect(records.every(r=>r.groups.every(g=>g.items.every(i=>i.sources.length>0)))).toBe(true);});
 it("handles leap years and invalid dates",()=>{expect(addCalendarDays("2028-02-28",1)).toBe("2028-02-29");expect(calendarDays("2026-12-01","2026-12-04")).toBe(3);expect(addCalendarDays("2026-02-30",1)).toBeNull();expect(addCalendarDays("2026-01-01",1.5)).toBeNull();});
 it("escapes RTF syntax and preserves the naira character",()=>{const r=letterRtf("₦50 {test}\nNext");expect(r.startsWith("{\\rtf1")).toBe(true);expect(r).toContain("\\u8358?");expect(r).toContain("\\{test\\}");expect(r).toContain("\\par");});
});
