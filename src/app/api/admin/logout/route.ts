import { cookies } from "next/headers";
export async function POST() { (await cookies()).delete("howdoi_admin"); return Response.json({ data: { loggedOut: true } }); }
