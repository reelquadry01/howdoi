import type { SourceRec } from "@/lib/data";
import { getLinkVerification } from "@/lib/verification";
import { IconBlocked, IconSearch, IconShieldCheck, IconWarning } from "@/components/icons";

/**
 * Visitor-facing link verification (server-rendered, works without JS).
 * Plain words + an icon, never colour alone, never jargon.
 * Only a `genuine_verified` verdict in the data (with a corroborating
 * official source) may render "Verified genuine" — everything else is
 * shown honestly as not yet verified, broken, or fake/suspicious.
 */
export function VerificationNote({ source }: { source: SourceRec }) {
  const v = getLinkVerification(source);
  const checked = v.lastChecked ? `Last checked: ${v.lastChecked}.` : "Not checked yet.";

  if (v.verdict === "genuine_verified" && v.corroboratingSource) {
    return <details className="mt-2 text-sm text-ink-soft"><summary className="cursor-pointer font-medium">Source details</summary><p className="mt-2">Domain corroborated: {source.domain}. {checked}</p><p>Confirmed via <a className="underline" href={v.corroboratingSource.url} target="_blank" rel="noopener noreferrer">{v.corroboratingSource.label}</a>. This does not establish the accuracy or currency of every claim.</p></details>;
  }

  if (v.verdict === "fake_or_suspicious") {
    return (
      <div role="alert" className="mt-3 rounded-md border border-amber-warn bg-amber-bg p-3 text-[0.95rem] [overflow-wrap:anywhere]">
        <p>
          <IconBlocked className="mr-1 inline h-5 w-5 align-[-0.2em]" />
          <strong>Do not use this link.</strong> It does not look like the real {source.publisher} site. {checked}{" "}
          Go to the organisation yourself — type its address, or use its app.
        </p>
      </div>
    );
  }

  if (v.verdict === "broken") {
    return (
      <div className="mt-3 rounded-md border border-amber-warn/40 bg-amber-bg p-3 text-[0.95rem] [overflow-wrap:anywhere]">
        <p>
          <IconWarning className="mr-1 inline h-5 w-5 align-[-0.2em]" />
          <strong>This link is broken.</strong> It goes to <strong className="[overflow-wrap:anywhere]">{source.domain}</strong>, but the page did not open when we checked. {checked}{" "}
          Please check carefully before using it.
        </p>
      </div>
    );
  }

  return <p className="mt-2 text-sm text-ink-soft">Use the organisation’s independently confirmed website instead.</p>;
}

/** Compact one-line badge for use beside an inline official link in a step. */
export function VerificationBadge({ source }: { source: SourceRec }) {
  const v = getLinkVerification(source);
  if (v.verdict === "genuine_verified" && v.corroboratingSource) {
    return (
      <span className="inline-flex items-center gap-1 [overflow-wrap:anywhere] font-medium text-pine">
        <IconShieldCheck className="h-4 w-4" /> Verified genuine · {source.domain}
        {v.lastChecked ? ` · checked ${v.lastChecked}` : ""}
      </span>
    );
  }
  if (v.verdict === "fake_or_suspicious") {
    return (
      <span className="inline-flex items-center gap-1 [overflow-wrap:anywhere] font-semibold">
        <IconBlocked className="h-4 w-4" /> Do not use — looks fake · {source.domain}
      </span>
    );
  }
  if (v.verdict === "broken") {
    return (
      <span className="inline-flex items-center gap-1 [overflow-wrap:anywhere] font-medium">
        <IconWarning className="h-4 w-4" /> Link broken · {source.domain}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 [overflow-wrap:anywhere] font-medium">
      <IconWarning className="h-4 w-4" /> Use the organisation’s official website instead · {source.domain}
      {v.lastChecked ? ` · checked ${v.lastChecked}` : ""}
    </span>
  );
}

/**
 * "How to confirm this yourself" — 3 short steps, same for every guide.
 * `domain` is the main official domain the guide sends the visitor to.
 */
export function ConfirmYourselfBox({ domain, authority }: { domain: string; authority: string }) {
  return (
    <section
      aria-labelledby="confirm-h"
      className="mt-8 rounded-md border border-pine/40 bg-mint-soft p-5"
    >
      <h2 id="confirm-h" className="font-serif text-xl font-bold">
        <IconSearch className="mr-1 inline h-5 w-5 align-[-0.2em]" />How to confirm this yourself
      </h2>
      <p className="mt-1 text-[0.95rem]">You do not have to trust us. Check it yourself — it takes a minute:</p>
      <ol className="mt-3 list-decimal space-y-2 pl-6">
        <li>
          <strong>Check the web address.</strong> Look at the actual hostname, not the rest of the address. Compare it with <strong>{domain}</strong> for {authority}. A matching domain alone does not confirm a specific page or subdomain is safe.
        </li>
        <li>
          <strong>Compare it with the authority’s own page.</strong> Open the main {authority} website yourself — type the address; do not follow a link anyone sent you — find the same service there, and confirm the address matches.
        </li>
        <li>
          <strong>Never enter PIN or OTP.</strong> A real complaint or government page will never ask for your bank PIN, OTP, or password. If a page asks for them, close it — it is a scam.
        </li>
      </ol>
    </section>
  );
}
