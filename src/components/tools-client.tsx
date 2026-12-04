"use client";
import { useState } from "react";
import Link from "next/link";

import {
  checkLink, checkMessage, loanCost, savingsGoal, findRegistrar,
  type LinkCheckResult, type ScamCheckResult,
} from "@/lib/tools";
import { getContactVerification } from "@/lib/contacts";

function ToolPrivacyNote() {
  return <div translate="no" className="notranslate rounded-md border border-pine/40 bg-mint-soft p-4 text-[0.95rem]" role="note" aria-label="Privacy assurance"><strong>Private by design</strong><p className="mt-1">This tool processes inputs on your device. HowDoI does not receive or store your entries. Never enter your PIN, OTP, password or full card details.</p></div>;
}

const inputCls = "mt-1 w-full rounded-md border border-line bg-white p-3";
const btnCls = "touch mt-4 rounded-md bg-pine px-5 py-3 font-semibold text-white";
const naira = (n: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 2 }).format(n);

// ─── Check a link ─────────────────────────────────────────────────────────

export function CheckLinkTool() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<LinkCheckResult | null>(null);
  const submit = (e: React.FormEvent) => { e.preventDefault(); setResult(checkLink(value)); };
  return (
    <div>
      <ToolPrivacyNote />
      <form className="mt-5" onSubmit={submit}>
        <label htmlFor="cal-input" className="font-medium">Paste the link here</label>
        <p className="text-sm text-ink-soft">From an SMS, WhatsApp message or email. The check happens on this device — the link is not sent anywhere and is not stored.</p>
        <input id="cal-input" className={inputCls} value={value} onChange={(e) => setValue(e.target.value)} placeholder="e.g. https://www.cbn.gov.ng/…" autoComplete="off" inputMode="url" />
        <button type="submit" className={btnCls}>Check this link</button>
      </form>
      <div aria-live="polite">
        {result ? (
          <section className={`result-in mt-6 rounded-md border p-5 ${result.kind === "verified_match" ? "border-pine/40 bg-mint-soft" : result.kind === "unknown" || result.kind === "invalid" ? "border-line bg-white" : "border-amber-warn/40 bg-amber-bg"}`}>
            <h2 className="font-serif text-xl font-bold">{result.headline}</h2>
            {result.host ? <p className="mt-2">Address checked: <strong className="font-mono [overflow-wrap:anywhere]">{result.host}</strong></p> : null}
            {result.kind === "verified_match" && result.matchedDomain ? (
              <p className="mt-2 text-sm">Recognised domain in our registry{result.matchedDomain.lastCheckedAt ? ` — last checked ${result.matchedDomain.lastCheckedAt}` : ""}. This does not verify the specific page, redirects or its current safety. Open the institution’s website independently; do not enter banking secrets in a complaint form.</p>
            ) : null}
            {result.flags.length ? (
              <ul className="mt-3 list-disc space-y-2 pl-6">
                {result.flags.map((f) => <li key={f.slice(0, 32)}>{f}</li>)}
              </ul>
            ) : null}
            <p className="mt-3 text-sm font-medium">We cannot guarantee any link. If in doubt, do not tap it — type the address yourself, or open the institution&rsquo;s app or website the way you normally do.</p>
          </section>
        ) : null}
      </div>
      <section className="mt-8 rounded-md border border-pine/40 bg-mint-soft p-5" aria-labelledby="cal-confirm-h">
        <h2 id="cal-confirm-h" className="font-serif text-xl font-bold">How to confirm a link yourself</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6">
          <li><strong>Check the hostname, not the whole URL.</strong> For example, <span className="font-mono">www.cbn.gov.ng</span> matches <span className="font-mono">cbn.gov.ng</span> on a dot boundary, but <span className="font-mono">cbn.gov.ng.evil.com</span> does not. Check the address independently, including subdomains, and never trust a name appearing only in the path or query.</li>
          <li><strong>Compare it.</strong> Open the institution&rsquo;s main website yourself (type it, do not follow the message&rsquo;s link) and find the same page there.</li>
          <li><strong>Watch what it asks.</strong> If a page asks for your PIN, OTP or password, close it — it is a scam. Real complaint pages never ask for those.</li>
        </ol>
      </section>
    </div>
  );
}

