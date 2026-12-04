// Minimal Word-compatible Rich Text Format. No upload, external library or macros.
export function letterRtf(text:string):string {
 const escaped = text.replace(/\\/g,"\\\\").replace(/{/g,"\\{").replace(/}/g,"\\}").replace(/\r\n|\r|\n/g,"\\par\n").replace(/[^\x00-\x7f]/g,c=>"\\u"+(c.charCodeAt(0)>32767?c.charCodeAt(0)-65536:c.charCodeAt(0))+"?");
 return "{\\rtf1\\ansi\\uc1\\deff0{\\fonttbl{\\f0 Times New Roman;}}\\f0\\fs24\\margl1440\\margr1440\\margt1440\\margb1440\n"+escaped+"}";
}
