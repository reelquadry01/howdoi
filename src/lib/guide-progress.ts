/**
 * On-device guide progress — the ONE store behind the interactive guide
 * experience (step-by-step position, steps marked done, "you will need"
 * ticks). Pure helpers so the merge/parse/resume logic is unit-tested;
 * the client components own the actual localStorage reads/writes.
 *
 * Storage key stays `howdoi-checklist-<slug>` — the same key the original
 * checklist used, so progress saved by earlier versions is kept, and the
 * Saved page's "clear all saved data" still clears it.
 */
export interface GuideProgress {
  version?: number;
  done: Record<string, boolean>;
  need: Record<string, boolean>;
  step: number;
  mode: "all" | "step";
  savedAt?: string;
}

export const emptyProgress = (): GuideProgress => ({ done: {}, need: {}, step: 0, mode: "all" });

export const progressKey = (slug: string): string => `howdoi-checklist-${slug}`;

export function parseProgress(raw: string | null): { progress: GuideProgress; versionChanged: boolean; hasSaved: boolean } {
  if (!raw) return { progress: emptyProgress(), versionChanged: false, hasSaved: false };
  try {
    const p = JSON.parse(raw) as Partial<GuideProgress> & { version?: number };
    return {
      progress: {
        version: p.version,
        done: p.done ?? {},
        need: p.need ?? {},
        step: typeof p.step === "number" && p.step >= 0 ? Math.floor(p.step) : 0,
        mode: p.mode === "step" ? "step" : "all",
        savedAt: p.savedAt,
      },
      versionChanged: false, // caller compares versions — kept here for shape stability
      hasSaved: true,
    };
  } catch {
    return { progress: emptyProgress(), versionChanged: false, hasSaved: false };
  }
}

/** Merge a patch into whatever is currently stored (another component on the
 *  same page may have written since this one loaded — never clobber it). */
export function mergeProgress(raw: string | null, patch: Partial<GuideProgress>, version: number): GuideProgress {
  const { progress } = parseProgress(raw);
  return {
    ...progress,
    ...patch,
    done: patch.done ?? progress.done,
    need: patch.need ?? progress.need,
    version,
    savedAt: new Date().toISOString(),
  };
}

/** Where "Continue" should land: the stored step if it's still ahead of the
 *  finished ones, else the first step not yet marked done. */
export function resumeStep(progress: GuideProgress, stepIds: string[]): number {
  if (!stepIds.length) return 0;
  const stored = Math.min(progress.step, stepIds.length - 1);
  const firstUndone = stepIds.findIndex((id) => !progress.done[id]);
  if (firstUndone === -1) return stored; // everything done — stay where they were
  return Math.max(stored, 0) === stored && progress.done[stepIds[stored]] ? firstUndone : stored;
}

export const countDone = (done: Record<string, boolean>, ids: string[]): number =>
  ids.filter((id) => done[id]).length;

/** Every step marked done — drives the two-state hanging parcel (ADR-012):
 *  the parcel lands only when this is true. An empty step list never lands. */
export const allDone = (done: Record<string, boolean>, ids: string[]): boolean =>
  ids.length > 0 && countDone(done, ids) === ids.length;

/** True when there is something worth offering "continue" for. */
export const hasResumable = (progress: GuideProgress, stepIds: string[]): boolean => {
  const doneCount = countDone(progress.done, stepIds);
  return (progress.step > 0 || doneCount > 0) && doneCount < stepIds.length;
};
