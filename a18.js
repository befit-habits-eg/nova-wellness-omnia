/* ===== Nova health-awareness topics (a18) ===== */
const NW_TP_SRC_NHS={
 pcos:{ar:"NHS — تكيس المبايض (PMOS)",en:"NHS — PMOS (PCOS)",u:"https://www.nhs.uk/conditions/polycystic-ovary-syndrome-pcos/"},
 t2:{ar:"NHS — السكري من النوع 2",en:"NHS — Type 2 diabetes",u:"https://www.nhs.uk/conditions/type-2-diabetes/"},
 t2s:{ar:"NHS — أعراض السكري من النوع 2",en:"NHS — Type 2 diabetes symptoms",u:"https://www.nhs.uk/conditions/type-2-diabetes/symptoms/"},
 ins:{ar:"NHS — الأرق",en:"NHS — Insomnia",u:"https://www.nhs.uk/conditions/insomnia/"},
 iron:{ar:"NHS — أنيميا نقص الحديد",en:"NHS — Iron deficiency anaemia",u:"https://www.nhs.uk/conditions/iron-deficiency-anaemia/"},
 panic:{ar:"NHS — نوبات الهلع",en:"NHS — Panic disorder",u:"https://www.nhs.uk/mental-health/conditions/panic-disorder/"},
 panic2:{ar:"NHS inform — التعامل مع الهلع",en:"NHS inform — dealing with panic",u:"https://www.nhsinform.scot/healthy-living/mental-wellbeing/anxiety-and-panic/how-to-deal-with-panic-attacks"}
};
const NW_TP={
pcos:{
 ico:"🌸",tileAr:"تكيس المبايض",tileEn:"PCOS",subAr:"الأعراض واللي بيساعد",subEn:"Symptoms and what helps",
 hero:"🌸",titleAr:"تكيس المبايض",titleEn:"PCOS",
 leadAr:"حالة هرمونية شائعة — واللي بيساعد فعلاً 💜",leadEn:"A common hormone condition — and what actually helps 💜",
 blocks:[
  {t:"intro",tt:{ar:"مش خطأ منك، ومش نهاية الطريق",en:"Not your fault, and not the end of the road"},
   p:{ar:"تكيس المبايض (PCOS، والاسم الطبي الأحدث PMOS) حالة هرمونية بتأثر على الدورة والشعر والخصوبة والمزاج. مفيش علاج بيشيله خالص، لكن في علاجات وتغييرات في نمط الحياة بتخفف الأعراض بكتير.",
      en:"PCOS (newer medical name PMOS) is a hormone condition that can affect periods, hair growth, fertility and mood. There is no cure, but treatments and lifestyle changes can ease symptoms a lot."}},
  {t:"chips",h:{ar:"🔎 أعراض شائعة",en:"🔎 Common symptoms"},
   ar:["دورة غير منتظمة أو فترات طويلة بين الدورات","شعر زايد في الوجه والجسم أو تساقط في شعر الراس","زيادة وزن أو صعوبة في نزول الوزن","صعوبة في الحمل","قلق أو اكتئاب","بشرة دهنية وحبوب","إرهاق شديد","اسمرار سميك في الرقبة أو تحت الإبط"],
   en:["Irregular periods or long gaps between them","Excess facial or body hair, or hair loss","Weight gain or trouble losing weight","Difficulty getting pregnant","Anxiety or depression","Oily skin and acne","Feeling very tired","Thick dark patches on the neck or armpits"]},
  {t:"helps",h:{ar:"✅ اللي بيساعد — بحسب NHS",en:"✅ What helps — per NHS"},
   items:[
    {i:"🥗",tt:{ar:"أكل متوازن",en:"A balanced diet"},b:{ar:"خضار وألياف وبروتين، وأقل سكريات ونشويات مكررة.",en:"Vegetables, fibre and protein, with fewer sweets and refined carbs."}},
    {i:"🚶‍♀️",tt:{ar:"حركة منتظمة",en:"Regular activity"},b:{ar:"بتحسن الوزن والأنسولين والمزاج، ومش لازم تكون رياضة عنيفة.",en:"Helps weight, insulin and mood — it does not have to be hard exercise."}},
    {i:"⚖️",tt:{ar:"نزول وزن لو الوزن زايد",en:"Losing weight if you are overweight"},b:{ar:"بيساعد الدورة ترجع تنتظم عند كتير من الحالات.",en:"Often helps periods become more regular."}},
    {i:"💬",tt:{ar:"علاج كلامي للقلق والاكتئاب",en:"Talking therapy for anxiety or depression"},b:{ar:"التكيس بيرفع القلق، والكلام مع مختص بيساعد.",en:"PCOS raises anxiety, and talking to a professional helps."}},
    {i:"🩺",tt:{ar:"متابعة دورية مع الطبيب",en:"Regular follow-up with a doctor"},b:{ar:"لأن التكيس ممكن يزيد خطر السكري والضغط وأمراض القلب، والفحص المنتظم بيقلل الخطر.",en:"PCOS can raise the risk of type 2 diabetes, high blood pressure and heart disease, and regular checks lower that risk."}}
   ]},
  {t:"note",cls:"nw-fib-vit",tt:{ar:"🧪 الفحص",en:"🧪 Testing"},
   p:{ar:"تحاليل هرمونات ومقاومة أنسولين، وسونار على المبايض (بيتعمل بعد 18 سنة). التشخيص قرار طبيب، والأعراض لوحدها مش كفاية.",en:"Blood tests for hormones and insulin resistance, and an ultrasound of the ovaries (after age 18). Diagnosis is a doctor's call; symptoms alone are not enough."}},
  {t:"note",cls:"nw-fib-warn",tt:{ar:"🩺 امتى تروحي لطبيب",en:"🩺 When to see a doctor"},
   p:{ar:"لو عندك أعراض بتأثر على يومك أو شكلك إن عندك تكيس، أو بقالك فترة بتجربي تحملي من غير نتيجة — الفحص بيفرق.",en:"If symptoms are affecting your daily life, or you think you may have PCOS, or you have been trying to conceive without success — getting checked makes a difference."}},
  {t:"sources",items:["pcos"]}
 ]},
insulin:{
 ico:"🩸",tileAr:"مقاومة الأنسولين",tileEn:"Insulin resistance",subAr:"والسكري من النوع 2",subEn:"and type 2 diabetes",
 hero:"🩸",titleAr:"مقاومة الأنسولين والسكري",titleEn:"Insulin resistance & diabetes",
 leadAr:"السكر بيعلى بهدوء — والفحص هو اللي بيكشفه 💙",leadEn:"Blood sugar rises quietly — a test is what finds it 💙",
 blocks:[
  {t:"intro",tt:{ar:"إيه اللي بيحصل في جسمك؟",en:"What is happening in your body?"},
   p:{ar:"الأنسولين هو الهرمون اللي بيدخل السكر من الدم للخلايا. لما الخلايا متستجيبش له كويس (مقاومة أنسولين)، البنكرياس بيشتغل أكتر لحد ما السكر يبدأ يعلى. كتير من الناس عندهم مقاومة سنين من غير أعراض، ولما السكر يعلى أكتر بيبقى اسمه سكري من النوع 2.",
      en:"Insulin moves sugar from the blood into your cells. When cells stop responding to it well (insulin resistance), the pancreas works harder until blood sugar starts to rise. Many people have insulin resistance for years with no symptoms; when sugar rises further it is called type 2 diabetes."}},
  {t:"chips",h:{ar:"🔎 أعراض ممكن تظهر",en:"🔎 Symptoms that may appear"},
   ar:["عطش طول الوقت","تبوّل أكتر من المعتاد","تعب شديد","نزول وزن من غير محاولة","رؤية مشوشة","جروح بتبطأ في الالتئام","حكة أو التهابات متكررة","كتير من الحالات من غير أي أعراض خالص"],
   en:["Feeling thirsty all the time","Peeing more than usual","Feeling very tired","Losing weight without trying","Blurred vision","Cuts or wounds healing slowly","Itching or repeated infections","Many people have no symptoms at all"]},
  {t:"helps",h:{ar:"✅ اللي بيساعد — بحسب NHS",en:"✅ What helps — per NHS"},
   items:[
    {i:"🥗",tt:{ar:"أكل متوازن",en:"A balanced diet"},b:{ar:"خضار وألياف وبروتين، وأقل سكريات ومشروبات سكرية ونشويات مكررة.",en:"Vegetables, fibre and protein, with fewer sweets, sugary drinks and refined carbs."}},
    {i:"🚶‍♀️",tt:{ar:"حركة منتظمة",en:"Regular activity"},b:{ar:"المشي والحركة اليومية بيحسنوا استجابة الجسم للأنسولين.",en:"Walking and daily movement improve how your body responds to insulin."}},
    {i:"⚖️",tt:{ar:"نزول وزن لو الوزن زايد",en:"Losing weight if you are overweight"},b:{ar:"من أهم الحاجات اللي بتقلل خطر السكري من النوع 2.",en:"One of the biggest things that lowers the risk of type 2 diabetes."}},
    {i:"😴",tt:{ar:"نوم كافي وتوتر أقل",en:"Enough sleep and less stress"},b:{ar:"قلة النوم والتوتر المزمن بيرفعوا السكر.",en:"Poor sleep and long-term stress push blood sugar up."}},
    {i:"🧪",tt:{ar:"تحليل ومتابعة",en:"Testing and follow-up"},b:{ar:"التحليل هو اللي بيحدد، والمتابعة بتمنع المضاعفات.",en:"A blood test is what settles it, and follow-up prevents complications."}}
   ]},
  {t:"note",cls:"nw-fib-calm",tt:{ar:"💡 مهم",en:"💡 Important"},
   p:{ar:"الأكل والحركة جزء من العلاج، ومش بديل عن الدوا أو المتابعة الطبية. ومتوقفيش أي دوا من نفسك.",en:"Food and movement are part of care, not a replacement for medicine or medical follow-up. Never stop a medicine on your own."}},
  {t:"note",cls:"nw-fib-warn",tt:{ar:"🩺 امتى تروحي لطبيب",en:"🩺 When to see a doctor"},
   p:{ar:"لو عندك أي عرض من دول، أو في تاريخ عائلي للسكري، أو وزنك زايد — تحليل بسيط بيوضح كل حاجة. متستنيش لحد ما الأعراض تزيد.",en:"If you have any of these symptoms, a family history of diabetes, or extra weight — a simple blood test shows where you stand. Do not wait for symptoms to get worse."}},
  {t:"sources",items:["t2","t2s"]}
 ]},
sleep:{
 ico:"🌙",tileAr:"النوم والأرق",tileEn:"Sleep & insomnia",subAr:"عادات بتفرق فعلاً",subEn:"Habits that really help",
 hero:"🌙",titleAr:"النوم والأرق",titleEn:"Sleep & insomnia",
 leadAr:"أغلب الأرق بيتحسن بتغيير العادات قبل أي دوا 🌙",leadEn:"Most insomnia improves with habits, before any medicine 🌙",
 blocks:[
  {t:"intro",tt:{ar:"الأرق مش بس ليلة وحشة",en:"Insomnia is more than one bad night"},
   p:{ar:"الأرق يعني صعوبة منتظمة في النوم، وغالبًا بيتحسن بتغيير عادات النوم. لو مستمر أقل من 3 شهور يبقى أرق قصير المدى، ولو 3 شهور أو أكتر يبقى طويل المدى ومحتاج متابعة.",
      en:"Insomnia means regularly having trouble sleeping, and it usually improves by changing sleep habits. Under 3 months is short-term; 3 months or more is long-term and worth following up."}},
  {t:"chips",h:{ar:"🔎 علامات الأرق",en:"🔎 Signs of insomnia"},
   ar:["صعوبة الدخول في النوم","صحوات متكررة بالليل","صحيان بدري ومش بترجعي تنامي","تعب بعد النوم","تركيز ضعيف وتوتر في النهار"],
   en:["Finding it hard to fall asleep","Waking up several times in the night","Waking early and not getting back to sleep","Still feeling tired after waking","Poor focus and irritability in the day"]},
  {t:"note",cls:"nw-fib-calm",tt:{ar:"⏰ كام ساعة نوم محتاجة؟",en:"⏰ How much sleep do you need?"},
   p:{ar:"في المتوسط: الكبار 7–9 ساعات، والأطفال 9–13، والرضّع والصغار 12–17. الأرقام دليل، ومش لازم تطابقيها بالحرف.",en:"On average: adults 7–9 hours, children 9–13, babies and toddlers 12–17. These are averages, not exact targets."}},
  {t:"two",h:{ar:"🌙 قبل النوم",en:"🌙 Around bedtime"},
   a:{t:{ar:"✅ اعملي",en:"✅ Do"},ar:["نامي لما تحسي بالنعاس بس","اصحي في نفس الميعاد كل يوم، حتى في الويك إند","استرخاء ساعة قبل النوم: حمام دافي أو كتاب","أوضة مظلمة وهادية ودرجة حرارة مريحة","حركة في النهار مش قبل النوم","فرشة ووسادة مريحة"],
      en:["Only go to bed when you feel sleepy","Wake at the same time every day, weekends included","Relax for an hour before bed: a warm bath or a book","A dark, quiet room at a comfortable temperature","Move during the day, not near bedtime","A comfortable mattress and pillow"]},
   b:{t:{ar:"🚫 بلاش",en:"🚫 Avoid"},ar:["كافيين وكحول وتدخين قبل النوم بـ6 ساعات","وجبة تقيلة بالليل","رياضة قبل النوم بـ4 ساعات","موبايل وتلفزيون قبل النوم","قيلولة بالنهار","النوم الزايد بعد ليلة وحشة"],
      en:["Caffeine, alcohol and smoking within 6 hours of bed","A big meal late at night","Exercise within 4 hours of bed","Phones and screens right before sleep","Napping during the day","Sleeping in after a bad night"]}},
  {t:"note",cls:"nw-fib-vit",tt:{ar:"💊 والعلاج؟",en:"💊 And treatment?"},
   p:{ar:"العلاج السلوكي للنوم (CBT) هو الأساس، والحبوب المنومة بقت قليل ما بتتوصف لأن ليها آثار جانبية وبتعمل اعتماد، ومش بتتاخد أكتر من أسابيع.",en:"Cognitive behavioural therapy for insomnia (CBT) is the main treatment. Sleeping pills are now rarely prescribed because of side effects and dependence, and are used for weeks at most."}},
  {t:"note",cls:"nw-fib-warn",tt:{ar:"🩺 امتى تروحي لطبيب",en:"🩺 When to see a doctor"},
   p:{ar:"لو جربتي تغيير العادات ومفيش تحسن، أو الأرق مستمر شهور، أو بيأثر على شغلك ويومك — روحي لطبيب. وكمان لو حد قالك إنك بتشخري أو بتتوقفي عن التنفس في النوم.",en:"If habit changes have not helped, the insomnia has lasted months, or it is affecting your work and days — see a doctor. Also if someone tells you that you snore or stop breathing in your sleep."}},
  {t:"sources",items:["ins"]}
 ]},
anemia:{
 ico:"🩸",tileAr:"نقص الحديد",tileEn:"Iron deficiency",subAr:"التعب اللي ليه سبب",subEn:"Tiredness with a cause",
 hero:"🍎",titleAr:"نقص الحديد والأنيميا",titleEn:"Iron deficiency & anaemia",
 leadAr:"أشهر سبب للتعب عند الستات — وبيتعالج 🍎",leadEn:"The most common cause of tiredness in women — and it is treatable 🍎",
 blocks:[
  {t:"intro",tt:{ar:"مش كسل… ده حديد قليل",en:"Not laziness — low iron"},
   p:{ar:"أنيميا نقص الحديد بتحصل لما الحديد يقل في الجسم، وغالبًا بسبب نزيف (زي دورة غزيرة) أو حمل أو أكل مش فيه حديد كفاية. العلاج حبوب حديد وأكل غني بالحديد، بس لازم نعرف سبب النقص الأول.",
      en:"Iron deficiency anaemia happens when iron runs low, often because of blood loss (such as heavy periods), pregnancy, or a diet without enough iron. Treatment is iron tablets plus iron-rich food — but the cause needs finding first."}},
  {t:"chips",h:{ar:"🔎 أعراض شائعة",en:"🔎 Common symptoms"},
   ar:["تعب وضيق نفس مع المجهود","خفقان أو إحساس بضربات القلب","شحوب في الوجه","صداع","تساقط شعر أكتر من المعتاد","أظافر بتتقصف أو بتغير شكلها","لسان متقرح أو بيوجع","رغبة غريبة في أكل حاجات مش أكل"],
   en:["Tiredness and breathlessness on effort","Noticeable heartbeats","Paler skin than usual","Headaches","More hair loss than usual","Brittle or changed nails","A sore tongue","Wanting to eat non-food items"]},
  {t:"two",h:{ar:"🍽️ الأكل والحديد",en:"🍽️ Food and iron"},
   a:{t:{ar:"✅ أكتر من",en:"✅ Eat more"},ar:["خضار ورقية داكنة: سبانخ، جرجير، كرنب","حبوب وخبز مدعم بالحديد","لحوم","فواكه مجففة: مشمش، قراصيا، زبيب","بقوليات: عدس، فول، بسلة"],
      en:["Dark green leafy vegetables: spinach, watercress, kale","Iron-fortified cereals and bread","Meat","Dried fruit: apricots, prunes, raisins","Pulses: lentils, beans, peas"]},
   b:{t:{ar:"🚫 أقل من",en:"🚫 Less of"},ar:["شاي","قهوة","لبن ومنتجات ألبان","حبوب كاملة بكميات كبيرة مع وجبة الحديد"],
      en:["Tea","Coffee","Milk and dairy","Large amounts of wholegrain with an iron meal"]}},
  {t:"note",cls:"nw-fib-calm",tt:{ar:"💊 حبوب الحديد",en:"💊 Iron tablets"},
   p:{ar:"بتتاخد حوالي 6 شهور، وعصير برتقال بعد الحبة بيساعد على الامتصاص. ممكن تعملي إمساك أو مغص — خديها مع الأكل أو بعده، وكمليها حتى لو حسيتي بآثار.",en:"Usually taken for about 6 months, and orange juice after a tablet helps absorption. They can cause constipation or tummy pain — take them with or after food, and keep going even if you notice side effects."}},
  {t:"note",cls:"nw-fib-warn",tt:{ar:"⚠️ أمان مهم",en:"⚠️ Safety"},
   p:{ar:"حبوب الحديد بعيدة عن متناول الأطفال تمامًا — الجرعة الزايدة عند طفل ممكن تكون خطيرة.",en:"Keep iron tablets well out of children's reach — an overdose in a young child can be dangerous."}},
  {t:"note",cls:"nw-fib-warn",tt:{ar:"🩺 امتى تروحي لطبيب",en:"🩺 When to see a doctor"},
   p:{ar:"لو عندك الأعراض دي، تحليل صورة دم كاملة هو اللي بيحدد. ومتاخديش مكملات حديد من نفسك من غير تحليل — زيادة الحديد ليها ضرر.",en:"If you have these symptoms, a full blood count is what settles it. Do not start iron supplements on your own without a test — too much iron is harmful."}},
  {t:"sources",items:["iron"]}
 ]},
calm:{
 ico:"🌤️",tileAr:"القلق والهدوء",tileEn:"Anxiety & calm",subAr:"خطوات وقت النوبة",subEn:"Steps during an attack",
 hero:"🌤️",titleAr:"القلق ونوبات الهلع",titleEn:"Anxiety & panic attacks",
 leadAr:"تفهمي اللي بيحصل، وتعدي النوبة أهدى 🌤️",leadEn:"Understand what is happening, and ride it out calmer 🌤️",
 blocks:[
  {t:"intro",tt:{ar:"القلق مش ضعف",en:"Anxiety is not weakness"},
   p:{ar:"القلق شعور طبيعي، لكن لما يبقى متكرر أو بيضايق يومك بيبقى محتاج متابعة. ونوبة الهلع مرعبة بس مش خطيرة، ومش بتسبب ضرر للجسم، وبتخلص عادة في 5–20 دقيقة.",
      en:"Anxiety is a normal feeling, but when it is frequent or gets in the way of your day it deserves attention. A panic attack is frightening but not dangerous, does no harm to your body, and usually passes in 5–20 minutes."}},
  {t:"chips",h:{ar:"🔎 شكل النوبة",en:"🔎 What an attack feels like"},
   ar:["خفقان في القلب","ضيق نفس","دوخة أو إحساس بالإغماء","رجفة أو عرق","غثيان","ألم في الصدر","تنميل في اليدين","إحساس بخطر أو خوف شديد"],
   en:["A racing heart","Shortness of breath","Dizziness or feeling faint","Trembling or sweating","Nausea","Chest pain","Tingling in the hands","A sense of dread or intense fear"]},
  {t:"steps",h:{ar:"🌿 وقت النوبة: 5 خطوات",en:"🌿 During an attack: 5 steps"},
   items:[
    {i:"🪑",tt:{ar:"اقعدي مكانك لو تقدري",en:"Stay where you are if you can"},b:{ar:["الهروب بيعلّم المخ إن الموقف خطر، فبيزيد الخوف المرة الجاية"],en:["Fleeing teaches the brain the situation was dangerous, which feeds the next attack"]}},
    {i:"🌬️",tt:{ar:"تنفسي ببطء",en:"Breathe slowly"},b:{ar:["شهيق من الأنف 4 ثواني، وزفير أطول 6–8 ثواني","كرري 3–5 دقايق حتى لو مش حاسة بفرق"],en:["Inhale through the nose for 4 seconds, exhale longer for 6–8","Repeat for 3–5 minutes even if you feel no difference yet"]}},
    {i:"💬",tt:{ar:"ذكّري نفسك",en:"Remind yourself"},b:{ar:["دي نوبة قلق: مزعجة بس مش خطيرة، وهتعدي"],en:["This is a panic attack: unpleasant, not dangerous, and it will pass"]}},
    {i:"👀",tt:{ar:"ارجعي للّحظة الحالية",en:"Come back to the present"},b:{ar:["عدّي 5 حاجات شايفاها، وامسكي حاجة باردة"],en:["Name 5 things you can see, and hold something cold"]}},
    {i:"🤍",tt:{ar:"متضايقيش نفسك",en:"Be kind to yourself"},b:{ar:["النوبة مش تقصير منك، والجهاز العصبي بيهدى بالأمان مش بالضغط"],en:["An attack is not a failure; the nervous system calms with safety, not pressure"]}}
   ]},
  {t:"helps",h:{ar:"✅ عشان النوبات تقل",en:"✅ To have fewer attacks"},
   items:[
    {i:"🌿",tt:{ar:"تمرين تنفس أو استرخاء كل يوم",en:"Daily breathing or relaxation"},b:{ar:"وقت هادي كل يوم، ووقت قبل النوم.",en:"A calm slot every day, and one before bed."}},
    {i:"🚶‍♀️",tt:{ar:"متتجنبيش المواقف اللي بتخوفك",en:"Don't avoid what scares you"},b:{ar:"خديها بالتدريج بدل ما تتجنبيها خالص.",en:"Build up to it gradually instead of avoiding it completely."}},
    {i:"🏃‍♀️",tt:{ar:"حركة منتظمة",en:"Regular movement"},b:{ar:"بتقلل التوتر والتوتر العضلي.",en:"It lowers stress and muscle tension."}},
    {i:"🍽️",tt:{ar:"وجبات منتظمة وكافيين أقل",en:"Regular meals, less caffeine"},b:{ar:"السكر والكافيين والكحول بيزودوا النوبات.",en:"Sugar, caffeine and alcohol can make attacks worse."}},
    {i:"💬",tt:{ar:"علاج كلامي (CBT)",en:"Talking therapy (CBT)"},b:{ar:"من أنجح حاجات القلق، وبيتعلم مهارات بتفضل معاك.",en:"One of the most effective treatments, and the skills stay with you."}}
   ]},
  {t:"note",cls:"nw-fib-warn",tt:{ar:"🩺 امتى تروحي لطبيب",en:"🩺 When to see a doctor"},
   p:{ar:"لو النوبات كتير، أو بتوقف حياتك، أو بتوصلك لهلع شديد — العلاج النفسي والدوائي عند طبيب مش ضعف، ده وعي. ولو عندك ألم صدر جديد أو مستمر، اطمني بالفحص الأول.",en:"If attacks are frequent, stop your life, or bring severe panic — therapy and medication with a doctor is not weakness, it is awareness. And if chest pain is new or persistent, get it checked first."}},
  {t:"sources",items:["panic","panic2"]}
 ]}
};
function NwTopic({isAr:e,id}){
 const d=NW_TP[id];
 if(!d) return null;
 const t=o=>e?o.ar:o.en;
 const card=(cls,inner,key)=>o.jsx("div",{className:"nw-fib-card "+cls,children:inner},key);
 const blocks=d.blocks.map((b,bi)=>{
  if(b.t==="intro") return card("nw-fib-intro",o.jsxs("div",{children:[
     o.jsx("p",{className:"nw-fib-intro-t",children:t(b.tt)}),
     o.jsx("p",{className:"nw-fib-p",children:t(b.p)})]}),"b"+bi);
  if(b.t==="chips") return o.jsxs("div",{children:[
     o.jsx("h3",{className:"nw-fib-h3",children:t(b.h)}),
     o.jsx("div",{className:"nw-fib-chips",children:(e?b.ar:b.en).map((x,j)=>o.jsx("span",{className:"nw-fib-chip",children:x},"c"+j))})]},"b"+bi);
  if(b.t==="steps") return o.jsxs("div",{children:[
     o.jsx("h3",{className:"nw-fib-h3",children:t(b.h)}),
     b.items.map((s,i)=>card("nw-fib-step",[
        o.jsx("span",{className:"nw-fib-num",children:i+1},"n"),
        o.jsxs("div",{className:"nw-fib-step-b",children:[
          o.jsxs("p",{className:"nw-fib-step-t",children:[s.i," ",t(s.tt)]}),
          o.jsx("ul",{className:"nw-fib-list",children:(e?s.b.ar:s.b.en).map((x,j)=>o.jsx("li",{children:x},j))})]})
     ],"s"+i))]},"b"+bi);
  if(b.t==="helps") return o.jsxs("div",{children:[
     o.jsx("h3",{className:"nw-fib-h3",children:t(b.h)}),
     card("",o.jsx("div",{children:b.items.map((h,i)=>o.jsxs("div",{className:"nw-fib-row",children:[
        o.jsx("span",{className:"nw-fib-dot",children:"\u2713"}),
        o.jsxs("div",{className:"nw-fib-row-b",children:[
          o.jsxs("p",{className:"nw-fib-row-t",children:[h.i," ",t(h.tt)]}),
          o.jsx("p",{className:"nw-fib-p",children:t(h.b)})]})
     ]},"h"+i))}),"h")]},"b"+bi);
  if(b.t==="two") return o.jsxs("div",{children:[
     o.jsx("h3",{className:"nw-fib-h3",children:t(b.h)}),
     o.jsxs("div",{className:"nw-fib-two",children:[
       o.jsxs("div",{className:"nw-fib-card nw-fib-good",children:[
         o.jsx("p",{className:"nw-fib-two-t",children:t(b.a.t)}),
         o.jsx("ul",{className:"nw-fib-list",children:(e?b.a.ar:b.a.en).map((x,j)=>o.jsx("li",{children:x},j))})]}),
       o.jsxs("div",{className:"nw-fib-card nw-fib-bad",children:[
         o.jsx("p",{className:"nw-fib-two-t",children:t(b.b.t)}),
         o.jsx("ul",{className:"nw-fib-list",children:(e?b.b.ar:b.b.en).map((x,j)=>o.jsx("li",{children:x},j))})]})
     ]})]},"b"+bi);
  if(b.t==="note") return card(b.cls||"",o.jsxs("div",{children:[
     o.jsx("p",{className:"nw-fib-two-t",children:t(b.tt)}),
     o.jsx("p",{className:"nw-fib-p",children:t(b.p)})]}),"b"+bi);
  if(b.t==="sources") return card("nw-fib-src",o.jsxs("div",{children:[
     o.jsx("p",{className:"nw-fib-two-t",children:e?"📚 المصادر":"📚 Sources"}),
     o.jsx("ul",{className:"nw-fib-src-list",children:b.items.map((k,i)=>{
        const s=NW_TP_SRC_NHS[k];
        return o.jsx("li",{children:o.jsx("a",{href:s.u,target:"_blank",rel:"noopener noreferrer",children:e?s.ar:s.en})},i);
     })})]}),"b"+bi);
  return null;
 });
 return o.jsxs("div",{className:"nw-fib",dir:e?"rtl":"ltr",children:[
   o.jsxs("div",{className:"nw-fib-head",children:[
     o.jsx("div",{className:"nw-fib-hero",children:d.hero}),
     o.jsx("h2",{className:"nw-fib-h",children:e?d.titleAr:d.titleEn}),
     o.jsx("p",{className:"nw-fib-sub",children:e?d.leadAr:d.leadEn})
   ]}),
   blocks,
   o.jsx("div",{className:"nova-note",children:e?"المحتوى للتوعية العامة وليس تشخيصًا أو علاجًا ولا بديلًا عن استشارة الطبيب.":"For general awareness only. Not a diagnosis or treatment, and not a substitute for a doctor."})
 ]});
}
["pcos","insulin","sleep","anemia","calm"].forEach(function(id){
 var d=NW_TP[id];
 Wp.splice(Wp.findIndex(function(h){return h.id==="library"}),0,{id:id,ico:d.ico,ar:d.tileAr,en:d.tileEn,subAr:d.subAr,subEn:d.subEn});
});
