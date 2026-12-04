import type { ComplaintContact } from "@/lib/contacts";
import { escalationForSector, getContactVerification, primaryEmail } from "@/lib/contacts";


/**
 * Visitor-facing verification label for a complaint contact — same honesty
 * rules as link verification: only a `genuine_verified` verdict WITH an
 * independent corroborating official source may render "Verified genuine".
 * Everything else says "Not yet verified" in plain words, with the source
 * the contact was published on, so the visitor can check it themselves.
 * Server-rendered; works without JS.
 */
export function ContactVerificationLabel({ contact }: { contact: ComplaintContact }) {
  const v = getContactVerification(contact);
  if (v.verdict !== "genuine_verified" || !v.corroboratingSource) return null;
  return <details className="mt-2 text-sm text-ink-soft"><summary className="cursor-pointer">Source details</summary><p className="mt-1">Corroborated via {v.corroboratingSource.publisher}. Last checked: {v.lastChecked ?? "date unavailable"}.</p>{contact.sourcePageUrl?<a className="underline" href={contact.sourcePageUrl} target="_blank" rel="noopener noreferrer">Original contact page</a>:null}</details>;
}

/**
 * "Still stuck?" registry block: the complaint email + escalation route for
 * one institution, pulled from the contacts registry. Guide pages render
 * this where a matching institution exists, so the escalation shown to
 * visitors always comes from the single registry — never hard-coded.
 */
export function ComplaintContactNote({ contact }: { contact: ComplaintContact }) {
  const email = getContactVerification(contact).verdict === "genuine_verified" ? primaryEmail(contact) : null;
  const esc = escalationForSector(contact.sector);
  return (
    <div className="mt-3 rounded-md border border-pine/40 bg-mint-soft p-3 text-[0.95rem]">
      <p>
        <strong>{contact.name}</strong>
        {email ? <> — complaint email: <a className="font-semibold text-pine underline" href={`mailto:${email}`}>{email}</a></> : <> — contact the organisation through its official app or website.</>}
      </p>
      <ContactVerificationLabel contact={contact} />
      <p className="mt-2"><strong>If they do not resolve it:</strong> {esc.route}</p>
    </div>
  );
}
