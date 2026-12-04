import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {searchSite} from "@/lib/search";
const read=(p:string)=>readFileSync(p,"utf8");
describe("performance safeguards",()=>{
 it("preserves ranking in autocomplete while skipping full answer and correction",()=>{for(const q of ["my money hang","nin correction","gtbank","electricity bill","unknown word"]){const full=searchSite(q),quick=searchSite(q,{autocomplete:true});expect(quick.guides).toEqual(full.guides);expect(quick.draftGuides).toEqual(full.draftGuides);expect(quick.tools).toEqual(full.tools);expect(quick.contacts).toEqual(full.contacts);expect(quick.sources).toEqual(full.sources);expect(quick.quickAnswer).toBeNull();expect(quick.suggestion).toBeNull();}});
 it("loads suggestions only on demand and limits prefetch",()=>{const s=read("src/components/search-box.tsx");expect(s).toContain('await import("@/lib/search")');expect(s).toContain("window.clearTimeout(timer)");expect(s).toContain("prefetch={false}");});
 it("limits service worker interception and uses immutable caching only for hashed assets",()=>{expect(read("public/sw.js")).toContain('e.request.mode!=="navigate"');expect(read("public/_headers")).toContain("/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable");});
 it("keeps the site-wide service worker registration separate from heavy tool modules",()=>expect(read("src/app/layout.tsx")).toContain('from "@/components/sw-register"'));
});
