import { guideBySlug, sourceByCode } from "@/lib/data"; import { apiError } from "@/lib/store";
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = guideBySlug(slug);
  if (!g || g.status !== "published-test") return apiError(404, "guide_not_found", "No published guide exists with that address.");
  const codes = [...new Set(g.claims.flatMap((c) => c.sourceCodes))];
  return Response.json({ data: codes.map((c) => sourceByCode(c)).filter(Boolean).map((s) => ({ registryCode: s!.registryCode, publisher: s!.publisher, title: s!.title, url: s!.url, domain: s!.domain, verificationStatus: s!.verificationStatus, retrievedAt: s!.retrievedAt, humanReviewedAt: s!.humanReviewedAt })) });
}
