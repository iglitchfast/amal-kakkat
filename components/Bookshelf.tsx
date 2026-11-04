"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/site";
export default function Bookshelf() {
  const [sel,setSel] = useState<string|null>(null); const r = useReducedMotion();
  const p = projects.find(x=>x.slug===sel);
  return (<div>
    <div role="list" className="flex items-end gap-2 md:gap-3 overflow-x-auto border-b-4 border-clay/70 px-1 pt-10">
      {projects.map(b=>{ const on=b.slug===sel; return (
        <motion.button key={b.slug} role="listitem" aria-pressed={on} aria-label={`Open case study: ${b.title}`}
          onClick={()=>setSel(on?null:b.slug)} animate={r?{}:{y:on?-22:0,rotate:on?-3:0}} whileHover={r?{}:{y:-12}}
          transition={{type:"spring",stiffness:260,damping:20}} style={{height:b.height,background:b.tone}}
          className="shrink-0 w-14 md:w-20 rounded-t-sm flex items-center justify-center text-char shadow-[inset_-6px_0_0_rgba(0,0,0,.18)]">
          <span className="font-display text-xl md:text-2xl [writing-mode:vertical-rl] rotate-180 tracking-wide">{b.title}</span>
        </motion.button>);})}
    </div>
    <div aria-live="polite" className="min-h-[14rem] pt-8">
      <AnimatePresence mode="wait">
        {p ? <motion.article key={p.slug} initial={r?false:{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="max-w-2xl">
          <h3 className="font-display text-5xl">{p.title}</h3>
          <p className="mt-3 text-lg text-ash">{p.tagline}</p>
          {([["Problem",p.problem],["Approach",p.approach],["Outcome",p.outcome]] as const).map(([k,v])=>v&&
            <div key={k} className="mt-5"><h4 className="text-xs uppercase tracking-widest text-clay">{k}</h4><p>{v}</p></div>)}
          {p.stack&&<p className="mt-5 text-sm text-ash">{p.stack.join(" · ")}</p>}
          {p.link&&<a href={p.link} className="mt-5 inline-flex gap-2 items-center text-clay underline">Repository <ExternalLink size={14}/></a>}
        </motion.article> : <p key="hint" className="text-ash">Select a book to read its case study.</p>}
      </AnimatePresence>
    </div>
  </div>);
}
