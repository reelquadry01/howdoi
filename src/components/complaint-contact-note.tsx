import type { ComplaintContact } from "@/lib/contacts";
import { escalationForSector, getContactVerification, primaryEmail } from "@/lib/contacts";
import { IconShieldCheck, IconWarning } from "@/components/icons";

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
  if (v.verdict === "genuine_verified" && v.corroboratingSource) {
    return (
      <p className="mt-2 text-[0.95rem]">
        <IconShieldCheck className="mr-1 inline h-5 w-5 align-[-0.2em] text-pine" />
        <strong>Verified genuine.</strong> Confirmed via {v.corroboratingSource.publisher}. Last checked: {v.lastChecked}.
      </p>
    );
  }
  return (
    <p className="mt-2 text-[0.95rem]">
      <IconWarning className="mr-1 inline h-5 w-5 align-[-0.2em] text-amber-warn" />
      <strong>Not yet verified.</strong>{" "}
      {contact.sourcePageUrl
        ? <>We found this on the institution&apos;s own official website ({contact.officialDomain}) on {contact.lastCheckedAt}, but our independent check is not finished. Check the address letter-by-letter before you send anything.</>
        : <>We could not confirm this institution&apos;s complaint contacts from its own official website yet, so we list none. Use the institution&apos;s app or branches, then the regulator below.</>}
    </p>
  );
}

/**
 * "Still stuck?" registry block: the complaint email + escalation route for
 * one institution, pulled from the contacts registry. Guide pages render
 * this where a matching institution exists, so the escalation shown to
 * visitors always comes from the single registry — never hard-coded.
 */
export function ComplaintContactNote({ contact }: { contact: ComplaintContact }) {
  const email = primaryEmail(contact);
  const esc = escalationForSector(contact.sector);
  return (
    <div className="mt-3 rounded-md border border-pine/40 bg-mint-soft p-3 text-[0.95rem]">
      <p>
        <strong>{contact.name}</strong>
        {email ? <> — complaint email: <a className="font-semibold text-pine underline" href={`mailto:${email}`}>{email}</a></> : <> — no confirmed complaint email yet.</>}
      </p>
      <ContactVerificationLabel contact={contact} />
      <p className="mt-2"><strong>If they do not resolve it:</strong> {esc.route}</p>
    </div>
  );
}
