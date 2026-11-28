/* ===== MASTER LOOP ===== */
let rx=0,ry=0,tp=0,thp2=0,lastT=0,fr=0,thS=0,kOn=false,orbOn=false;
function tick(t){lenis&&lenis.raf(t);
 sc+=(scrollY-sc)*(lenis?.35:.14);pm.x+=(pm.tx-pm.x)*.14;pm.y+=(pm.ty-pm.y)*.14;
 rx+=(pm.tx-rx)*.2;ry+=(pm.ty-ry)*.2;ring.style.transform=`translate(${rx}px,${ry}px)`;{let px=rx,py=ry;const on=ring.style.opacity==="1";trl.forEach((d,i)=>{const k=.34-i*.025;d.x+=(px-d.x)*k;d.y+=(py-d.y)*k;px=d.x;py=d.y;d.e.style.transform=`translate(${d.x}px,${d.y}px) translate(-50%,-50%)`;d.e.style.opacity=on?(.5-i*.055).toFixed(2):0})}
 /* hero parallax + terminal fade */
 hc.style.transform=`translateY(${sc*.22}px)`;hc.style.opacity=cl(1-sc/(innerHeight*.9),0,1);
 const vis=cl(1-(sc-innerHeight*2.1)/(innerHeight*.6),0,1);
 if(vis>0){tc.style.opacity=document.body.classList.contains("ld")?.9*vis:0;termDraw()}
 /* rope */
 if(live&&sc<innerHeight*1.2){ropeStep();ropeDraw()}
 /* expand card */
 const p=cl((sc-exT)/(exH-innerHeight),0,1),e=cl((p-.05)/.5,0,1),ee=e*e*(3-2*e);
 xc.style.width=50+50*ee+"vw";xc.style.height=60+40*ee+"vh";xc.style.borderRadius=24*(1-ee)+"px";$("hi").style.transform=`scale(${1+.12*ee})`;
 if(p>.02&&!dec&&!reduce){dec=true;scramble()}
 /* thread: follows scroll both ways */
 fr++;if(fr%90===0)measure();
 thS+=(cl((sc+innerHeight*.55-dkT)/(dkH+innerHeight*.1),0,1)-thS)*.1;th.style.strokeDashoffset=L*(1-thS);
 /* sticks: eased turn, slow and smooth */
 if(sc>dkT-innerHeight&&sc<dkT+innerHeight*1.6){if(fr%4===0&&mgX)mgSet(mgX,mgY);const nw=performance.now();{const rr=$("mag").getBoundingClientRect();if(mgX&&mgY>rr.top&&mgY<rr.bottom){const col=Math.floor(cl((mgX-rr.left)/rr.width,0,.999)*14);if(col!==lastCol){lastCol=col;for(const m of ms)if(m.c===col&&!m.sp)m.sp=nw}}}for(const m of ms){const d=((m.t-m.a+540)%360)-180;let ex=0;if(m.sp){const u=cl((nw-m.sp-m.r*70)/SPD,0,1);ex=360*(u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2);if(u>=1){m.sp=0;ex=0}}const mv=Math.abs(d)>.04;if(mv)m.a+=d*m.k;if(mv||ex!==m.ex||m.sp){m.ex=ex;m.s.style.transform=`rotate(${(m.a+ex).toFixed(2)}deg)`}}}
 /* weight proximity letters */
 ks.forEach(k=>{k.w+=(k.t-k.w)*.14;k.s.style.fontWeight=Math.round(k.w)});
 /* "and I kept building": pop in and out */
 {const r=$("stuck").getBoundingClientRect(),on=r.top<innerHeight*.5&&r.bottom>innerHeight*.5;if(on!==kOn){kOn=on;$("kb").classList.toggle("kbp",on)}}
  /* glowing tech pills: fixed spots, small random drift */
 {const r=$("projects").getBoundingClientRect(),on=r.top<innerHeight*.5&&r.bottom>innerHeight*.5;if(on!==orbOn){orbOn=on;$("orbs").classList.toggle("on",on)}
  if(r.top<innerHeight&&r.bottom>0){const t2=performance.now()/1000;for(const o of orbs){const X=o.bx*innerWidth+30*Math.sin(t2*.55*o.f+o.ph)+16*Math.sin(t2*1.1*o.f+o.ph*2.1),Y=o.by*innerHeight+22*Math.cos(t2*.47*o.f+o.ph*1.3)+12*Math.sin(t2*.9*o.f+o.ph);
   o.e.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) translate(-50%,-50%) scale(${(1+.04*Math.sin(t2*1.6*o.f+o.ph)).toFixed(3)})`}}}
 /* cursor follows the section under it, even while scrolling */
 if(fine&&fr%8===0&&pm.tx>=0)setCur(document.elementFromPoint(pm.tx,pm.ty));
 requestAnimationFrame(tick)}
requestAnimationFrame(tick);
