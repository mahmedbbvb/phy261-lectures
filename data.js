/* PHY261 Biophysics — Lectures (Dentistry) */
window.APP_DATA = {
 "lectures": [
  {
   "id": "lec1",
   "num": 1,
   "ar": "مقدمة البايوفيزكس والغشاء الخلوي",
   "en": "Introduction & Cell Membrane",
   "goal": "البنك بيسأل في المحاضرة دي على ٤ حاجات بس: مكونات الغشاء الخلوي، [[macromolecules|الجزيئات الكبيرة]] وإزاي بتتبني وبتتكسر، الكربوهيدرات كمصدر طاقة، والـ [[monosaccharides|السكريات الأحادية]] والـ [[phospholipids|الدهون الفوسفاتية]].",
   "idea": "الغشاء = [[lipids|دهون]] + [[proteins|بروتينات]] + [[carbohydrates|كربوهيدرات]]، ومفيش فيه nucleic acid. والـ phospholipid هو اللي بيكوّن الـ bilayer لأنه [[amphiphilic|فيه جزء محب للماء وجزء كاره للماء]].",
   "law": "بناء البوليمر = [[anabolic dehydration|ربط جزيئين مع إزالة جزيء مياه]]. تكسيره = [[catabolic hydrolysis|كسر الرابطة بين الوحدات بمياه]].",
   "measure": "[[macromolecules|جزيئات عضوية أكبر من 100 kDa]]. [[monosaccharides|سكريات أحادية]] زي الجلوكوز والجالاكتوز والفركتوز والريبوز. [[Lactose|اللاكتوز]] سكر ثنائي مش من الأحاديات.",
   "result": "الكربوهيدرات هي المصدر الرئيسي للطاقة في الخلية. والـ phospholipid رأسه hydrophilic وذيله hydrophobic، وده اللي بيخليه يكوّن طبقتين.",
   "note": "أشهر غلطة: عدّ اللاكتوز من الـ monosaccharides (لأ، ثنائي)، وقلب الـ amphiphilic (الرأس محب للماء والذيل كاره له)."
  },
  {
   "id": "lec2",
   "num": 2,
   "ar": "نقل المواد عبر الغشاء",
   "en": "Materials Transport through Plasma Membrane",
   "goal": "البنك بيسأل على: تعريف الانتشار والقوة الدافعة له، [[random walk|الحركة العشوائية]] وزمن الانتشار، [[Fick’s law|قانون فيك]]، [[osmosis|الأسمزة]] وtonicity، [[facilitated diffusion|الانتشار الميسّر]] والقنوات، والنقل النشط ومضخة Na+/K+.",
   "idea": "الانتشار البسيط: جزيئات صغيرة غير مشحونة بتتحرك من الأعلى للأقل تركيز بلا ATP. الأسمزة = حركة الماء ناحية التركيز الأعلى للمذاب. الـ facilitated = عبر بروتين بدون ATP. النقل النشط = ضد فرق التركيز وبـ ATP.",
   "law": "X = L√N (الحركة العشوائية) — X = √(2Dt) يعني t ∝ x² — [[Fick’s law|J = P ΔC = D A Δc / d]] — [[Na+/K+ pump|3 Na+ برّه و2 K+ جوّه]] في كل دورة.",
   "measure": "[[permeability|معدل الانتشار لوحدة المساحة لوحدة فرق التركيز]] — [[isotonic|نفس الضغط الأسموزي الفعّال]] — [[hypotonic|أقل تركيز فالماء يدخل والخلية تنتفخ]] — [[hypertonic|أعلى تركيز فالماء يخرج والخلية تنكمش]].",
   "result": "زمن الانتشار بيتناسب مع مربع المسافة: ضعف المسافة = ٤ أضعاف الزمن، و١٠ أضعاف المسافة = ١٠٠ ضعف الزمن. عشان كده الانتشار البسيط فعّال على مسافات nm وصعب على مسافات cm.",
   "note": "غلطة شائعة: حساب الزمن بنسبة المسافة نفسها (لأ، بنسبة مربعها). وغلطة تانية: اعتبار الأسمزة حركة مذاب (لأ، حركة ماء)."
  },
  {
   "id": "lec3",
   "num": 3,
   "ar": "الخصائص الكهربية السلبية للغشاء",
   "en": "Passive Electrical Features (Resting State)",
   "goal": "المحاضرة عن الخصائص الكهربية السلبية للغشاء في حالة الراحة: منين بييجي الـ resting potential وإزاي بنقيسه.",
   "idea": "في الراحة مفيش إشارة مناسبة، فيه شحنات موجبة على الـ ECF وسالبة على الـ cytosol. [[resting membrane potential|جهد الراحة عبر الغشاء]] بينشأ من اختلاف توزيع الأيونات ونفاذية الغشاء.",
   "law": "[[Donnan equilibrium|وجود بروتينات غير قابلة للانتشار على ناحية واحدة بيخلي توزيع الأيونات القابلة للانتشار غير متساوي]] — [[equivalent circuit|الغشاء = مقاومة + مكثف + بطارية]] — [[time constant|τ = Rm × Cm]].",
   "measure": "[[Capacitance|C = Q/V]]، والمكثف بيشحن لـ 63% من أقصى قيمة في زمن = τ. الغشاء الدهني بيمثل مقاومة عالية، وتجمّع الأيونات بيمثل المكثف، والـ RMP بيمثل البطارية.",
   "result": "بنقيس Em وRm وIm وCm بالدايرة المكافئة، ومن τ بنحسب Cm لو Rm معروف.",
   "note": "الـ capacitance بتتناسب عكسيًا مع سمك الغشاء، فكل ما الغشاء أسمك الـ capacitance تقل."
  },
  {
   "id": "lec4",
   "num": 4,
   "ar": "الخصائص الكهربية النشطة (Action Potential)",
   "en": "Active Electrical Features (Action Potential)",
   "goal": "المحاضرة عن الخصائص الكهربية النشطة: الـ action potential، منحنى الشدة-المدة، والتطبيقات زي EMG وECG.",
   "idea": "[[threshold stimulus|أقل شدة تنبيه تقدر تنشط الخلية]]، وتحتها مفيش استجابة. منحنى intensity-duration بيوصف العلاقة بين شدة التنبيه ومدته. [[action potential|تغير موضعي مؤقت في جهد الغشاء]] بيمر بـ5 مراحل و[[all-or-none|يا بيحصل بالكامل يا مفيش]].",
   "law": "[[chronaxie|الزمن المقابل لضعف شدة العتبة]] — [[utilization time|الزمن المقابل لشدة العتبة]] — [[refractory period|الوقت اللي الغشاء محتاجه يرتب الأيونات بعد الـ AP]].",
   "measure": "المراحل: [[hypopolarization|Na+ يبدأ يدخل لحد -55 mV]] ← [[depolarization|دخول Na+ السريع]] ← [[overshooting|+30 mV وقنوات Na+ تقفل وK+ تفتح]] ← [[repolarization|خروج K+ ورجوع الجهد]] ← [[hyperpolarization|K+ يكمل خروج والـ Na+/K+ pump يبدأ]].",
   "result": "[[EMG|تسجيل النشاط الكهربي للعضلات]] و[[ECG|تسجيل نشاط القلب]] و[[NCV|سرعة توصيل العصب]]. مدة الـ AP في العصب أقصر من العضلة الهيكلية والقلب.",
   "note": "P wave = انقباض الأذينين، QRS = انقباض البطينين، T = ارتخاء البطينين. وأكبر فرق جهد في الـ ECG بين الذراع اليمين والرجل الشمال (Lead II)."
  },
  {
   "id": "lec5",
   "num": 5,
   "ar": "بايوفيزكس العظام",
   "en": "Biophysics of Bones",
   "goal": "المحاضرة عن العظام: تركيبها، وظايفها، إعادة تشكيلها، مكوناتها، وأنواع الإجهادات اللي بتتعرض لها.",
   "idea": "العظام نسيج حي فيه أوعية وأعصاب و[[osteocytes|خلايا العظم]]. [[osteoblasts|خلايا بتبني العظم]] و[[osteoclasts|خلايا بتكسره]]، والتوازن بينهم هو [[bone remodeling|إعادة تشكيل العظم]].",
   "law": "[[stress|الإجهاد = القوة على وحدة المساحة]] = F/A — و[[strain|الانفعال = التغير النسبي في الطول]] = ΔL/L.",
   "measure": "مكونات العظم: جزء عضوي ([[collagen|الكولاجين]] = مرونة) وجزء غير عضوي ([[minerals|المعادن]] = صلابة) + ماء. وطبقتين: [[compact bone|عظم مضغوط عالي الكثافة]] و[[spongy bone|عظم إسفنجي قليل الكثافة]].",
   "result": "أنواع الإجهادات: [[normal stress|قوة عمودية على المساحة]]، [[shear stress|قوة مماسية]]، [[bending stress|انثناء]]، [[torsion stress|لف ودوران]]، بالإضافة لـ tensile وcompressive.",
   "note": "بعد الولادة الـ osteoblasts أعلى، وبعد سن 40 الـ osteoclasts تغلب فكتلة العظم تقل. النقص أكبر في الستات بسبب نقص هرمون الإستروجين."
  },
  {
   "id": "lec6",
   "num": 6,
   "ar": "ميكانيكا العظام والبيوميتيريالز",
   "en": "Bone Mechanics & Biomaterials",
   "goal": "المحاضرة عن السلوك الميكانيكي للعظام: elastic وplastic، منحنى stress-strain، والقيم المهمة، والبيوميتيريالز.",
   "idea": "[[elastic|بيرجع لشكله الأصلي بعد شيل الإجهاد]] و[[plastic|مبيرجعش]]. المنحنى: linear elastic → [[yield strength|نقطة بداية التشوه البلاستيك]] → [[ultimate tensile strength|أقصى إجهاد يتحمله]] → [[necking|ترقيق موضعي]] → [[fracture strength|نقطة الكسر]].",
   "law": "[[Hooke’s law|الإجهاد بيتناسب طرديًا مع الانفعال في المنطقة المرنة]] و[[Young’s modulus|معامل يونج = σ/ε]].",
   "measure": "[[biomaterial|مادة بتتصنع عشان تتفاعل مع الأنظمة الحيوية]] — لازم يكون فيه [[biocompatibility|توافق حيوي]] و[[biodegradability|قابلية تحلل تدريجي لمكونات غير سامة]].",
   "result": "معامل يونج عالي ← المادة أصلب (stiff). وكثافة العظم المضغوط ثابتة تقريبًا طول العمر، وبتقل مع العمر مع زيادة المسامية.",
   "note": "بعد الكسر بنزرع biomaterial جوه الجسم، فلازم يكون متوافق حيويًا مع العظم."
  },
  {
   "id": "lec7",
   "num": 7,
   "ar": "الموجات الكهرومغناطيسية وتوليد الأشعة السينية",
   "en": "EM Waves & X-ray Generation",
   "goal": "المحاضرة عن الموجات: أنواعها وخصائصها، الطيف الكهرومغناطيسي، وتوليد الأشعة السينية.",
   "idea": "[[wave|اضطراب بينقل الطاقة في اتجاه انتشاره]] — ميكانيكية محتاجة وسط، وكهرومغناطيسية مش محتاجة وسط. الموجات إما [[longitudinal|الاهتزاز في نفس اتجاه الانتشار]] أو [[transverse|الاهتزاز عمودي على الانتشار]].",
   "law": "[[wave speed|v = λ × ν]] — وطاقة الفوتون بتزيد مع التردد، فالتردد الأعلى = طاقة أعلى.",
   "measure": "[[wavelength|المسافة بين نقطتين متتاليتين متشابهتين]] — [[periodic time|زمن الدورة الكاملة]] — [[amplitude|أقصى إزاحة للجزيء المهتز]] — [[frequency|عدد الدورات الكاملة في الثانية]].",
   "result": "الطيف: راديو → ميكروويف → تحت حمراء → ضوء مرئي → فوق بنفسجي → أشعة سينية → جاما. الأشعة السينية طولها 0.001–10 nm وطاقتها عالية فبتكون [[ionizing|مؤينة]].",
   "note": "في أنبوبة Coolidge: الفتيل = الكاثود، والهدف المعدني = الأنود. زيادة الـ kV بتزود أقصى طاقة فوتون، وزيادة الـ mA بتزود عدد الفوتونات (الشدة)."
  },
  {
   "id": "lec8",
   "num": 8,
   "ar": "تصوير العظام بالأشعة السينية",
   "en": "X-ray Imaging & Bone Density",
   "goal": "المحاضرة عن تصوير العظام بالأشعة السينية: Radiography، كثافة العظم (BMD)، DEXA، وتفاعل الأشعة مع المادة.",
   "idea": "[[radiography|تصوير بالأشعة لرؤية التركيب الداخلي للأجسام المعتمة]] — العظم أبيض (امتصاص قوي) والأنسجة الرخوة غامقة، والطاقة المستخدمة 20–150 keV.",
   "law": "[[attenuation|I = I₀ e^(−μx)]] — و[[T-score|مقارنة بكثافة شاب سليم]] و[[Z-score|مقارنة بأقرانه في نفس العمر]].",
   "measure": "[[DEXA|قياس كثافة العظم بأشعة سينية منخفضة الجرعة]] بشعاعين مختلفي الطاقة لفصل العظم عن الأنسجة الرخوة.",
   "result": "T-score ≤ −2.5 = [[osteoporosis|هشاشة عظام]]، وبين −1 و−2.5 = [[osteopenia|نقص كتلة العظم]]، و−1 أو أعلى = طبيعي.",
   "note": "تفاعلات الأشعة: [[photoelectric effect|امتصاص كامل للفوتون مع إلكترون K-shell]]، [[Compton effect|امتصاص جزئي مع إلكترون خارجي]]، و[[Rayleigh scattering|تشتت مرن بدون فقد طاقة]]."
  },
  {
   "id": "lec9",
   "num": 9,
   "ar": "السوائل واللزوجة ومعادلة برنولي",
   "en": "Fluids, Viscosity & Bernoulli",
   "goal": "المحاضرة عن السوائل: اللزوجة، أنواع السوائل، معادلة الاستمرارية، ومعادلة برنولي وتطبيقاتها.",
   "idea": "[[fluids|مواد بتسري لما تتأثر بقوة، ملهاش شكل ثابت]]. [[viscosity|مقاومة السائل للسريان]]. [[Newtonian fluid|لزوجته ثابتة مهما تغير معدل القص]]، وغير النيوتوني بيتغير: [[shear thinning fluid|لزوجته تقل مع زيادة القص]]، [[shear-thickening|بتزيد مع زيادة القص]]، و[[viscoplastic|محتاج حد أدنى من القص عشان يبدأ يسري]].",
   "law": "[[continuity equation|Q1 = Q2 يعني A1v1 = A2v2]] — [[Bernoulli’s principle|P + ½ρv² + ρgh = ثابت]].",
   "measure": "من برنولي: كل ما السرعة زادت الضغط قل. التطبيقات: [[venturi mask|ماسك فينتوري]]، جناح الطيارة، وفتحة الخرطوم اللي بتضيق فبتزود السرعة.",
   "result": "لزوجة الدم بتزيد مع زيادة [[hematocrit|نسبة كرات الدم الحمراء]]، وده بيرفع مقاومة السريان.",
   "note": "الاستمرارية للسرعة (القطر قل ← السرعة زادت)، وبرنولي للضغط (السرعة زادت ← الضغط قل)."
  },
  {
   "id": "lec10",
   "num": 10,
   "ar": "سريان السوائل اللزجة (Poiseuille)",
   "en": "Viscous Flow & Poiseuille",
   "goal": "المحاضرة عن سريان السوائل اللزجة: قانون بوازي، مقاومة السريان، والسريان الصفحي مقابل المضطرب.",
   "idea": "[[Poiseuille’s law|Q = π ΔP r⁴ / (8 η L)]] — السريان بيتناسب طرديًا مع r⁴، فأي تغيير صغير في نصف القطر بيعمل فرق كبير. [[flow resistance|R = ΔP/Q]] وبتزيد كل ما نصف القطر قل.",
   "law": "[[Poiseuille’s law|Q = π ΔP r⁴ / (8 η L)]] — [[Reynolds number|N_R = 2 ρ v r / η]].",
   "measure": "[[equivalent resistance|مقاومة الأوعية المتوازية = Rf / N]] — [[laminar flow|طبقات بتتحرك بسلاسة والسرعة أعلى في المنتصف]] — [[turbulent flow|دوامات وصوت، بيحصل لما السرعة تعدي السرعة الحرجة]].",
   "result": "في الشبكة الوعائية: المساحة الكلية بتزيد فالسرعة بتقل، والمقاومة الكلية بتقل لأن الأوعية متوازية.",
   "note": "الـ Reynolds number بيحدد نوع السريان: كل ما زاد (سرعة أعلى، قطر أكبر، لزوجة أقل) السريان يبقى مضطرب زي عند الـ stenosis."
  }
 ],
 "rules": [
  {
   "e": "lec1",
   "k": "amphiphilic",
   "a": "فيه جزء hydrophobic وجزء hydrophilic",
   "t": "أي سؤال عن amphiphilic أو تركيب phospholipids ← الإجابة اللي بتقول إن الجزيء فيه جزء كاره للماء وجزء محب للماء.",
   "q": [
    6
   ]
  },
  {
   "e": "lec1",
   "k": "monosaccharides",
   "a": "اللاكتوز مش monosaccharide",
   "t": "سؤال monosaccharides اللي فيه EXCEPT ← اللاكتوز (سكر ثنائي) هو الاستثناء.",
   "q": [
    5
   ]
  },
  {
   "e": "lec1",
   "k": "synthesis vs degradation",
   "a": "بناء = anabolic dehydration / تكسير = catabolic",
   "t": "Synthesis ← anabolic dehydration reaction، وDegradation ← catabolic hydrolysis.",
   "q": [
    2,
    3
   ]
  },
  {
   "e": "lec1",
   "k": "main energy source",
   "a": "Carbohydrates",
   "t": "أي سؤال عن المصدر الرئيسي للطاقة في الخلايا ← carbohydrates.",
   "q": [
    4
   ]
  },
  {
   "e": "lec1",
   "k": "membrane components",
   "a": "nucleic acid مش من مكونات الغشاء",
   "t": "سؤال EXCEPT عن مكونات الغشاء الخلوي ← nucleic acid.",
   "q": [
    1
   ]
  },
  {
   "e": "lec2",
   "k": "energy for simple diffusion",
   "a": "فرق التركيز نفسه، مش ATP",
   "t": "أي سؤال عن مصدر طاقة الانتشار البسيط ← existing concentration difference. أي اختيار فيه ATP يبقى غلط.",
   "q": [
    6,
    18,
    29
   ]
  },
  {
   "e": "lec2",
   "k": "diffusion time",
   "a": "الزمن ∝ مربع المسافة",
   "t": "المسافة ×10 ← الزمن ×100، والمسافة ×2 ← الزمن ×4.",
   "q": [
    2,
    24,
    28
   ]
  },
  {
   "e": "lec2",
   "k": "random walk",
   "a": "X = L√N",
   "t": "الإزاحة النموذجية = طول الخطوة × جذر عدد الخطوات.",
   "q": [
    1
   ]
  },
  {
   "e": "lec2",
   "k": "tonicity",
   "a": "hypotonic ← تنتفخ / hypertonic ← تنكمش",
   "t": "الخلية في محلول أقل تركيز (hypotonic) ← تنتفخ، وفي محلول أعلى تركيز (hypertonic) ← تنكمش.",
   "q": [
    11,
    34,
    35,
    36
   ]
  },
  {
   "e": "lec2",
   "k": "Na+/K+ pump",
   "a": "3 Na+ برّه و2 K+ جوّه",
   "t": "أي سؤال عن دورة المضخة ← 3 صوديوم خروج و2 بوتاسيوم دخول، وبتستهلك ATP.",
   "q": [
    9,
    33
   ]
  },
  {
   "e": "lec3",
   "k": "Donnan equilibrium",
   "a": "بروتينات غير قابلة للانتشار على ناحية واحدة",
   "t": "أي سؤال عن Donnan ← سببها وجود بروتينات سالبة غير قابلة للانتشار على ناحية واحدة من الغشاء.",
   "q": [
    3
   ]
  },
  {
   "e": "lec3",
   "k": "equivalent circuit",
   "a": "الغشاء مقاومة عالية / الأيونات مكثف / RMP بطارية",
   "t": "في الدايرة المكافئة: الـ lipid bilayer مقاومة عالية، وتجمّع الأيونات هو المكثف، والـ RMP هو البطارية.",
   "q": [
    1,
    4,
    5,
    6
   ]
  },
  {
   "e": "lec3",
   "k": "time constant",
   "a": "63% من أقصى شحن أو تفريغ",
   "t": "τ هو الزمن اللازم لشحن أو تفريغ المكثف 63% من أقصى قيمة، وτ = Rm × Cm.",
   "q": [
    8,
    11
   ]
  },
  {
   "e": "lec3",
   "k": "resting state",
   "a": "فيها +Ve برّه و-Ve جوّه ومفيش إشارة",
   "t": "سؤال «resting state characterized by … EXCEPT» ← الوصف اللي بيخص الـ active state (وجود إشارة مناسبة) هو الاستثناء.",
   "q": [
    2
   ]
  },
  {
   "e": "lec4",
   "k": "chronaxie vs utilization time",
   "a": "chronaxie = ضعف شدة العتبة",
   "t": "Utilization time ← الزمن عند شدة العتبة، وChronaxie ← الزمن عند ضعف شدة العتبة.",
   "q": [
    3,
    4,
    20,
    21
   ]
  },
  {
   "e": "lec4",
   "k": "AP phases",
   "a": "depolarization = دخول Na+ / repolarization = رجوع الأصل",
   "t": "Depolarization ← ECF سالب والـ cytoplasm موجب، وRepolarization ← الغشاء بيرجع لحالته الأصلية، والـ pump بيبدأ في الـ hyperpolarization.",
   "q": [
    6,
    7,
    8
   ]
  },
  {
   "e": "lec4",
   "k": "ECG waves",
   "a": "P أذين / QRS بطين / T ارتخاء",
   "t": "P wave ← انقباض الأذينين، QRS ← انقباض البطينين، T ← ارتخاء البطينين.",
   "q": [
    15,
    16,
    17
   ]
  },
  {
   "e": "lec4",
   "k": "largest ECG potential",
   "a": "الذراع اليمين والرجل الشمال (Lead II)",
   "t": "أكبر فرق جهد في الـ ECG ← بين الذراع اليمين والرجل الشمال.",
   "q": [
    13,
    18
   ]
  },
  {
   "e": "lec4",
   "k": "AP duration & all-or-none",
   "a": "العصب أقصر مدة، والـ AP all-or-none",
   "t": "لو السؤال عن مدة الـ AP ← العصب (neurons) أقصر مدة. ولو عن طبيعتها ← all-or-none.",
   "q": [
    9,
    10
   ]
  },
  {
   "e": "lec5",
   "k": "bone composition",
   "a": "collagen = مرونة / minerals = صلابة",
   "t": "المرونة ← الكولاجين (الجزء العضوي)، والصلابة ← المعادن (الجزء غير العضوي).",
   "q": [
    7,
    8
   ]
  },
  {
   "e": "lec5",
   "k": "stress types",
   "a": "عمودي = normal، مماسي = shear، انثناء = bending، دوران = torsion",
   "t": "القوة عمودية على المساحة ← normal stress، مماسية ← shear stress، والانثناء ← bending، والدوران ← torsion.",
   "q": [
    15,
    16,
    17,
    18
   ]
  },
  {
   "e": "lec5",
   "k": "compact vs spongy",
   "a": "compact عالي الكثافة / spongy قليل الكثافة",
   "t": "الكثافة العالية ← الطبقة المضغوطة (outer)، والكثافة القليلة ← الإسفنجية (inner).",
   "q": [
    13,
    14
   ]
  },
  {
   "e": "lec5",
   "k": "osteoblasts vs osteoclasts",
   "a": "قبل 40 البناء أعلى، وبعد 40 التكسير أعلى",
   "t": "بعد الولادة الـ osteoblasts أعلى، وبعد 40 الـ osteoclasts تغلب، والنقص أكبر في الستات بسبب الإستروجين.",
   "q": [
    4,
    5,
    6
   ]
  },
  {
   "e": "lec6",
   "k": "elastic vs plastic",
   "a": "elastic بيرجع لشكله، plastic لأ",
   "t": "رجعت لشكلها بعد شيل الإجهاد ← elastic، ومترجعتش ← plastic.",
   "q": [
    1,
    2
   ]
  },
  {
   "e": "lec6",
   "k": "strength points",
   "a": "yield → ultimate tensile → fracture",
   "t": "بداية التشوه البلاستيك ← yield strength، أقصى إجهاد قبل الفشل ← ultimate tensile strength، ونقطة الكسر ← fracture strength.",
   "q": [
    3,
    4,
    5
   ]
  },
  {
   "e": "lec6",
   "k": "Young’s modulus",
   "a": "زاد ← المادة أصلب (stiff)",
   "t": "Young’s modulus عالي معناه مادة stiff.",
   "q": [
    6
   ]
  },
  {
   "e": "lec6",
   "k": "biomaterial",
   "a": "مادة بتتصنع تتفاعل مع الأنظمة الحيوية",
   "t": "تعريف biomaterial ← مادة مصنّعة عشان تتفاعل مع biological systems، ولازم biocompatibility وbiodegradability.",
   "q": [
    7,
    8,
    9
   ]
  },
  {
   "e": "lec7",
   "k": "wave definitions",
   "a": "λ و period و amplitude و frequency زي نص التعريف",
   "t": "أسئلة تعريفات الموجة بتتجاب بنص التعريف: المسافة بين نقطتين متشابهتين، زمن الدورة، أقصى إزاحة، عدد الدورات في الثانية.",
   "q": [
    6,
    7,
    8,
    9,
    10
   ]
  },
  {
   "e": "lec7",
   "k": "ionizing vs non-ionizing",
   "a": "المعيار = طاقة الفوتون",
   "t": "اللي بيحدد ionizing ولا لأ هو طاقة الفوتون مقارنة بطاقات الارتباط الذرية، مش شدة المصدر.",
   "q": [
    4
   ]
  },
  {
   "e": "lec7",
   "k": "X-ray tube",
   "a": "kV ← طاقة الفوتون / mA ← عدد الفوتونات",
   "t": "لزيادة أقصى طاقة فوتون ← زوّد الـ tube voltage (kV). لزيادة الشدة ← زوّد الـ filament current (mA).",
   "q": [
    2
   ]
  },
  {
   "e": "lec7",
   "k": "EM vs mechanical",
   "a": "الكهرومغناطيسية بتنتشر في الفراغ",
   "t": "الفرق الأساسي: EM waves بتشتغل في vacuum، والميكانيكية محتاجة وسط مادي.",
   "q": [
    5
   ]
  },
  {
   "e": "lec8",
   "k": "photoelectric vs Compton vs Rayleigh",
   "a": "PE امتصاص كامل / Compton جزئي / Rayleigh مرن",
   "t": "الفوتون اتمتص بالكامل وإلكترون K-shell طلع ← photoelectric. جزء من الطاقة اتنقل ← Compton. مفيش فقد طاقة ← Rayleigh.",
   "q": [
    1,
    2,
    5,
    8
   ]
  },
  {
   "e": "lec8",
   "k": "T-score",
   "a": "−1 أو أعلى طبيعي، −2.5 أو أقل osteoporosis",
   "t": "T-score: −1 أو أعلى = طبيعي، −2 أو أقل = osteoporosis، والـ osteopenia بين −1 و−2.5.",
   "q": [
    10,
    11
   ]
  },
  {
   "e": "lec8",
   "k": "Z-score",
   "a": "−2 أو أعلى = في المعدل الطبيعي لعمره",
   "t": "Z-score −2 أو أعلى معناه إن كثافة العظم في المدى المتوقع لعمر الشخص.",
   "q": [
    12
   ]
  },
  {
   "e": "lec8",
   "k": "attenuation",
   "a": "I = I₀ e^(−μx)",
   "t": "جزء الشدة اللي بيعدي = e^(−μx)، حيث μ معامل الامتصاص وx السمك.",
   "q": [
    4
   ]
  },
  {
   "e": "lec8",
   "k": "high Z",
   "a": "المادة عالية Z بتمتص أكتر",
   "t": "الرصاص (Z عالي) بيمتص أكتر من الألومنيوم عند 80 keV بسبب مقطع الـ photoelectric الأعلى.",
   "q": [
    9
   ]
  },
  {
   "e": "lec9",
   "k": "Newtonian vs non-Newtonian",
   "a": "النيوتوني لزوجته ثابتة",
   "t": "اللزوجة ثابتة مهما تغير معدل القص ← Newtonian، وبتقل مع القص ← shear thinning.",
   "q": [
    6,
    8
   ]
  },
  {
   "e": "lec9",
   "k": "continuity",
   "a": "A1v1 = A2v2 — القطر قل ← السرعة زادت",
   "t": "أي سؤال عن أنبوبة بتضيق ← السرعة بتزيد بنسبة المساحتين (القطر ÷3 ← السرعة ×9).",
   "q": [
    5,
    11
   ]
  },
  {
   "e": "lec9",
   "k": "Bernoulli",
   "a": "السرعة زادت ← الضغط قل",
   "t": "في نفس المستوى: السرعة أعلى ← ضغط أقل (جناح الطيارة، ماسك فينتوري، الجزء اللي ضاق من الأنبوبة).",
   "q": [
    2,
    3,
    4
   ]
  },
  {
   "e": "lec9",
   "k": "viscosity & hematocrit",
   "a": "hematocrit أعلى ← لزوجة أعلى",
   "t": "زيادة كرات الدم الحمراء بتزود اللزوجة، وده بيرفع مقاومة السريان.",
   "q": [
    7,
    10
   ]
  },
  {
   "e": "lec10",
   "k": "Poiseuille r⁴",
   "a": "نصف القطر ×2 ← السريان ×16",
   "t": "أي سؤال بيغيّر نصف القطر ← استخدم r⁴: r اتضاعف يعني السريان ×16، وr قل للنص يعني المقاومة ×16.",
   "q": [
    5,
    9,
    12,
    13
   ]
  },
  {
   "e": "lec10",
   "k": "resistance",
   "a": "R = ΔP/Q وبتزيد لو r قل",
   "t": "المقاومة عكس السريان: r قل ← R زاد. وفي الأوعية المتوازية المقاومة الكلية بتقل (Rf/N).",
   "q": [
    4,
    7,
    12
   ]
  },
  {
   "e": "lec10",
   "k": "turbulence",
   "a": "السرعة زادت ← turbulent",
   "t": "الـ stenosis بيزود السرعة، فالـ Reynolds number يزيد والسريان يبقى مضطرب.",
   "q": [
    6,
    11
   ]
  },
  {
   "e": "lec10",
   "k": "Bernoulli limitation",
   "a": "بيفترض سائل مثالي بدون لزوجة",
   "t": "برنولي مبيعتبرش فقد الطاقة باللزوجة ولا الاضطراب، فمش بيوصف مقاومة السريان زي بوازي.",
   "q": [
    1
   ]
  }
 ],
 "questions": [
  {
   "n": 1,
   "e": "lec2",
   "q": "If a particle takes 10 000 steps of 2 nm each, its typical displacement will be …….",
   "o": [
    "20,000 nm",
    "200 nm",
    "20 nm",
    "2 nm"
   ],
   "a": 1,
   "x": "الإزاحة في الـ random walk = طول الخطوة × جذر عدد الخطوات = 2 × √10000 = 2 × 100 = 200 nm. الرقم 20,000 nm ده المسار الكلي (طول الخطوة × عدد الخطوات) مش الإزاحة، والـ 20 و2 nm أرقام أقل من اللازم."
  },
  {
   "n": 2,
   "e": "lec2",
   "q": "If O2 molecules take 2 min. to diffuse 1 mm. How long do they take to diffuse 1 cm?",
   "o": [
    "40 min.",
    "400 mi.",
    "20 min.",
    "200 min."
   ],
   "a": 3,
   "x": "زمن الانتشار بيتناسب مع مربع المسافة. المسافة زادت من 1 mm لـ 1 cm يعني ×10، فالزمن يبقى ×100 = 200 دقيقة. الاختيارات التانية حسبت النسبة ×10 أو ×2 غلط."
  },
  {
   "n": 3,
   "e": "lec2",
   "q": "At diffusion equilibrium, what happens?",
   "o": [
    "ATP pumps all particles back",
    "All particles leave the container",
    "All particles stop moving",
    "Particles continue moving, with no net change"
   ],
   "a": 3,
   "x": "عند الاتزان الديناميكي الحركة العشوائية مستمرة في الاتجاهين، لكن صافي الانتقال = صفر. الجزيئات مش بتوقف حركتها، ومفيش مضخة بترجعها، ومفيش حاجة بتخرج من الحاوية."
  },
  {
   "n": 4,
   "e": "lec2",
   "q": "Oxygen is more concentrated in the alveoli than in nearby blood. Its net movement is:",
   "o": [
    "Blood to alveoli",
    "Equal in both directions immediately",
    "Impossible without ATP",
    "Alveoli to blood"
   ],
   "a": 3,
   "x": "الأكسجين أعلى تركيزًا في الحويصلات، فصافي حركته من الحويصلات للدم مع فرق التركيز (انتشار بسيط بلا ATP). الاتجاه العكسي أو التساوي الفوري غلط، والـ ATP مش مطلوب هنا."
  },
  {
   "n": 5,
   "e": "lec2",
   "q": "Which substance is least likely to use simple diffusion?",
   "o": [
    "Sodium ion",
    "A steroid molecule",
    "Carbon dioxide",
    "Oxygen"
   ],
   "a": 0,
   "x": "أيون الصوديوم مشحون، والغشاء الدهني بيمنع الشحنات، فمحتاج قناة أو ناقل. الأكسجين وثاني أكسيد الكربون صغيرين وغير مشحونين، والستيرويد دهني بيعدي الـ bilayer بسهولة."
  },
  {
   "n": 6,
   "e": "lec2",
   "q": "What supplies the energy for simple diffusion?",
   "o": [
    "Light captured by the membrane",
    "The existing concentration difference",
    "ATP hydrolysis",
    "Protein synthesis"
   ],
   "a": 1,
   "x": "الطاقة بتاعة الانتشار البسيط هي الطاقة الحركية للجزيئات الناتجة من فرق التركيز نفسه. مفيش ATP ولا ضوء ولا تصنيع بروتين داخل في الموضوع."
  },
  {
   "n": 7,
   "e": "lec2",
   "q": "Why can a carrier-mediated process reach a maximum rate?",
   "o": [
    "There are limited carriers",
    "Water prevents transport",
    "The solute disappears",
    "The membrane stops moving"
   ],
   "a": 0,
   "x": "النقل بالناقل بيوصل لسرعة قصوى لأن عدد النواقل في الغشاء محدود وكلها بتشتغل (saturation). مش لأن المذاب بيختفي ولا لأن الغشاء بيقف، والماء مش بيمنع النقل."
  },
  {
   "n": 8,
   "e": "lec2",
   "q": "Which substance often needs a protein to cross the bilayer?",
   "o": [
    "Glucose",
    "A small steroid",
    "Oxygen",
    "Carbon dioxide"
   ],
   "a": 0,
   "x": "الجلوكوز كبير وقطبي نسبيًا فمحتاج بروتين ناقل. الأكسجين وثاني أكسيد الكربون صغيرين، والستيرويد صغير ودهني، فالتلاتة بيعدوا بانتشار بسيط."
  },
  {
   "n": 9,
   "e": "lec2",
   "q": "The Na+/K+ pump moves, per cycle:",
   "o": [
    "3 Na+ out and 2 K+ in",
    "2 Na+ out and 3 K+ in",
    "Equal Na+ and K+ out",
    "3 Na+ in and 2 K+ out"
   ],
   "a": 0,
   "x": "مضخة Na+/K+ في كل دورة بتطلع 3 صوديوم للخارج وتدخل 2 بوتاسيوم للداخل مقابل ATP. الاختيارات التانية بتعكس الاتجاه أو بتساوي العدد، والاتنين غلط."
  },
  {
   "n": 10,
   "e": "lec2",
   "q": "A chemical has equal concentration on both sides. What is its net diffusion due to concentration alone?",
   "o": [
    "Always inward",
    "Increasing forever",
    "Always outward",
    "Zero"
   ],
   "a": 3,
   "x": "لو التركيز متساوي على الناحيتين، صافي الانتشار الناتج عن التركيز = صفر، رغم إن الجزيئات لسه بتتحرك عشوائيًا. مفيش «داخل» أو «خارج» مفضل، ومش بيزيد للأبد."
  },
  {
   "n": 11,
   "e": "lec2",
   "q": "If a cell with 300 mOsm/L solute concentration, Which external solution would make it to swell?",
   "o": [
    "600 mOsm/L",
    "300 mOsm/L",
    "450 mOsm/L",
    "150 mOsm/L"
   ],
   "a": 3,
   "x": "الخلية 300 mOsm/L بتنتفخ لو المحلول الخارجي أقل تركيز منها (hypotonic) فالماء يدخل. من الاختيارات، 150 هي الوحيدة الأقل من 300؛ 450 و600 أعلى فالخلية تنكمش، و300 متساوي فمفيش تغير."
  },
  {
   "n": 12,
   "e": "lec2",
   "q": "Which change could make outside fluid more hypertonic?",
   "o": [
    "Equalize effective solute concentrations",
    "Add a solute outside",
    "Remove all solute outside",
    "Add pure water outside"
   ],
   "a": 1,
   "x": "زيادة المذاب برّه بترفع تركيزه فيبقى hypertonic بالنسبة للخلية. إضافة ماء أو شيل المذاب بتخليه hypotonic، ومساواة التركيزين بتخليه isotonic."
  },
  {
   "n": 13,
   "e": "lec2",
   "q": "Does isotonic mean the solutions contain exactly the same chemical composition?",
   "o": [
    "No, they can differ while having equal effective osmotic pressure",
    "Yes, always",
    "Only if ATP is absent",
    "Only for pure water"
   ],
   "a": 0,
   "x": "isotonic معناها نفس الضغط الأسموزي الفعّال، مش نفس التركيب الكيميائي: محلولين مختلفين في نوع المذاب ممكن يكونوا متساويين في الضغط الأسموزي. عشان كده «yes always» غلط."
  },
  {
   "n": 14,
   "e": "lec2",
   "q": "If water can cross but sucrose cannot, adding sucrose to one side initially makes water move:",
   "o": [
    "Away from the sucrose-rich side",
    "Only through an ATP pump",
    "Toward the sucrose-rich side",
    "Nowhere"
   ],
   "a": 2,
   "x": "الماء بيتحرك ناحية الناحية الأعلى تركيزًا في المذاب (السكروز) لأنها الأقل تركيزًا في الماء. مش محتاج ATP، ومش هيمشي بعيد عن السكروز."
  },
  {
   "n": 15,
   "e": "lec2",
   "q": "A grape shrinks in concentrated sugar syrup. Which process explains its water loss?",
   "o": [
    "Secondary active glucose transport",
    "Osmosis",
    "Glucose facilitated diffusion",
    "Primary active sodium transport"
   ],
   "a": 1,
   "x": "العنب في شراب سكري مركّز: المحلول برّه hypertonic فالماء بيخرج من العنب بالـ osmosis فينكمش. النقل النشط للصوديوم أو الجلوكوز مالوش علاقة، والـ facilitated diffusion للجلوكوز مش هو اللي بيخرج الماء."
  },
  {
   "n": 1,
   "e": "lec1",
   "q": "Cell membrane is often composed of the following components EXCEPT ………",
   "o": [
    "Carbohydrates",
    "Nucleic acid",
    "Proteins",
    "Lipids"
   ],
   "a": 1,
   "x": "الغشاء الخلوي مبني من lipids وproteins وcarbohydrates. الـ nucleic acid (DNA وRNA) مادة وراثية جوّه الخلية ومش مكوّن في الغشاء، فـ «Nucleic acid» هي الاستثناء الصح. Carbohydrates موجودة على السطح كـ glycoproteins، والـ lipids هي الـ bilayer، والـ proteins هي القنوات والنواقل."
  },
  {
   "n": 2,
   "e": "lec1",
   "q": "Macromolecules are synthesized via processes called …………… reactions",
   "o": [
    "acetylation",
    "dehydrogenation",
    "anabolic dehydration",
    "catabolic hydrolysis"
   ],
   "a": 2,
   "x": "البناء (synthesis) بيتم بـ anabolic dehydration reaction: إنزيم بيربط جزيئين ويشيل جزيء مياه. الـ acetylation والـ dehydrogenation تفاعلات كيميائية مش بتكوّن بوليمرات، والـ catabolic hydrolysis ده تكسير مش بناء."
  },
  {
   "n": 3,
   "e": "lec1",
   "q": "Macromolecules are degraded via processes called …………… reactions",
   "o": [
    "acetylation",
    "dehydrogenation",
    "anabolic dehydration",
    "catabolic hydrolysis"
   ],
   "a": 3,
   "x": "التكسير (degradation) بيتم بتفاعل كاتابوليك بيكسر الرابطة بين الوحدات بمساعدة إنزيم، والبنك بيسميه catabolic dehydration reaction. الـ anabolic dehydration هو العكس (بناء)، والباقي تفاعلات مش تكسير بوليمرات."
  },
  {
   "n": 4,
   "e": "lec1",
   "q": "……….. are the main sources of energy in cells.",
   "o": [
    "Carbohydrates",
    "Lipids",
    "Nucleic acids",
    "Proteins"
   ],
   "a": 0,
   "x": "الكربوهيدرات هي المصدر الرئيسي للطاقة: بتتكسر لجلوكوز وبيدخل في التنفس الخلوي. الـ lipids مخزن طاقة لكن مش المصدر الرئيسي، والـ proteins والـ nucleic acids وظيفتهم بنائية ووراثية مش وقود أساسي."
  },
  {
   "n": 5,
   "e": "lec1",
   "q": "Monosaccharides include all the following EXCEPT ………",
   "o": [
    "Fructose",
    "Galactose",
    "Lactose",
    "Ribose"
   ],
   "a": 2,
   "x": "الـ monosaccharides سكريات أحادية: fructose وgalactose وribose كلهم أحاديات. الـ lactose سكر ثنائي (glucose + galactose)، فمش monosaccharide وده الاستثناء المطلوب."
  },
  {
   "n": 6,
   "e": "lec1",
   "q": "Phospholipids are amphiphilic structures. Amphiphilic means that they composed of ……",
   "o": [
    "Hydrophobic tail & Hydrophilic head",
    "Two hydrophilic parts",
    "Hydrophobic head & Hydrophilic tail",
    "Two hydrophobic parts"
   ],
   "a": 0,
   "x": "الـ phospholipid مكوّن من رأس محب للماء (hydrophilic head، فيه الفوسفات) وذيلين كارهين للماء (hydrophobic tails، أحماض دهنية) — وده معنى amphiphilic. الاختيارات اللي بتقول رأس كاره وذيل محب أو إن الجزئين من نفس النوع بتعكس التركيب الحقيقي."
  },
  {
   "n": 16,
   "e": "lec2",
   "q": "Diffusion is usually defined as ………….",
   "o": [
    "Movement that always needs ATP",
    "Movement of water only",
    "Movement from higher to lower concentration",
    "Movement only through a protein"
   ],
   "a": 2,
   "x": "الانتشار = حركة الجزيئات من منطقة التركيز الأعلى للأقل بسبب طاقتها الحركية. مش شرط بروتين (ده facilitated)، ومش خاص بالماء (ده osmosis)، ومش محتاج ATP."
  },
  {
   "n": 17,
   "e": "lec2",
   "q": "A drop of dye spreads through water because of …….",
   "o": [
    "ATP made by the dye",
    "A membrane pump",
    "Gravity alone",
    "Random molecular motion"
   ],
   "a": 3,
   "x": "الصبغة بتنتشر بسبب الحركة الجزيئية العشوائية (Brownian motion) الناتجة من تصادم الجزيئات. الجاذبية تأثيرها ضعيف جدًا، ومفيش مضخة غشائية ولا ATP من الصبغة."
  },
  {
   "n": 18,
   "e": "lec2",
   "q": "Where is the net movement of particles greatest?",
   "o": [
    "Only into cells",
    "From low to high concentration",
    "Only out of cells",
    "From high to low concentration"
   ],
   "a": 3,
   "x": "أكبر صافي حركة بيكون من التركيز الأعلى للأقل، وده اتجاه الانتشار الطبيعي. العكس (من الأقل للأعلى) محتاج طاقة، و«داخل/خارج الخلية» مش شرط."
  },
  {
   "n": 19,
   "e": "lec2",
   "q": "Which difference increases diffusion rate?",
   "o": [
    "A steeper concentration gradient",
    "A lower temperature",
    "A thicker barrier",
    "A smaller concentration gradient"
   ],
   "a": 0,
   "x": "فرق تركيز أكبر (steeper gradient) بيزود معدل الانتشار حسب قانون فيك. الحرارة الأقل والحاجز الأسمك وفرق التركيز الأصغر كلهم بيقللوا المعدل."
  },
  {
   "n": 20,
   "e": "lec2",
   "q": "The transport of O2 from alveoli to the nearby blood vessel occurs …………",
   "o": [
    "Actively through lipid bilayer",
    "Passively through lipid bilayer",
    "Through transmembrane channels from high to low concentration",
    "Through carrier proteins against concentration gradient"
   ],
   "a": 1,
   "x": "الأكسجين صغير وغير مشحون، فبيعدي الـ lipid bilayer نفسه بانتشار بسيط من الحويصلات للدم. مش محتاج قنوات ولا نواقل، ومش نشط ولا ضد فرق التركيز."
  },
  {
   "n": 21,
   "e": "lec2",
   "q": "How long does O₂ take to diffuse 20 µm? (D = 2 × 10⁻⁹ m²/s)",
   "o": [
    "10s",
    "0.01s",
    "100s",
    "0.1s"
   ],
   "a": 3,
   "x": "باستخدام t = x²/(2D): x = 20 µm = 2×10⁻⁵ m، فـ t = (4×10⁻¹⁰)/(2×2×10⁻⁹) = 0.1 ثانية. الأرقام التانية (10 و100 ثانية و0.01) ناتجة عن حساب غلط للمربع أو للأسس."
  },
  {
   "n": 22,
   "e": "lec2",
   "q": "At the nerve–muscle junction, acetylcholine crosses a gap of about 20 nm. If D ≈ 4 × 10⁻¹⁰ m²/s, how long does this take?",
   "o": [
    "0.05 µs",
    "50 µs",
    "5 µs",
    "0.5 µs"
   ],
   "a": 3,
   "x": "x = 20 nm = 2×10⁻⁸ m، فـ t = (4×10⁻¹⁶)/(2×4×10⁻¹⁰) = 5×10⁻⁷ ثانية = 0.5 µs. الـ 5 µs و50 µs و0.05 µs كلها أخطاء في تحويل الوحدات أو في القسمة."
  },
  {
   "n": 23,
   "e": "lec2",
   "q": "Simple diffusion is much more effective if the diffused distance is ………….",
   "o": [
    "Non is correct",
    "very long in cm range",
    "very small in nm range",
    "moderate in µm range"
   ],
   "a": 2,
   "x": "الانتشار البسيط فعّال جدًا على مسافات صغيرة في حدود nm (زي داخل الخلية والوصلة العصبية-العضلية)، وبيبقى بطيء جدًا على مسافات µm الكبيرة أو cm، عشان كده «nm range» هي الإجابة."
  },
  {
   "n": 24,
   "e": "lec2",
   "q": "If the typical displacement of molecules is doubled, the required diffusion time should …………",
   "o": [
    "Be doubled",
    "Be halved",
    "Decrease to its quarter",
    "Increase to its fourfold"
   ],
   "a": 3,
   "x": "بما إن t ∝ x²، لو الإزاحة اتضاعفت فالزمن يبقى 4 أضعاف، مش الضعف. الاختيارات اللي بتقول الضعف أو النص أو الربع كلها بتفترض علاقة خطية غلط."
  },
  {
   "n": 25,
   "e": "lec2",
   "q": "What happens if the concentration gradient for a simple-diffusing solute reverses?",
   "o": [
    "Net movement reverses",
    "ATP is needed",
    "The membrane becomes impermeable",
    "The solute stops all random motion"
   ],
   "a": 0,
   "x": "لو فرق التركيز انعكس، صافي الحركة ينعكس معاه. الغشاء مش بيبقى غير منفذ، ومفيش ATP داخل في الانتشار البسيط، والحركة العشوائية مستمرة برضه."
  },
  {
   "n": 26,
   "e": "lec2",
   "q": "Why can oxygen cross the membrane directly?",
   "o": [
    "It binds ATP",
    "It has a large electric charge",
    "It is carried by ribosomes",
    "It is small and nonpolar"
   ],
   "a": 3,
   "x": "الأكسجين جزيء صغير وغير قطبي، وده اللي بيخليه يعدي الـ lipid bilayer مباشرة. مفيش شحنة كبيرة ولا ATP ولا رايبوسومات في العبور."
  },
  {
   "n": 27,
   "e": "lec2",
   "q": "If a protein channel opens, K+ moves down its concentration gradient. This is:",
   "o": [
    "Indirect active transport",
    "Facilitated diffusion",
    "Direct active transport",
    "Simple diffusion"
   ],
   "a": 1,
   "x": "قناة بروتينية فتحت والأيون بيتحرك مع فرق التركيز = facilitated diffusion. مش simple diffusion لأنه عبر بروتين، ومش active لأنه مش ضد التركيز ولا بيستهلك ATP."
  },
  {
   "n": 28,
   "e": "lec2",
   "q": "Oxygen diffuses across one cell, 10 µm wide, in about 0.03 s. How long does it need to diffuse 1 mm?",
   "o": [
    "5 h",
    "0.5 min.",
    "50 s",
    "5 min."
   ],
   "a": 3,
   "x": "المسافة زادت من 10 µm لـ 1 mm يعني ×100، والزمن بيتناسب مع مربع المسافة فيبقى ×10,000: 0.03 × 10,000 = 300 ثانية = 5 دقايق. الاختيارات التانية حسبت النسبة خطي أو غلط في التحويل."
  },
  {
   "n": 29,
   "e": "lec2",
   "q": "Which of the following transport processes requires cellular energy (ATP)?",
   "o": [
    "Osmosis",
    "Diffusion",
    "Facilitated diffusion",
    "Active transport"
   ],
   "a": 3,
   "x": "النقل النشط هو اللي بيستهلك ATP لأنه بيمشي ضد فرق التركيز. الانتشار والأسمزة والـ facilitated diffusion كلهم سلبيين وبلا ATP."
  },
  {
   "n": 30,
   "e": "lec2",
   "q": "Which of the following correctly defines osmosis?",
   "o": [
    "Solute diffusion across a membrane",
    "Solvent movement from low to high solute concentration",
    "Movement of solute and solvent together",
    "Solvent movement from high to low solute concentration"
   ],
   "a": 1,
   "x": "الأسمزة = حركة المذيب (الماء) من الناحية الأقل تركيزًا في المذاب للناحية الأعلى تركيزًا فيه. مش حركة مذاب، ومش حركة الاتنين مع بعض، والعكس (من الأعلى للأقل مذاب) غلط."
  },
  {
   "n": 31,
   "e": "lec2",
   "q": "Stress-gated ion channels are usually found in……..",
   "o": [
    "Retinal cells",
    "Tongue cells",
    "Kidney tubules cells",
    "Inner ear cells"
   ],
   "a": 3,
   "x": "القنوات الميكانيكية (stress-gated) موجودة في خلايا الشعر في الأذن الداخلية، اللي بتتحول الصوت لاهتزاز ميكانيكي لsignal كهربي. الشبكية فيها قنوات ضوئية، والكلى والتذوق أنواع تانية."
  },
  {
   "n": 32,
   "e": "lec2",
   "q": "Acetylcholine neurotransmitter is one of the ……",
   "o": [
    "Deactivating ligands",
    "Extracellular ligands",
    "Intracellular ligands",
    "Stress ligands"
   ],
   "a": 1,
   "x": "الأستيل كولين ليجند خارجي (extracellular ligand) بييجي من خارج الخلية ويرتبط بمستقبل على الغشاء. مش داخل الخلية، ومش ليجند ميكانيكي، ومفيش حاجة اسمها deactivating ligands."
  },
  {
   "n": 1,
   "e": "lec3",
   "q": "Which of the following circuits could be used to be equivalent to cell membrane?",
   "o": [
    "DC circuit",
    "RL circuit",
    "RC circuit",
    "RLC circuit"
   ],
   "a": 2,
   "x": "الغشاء يخزن شحنة مثل capacitor، وتسريب الأيونات يتمثل في resistance، فالنموذج RC."
  },
  {
   "n": 33,
   "e": "lec2",
   "q": "Which protein directly uses ATP to move ions?",
   "o": [
    "Light gated ion channels",
    "Na+ voltage ion channels",
    "Na+/K+ pump",
    "K+ voltage ion channels"
   ],
   "a": 2,
   "x": "مضخة Na+/K+ هي اللي بتستخدم ATP مباشرة (نقل نشط مباشر). القنوات المفتوحة بالجهد أو بالضوء بتسمح بمرور الأيونات مع فرق التركيز من غير ATP."
  },
  {
   "n": 34,
   "e": "lec2",
   "q": "A red blood cell placed in a strongly hypotonic solution will tend to:",
   "o": [
    "Swell and possibly burst",
    "Shrink",
    "Remain unchanged",
    "Pump all water out"
   ],
   "a": 0,
   "x": "في محلول hypotonic (أقل تركيزًا من الخلية) الماء بيدخل بالـ osmosis، فالكرية الحمراء بتنتفخ وممكن تنفجر. الانكماش بيحصل في المحلول المركّز مش المخفف."
  },
  {
   "n": 35,
   "e": "lec2",
   "q": "A red blood cell placed in a strongly hypertonic solution will tend to:",
   "o": [
    "Shrink",
    "Pump all water out",
    "Swell and possibly burst",
    "Remain unchanged"
   ],
   "a": 0,
   "x": "في محلول hypertonic الماء بيخرج من الكرية بالـ osmosis فتنكمش. الانتفاخ والانفجار بيحصلوا في المحلول المخفف، ومفيش مضخة بتطرد كل الماء."
  },
  {
   "n": 36,
   "e": "lec2",
   "q": "If a cell with 300 mOsm/L solute concentration, which external solution would make it shrink?",
   "o": [
    "150 mOsm/L",
    "300 mOsm/L",
    "600 mOsm/L",
    "250 mOsm/L"
   ],
   "a": 2,
   "x": "الخلية 300 mOsm/L بتنكمش لو المحلول الخارجي أعلى تركيز (hypertonic)، يعني 600. الـ 150 و250 أقل فالخلية تنتفخ، والـ 300 متساوي فمفيش تغير."
  },
  {
   "n": 2,
   "e": "lec3",
   "q": "The resting state is characterized by all the following ECXPT …………",
   "o": [
    "Cell is alive & function.",
    "Generate potential called RMP of -70 mV.",
    "Accumulation of positive on ECF & negative ions on cytosol.",
    "A Proper & sufficient signal is applied to the neurons."
   ],
   "a": 3,
   "x": "المطلوب EXCEPT: وصول stimulus مناسب وكافي يخرج الخلية من حالة الـ resting state."
  },
  {
   "n": 1,
   "e": "lec4",
   "q": "The active state is characterized by all the following ECXPT …………",
   "o": [
    "A Proper & sufficient signal is applied to the neurons.",
    "Accumulation of positive on ECF & negative ions on cytosol.",
    "The RMP vanishes.",
    "Cell is functional."
   ],
   "a": 1,
   "x": "الخارج موجب والداخل سالب هو وصف حالة الـ resting state، مش الـ active state عمومًا."
  },
  {
   "n": 37,
   "e": "lec2",
   "q": "Having semipermeable membrane means that the membrane …………",
   "o": [
    "Allows the transport of all types of ions and molecules",
    "Blocking the transport of all types of ions and molecules",
    "Allows the transport of some species, while blocking others",
    "Depends on only one mechanism for transporting species"
   ],
   "a": 2,
   "x": "الغشاء نصف المنفذ (semipermeable) بيسمح لبعض الأنواع بالمرور ويمنع غيرها حسب الحجم والشحنة والذوبان في الدهون. مش بيسمح بكل حاجة ولا بيمنع كل حاجة."
  },
  {
   "n": 3,
   "e": "lec3",
   "q": "Donnan Effect is usually attributed to ……………",
   "o": [
    "Presence of positively charged species on only one side of a semipermeable membrane",
    "Presence of negatively charged species on only one side of a semipermeable membrane",
    "Presence of negatively charged species on both sides of a semipermeable membrane"
   ],
   "a": 1,
   "x": "الأيونات السالبة غير النافذة في جانب واحد تغيّر توزيع الأيونات النافذة: Donnan effect."
  },
  {
   "n": 4,
   "e": "lec3",
   "q": "In simulating the plasma membrane as an electrical circuit, the lipid bilayer can be replaced by ………………",
   "o": [
    "Power supply of known potential difference",
    "Very small electric current",
    "Parallel-plate capacitor",
    "High-value resistance"
   ],
   "a": 3,
   "x": "في الدايرة المكافئة للغشاء: الـ lipid bilayer بيمثل مقاومة عالية (RM) لأن الأيونات بتعديه بصعوبة، والـ protein channels هي المسار اللي بيسمح للأيونات تعدي."
  },
  {
   "n": 5,
   "e": "lec3",
   "q": "In simulating the plasma membrane as an electrical circuit, the accumulation of ions around cell membrane can be represented by ………………",
   "o": [
    "Very small electric current",
    "Power supply of known potential difference",
    "Parallel-plate capacitor",
    "High value resistance"
   ],
   "a": 2,
   "x": "الأيونات على جانبي الغشاء تمثل شحنات على لوحين بينهما عازل: parallel-plate capacitor."
  },
  {
   "n": 6,
   "e": "lec3",
   "q": "In simulating the plasma membrane as an electrical circuit, the RMP can be replaced by ………………",
   "o": [
    "Very small electric current",
    "Power supply of known potential difference",
    "High value resistance",
    "Parallel-plate capacitor"
   ],
   "a": 1,
   "x": "الاختيار في النموذج الدراسي هو مصدر فرق جهد لتمثيل الـ RMP."
  },
  {
   "n": 7,
   "e": "lec3",
   "q": "In measuring the passive electrical features of a cell membrane, the measured electric current is ………………",
   "o": [
    "A variable signal",
    "A time-dependent exponential signal",
    "A time-independent square signal",
    "A time-independent exponential signal"
   ],
   "a": 1,
   "x": "تيار الـ RC transient يتغير أسيًا مع الزمن، مش قيمة ثابتة."
  },
  {
   "n": 8,
   "e": "lec3",
   "q": "The time constant (τ) is usually defined as ……………………",
   "o": [
    "The time required by a capacitor to charge or discharge 37% of its maximum capacitance",
    "The time required by a capacitor to charge or discharge 63% of its maximum capacitance",
    "The time required by a capacitor to charge or discharge 36% of its maximum capacitance",
    "The time required by a capacitor to charge or discharge 73% of its maximum capacitance"
   ],
   "a": 1,
   "x": "الـ time constant τ هو الزمن اللي المكثف بياخده ليشحن أو يفرّغ 63% من أقصى قيمة، وبيتساوي RM × CM."
  },
  {
   "n": 9,
   "e": "lec3",
   "q": "If the thickness of a cylindrical capacitor is doubled, its capacitance will",
   "o": [
    "Be halved",
    "Increase fourfold",
    "Be doubled",
    "Be the same"
   ],
   "a": 0,
   "x": "الإجابة بتفترض تقريب الغشاء الرقيق: زيادة السمك تقلل capacitance، والمضاعفة تنصفها تقريبًا."
  },
  {
   "n": 2,
   "e": "lec4",
   "q": "…… signals are the most suitable for studying the electrical features of membranes.",
   "o": [
    "Light",
    "Mechanical",
    "Chemical",
    "Electrical"
   ],
   "a": 3,
   "x": "الـ electrical stimulus بيسمح بالتحكم في شدة النبضة ومدتها عند اختبار الغشاء."
  },
  {
   "n": 3,
   "e": "lec4",
   "q": "In intensity-duration curve, the relationship between intensity & duration is …….…………….",
   "o": [
    "Linear inverse relationship",
    "Linear direct relationship",
    "Nonlinear direct relationship",
    "Nonlinear inverse relationship"
   ],
   "a": 3,
   "x": "النبضة الأقصر تحتاج شدة أكبر؛ الـ strength–duration curve عكسي وغير خطي."
  },
  {
   "n": 4,
   "e": "lec4",
   "q": "Chronaxie is the time interval corresponds to …….…………….",
   "o": [
    "2X threshold intensity",
    "Subthreshold intensity",
    "Threshold intensity",
    "Hyperpolarization phase"
   ],
   "a": 0,
   "x": "الـ chronaxie هي مدة النبضة عند ضعف الـ threshold أو rheobase."
  },
  {
   "n": 5,
   "e": "lec4",
   "q": "Highly excitable nerves usually need …….…………….",
   "o": [
    "Small intensity threshold intensity whatever its type.",
    "Proper intensity whatever its intensity of proper signals",
    "Small intensity threshold intensity of proper signals",
    "Large intensity threshold intensity of proper signals"
   ],
   "a": 2,
   "x": "العصب الأعلى excitability يستجيب لمنبّه مناسب بشدة أقل."
  },
  {
   "n": 6,
   "e": "lec4",
   "q": "During the depolarization phase of action potential, the ………………",
   "o": [
    "ECF is negative & cytoplasm is positive",
    "Both ECF & cytoplasm are negatively charged",
    "ECF is positive & cytoplasm is negative",
    "Both ECF & cytoplasm are positively charged"
   ],
   "a": 0,
   "x": "دخول Na⁺ يرفع جهد الداخل؛ أثناء الـ overshoot يصبح الداخل موجبًا بالنسبة للخارج."
  },
  {
   "n": 7,
   "e": "lec4",
   "q": "During the repolarization phase of action potential, the ………………",
   "o": [
    "Both ECF & cytoplasm are negatively charged",
    "Na+ ion channels are still open, while K+ channels are closed",
    "ECF is negative & cytoplasm is positive",
    "Both ECF & cytoplasm restore their original state"
   ],
   "a": 3,
   "x": "في repolarization، خروج K⁺ يرجّع فرق الجهد نحو حالته الأصلية."
  },
  {
   "n": 8,
   "e": "lec4",
   "q": "The Na+/K+ pump starts its work during ……. phase.",
   "o": [
    "Hypopolarization",
    "Depolarization",
    "Hyperpolarization",
    "Repolarization"
   ],
   "a": 2,
   "x": "الـ Na+/K+ pump بيبدأ يشتغل في مرحلة الـ hyperpolarization، بعد ما K+ يكمل خروجه والجهد يوصل لحوالي -80 mV."
  },
  {
   "n": 9,
   "e": "lec4",
   "q": "Action Potential is a …………… change of the resting membrane potential",
   "o": [
    "sudden, fast, permanent, and propagating",
    "sudden, fast, transitory, and stationary",
    "sudden, fast, transitory, and propagating",
    "sudden, slow, transitory, and propagating"
   ],
   "a": 2,
   "x": "تعريف المحاضرة: تغير مفاجئ وسريع ووقتي (transitory) ومنتشر (propagating) في الـ resting membrane potential — يعني بيمشي للقطعة اللي جنبه بنفس الشدة من غير ما يضعف."
  },
  {
   "n": 10,
   "e": "lec4",
   "q": "The smallest duration of action potential occurs in ……………………",
   "o": [
    "Cardiac muscles",
    "Neurons",
    "Soft tissues",
    "Skeletal muscles"
   ],
   "a": 1,
   "x": "الـ action potential في أغلب الأعصاب قصير مقارنةً بالعضلات، خصوصًا القلبية."
  },
  {
   "n": 11,
   "e": "lec4",
   "q": "………. is a diagnostic technique records the electrical activity of skeletal muscles & their motor neurons, during movement",
   "o": [
    "ERG",
    "EEG",
    "ECG",
    "EMG"
   ],
   "a": 3,
   "x": "الـ EMG يسجل النشاط الكهربائي للعضلات الهيكلية وارتباطه بتنشيط الوحدات الحركية."
  },
  {
   "n": 12,
   "e": "lec4",
   "q": "………. is a diagnostic technique records the electrical activity of heart.",
   "o": [
    "ERG",
    "ECG",
    "EEG",
    "EMG"
   ],
   "a": 1,
   "x": "الـ ECG يسجل النشاط الكهربائي للقلب من أقطاب على الجسم."
  },
  {
   "n": 13,
   "e": "lec4",
   "q": "Which of the following is the largest potential difference measured from ECG?",
   "o": [
    "The potential difference between the right arm and left leg",
    "The potential difference between the right arm and right leg",
    "The potential difference between the left arm and left leg",
    "The potential difference between the left and right arms"
   ],
   "a": 0,
   "x": "أكبر فرق جهد في الـ ECG هو Lead II، بين الذراع اليمين والرجل الشمال."
  },
  {
   "n": 14,
   "e": "lec4",
   "q": "NCV below 10 ms-1 reflects a problem in the ………..",
   "o": [
    "Nerve only & the muscle is normal",
    "Both the nerve and its muscle",
    "Muscle only & the nerve is normal",
    "Not enough data to decide"
   ],
   "a": 0,
   "x": "NCV أقل من 10 m/s معناه المشكلة في العصب نفسه، والعضلة سليمة."
  },
  {
   "n": 15,
   "e": "lec4",
   "q": "In ECG, the P-wave represents ………………",
   "o": [
    "The contraction of the two atria",
    "The relaxation of the two ventricles",
    "The relaxation of the two atria",
    "The contraction of the two ventricles"
   ],
   "a": 0,
   "x": "الـ P wave تمثل atrial depolarization التي تسبق انقباض الأذينين."
  },
  {
   "n": 16,
   "e": "lec4",
   "q": "In ECG, the QRS-complex represents ………………",
   "o": [
    "The contraction of the two atria",
    "The contraction of the two ventricles",
    "The relaxation of the two ventricles",
    "The relaxation of the two atria"
   ],
   "a": 1,
   "x": "الـ QRS يمثل ventricular depolarization التي تسبق انقباض البطينين."
  },
  {
   "n": 17,
   "e": "lec4",
   "q": "In ECG, the T-wave represents ………………",
   "o": [
    "The relaxation of the two ventricles",
    "The contraction of the two ventricles",
    "The relaxation of the two atria",
    "The contraction of the two atria"
   ],
   "a": 0,
   "x": "الـ T wave تمثل ventricular repolarization التي تسبق الارتخاء."
  },
  {
   "n": 18,
   "e": "lec4",
   "q": "In ECG, the largest potential difference is between ………………",
   "o": [
    "The left arm and right arm",
    "The right arm and the right leg",
    "The right arm and the left leg",
    "The left arm and the left leg"
   ],
   "a": 2,
   "x": "أكبر فرق جهد في الـ ECG بين الذراع اليمين والرجل الشمال (Lead II)."
  },
  {
   "n": 1,
   "e": "lec5",
   "q": "Bones are composed of ………….",
   "o": [
    "Osteocytes",
    "Monocytes",
    "Adipocytes",
    "Lymphocytes"
   ],
   "a": 0,
   "x": "الـ osteocytes هي خلايا عظمية ناضجة موجودة داخل الـ bone matrix."
  },
  {
   "n": 2,
   "e": "lec5",
   "q": "The skeletal system performs the following functions EXCEPT …………",
   "o": [
    "Protection",
    "O2 Transport",
    "Support",
    "Nourishment"
   ],
   "a": 1,
   "x": "نقل O₂ وظيفة الدم والهيموجلوبين؛ الحماية والدعم من وظائف الهيكل العظمي."
  },
  {
   "n": 3,
   "e": "lec5",
   "q": "Bones could store ………. minerals for future use.",
   "o": [
    "Phosphorous",
    "Magnesium",
    "Sulphur",
    "Calcium"
   ],
   "a": 3,
   "x": "العظم مخزن أساسي للـ calcium، وكمان للفوسفات؛ اختيار البنك هنا calcium."
  },
  {
   "n": 4,
   "e": "lec5",
   "q": "After the birth, the rate of activity of osteoblasts is ……….. osteoclasts.",
   "o": [
    "Larger than",
    "Not enough data",
    "Lower than",
    "The same as that"
   ],
   "a": 0,
   "x": "أثناء النمو يُتوقع صافي بناء أكبر للعظم: نشاط osteoblasts يتغلب على نشاط osteoclasts."
  },
  {
   "n": 5,
   "e": "lec5",
   "q": "After the age of 40, the rate of activity of osteoblasts is ……….. osteoclasts.",
   "o": [
    "Lower than",
    "The same as that",
    "Not enough data",
    "Larger than"
   ],
   "a": 0,
   "x": "مع التقدم في العمر يمكن أن يغلب هدم العظم على بنائه، حسب نموذج المحاضرة."
  },
  {
   "n": 6,
   "e": "lec5",
   "q": "The rate of bone mass reduction is greater in women relative to men due to deficiency of ……… hormone.",
   "o": [
    "Testosterone",
    "Estrogen",
    "Prolactin",
    "Progesterone"
   ],
   "a": 1,
   "x": "نقص estrogen بعد انقطاع الطمث يسرّع فقد العظم بزيادة الـ bone resorption."
  },
  {
   "n": 7,
   "e": "lec5",
   "q": "………. is responsible for the flexibility of bones.",
   "o": [
    "Calcium phosphate",
    "Hydroxyapatite crystals",
    "Calcium carbonate",
    "Collagen"
   ],
   "a": 3,
   "x": "الـ collagen يدي العظم مرونة نسبية ومقاومة لقوى الشد."
  },
  {
   "n": 8,
   "e": "lec5",
   "q": "………. is responsible for the hardness of bones.",
   "o": [
    "Collagen",
    "Calcium phosphate",
    "Hydroxyapatite crystals",
    "Calcium carbonate"
   ],
   "a": 2,
   "x": "بلورات hydroxyapatite هي المكوّن المعدني اللي يدي العظم الصلابة."
  },
  {
   "n": 9,
   "e": "lec5",
   "q": "………. Occupies 40% of the volume of bones.",
   "o": [
    "Collagen",
    "Calcium phosphate",
    "Calcium carbonate",
    "Hydroxyapatite crystals"
   ],
   "a": 3,
   "x": "وفق أرقام البنك، الـ hydroxyapatite يمثل حوالي 40% من الحجم."
  },
  {
   "n": 10,
   "e": "lec5",
   "q": "………. Occupies 60% of the volume of bones.",
   "o": [
    "Calcium carbonate",
    "Collagen",
    "Hydroxyapatite crystals",
    "Calcium phosphate"
   ],
   "a": 1,
   "x": "وفق التقسيم المبسّط في البنك، الـ collagen يمثل حوالي 60% من الحجم."
  },
  {
   "n": 11,
   "e": "lec5",
   "q": "………. Occupies 60% of the mass of bones.",
   "o": [
    "Collagen",
    "Calcium phosphate",
    "Hydroxyapatite crystals",
    "Calcium carbonate"
   ],
   "a": 2,
   "x": "وفق أرقام البنك، الـ hydroxyapatite يمثل حوالي 60% من الكتلة."
  },
  {
   "n": 12,
   "e": "lec5",
   "q": "………. Occupies 40% of the mass of bones.",
   "o": [
    "Calcium phosphate",
    "Hydroxyapatite crystals",
    "Collagen",
    "Calcium carbonate"
   ],
   "a": 2,
   "x": "وفق التقسيم المبسّط في البنك، الـ collagen يمثل حوالي 40% من الكتلة."
  },
  {
   "n": 13,
   "e": "lec5",
   "q": "The part of bones which is characterized by high density is ………..",
   "o": [
    "Spongy layer",
    "Bone marrow cavity",
    "Compact layer",
    "Periosteum"
   ],
   "a": 2,
   "x": "الـ compact bone طبقة كثيفة، وفراغاتها أقل من الـ spongy bone."
  },
  {
   "n": 14,
   "e": "lec5",
   "q": "The part of bones which is characterized by low density is ………..",
   "o": [
    "Compact layer",
    "Spongy layer",
    "Periosteum",
    "Bone marrow cavity"
   ],
   "a": 1,
   "x": "الـ spongy bone عبارة عن trabeculae بينها فراغات، فالكثافة الظاهرية أقل."
  },
  {
   "n": 15,
   "e": "lec5",
   "q": "In longitudinal stresses, the force is …………. to the area.",
   "o": [
    "normal",
    "tangential",
    "angular",
    "parallel"
   ],
   "a": 0,
   "x": "في الـ normal stress، القوة عمودية على سطح المقطع، سواء شد أو ضغط."
  },
  {
   "n": 16,
   "e": "lec5",
   "q": "In shear stresses, the force is …………. to the area.",
   "o": [
    "perpendicular",
    "tangential",
    "normal",
    "angular"
   ],
   "a": 1,
   "x": "في الـ shear stress، القوة بتأثر موازيًا للسطح (tangential)."
  },
  {
   "n": 17,
   "e": "lec5",
   "q": "………. Stresses often result in bending of objects",
   "o": [
    "Normal",
    "Bending",
    "Torsion",
    "Shear"
   ],
   "a": 1,
   "x": "الـ bending إجهاد سببه حمل بيخلي الجسم ينحني."
  },
  {
   "n": 18,
   "e": "lec5",
   "q": "………. Stresses often result in rotation of objects",
   "o": [
    "Shear",
    "Torsion",
    "Bending",
    "Normal"
   ],
   "a": 1,
   "x": "الـ torsion يحصل مع عزم بيلف الجسم حوالين محوره."
  },
  {
   "n": 1,
   "e": "lec6",
   "q": "Elastic materials are those …………….",
   "o": [
    "could change the applied stress",
    "could withstand the change due to the applied stress",
    "could not regain their original shape after removing stress",
    "could regain their original shape after removing stress"
   ],
   "a": 3,
   "x": "الـ elastic deformation قابل للعكس بعد إزالة الحمل ضمن الحد المرن."
  },
  {
   "n": 2,
   "e": "lec6",
   "q": "Plastic materials are those …………….",
   "o": [
    "could regain their original shape after removing stress",
    "could change the applied stress",
    "could not regain their original shape after removing stress",
    "could withstand the change due to the applied stress"
   ],
   "a": 2,
   "x": "الـ plastic deformation يسيب تغير دائم حتى بعد إزالة الحمل."
  },
  {
   "n": 3,
   "e": "lec6",
   "q": "………. is the point at which the material starts to deform plastically",
   "o": [
    "Necking",
    "Yield strength",
    "Ultimate tensile strength",
    "Fracture strength"
   ],
   "a": 1,
   "x": "الـ yield strength بداية التشوه الدائم، بعد الجزء المرن."
  },
  {
   "n": 4,
   "e": "lec6",
   "q": "………. is the maximum applied stress that the tested material can withstand prior to failure",
   "o": [
    "Necking",
    "Ultimate tensile strength",
    "Fracture strength",
    "Yield strength"
   ],
   "a": 1,
   "x": "الـ ultimate tensile strength أقصى engineering stress على منحنى الشد."
  },
  {
   "n": 5,
   "e": "lec6",
   "q": "………. is the stress at which the material is fractured & get failed",
   "o": [
    "Ultimate tensile strength",
    "Fracture strength",
    "Necking",
    "Yield strength"
   ],
   "a": 1,
   "x": "الـ fracture strength هو الإجهاد عند انكسار العينة، مش بالضرورة أعلى نقطة على المنحنى."
  },
  {
   "n": 6,
   "e": "lec6",
   "q": "If the Young’s modulus of a material is high, the material is ………",
   "o": [
    "stiff",
    "ductile",
    "flexible",
    "brittle"
   ],
   "a": 0,
   "x": "Young’s modulus هو نسبة الإجهاد للانفعال في النطاق المرن؛ قيمة أعلى تعني مادة أشد صلابة."
  },
  {
   "n": 7,
   "e": "lec6",
   "q": "…………… is a substance fabricated to interact with biological systems",
   "o": [
    "Biomarker",
    "Biosensor",
    "Biomaterial",
    "Bioreactor"
   ],
   "a": 2,
   "x": "الـ biomaterial مصمم عشان يتفاعل مع نظام حيوي لغرض معين."
  },
  {
   "n": 1,
   "e": "lec7",
   "q": "Which statement best describes bremsstrahlung X-ray production in an X-ray tube?",
   "o": [
    "It results from the continuous deceleration of electrons in the electric field of nuclei, producing a broad spectrum of X-ray energies.",
    "It is produced only when electrons knock out inner-shell electrons, followed by shell transitions.",
    "It occurs when electrons reflect elastically from the anode surface without energy loss.",
    "It arises when electrons are completely absorbed by nuclei, annihilating and converting all energy to photons."
   ],
   "a": 0,
   "x": "لما إلكترونات تتباطأ قرب النواة، تطلع Bremsstrahlung بطيف مستمر من طاقات الأشعة."
  },
  {
   "n": 1,
   "e": "lec8",
   "q": "In the photoelectric effect of X-rays on matter, An incident X-ray photon …...",
   "o": [
    "Transfers part of its energy to an atomic electron and always creates a scattered photon.",
    "Causes the nucleus to recoil elastically without ejecting any electrons.",
    "Excites an electron to a higher bound state without ejecting it, and then the photon is re-emitted with the same energy.",
    "is completely absorbed by an atomic electron, which is then ejected with kinetic energy equal to the photon energy minus the binding energy."
   ],
   "a": 3,
   "x": "في الـ photoelectric effect الفوتون بيتامتص كله؛ طاقة الإلكترون = طاقة الفوتون − طاقة الربط."
  },
  {
   "n": 2,
   "e": "lec8",
   "q": "Which feature distinguishes Compton scattering of X-rays from the photoelectric effect?",
   "o": [
    "In Compton scattering, the nucleus always absorbs the photon, whereas in the photoelectric effect, the electron does.",
    "In Compton scattering, only inner-shell electrons are involved, while the photoelectric effect only involves outer-shell electrons.",
    "In Compton scattering, the photon transfers only part of its energy to an electron and continues with reduced energy and changed direction.",
    "In Compton scattering, the photon is completely absorbed, while in the photoelectric effect, it is partially absorbed."
   ],
   "a": 2,
   "x": "في Compton scattering الفوتون يدي جزء من طاقته لإلكترون، ويخرج بطاقة أقل واتجاه مختلف."
  },
  {
   "n": 3,
   "e": "lec8",
   "q": "For a given incident X-ray energy, increasing the scattering angle in Compton scattering primarily causes:",
   "o": [
    "No change in the wavelength of the scattered photon but a change only in direction",
    "The scattered photon to disappear completely, resulting in pure absorption",
    "A decrease in the wavelength of the scattered photon and an increase in its energy",
    "An increase in the wavelength of the scattered photon and a decrease in its energy"
   ],
   "a": 3,
   "x": "زاوية تشتت أكبر تعني زيادة أكبر في طول الموجة؛ ومن E = hc/λ طاقة الفوتون تقل."
  },
  {
   "n": 2,
   "e": "lec7",
   "q": "Which change would most directly increase the maximum photon energy in the X-ray spectrum of an X-ray tube?",
   "o": [
    "Rotating the anode to distribute heat more evenly",
    "Increasing the filament current while keeping tube voltage constant",
    "Increasing the atomic number of the target material while keeping the tube voltage constant",
    "Increasing the tube voltage applied between cathode and anode"
   ],
   "a": 3,
   "x": "زيادة الـ tube voltage تزود أقصى طاقة للإلكترون وبالتالي أقصى طاقة للفوتون Emax = eV."
  },
  {
   "n": 3,
   "e": "lec7",
   "q": "In the context of electromagnetic waves, what does the term “spectrum” most commonly refer to?",
   "o": [
    "The distribution of wave amplitude as a function of time at a fixed point",
    "The range and distribution of wavelengths or frequencies present in the radiation",
    "The geometric path taken by a single ray of light through a lens A 70 keV X-ray beam passes through 5 cm of a material with μ= 0. 20 cm−1. What",
    "The spatial pattern of standing waves formed on a string"
   ],
   "a": 1,
   "x": "الـ spectrum يبين الترددات أو الأطوال الموجية الموجودة وتوزيعها."
  },
  {
   "n": 4,
   "e": "lec8",
   "q": "fraction of the initial intensity is transmitted?",
   "o": [
    "e−1.0 ≈0.37",
    "e−0.20 ≈0.82",
    "e−5.0 ≈0.007",
    "e−2.0 ≈0.14"
   ],
   "a": 0,
   "x": "النفاذية I/I₀ = exp(−μx) = exp(−0.20 × 5) = e⁻¹ ≈ 0.37."
  },
  {
   "n": 5,
   "e": "lec8",
   "q": "Which interaction mechanism is primarily responsible for producing the sharp absorption edges as a function of photon energy for high-Z materials?",
   "o": [
    "Pair production in the nuclear Coulomb field.",
    "Compton scattering from loosely bound outer-shell electrons.",
    "Coherent (Rayleigh) scattering with no energy loss.",
    "The photoelectric effect involving inner-shell electrons."
   ],
   "a": 3,
   "x": "الـ absorption edge يظهر لما طاقة الفوتون تعدي طاقة ربط إلكترونات غلاف داخلي فجأة."
  },
  {
   "n": 6,
   "e": "lec8",
   "q": "A 40 keV X-ray photon undergoes the photoelectric effect in an atom with a K-shell binding energy of 35 keV. Ignoring binding of the ejected electron after escape, what is the maximum kinetic energy of the photoelectron?",
   "o": [
    "75 keV",
    "40 keV",
    "5 keV",
    "35 keV"
   ],
   "a": 2,
   "x": "طاقة الحركة = 40 − 35 = 5 keV."
  },
  {
   "n": 7,
   "e": "lec8",
   "q": "A 100 keV X-ray photon Compton-scatters from a free electron at rest and exits with energy 80 keV. Approximately what fraction of the photon’s initial energy is transferred to the electron?",
   "o": [
    "Zero, because Compton scattering is elastic and involves no energy transfer.",
    "0.20, because the photon lost 20 keV.",
    "0.50, because Compton scattering always shares energy equally.",
    "0.80, because the scattered photon keeps 80 keV."
   ],
   "a": 1,
   "x": "الإلكترون كسب 20 keV؛ النسبة = (100 − 80)/100 = 0.20."
  },
  {
   "n": 8,
   "e": "lec8",
   "q": "In the context of X-ray interactions, which best describes coherent (Rayleigh) scattering?",
   "o": [
    "Conversion of the photon into an electron–positron pair in the nuclear field.",
    "Absorption of the photon and ejection of an inner-shell electron.",
    "Inelastic scattering from free electrons, with a change in photon wavelength.",
    "Elastic scattering from bound electrons, with negligible energy change but a change in direction."
   ],
   "a": 3,
   "x": "Rayleigh scattering مرن: الاتجاه يتغير من غير فقد ملحوظ في طاقة الفوتون."
  },
  {
   "n": 9,
   "e": "lec8",
   "q": "Consider a beam of 80 keV X-rays incident on two slabs of equal thickness: one made of aluminum (moderate Z) and one of lead (high Z). Which is the more accurate qualitative statement about their attenuation?",
   "o": [
    "Neither material attenuates significantly at 80 keV.",
    "Aluminum attenuates more strongly because it has lower density and thus more interactions.",
    "Lead attenuates the beam much more strongly due to higher photoelectric cross section at this energy.",
    "Both materials attenuate the beam equally because thickness is the same."
   ],
   "a": 2,
   "x": "الـ lead عدده الذري أعلى ويمتص بالأثر الكهروضوئي أقوى عند الطاقة المذكورة."
  },
  {
   "n": 4,
   "e": "lec7",
   "q": "Which parameter primarily determines whether electromagnetic radiation is ionizing or non-ionizing?",
   "o": [
    "The total power output of the radiation source",
    "The polarization state of the wave",
    "Its wavelength relative to the size of the source",
    "Its photon energy compared to atomic binding energies"
   ],
   "a": 3,
   "x": "الفوتون لازم يملك طاقة كفاية مقارنةً بطاقة ربط الإلكترون عشان يعمل ionization."
  },
  {
   "n": 5,
   "e": "lec7",
   "q": "Which statement best distinguishes electromagnetic waves from mechanical waves?",
   "o": [
    "Electromagnetic waves can propagate through vacuum, while mechanical waves require a material medium.",
    "Electromagnetic waves carry no energy, while mechanical waves always carry energy.",
    "Electromagnetic waves always travel faster than the speed of light, while mechanical waves never do.",
    "Electromagnetic waves have longer wavelengths than mechanical waves in all situations."
   ],
   "a": 0,
   "x": "الـ electromagnetic waves تقدر تنتشر في الفراغ؛ الـ mechanical waves محتاجة وسط."
  },
  {
   "n": 10,
   "e": "lec8",
   "q": "If the resulting T-score is -2 or lower, this indicates that the patient has …..",
   "o": [
    "Osteoporosis",
    "Low fracture risk",
    "Normal bone density",
    "Osteopenia"
   ],
   "a": 3,
   "x": "T-score بين −1 و−2.5 معناه osteopenia، والـ osteoporosis بيبدأ من −2.5 أو أقل — فـ −2 بتقع في مدى الـ osteopenia."
  },
  {
   "n": 11,
   "e": "lec8",
   "q": "If the resulting T-score is -1 or higher, this indicates that the patient has …..",
   "o": [
    "Osteoporosis",
    "Low fracture risk",
    "Osteopenia",
    "Normal bone density"
   ],
   "a": 3,
   "x": "T-score من −1 وأعلى يقع في نطاق كثافة العظم الطبيعية حسب التصنيف المعتاد."
  },
  {
   "n": 12,
   "e": "lec8",
   "q": "If the resulting Z-score is -2 or higher, this indicates that the patient has …..",
   "o": [
    "bone density higher than the expected range for his/her age",
    "bone density in the expected range for his/her age",
    "bone density below the expected range for his/her age",
    "Osteopenia"
   ],
   "a": 1,
   "x": "Z-score −2 أو أعلى معناه إن كثافة العظم في المدى المتوقع لعمر الشخص نفسه."
  },
  {
   "n": 1,
   "e": "lec10",
   "q": "Which statement best contrasts the roles of Bernoulli’s principle and Poiseuille’s law in understanding blood flow?",
   "o": [
    "Both Bernoulli and Poiseuille assume turbulent flow in narrowed segments",
    "Both equations require that the fluid be compressible and inviscid",
    "Bernoulli describes ideal energy conservation along streamlines; Poiseuille quantifies viscous resistance in laminar flow",
    "Bernoulli focuses on viscous losses in long tubes, while Poiseuille ignores viscosity"
   ],
   "a": 2,
   "x": "Bernoulli بيربط الضغط والسرعة والارتفاع في الجريان المثالي؛ Poiseuille بيحسب مقاومة اللزوجة في الجريان الطبقي."
  },
  {
   "n": 2,
   "e": "lec10",
   "q": "In a long, straight arteriole with laminar flow, what is the predicted velocity profile across the radius according to Poiseuille’s analysis?",
   "o": [
    "Linear increase from zero at the center to maximum at the wall",
    "Random variation in velocity due to eddies",
    "Parabolic profile with maximum at the center and zero at the wall",
    "Uniform (plug) profile with the same velocity at all radii"
   ],
   "a": 2,
   "x": "في tube بتدفق laminar، السرعة أعلى في المركز وصفر عند الجدار بسبب no-slip condition."
  },
  {
   "n": 3,
   "e": "lec10",
   "q": "Which combination of changes is most likely to increase blood flow through a stenotic artery if mean arterial pressure is held constant?",
   "o": [
    "Increased blood viscosity and increased stenosis severity",
    "Increased heart rate with higher downstream venous pressure",
    "Decreased blood viscosity and vasodilation of downstream arterioles",
    "Decreased blood viscosity and partial widening of the stenotic segment"
   ],
   "a": 3,
   "x": "السريان حسب بوازي بيتناسب عكسيًا مع اللزوجة وطرديًا مع r⁴ — فلما اللزوجة تقل والقطر يزيد، السريان يزيد."
  },
  {
   "n": 4,
   "e": "lec10",
   "q": "In a branching vascular network, what is the primary effect of arranging many small vessels in parallel on total resistance?",
   "o": [
    "It leaves total resistance unchanged because branches are identical",
    "It makes Poiseuille’s law invalid for each branch",
    "It decreases total resistance because flows share multiple paths",
    "It increases total resistance because each branch is narrow"
   ],
   "a": 2,
   "x": "المسارات parallel تزود الـ conductance الكلية، فتقل المقاومة المكافئة."
  },
  {
   "n": 5,
   "e": "lec10",
   "q": "Two cylindrical vessels of equal length carry the same incompressible viscous fluid. Vessel A has radius r; Vessel B has radius 2r. What is the ratio of their resistances RB/ RA under laminar flow?",
   "o": [
    "RB/RA= 1/8",
    "RB/RA= 1/2",
    "RB/RA= 1/16",
    "RB/RA= 1/4"
   ],
   "a": 2,
   "x": "R ∝ 1/r⁴. لما r تتضاعف، R_B/R_A = 1/2⁴ = 1/16."
  },
  {
   "n": 6,
   "e": "lec10",
   "q": "Which change in a blood vessel is most likely to promote a transition from laminar to turbulent flow?",
   "o": [
    "Increase in blood density with lower velocity",
    "Decrease in vessel diameter with constant flow rate",
    "Decrease in blood velocity while all other factors remain constant",
    "Increase in velocity due to localized stenosis"
   ],
   "a": 3,
   "x": "الـ stenosis بيزود سرعة الدم محليًا، والـ Reynolds number بيعتمد على السرعة، فالسريان يبقى مضطرب."
  },
  {
   "n": 7,
   "e": "lec10",
   "q": "For a given vessel segment with laminar flow, the pressure gradient ΔP/L is doubled while radius and viscosity remain constant. According to Poiseuille’s law, what happens to flow Q?",
   "o": [
    "Flow increases exactly by a factor of two",
    "Flow increases by less than a factor of two because of increased resistance",
    "Flow does not change because radius is unchanged",
    "Flow increases by four times because of the r4 dependence"
   ],
   "a": 0,
   "x": "Q ∝ ΔP/L عند ثبات r وviscosity، فمضاعفة pressure gradient تضاعف التدفق."
  },
  {
   "n": 1,
   "e": "lec9",
   "q": "In the context of blood flow, which statement best describes a major limitation of Bernoulli’s equation?",
   "o": [
    "It explains why pressure always increases across stenotic segments",
    "It requires the fluid to be non-Newtonian and highly viscous",
    "It is valid only at extremely low Reynolds numbers",
    "It assumes energy losses due to viscosity and turbulence are negligible"
   ],
   "a": 3,
   "x": "Bernoulli المثالي يهمل فقد الطاقة بسبب viscosity وturbulence؛ ده قيد في الأوعية الفعلية."
  },
  {
   "n": 8,
   "e": "lec10",
   "q": "Which condition is most necessary for Poiseuille’s law to accurately describe flow in a tube?",
   "o": [
    "The fluid must be compressible and inviscid",
    "The pressure must be the same at both ends of the tube",
    "The flow must be steady and laminar",
    "The tube must constantly change its radius with time"
   ],
   "a": 2,
   "x": "تطبيق Poiseuille بيفترض steady, laminar flow في أنبوب مناسب."
  },
  {
   "n": 9,
   "e": "lec10",
   "q": "A 5-cm-long stenotic segment of an artery has radius rs, half that of the normal upstream radius rn. Assuming laminar flow, same viscosity, how does the pressure drop per ΔP unit length L in the stenotic segment compared to that in the normal segment for the same flow Q?",
   "o": [
    "It is four times as large in the stenosis",
    "It is eight times as large in the stenosis",
    "It is sixteen times as large in the stenosis",
    "It is twice as large in the stenosis"
   ],
   "a": 2,
   "x": "عند نفس Q، ΔP/L ∝ 1/r⁴، فنصف نصف القطر يرفع الفقد لكل طول 16 مرة."
  },
  {
   "n": 10,
   "e": "lec10",
   "q": "In a long arteriole, the pressure at the entrance is 60 mmHg and at the exit is 50 mmHg. If flow is laminar and Poiseuille’s law applies, what happens to the flow rate Q if the entrance pressure is increased to 70 mmHg while exit pressure stays at 50 mmHg, with all geometric and fluid properties unchanged?",
   "o": [
    "Q increases by 50%",
    "Q increases by 10%",
    "Q remains unchanged",
    "Q doubles"
   ],
   "a": 3,
   "x": "فرق الضغط زاد من 10 لـ20 mmHg؛ عند نفس المقاومة، التدفق يتضاعف."
  },
  {
   "n": 11,
   "e": "lec10",
   "q": "For blood flow in a small arteriole, which combination of changes would most likely push the flow region from laminar toward turbulent, increasing the risk of disturbed flow?",
   "o": [
    "Increased velocity, increased viscosity, smaller diameter",
    "Decreased velocity, decreased viscosity, smaller diameter",
    "Decreased velocity, increased viscosity, smaller diameter",
    "Increased velocity, decreased viscosity, larger diameter"
   ],
   "a": 3,
   "x": "Reynolds number ∝ density × velocity × diameter / viscosity؛ التغيرات دي ترفعه."
  },
  {
   "n": 12,
   "e": "lec10",
   "q": "A capillary segment has length L and radius r. If its resistance is R, what is the resistance of a similar capillary segment that has twice the length and half the radius, assuming laminar Poiseuille flow and the same blood viscosity?",
   "o": [
    "Rnew = 32R",
    "Rnew = 8R",
    "Rnew = 4R",
    "Rnew = 16R"
   ],
   "a": 0,
   "x": "R ∝ L/r⁴، فمضاعفة L وتنصيف r يدوا 2 × 16 = 32 مرة."
  },
  {
   "n": 13,
   "e": "lec10",
   "q": "A small arteriole has radius r0 and carries laminar flow Q0 at pressure drop ΔP. If r0 the radius is reduced to 2 while ΔP, length, and viscosity remain unchanged, what is the new flow rate Q? Q0",
   "o": [
    "Q= 4",
    "Q= 2 Q0",
    "Q= 8 Q0",
    "Q= 16 Q0"
   ],
   "a": 3,
   "x": "Q ∝ r⁴ عند ثبات الباقي؛ نصف r يجعل التدفق Q₀ × (1/2)⁴ = Q₀/16."
  },
  {
   "n": 14,
   "e": "lec10",
   "q": "Which clinical change would most strongly decrease volumetric blood flow according to Poiseuille’s law for laminar flow in a rigid tube?",
   "o": [
    "Doubling the viscosity of the blood",
    "Doubling the length of the vessel",
    "Reducing the radius of the vessel by 50%",
    "Halving the pressure difference across the vessel"
   ],
   "a": 2,
   "x": "نصف r يقلل Q لـ1/16. باقي الخيارات تقلل Q للنصف فقط."
  },
  {
   "n": 2,
   "e": "lec9",
   "q": "A horizontal pipe transitions smoothly from diameter 0. 10 m to 0. 05 m. Water enters the larger section at 3. 0 m/s. Assuming inviscid, incompressible flow, what is the pressure difference p1−p2 between the large and small sections? Take water density as 1000 kg/m3.",
   "o": [
    "67500 Pa",
    "22500 Pa",
    "Zero, because the pipe is horizontal.",
    "11250 Pa"
   ],
   "a": 0,
   "x": "القطر نصفه فالمساحة ربع والسرعة تصبح 12 m/s. Δp = ½ × 1000 × (12² − 3²) = 67,500 Pa."
  },
  {
   "n": 3,
   "e": "lec9",
   "q": "A horizontal pipe carries water from point A to point B. At A, the diameter is 0. 20 m and the pressure is 250 kPa. At B, the diameter is 0. 10 m. Assuming incompressible, inviscid, steady flow and neglecting minor losses, which trend must be true about the pressure pB at B compared to pA?",
   "o": [
    "pB= pA because horizontal flow eliminates all pressure differences.",
    "The relationship cannot be determined without knowing the volumetric flow rate.",
    "pB> pA because the smaller area reduces speed and thus raises pressure.",
    "pB< pA because the fluid speeds up in the narrower section, converting pressure energy into kinetic energy."
   ],
   "a": 3,
   "x": "المقطع الأضيق سرعته أعلى بالـ continuity؛ ومع نفس الارتفاع الضغط الساكن يقل حسب Bernoulli."
  },
  {
   "n": 4,
   "e": "lec9",
   "q": "Air is drawn over the top surface of an airplane wing faster than it flows under the bottom surface. According to Bernoulli’s principle, how does this contribute to lift?",
   "o": [
    "Bernoulli’s principle does not apply to gases such as air",
    "The pressure is the same above and below the wing because the air density is constant",
    "Faster air above the wing increases pressure there, pushing the wing downward",
    "Faster air above the wing decreases pressure there, allowing higher pressure below to push the wing upward"
   ],
   "a": 3,
   "x": "بحسب نموذج السؤال، الهواء الأسرع أعلى الجناح يرتبط بضغط أقل، وفرق الضغط يساهم في lift."
  },
  {
   "n": 5,
   "e": "lec9",
   "q": "A garden hose nozzle reduces the diameter of the hose opening. If the water speed in the hose is 1 m/s and the nozzle diameter is one-third the hose diameter, what is the approximate speed of the water as it exits the nozzle, assuming incompressible steady flow?",
   "o": [
    "3 m/s",
    "6 m/s",
    "1 m/s",
    "9 m/s"
   ],
   "a": 3,
   "x": "القطر ثلث الأصل، فالمساحة 1/9. من A₁v₁ = A₂v₂ السرعة = 9 m/s."
  },
  {
   "n": 6,
   "e": "lec9",
   "q": "Which of the following is a key difference between Newtonian and non-Newtonian fluids?",
   "o": [
    "Newtonian fluids cannot flow through narrow tubes, while non-Newtonian fluids can.",
    "Newtonian fluids always have higher density than non-Newtonian fluids.",
    "Newtonian fluids are always liquids, and non-Newtonian fluids are always gases.",
    "Newtonian fluids have viscosity independent of shear rate; non-Newtonian fluids do not."
   ],
   "a": 3,
   "x": "في الـ Newtonian fluid اللزوجة ثابتة مع shear rate عند نفس الظروف، بعكس الـ non-Newtonian fluid."
  },
  {
   "n": 7,
   "e": "lec9",
   "q": "How does increased hematocrit (fraction of blood volume occupied by red blood cells) affect blood viscosity under typical conditions?",
   "o": [
    "It affects only blood density, not viscosity.",
    "It generally increases blood viscosity, raising flow resistance.",
    "It has no effect on viscosity because plasma determines viscosity.",
    "It always decreases viscosity, improving blood flow in all vessels."
   ],
   "a": 1,
   "x": "زيادة نسبة الـ RBCs ترفع لزوجة الدم غالبًا وبالتالي ترفع مقاومة التدفق."
  },
  {
   "n": 7,
   "e": "lec1",
   "q": "Write the scientific term of the following: The part of living cell that is responsible for keeping cells alive and functional by controlling the transport of materials between the cytoplasm and the ECF, e.g., nutrients and waste.",
   "o": [
    "Catabolic dehydration reaction",
    "Radiography",
    "Cell membrane",
    "Utilization time"
   ],
   "a": 2,
   "x": "التعريف بيوصف حاجز بيتحكم في دخول وخروج المواد بين الـ cytoplasm والـ ECF = الـ cell membrane. الـ radiography تصوير بالأشعة، والـ utilization time وcatabolic dehydration مصطلحات من محاضرات تانية."
  },
  {
   "n": 8,
   "e": "lec1",
   "q": "Write the scientific term of the following: Large organic chemical structures whose molecular weight is larger than 100 kDa.",
   "o": [
    "Macromolecules",
    "Periodic time",
    "Radiography",
    "Refractory period"
   ],
   "a": 0,
   "x": "الجزيئات العضوية الكبيرة اللي وزنها الجزيئي أكبر من 100 kDa هي macromolecules (بروتينات، كربوهيدرات، أحماض نووية). الباقي مصطلحات فيزيا وكهربا ملهاش علاقة بالتعريف."
  },
  {
   "n": 9,
   "e": "lec1",
   "q": "Write the scientific term of the following: It is the process in which two molecules are chemically bonded by the aid of an enzyme which removes water molecule from them",
   "o": [
    "Anabolic dehydration reaction",
    "Continuity equation",
    "Fluids",
    "Periodic time"
   ],
   "a": 0,
   "x": "ربط جزيئين بإنزيم بيشيل جزيء مياه = anabolic dehydration reaction، وده تفاعل بناء. الـ continuity equation وfluids وperiodic time مصطلحات من محاضرات تانية خالص."
  },
  {
   "n": 10,
   "e": "lec1",
   "q": "Write the scientific term of the following: It is the process in which the linkage between subunits is broken by the aid of an enzyme.",
   "o": [
    "Fluids",
    "Catabolic dehydration reaction",
    "Bernoulli’s principle",
    "Threshold Stimulus"
   ],
   "a": 1,
   "x": "التعريف بيوصف تكسير الرابطة بين الوحدات بإنزيم، وده تفاعل كاتابوليك، والبنك بيسميه catabolic dehydration reaction. الـ anabolic هو البناء، والباقي مصطلحات ملهاش علاقة بالتعريف."
  },
  {
   "n": 38,
   "e": "lec2",
   "q": "Write the scientific term of the following: It is the diffusion rate per unit area of the membrane per unit concentration difference between its two sides.",
   "o": [
    "Radiography",
    "Continuity equation",
    "Periodic time",
    "Permeability"
   ],
   "a": 3,
   "x": "التعريف بيوصف معدل الانتشار لوحدة المساحة لوحدة فرق التركيز = permeability (P). الـ continuity equation وperiodic time وradiography مصطلحات من محاضرات تانية."
  },
  {
   "n": 39,
   "e": "lec2",
   "q": "Write the scientific term of the following: The diffusion rate of a substance across the cell membrane is directly proportional to the concentration difference between its two sides, the membrane surface area and inversely proportional to the membrane thickness.",
   "o": [
    "Refractory period",
    "Fick’s law",
    "Catabolic dehydration reaction",
    "Shear thinning fluid"
   ],
   "a": 1,
   "x": "التعريف ده نص قانون فيك: معدل الانتشار ∝ فرق التركيز × المساحة، وعكسي مع السمك. الـ refractory period وcatabolic dehydration وshear thinning مصطلحات تانية خالص."
  },
  {
   "n": 10,
   "e": "lec3",
   "q": "Write the scientific term of the following: The presence of non-diffusible ions (negatively charged plasma proteins) on one side of a semipermeable membrane affects the distribution of diffusible ions (Na+, K+ and Cl-) on both sides of the membrane.",
   "o": [
    "Viscosity",
    "Utilization time",
    "Refractory period",
    "Donnan Equilibrium"
   ],
   "a": 3,
   "x": "أيونات مش قادرة تعبر الغشاء تغيّر توزيع الأيونات النافذة على الجانبين في Donnan equilibrium."
  },
  {
   "n": 11,
   "e": "lec3",
   "q": "Write the scientific term of the following: It is the time required by a capacitor to charge or discharge 63% of its final charge on charging (or lose 63% of its initial charge on discharging).",
   "o": [
    "Macromolecules",
    "Viscosity",
    "Fick’s law",
    "Time constant"
   ],
   "a": 3,
   "x": "τ = الزمن اللازم لشحن أو تفريغ المثكف 63% من أقصى قيمة، وτ = RM × CM."
  },
  {
   "n": 19,
   "e": "lec4",
   "q": "Write the scientific term of the following: It is the minimum intensity of the electric stimulus required to activate the cell.",
   "o": [
    "Threshold Stimulus",
    "Fick’s law",
    "Time constant",
    "Continuity equation"
   ],
   "a": 0,
   "x": "الـ threshold هو أقل شدة لمنبّه مناسب تثير الخلية عند الشروط المحددة."
  },
  {
   "n": 20,
   "e": "lec4",
   "q": "Write the scientific term of the following: It is the time interval corresponding to the threshold intensity.",
   "o": [
    "Utilization time",
    "Fick’s law",
    "Radiography",
    "Time constant"
   ],
   "a": 0,
   "x": "الـ utilization time هو مدة النبضة عند شدة الـ threshold حسب تعريف البنك."
  },
  {
   "n": 21,
   "e": "lec4",
   "q": "Write the scientific term of the following: It is the time interval corresponding to the doubled value of threshold intensity.",
   "o": [
    "Chronaxie",
    "Radiography",
    "Fluids",
    "Threshold Stimulus"
   ],
   "a": 0,
   "x": "الـ chronaxie هي مدة الإثارة عند شدة ضعف rheobase."
  },
  {
   "n": 22,
   "e": "lec4",
   "q": "Write the scientific term of the following: It is the time needed by the membrane to rearrange the ion distribution inside and outside it after action potential.",
   "o": [
    "Radiography",
    "Amplitude",
    "Refractory period",
    "Bernoulli’s principle"
   ],
   "a": 2,
   "x": "فترة بعد الـ action potential يقل أو ينعدم فيها احتمال إثارة الخلية مرة ثانية بسبب تغيّر حالة قنوات الأيونات."
  },
  {
   "n": 8,
   "e": "lec6",
   "q": "Write the scientific term of the following: The ability of a material to perform specific function with an appropriate host response in a specific application.",
   "o": [
    "Frequency",
    "Biocompatibility",
    "Anabolic dehydration reaction",
    "Shear thinning fluid"
   ],
   "a": 1,
   "x": "الـ biocompatibility توافق أداء المادة مع استجابة الجسم المطلوبة في الاستخدام المحدد."
  },
  {
   "n": 9,
   "e": "lec6",
   "q": "Write the scientific term of the following: The ability of the biomaterial to degrade gradually at a certain rate into soluble nontoxic components in the host tissue on the long term.",
   "o": [
    "Biodegradability",
    "Fick’s law",
    "Time constant",
    "Amplitude"
   ],
   "a": 0,
   "x": "الـ biodegradability معناها إن المادة بتتفكك بمرور الوقت في البيئة الحيوية إلى نواتج قابلة للتعامل معها."
  },
  {
   "n": 8,
   "e": "lec9",
   "q": "Write the scientific term of the following: A fluid whose viscosity decreases when increasing the applied shear stress on it.",
   "o": [
    "Fick’s law",
    "Periodic time",
    "Macromolecules",
    "Shear thinning fluid"
   ],
   "a": 3,
   "x": "في shear-thinning fluid، اللزوجة الظاهرية تقل كلما زاد معدل القص shear rate."
  },
  {
   "n": 9,
   "e": "lec9",
   "q": "Write the scientific term of the following: The energy per unit volume at any point in the flowing fluid should be constant.",
   "o": [
    "Amplitude",
    "Fick’s law",
    "Bernoulli’s principle",
    "Radiography"
   ],
   "a": 2,
   "x": "في Bernoulli’s principle، الضغط + طاقة الحركة + طاقة الوضع لكل وحدة حجم ثابتة على streamline تحت الفروض المعتادة."
  },
  {
   "n": 10,
   "e": "lec9",
   "q": "Write the scientific term of the following: A property of fluids measures their resistance to flow under an applied force.",
   "o": [
    "Viscosity",
    "Chronaxie",
    "Fluids",
    "Utilization time"
   ],
   "a": 0,
   "x": "الـ viscosity هي مقاومة السائل للجريان، مش كثافته."
  },
  {
   "n": 11,
   "e": "lec9",
   "q": "Write the scientific term of the following: The rate of flow (Q) of ideal liquids is constant along their flow path.",
   "o": [
    "Anabolic dehydration reaction",
    "Continuity equation",
    "Viscosity",
    "Fick’s law"
   ],
   "a": 1,
   "x": "في تدفق مستقر لسائل غير قابل للانضغاط، Q = Av ثابت على نفس مسار الجريان بدون تفرع."
  },
  {
   "n": 13,
   "e": "lec8",
   "q": "Write the scientific term of the following: It is an imaging technique that uses electromagnetic radiation to visualize the internal structure of a heterogenous opaque objects such as the human body.",
   "o": [
    "Amplitude",
    "Periodic time",
    "Catabolic dehydration reaction",
    "Radiography"
   ],
   "a": 3,
   "x": "الـ radiography تستخدم X-rays لتكوين صورة لأن الأنسجة توهّن الأشعة بدرجات مختلفة."
  },
  {
   "n": 6,
   "e": "lec7",
   "q": "Write the scientific term of the following: It is a disturbance in the medium transfers the energy in its propagation direction.",
   "o": [
    "Fick’s law",
    "Shear thinning fluid",
    "Wave",
    "Biodegradability"
   ],
   "a": 2,
   "x": "الـ wave تنقل الطاقة عبر اضطراب؛ الموجات الكهرومغناطيسية تقدر تنتشر كمان في الفراغ."
  },
  {
   "n": 7,
   "e": "lec7",
   "q": "Write the scientific term of the following: It is the distance between two successive identical points, e.g., two adjacent crests, troughs, compressions or rarefactions.",
   "o": [
    "Bernoulli’s principle",
    "Fick’s law",
    "Wavelength",
    "Radiography"
   ],
   "a": 2,
   "x": "الـ wavelength مسافة دورة كاملة في المكان، زي المسافة بين قمتين متتاليتين."
  },
  {
   "n": 8,
   "e": "lec7",
   "q": "Write the scientific term of the following: It is the interval required to make one complete cycle.",
   "o": [
    "Amplitude",
    "Permeability",
    "Cell membrane",
    "Periodic time"
   ],
   "a": 3,
   "x": "الـ period زمن دورة كاملة، وهو مقلوب التردد: T = 1/f."
  },
  {
   "n": 9,
   "e": "lec7",
   "q": "Write the scientific term of the following: It is the maximum displacement of the medium vibrating particle away from its stationary position.",
   "o": [
    "Radiography",
    "Time constant",
    "Amplitude",
    "Bernoulli’s principle"
   ],
   "a": 2,
   "x": "الـ amplitude أكبر بعد عن وضع الاتزان، مش المسافة بين القمة والقاع."
  },
  {
   "n": 10,
   "e": "lec7",
   "q": "Write the scientific term of the following: It is the number of complete cycles per unit second.",
   "o": [
    "Chronaxie",
    "Frequency",
    "Continuity equation",
    "Cell membrane"
   ],
   "a": 1,
   "x": "الـ frequency عدد الدورات في الثانية، ووحدته Hz."
  },
  {
   "n": 12,
   "e": "lec9",
   "q": "Write the scientific term of the following: They are substances that flow when subjected to an external force, so they have NO fixed shape, such as liquids and gases.",
   "o": [
    "Fluids",
    "Cell membrane",
    "Bernoulli’s principle",
    "Threshold Stimulus"
   ],
   "a": 0,
   "x": "السوائل والغازات fluids لأنها بتجري وبتتغير شكلها تحت تأثير قوى القص."
  },
  {
   "n": 13,
   "e": "lec9",
   "q": "Write the missing label for number 1.",
   "o": [
    "Viscosity",
    "Viscoplastic",
    "Newtonian fluid",
    "Shear-thickening fluid"
   ],
   "a": 0,
   "x": "ده المحور الرأسي: اللزوجة اللي بنقارن تغيّرها مع القص.",
   "img": "figures/fig1.jpg"
  },
  {
   "n": 14,
   "e": "lec9",
   "q": "Write the missing label for number 2.",
   "o": [
    "Viscoplastic",
    "Newtonian fluid",
    "Viscosity",
    "Shear-thinning fluid"
   ],
   "a": 1,
   "x": "الخط أفقي؛ اللزوجة ثابتة حتى مع تغير معدل القص.",
   "img": "figures/fig1.jpg"
  },
  {
   "n": 15,
   "e": "lec9",
   "q": "Write the missing label for number 3.",
   "o": [
    "Newtonian fluid",
    "Shear-thinning fluid",
    "Viscoplastic",
    "Viscosity"
   ],
   "a": 2,
   "x": "الـ viscoplastic material له yield stress؛ لازم يتجاوز قبل ما يبدأ الجريان.",
   "img": "figures/fig1.jpg"
  },
  {
   "n": 16,
   "e": "lec9",
   "q": "Write the missing label for number 4.",
   "o": [
    "Viscosity",
    "Shear-thinning fluid",
    "Shear-thickening fluid",
    "Viscoplastic"
   ],
   "a": 1,
   "x": "المنحنى بينزل مع زيادة معدل القص؛ اللزوجة بتقل.",
   "img": "figures/fig1.jpg"
  },
  {
   "n": 17,
   "e": "lec9",
   "q": "Write the missing label for number 5.",
   "o": [
    "Shear-thinning fluid",
    "Shear-thickening fluid",
    "Newtonian fluid",
    "Viscoplastic"
   ],
   "a": 1,
   "x": "المنحنى بيطلع مع زيادة معدل القص؛ اللزوجة بتزيد.",
   "img": "figures/fig1.jpg"
  },
  {
   "n": 10,
   "e": "lec6",
   "q": "Write the missing label for number 1.",
   "o": [
    "Fracture strength",
    "Necking",
    "Ultimate tensile strength",
    "Yield strength"
   ],
   "a": 3,
   "x": "النقطة اللي بعدها يبدأ التشوه الدائم.",
   "img": "figures/fig2.jpg"
  },
  {
   "n": 11,
   "e": "lec6",
   "q": "Write the missing label for number 2.",
   "o": [
    "Fracture strength",
    "Fracture",
    "Yield strength",
    "Necking"
   ],
   "a": 0,
   "x": "الإجهاد عند لحظة الكسر حسب مفتاح الشكل.",
   "img": "figures/fig2.jpg"
  },
  {
   "n": 12,
   "e": "lec6",
   "q": "Write the missing label for number 3.",
   "o": [
    "Fracture",
    "Ultimate tensile strength",
    "Yield strength",
    "Fracture strength"
   ],
   "a": 1,
   "x": "أعلى نقطة على منحنى engineering stress أثناء اختبار الشد.",
   "img": "figures/fig2.jpg"
  },
  {
   "n": 13,
   "e": "lec6",
   "q": "Write the missing label for number 4.",
   "o": [
    "Necking",
    "Fracture",
    "Fracture strength",
    "Ultimate tensile strength"
   ],
   "a": 0,
   "x": "بداية تضيق موضعي في المقطع بعد حمل الشد الأقصى.",
   "img": "figures/fig2.jpg"
  },
  {
   "n": 14,
   "e": "lec6",
   "q": "Write the missing label for number 5.",
   "o": [
    "Necking",
    "Yield strength",
    "Fracture strength",
    "Fracture"
   ],
   "a": 3,
   "x": "نهاية المنحنى: العينة اتكسرت.",
   "img": "figures/fig2.jpg"
  },
  {
   "n": 19,
   "e": "lec5",
   "q": "Write the missing label for number 1.",
   "o": [
    "Compressive stress",
    "Shear stress",
    "Bending stress",
    "Normal stress"
   ],
   "a": 3,
   "x": "قوة عمودية على مساحة المقطع، وتشمل الشد والضغط.",
   "img": "figures/fig3.jpg"
  },
  {
   "n": 20,
   "e": "lec5",
   "q": "Write the missing label for number 2.",
   "o": [
    "Compressive stress",
    "Tensile stress",
    "Bending stress",
    "Shear stress"
   ],
   "a": 3,
   "x": "القوة موازية للمقطع؛ بتخلي طبقات العينة تنزلق بالنسبة لبعض.",
   "img": "figures/fig3.jpg"
  },
  {
   "n": 21,
   "e": "lec5",
   "q": "Write the missing label for number 3.",
   "o": [
    "Shear stress",
    "Bending stress",
    "Torsion stress",
    "Tensile stress"
   ],
   "a": 1,
   "x": "القوى تخلي العينة تنحني.",
   "img": "figures/fig3.jpg"
  },
  {
   "n": 22,
   "e": "lec5",
   "q": "Write the missing label for number 4.",
   "o": [
    "Normal stress",
    "Tensile stress",
    "Torsion stress",
    "Compressive stress"
   ],
   "a": 2,
   "x": "القوى تعمل عزم لف حوالين محور العينة.",
   "img": "figures/fig3.jpg"
  },
  {
   "n": 23,
   "e": "lec5",
   "q": "Write the missing label for number 5.",
   "o": [
    "Normal stress",
    "Tensile stress",
    "Shear stress",
    "Torsion stress"
   ],
   "a": 1,
   "x": "القوى بتشد العينة للخارج.",
   "img": "figures/fig3.jpg"
  },
  {
   "n": 24,
   "e": "lec5",
   "q": "Write the missing label for number 6.",
   "o": [
    "Bending stress",
    "Normal stress",
    "Compressive stress",
    "Shear stress"
   ],
   "a": 2,
   "x": "القوى بتضغط العينة للداخل.",
   "img": "figures/fig3.jpg"
  },
  {
   "n": 23,
   "e": "lec4",
   "q": "Write the missing label for number 1.",
   "o": [
    "Diseased neuron",
    "Threshold",
    "Utilization time",
    "Normal neuron"
   ],
   "a": 1,
   "x": "ده مستوى شدة الـ threshold على المحور الرأسي.",
   "img": "figures/fig4.jpg"
  },
  {
   "n": 24,
   "e": "lec4",
   "q": "Write the missing label for number 2.",
   "o": [
    "2× threshold",
    "Normal neuron",
    "Threshold",
    "Utilization time"
   ],
   "a": 0,
   "x": "المستوى الرأسي الأعلى بيساوي ضعف الـ threshold.",
   "img": "figures/fig4.jpg"
  },
  {
   "n": 25,
   "e": "lec4",
   "q": "Write the missing label for number 3.",
   "o": [
    "Diseased neuron",
    "Normal neuron",
    "Utilization time",
    "Chronaxie"
   ],
   "a": 3,
   "x": "اسقط من مستوى ضعف الشدة إلى المحور الأفقي لتقرأ مدة الـ chronaxie.",
   "img": "figures/fig4.jpg"
  },
  {
   "n": 26,
   "e": "lec4",
   "q": "Write the missing label for number 4.",
   "o": [
    "Normal neuron",
    "Threshold",
    "Utilization time",
    "Chronaxie"
   ],
   "a": 2,
   "x": "المدة المقابلة للـ threshold على المحور الأفقي حسب مفتاح البنك.",
   "img": "figures/fig4.jpg"
  },
  {
   "n": 27,
   "e": "lec4",
   "q": "Write the missing label for number 5.",
   "o": [
    "Normal neuron",
    "2× threshold",
    "Diseased neuron",
    "Chronaxie"
   ],
   "a": 0,
   "x": "المنحنى السُفلي؛ محتاج شدة أقل عند نفس عرض النبضة في الشكل.",
   "img": "figures/fig4.jpg"
  },
  {
   "n": 28,
   "e": "lec4",
   "q": "Write the missing label for number 6.",
   "o": [
    "Threshold",
    "Utilization time",
    "2× threshold",
    "Diseased neuron"
   ],
   "a": 3,
   "x": "المنحنى العلوي؛ محتاج شدة أكبر من الطبيعي عند نفس عرض النبضة في الشكل.",
   "img": "figures/fig4.jpg"
  },
  {
   "n": 29,
   "e": "lec4",
   "q": "Write the missing label for number 1.",
   "o": [
    "Hypopolarization",
    "Depolarization",
    "Hyperpolarization",
    "Repolarization"
   ],
   "a": 0,
   "x": "الارتفاع الأول في جهد الغشاء من الراحة ناحية الـ threshold.",
   "img": "figures/fig5.jpg"
  },
  {
   "n": 30,
   "e": "lec4",
   "q": "Write the missing label for number 2.",
   "o": [
    "Hypopolarization",
    "Overshooting",
    "Depolarization",
    "Repolarization"
   ],
   "a": 2,
   "x": "الصعود السريع في جهد الغشاء مع دخول Na⁺.",
   "img": "figures/fig5.jpg"
  },
  {
   "n": 31,
   "e": "lec4",
   "q": "Write the missing label for number 3.",
   "o": [
    "Overshooting",
    "Hypopolarization",
    "Hyperpolarization",
    "Depolarization"
   ],
   "a": 0,
   "x": "قمة الجهد الموجب، بعد تجاوز الصفر وقبل هبوط المنحنى.",
   "img": "figures/fig5.jpg"
  },
  {
   "n": 32,
   "e": "lec4",
   "q": "Write the missing label for number 4.",
   "o": [
    "Hyperpolarization",
    "Hypopolarization",
    "Repolarization",
    "Overshooting"
   ],
   "a": 2,
   "x": "الجهد بينزل ناحية الراحة مع خروج K⁺.",
   "img": "figures/fig5.jpg"
  },
  {
   "n": 33,
   "e": "lec4",
   "q": "Write the missing label for number 5.",
   "o": [
    "Repolarization",
    "Hyperpolarization",
    "Overshooting",
    "Hypopolarization"
   ],
   "a": 1,
   "x": "الجهد ينزل تحت قيمة الراحة مؤقتًا مع استمرار خروج K⁺.",
   "img": "figures/fig5.jpg"
  },
  {
   "n": 11,
   "e": "lec7",
   "q": "Write the missing label for number 1.",
   "o": [
    "X-rays",
    "High voltage",
    "Filament",
    "Metal target"
   ],
   "a": 3,
   "x": "عند الـ anode، الإلكترونات بتخبط في الهدف المعدني.",
   "img": "figures/fig6.jpg"
  },
  {
   "n": 12,
   "e": "lec7",
   "q": "Write the missing label for number 2.",
   "o": [
    "High voltage",
    "Filament",
    "Accelerated electrons",
    "Metal target"
   ],
   "a": 1,
   "x": "الـ filament عند الـ cathode ينبعث منه إلكترونات بالتسخين.",
   "img": "figures/fig6.jpg"
  },
  {
   "n": 13,
   "e": "lec7",
   "q": "Write the missing label for number 3.",
   "o": [
    "High voltage",
    "Accelerated electrons",
    "X-rays",
    "Metal target"
   ],
   "a": 0,
   "x": "فرق الجهد العالي بين طرفي الأنبوبة يسرّع الإلكترونات ناحية الهدف.",
   "img": "figures/fig6.jpg"
  },
  {
   "n": 14,
   "e": "lec7",
   "q": "Write the missing label for number 4.",
   "o": [
    "X-rays",
    "High voltage",
    "Filament",
    "Accelerated electrons"
   ],
   "a": 3,
   "x": "مسار الإلكترونات داخل الأنبوبة من الـ filament للـ target.",
   "img": "figures/fig6.jpg"
  },
  {
   "n": 15,
   "e": "lec7",
   "q": "Write the missing label for number 5.",
   "o": [
    "Accelerated electrons",
    "Filament",
    "X-rays",
    "Metal target"
   ],
   "a": 2,
   "x": "الفوتونات بتخرج من قرب الهدف بعد اصطدام الإلكترونات به.",
   "img": "figures/fig6.jpg"
  }
 ]
};
