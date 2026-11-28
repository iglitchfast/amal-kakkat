/* ===== RESUME BUTTON =====
   Replace assets/Amal-Kakkat-Resume.pdf with your new PDF (same filename) and you're done. */
const RESUME_FILE="assets/Amal-Kakkat-Resume.pdf",RESUME_NAME="Amal-Kakkat-Resume.pdf";
let rbusy=false;
function dlResume(){if(rbusy)return;rbusy=true;const b=$("nvr"),t=b.textContent,say=m=>{b.textContent=m;setTimeout(()=>{b.textContent=t},2200)};
 try{const a=document.createElement("a");a.href=RESUME_FILE;a.download=RESUME_NAME;document.body.appendChild(a);a.click();a.remove();say("Downloading…")}
 catch(e){say("Unavailable")}
 rbusy=false}
$("nvr").onclick=dlResume;
