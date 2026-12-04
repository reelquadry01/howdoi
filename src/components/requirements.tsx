import Link from "next/link";
import { sourceByCode, type Guide, type RequirementItem } from "@/lib/data";

// Requirements block (owner instruction 2026-12-04). Two honest states:
//  - The guide's sources STATE requirements → they are listed, grouped
//    (eligibility / documents / fees stated by the source / check before
//    you start), every item carrying its claim's source so the visitor
//    can confirm it. Items are summaries of sourced claims, never
//    additions to them.
//  - No source states requirements → the block says exactly that and
//    routes the visitor to the institution. A plausible-looking list is
//    never invented.
const GROUPS: { key: "eligibility" | "documents" | "fees" | "preChecks"; title: string }[] = [
  { key: "eligibility", title: "Who qualifies" },
  { key: "documents", title: "Documents to bring or upload" },
  { key: "fees", title: "Fees and amounts stated by the source" },
  { key: "preChecks", title: "Check before you start" },
];

function ItemSources({ guide, item }: { guide: Guide; item: RequirementItem }) {
  const claim = guide.claims.find((c) => c.id === item.claimId);
  if (!claim) return null;
  const sources = claim.sourceCodes.map((code) => sourceByCode(code)).filter(Boolean);
  if (!sources.length) return null;
  return (
    <span className="mt-0.5 block text-sm text-ink-soft">
      Source: {sources.map((s) => `${s!.publisher} (${s!.domain})`).join("; ")}
    </span>
  );
}

export function RequirementsBlock({ guide }: { guide: Guide }) {
  const r = guide.requirements;
  if (!r) {
    const firstSource = guide.claims.flatMap((c) => c.sourceCodes).map((code) => sourceByCode(code)).find(Boolean);
    return (
      <section aria-labelledby="req-h" className="mt-10 rounded-md border border-line bg-white p-5">
        <h2 id="req-h" className="font-serif text-2xl font-bold">Requirements</h2>
        <p className="mt-2">
          <strong>Requirements not confirmed.</strong> No official source we checked states a formal list of
          requirements for this process, so we will not guess one. Check with {firstSource ? firstSource.publisher : "the office that handles this"}
          {firstSource ? <> (<span className="font-mono">{firstSource.domain}</span>)</> : null} before you go or pay anything,
          and confirm what applies to you.
        </p>
        <p className="mt-2">
          Start from the <Link className="font-semibold text-pine underline" href="/official-links">official links directory</Link> or
          the <Link className="font-semibold text-pine underline" href="/complaint-contacts">complaint contacts directory</Link> — both show
          which links and contacts have been verified genuine.
        </p>
      </section>
    );
  }
  return (
    <section aria-labelledby="req-h" className="mt-10 rounded-md border border-pine/40 bg-white p-5">
      <h2 id="req-h" className="font-serif text-2xl font-bold">Requirements</h2>
      <p className="mt-1 text-ink-soft">What the official source states for this process. Each item names its source — confirm it there before you travel or pay.</p>
      {GROUPS.map(({ key, title }) => {
        const items = r[key];
        if (!items?.length) return null;
        return (
          <div key={key} className="mt-5">
            <h3 className="font-serif text-lg font-bold">{title}</h3>
            <ul className="mt-2 list-disc space-y-2 pl-6">
              {items.map((item) => (
                <li key={item.claimId + item.text.slice(0, 24)}>
                  {item.text}
                  <ItemSources guide={guide} item={item} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
