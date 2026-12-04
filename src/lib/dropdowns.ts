// Drop-down option data (owner instruction 2026-12-04: "More drop down
// options across board"). EVERY option list in the site chrome, letter
// tools, search filters, directories and forms derives from the
// registries/taxonomy through the pure helpers here — no hard-coded
// institution, state, section or tool lists in components. Each helper
// accepts its source data as an argument (defaulting to the live
// registries) so tests can prove the data-driven property with a
// fixture: add a record to the data and it appears in the drop-down.
import { STATE_REGISTRY, sourceByCode, type Guide, type StateRec } from "@/lib/data";
import { COMPLAINT_CONTACTS, CONTACT_SECTORS, type ComplaintContact, type ContactSector } from "@/lib/contacts";
import { SECTIONS, CATEGORY_TO_SECTION, type Section } from "@/lib/taxonomy";
import { TOOL_CATALOG, type ToolEntry } from "@/lib/site";

import {
  NETWORK_CODES, BANK_USSD_CODES, EMERGENCY_CONTACTS, codesAnchorSlug,
  type NetworkCodes, type BankUssdEntry, type EmergencyContact,
} from "@/lib/codes";

// ── Complaint contacts, grouped by sector ───────────────────────────────────
export interface ContactSectorGroup { key: ContactSector; label: string; contacts: ComplaintContact[] }
export function contactSectorGroups(
  contacts: ComplaintContact[] = COMPLAINT_CONTACTS,
  sectors: { key: ContactSector; label: string }[] = CONTACT_SECTORS,
): ContactSectorGroup[] {
  return sectors
    .map((s) => ({ key: s.key, label: s.label, contacts: contacts.filter((c) => c.sector === s.key) }))
    .filter((g) => g.contacts.length > 0);
}

/** Contacts drop-down (header menu): one entry per sector, with the
 *  honest count of institutions in that sector. */
export function contactsMenu(
  contacts: ComplaintContact[] = COMPLAINT_CONTACTS,
  sectors: { key: ContactSector; label: string }[] = CONTACT_SECTORS,
): { key: ContactSector; label: string; count: number; href: string }[] {
  return contactSectorGroups(contacts, sectors).map((g) => ({
    key: g.key, label: g.label, count: g.contacts.length, href: `/complaint-contacts#sector-${g.key}`,
  }));
}

// ── Letter-tool institution pick-lists ──────────────────────────────────────
/** Which contacts sector a template's institution field belongs to
 *  (its listGroup in templates/definitions.ts). The pick-list itself
 *  spans the FULL registry, grouped by sector, home sector first. */
export const HOME_SECTOR_FOR_LISTGROUP: Record<string, ContactSector> = {
  banks: "banks", discos: "discos", telcos: "telcos", offices: "government",
};
export function letterInstitutionGroups(
  listGroup: string,
  contacts: ComplaintContact[] = COMPLAINT_CONTACTS,
  sectors: { key: ContactSector; label: string }[] = CONTACT_SECTORS,
): ContactSectorGroup[] {
  const groups = contactSectorGroups(contacts, sectors);
  const home = HOME_SECTOR_FOR_LISTGROUP[listGroup];
  if (!home) return groups;
  return [...groups].sort((a, b) => (a.key === home ? -1 : 0) - (b.key === home ? -1 : 0));
}

// ── States ──────────────────────────────────────────────────────────────────
export interface StateJumpGroup { region: string; states: { code: string; name: string; href: string }[] }
export function stateJumpGroups(registry: StateRec[] = STATE_REGISTRY): StateJumpGroup[] {
  const out: StateJumpGroup[] = [];
  for (const s of registry) {
    let g = out.find((x) => x.region === s.region);
    if (!g) { g = { region: s.region, states: [] }; out.push(g); }
    g.states.push({ code: s.code, name: s.name, href: `/states#state-${s.code}` });
  }
  return out;
}
/** Request-a-guide state options: nationwide first, then every state in
 *  the registry (36 + FCT) — never the old hand-typed shortlist. */
export function requestStateOptions(registry: StateRec[] = STATE_REGISTRY): string[] {
  return ["Nationwide (federal)", ...registry.map((s) => s.name)];
}

// ── Topics menu (taxonomy) ──────────────────────────────────────────────────
export interface TopicsMenuSub { slug: string; title: string; href: string }
export interface TopicsMenuSection { slug: string; title: string; href: string; subs: TopicsMenuSub[] }
/** First category (data.ts CATEGORIES order via CATEGORY_TO_SECTION)
 *  whose topic page renders this taxonomy section, if any. */
export function topicHrefForSection(sectionSlug: string, map: Record<string, string> = CATEGORY_TO_SECTION): string {
  const cat = Object.keys(map).find((c) => map[c] === sectionSlug);
  return cat ? `/topics/${cat}` : "/topics";
}
export function topicsMenu(sections: Section[] = SECTIONS, map: Record<string, string> = CATEGORY_TO_SECTION): TopicsMenuSection[] {
  return sections.map((sec) => {
    const href = topicHrefForSection(sec.slug, map);
    const ownPage = href !== "/topics";
    return {
      slug: sec.slug, title: sec.title, href,
      // Sub-section anchors exist only on the section's own topic page;
      // cross-filed sub-sections link to that page without an anchor.
      subs: sec.subSections.map((sub) => ({ slug: sub.slug, title: sub.title, href: ownPage ? `${href}#${sub.slug}` : href })),
    };
  });
}

