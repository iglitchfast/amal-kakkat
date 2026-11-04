"use client";
import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { offers, site } from "@/data/site";
export default function Contact() {
  const [sel,setSel] = useState<string[]>([]);
  const tog = (id:string)=>setSel(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
  const names = offers.filter(o=>sel.includes(o.id)).map(o=>o.t);
  const href = site.email ? `mailto:${site.email}?subject=${encodeURIComponent("Hello Amal")}&body=${encodeURIComponent(`Hi Amal,\n\nI’m interested in: ${names.join(", ")}.\n\n`)}` : "";
  const doors = [[site.github,"GitHub",Github],[site.linkedin,"LinkedIn",Linkedin],[site.email&&`mailto:${site.email}`,"Email",Mail]] as const;
  return (<div>
    <h3 className="text-2xl font-display mb-5">Work with me</h3>
    <div className="grid sm:grid-cols-2 gap-4">{offers.map(o=>{const on=sel.includes(o.id);return(
      <button key={o.id} aria-pressed={on} onClick={()=>tog(o.id)} className={`text-left p-6 rounded border transition-colors ${on?"bg-clay border-clay text-char":"border-bone/30 hover:border-clay"}`}>
        <span className="font-display text-2xl">{o.t}</span><p className="text-sm mt-2 opacity-80">{o.d}</p>
        <span className="text-xs mt-4 block">{on?"Added ✓":"Add +"}</span></button>);})}</div>
    <div className="mt-6 flex items-center gap-4 flex-wrap">
      {href?<a href={href} aria-disabled={!sel.length} className={`px-6 py-3 rounded-full bg-bone text-char ${sel.length?"":"opacity-40 pointer-events-none"}`}>Send message ({sel.length})</a>
        :<span className="border border-dashed border-bone/40 px-4 py-2 rounded text-sm text-sand">Add your email in data/site.ts to enable sending</span>}</div>
    <ul className="mt-14 flex flex-wrap gap-3">{doors.map(([h,l,I])=>h?<li key={l}><a href={h} className="flex gap-2 items-center border border-bone/30 px-5 py-3 rounded-full hover:border-clay hover:text-clay"><I size={18}/>{l}</a></li>:null)}</ul>
  </div>);
}
