import {describe,it,expect} from "vitest";
import {calculate,CALCULATORS} from "@/lib/everyday-calculators";
import {TOOL_CATALOG} from "@/lib/site";
const run=(slug:string,x:Record<string,number>)=>calculate(slug,Object.fromEntries(Object.entries(x).map(([k,v])=>[k,String(v)])));
describe("everyday calculators",()=>{
 it("includes every tool in the catalogue",()=>{for(const c of CALCULATORS)expect(TOOL_CATALOG.some(t=>t.href==="/tools/"+c.slug)).toBe(true);});
 it("computes a budget deficit",()=>expect(run("budget-calculator",{income:100,essentials:60,other:30,saving:20})?.[1].value).toBe(-10));
 it("includes refundable deposits in cash needed",()=>expect(run("rent-calculator",{rent:500000,fees:50000,deposit:25000,moving:25000,months:6})?.[1].value).toBe(100000));
 it("compares full instalment cost",()=>expect(run("instalment-calculator",{cash:100,deposit:20,payment:25,count:4,fees:5})?.[1].value).toBe(25));
 it("uses watts, hours, days and input tariff",()=>expect(run("electricity-calculator",{watts:1000,quantity:2,hours:3,days:10,tariff:200})?.[1].value).toBe(12000));
 it("adds data buffer",()=>expect(run("data-usage-calculator",{video:1,videoRate:2,other:1,days:10,buffer:20})?.[2].value).toBe(36));
 it("compares unit price",()=>expect(run("unit-price-calculator",{aPrice:100,aSize:2,bPrice:120,bSize:3})?.[2].value).toBe(10));
 it("splits expenses",()=>expect(run("split-expense-calculator",{total:1000,people:4,paid:100})?.[1].value).toBe(150));
 it("rejects missing, invalid or impossible inputs",()=>{expect(calculate("rent-calculator",{})).toBeNull();expect(run("split-expense-calculator",{total:100,people:0,paid:0})).toBeNull();expect(run("electricity-calculator",{watts:100,quantity:1,hours:25,days:1,tariff:10})).toBeNull();});
});
