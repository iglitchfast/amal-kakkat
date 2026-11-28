/* ===== PORTALS (animated canvases in the last section) ===== */
(()=>{
const q=s=>document.querySelector(s),c2=(v,a,b)=>Math.min(b,Math.max(a,v));
/* portals */
function mkP(cv,kind,col){
 const x=cv.getContext("2d"),d=Math.min(2,devicePixelRatio||1),S=cv.width=cv.height=Math.round(320*d),C=S/2,el=cv.closest(".po"),
 A=kind=="gh"?6:kind=="li"?4:5,SIDES=kind=="gh"?6:kind=="em"?4:0,TWS=kind=="gh"?4.2:kind=="li"?1.6:2.8,dir=kind=="li"?-1:1;
 let sd=kind.charCodeAt(0)*977;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,PT=[...Array(120)].map(()=>({o:R(),a:R()*6.283,s:.6+R()*.9,k:R()*9|0}));
 let mx=0,my=0,tx=0,ty=0,h=0,hT=0,T=0,last=0;
 el.addEventListener("pointermove",e=>{const b=cv.getBoundingClientRect();tx=((e.clientX-b.left)/b.width-.5)*2;ty=((e.clientY-b.top)/b.height-.5)*2});
 el.addEventListener("pointerenter",()=>hT=1);el.addEventListener("pointerleave",()=>{hT=0;tx=ty=0});
 const poly=(r,n,rot)=>{x.beginPath();if(!n)x.arc(0,0,r,0,6.283);else for(let i=0;i<=n;i++){const a=rot+i*6.283/n;i?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(Math.cos(a)*r,Math.sin(a)*r)}};
 return t=>{const dt=Math.min(.05,Math.max(0,(t-last)/1000)||0);last=t;const k1=Math.min(1,dt*4);h+=(hT-h)*k1;mx+=(tx-mx)*k1;my+=(ty-my)*k1;T+=dt*(1+h*1.6);
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation="source-over";x.globalAlpha=1;x.shadowBlur=0;
  let g=x.createRadialGradient(C,C,0,C,C,C);g.addColorStop(0,col+"66");g.addColorStop(.4,"#0a1020");g.addColorStop(1,"#03050a");x.fillStyle=g;x.fillRect(0,0,S,S);
  x.translate(C,C);x.lineJoin="round";x.lineCap="round";
  const NR=12;for(let i=0;i<NR;i++){const f=(i/NR+T*.07)%1,r=f*f*C*1.3;x.save();x.translate(-mx*f*C*.14,-my*f*C*.14);poly(r,SIDES,(T*.15+f*1.2)*dir);x.strokeStyle=col;x.globalAlpha=Math.sin(Math.PI*Math.min(1,f*1.1))*.6;x.lineWidth=(.6+f*2.6)*d;x.stroke();x.restore()}
  x.globalCompositeOperation="lighter";const SEG=20;
  for(let k=0;k<A;k++){const base=k*6.283/A;let px=0,py=0;for(let j=0;j<=SEG;j++){const u=j/SEG,a=base+(T*.55*(1+h*.8)+u*TWS)*dir,r=Math.pow(u,1.15)*C*1.12,X=Math.cos(a)*r-mx*u*C*.1,Y=Math.sin(a)*r-my*u*C*.1;
    if(j){x.beginPath();x.moveTo(px,py);x.lineTo(X,Y);x.strokeStyle=col;x.globalAlpha=.06+.5*Math.pow(1-u,1.3);x.lineWidth=(3.2-2*u)*d;x.stroke();x.strokeStyle="#fff";x.globalAlpha=.25*Math.pow(1-u,2);x.lineWidth=.9*d;x.stroke()}px=X;py=Y}}
  for(const p of PT){const f=(p.o+T*.09*p.s)%1,u=1-f,a1=p.a+(T*.55+u*TWS)*dir,a2=p.a+(T*.55+(u+.05)*TWS)*dir,r1=Math.pow(u,1.15)*C*1.12,r2=Math.pow(u+.05,1.15)*C*1.12;x.globalAlpha=Math.min(1,f*4)*(.3+.7*f);
    if(kind=="gh"){x.fillStyle=col;x.font=`${(7+f*10)*d}px monospace`;x.fillText("01{}<>/;="[p.k],Math.cos(a1)*r1,Math.sin(a1)*r1)}else{x.strokeStyle=f>.7?"#fff":col;x.lineWidth=(.8+f*1.8)*d;x.beginPath();x.moveTo(Math.cos(a2)*r2,Math.sin(a2)*r2);x.lineTo(Math.cos(a1)*r1,Math.sin(a1)*r1);x.stroke()}}
  const cr=C*.36*(1+.07*Math.sin(T*3)+h*.14);g=x.createRadialGradient(0,0,0,0,0,cr);g.addColorStop(0,col+"dd");g.addColorStop(.35,col+"66");g.addColorStop(1,col+"00");x.globalAlpha=1;x.fillStyle=g;x.beginPath();x.arc(0,0,cr,0,6.283);x.fill();
  x.globalCompositeOperation="source-over";x.globalAlpha=.55+.3*Math.sin(T*2);x.strokeStyle="#fff";x.lineWidth=1.4*d;x.beginPath();x.arc(0,0,cr*.62,0,6.283);x.stroke();
  x.globalAlpha=1;x.shadowColor=col;x.shadowBlur=14*d;x.fillStyle="#fff";x.strokeStyle="#fff";x.lineWidth=3*d;const s=C*.16;
  if(kind=="em"){x.save();x.rotate(Math.sin(T)*.1);x.strokeRect(-s,-s*.65,s*2,s*1.3);x.beginPath();x.moveTo(-s,-s*.65);x.lineTo(0,s*.1);x.lineTo(s,-s*.65);x.stroke();x.restore()}
  else{x.font=`800 ${C*.2}px monospace`;x.textAlign="center";x.textBaseline="middle";x.fillText(kind=="gh"?"</>":"in",0,0)}
  x.shadowBlur=0;x.setTransform(1,0,0,1,0,0);g=x.createRadialGradient(C,C,C*.72,C,C,C);g.addColorStop(0,"rgba(3,5,10,0)");g.addColorStop(1,"rgba(3,5,10,.88)");x.fillStyle=g;x.fillRect(0,0,S,S)}}
const pcs=[...document.querySelectorAll(".po")].map(el=>({el,f:mkP(el.querySelector("canvas"),el.dataset.k,el.dataset.c)}));
let vis=false;new IntersectionObserver(es=>es.forEach(e=>vis=e.isIntersecting),{rootMargin:"200px"}).observe(q("#portal"));
const pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");pio.unobserve(e.target)}}),{threshold:.15});
pcs.forEach(({el},i)=>{el.style.transitionDelay=i*120+"ms";pio.observe(el);el.addEventListener("click",()=>{const b=el.querySelector("canvas").getBoundingClientRect(),w=q("#stp");w.style.setProperty("--x",b.left+b.width/2+"px");w.style.setProperty("--y",b.top+b.height/2+"px");w.style.setProperty("--c",el.dataset.c);w.classList.add("go");setTimeout(()=>w.classList.remove("go"),900)})});
PF.onFrame(t=>{if(vis)pcs.forEach(p=>p.f(t))});
})();
