import type { MetadataRoute } from "next"; import { publishedGuides, CATEGORIES, LIFE_EVENTS } from "@/lib/data";
import { SERVICE_HUBS } from "@/lib/service-hubs";
import { CALCULATORS } from "@/lib/everyday-calculators";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const statics = ["", "/topics", "/life-events", "/tools", "/tools/dynamic-letter-studio", "/tools/affidavit", "/tools/smart-assist", "/tools/official-fees", "/tools/institution-finder", "/tools/document-checklist", "/tools/deadline-calculator", "/tools/evidence-checklist", "/official-links", "/complaint-contacts", "/codes", "/codes/networks", "/codes/banks", "/states", "/new-to-nigeria", "/about", "/support", "/methodology", "/corrections", "/privacy", "/terms", "/accessibility"].map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const }));
  return [...statics, {url:base+"/tools/service-hubs",changeFrequency:"weekly" as const}, ...SERVICE_HUBS.map(h=>({url:base+"/tools/service-hubs/"+h.slug,changeFrequency:"weekly" as const})),
    ...CALCULATORS.map(c=>({url:base+"/tools/"+c.slug,changeFrequency:"weekly" as const})),
    ...publishedGuides().filter((g) => g.status === "service-guide" || Boolean(g.humanReviewedAt && g.reviewer)).map((g) => ({ url: `${base}/guides/${g.slug}`, changeFrequency: "weekly" as const, ...(g.history.length ? { lastModified: new Date(g.history[g.history.length - 1].date) } : {}) })),
    ...CATEGORIES.map((c) => ({ url: `${base}/topics/${c.slug}`, changeFrequency: "weekly" as const })),
    ...LIFE_EVENTS.map((e) => ({ url: `${base}/life-events/${e.slug}`, changeFrequency: "weekly" as const }))];
}
