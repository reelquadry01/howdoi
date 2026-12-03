import { cookies } from "next/headers"; import { verifySession, can } from "@/lib/auth"; import { evaluatePublication, type PublishCandidate } from "@/lib/evidence"; import { apiError } from "@/lib/store";
// Publication endpoint: session + publisher role required, then the evidence gate runs. There is NO force-publish path.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = verifySession((await cookies()).get("howdoi_admin")?.value);
  if (!session) return apiError(401, "unauthenticated", "Admin login required.");
  if (!can(session.role, "publish")) return apiError(403, "forbidden", "Your role cannot publish.");
  const { id } = await params;
  let candidate: PublishCandidate; try { candidate = await req.json(); } catch { return apiError(400, "invalid_json", "Send the version's publication candidate as JSON."); }
  const gate = evaluatePublication(candidate);
  if (!gate.ok) return Response.json({ error: { code: "publication_gate_failed", message: "Publication was rejected by the evidence gate.", requestId: `req_${id}`, reasons: gate.reasons } }, { status: 409 });
  // Local slice: no DB write yet (Postgres cutover planned, ADR-002). Report truthfully what happened.
  return Response.json({ data: { versionId: id, gate: "passed", persisted: false, note: "Gate passed. Persistence activates with the Postgres data layer; nothing was published by this local call." } });
}
