let ft=null;
const oa=new Set;
function Ep(){return!!ft}
async function Sp(){if(!ft)return!1;try{return await ft.prompt(),(await ft.userChoice).outcome==="accepted"}finally{ft=null}}
function Np(e){return oa.add(e),()=>oa.delete(e)}
function jp(){if(typeof window>"u")return;if(window.self===window.top&&"serviceWorker"in navigator&&location.protocol==="https:"){navigator.serviceWorker.register("./sw.js").catch(()=>{});const n=document.createElement("link");n.rel="manifest",n.href="./manifest.webmanifest",document.head.appendChild(n),window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),ft=t,oa.forEach(r=>r())})}}
function Ap(){return typeof window<"u"&&(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0)}
function Cp(){return typeof navigator<"u"&&/iP(hone|ad|od)/.test(navigator.userAgent)}
