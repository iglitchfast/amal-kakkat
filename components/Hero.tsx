"use client";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
export default function Hero() {
  const r = useReducedMotion(); const [a,b] = site.name.split(" ");
  const L = (t:string,i:number)=><span className="block overflow-hidden pb-[.08em]"><motion.span className="block" initial={r?false:{y:"112%"}}
    animate={{y:0}} transition={{duration:1.1,delay:.2+.15*i,ease:[.22,1,.36,1]}}>{t}</motion.span></span>;
  return (
  <header className="relative min-h-[100svh] bg-char text-bone overflow-hidden flex flex-col justify-between px-5 md:px-12 py-7">
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <motion.circle cx="900" cy="430" r="150" fill="#B5683F" initial={r?false:{cy:640}} animate={{cy:430}} transition={{duration:2.2,ease:[.22,1,.36,1]}}/>
      <path d="M0 640 Q250 540 480 620 T1200 600 V800 H0Z" fill="#2B2926"/><path d="M0 700 Q300 620 620 690 T1200 680 V800 H0Z" fill="#151413"/>
    </svg>
    <nav aria-label="Primary" className="relative flex justify-between text-sm">
      <span className="font-display text-xl">AK</span>
      <ul className="flex gap-6">{["about","work","contact"].map(s=><li key={s}><a className="hover:text-clay capitalize" href={`#${s}`}>{s}</a></li>)}</ul></nav>
    <h1 className="relative font-display leading-[.82] tracking-[-.03em] text-[clamp(5rem,26vw,22rem)] mix-blend-normal">{L(a,0)}{L(b,1)}</h1>
    <div className="relative flex items-end justify-between gap-6 text-sm text-sand">
      <p className="max-w-xs">{site.role}<br/>{site.institution}</p><span>Scroll ↓</span></div>
  </header>);
}
