import { describe, expect, it } from "vitest";
import {
  countDone, hasResumable, mergeProgress, parseProgress, progressKey, resumeStep,
} from "@/lib/guide-progress";

const ids = ["a", "b", "c"];

describe("guide progress store (interactive guides)", () => {
  it("uses the legacy checklist key so old progress survives", () => {
    expect(progressKey("failed-bank-transfer")).toBe("howdoi-checklist-failed-bank-transfer");
  });

  it("parses legacy checklist records (done only) without losing ticks", () => {
    const raw = JSON.stringify({ guideSlug: "x", version: 1, done: { a: true }, savedAt: "2026-12-03T00:00:00Z" });
    const { progress, hasSaved } = parseProgress(raw);
    expect(hasSaved).toBe(true);
    expect(progress.done).toEqual({ a: true });
    expect(progress.need).toEqual({});
    expect(progress.step).toBe(0);
    expect(progress.mode).toBe("all");
  });

  it("survives corrupt storage", () => {
    const { progress, hasSaved } = parseProgress("{not json");
    expect(hasSaved).toBe(false);
    expect(progress.done).toEqual({});
  });

  it("merge never clobbers another component's fields", () => {
    const stored = JSON.stringify({ version: 1, done: { a: true }, need: {}, step: 2, mode: "step" });
    const merged = mergeProgress(stored, { need: { "bank app": true } }, 1);
    expect(merged.done).toEqual({ a: true }); // steps component's write kept
    expect(merged.need).toEqual({ "bank app": true }); // need-list patch applied
    expect(merged.step).toBe(2);
  });

  it("resume lands on the first undone step when the stored step is done", () => {
    const p = { done: { a: true, b: true }, need: {}, step: 1, mode: "step" as const };
    expect(resumeStep(p, ids)).toBe(2);
  });

  it("resume keeps the stored step when it is not done yet", () => {
    const p = { done: { a: true }, need: {}, step: 2, mode: "step" as const };
    expect(resumeStep(p, ids)).toBe(2);
  });

  it("resumable only when started but not finished", () => {
    expect(hasResumable({ done: {}, need: {}, step: 0, mode: "all" }, ids)).toBe(false);
    expect(hasResumable({ done: { a: true }, need: {}, step: 0, mode: "all" }, ids)).toBe(true);
    expect(hasResumable({ done: { a: true, b: true, c: true }, need: {}, step: 2, mode: "step" }, ids)).toBe(false);
    expect(countDone({ a: true, c: true }, ids)).toBe(2);
  });
});
