import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { GUIDES, SOURCES } from "@/lib/data";
import { COMPLAINT_CONTACTS as CONTACTS } from "@/lib/contacts";
import {
  CONTACT_PUBLIC_NOTES,
  HISTORY_PUBLIC_NOTES,
  SOURCE_PUBLIC_NOTES,
  SOURCES_WITHOUT_PUBLIC_NOTE,
  contactPublicNote,
  historyPublicNote,
  sourcePublicNote,
} from "@/lib/public-notes";

/**
 * REGRESSION LOCK — internal notes must never reach public surfaces.
 *
 * Owner rule (2026-12-04): no raw machine/process data in user-facing
 * surfaces. Registry `caveat` (sources), `notes` (contacts) and
 * `history[].note` (guides) are STAFF records — verification pass logs,
 * checker mechanics, staff names, HTTP codes, editorial instructions.
 * Renderers may only emit the hand-written plain-fact notes in
 * src/lib/public-notes.ts.
 *
 * Three locks:
 *  1. Coverage — every registry entry resolves to a public note (or is an
 *     explicitly listed no-note source), so a new entry can't silently
 *     fall back to internal text.
 *  2. Renderer discipline — the components/pages that show notes import
 *     from public-notes and never touch the internal fields.
 *  3. Export scan — when a static export exists in out/, every HTML file
 *     (except the staff-only /admin area) is scanned for internal-narration
 *     patterns. Narration patterns are banned in the raw HTML (including
 *     embedded payloads); registry IDs are banned in visible text (script
 *     payloads stripped) — they serve the user nowhere as reference codes.
 */

export const INTERNAL_NARRATION_PATTERNS: { label: string; re: RegExp }[] = [
  { label: "staff name Sule", re: /\bSule\b/ },
  { label: "staff name Yewande", re: /\bYewande\b/ },
  { label: "staff name Osas", re: /\bOsas\b/ },
  { label: "staff name Damilola", re: /\bDamilola\b/ },
  { label: "staff name Kamsi", re: /\bKamsi\b/ },
  { label: "staff name Chinedu", re: /\bChinedu\b/ },
  { label: "staff name Adaugo", re: /\bAdaugo\b/ },
  { label: "staff names Efe/Temi", re: /\bEfe\b|\bTemi\b/ },
  { label: "verification pass numbering", re: /\bPASS \d/ },
  { label: "HTTP status code", re: /\bHTTP [45]\d\d\b/ },
  { label: "work owed", re: /\bowed\b/i },
  { label: "automated checks", re: /automated checks?/i },
  { label: "fetched live", re: /fetched live/i },
  { label: "re-fetched", re: /re-fetched/i },
  { label: "raw verdict enum genuine_verified", re: /genuine_verified/ },
  { label: "raw status enum needs_review", re: /needs_review/ },
  { label: "raw status enum content_retrieved", re: /content_retrieved/ },
  { label: "corroboration pass", re: /corroboration pass/i },
  { label: "the checker", re: /\bthe checker\b/i },
  { label: "the fetcher", re: /\bthe fetcher\b/i },
  { label: "in this pass", re: /in this pass/i },
  { label: "editorial desk", re: /editorial desk/i },
  { label: "vertical-slice", re: /vertical-slice/i },
  { label: "known CBN leak sentence", re: /Portal access\/tracking is distinct/ },
];

const REGISTRY_ID_PATTERN = /\bNG-[A-Z]{2,}-\d{2}\b/;

describe("public notes coverage", () => {
  it("every source resolves to a public note or is explicitly note-less", () => {
    for (const s of SOURCES) {
      if (SOURCES_WITHOUT_PUBLIC_NOTE.has(s.registryCode)) {
        expect(sourcePublicNote(s), s.registryCode).toBeNull();
      } else {
        expect(sourcePublicNote(s), s.registryCode).toBeTruthy();
      }
    }
    // No orphan notes for sources that no longer exist.
    for (const code of Object.keys(SOURCE_PUBLIC_NOTES)) {
      expect(SOURCES.some((s) => s.registryCode === code), code).toBe(true);
    }
  });

  it("every contact with an internal note resolves to a public note", () => {
    for (const c of CONTACTS) {
      if (c.notes) expect(contactPublicNote(c), c.id).toBeTruthy();
    }
    for (const id of Object.keys(CONTACT_PUBLIC_NOTES)) {
      expect(CONTACTS.some((c) => c.id === id), id).toBe(true);
    }
  });

  it("every guide history entry resolves to a public note", () => {
    let count = 0;
    for (const g of GUIDES) {
      g.history.forEach((_, i) => {
        count++;
        expect(historyPublicNote(g.slug, i), `${g.slug}|${i}`).toBeTruthy();
      });
    }
    expect(Object.keys(HISTORY_PUBLIC_NOTES).length).toBe(count);
  });

  it("the public notes themselves contain no internal narration", () => {
    const all = [
      ...Object.values(SOURCE_PUBLIC_NOTES),
      ...Object.values(CONTACT_PUBLIC_NOTES),
      ...Object.values(HISTORY_PUBLIC_NOTES),
    ];
    for (const note of all) {
      for (const { label, re } of INTERNAL_NARRATION_PATTERNS) {
        expect(re.test(note), `${label} in: ${note.slice(0, 80)}`).toBe(false);
      }
      expect(REGISTRY_ID_PATTERN.test(note), note.slice(0, 80)).toBe(false);
    }
  });
});

describe("renderer discipline", () => {
  const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

  it("note renderers use public-notes and never the internal fields", () => {
    const ui = read("src/components/ui.tsx");
    expect(ui).toContain("sourcePublicNote");
    expect(ui).not.toContain(".caveat");

    const links = read("src/components/official-links-client.tsx");
    expect(links).toContain("sourcePublicNote");
    expect(links).not.toContain(".caveat");
    expect(links).not.toContain("Registry:");

    const contacts = read("src/app/complaint-contacts/page.tsx");
    expect(contacts).toContain("contactPublicNote");
    expect(contacts).not.toContain("contact.notes");

    const history = read("src/app/guides/[slug]/history/page.tsx");
    expect(history).toContain("historyPublicNote");
    expect(history).not.toContain("h.note");
  });
});

const OUT_DIR = join(process.cwd(), "out");

function htmlFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...htmlFiles(p));
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

const visibleText = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ");

describe.skipIf(!existsSync(OUT_DIR))("static export scan (out/ present)", () => {
  it("no internal narration or registry IDs in any user-facing page", () => {
    const files = htmlFiles(OUT_DIR).filter((f) => !f.includes(`${join("out", "admin")}`));
    expect(files.length).toBeGreaterThan(50);
    const failures: string[] = [];
    for (const f of files) {
      const raw = readFileSync(f, "utf8");
      for (const { label, re } of INTERNAL_NARRATION_PATTERNS) {
        if (re.test(raw)) failures.push(`${f}: ${label}`);
      }
      if (REGISTRY_ID_PATTERN.test(visibleText(raw))) failures.push(`${f}: registry ID in visible text`);
    }
    expect(failures).toEqual([]);
  });
});
