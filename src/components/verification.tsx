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
    return (
      <div className="mt-3 rounded-md border border-pine/40 bg-mint-soft p-3 text-[0.95rem] [overflow-wrap:anywhere]">
        <p className="mb-2"><span className="verified-stamp"><span className="diamond" aria-hidden="true" />Verified genuine</span></p>
        <p>
          <IconShieldCheck className="mr-1 inline h-5 w-5 align-[-0.2em] text-pine" />
          <strong>Verified genuine.</strong> This link goes to <strong className="[overflow-wrap:anywhere]">{source.domain}</strong>. {checked}
        </p>
        <p className="mt-1">
          Confirmed via {v.corroboratingSource.publisher}:{" "}
          <a
            className="touch inline-flex items-center font-semibold text-pine underline"
            href={v.corroboratingSource.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {v.corroboratingSource.label}
          </a>
        </p>
      </div>
    );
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

  return (
    <div className="mt-3 rounded-md border border-amber-warn/40 bg-amber-bg p-3 text-[0.95rem] [overflow-wrap:anywhere]">
      <p>
        <IconWarning className="mr-1 inline h-5 w-5 align-[-0.2em]" />
        <strong>Not yet verified — check carefully before using.</strong> This link goes to <strong className="[overflow-wrap:anywhere]">{source.domain}</strong>.{" "}
        We have not finished confirming that it is the real {source.publisher} link. {checked}
      </p>
    </div>
  );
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
      <IconWarning className="h-4 w-4" /> Not yet verified — check carefully · {source.domain}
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
      <p className="mt-1 text-[0.95rem]">No need to trust us — check am yourself, e go take one minute:</p>
      <ol className="mt-3 list-decimal space-y-2 pl-6">
        <li>
          <strong>Check the web address.</strong> Before you tap any link, look at the address carefully. For {authority} it must end with{" "}
          <strong>{domain}</strong> — letter by letter. Extra words or different spelling na fake.
        </li>
        <li>
          <strong>Compare am with the authority’s own page.</strong> Open the main {authority} website yourself (type the address, no follow any link wey person send you), find the same link there, and confirm say na the same address.
        </li>
        <li>
          <strong>Never enter PIN or OTP.</strong> A real complaint or government page will never ask for your bank PIN, OTP, or password. If a page asks for them, close it — it is a scam.
        </li>
      </ol>
    </section>
  );
}
