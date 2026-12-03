import type { MetadataRoute } from "next"; import { publishedGuides, CATEGORIES, LIFE_EVENTS } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const statics = ["", "/topics", "/life-events", "/tools", "/official-links", "/about", "/methodology", "/corrections", "/privacy", "/terms", "/accessibility"].map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const }));
  return [...statics,
    ...publishedGuides().map((g) => ({ url: `${base}/guides/${g.slug}`, changeFrequency: "weekly" as const })),
    ...CATEGORIES.map((c) => ({ url: `${base}/topics/${c.slug}`, changeFrequency: "weekly" as const })),
    ...LIFE_EVENTS.map((e) => ({ url: `${base}/life-events/${e.slug}`, changeFrequency: "weekly" as const }))];
}
