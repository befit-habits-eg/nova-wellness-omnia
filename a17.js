/* ===== Nova fibromyalgia section (a17) ===== */
const NW_FIB_STEPS=[
{ico:"🛑",tAr:"متحاربيش النوبة",tEn:"Don't fight the attack",
 bAr:["اعترفي إن دي نوبة قلق","قولي لنفسك: دي مزعجة بس مش خطيرة","كل ما قاومتِ أقل، بتعدّي أسرع — الجهاز العصبي بيهدى بالأمان مش بالضغط"],
 bEn:["Name it: this is a panic attack","Tell yourself: it is unpleasant, not dangerous","The less you fight it, the faster it passes. The nervous system calms with safety, not pressure"]},
{ico:"🖐️",tAr:"ارجعي لجسمك وللّحظة الحالية",tEn:"Come back to your body and the present",
 bAr:["بصّي حواليك وعدّي 5 حاجات شايفاها","امسكي حاجة باردة أو تقيلة","حطّي رجلك على الأرض وحسّي بوزن جسمك","دي إشارات للمخ إنك مش في خطر"],
 bEn:["Look around and name 5 things you can see","Hold something cold or heavy","Put your feet on the floor and feel your weight","These are signals to the brain that you are not in danger"]},
{ico:"🌬️",tAr:"النفس… بس بالطريقة الصح",tEn:"Breathe — the right way",
 bAr:["شهيق من الأنف 4 ثواني","حبس النفس ثانيتين","زفير بطيء من الفم 6–8 ثواني","كمّلي 3–5 دقايق حتى لو حاسة إنها مش نافعة، الجسم بيستجيب قبل العقل"],
 bEn:["Inhale through the nose for 4 seconds","Hold for 2 seconds","Slow exhale through the mouth for 6–8 seconds","Keep going for 3–5 minutes even if it feels useless — the body responds before the mind does"]},
{ico:"🕰️",tAr:"نظّمي يومك قبل ما النوبة تيجي",tEn:"Steady your day before the attack comes",
 bAr:["نوم في مواعيد قريبة من بعض","وجبات صغيرة ومنتظمة، من غير جوع طويل","كافيين أقل: قهوة وشاي ومشروبات طاقة","خففي التوتر المتراكم قبل ما يتكدّس"],
 bEn:["Sleep at roughly the same times","Small regular meals, no long hunger gaps","Less caffeine: coffee, tea, energy drinks","Ease stress before it piles up"]},
{ico:"🚶‍♀️",tAr:"حركة هادية… مش رياضة عنيفة",tEn:"Gentle movement, not hard exercise",
 bAr:["مشي خفيف","تمطيط بسيط","يوجا هادية وتنفس","الحركة بتفرّغ التوتر المخزون في الجسم"],
 bEn:["Light walking","Simple stretching","Gentle yoga and breathing","Movement releases tension stored in the body"]},
{ico:"💗",tAr:"افصلي بين القلق والقلب",tEn:"Separate anxiety from the heart",
 bAr:["نوبات القلق بوجع في الصدر وخفقان وخوف","لو فحوصاتك سليمة وطبيب القلب مطمنك، يبقى اللي بيحصل عصبي مش قلبي","ولو الألم جديد أو مستمر، اطمني بالفحص الأول"],
 bEn:["Panic can bring chest pain, a racing heart and fear","If your tests are fine and your doctor has reassured you, what is happening is nervous, not cardiac","If the pain is new or persistent, get it checked first"]}
];
const NW_FIB_HELP=[
{i:"🏃",tAr:"برنامج تمارين مناسب لحالتك",tEn:"An exercise plan that suits you",
 bAr:"هوائي أو مقاومة أو الاتنين مع بعض. الفايدة: بيقلل الألم وبيحسن النوم والمزاج والحياة اليومية. NICE بتوصي ببرنامج جماعي بإشراف مختص.",
 bEn:"Aerobic, strengthening, or both. Benefit: less pain and better sleep, mood and daily life. NICE recommends a supervised group programme."},
{i:"🧠",tAr:"علاج كلامي: CBT أو ACT",tEn:"Talking therapy: CBT or ACT",
 bAr:"الفايدة: بيساعدوا على الألم والنوم والتعامل مع الأفكار والمشاعر. بيتقدموا من مختص مدرَّب.",
 bEn:"Benefit: they help with pain, sleep and handling thoughts and feelings. Delivered by a trained professional."},
{i:"🌿",tAr:"استرخاء وتنفس عميق وتأمل",tEn:"Relaxation, deep breathing and meditation",
 bAr:"الفايدة: بيقللوا التوتر، والتوتر بيزود الأعراض والنوبات. حاولي تخصصي وقت كل يوم، ووقت هادي قبل النوم.",
 bEn:"Benefit: they lower stress, and stress makes symptoms and attacks worse. Set aside a calm slot every day, and one before bed."},
{i:"😴",tAr:"نوم منظم",tEn:"Steady sleep",
 bAr:"تصحيحي في نفس الميعاد، روتين قبل النوم، وأوضة هادية ومظلمة. ابعدي عن الكافيين والنيكوتين والكحول بالليل وعن الوجبات التقيلة.",
 bEn:"Wake at the same time, keep a bedtime routine, and a quiet dark room. Avoid caffeine, nicotine and alcohol at night, and heavy meals."},
{i:"💊",tAr:"أدوية بوصفة طبيب",tEn:"Medicines prescribed by a doctor",
 bAr:"مضادات اكتئاب بجرعات معينة (زي أميتريبتيلين أو دولوكسيتين) بتساعد في الألم والنوم، والطبيب بيوازن الفايدة والضرر. متتاخدش من غير طبيب.",
 bEn:"Certain antidepressants (such as amitriptyline or duloxetine) help pain and sleep, and a doctor weighs the benefits and harms. Never start them on your own."},
{i:"📍",tAr:"وخز بالإبر (أكيوبانكشر)",tEn:"Acupuncture",
 bAr:"ممكن يخفف الألم عند بعض الناس. تأثيره اتشاف لحد 3 شهور، ومش متاح في كل مكان.",
 bEn:"It may ease pain for some people. Benefit has been shown for up to 3 months, and it is not available everywhere."},
{i:"🤝",tAr:"دعم ومجموعات",tEn:"Support and groups",
 bAr:"الكلام مع ناس عندها نفس الحالة بيساعد نفسيًا. لو حاسة إنك محتاجة حد، متستنيش.",
 bEn:"Talking to people with the same condition helps emotionally. If you feel you need someone, don't wait."}
];
const NW_FIB_NO={
 ar:["مسكنات زي الباراسيتامول، ومضادات الالتهاب، والأفيونيات، والبنزوديازيبينات: NICE مش بتوصي ببدايتها للألم المزمن الأولي.","أجهزة TENS والموجات فوق الصوتية: مفيش دليل كافي إنها بتنفع.","أي مكمل أو عشبة قبل ما تجربيها: اسألي طبيبك الأول، خصوصًا لو بتاخدي أدوية تانية."],
 en:["Painkillers such as paracetamol, anti-inflammatories, opioids and benzodiazepines: NICE does not recommend starting them for chronic primary pain.","TENS machines and ultrasound: there is not enough evidence that they help.","Any supplement or herb: ask your doctor first, especially if you take other medicines."]
};
const NW_FIB_FLARE={
 ar:["الفلير جزء من الحالة: الأعراض بتزيد وتقل، وممكن ييجي من غير سبب واضح.","ارجعي لخطة طبيبك: لو الفلير جديد أو مختلف، اطلبي إعادة تقييم.","ما توقفيش الحركة خالص: تمارين مناسبة لحالتك بتساعد على المدى الطويل.","استرخاء ونوم منتظم: التوتر وقلة النوم بيزودوا الأعراض.","لو ظهرت أعراض جديدة، افحصيها ومتأجليهاش."],
 en:["A flare is part of the condition: symptoms rise and fall, and it may come with no clear cause.","Go back to your doctor's plan: if the flare is new or different, ask for a reassessment.","Don't stop moving completely: exercise suited to your condition helps in the long run.","Relaxation and steady sleep: stress and poor sleep make symptoms worse.","If new symptoms appear, get them checked — don't put it off."]
};
const NW_FIB_SYMPTOMS={
 ar:["ضباب ذهني وصعوبة تركيز","إرهاق شديد ومستمر","اضطرابات نوم: أرق أو انقطاع النوم","قولون عصبي ومشاكل هضم","قلق واكتئاب","تنميل ووخز في الأطراف","حساسية زايدة للضوء والصوت","ألم عميق ومنتشر في العضلات","صداع توتر مستمر"],
 en:["Brain fog and poor focus","Severe, constant fatigue","Sleep problems: insomnia or waking up","IBS and digestive trouble","Anxiety and depression","Tingling and numbness in the limbs","Extra sensitivity to light and sound","Deep, widespread muscle pain","Ongoing tension headache"]
};
const NW_FIB_FOOD={
 goodAr:["سمك دهني غني بأوميغا 3","زيت زيتون بكر","خضار ورقية","مكسرات","فواكه ملونة","حبوب كاملة","كركم وزنجبيل"],
 goodEn:["Oily fish, rich in omega-3","Extra virgin olive oil","Leafy greens","Nuts","Colourful fruit","Whole grains","Turmeric and ginger"],
 badAr:["حلويات وسكريات","مقليات","لحوم مصنعة","مشروبات غازية","كافيين زيادة","كحول","دقيق أبيض"],
 badEn:["Sweets and sugar","Fried food","Processed meats","Fizzy drinks","Too much caffeine","Alcohol","White flour"]
};
const NW_FIB_MEALS=[
{kAr:"الفطار",kEn:"Breakfast",vAr:"شوفان بالحليب مع توت ومكسرات",vEn:"Oats with milk, berries and nuts"},
{kAr:"سناك",kEn:"Snack",vAr:"فاكهة أو حفنة مكسرات",vEn:"Fruit or a handful of nuts"},
{kAr:"الغدا",kEn:"Lunch",vAr:"سمك مشوي + أرز + سلطة خضرا",vEn:"Grilled fish + rice + green salad"},
{kAr:"العشا",kEn:"Dinner",vAr:"شوربة خضار أو عدس + زبادي يوناني",vEn:"Vegetable or lentil soup + Greek yogurt"}
];
const NW_FIB_TIPS={
 ar:["مية كفاية على مدار اليوم","حركة خفيفة كل يوم","نوم وصحيان في نفس المواعيد","تهدئة التوتر: تنفس، مشي، تأمل","الحفاظ على وزن صحي"],
 en:["Enough water through the day","A little gentle movement every day","Sleep and wake at the same times","Calm stress: breathing, walking, meditation","Keeping a healthy weight"]
};
const NW_FIB_SRC=[
{tAr:"NHS — الفايبروماليجيا: مساعدة ذاتية",tEn:"NHS — Fibromyalgia: self-help",u:"https://www.nhs.uk/conditions/fibromyalgia/self-help/"},
{tAr:"NHS — الفايبروماليجيا: العلاج",tEn:"NHS — Fibromyalgia: treatment",u:"https://www.nhs.uk/conditions/fibromyalgia/treatment/"},
{tAr:"NICE NG193 — توصيات الألم المزمن",tEn:"NICE NG193 — chronic pain recommendations",u:"https://www.nice.org.uk/guidance/ng193/chapter/recommendations"},
{tAr:"NHS — نوبات الهلع",tEn:"NHS — panic disorder",u:"https://www.nhs.uk/mental-health/conditions/panic-disorder/"}
];

