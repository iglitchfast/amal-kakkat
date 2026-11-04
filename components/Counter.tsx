"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
export default function Counter({ to }:{to:number}) {
  const ref = useRef<HTMLSpanElement>(null); const on = useInView(ref,{once:true});
  const r = useReducedMotion(); const [n,setN] = useState(r?to:0);
  useEffect(()=>{ if(on&&!r){ const c=animate(0,to,{duration:1.8,ease:"easeOut",onUpdate:v=>setN(Math.round(v))}); return ()=>c.stop(); } },[on,to,r]);
  return <span ref={ref}>{n}</span>;
}
