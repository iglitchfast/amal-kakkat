/* ===== PROJECT 3D RING (scroll-driven). Options: cw=card width, gap, dy=vertical step, st=degrees per card ===== */
(()=>{
const q=s=>document.querySelector(s),c2=(v,a,b)=>Math.min(b,Math.max(a,v)),{slot,openD}=PF;
function mkRing(root,items,o){
 const N=items.length,ST=o.st||360/N,rg=root.querySelector(".rg"),vp=root.querySelector(".vp"),pn=root.querySelector(".rp"),f=s=>pn.querySelector(s),mb=pn.querySelector(".mb"),cds=[];let cur=-1,rot=0,R=0,lp=0,lm=0,vel=0,lt=0;
 items.forEach((it,i)=>{const c=document.createElement("div");c.className="gc";c.innerHTML=slot(it,o.h+i*o.hs,i)+(it.img?"":`<b>${it.n}</b>`);c.onclick=()=>{if(i===cur&&mb)openD(i);else{const y=root.getBoundingClientRect().top+scrollY+i/(N-1)*(root.offsetHeight-innerHeight);lenis?lenis.scrollTo(y,{duration:1.6}):scrollTo({top:y,behavior:"smooth"})}};c.dataset.cur="fill|OPEN|#ff1744";rg.appendChild(c);cds.push(c)});
 if(mb)mb.onclick=()=>openD(cur);
 const size=()=>{const cw=innerWidth<800?Math.min(innerWidth*.56,innerHeight*.3,o.cw):Math.min(innerWidth*.34,o.cw);vp.style.setProperty("--cw",cw+"px");R=(cw*1.1)/(2*Math.sin(ST*Math.PI/360))+o.gap};size();addEventListener("resize",size);
 function setP(i){cur=i;cds.forEach((c,j)=>c.classList.toggle("sel",j===i));const bc=cds[i];bc.classList.remove("bp");void bc.offsetWidth;bc.classList.add("bp");setTimeout(()=>bc.classList.remove("bp"),600);pn.classList.add("sw");setTimeout(()=>{const it=items[i];f(".k").textContent=it.a;f("h3").textContent=it.n;f("p").textContent=it.d;const s=f(".st");if(s)s.textContent=it.k||"";const r=f(".ro");if(r)r.textContent=it.r?"Role: "+it.r:"";f(".cn").textContent=String(i+1).padStart(2,"0")+" / "+String(N).padStart(2,"0");pn.classList.remove("sw")},260)}
 let tx=0,ty=0,gx=0,gy=0;vp.addEventListener("pointermove",e=>{const b=vp.getBoundingClientRect();gy=((e.clientX-b.left)/b.width-.5)*10;gx=-((e.clientY-b.top)/b.height-.5)*8});vp.addEventListener("pointerleave",()=>{gx=gy=0});
 return()=>{const r=root.getBoundingClientRect();if(r.bottom<-300||r.top>innerHeight+300)return;const p=c2(-r.top/(root.offsetHeight-innerHeight),0,1);const t0=p*(N-1),nn=Math.round(t0),kk=c2(nn,0,N-1),nw=performance.now(),dt=lt?Math.min(.05,(nw-lt)/1000):.016;lt=nw;const tg=t0-Math.sin(t0*6.2832)/6.2832*.4;rot+=(tg*ST-rot)*(1-Math.exp(-dt*7));
  rg.style.transform=`translateZ(${-R}px) translateY(${-rot/ST*o.dy}px) rotateX(-4deg) rotateY(${-rot}deg)`;
  const pos=rot/ST;tx+=(gx-tx)*.1;ty+=(gy-ty)*.1;
  cds.forEach((c,i)=>{const ds=Math.abs(i-pos),pk=Math.max(0,1-ds*1.6),vs=ds<(innerWidth<800?2.4:3.1);c.style.visibility=vs?"visible":"hidden";if(!vs)return;c.style.transform=`rotateY(${i*ST}deg) translateY(${i*o.dy}px) translateZ(${(R+60*pk).toFixed(1)}px) rotateX(${(tx*pk).toFixed(2)}deg) rotateY(${(ty*pk).toFixed(2)}deg)`;c.style.opacity=Math.max(0,(1-ds*.3)*(.5+.5*pk)).toFixed(3)});
  const k=c2(Math.round(rot/ST),0,N-1);if(kk!==cur)setP(kk);}}
const rings=[mkRing(q("#prj"),PR,{cw:420,gap:0,dy:130,st:45,h:200,hs:37})];
PF.onFrame(()=>rings.forEach(f=>f()));
})();
