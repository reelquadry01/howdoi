"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    __howdoiGtInitSlot?: (id: string) => void;
    __howdoiRequestTranslate?: ()=>void;
    __howdoiTranslateState?: "idle"|"loading"|"ready"|"error";
  }
}

/**
 * One Google Translate gadget slot. The gadget is created by the
 * loader's init callback (google-translate-loader.tsx) for slots
 * present at load, or by this effect for slots mounted afterwards
 * (the mobile menu). If Google's script never arrives (blocked,
 * offline, filtered network) the slot stays empty and invisible —
 * the site remains fully usable in English, which is the graceful
 * degradation the owner was promised; there is deliberately no
 * error state and no reserved layout box.
 */
export function GoogleTranslateSlot({ id }: { id: string }) {
  useEffect(() => {
    window.__howdoiGtInitSlot?.(id);
  }, [id]);
  return <div id={id} className="howdoi-gt-slot" aria-label="Google Translate" />;
}

/**
 * The labelled control placed in the header, the mobile menu and
 * the footer: our word "Translate", Google's gadget, and — in the
 * footer — the honest one-liner about what the widget is, linking
 * to the full disclosure on /privacy. The gadget's own "Powered by
 * Google Translate" attribution is part of Google's UI and is kept
 * as their terms require.
 *
 * The wrapper is `notranslate`: the gadget is a control, not page
 * content, and our dictionary chrome around it is never machine-
 * translated (see src/lib/google-translate.ts for the division of
 * labour).
 */
export function GoogleTranslateControl({ id, variant = "header" }: { id: string; variant?: "header" | "footer" }) {
  const [state,setState]=useState<"idle"|"loading"|"ready"|"error">("idle");
  useEffect(()=>{const sync=()=>setState(window.__howdoiTranslateState??"idle");sync();window.addEventListener("howdoi:translate-state",sync);return ()=>window.removeEventListener("howdoi:translate-state",sync);},[]);
  const enable=state!=="ready"?<button type="button" className="touch rounded border border-current px-2 text-sm" disabled={state==="loading"} onClick={()=>window.__howdoiRequestTranslate?.()}>{state==="loading"?"Loading translation…":state==="error"?"Retry translation":"Enable translation"}</button>:null;
  if (variant === "footer") {
    return (
      <div className="notranslate" translate="no">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">Translate</span>{enable}
          <GoogleTranslateSlot id={id} />
        </div>
        <p className="mt-1 text-sm text-ink-soft">
          Page translation by Google Translate — machine translation can make mistakes, and the English version is the checked one.{" "}
          <Link className="underline" href="/privacy">How this affects your privacy</Link>
        </p>
      </div>
    );
  }
  return (
    <span className="notranslate inline-flex items-center gap-2" translate="no">
      <span className="text-[0.95rem] font-medium text-mint-soft">Translate</span>
      {enable}<span className="gt-on-dark"><GoogleTranslateSlot id={id} /></span>
    </span>
  );
}
