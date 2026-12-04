import Link from "next/link";
import { contactById } from "@/lib/contacts";
import { escalationLadderFor } from "@/lib/smart-search";
import type { Guide } from "@/lib/data";

// Escalation ladder (smart-guides, 2026-12-04): the Still Stuck route as
// visible steps — institution first, then the sector regulator, then (for
// money sectors) the FCCPC backstop. Generated from the complaint
// contacts registry's escalation chains, never written per guide, so the
// ladder cannot drift from the contacts directory.
export function EscalationLadder({ guide }: { guide: Guide }) {
  const ladder = escalationLadderFor(guide);
  if (!ladder) return null;
  return (
    <section aria-labelledby="ladder-h" className="mt-6 rounded-md border border-line bg-white p-5">
      <h3 id="ladder-h" className="font-serif text-xl font-bold">The escalation ladder</h3>
      <p className="mt-1 text-ink-soft">If the first step does not resolve it, move up one step at a time — and keep each reference you are given.</p>
      <ol className="mt-4 space-y-4">
        {ladder.steps.map((step, i) => {
          const contact = step.contactId ? contactById(step.contactId) : undefined;
          return (
            <li key={step.label} className="flex gap-3">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pine font-serif font-bold text-white">{i + 1}</span>
              <div>
                <p className="font-semibold">{step.label}</p>
                <p className="mt-0.5">{step.detail}</p>
                {contact ? (
                  <p className="mt-1 text-sm text-ink-soft">
                    Contact: <Link className="font-semibold text-pine underline" href={`/complaint-contacts#${contact.id}`}>{contact.name} in the complaint contacts directory</Link> ({contact.officialDomain})
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
