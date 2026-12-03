import { guideBySlug } from "@/lib/data"; import { apiError } from "@/lib/store";
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = guideBySlug(slug);
  // Draft/preview/withdrawn content is never exposed publicly, even by guessing a slug.
  if (!g || g.status !== "published-test") return apiError(404, "guide_not_found", "No published guide exists with that address.");
  return Response.json({ data: { slug: g.slug, title: g.title, summary: g.summary, version: g.version, jurisdiction: g.jurisdiction, status: g.status, costOfficial: g.costOfficial, durationText: g.durationText, humanReviewedAt: g.humanReviewedAt, steps: g.steps } }, { headers: { ETag: `"${g.slug}-v${g.version}"`, "Cache-Control": "public, max-age=300" } });
}
