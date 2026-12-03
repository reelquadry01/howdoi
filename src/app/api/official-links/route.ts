import { SOURCES } from "@/lib/data";
export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").toLowerCase();
  const list = SOURCES.filter((s) => !q || `${s.publisher} ${s.title} ${s.domain}`.toLowerCase().includes(q));
  return Response.json({ data: list.map((s) => ({ registryCode: s.registryCode, publisher: s.publisher, title: s.title, url: s.url, domain: s.domain, verificationStatus: s.verificationStatus })) });
}
