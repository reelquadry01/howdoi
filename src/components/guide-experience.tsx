"use client";
import { useEffect, useRef, useState } from "react";
import {
  allDone, countDone, hasResumable, mergeProgress, parseProgress, progressKey, resumeStep,
  type GuideProgress,
} from "@/lib/guide-progress";
import { IconChecklist, IconSteps } from "@/components/icons";
import { useLanguage } from "@/components/language";
import { SceneTransfer } from "@/components/art";

/**
 * Interactive guide experience — progressive enhancement over the fully
 * server-rendered guide. Initial render (and every no-JS visit) is the
 * complete "Read all" guide; hydration adds step-by-step mode, tickable
 * "You will need" items and resumable on-device progress. ONE progress
 * store per guide (see lib/guide-progress) — the need-list ticks, the
 * step done-marks and the step position all live in the same record, so
 * there is never a second, competing checklist.
 */

function readRaw(key: string): string | null {
  if (typeof window === "undefined") return null;
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function useGuideProgress(slug: string, version: number) {
  const key = progressKey(slug);
  // Same initialiser pattern as the rest of the codebase (client.tsx):
  // read the on-device record at first render. On the server there is no
  // storage, so prerendered HTML is always the untouched "Read all" guide —
  // which is exactly what a no-JS visitor keeps.
  const [initial] = useState(() => parseProgress(readRaw(key)));
  const [progress, setProgress] = useState<GuideProgress>(initial.progress);
  const loaded = true;
  const versionChanged = initial.hasSaved && initial.progress.version !== undefined && initial.progress.version !== version;
  // Cross-component sync: several components on a guide page share this one
  // store (need list, steps, the parcel scene). A save dispatches a
  // same-window event (storage events only fire in OTHER tabs) so every
  // reader re-reads the record instead of showing stale progress.
  useEffect(() => {
    const sync = () => setProgress(parseProgress(readRaw(key)).progress);
    const onCustom = (e: Event) => { if ((e as CustomEvent<{ key?: string }>).detail?.key === key) sync(); };
    const onStorage = (e: StorageEvent) => { if (e.key === key) sync(); };
    window.addEventListener("howdoi-progress", onCustom);
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener("howdoi-progress", onCustom); window.removeEventListener("storage", onStorage); };
  }, [key]);
  const save = (patch: Partial<GuideProgress>) => {
    const next = mergeProgress(readRaw(key), patch, version);
    setProgress(next);
    try {
      window.localStorage.setItem(key, JSON.stringify({ guideSlug: slug, ...next }));
      window.dispatchEvent(new CustomEvent("howdoi-progress", { detail: { key } }));
    } catch {}
  };
  return { progress, loaded, versionChanged, save };
}

/** Tickable "You will need" list — tick things off as you gather them,
 *  before you start the steps. Saved on this device only, and says so. */
export function NeedChecklist({ slug, version, items }: { slug: string; version: number; items?: string[] }) {
  const { progress, loaded, save } = useGuideProgress(slug, version);
  const list = items ?? [];
  const ticked = list.filter((i) => progress.need[i]).length;
  return (
    <section aria-labelledby="need-h" className="mt-6 rounded-md border border-line bg-white p-5">
      <h2 id="need-h" className="flex items-center gap-2 font-serif text-xl font-bold">
        <IconChecklist className="h-6 w-6 text-pine" />You will need
      </h2>
      {list.length ? (
        <>
          <p className="mt-1 text-ink-soft" role="status" aria-live="polite">
            {loaded ? `${ticked} of ${list.length} gathered. Ticks are saved on this device only.` : "Tick each one as you gather it."}
          </p>
          <ul className="mt-3 space-y-2">{list.map((item) => (
            <li key={item}>
              <label className="need-item touch flex cursor-pointer items-start gap-3 rounded border border-line p-3 hover:bg-mint-soft">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0"
                  checked={!!progress.need[item]}
                  onChange={(e) => save({ need: { ...progress.need, [item]: e.target.checked } })}
                />
                <span className={progress.need[item] ? "line-through opacity-70" : ""}>{item}</span>
              </label>
            </li>))}
          </ul>
        </>
      ) : (
        <p className="mt-2">Nothing special — just the details of what happened (dates, amounts and any reference numbers).</p>
      )}
    </section>
  );
}

export interface StepEvidence { publisher: string; domain: string; url: string; status: string; checked: string | null }
export interface StepView { id: string; text: string; evidence: StepEvidence[] }

