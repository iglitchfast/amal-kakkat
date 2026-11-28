/* ===== MEASURE + SCROLL-LINKED ELEMENTS ===== */
const ex=$("expand"),xc=$("xc"),hc=$("hc"),th=$("thp"),dk=$("dark"),L=th.getTotalLength();th.style.strokeDasharray=L;let exT,exH,dkT,dkH,dec=false;
function measure(){exT=ex.offsetTop;exH=ex.offsetHeight;dkT=dk.offsetTop;dkH=dk.offsetHeight}measure();addEventListener("load",measure);
function scramble(){const s="Hi!",el=$("hi"),ch="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";let n=0,it=0;const k=setInterval(()=>{it++;el.textContent=[...s].map((c,i)=>i<n?c:ch[Math.random()*ch.length|0]).join("");if(it%7===0)n++;if(n>=s.length){clearInterval(k);el.textContent=s}},60)}
/* about: book, magnet lines, name cursor, squiggle */
const bk=$("book"),tog=()=>{const o=bk.classList.toggle("open");$("bw").classList.toggle("open",o);$("row").classList.toggle("open",o)};
bk.onclick=tog;bk.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tog()}};
const ms=[...$("mag").children].map((s,i)=>({s,a:-10,t:-10,x:0,y:0,k:.035+(i*37%11)/11*.03,c:i%14,r:(i/14)|0,sp:0,ex:0})),ab=$("about");
function magCache(){const r=$("mag").getBoundingClientRect();ms.forEach(m=>{const b=m.s.getBoundingClientRect();m.x=b.left-r.left+b.width/2;m.y=b.top-r.top+b.height/2})}magCache();addEventListener("resize",magCache);
if(!reduce){let sd=1;setInterval(()=>$("ft").setAttribute("seed",sd=sd%40+1),75)}
const ks=[...$("kb").children].map(s=>({s,w:400,t:400}));
$("stuck").addEventListener("pointermove",e=>ks.forEach(k=>{const b=k.s.getBoundingClientRect();k.t=900-Math.min(Math.hypot(e.clientX-(b.left+b.width/2),e.clientY-(b.top+b.height/2)),300)/300*500}));
$("stuck").addEventListener("pointerleave",()=>ks.forEach(k=>k.t=400));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
io.observe($("ab"));document.querySelectorAll(".rv").forEach((e,i)=>{e.style.transitionDelay=i%2*120+"ms";io.observe(e)});
document.querySelectorAll(".pc").forEach(c=>{c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*7+"deg");c.style.setProperty("--rx",(.5-(e.clientY-r.top)/r.height)*5+"deg")});c.addEventListener("pointerleave",()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")})});
let mgX=0,mgY=0,mgR=0;const SPD=2800;let lastCol=-1;const mgSet=(X,Y)=>{const r=$("mag").getBoundingClientRect();ms.forEach(m=>{const cx=r.left+m.x,cy=r.top+m.y,b=X-cx,a=Y-cy,c=Math.hypot(a,b)||1;m.t=Math.acos(b/c)*180/Math.PI*(Y>cy?1:-1)})};
addEventListener("pointermove",e=>{mgX=e.clientX;mgY=e.clientY;if(!mgR)mgR=requestAnimationFrame(()=>{mgR=0;mgSet(mgX,mgY)})},{passive:true});
{const mid=()=>{const b=ms[70].s.getBoundingClientRect();mgSet(b.left+b.width/2,b.top+b.height/2);ms.forEach(m=>{m.a=m.t;m.s.style.transform=`rotate(${m.a}deg)`})};mid();addEventListener("load",()=>{magCache();mid()})}
