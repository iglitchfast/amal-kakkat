/* ===== PROJECT DETAILS DRAWER (opens from "More details" / clicking the front card) ===== */
(()=>{
const q=s=>document.querySelector(s);
const slot=(it,h,i)=>`<div class="sl" style="--h:${h}">${it.img?`<img src="${it.img}" alt="${it.n}" loading="lazy">`:`<span class="pn0">${String((i||0)+1).padStart(2,"0")}</span>`}</div>`;
const dr=q("#dr"),dp=dr.querySelector(".pn");
function openD(i){const p=PR[i];let n=0;const I=()=>`style="--i:${n++}"`;
 dp.innerHTML=`<button class="x" aria-label="Close">✕</button><div ${I()} class="dm">${slot(p,200+i*37,i)}</div><div ${I()}><span class="st">${p.a}</span></div><h3 ${I()}>${p.n}</h3><p ${I()}>${p.d}</p><h4 ${I()}>Highlights</h4><ul ${I()}>${p.f.map(x=>`<li>${x}</li>`).join("")}</ul><h4 ${I()}>How it works</h4><div ${I()} class="wf">${p.w.split("→").map(x=>`<i>${x}</i>`).join("<s></s>")}</div><h4 ${I()}>Stack</h4><p ${I()}>${p.k}</p>${p.r?`<h4 ${I()}>My role</h4><p ${I()}>${p.r}</p>`:""}<div ${I()} class="sc">${p.x}</div>${p.u?`<a ${I()} class="pop" href="${p.u}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>`:""}`;
 dp.scrollTop=0;dr.classList.add("o");lenis&&lenis.stop()}
const closeD=()=>{dr.classList.remove("o");lenis&&lenis.start()};
dr.addEventListener("click",e=>{if(e.target.classList.contains("bg")||e.target.closest(".x"))closeD()});addEventListener("keydown",e=>{if(e.key==="Escape")closeD()});
PF.slot=slot;PF.openD=openD;
})();