function EvidenceLine({ evidence }: { evidence: StepEvidence[] }) {
  if (!evidence.length) return null;
  return (
    <div className="mt-3 border-t border-line pt-3 text-[0.95rem] text-ink-soft">
      {evidence.map((e, i) => (
        <p key={i} className="mt-1 first:mt-0">
          Source:{" "}
          <a className="font-medium text-pine underline" href={e.url} target="_blank" rel="noopener noreferrer">
            {e.publisher}
          </a>{" "}
          (<span className="font-mono text-[0.9em] [overflow-wrap:anywhere]">{e.domain}</span>)
          {" "}· Status: {e.status}
          {e.checked ? <> · Checked: {e.checked}</> : null}
        </p>
      ))}
    </div>
  );
}

export function GuideSteps({
  slug, version, steps, extras, finish,
}: {
  slug: string; version: number; steps: StepView[];
  /** Server-rendered extras per step index (official portal buttons, letter links, verification notes). */
  extras?: (React.ReactNode | null)[];
  /** Shown at the final step in step-by-step mode (the "still stuck" offer). */
  finish?: React.ReactNode;
}) {
  const { t } = useLanguage();
  const { progress, loaded, versionChanged, save } = useGuideProgress(slug, version);
  const [bannerGone, setBannerGone] = useState(false);
  const stepIds = steps.map((s) => s.id);
  const doneCount = countDone(progress.done, stepIds);
  const resumable = loaded && !bannerGone && hasResumable(progress, stepIds);
  const current = Math.min(progress.step, steps.length - 1);
  const headingRef = useRef<HTMLParagraphElement>(null);
  const interacted = useRef(false);

  useEffect(() => {
    if (interacted.current && progress.mode === "step") headingRef.current?.focus();
  }, [progress.step, progress.mode]);

  const goTo = (idx: number) => {
    interacted.current = true; setBannerGone(true);
    save({ mode: "step", step: Math.max(0, Math.min(idx, steps.length - 1)) });
  };
  const setMode = (mode: "all" | "step") => { interacted.current = true; setBannerGone(true); save({ mode }); };
  const toggleDone = (id: string, checked: boolean) => save({ done: { ...progress.done, [id]: checked } });

  return (
    <section id="steps" aria-labelledby="steps-h" className="mt-10 scroll-mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="steps-h" className="flex items-center gap-2 font-serif text-2xl font-bold">
          <IconSteps className="h-6 w-6 text-pine" />Steps
        </h2>
        <div className="no-print notranslate flex gap-2" translate="no" role="group" aria-label="How to read the steps">
          <button
            type="button" aria-pressed={progress.mode === "all"} onClick={() => setMode("all")}
            className={`touch rounded-md px-4 py-2 font-semibold ${progress.mode === "all" ? "bg-pine text-white" : "border border-pine text-pine hover:bg-mint-soft"}`}
          >{t("guideReadAll")}</button>
          <button
            type="button" aria-pressed={progress.mode === "step"} onClick={() => setMode("step")}
            className={`touch rounded-md px-4 py-2 font-semibold ${progress.mode === "step" ? "bg-pine text-white" : "border border-pine text-pine hover:bg-mint-soft"}`}
          >{t("guideStepByStep")}</button>
        </div>
      </div>

      {resumable ? (
        <div className="result-in no-print mt-4 rounded-md border border-pine/40 bg-mint-soft p-4" role="status">
          <p><strong>You left off at Step {resumeStep(progress, stepIds) + 1} of {steps.length}.</strong> {doneCount} of {steps.length} steps marked done — saved on this device only.</p>
          <button type="button" onClick={() => goTo(resumeStep(progress, stepIds))}
            className="touch mt-2 rounded-md bg-pine px-4 py-2 font-semibold text-white hover:bg-pine-dark">
            Continue from Step {resumeStep(progress, stepIds) + 1}
          </button>
        </div>
      ) : null}
      {versionChanged ? (
        <p className="mt-4 rounded bg-amber-bg p-3 text-[0.95rem]">This guide changed since you last saved progress. Your ticks were kept for steps that still exist — check each step again.</p>
      ) : null}

      {progress.mode === "step" ? (
        <div className="no-print mt-4">
          <p className="font-medium" role="status" aria-live="polite">Step {current + 1} of {steps.length} · {doneCount} marked done</p>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-mint-soft" role="progressbar"
            aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={current + 1}
            aria-label={`Step ${current + 1} of ${steps.length}`}>
            <div className="h-full bg-pine motion-safe:transition-all motion-safe:duration-300"
              style={{ width: `${((current + 1) / steps.length) * 100}%` }} />
          </div>
        </div>
      ) : (
        <p className="mt-2 text-ink-soft" role="status" aria-live="polite">
          {loaded ? `${doneCount} of ${steps.length} steps marked done. Progress is saved on this device only.` : "Follow the steps in order."}
        </p>
      )}

      <ol className="mt-4 space-y-4">
        {steps.map((s, i) => {
          const hiddenInStepMode = progress.mode === "step" && i !== current;
          return (
            <li key={s.id} hidden={hiddenInStepMode}
              className={`rounded-md border border-line bg-white p-5 ${hiddenInStepMode ? "print:block" : ""} ${progress.mode === "step" && i === current ? "step-enter" : ""}`}>
              <p ref={i === current ? headingRef : undefined} tabIndex={i === current ? -1 : undefined}
                className="text-[1.05rem] outline-none">
                <span className="signpost-num mr-2" aria-hidden="true">{i + 1}</span>
                <span className="sr-only">Step {i + 1}: </span>{s.text}
              </p>
              <EvidenceLine evidence={s.evidence} />
              {extras?.[i] ?? null}
              <label className="no-print notranslate touch mt-4 flex cursor-pointer items-center gap-3 border-t border-line pt-3 font-medium hover:text-pine" translate="no">
                <input type="checkbox" className="h-5 w-5 shrink-0"
                  checked={!!progress.done[s.id]}
                  onChange={(e) => toggleDone(s.id, e.target.checked)} />
                {t("guideDoneThisStep")}
              </label>
            </li>
          );
        })}
      </ol>

      {progress.mode === "step" ? (
        <div className="no-print mt-5">
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={current === 0} onClick={() => goTo(current - 1)}
              className="touch rounded-md border border-pine px-5 py-2 font-semibold text-pine hover:bg-mint-soft disabled:cursor-not-allowed disabled:opacity-40">
              ← Back
            </button>
            {current < steps.length - 1 ? (
              <button type="button" onClick={() => goTo(current + 1)}
                className="touch rounded-md bg-pine px-5 py-2 font-semibold text-white hover:bg-pine-dark">
                Next step →
              </button>
            ) : null}
          </div>
          {current === steps.length - 1 ? (
            <div className="mt-5">
              <p className="font-semibold">That is the last step.</p>
              {finish ?? (
                <p className="mt-1">If it still does not work, use the <a className="font-semibold text-pine underline" href="#still-stuck">Still stuck?</a> section below.</p>
              )}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="no-print mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => save({ done: {}, step: 0 })}
          className="btn-press touch rounded-md border border-pine px-4 py-2 font-semibold text-pine hover:bg-mint-soft">
          Start again (clear my step ticks)
        </button>
        <button type="button" onClick={() => window.print()}
          className="touch rounded-md border border-line px-4 py-2">
          Print this guide
        </button>
      </div>
    </section>
  );
}

/**
 * Two-state hanging parcel (Concept C's deferred moment, built under
 * ADR-012): the failed-transfer guide's spot scene, driven by the SAME
 * on-device progress store as the steps. The parcel hangs while any step
 * is unmarked; when every step is marked done it lands — one calm CSS
 * transform transition on the SVG group, no JS animation, nothing moves
 * under reduced-motion (global rule). Without JS the scene simply shows
 * the hanging state, which is the honest default for a fresh visit.
 */
export function GuideParcel({ slug, version, stepIds }: { slug: string; version: number; stepIds: string[] }) {
  const { progress } = useGuideProgress(slug, version);
  const landed = allDone(progress.done, stepIds);
  return (
    <figure className="uli-frame mt-5 rounded-md p-3 pb-5">
      <div className="h-36 sm:h-44"><SceneTransfer landed={landed} /></div>
      <figcaption className="mt-1 text-[0.95rem] text-ink-soft" aria-live="polite">
        {landed
          ? "You have marked every step done — the parcel has landed. If the money itself still has not arrived, the “Still stuck?” section below is your next move."
          : "You sent the money. It has not landed. Here is what to do, in order."}
      </figcaption>
    </figure>
  );
}