// ─── Check a message ──────────────────────────────────────────────────────

export function CheckMessageTool() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<ScamCheckResult | null>(null);
  const submit = (e: React.FormEvent) => { e.preventDefault(); setResult(checkMessage(value)); };
  return (
    <div>
      <ToolPrivacyNote />
      <form className="mt-5" onSubmit={submit}>
        <label htmlFor="cam-input" className="font-medium">Paste the message here</label>
        <p className="text-sm text-ink-soft">The whole SMS, WhatsApp message or email text. The check happens on this device — the message is not sent anywhere and is not stored. You can remove your name or account details first if you prefer; the check still works.</p>
        <textarea id="cam-input" className={inputCls} rows={6} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Paste the suspicious message…" autoComplete="off" />
        <button type="submit" className={btnCls}>Check this message</button>
      </form>
      <div aria-live="polite">
        {result ? (
          <section className={`result-in mt-6 rounded-md border p-5 ${result.flags.length ? "border-amber-warn/40 bg-amber-bg" : "border-line bg-white"}`}>
            <h2 className="font-serif text-xl font-bold">{result.flags.length ? "Red flags found" : "No red flags found — still be careful"}</h2>
            <p className="mt-2">{result.headline}</p>
            {result.flags.length ? (
              <ul className="mt-4 space-y-4">
                {result.flags.map((f) => (
                  <li key={f.id}>
                    <p><strong>{f.found}</strong></p>
                    <p className="mt-1 text-ink-soft">{f.advice}</p>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mt-4 text-sm">If the message contains a link, run it through <Link className="font-semibold underline" href="/tools/check-a-link">Check a link</Link> as well.</p>
          </section>
        ) : null}
      </div>
    </div>
  );
}

// ─── Loan cost calculator ─────────────────────────────────────────────────

export function LoanCostTool() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [months, setMonths] = useState("");
  const [method, setMethod] = useState<"flat" | "reducing">("flat");
  const [error, setError] = useState("");
  const [result, setResult] = useState<ReturnType<typeof loanCost> | null>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    const P = Number(amount), r = Number(rate), n = Number(months);
    if (!P || P <= 0 || Number.isNaN(r) || r < 0 || !n || n <= 0) { setResult(null); setError("Enter the amount you want to borrow, the yearly interest rate, and how many months you will take to repay."); return; }
    setResult(loanCost(P, r, n, method));
  };
  return (
    <div>
      <ToolPrivacyNote />
      <p className="mt-3 rounded-md border border-line bg-white p-4 text-[0.95rem]"><strong>Education only.</strong> This calculator does simple maths to help you see what a loan really costs. It is <strong>not loan advice</strong>, and it does not include fees, insurance or penalties — always check your lender&rsquo;s own figures in writing before you agree to any loan.</p>
      <form className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={submit}>
        <div><label htmlFor="lc-amount" className="font-medium">Amount you want to borrow (₦)</label><input id="lc-amount" className={inputCls} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 100000" autoComplete="off" /></div>
        <div><label htmlFor="lc-rate" className="font-medium">Interest rate per year (%)</label><p className="text-sm text-ink-soft">If the lender quotes a monthly rate, multiply it by 12 — e.g. 5% per month is 60% per year.</p><input id="lc-rate" className={inputCls} inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="e.g. 60" autoComplete="off" /></div>
        <div><label htmlFor="lc-months" className="font-medium">Months to repay</label><input id="lc-months" className={inputCls} inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value)} placeholder="e.g. 6" autoComplete="off" /></div>
        <div>
          <label htmlFor="lc-method" className="font-medium">How is the interest charged?</label>
          <p className="text-sm text-ink-soft">Flat = interest on the full amount for the whole period (common with loan apps). Reducing balance = interest only on what you still owe (common with bank loans).</p>
          <select id="lc-method" className={inputCls} value={method} onChange={(e) => setMethod(e.target.value as "flat" | "reducing")}>
            <option value="flat">Flat rate</option>
            <option value="reducing">Reducing balance</option>
          </select>
        </div>
        <div className="sm:col-span-2"><button type="submit" className={btnCls}>Work it out</button></div>
      </form>
      {error ? <p className="mt-3 font-medium" role="alert">{error}</p> : null}
      <div aria-live="polite">
        {result ? (
          <section className="result-in mt-6 rounded-md border border-pine/40 bg-mint-soft p-5">
            <h2 className="font-serif text-xl font-bold">What this loan costs</h2>
            <dl className="mt-3 space-y-2">
              <div className="flex justify-between gap-4"><dt>You pay every month</dt><dd className="font-mono font-bold">{naira(result.monthlyPayment)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Total you repay</dt><dd className="font-mono font-bold">{naira(result.totalRepaid)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Total interest (the cost of the loan)</dt><dd className="font-mono font-bold">{naira(result.totalInterest)}</dd></div>
            </dl>
            <p className="mt-3 text-sm">Compare this total with the amount you are borrowing. If a lender will not state the rate, the method and the total in writing, that is a red flag — see our guide on loan-app harassment and unfair charges.</p>
          </section>
        ) : null}
      </div>
    </div>
  );
}

// ─── Savings goal calculator ──────────────────────────────────────────────

export function SavingsGoalTool() {
  const [target, setTarget] = useState("");
  const [months, setMonths] = useState("");
  const [rate, setRate] = useState("0");
  const [error, setError] = useState("");
  const [result, setResult] = useState<ReturnType<typeof savingsGoal> | null>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    const T = Number(target), n = Number(months), r = rate === "" ? 0 : Number(rate);
    if (!T || T <= 0 || !n || n <= 0 || Number.isNaN(r) || r < 0) { setResult(null); setError("Enter what you are saving towards (in naira) and how many months you have. The interest rate can stay at 0."); return; }
    setResult(savingsGoal(T, n, r));
  };
  return (
    <div>
      <ToolPrivacyNote />
      <p className="mt-3 rounded-md border border-line bg-white p-4 text-[0.95rem]"><strong>Simple maths, no promises.</strong> The interest rate is an <strong>assumption you choose</strong> — it is not a prediction and no savings product is being recommended. Leave it at 0 to plan on your own savings alone.</p>
      <form className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={submit}>
        <div><label htmlFor="sg-target" className="font-medium">What are you saving for? (₦)</label><input id="sg-target" className={inputCls} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="e.g. 250000" autoComplete="off" /></div>
        <div><label htmlFor="sg-months" className="font-medium">How many months do you have?</label><input id="sg-months" className={inputCls} inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value)} placeholder="e.g. 10" autoComplete="off" /></div>
        <div><label htmlFor="sg-rate" className="font-medium">Interest per year (%) — optional assumption</label><p className="text-sm text-ink-soft">Default is 0. Only change this if you already hold a savings product and know its rate.</p><input id="sg-rate" className={inputCls} inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} autoComplete="off" /></div>
        <div className="sm:col-span-2"><button type="submit" className={btnCls}>Work it out</button></div>
      </form>
      {error ? <p className="mt-3 font-medium" role="alert">{error}</p> : null}
      <div aria-live="polite">
        {result ? (
          <section className="result-in mt-6 rounded-md border border-pine/40 bg-mint-soft p-5">
            <h2 className="font-serif text-xl font-bold">Your monthly saving</h2>
            <dl className="mt-3 space-y-2">
              <div className="flex justify-between gap-4"><dt>Save every month</dt><dd className="font-mono font-bold">{naira(result.monthlySaving)}</dd></div>
              <div className="flex justify-between gap-4"><dt>That is your own money, in total</dt><dd className="font-mono font-bold">{naira(result.totalSavedByYou)}</dd></div>
              {result.interestAssumed > 0 ? <div className="flex justify-between gap-4"><dt>Interest assumed (not guaranteed)</dt><dd className="font-mono font-bold">{naira(result.interestAssumed)}</dd></div> : null}
            </dl>
          </section>
        ) : null}
      </div>
    </div>
  );
}

