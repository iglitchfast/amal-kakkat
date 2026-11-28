/* ===== TERMINAL BACKGROUND ===== */
const tc=$("term"),tg=tc.getContext("2d"),TS=7;let TW,TH,tt=0;
const trs=()=>{TW=tc.width=Math.ceil(innerWidth/2);TH=tc.height=Math.ceil(innerHeight/2)};trs();addEventListener("resize",trs);
const tf=(x,y)=>{let u=(x/TW-.5)*2,v=(y/TH-.5)*2;const r2=u*u+v*v,k=1+.3*r2;u*=k;v*=k;
 const wx=u+.32*Math.sin(v*2.3+tt*.22),wy=v+.32*Math.sin(u*1.9-tt*.18);
 return Math.sin((wx*.94+wy*.34)*5.2+tt*.28)+Math.sin(wy*4.6-tt*.2+Math.sin(wx*2.1)*1.4)+Math.sin((wx-wy*.6)*3.1+tt*.16)+Math.sin(Math.hypot(wx*.8,wy)*4.2-tt*.3)};
function termDraw(){tt+=reduce?0:.016;tg.clearRect(0,0,TW,TH);const mx=pm.x/2,my=pm.y/2;
 for(let y=0;y<TH;y+=TS)for(let x=0;x<TW;x+=TS){let v=tf(x,y)/4+.5;const m=Math.hypot(x-mx,y-my);if(m<90)v+=(1-m/90)*.3;if(v<.5)continue;
  if(v>.66){tg.fillStyle="rgba(177,83,130,.88)";tg.fillRect(x,y,TS-1,TS-1);tg.fillStyle="rgba(5,7,10,.45)";tg.fillRect(x,y+3,TS-1,1)}else if(v>.58){tg.fillStyle="rgba(177,83,130,.8)";tg.fillRect(x+2,y,2,TS-1);tg.fillRect(x,y+2,TS-1,2)}else{tg.fillStyle="rgba(177,83,130,.65)";tg.fillRect(x+2,y+2,2,2)}}}
