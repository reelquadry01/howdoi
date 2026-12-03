import { guideBySlug } from "@/lib/data"; import { redactSensitive, rateLimit } from "@/lib/redact"; import { appendRecord, apiError } from "@/lib/store";
const TYPES = ["helpful", "not_helpful", "outdated", "broken_link", "wrong_jurisdiction"];
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(`feedback:${ip}`)) return apiError(429, "rate_limited", "Too many submissions. Please wait a minute and try again.");
  let body: { guideSlug?: string; type?: string; message?: string };
  try { body = await req.json(); } catch { return apiError(400, "invalid_json", "Request body must be JSON."); }
  if (!body.guideSlug || !guideBySlug(body.guideSlug)) return apiError(400, "unknown_guide", "Choose a guide first.", { guideSlug: "Unknown guide" });
  if (!body.type || !TYPES.includes(body.type)) return apiError(400, "invalid_type", "Choose a feedback type.", { type: "Invalid feedback type" });
  const message = String(body.message ?? "").slice(0, 1000);
  const { text, redactions } = redactSensitive(message); // raw sensitive values are never stored or logged
  appendRecord("feedback", { guideSlug: body.guideSlug, type: body.type, message: text, redactionsApplied: redactions, moderationStatus: "queued" });
  return Response.json({ data: { accepted: true } }, { status: 201 });
}