const NW_FIB_MOOD={
 why:[
  {i:"🧠",tAr:"حساسية الجهاز العصبي",tEn:"A more sensitive nervous system",
   bAr:"زي ما الجهاز العصبي ممكن يبالغ في إحساسه بالألم، بعض الناس بيلاقوا رد فعلهم العاطفي للمواقف اليومية أكبر من المتوقع.",
   bEn:"Just as the nervous system can amplify pain, some people find their emotional reaction to everyday situations is bigger than expected."},
  {i:"💤",tAr:"نوم مش مستريح",tEn:"Unrefreshing sleep",
   bAr:"النوم المتقطع أو غير العميق بيأثر على تنظيم المشاعر والتركيز والتحمل.",
   bEn:"Broken or unrefreshing sleep affects mood regulation, focus and patience."},
  {i:"🔋",tAr:"إرهاق متراكم",tEn:"Cumulative fatigue",
   bAr:"الألم والإرهاق بياكلوا طاقة اليوم، ولما الطاقة تقل المساحة اللي بتتحملي بيها الضغط بتقل.",
   bEn:"Pain and fatigue use up the day's energy, and with less energy there is less room to hold pressure back."},
  {i:"🌡️",tAr:"استجابة الجسم للتوتر",tEn:"The body's stress response",
   bAr:"لما الجسم يفضل في حالة تأهب، الضيق بييجي أسرع والتهدئة بتاخد وقت أطول.",
   bEn:"When the body stays on alert, distress arrives faster and calming down takes longer."},
  {i:"💭",tAr:"القلق والاكتئاب المصاحبين",tEn:"Anxiety and depression alongside it",
   bAr:"القلق والاكتئاب أكتر شيوعًا مع الألم المزمن وبيرفعوا التقلبات، بس وجود الفايبروماليجيا لوحده مش معناه اضطراب نفسي.",
   bEn:"Anxiety and depression are more common with chronic pain and can increase mood swings, but fibromyalgia on its own does not mean a mental health disorder."}
 ],
 symAr:["تغير المزاج بسرعة في اليوم","عصبية من مواقف بسيطة","حساسية للكلام والنقد","بكاء مفاجئ","توتر من غير سبب واضح","إرهاق نفسي بعد التعامل مع الناس","هدوء وبعدين ضيق شديد"],
 symEn:["Mood changing quickly through the day","Irritation at small things","Sensitivity to words and criticism","Sudden crying","Tension with no clear cause","Emotional exhaustion after being around people","Calm, then intense distress"],
 help:[
  {i:"🌙",tAr:"نوم بمواعيد ثابتة",tEn:"Steady sleep times",
   bAr:"نوم منتظم وعلاج أي اضطراب نوم مع الطبيب — النوم أول حاجة بتظبط المزاج.",
   bEn:"Regular sleep and treating any sleep problem with your doctor — sleep is the first thing that steadies mood."},
  {i:"⏳",tAr:"تقسيم المجهود",tEn:"Pacing your effort",
   bAr:"أنشطة أقل ومتفرقة بدل ما تعملي كل حاجة على بعضها.",
   bEn:"Fewer activities spread out, instead of doing everything in one go."},
  {i:"🚶",tAr:"حركة تدريجية",tEn:"Graded movement",
   bAr:"مشي وحركة مناسبة لمستواك — بتساعد النوم والمزاج والألم على المدى الطويل.",
   bEn:"Walking and movement suited to your level — it helps sleep, mood and pain in the long run."},
  {i:"🧩",tAr:"العلاج المعرفي السلوكي",tEn:"Cognitive behavioural therapy",
   bAr:"CBT من الحاجات اللي NHS وNICE بيذكروها للفايبروماليجيا، وبيعلم مهارات للتعامل مع الضيق والألم.",
   bEn:"CBT is one of the approaches NHS and NICE mention for fibromyalgia, and it teaches skills for handling distress and pain."},
  {i:"🫁",tAr:"مهارات تهدئة",tEn:"Calming skills",
   bAr:"تنفس بطيء، ووقفة صغيرة قبل الرد، وتعرّف على أول علامات التوتر قبل ما تكبر.",
   bEn:"Slow breathing, a short pause before reacting, and noticing the first signs of tension before they grow."},
  {i:"🤝",tAr:"تفهّم اللي حواليكي",tEn:"Understanding from people around you",
   bAr:"اللي حواليكي محتاجين يعرفوا إن سرعة الانفعال مش عدم احترام ولا سوء نية.",
   bEn:"People around you need to know that a quick reaction is not disrespect or bad intent."}
 ]
};

