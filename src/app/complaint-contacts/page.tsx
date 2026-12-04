import type { Metadata } from "next";
import Link from "next/link";
import {
  CONTACT_SECTORS,
  REGISTRAR_MAPPINGS,
  contactById,
  contactsBySector,
  escalationForSector,
  type ComplaintContact,
  type ContactSector,
} from "@/lib/contacts";
import { contactPublicNote } from "@/lib/public-notes";
import { ContactVerificationLabel } from "@/components/complaint-contact-note";
import { ComplaintContactsFilter } from "@/components/complaint-contacts-client";
import { IconBank, IconBolt, IconBriefcase, IconChart, IconIdCard, IconLetter, IconLifebuoy, IconPhone } from "@/components/icons";

export const metadata: Metadata = {
  title: "Complaint contacts — official emails and phone numbers",
  description:
    "Official complaint emails, phone numbers and portals for Nigerian banks, telcos, electricity companies, insurers, pension funds, share registrars and government agencies — each one taken from the institution's own official website.",
};

const SECTOR_ICONS: Record<ContactSector, typeof IconBank> = {
  banks: IconBank,
  telcos: IconPhone,
  discos: IconBolt,
  insurance: IconIdCard,
  pensions: IconBriefcase,
  investing: IconChart,
  government: IconLifebuoy,
};

