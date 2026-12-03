import { cookies } from "next/headers"; import { redirect } from "next/navigation"; import Link from "next/link";
import { verifySession, can, ROLE_PERMISSIONS } from "@/lib/auth"; import { GUIDES, SOURCES } from "@/lib/data"; import { evaluatePublication } from "@/lib/evidence";
export const dynamic = "force-dynamic";
export default async function AdminPage() {
  const session = verifySession((await cookies()).get("howdoi_admin")?.value);
  if (!session) redirect("/admin/login");
  const testGuide = GUIDES.find((g) => g.slug === "failed-bank-transfer")!;
  const gate = evaluatePublication({ title: testGuide.title, jurisdictionCode: testGuide.jurisdictionCode, riskTier: testGuide.riskTier, author: testGuide.author, reviewer: testGuide.reviewer, claims: testGuide.claims.map((c) => ({ id: c.id, evidenceStatus: c.evidenceStatus, hasApprovedEvidence: false })), criticalLinksOk: true, sourceConflictsUnresolved: false, reviewDueAt: testGuide.reviewDueAt });
  return (<div><h1 className="font-serif text-3xl font-bold">Editorial admin</h1>
  <p className="mt-2">Signed in with role <strong>{session.role}</strong>. Permissions: {ROLE_PERMISSIONS[session.role].join(", ") || "none"}. {can(session.role, "publish") ? "You may publish — but only through the evidence gate." : "Your role cannot publish."}</p>
  <section aria-labelledby="q-h" className="mt-8"><h2 id="q-h" className="font-serif text-2xl font-bold">Real queue counts</h2>
  <ul className="mt-3 grid gap-3 sm:grid-cols-3">
    <li className="rounded-md border border-line bg-white p-4"><span className="block text-3xl font-bold">{GUIDES.filter((g) => g.status === "published-test").length}</span>Published test guides</li>
    <li className="rounded-md border border-line bg-white p-4"><span className="block text-3xl font-bold">{GUIDES.filter((g) => g.status !== "published-test").length}</span>Preview/draft fixtures (never public)</li>
    <li className="rounded-md border border-line bg-white p-4"><span className="block text-3xl font-bold">{SOURCES.filter((s) => s.verificationStatus === "needs_review").length}</span>Sources needing review</li></ul></section>
  <section aria-labelledby="g-h" className="mt-8"><h2 id="g-h" className="font-serif text-2xl font-bold">Publication gate — test guide</h2>
  <p className="mt-2">“{testGuide.title}” evaluated now: <strong>{gate.ok ? "PASS" : "BLOCKED"}</strong></p>
  {gate.reasons.length ? <ul className="mt-2 list-disc pl-6">{gate.reasons.map((r) => <li key={r}><code>{r}</code></li>)}</ul> : null}
  <p className="mt-2 text-ink-soft">This is correct behaviour: its claims are still needs_review with no approved evidence and no reviewer, so it cannot pass the production gate. It is visible publicly only as a clearly labelled test fixture. There is no force-publish control on this page or in the API.</p></section>
  <section aria-labelledby="s-h" className="mt-8"><h2 id="s-h" className="font-serif text-2xl font-bold">Source registry</h2>
  <ul className="mt-3 space-y-2">{SOURCES.map((s) => <li key={s.registryCode} className="rounded-md border border-line bg-white p-3 text-[0.95rem]"><strong>{s.registryCode}</strong> — {s.publisher} · {s.domain} · status: {s.verificationStatus}</li>)}</ul></section>
  <p className="mt-8"><Link className="underline font-semibold" href="/">Back to public site</Link></p></div>);
}
