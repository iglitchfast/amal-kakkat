"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/site";
import Ph from "./Ph";
export default function Bookshelf() {
  const [sel,setSel] = useState<string|null>(null); const r = useReducedMotion();
  const p = projects.find(x=>x.slug===sel);
  return (<div>
    <div role="list" className="flex items-end gap-2 md:gap-3 overflow-x-auto px-2 pt-16 pb-0">
      {projects.map(b=>{ const on=b.slug===sel; const dark=b.tone!=="#D9CDB8"; return (
        <motion.button key={b.slug} role="listitem" aria-pressed={on} aria-label={`Open ${b.title}`} onClick={()=>setSel(on?null:b.slug)}
          animate={r?{}:{y:on?-30:0,rotate:on?-5:0}} whileHover={r?{}:{y:on?-30:-14}} transition={{type:"spring",stiffness:240,damping:18}}
          style={{width:b.w,height:b.h,background:b.tone,transformOrigin:"bottom left"}}
          className={`shrink-0 rounded-t flex flex-col items-center justify-between py-5 shadow-[inset_-8px_0_0_rgba(0,0,0,.16)] ${dark?"text-bone":"text-char"}`}>
          <span className="text-[10px] tracking-widest">{String(projects.indexOf(b)+1).padStart(2,"0")}</span>
          <span className="font-display text-2xl [writing-mode:vertical-rl] rotate-180">{b.title}</span><span className="text-clay">✺</span>
        </motion.button>);})}
    </div>
    <div className="h-3 bg-char rounded-sm"/>
    <div aria-live="polite" className="pt-10 min-h-[18rem]">
      <AnimatePresence mode="wait">{p ?
        <motion.div key={p.slug} initial={r?false:{opacity:0,y:24}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="grid md:grid-cols-[17rem_1fr] gap-8">
          <div style={{background:p.tone}} className="aspect-[3/4] rounded flex items-end p-5">
            <span className={`font-display text-4xl ${p.tone==="#D9CDB8"?"text-char":"text-bone"}`}>{p.title}</span></div>
          <div><p className="text-2xl font-display max-w-xl">{p.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-2">{p.stack.length?p.stack.map(s=><span key={s} className="border border-char/30 px-3 py-1 rounded-full text-sm">{s}</span>):<Ph>stack tags</Ph>}</div>
            <dl className="mt-6 flex gap-8">{p.stats.length?p.stats.map(s=><div key={s.k}><dt className="text-xs uppercase tracking-widest text-ash">{s.k}</dt><dd className="font-display text-3xl">{s.v}</dd></div>):<Ph>key numbers</Ph>}</dl>
            <Link href={`/projects/${p.slug}`} className="mt-8 inline-block bg-char text-bone px-6 py-3 rounded-full hover:bg-clay transition-colors">Read the case study →</Link></div>
        </motion.div> : <p key="h" className="text-ash">Pick a book to pull it off the shelf.</p>}</AnimatePresence>
    </div></div>);
}
