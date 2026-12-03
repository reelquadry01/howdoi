import { assertSafeUrl, contentHash, diffContent, normaliseContent, MAX_FETCH_BYTES, FETCH_TIMEOUT_MS } from "./guard";
// Scheduled worker entry (run by cron in staging; not enabled by default — see README).
// Fetches ONLY registry-approved URLs passed by an admin/worker job, enqueues a review task on change.
// It NEVER updates humanReviewedAt and NEVER edits published content.
export async function checkSource(url: string, previousText: string | null): Promise<{ status: string; hash: string; diff?: ReturnType<typeof diffContent>; enqueueReview: boolean }> {
  const safe = assertSafeUrl(url);
  const res = await fetch(safe, { redirect: "manual", signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (res.status >= 300 && res.status < 400) { const loc = res.headers.get("location"); if (loc) assertSafeUrl(new URL(loc, safe).toString()); throw new Error("redirect_requires_review"); }
  if (!res.ok) return { status: `http_${res.status}`, hash: "", enqueueReview: true };
  const buf = await res.arrayBuffer(); if (buf.byteLength > MAX_FETCH_BYTES) throw new Error("response_too_large");
  const text = normaliseContent(Buffer.from(buf).toString("utf8"));
  const hash = contentHash(text);
  if (previousText === null) return { status: "retrieved", hash, enqueueReview: false };
  const diff = diffContent(previousText, text);
  return { status: diff.changed ? "changed" : "unchanged", hash, diff, enqueueReview: diff.changed };
}
