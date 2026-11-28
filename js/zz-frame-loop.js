/* ===== Runs everything registered with PF.onFrame. Keep this LAST. ===== */
(function lp(t){PF.frame.forEach(f=>{try{f(t)}catch(e){}});requestAnimationFrame(lp)})(0);
