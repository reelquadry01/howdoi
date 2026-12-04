"use client";
import {useEffect} from "react";
export function SwRegister(){
 useEffect(()=>{
  if(!("serviceWorker" in navigator))return;
  const register=()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{});};
  if(document.readyState==="complete"){const timer=window.setTimeout(register,0);return ()=>window.clearTimeout(timer);}
  window.addEventListener("load",register,{once:true});
  return ()=>window.removeEventListener("load",register);
 },[]);
 return null;
}
