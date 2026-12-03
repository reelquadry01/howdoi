import { appendFileSync, mkdirSync } from "fs"; import path from "path";
// Local file store for feedback/guide-requests (gitignored data/). Production: Postgres tables feedback/guide_requests.
export function appendRecord(kind: "feedback" | "guide-requests", record: Record<string, unknown>): void {
  const dir = path.join(process.cwd(), "data"); mkdirSync(dir, { recursive: true });
  appendFileSync(path.join(dir, `${kind}.jsonl`), JSON.stringify({ ...record, storedAt: new Date().toISOString() }) + "\n", "utf8");
}
export function apiError(status: number, code: string, message: string, fieldErrors?: Record<string, string>) {
  return Response.json({ error: { code, message, requestId: `req_${Math.random().toString(36).slice(2, 10)}`, ...(fieldErrors ? { fieldErrors } : {}) } }, { status });
}
