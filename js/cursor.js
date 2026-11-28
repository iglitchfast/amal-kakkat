/* ===== CURSOR ===== */
const trl=[];if(fine)for(let i=0;i<9;i++){const e=document.createElement("div"),z=9-i*.8;e.className="tr";e.style.cssText=`width:${z}px;height:${z}px;box-shadow:0 0 ${10-i}px var(--cc,#ff1744)`;document.body.appendChild(e);trl.push({e,x:0,y:0})}
const ring=$("ring"),rl=$("rl"),hov="a,button,[role=button],.ph,.idc,input";let curK="";
function setCur(el){const m=el&&el.closest&&el.closest("[data-cur]"),[mode,label,col]=m?m.dataset.cur.split("|"):["ring","","#ff1744"],k=mode+label+col;if(k===curK)return;curK=k;ring.style.setProperty("--rc",col||"#ff1744");document.documentElement.style.setProperty("--cc",col||"#ff1744");ring.classList.toggle("fill",mode==="fill");ring.classList.toggle("lb",!!label);if(label)rl.textContent=label}
addEventListener("pointermove",e=>{pm.tx=e.clientX;pm.ty=e.clientY;if(pm.x<0){pm.x=pm.tx;pm.y=pm.ty;rx=pm.tx;ry=pm.ty;trl.forEach(d=>{d.x=rx;d.y=ry})}if(fine){document.body.classList.add("rc");ring.style.opacity=1;ring.classList.toggle("h",!!e.target.closest(hov));setCur(e.target)}
 const b=$("go"),r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);b.style.transform=Math.hypot(dx,dy)<140&&!reduce?`translate(${dx*.25}px,${dy*.25}px)`:""});
document.addEventListener("pointerleave",()=>ring.style.opacity=0);
