/* ===== CORE HELPERS ($, reduce, fine, cl ...) ===== */

const $=i=>document.getElementById(i),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(pointer:fine)").matches,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
