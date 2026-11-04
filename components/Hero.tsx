"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";
export default function Hero() {
  const r = useReducedMotion(); const [a,b] = site.name.split(" ");
  const line = (t:string,i:number)=>(
    <span className="block overflow-hidden"><motion.span className="block" initial={r?false:{y:"110%"}} animate={{y:0}}
      transition={{duration:1,delay:.15*i,ease:[.22,1,.36,1]}}>{t}</motion.span></span>);
  return (
    <header className="min-h-[100svh] px-5 md:px-12 flex flex-col justify-between py-8">
      <nav aria-label="Primary" className="flex justify-between text-sm text-ash">
        <span>AK</span>
        <ul className="flex gap-5">{["work","about","contact"].map(s=><li key={s}><a className="hover:text-bone" href={`#${s}`}>{s}</a></li>)}</ul>
      </nav>
      <h1 className="font-display leading-[.85] tracking-tight text-[clamp(4.5rem,22vw,20rem)]">
        {line(a,0)}<span className="text-clay">{line(b,1)}</span></h1>
      <div className="flex items-end justify-between gap-6">
        <p className="max-w-sm text-ash">{site.role}<br/>{site.institution}</p>
        <a href="#about" aria-label="Scroll to introduction" className="p-3 border border-ash/40 rounded-full hover:border-clay"><ArrowDown size={18}/></a>
      </div>
    </header>);
}
