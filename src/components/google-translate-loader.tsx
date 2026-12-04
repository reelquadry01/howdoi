"use client";
import {useEffect} from "react";
import {GOOGLE_TRANSLATE_SCRIPT_SRC,googleTranslateIncludedLanguages} from "@/lib/google-translate";
type TranslateWindow=Window & {google?:{translate?:{TranslateElement?:{new(options:Record<string,unknown>,id:string):unknown;InlineLayout:{SIMPLE:unknown}}}};googleTranslateElementInit?:()=>void;__howdoiTranslateState?:"idle"|"loading"|"ready"|"error";__howdoiRequestTranslate?:()=>void};
export function GoogleTranslateLoader(){
 useEffect(()=>{
 const w=window as TranslateWindow;
 const report=(state:"idle"|"loading"|"ready"|"error")=>{w.__howdoiTranslateState=state;w.dispatchEvent(new Event("howdoi:translate-state"));};
 w.__howdoiGtInitSlot=(id:string)=>{
  const el=document.getElementById(id);const Element=w.google?.translate?.TranslateElement;
  if(!el||el.hasAttribute("data-gt-init")||!Element)return;
  el.setAttribute("data-gt-init","1");
  try{new Element({pageLanguage:"en",includedLanguages:googleTranslateIncludedLanguages(),layout:Element.InlineLayout.SIMPLE,autoDisplay:false},id);}catch{el.removeAttribute("data-gt-init");}
 };
 w.googleTranslateElementInit=()=>{
  report("ready");
  document.querySelectorAll<HTMLElement>(".howdoi-gt-slot").forEach(el=>w.__howdoiGtInitSlot?.(el.id));
 };
 w.__howdoiRequestTranslate=()=>{
  if(w.__howdoiTranslateState==="ready"||w.__howdoiTranslateState==="loading")return;
  const old=document.getElementById("howdoi-gt-element");old?.remove();
  report("loading");
  const script=document.createElement("script");script.id="howdoi-gt-element";script.src=GOOGLE_TRANSLATE_SCRIPT_SRC;script.async=true;
  script.onerror=()=>report("error");
  script.onload=()=>{if(w.google?.translate?.TranslateElement&&w.__howdoiTranslateState!=="ready")w.googleTranslateElementInit?.();};
  document.head.appendChild(script);
 };
 return ()=>{delete w.__howdoiRequestTranslate;};
 },[]);
 return null;
}
