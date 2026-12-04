import { describe,expect,it } from "vitest";
import { actionPlan,parseCases,dueForFollowUp,feeRecords,validDate,ISSUES,type ComplaintCase } from "@/lib/problem-tools";
import { GUIDES,SOURCES } from "@/lib/data";
import { TOOL_CATALOG } from "@/lib/site";
describe("problem solving tools",()=>{
 it("keeps urgent fraud action first and avoids applying Lagos tenancy guidance elsewhere",()=>{expect(actionPlan("fraud",false,"").urgent).toBe(true);expect(actionPlan("rent",true,"Kano").guide).toBe("");expect(actionPlan("rent",false,"Lagos").guide).toBe("lagos-tenancy-dispute-mediation");});
 it("only routes to existing guides or leaves the route empty",()=>{for(const i of ISSUES){const p=actionPlan(i.id,false,"Lagos");if(p.guide)expect(GUIDES.some(g=>g.slug===p.guide)).toBe(true);}});
 it("handles damaged local case data and respects chosen follow-up dates",()=>{const c:ComplaintCase={id:"1",issue:"transfer",institution:"access-bank",stage:"submitted",opened:"2026-12-01",updated:"2026-12-01",followUp:"2026-12-04",hasReference:true};expect(parseCases(JSON.stringify([c,{issue:"invalid"}]))).toEqual([c]);expect(parseCases("invalid")).toEqual([]);expect(dueForFollowUp(c,"2026-12-04")).toBe(true);expect(dueForFollowUp({...c,stage:"resolved"},"2026-12-04")).toBe(false);expect(validDate("2026-02-30")).toBe(false);});
 it("does not declare conflicting or absent fees confirmed",()=>{const r=feeRecords(GUIDES,SOURCES);expect(r.find(g=>g.slug==="correct-your-nin-details")?.status).toBe("conflict");expect(r.find(g=>g.slug==="failed-bank-transfer")?.status).toBe("unknown");expect(r.every(g=>g.status!=="source-reported"||g.evidence.some(e=>e.url))).toBe(true);});
 it("makes all new tools discoverable in the catalogue",()=>{for(const slug of ["smart-assist","complaint-centre","official-fees","institution-finder"])expect(TOOL_CATALOG.some(t=>t.href==="/tools/"+slug)).toBe(true);});
});
