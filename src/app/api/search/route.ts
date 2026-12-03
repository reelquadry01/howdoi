import { searchGuides } from "@/lib/search"; import { apiError } from "@/lib/store";
export async function GET(req: Request) {
  const u = new URL(req.url); const q = (u.searchParams.get("q") ?? "").slice(0, 200);
  if (!q) return apiError(400, "missing_query", "Provide a search query in q.");
  const results = searchGuides(q, { category: u.searchParams.get("category") ?? undefined, state: u.searchParams.get("state") ?? undefined });
  return Response.json({ data: results.map((r) => ({ slug: r.guide.slug, title: r.guide.title, summary: r.guide.summary, jurisdiction: r.guide.jurisdiction, score: r.score, reason: r.reason, status: r.guide.status })) });
}
