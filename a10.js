let dt=null;
const ia=new Set;
function xp(){return!!dt}
async function Ep(){if(!dt)return!1;try{return await dt.prompt(),(await dt.userChoice).outcome==="accepted"}finally{dt=null}}
function Sp(e){return ia.add(e),()=>ia.delete(e)}
function Np(){if(typeof window>"u")return;if(window.self===window.top&&"serviceWorker"in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("./sw.js").catch(()=>{});const n=document.createElement("link");n.rel="manifest",n.href="./manifest.webmanifest",document.head.appendChild(n),window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),dt=t,ia.forEach(r=>r())})}}
function jp(){return typeof window<"u"&&(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0)}
function Ap(){return typeof navigator<"u"&&/iP(hone|ad|od)/.test(navigator.userAgent)}
