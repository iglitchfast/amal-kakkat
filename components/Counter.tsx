"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
export default function Counter({ to }:{to:number}) {
  const ref = useRef<HTMLSpanElement>(null); const inView = useInView(ref,{once:true});
  const r = useReducedMotion(); const [n,setN] = useState(r?to:0);
  useEffect(()=>{ if(inView&&!r){ const c=animate(0,to,{duration:1.6,onUpdate:v=>setN(Math.round(v))}); return ()=>c.stop(); } },[inView,to,r]);
  return <span ref={ref}>{n}</span>;
}
