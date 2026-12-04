"use client";
import { useState } from "react";
import { CONTACT_SECTORS, contactsBySector, type ContactSector } from "@/lib/contacts";
import { contactSectorGroups } from "@/lib/dropdowns";
import { IconSearch } from "@/components/icons";

/**
 * Progressive-enhancement filter for the Complaint Contacts directory.
 * The full directory is server-rendered and fully readable without JS;
 * this component only hides/shows the already-rendered entries.
 */
export function ComplaintContactsFilter() {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState<ContactSector | "all">("all");
  const [applied, setApplied] = useState("");
  const [jump, setJump] = useState("");

  /** Institution drop-down: pick an institution and go straight to its
   *  entry. Clears any filter first so the entry is never hidden, then
   *  scrolls to the server-rendered card (id `contact-<id>`). */
  const jumpTo = (id: string) => {
    setJump(id);
    if (!id) return;
    setQuery(""); setSector("all"); apply("", "all");
    requestAnimationFrame(() => {
      const el = document.getElementById(`contact-${id}`);
      if (el) { el.scrollIntoView({ block: "start" }); window.location.hash = `contact-${id}`; }
    });
  };

  const apply = (q: string, s: ContactSector | "all") => {
    const needle = q.trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll<HTMLElement>("[data-contact-entry]").forEach((el) => {
      const inSector = s === "all" || el.dataset.contactSector === s;
      const text = (el.dataset.contactText ?? "").toLowerCase();
      const show = inSector && (!needle || text.includes(needle));
      el.hidden = !show;
      if (show) visible += 1;
    });
    document.querySelectorAll<HTMLElement>("[data-contact-sector-block]").forEach((el) => {
      const anyVisible = [...el.querySelectorAll<HTMLElement>("[data-contact-entry]")].some((e) => !e.hidden);
      el.hidden = !anyVisible;
    });
    setApplied(needle || s !== "all" ? `Showing ${visible} institution${visible === 1 ? "" : "s"}. Clear the search to see the full directory.` : "");
  };

  return (
    <div className="no-print mt-5 rounded-md border border-line bg-white p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="cc-search" className="font-medium">
            <IconSearch className="mr-1 inline h-5 w-5 align-[-0.2em] text-pine" />
            Search by institution name
          </label>
          <input
            id="cc-search"
            type="search"
            className="touch mt-1 w-full rounded-md border border-line p-3"
            placeholder="e.g. GTBank, MTN, Ikeja Electric, Veritas"
            value={query}
            onChange={(e) => { setQuery(e.target.value); apply(e.target.value, sector); }}
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor="cc-sector" className="font-medium">Sector</label>
          <select
            id="cc-sector"
            className="touch mt-1 w-full rounded-md border border-line bg-white p-3"
            value={sector}
            onChange={(e) => { const s = e.target.value as ContactSector | "all"; setSector(s); apply(query, s); }}
          >
            <option value="all">All sectors</option>
            {CONTACT_SECTORS.map((s) => <option key={s.key} value={s.key}>{s.label} ({contactsBySector(s.key).length})</option>)}
          </select>
        </div>
      </div>
      <div className="mt-3">
        <label htmlFor="cc-jump" className="font-medium">Jump to an institution</label>
        <select
          id="cc-jump"
          className="touch mt-1 w-full rounded-md border border-line bg-white p-3"
          value={jump}
          onChange={(e) => jumpTo(e.target.value)}
        >
          <option value="">Choose an institution…</option>
          {contactSectorGroups().map((g) => (
            <optgroup key={g.key} label={g.label}>
              {g.contacts.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      {applied ? <p role="status" className="mt-2 text-sm text-ink-soft">{applied}</p> : null}
    </div>
  );
}
