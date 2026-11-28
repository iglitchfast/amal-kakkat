/* ===== SMOOTH SCROLL ===== */
const lenis=window.Lenis&&!reduce?new Lenis({duration:1.5,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),wheelMultiplier:1,touchMultiplier:1.6}):null;
const goTo=el=>lenis?lenis.scrollTo(el,{duration:2}):el.scrollIntoView({behavior:"smooth"});
$("nvp").onclick=()=>goTo($("projects"));
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add("ld")));
