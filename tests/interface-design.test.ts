import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
const css=readFileSync("src/app/globals.css","utf8");
function token(name:string){const match=css.match(new RegExp("--color-"+name+":\\s*(#[0-9a-fA-F]{6})"));if(!match)throw Error(name);return match[1];}
function luminance(hex:string){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);}
function contrast(a:string,b:string){const v=[luminance(a),luminance(b)].sort((x,y)=>y-x);return (v[0]+.05)/(v[1]+.05);}
describe("shared interface design",()=>{
 it("binds actual next/font variables",()=>{for(const name of ["libre","newsreader","courier"])expect(css).toContain("var(--font-"+name);});
 it("uses readable token pairs",()=>{for(const [a,b] of [["ink","paper"],["ink-soft","paper"],["pine","paper"],["amber-warn","amber-bg"],["danger","danger-bg"],["pine-dark","mint-soft"]])expect(contrast(token(a),token(b)),a+"/"+b).toBeGreaterThanOrEqual(4.5);expect(contrast(token("control"),"#ffffff")).toBeGreaterThanOrEqual(3);expect(contrast("#ffffff",token("pine"))).toBeGreaterThanOrEqual(4.5);});
 it("uses shared tool page styles",()=>{for(const slug of ["complaint-centre","smart-assist","official-fees","institution-finder","document-checklist","deadline-calculator"])expect(readFileSync("src/app/tools/"+slug+"/page.tsx","utf8")).toContain("ui-page-title");});
});