function NwFibro({isAr:e}){
 const t=(ar,en)=>e?ar:en;
 const card=(cls,inner,key)=>o.jsx("div",{className:"nw-fib-card "+cls,children:inner},key);
 const steps=NW_FIB_STEPS.map((s,i)=>card("nw-fib-step",[
   o.jsx("span",{className:"nw-fib-num",children:i+1},"n"),
   o.jsxs("div",{className:"nw-fib-step-b",children:[
     o.jsxs("p",{className:"nw-fib-step-t",children:[s.ico," ",t(s.tAr,s.tEn)]}),
     o.jsx("ul",{className:"nw-fib-list",children:(e?s.bAr:s.bEn).map((x,j)=>o.jsx("li",{children:x},j))})
   ]})
 ],"s"+i));
 const chips=(arr,k)=>o.jsx("div",{className:"nw-fib-chips",children:arr.map((x,j)=>o.jsx("span",{className:"nw-fib-chip",children:x},"c"+k+j))});
 const helps=NW_FIB_HELP.map((h,i)=>o.jsxs("div",{className:"nw-fib-row",children:[
   o.jsx("span",{className:"nw-fib-dot",children:"✓"}),
   o.jsxs("div",{className:"nw-fib-row-b",children:[
     o.jsxs("p",{className:"nw-fib-row-t",children:[h.i," ",t(h.tAr,h.tEn)]}),
     o.jsx("p",{className:"nw-fib-p",children:t(h.bAr,h.bEn)})
   ]})
 ]},"h"+i));
 const moodWhy=NW_FIB_MOOD.why.map((h,i)=>o.jsxs("div",{className:"nw-fib-row",children:[
   o.jsx("span",{className:"nw-fib-dot",children:h.i}),
   o.jsxs("div",{className:"nw-fib-row-b",children:[
     o.jsx("p",{className:"nw-fib-row-t",children:t(h.tAr,h.tEn)}),
     o.jsx("p",{className:"nw-fib-p",children:t(h.bAr,h.bEn)})
   ]})
 ]},"mw"+i));
 const moodHelp=NW_FIB_MOOD.help.map((h,i)=>o.jsxs("div",{className:"nw-fib-row",children:[
   o.jsx("span",{className:"nw-fib-dot",children:"✓"}),
   o.jsxs("div",{className:"nw-fib-row-b",children:[
     o.jsx("p",{className:"nw-fib-row-t",children:[h.i," ",t(h.tAr,h.tEn)]}),
     o.jsx("p",{className:"nw-fib-p",children:t(h.bAr,h.bEn)})
   ]})
 ]},"mh"+i));
 return o.jsxs("div",{className:"nw-fib",dir:e?"rtl":"ltr",children:[
  o.jsxs("div",{className:"nw-fib-head",children:[
    o.jsx("div",{className:"nw-fib-hero",children:"🎗️"}),
    o.jsx("h2",{className:"nw-fib-h",children:t("الفايبروماليجيا","Fibromyalgia")}),
    o.jsx("p",{className:"nw-fib-sub",children:t("القلق والأعراض واللي بيساعد — خطوة بخطوة 💜","Anxiety, symptoms and what helps — step by step 💜")})
  ]}),
  card("nw-fib-intro",o.jsxs("div",{children:[
    o.jsx("p",{className:"nw-fib-intro-t",children:t("القلق مش ضيف طارئ… هو جزء من الحالة","Anxiety is not an unexpected guest — it is part of the condition")}),
    o.jsx("p",{className:"nw-fib-p",children:t("نوبات القلق مش دايمًا بسبب تفكير سلبي. كتير بتيجي فجأة: خفقان، نهجان، دوخة، إحساس بخطر… وأحيانًا تحسي إن جسمك هو اللي خانك. الفايبروماليجيا حالة حقيقية، والقلق جزء منها، ومش مطلوب منك تتحمليه لوحدك.","Panic attacks are not always caused by negative thinking. Many come out of nowhere: a racing heart, breathlessness, dizziness, a sense of danger… and sometimes it feels like your body has turned on you. Fibromyalgia is a real condition, anxiety is part of it, and you are not expected to carry it alone.")})
  ]}),"intro"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("🌿 لما تيجي النوبة: 6 خطوات","🌿 When an attack comes: 6 steps")}),
  o.jsx("div",{children:steps}),
  card("nw-fib-calm",o.jsxs("div",{children:[
    o.jsx("p",{className:"nw-fib-two-t",children:t("🫧 والنوبة مش خطيرة","🫧 And the attack is not dangerous")}),
    o.jsx("p",{className:"nw-fib-p",children:t("نوبة الهلع مرعبة بس مش بتسبب ضرر للجسم، وبتخلص عادة في 5–20 دقيقة. لو تقدري، خليكي في مكانك وما تجريش — الهروب بيعلّم المخ إن الموقف كان خطر، فبيزيد الخوف المرة الجاية.","A panic attack is frightening but does no harm to your body, and it usually passes in 5–20 minutes. If you can, stay where you are instead of rushing away — escaping teaches the brain the situation was dangerous, which feeds the next attack.")})
  ]}),"calm"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("💜 الحالة النفسية: ليه المزاج بيتقلب فجأة","💜 The emotional side: why mood can swing suddenly")}),
  card("nw-fib-intro",o.jsxs("div",{children:[
    o.jsx("p",{className:"nw-fib-intro-t",children:t("مش ضعف شخصية… ومش معناه اكتئاب","Not a character flaw… and not automatically depression")}),
    o.jsx("p",{className:"nw-fib-p",children:t("كتير من اللي عندهم فايبروماليجيا بيحسوا إنهم مش زي الأول: مزاج بيتقلب في دقائق، عصبية من كلمة، وبكاء من غير سبب واضح. ألم مستمر ونوم مش مستريح وإرهاق وتوتر كلهم بيقللوا مساحة التحمل، فده مش اختيار ولا دلع — ده جزء من الحالة بيتحسن لما الجسم والنوم والضغط يتهدوا.","Many people with fibromyalgia feel unlike themselves: mood that shifts within minutes, irritation at a single word, crying with no clear reason. Constant pain, unrefreshing sleep, fatigue and stress all shrink the room you have to cope. This is not a choice or weakness — it is part of the condition, and it eases when the body, sleep and stress settle.")})
  ]}),"moodintro"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("🧠 ليه بيحصل","🧠 Why it happens")}),
  card("",o.jsx("div",{children:moodWhy}),"moodwhy"),
  chips(e?NW_FIB_MOOD.symAr:NW_FIB_MOOD.symEn,"m"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("🌿 اللي بيساعد — مش دواء بس","🌿 What helps — not only medication")}),
  card("",o.jsx("div",{children:moodHelp}),"moodhelp"),
  card("nw-fib-warn",o.jsxs("div",{children:[
    o.jsx("p",{className:"nw-fib-two-t",children:t("🩺 امتى تحتاج تقييم طبي","🩺 When to get medical advice")}),
    o.jsx("p",{className:"nw-fib-p",children:t("لو التقلبات شديدة أو جديدة، أو معاها قلة حاجة للنوم، أو نشاط واندفاع غير معتادين، أو تغير واضح في الشخصية — دي حاجات محتاجة تقييم من طبيب، لأن السبب ممكن يكون دوائي أو عصبي أو نفسي.","If the swings are severe or new, or come with a much smaller need for sleep, unusual energy and impulsiveness, or a clear change in personality, they need a doctor's assessment: the cause may be a medication, a neurological or a psychological one.")})
  ]}),"moodwarn"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("🌊 الفلير: لما الأعراض تشتد","🌊 A flare: when symptoms get worse")}),
  card("",o.jsx("ul",{className:"nw-fib-list",children:(e?NW_FIB_FLARE.ar:NW_FIB_FLARE.en).map((x,j)=>o.jsx("li",{children:x},j))}),"flare"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("✅ اللي بيساعد فعلاً — بحسب NHS و NICE","✅ What actually helps — per NHS and NICE")}),
  card("",o.jsx("div",{children:helps}),"help"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("⚠️ حاجات مش موصى بيها","⚠️ What is not recommended")}),
  card("nw-fib-no",o.jsx("ul",{className:"nw-fib-list",children:(e?NW_FIB_NO.ar:NW_FIB_NO.en).map((x,j)=>o.jsx("li",{children:x},j))}),"no"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("🔎 أعراض شائعة","🔎 Common symptoms")}),
  chips(e?NW_FIB_SYMPTOMS.ar:NW_FIB_SYMPTOMS.en,"s"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("🥗 أكل بيقلل الالتهاب","🥗 Food that may ease inflammation")}),
  o.jsxs("div",{className:"nw-fib-two",children:[
    o.jsxs("div",{className:"nw-fib-card nw-fib-good",children:[
      o.jsx("p",{className:"nw-fib-two-t",children:t("✅ مفيد تجربيه","✅ Worth trying")}),
      o.jsx("ul",{className:"nw-fib-list",children:(e?NW_FIB_FOOD.goodAr:NW_FIB_FOOD.goodEn).map((x,j)=>o.jsx("li",{children:x},j))})
    ]}),
    o.jsxs("div",{className:"nw-fib-card nw-fib-bad",children:[
      o.jsx("p",{className:"nw-fib-two-t",children:t("🚫 قللي منه","🚫 Cut down on")}),
      o.jsx("ul",{className:"nw-fib-list",children:(e?NW_FIB_FOOD.badAr:NW_FIB_FOOD.badEn).map((x,j)=>o.jsx("li",{children:x},j))})
    ]})
  ]}),
  card("nw-fib-vit",o.jsxs("div",{children:[
    o.jsx("p",{className:"nw-fib-two-t",children:t("💊 فيتامينات ومعادن بتتكرر","💊 Vitamins and minerals that often come up")}),
    o.jsx("p",{className:"nw-fib-p",children:t("فيتامين د، مغنيسيوم، فيتامين B12، حديد. مش كل حد محتاج مكمل: اعملي التحليل الأول وخدي المكمل بمشورة الطبيب.","Vitamin D, magnesium, vitamin B12, iron. Not everyone needs a supplement: get tested first and take any supplement on your doctor's advice.")})
  ]}),"vit"),
  o.jsx("h3",{className:"nw-fib-h3",children:t("🍽️ يوم غذائي نموذجي","🍽️ A sample day")}),
  o.jsx("div",{className:"nw-fib-card",children:NW_FIB_MEALS.map((m,i)=>o.jsxs("div",{className:"nw-fib-meal",children:[
    o.jsx("span",{className:"nw-fib-tag",children:t(m.kAr,m.kEn)}),
    o.jsx("span",{className:"nw-fib-meal-v",children:t(m.vAr,m.vEn)})
  ]},i))}),
  o.jsx("h3",{className:"nw-fib-h3",children:t("🌷 نصايح يومية","🌷 Daily habits")}),
  chips(e?NW_FIB_TIPS.ar:NW_FIB_TIPS.en,"t"),
  card("nw-fib-warn",o.jsxs("div",{children:[
    o.jsx("p",{className:"nw-fib-two-t",children:t("🩺 امتى تروحي لطبيب","🩺 When to see a doctor")}),
    o.jsx("p",{className:"nw-fib-p",children:t("لو النوبات متكررة جدًا، أو معطّلة لحياتك، أو بتوصلك لهلع شديد — العلاج النفسي والدوائي عند طبيب فاهم في الفايبروماليجيا مش ضعف، ده وعي. والفايبروماليجيا نفسها محتاجة تشخيص ومتابعة من طبيب.","If the attacks are very frequent, disrupt your life, or bring severe panic — therapy and medication with a doctor who understands fibromyalgia is not weakness, it is awareness. Fibromyalgia itself needs a diagnosis and follow-up from a doctor.")})
  ]}),"warn"),
  card("nw-fib-src",o.jsxs("div",{children:[
    o.jsx("p",{className:"nw-fib-two-t",children:t("📚 المصادر","📚 Sources")}),
    o.jsx("ul",{className:"nw-fib-src-list",children:NW_FIB_SRC.map((s,i)=>o.jsx("li",{children:o.jsx("a",{href:s.u,target:"_blank",rel:"noopener noreferrer",children:t(s.tAr,s.tEn)})},i))})
  ]}),"src"),
  o.jsx("div",{className:"nova-note",children:t("المحتوى للتوعية العامة وليس تشخيصًا أو علاجًا ولا بديلًا عن استشارة الطبيب. والتغذية جزء من العلاج وليست بديلًا عن الأدوية.","For general awareness only. Not a diagnosis or treatment, and not a substitute for a doctor. Nutrition is part of care, not a replacement for medication.")})
 ]});
}
Wp.splice(Wp.findIndex(h=>h.id==="library"),0,{id:"fibro",ico:"🎗️",ar:"الفايبروماليجيا",en:"Fibromyalgia",subAr:"القلق والأعراض والأكل",subEn:"Anxiety, symptoms and food"});
