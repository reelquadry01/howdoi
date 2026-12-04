"use client";
import { useState } from "react";
import { addCalendarDays,calendarDays } from "@/lib/preparation-tools";
export function DeadlineCalculator(){
 const [start,setStart]=useState("");const [end,setEnd]=useState("");const [days,setDays]=useState("");const [mode,setMode]=useState("add");
 const result=mode==="add"?(days.trim()?addCalendarDays(start,Number(days)):null):calendarDays(start,end);
 const cls="ui-field";
 return <div className="mt-5 space-y-4"><label htmlFor="date-mode" className="block font-medium">Calculation</label><select id="date-mode" className={cls} value={mode} onChange={e=>setMode(e.target.value)}><option value="add">Add calendar days to a date</option><option value="between">Count days between two dates</option></select><div><label htmlFor="date-start">Start date</label><input id="date-start" type="date" className={cls} value={start} onChange={e=>setStart(e.target.value)}/></div>{mode==="add"?<div><label htmlFor="date-days">Number of days (negative to subtract)</label><input id="date-days" type="number" step="1" min="-36500" max="36500" className={cls} value={days} onChange={e=>setDays(e.target.value)}/></div>:<div><label htmlFor="date-end">End date</label><input id="date-end" type="date" className={cls} value={end} onChange={e=>setEnd(e.target.value)}/></div>}<section aria-live="polite" className="ui-panel"><p className="text-sm">Result</p><p className="ui-kpi-value">{result===null?"Enter valid dates and whole days":typeof result==="number"?result+" calendar days":result}</p></section><p className="text-sm">Calendar days only; the start date is day zero. This is not a legal or regulatory deadline calculator and does not exclude weekends or public holidays.</p></div>;
}
