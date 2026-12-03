"use client";
import { useState } from "react"; import { useRouter } from "next/navigation";
export default function AdminLogin() {
  const [password, setPassword] = useState(""); const [status, setStatus] = useState(""); const router = useRouter();
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setStatus("Checking…");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password }) }).catch(() => null);
    if (res?.ok) { setStatus("Logged in."); router.push("/admin"); router.refresh(); } else { const j = await res?.json().catch(() => null); setStatus(j?.error?.message ?? "Login failed."); } };
  return (<div className="reading"><h1 className="font-serif text-3xl font-bold">Admin sign in</h1>
  <p className="mt-2 rounded-md bg-amber-bg p-4 text-[0.95rem]"><strong>Staging only.</strong> This local build uses a single environment password. Production must use managed authentication with MFA — do not reuse this setup publicly.</p>
  <form onSubmit={submit} className="mt-5 space-y-4">
    <div><label htmlFor="al-pw" className="font-medium">Admin password</label>
    <input id="al-pw" type="password" autoComplete="current-password" required className="touch mt-1 w-full rounded-md border border-line bg-white p-3" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
    <p className="text-sm text-ink-soft">Your role is assigned by the server (ADMIN_ROLE), never chosen on this form — a session can no longer grant itself publishing rights. In production the role comes from the identity provider.</p>
    <button className="touch rounded-md bg-pine px-5 font-semibold text-white" type="submit">Sign in</button>
    <p role="status" aria-live="polite">{status}</p></form></div>);
}