function InstitutionCard({ contact }: { contact: ComplaintContact }) {
  const esc = escalationForSector(contact.sector);
  const regulator = esc.regulatorContactId ? contactById(esc.regulatorContactId) : undefined;
  const searchText = [contact.name, contact.formerlyCalled ?? "", ...contact.matchNames, ...contact.emails.map((e) => e.address)].join(" ");
  return (
    <article
      id={`contact-${contact.id}`}
      data-contact-entry=""
      data-contact-sector={contact.sector}
      data-contact-text={searchText}
      className="scroll-mt-24 rounded-md border border-line bg-white p-5"
    >
      <h3 className="font-serif text-xl font-bold">{contact.name}</h3>
      {contact.formerlyCalled ? <p className="mt-1 text-sm text-ink-soft">Formerly called: {contact.formerlyCalled}</p> : null}
      <p className="mt-1 text-sm text-ink-soft">Official website domain: <strong>{contact.officialDomain}</strong> — check any address letter-by-letter against this domain.</p>

      {contact.emails.length ? (
        <div className="mt-3">
          <h4 className="flex items-center gap-2 font-semibold"><IconLetter className="h-5 w-5 text-pine" /> Complaint email</h4>
          <ul className="mt-1 space-y-1">
            {contact.emails.map((e) => (
              <li key={e.address}>
                <a className="touch inline-flex items-center font-semibold text-pine underline break-all" href={`mailto:${e.address}`}>{e.address}</a>
                <span className="block text-sm text-ink-soft">{e.label}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-3"><strong>No confirmed complaint email.</strong> We do not list an email we could not confirm on the institution&apos;s own official website.</p>
      )}

      {contact.phones.length ? (
        <div className="mt-3">
          <h4 className="flex items-center gap-2 font-semibold"><IconPhone className="h-5 w-5 text-pine" /> Phone</h4>
          <ul className="mt-1 space-y-1">
            {contact.phones.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      ) : null}

      {contact.complaintPageUrl ? (
        <p className="mt-3">
          <a className="touch inline-flex items-center gap-2 rounded-md border border-pine px-4 font-semibold text-pine" href={contact.complaintPageUrl} target="_blank" rel="noopener noreferrer">
            <IconLifebuoy className="h-5 w-5" /> Official complaint page / portal ({contact.officialDomain})
          </a>
        </p>
      ) : null}

      <ContactVerificationLabel contact={contact} />
      {contact.sourcePageUrl ? (
        <p className="mt-1 text-sm text-ink-soft">
          Where we found it: <a className="underline" href={contact.sourcePageUrl} target="_blank" rel="noopener noreferrer">{contact.sourcePageUrl}</a>
        </p>
      ) : null}
      {contactPublicNote(contact) ? <p className="mt-2 text-sm text-ink-soft">{contactPublicNote(contact)}</p> : null}

      <p className="mt-3 border-t border-line pt-3 text-[0.95rem]">
        <strong>Still stuck?</strong> {esc.route}
        {regulator ? <> See the <Link className="font-semibold text-pine underline" href={`#contact-${regulator.id}`}>{regulator.name} entry</Link>.</> : null}
      </p>
    </article>
  );
}

export default function ComplaintContactsPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">Complaint contacts</h1>
      <p className="mt-3 max-w-[72ch]">
        The official complaint email, phone number and portal for each institution — taken <strong>only</strong> from that
        institution&apos;s own official website (or its regulator&apos;s official listing). We never copy complaint emails from
        blogs or directories: a wrong email can send your personal details to a stranger. If we could not confirm an
        email on the institution&apos;s own site, we say so instead of guessing.
      </p>
      <p className="mt-2 max-w-[72ch]">
        <strong>Stay safe:</strong> no genuine bank, registrar or agency will ever ask for your PIN, OTP, password, BVN or
        card details by email. If an address does not end in the official domain shown on the entry, do not use it.
      </p>

      <nav aria-label="Choose a sector" className="mt-6">
        <h2 className="font-serif text-xl font-bold">1. Pick your sector</h2>
        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACT_SECTORS.map((s) => {
            const Icon = SECTOR_ICONS[s.key];
            const count = contactsBySector(s.key).length;
            return (
              <li key={s.key}>
                <a href={`#sector-${s.key}`} className="touch flex items-start gap-3 rounded-md border border-line bg-white p-4 font-semibold text-pine hover:border-pine">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0" />
                  <span>{s.label}<span className="block text-sm font-normal text-ink-soft">{count} institutions</span></span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <ComplaintContactsFilter />

      {CONTACT_SECTORS.map((s) => {
        const entries = contactsBySector(s.key);
        const Icon = SECTOR_ICONS[s.key];
        return (
          <section key={s.key} id={`sector-${s.key}`} data-contact-sector-block="" aria-labelledby={`sector-${s.key}-h`} className="mt-10">
            <h2 id={`sector-${s.key}-h`} className="flex items-center gap-2 font-serif text-2xl font-bold">
              <Icon className="h-6 w-6 text-pine" /> {s.label}
            </h2>
            <p className="mt-2 max-w-[72ch] text-ink-soft">{s.blurb}</p>
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {entries.map((c) => <InstitutionCard key={c.id} contact={c} />)}
            </div>

            {s.key === "investing" ? (
              <div className="mt-6 rounded-md border border-pine/40 bg-mint-soft p-5">
                <h3 className="font-serif text-xl font-bold">Who handles my company&apos;s dividends?</h3>
                <p className="mt-2 max-w-[72ch]">
                  Your shares are looked after by your company&apos;s <strong>registrar</strong>. SEC Nigeria does not publish
                  one complete company-to-registrar list, so we only show mappings an official source publishes — for any
                  other company, check the company&apos;s own annual report or its NGX filings, or ask SEC Nigeria.
                </p>
                <ul className="mt-3 space-y-3">
                  {REGISTRAR_MAPPINGS.map((m) => (
                    <li key={m.company} className="rounded-md border border-line bg-white p-4">
                      <p><strong>{m.company}</strong> → {m.registrarContactId ? <Link className="font-semibold text-pine underline" href={`#contact-${m.registrarContactId}`}>{m.registrarName}</Link> : m.registrarName}</p>
                      <p className="mt-1 text-sm text-ink-soft">Source: <a className="underline" href={m.sourceUrl} target="_blank" rel="noopener noreferrer">{m.sourceLabel}</a></p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        );
      })}

      <section aria-labelledby="letters-h" className="mt-10 rounded-md border border-line bg-white p-5">
        <h2 id="letters-h" className="flex items-center gap-2 font-serif text-xl font-bold"><IconLetter className="h-6 w-6 text-pine" /> Writing your complaint</h2>
        <p className="mt-2 max-w-[72ch]">
          Our free letter tools draft the complaint for you on your own phone — and when the institution you pick is in
          this directory, the letter opens in your email app already addressed to the official complaint email above.
        </p>
        <p className="mt-3"><Link className="touch inline-flex items-center rounded-md bg-pine px-4 font-semibold text-white" href="/tools">Open the letter tools</Link></p>
      </section>
    </div>
  );
}
