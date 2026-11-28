/* ===== Fill the ID card + About book from data/profile.js ===== */
$("idn").textContent=P.name;$("idr").textContent=P.role;$("idt").textContent=P.chips;
{let s=0;for(const c of P.name)s=(s*31+c.charCodeAt(0))>>>0;let x=0,h="";while(x<98){s=(s*1103515245+12345)>>>0;const w=1+(s>>>8)%3,g=1+(s>>>12)%2;h+=`<rect x="${x}" width="${w}" height="26"/>`;x+=w+g}$("bc").innerHTML=h}
function setPh(src){$("phi").src=src;$("phi").style.display="block";$("sil").style.display="none"}
if(P.photo)setPh(P.photo);
$("pg").innerHTML=P.pageNow;$("bk").innerHTML=P.aboutBook;