/** Request-a-guide / feedback category options: every section as an
 *  optgroup, every sub-section as an option. Value is the plain
 *  "Section — Sub-section" label the request is stored under. */
export function requestCategoryGroups(sections: Section[] = SECTIONS): { section: string; options: string[] }[] {
  return sections.map((sec) => ({ section: sec.title, options: sec.subSections.map((sub) => `${sec.title} — ${sub.title}`) }));
}

// ── Tools menu ──────────────────────────────────────────────────────────────
export interface ToolsMenuGroup { heading: string; tools: ToolEntry[] }
const TOOL_GROUP_HEADINGS = ["Write & complain", "Check & stay safe", "Money calculators", "Find contacts & codes", "Solve & track", "Household calculators", "Service hubs"] as const;
function toolGroupOf(t: ToolEntry): string {
 if(t.href.startsWith("/tools/service-hubs"))return TOOL_GROUP_HEADINGS[6];
  if (["/tools/affidavit","/tools/complaint-centre", "/tools/smart-assist", "/tools/official-fees", "/tools/institution-finder", "/tools/document-checklist", "/tools/deadline-calculator","/tools/evidence-checklist"].includes(t.href)) return TOOL_GROUP_HEADINGS[4];
  if (t.href.includes("letter")) return TOOL_GROUP_HEADINGS[0];
  if (t.href.includes("check-a-")) return TOOL_GROUP_HEADINGS[1];
  if (["/tools/electricity-calculator","/tools/data-usage-calculator"].includes(t.href)) return TOOL_GROUP_HEADINGS[5];
  if (t.href.includes("calculator")) return TOOL_GROUP_HEADINGS[2];
  return TOOL_GROUP_HEADINGS[3];
}
/** Header Tools drop-down: the whole TOOL_CATALOG, grouped the same way
 *  as the tools hub page. Every catalogue entry appears exactly once. */
export function toolsMenu(catalog: ToolEntry[] = TOOL_CATALOG): ToolsMenuGroup[] {
  return TOOL_GROUP_HEADINGS
    .map((heading) => ({ heading, tools: catalog.filter((t) => toolGroupOf(t) === heading) }))
    .filter((g) => g.tools.length > 0);
}

// ── Codes directory selectors ──────────────────────────────────────────────
// The /codes split (2026-12-04, testing panel m6) keeps the emergency
// section on /codes and networks/banks on their own subpages. These
// helpers derive the three selectors from the codes registry — adding a
// state, network or bank to the data adds it to the selector. Hrefs are
// fragment URLs (/codes#state-NG-LA etc.): the anchor ids exist in the
// server-rendered HTML, so a shared link jumps with NO JavaScript, and
// the selectors below are progressive enhancement on top.
export interface CodesStateJumpGroup { region: string; states: { code: string; name: string; href: string }[] }
export function emergencyStateJumpGroups(contacts: EmergencyContact[] = EMERGENCY_CONTACTS): CodesStateJumpGroup[] {
  const out: CodesStateJumpGroup[] = [];
  for (const e of contacts) {
    let g = out.find((x) => x.region === e.region);
    if (!g) { g = { region: e.region, states: [] }; out.push(g); }
    g.states.push({ code: e.stateCode, name: e.stateName, href: `/codes#state-${e.stateCode}` });
  }
  return out;
}
export interface CodesOption { label: string; slug: string; href: string; detail: string }
/** One option per network in the registry, in registry order. */
export function networkCodeOptions(networks: NetworkCodes[] = NETWORK_CODES): CodesOption[] {
  return networks.map((n) => {
    const slug = codesAnchorSlug(n.network);
    return { label: n.network, slug, href: `/codes/networks#network-${slug}`, detail: `${n.entries.length} codes` };
  });
}
/** One option per bank in the codes registry (the full bank list), in registry order. */
export function bankCodeOptions(banks: BankUssdEntry[] = BANK_USSD_CODES): CodesOption[] {
  return banks.map((b) => {
    const slug = codesAnchorSlug(b.bank);
    return { label: b.bank, slug, href: `/codes/banks#bank-${slug}`, detail: b.status === "listed" ? b.ussdCode! : "Under review" };
  });
}

// ── Guide "recently checked" ────────────────────────────────────────────────
/** The most recent source-check date behind a guide: the latest
 *  lastCheckedAt among the registry sources its claims cite. Null when
 *  no cited source has been checked yet — sorts last, never invented. */
export function guideCheckedDate(g: Guide, lookup: (code: string) => { lastCheckedAt?: string | null } | undefined = sourceByCode): string | null {
  let best: string | null = null;
  for (const claim of g.claims) {
    for (const code of claim.sourceCodes) {
      const d = lookup(code)?.lastCheckedAt ?? null;
      if (d && (!best || d > best)) best = d;
    }
  }
  return best;
}
