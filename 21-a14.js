const NW_FOODS=[["🍎","التفاح","Apple",52],["🍌","الموز","Banana",89],["🥒","الخيار","Cucumber",15],["🍉","البطيخ","Watermelon",30],["🍚","الأرز المطبوخ","Cooked rice",130],["🥑","الأفوكادو","Avocado",160],["🍗","صدر فراخ مطبوخ","Cooked chicken breast",165],["🍞","العيش الأبيض","White bread",265],["🍟","الشيبسي","Potato chips",536],["🍫","الشوكولاتة","Chocolate",546],["🥜","اللوز","Almonds",579],["🫒","زيت الزيتون","Olive oil",884]];
const NW_QUIZ=[["شرب الماء بانتظام بيساعد على الشعور بالشبع.","Drinking water regularly can help you feel full.",!0],["النوم القليل ممكن يزوّد الإحساس بالجوع.","Too little sleep can increase hunger.",!0],["تخطي الوجبات دايمًا أحسن طريقة لتنظيم الأكل.","Skipping meals is always the best way to manage eating.",!1],["الخضار والألياف بتساعد على الشبع.","Vegetables and fiber help with fullness.",!0],["العصائر المحلاة تعتبر زي الماء.","Sweetened juice is the same as water.",!1],["المشي المنتظم حركة مفيدة للصحة العامة.","Regular walking is good for general health.",!0],["الأكل ببطء ممكن يساعدك تحسي بالشبع أحسن.","Eating slowly can help you notice fullness.",!0],["مفيش فرق بين السعرات في الزيت والخيار لنفس الوزن.","Oil and cucumber have the same calories per gram.",!1]];
function NwMore({isAr:e}){
const[g,sg]=Q.useState("hl");
const tabs=[["hl","⚖️",e?"الأعلى سعرات":"Higher calories"],["quiz","✅",e?"صح أم خطأ":"True or false"],["seq","🍓",e?"تتابع الفواكه":"Fruit sequence"]];
return o.jsxs("div",{className:"nw-more",dir:e?"rtl":"ltr",children:[
o.jsx("h3",{className:"nw-more-h",children:e?"ألعاب تانية 🎮":"More games 🎮"}),
o.jsx("div",{className:"nw-more-tabs",children:tabs.map(t=>o.jsxs("button",{type:"button",className:"nw-tab"+(g===t[0]?" on":""),onClick:()=>sg(t[0]),children:[t[1]," ",t[2]]},t[0]))}),
g==="hl"&&o.jsx(NwHL,{e}),g==="quiz"&&o.jsx(NwQuiz,{e}),g==="seq"&&o.jsx(NwSeq,{e}),
o.jsx("p",{className:"nw-more-note",children:e?"ألعاب للتسلية والتوعية العامة فقط. القيم تقريبية لكل 100 جرام.":"Games for fun and general awareness only. Values are approximate per 100 g."})]})}
function nwPair(){let a=Math.floor(Math.random()*NW_FOODS.length),b;do{b=Math.floor(Math.random()*NW_FOODS.length)}while(b===a);return[NW_FOODS[a],NW_FOODS[b]]}
function NwHL({e}){
const[p,sp]=Q.useState(nwPair),[s,ss]=Q.useState(0),[r,sr]=Q.useState(null),[n,sn]=Q.useState(1);
const pick=i=>{if(r)return;const w=p[0][3]>p[1][3]?0:1;sr({i,ok:i===w});if(i===w)ss(s+1)};
const next=()=>{sp(nwPair());sr(null);sn(n+1)};
const reset=()=>{sp(nwPair());sr(null);ss(0);sn(1)};
return o.jsxs("div",{className:"nw-g",children:[
o.jsx("p",{className:"nw-g-q",children:e?"أي واحد فيهم سعراته أعلى؟":"Which one has more calories?"}),
o.jsx("div",{className:"nw-hl",children:p.map((f,i)=>o.jsxs("button",{type:"button",className:"nw-hl-c"+(r?(f[3]===Math.max(p[0][3],p[1][3])?" win":" lose"):""),onClick:()=>pick(i),children:[o.jsx("span",{className:"nw-hl-e",children:f[0]}),o.jsx("span",{children:e?f[1]:f[2]}),r&&o.jsxs("small",{children:[f[3]," kcal"]})]},i))}),
o.jsx("p",{className:"nw-g-s",children:(e?"النتيجة: ":"Score: ")+s+" / "+n}),
r&&o.jsx("p",{className:"nw-g-r",children:r.ok?(e?"🎉 إجابة صح!":"🎉 Correct!"):(e?"😅 مش دي، جرّبي تاني":"😅 Not quite, try again")}),
o.jsxs("div",{className:"nw-g-b",children:[r&&o.jsx("button",{type:"button",onClick:next,children:e?"التالي":"Next"}),o.jsx("button",{type:"button",onClick:reset,children:e?"ابدأ من جديد":"Restart"})]})]})}
function NwQuiz({e}){
const[i,si]=Q.useState(0),[s,ss]=Q.useState(0),[r,sr]=Q.useState(null);
const done=i>=NW_QUIZ.length;
const ans=v=>{if(r!==null)return;const ok=v===NW_QUIZ[i][2];sr(ok);if(ok)ss(s+1)};
const next=()=>{sr(null);si(i+1)};
const reset=()=>{si(0);ss(0);sr(null)};
if(done)return o.jsxs("div",{className:"nw-g",children:[o.jsx("p",{className:"nw-g-q",children:(e?"خلصتي! نتيجتك: ":"Done! Your score: ")+s+" / "+NW_QUIZ.length}),o.jsx("div",{className:"nw-g-b",children:o.jsx("button",{type:"button",onClick:reset,children:e?"ابدأ من جديد":"Restart"})})]});
return o.jsxs("div",{className:"nw-g",children:[
o.jsx("p",{className:"nw-g-s",children:(e?"سؤال ":"Question ")+(i+1)+" / "+NW_QUIZ.length}),
o.jsx("p",{className:"nw-g-q",children:e?NW_QUIZ[i][0]:NW_QUIZ[i][1]}),
o.jsxs("div",{className:"nw-g-b",children:[o.jsx("button",{type:"button",onClick:()=>ans(!0),children:e?"صح ✔️":"True ✔️"}),o.jsx("button",{type:"button",onClick:()=>ans(!1),children:e?"خطأ ✖️":"False ✖️"})]}),
r!==null&&o.jsx("p",{className:"nw-g-r",children:r?(e?"🎉 صح!":"🎉 Correct!"):(e?"😅 غلط":"😅 Wrong")}),
r!==null&&o.jsx("div",{className:"nw-g-b",children:o.jsx("button",{type:"button",onClick:next,children:e?"التالي":"Next"})})]})}
const NW_FR=["🍓","🍋","🍇","🍏"];
function NwSeq({e}){
const[sq,ssq]=Q.useState([]),[pos,sp]=Q.useState(0),[show,ssh]=Q.useState(-1),[st,sst]=Q.useState("idle"),[best,sb]=Q.useState(0);
const play=q=>{sst("watch");sp(0);q.forEach((v,k)=>{setTimeout(()=>ssh(v),k*700+300);setTimeout(()=>ssh(-1),k*700+750)});setTimeout(()=>sst("go"),q.length*700+400)};
const start=()=>{const q=[Math.floor(Math.random()*4)];ssq(q);play(q)};
const tap=v=>{if(st!=="go")return;ssh(v);setTimeout(()=>ssh(-1),200);if(v!==sq[pos]){sst("lost");return}
if(pos+1===sq.length){const q=[...sq,Math.floor(Math.random()*4)];sb(Math.max(best,q.length-1));ssq(q);sst("watch");setTimeout(()=>play(q),600)}else sp(pos+1)};
return o.jsxs("div",{className:"nw-g",children:[
o.jsx("p",{className:"nw-g-q",children:e?"افتكري ترتيب الفواكه وكرريه":"Remember the fruit order and repeat it"}),
o.jsx("div",{className:"nw-seq",children:NW_FR.map((f,v)=>o.jsx("button",{type:"button",className:"nw-seq-c"+(show===v?" lit":""),onClick:()=>tap(v),children:f},v))}),
o.jsx("p",{className:"nw-g-s",children:(e?"المستوى: ":"Level: ")+sq.length+(e?"  |  الأفضل: ":"  |  Best: ")+best}),
st==="watch"&&o.jsx("p",{className:"nw-g-r",children:e?"👀 شوفي الترتيب":"👀 Watch"}),
st==="go"&&o.jsx("p",{className:"nw-g-r",children:e?"دورك!":"Your turn!"}),
st==="lost"&&o.jsx("p",{className:"nw-g-r",children:e?"😅 غلطة! جرّبي تاني":"😅 Oops! Try again"}),
o.jsx("div",{className:"nw-g-b",children:(st==="idle"||st==="lost")&&o.jsx("button",{type:"button",onClick:start,children:st==="idle"?(e?"ابدأ":"Start"):(e?"ابدأ من جديد":"Restart")})})]})}
