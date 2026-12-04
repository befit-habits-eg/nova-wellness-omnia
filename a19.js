/* ===== Nova rotating promo banners (a19) ===== */
(function(){
 const KEY_D="nw_promo_dismissed", KEY_S="nw_promo_state";
 const P=[
  {id:"fibro",ico:"🎗️",ar:["الفايبروماليجيا","القلق والأعراض واللي بيساعد"],en:["Fibromyalgia","Anxiety, symptoms and what helps"]},
  {id:"pcos",ico:"🌸",ar:["تكيس المبايض","الأعراض واللي بيساعد فعلاً"],en:["PCOS","Symptoms and what actually helps"]},
  {id:"sleep",ico:"🌙",ar:["النوم والأرق","عادات بتفرق في نومك"],en:["Sleep","Habits that change your nights"]},
  {id:"anemia",ico:"🩸",ar:["نقص الحديد","سبب تعب ممكن ميكونش واضح"],en:["Iron deficiency","A cause of tiredness that is easy to miss"]},
  {id:"insulin",ico:"🩸",ar:["مقاومة الأنسولين","اعرفي علاماتها"],en:["Insulin resistance","Know the signs"]},
  {id:"calm",ico:"🌤️",ar:["الهدوء والقلق","خطوات وقت النوبة"],en:["Calm and anxiety","Steps for an attack"]},
  {id:"adhkar",ico:"🤲",ar:["الأذكار والأدعية","سبحة وأذكار اليوم"],en:["Dhikr","Daily dhikr and a counter"]},
  {id:"track",ico:"🌸",ar:["متابعتي اليومية","ماء ومشي ونوم"],en:["Daily tracker","Water, steps and sleep"]}
 ];
 function read(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
 function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
 var dismissed=read(KEY_D,[]); if(!Array.isArray(dismissed)) dismissed=[];
 var st=read(KEY_S,{i:0,t:0}); if(!st||typeof st!=="object") st={i:0,t:0};
 function isAr(){var l="";try{l=localStorage.getItem("nw-lang.v1")||""}catch(e){} if(l.indexOf("en")>=0) return false; if(l.indexOf("ar")>=0) return true; return document.documentElement.dir!=="ltr";}
 var el=null,hid=null,timer=null;
 function hide(){if(el){el.remove();el=null}clearTimeout(hid)}
 function openSec(id){var t=document.querySelector(".nw-tile-"+id); if(t){try{t.click()}catch(e){}} hide();}
 function show(){
   if(el) return;
   var idx=(st.i||0)%P.length, tries=0;
   while(dismissed.indexOf(P[idx].id)>=0 && tries<P.length){idx=(idx+1)%P.length;tries++}
   if(tries>=P.length) return;
   var p=P[idx], ar=isAr();
   el=document.createElement("div");
   el.className="nw-pcard"; el.setAttribute("role","status"); el.dir=ar?"rtl":"ltr";
   var ico=document.createElement("span"); ico.className="nw-pcard-ico"; ico.textContent=p.ico;
   var b=document.createElement("div"); b.className="nw-pcard-b";
   var t=document.createElement("b"); t.textContent=ar?p.ar[0]:p.en[0];
   var s=document.createElement("small"); s.textContent=ar?p.ar[1]:p.en[1];
   b.appendChild(t); b.appendChild(s);
   var go=document.createElement("button"); go.type="button"; go.className="nw-pcard-go"; go.textContent=ar?"افتحي":"Open";
   var x=document.createElement("button"); x.type="button"; x.className="nw-pcard-x"; x.setAttribute("aria-label",ar?"إغلاق":"Close"); x.textContent="×";
   x.addEventListener("click",function(ev){ev.stopPropagation(); dismissed.push(p.id); write(KEY_D,dismissed); hide();});
   go.addEventListener("click",function(ev){ev.stopPropagation(); openSec(p.id);});
   el.addEventListener("click",function(){openSec(p.id)});
   el.appendChild(ico); el.appendChild(b); el.appendChild(go); el.appendChild(x);
   document.body.appendChild(el);
   st.i=idx+1; st.t=Date.now(); write(KEY_S,st);
   hid=setTimeout(hide,30000);
 }
 function loop(){
   clearTimeout(timer);
   var gap=4*60*1000, since=Date.now()-((st&&st.t)||0);
   var wait=Math.max(20000,gap-since);
   timer=setTimeout(function(){show(); loop();},wait);
 }
 setTimeout(function(){show(); loop();},45000);
})();
