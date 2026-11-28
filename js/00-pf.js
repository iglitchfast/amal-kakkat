/* ===== Tiny shared namespace (PF) + per-frame registry. Load this before the modules below. ===== */
window.PF=window.PF||{};
PF.frame=[];
PF.onFrame=fn=>PF.frame.push(fn);   // register a function to run every animation frame
