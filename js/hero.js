/* ===== HERO: typing intro, "Click Here" button, ID card + rope physics ===== */
const typ=(el,s,cb)=>{let i=0;const k=setInterval(()=>{el.textContent=s.slice(0,++i);if(i>=s.length){clearInterval(k);cb&&cb()}},reduce?1:75)};
setTimeout(()=>typ($("t1"),"Hi, I’m",()=>{const n=[...P.name];$("t2").innerHTML=n.map((c,i)=>`<span style="--dl:${i*80}ms">${c===" "?"&nbsp;":c}</span>`).join("");setTimeout(()=>$("cw").classList.add("on"),n.length*80+500)}),500);
/* state */
const hero=$("hero"),idc=$("idc"),rc=$("rope"),rg=rc.getContext("2d");
let pm={x:-99,y:-99,tx:-99,ty:-99},sc=0,live=false,drag=false,tgt={x:0,y:0},off={x:0,y:0},down={x:0,y:0},moved=0,smt=0;
const N=15,SEG=17,pts=[];let ax=0,ay=-24,HW=0,HH=0,dpr=1;
function size(){dpr=Math.min(2,devicePixelRatio||1);HW=hero.clientWidth;HH=hero.clientHeight;rc.width=HW*dpr;rc.height=HH*dpr;rg.setTransform(dpr,0,0,dpr,0,0);ax=HW-Math.max(HW*.13,idc.offsetWidth*.8)}
function ropeInit(){pts.length=0;for(let i=0;i<N;i++)pts.push({x:ax+i*SEG*.96,y:ay+i*SEG*.28,ox:ax+i*SEG*.96,oy:ay+i*SEG*.28})}
function ropeStep(){const l=pts[N-1];
 for(let i=1;i<N;i++){const p=pts[i];if(i===N-1&&drag)continue;const vx=(p.x-p.ox)*.993,vy=(p.y-p.oy)*.993;p.ox=p.x;p.oy=p.y;p.x+=vx;p.y+=vy+(i===N-1?.8:.5)}
 if(drag){l.ox=l.x;l.oy=l.y;l.x+=(tgt.x-l.x)*.5;l.y+=(tgt.y-l.y)*.5}
 for(let k=0;k<12;k++){pts[0].x=ax;pts[0].y=ay;for(let i=0;i<N-1;i++){const a=pts[i],b=pts[i+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-SEG)/d;
  if(i===0){b.x-=dx*f;b.y-=dy*f}else if(i+1===N-1&&drag){a.x+=dx*f;a.y+=dy*f}else{a.x+=dx*f*.5;a.y+=dy*f*.5;b.x-=dx*f*.5;b.y-=dy*f*.5}}}}
function ropeDraw(){rg.clearRect(0,0,HW,HH);rg.lineCap="round";
 for(let i=0;i<N-1;i++){const a=pts[i],b=pts[i+1],mx=(a.x+b.x)/2,my=(a.y+b.y)/2,an=Math.atan2(b.y-a.y,b.x-a.x);rg.save();rg.translate(mx,my);rg.rotate(an);
  if(i%2){rg.fillStyle="#e5e7eb";rg.beginPath();rg.roundRect(-SEG*.55,-1.6,SEG*1.1,3.2,1.6);rg.fill()}else{rg.strokeStyle="#cfd5de";rg.lineWidth=2.2;rg.beginPath();rg.roundRect(-SEG*.62,-4,SEG*1.24,8,4);rg.stroke()}rg.restore()}
 const l=pts[N-1],p=pts[N-2],th=Math.atan2(-(l.x-p.x),l.y-p.y);sm=sm+(th-sm)*.35;
 idc.style.transform=`translate(${l.x-idc.offsetWidth/2}px,${l.y-2}px) rotate(${sm}rad)`}
let sm=0;
const hp=e=>{const r=hero.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
let onPh=false;
idc.addEventListener("pointerdown",e=>{onPh=!!e.target.closest(".ph");drag=true;idc.setPointerCapture(e.pointerId);const p=hp(e),l=pts[N-1];off={x:p.x-l.x,y:p.y-l.y};down=p;moved=0;tgt={x:l.x,y:l.y}});
idc.addEventListener("pointermove",e=>{if(!drag)return;const p=hp(e);moved=Math.max(moved,Math.hypot(p.x-down.x,p.y-down.y));tgt={x:p.x-off.x,y:p.y-off.y}});
idc.addEventListener("pointerup",()=>{drag=false;});
function burst(){const b=$("go"),r=b.getBoundingClientRect();b.style.visibility="hidden";if(reduce)return;const cols=["#a14a6e","#7b2c4e","#edcee2","#b15382","#ff7ab8"],z=6,nx=Math.ceil(r.width/z),ny=Math.ceil(r.height/z),f=document.createDocumentFragment();
 for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const d=document.createElement("i"),sz=3+Math.random()*3.5,dx=(Math.random()*2-.5)*190,dy=(Math.random()-.75)*170;d.style.cssText=`position:fixed;left:${r.left+x*z}px;top:${r.top+y*z}px;width:${sz}px;height:${sz}px;border-radius:50%;background:${cols[Math.random()*cols.length|0]};pointer-events:none;z-index:60`;
  d.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${dx}px,${dy}px) scale(0)`,opacity:0}],{duration:900+Math.random()*800,delay:x/nx*380+Math.random()*160,easing:"cubic-bezier(.2,.7,.3,1)",fill:"both"}).onfinish=()=>d.remove();f.appendChild(d)}document.body.appendChild(f)}
$("go").onclick=()=>{if(live)return;size();ropeInit();live=true;idc.style.visibility="visible";burst();setTimeout(()=>{$("hint").style.display="block"},1600)};
addEventListener("resize",()=>{size();measure()});size();