// ─── Find your registrar ──────────────────────────────────────────────────

export function FindRegistrarTool() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState<string | null>(null);
  const result = searched !== null ? findRegistrar(searched) : null;
  const submit = (e: React.FormEvent) => { e.preventDefault(); setSearched(query); };
  return (
    <div>
      <ToolPrivacyNote />
      <form className="mt-5" onSubmit={submit}>
        <label htmlFor="fr-input" className="font-medium">Company name</label>
        <p className="text-sm text-ink-soft">The company whose shares or dividends you are asking about. We only name a registrar where an official source (SEC Nigeria or the company&rsquo;s own NGX filing) publishes the mapping — we never guess one.</p>
        <input id="fr-input" className={inputCls} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. NGX Group" autoComplete="off" />
        <button type="submit" className={btnCls}>Find the registrar</button>
      </form>
      <div aria-live="polite">
        {result ? (
          result.found && result.mapping ? (
            <section className="result-in mt-6 rounded-md border border-pine/40 bg-mint-soft p-5">
              <h2 className="font-serif text-xl font-bold">{result.mapping.company}</h2>
              <p className="mt-2">Registrar: <strong>{result.mapping.registrarName}</strong></p>
              <p className="mt-2 text-sm">Source: <a className="font-semibold underline" href={result.mapping.sourceUrl} target="_blank" rel="noreferrer">{result.mapping.sourceLabel}</a></p>
              {result.registrar ? (
                <div className="mt-4">
                  <h3 className="font-semibold">Contact the registrar</h3>
                  {result.registrar.emails.length ? <ul className="mt-1 space-y-1">{result.registrar.emails.map((e) => <li key={e.address}>{e.label}: <span className="font-mono">{e.address}</span></li>)}</ul> : <p className="mt-1">No email listed for this registrar yet — use its phone or website below.</p>}
                  {result.registrar.phones.length ? <p className="mt-1">Phone: {result.registrar.phones.join(", ")}</p> : null}
                  {result.registrar.complaintPageUrl ? <p className="mt-1">Website: <a className="font-semibold underline" href={result.registrar.complaintPageUrl} target="_blank" rel="noreferrer">{result.registrar.officialDomain}</a></p> : null}
                  <p className="mt-2 text-sm">{getContactVerification(result.registrar).verdict === "genuine_verified" ? "These contacts are verified genuine in our registry." : "Not yet verified in our registry — confirm the address on the registrar's own website before you send anything sensitive."} Never send your BVN, PIN or OTP to a registrar by email.</p>
                </div>
              ) : <p className="mt-3 text-sm">We do not hold this registrar&rsquo;s own contact entry yet — find it through the source above, or see <Link className="font-semibold underline" href="/complaint-contacts">complaint contacts</Link>.</p>}
            </section>
          ) : (
            <section className="result-in mt-6 rounded-md border border-line bg-white p-5">
              <h2 className="font-serif text-xl font-bold">Not yet listed — here is how to find out</h2>
              <p className="mt-2">SEC Nigeria does not publish one complete company-to-registrar table, so our verified list is still small and we will not invent a mapping for &ldquo;{searched}&rdquo;. To find the real registrar:</p>
              <ol className="mt-3 list-decimal space-y-2 pl-6">
                <li>Open the company&rsquo;s most recent <strong>annual report</strong> or an <strong>NGX filing</strong> (for example its AGM notice) — the registrar is named there, usually near the front or back cover.</li>
                <li>Use <strong>SEC Nigeria&rsquo;s</strong> website to check the operator and for unclaimed-dividend circulars about the company — see our <Link className="font-semibold underline" href="/official-links">official links directory</Link>.</li>
                <li>Ask the company&rsquo;s investor-relations office, using contact details from the company&rsquo;s own website only.</li>
              </ol>
            </section>
          )
        ) : null}
      </div>
      <section className="mt-8 rounded-md border border-line bg-white p-5" aria-labelledby="fr-listed-h">
        <h2 id="fr-listed-h" className="font-serif text-xl font-bold">Companies with an officially published registrar so far</h2>
        <ul className="mt-3 space-y-2">
          {findRegistrar("").allMappings.map((m) => (
            <li key={m.company}><strong>{m.company}</strong> — {m.registrarName}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-soft">This list grows only when an official source publishes a mapping. Every other company shows the honest &ldquo;not yet listed&rdquo; answer above.</p>
      </section>
    </div>
  );
}
