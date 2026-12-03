import { redactSensitive, rateLimit } from "@/lib/redact"; import { appendRecord, apiError } from "@/lib/store";
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(`requests:${ip}`)) return apiError(429, "rate_limited", "Too many submissions. Please wait a minute and try again.");
  let body: { topic?: string; state?: string };
  try { body = await req.json(); } catch { return apiError(400, "invalid_json", "Request body must be JSON."); }
  const topic = String(body.topic ?? "").trim();
  if (topic.length < 5 || topic.length > 500) return apiError(400, "invalid_topic", "Describe the task in 5–500 characters.", { topic: "5–500 characters required" });
  const { text, redactions } = redactSensitive(topic);
  appendRecord("guide-requests", { topic: text, state: String(body.state ?? "Nationwide (federal)").slice(0, 60), redactionsApplied: redactions, moderationStatus: "queued" });
  return Response.json({ data: { accepted: true } }, { status: 201 });
}
