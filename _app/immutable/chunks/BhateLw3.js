const n="kinney",t="enterprise-ui",s="واجهات المؤسسات",e="maintaining-a-design-system",o="صيانة نظام التصميم على نطاق واسع",a=[{depth:2,id:"component-proliferation-تضخم-المكونات",text:"Component proliferation (تضخّم المكوّنات)"},{depth:2,id:"fork-culture-ثقافة-التفرع",text:"Fork culture (ثقافة التفرّع)"},{depth:2,id:"version-fragmentation-تشظي-الإصدارات",text:"Version fragmentation (تشظّي الإصدارات)"},{depth:2,id:"token-sprawl-تناثر-الرموز",text:"Token sprawl (تناثر الرموز)"},{depth:2,id:"api-inconsistency-تضارب-واجهة-البرمجة",text:"API inconsistency (تضارب واجهة البرمجة)"},{depth:2,id:"documentation-rot-تعفن-التوثيق",text:"Documentation rot (تعفّن التوثيق)"},{depth:2,id:"performance-creep-زحف-الأداء",text:"Performance creep (زحف الأداء)"},{depth:2,id:"responsive-components-with-container-queries-مكونات-متجاوبة-باستعلامات-الحاوية",text:"Responsive components with container queries (مكوّنات متجاوبة باستعلامات الحاوية)"},{depth:2,id:"accessibility-regression-تراجع-إمكانية-الوصول",text:"Accessibility regression (تراجع إمكانية الوصول)"},{depth:2,id:"design-engineering-drift-التباعد-بين-التصميم-والهندسة",text:"Design-engineering drift (التباعد بين التصميم والهندسة)"},{depth:2,id:"the-central-team-bottleneck-عنق-زجاجة-الفريق-المركزي",text:"The central team bottleneck (عنق زجاجة الفريق المركزي)"},{depth:2,id:"the-contribution-pipeline-خط-أنابيب-المساهمة",text:"The contribution pipeline (خط أنابيب المساهمة)"},{depth:2,id:"measuring-system-health-قياس-صحة-النظام",text:"Measuring system health (قياس صحة النظام)"},{depth:2,id:"the-enforcement-ladder-سلم-الفرض",text:"The enforcement ladder (سلّم الفرض)"},{depth:2,id:"assessing-your-maturity-تقييم-نضجك",text:"Assessing your maturity (تقييم نضجك)"},{depth:2,id:"the-symptom-to-action-map-خريطة-العرض-إلى-الإجراء",text:"The symptom-to-action map (خريطة العَرَض إلى الإجراء)"},{depth:2,id:"the-maintenance-mindset-عقلية-الصيانة",text:"The maintenance mindset (عقلية الصيانة)"},{depth:2,id:"tldr-الخلاصة-السريعة",text:"TL;DR (الخلاصة السريعة)"},{depth:3,id:"maintaining-a-design-system-صيانة-نظام-التصميم",text:"Maintaining a design system (صيانة نظام التصميم)"}],i=`<p>إعداد <strong>design system (نظام التصميم)</strong> هو الجزء السهل. تختار صيغة رموز، وتبني هيكلًا لبعض <strong>components (المكوّنات)</strong>، وتربط Storybook، وتنشر إصدارًا أول إلى السجل. الجميع متحمّس. يرتفع معدّل التبنّي. وتسكت قناة Slack سكوتها الجيد ذاك.</p>
<p>ثم تمرّ ستة أشهر.</p>
<p>فيلفّ أحدهم مكوّن <code>Button</code> الخاص بك داخل <code>ProjectButton</code> لأنه احتاج خاصية إضافية واحدة. وينسخ فريق آخر <code>Modal</code> إلى مستودعه لأن إصدار design system لم يدعم ميزة احتاجها <em>في الدورة السابقة</em>. ويبقى فريق ثالث على v1 بينما انتقل الجميع إلى v3، ولا أحد يعرف السبب. ويحتوي ملف الرموز على 400 مدخل، و30 منها على الأقل تفعل الشيء نفسه. ولم تعد مكتبة Figma وـ <strong>code (الشيفرة)</strong> متطابقتين منذ أن أعاد أحدهم تسمية لون أثناء إعادة الهوية.</p>
<p>ليست هذه أنماط فشل غريبة. إنها النتيجة الافتراضية حين لا يكون لـ design system استراتيجية صيانة. والمعمارية التي تناولناها في <a href="https://stevekinney.com/courses/enterprise-ui/design-system-governance">حوكمة نظام التصميم</a> و<a href="https://stevekinney.com/courses/enterprise-ui/versioning-and-release-management">إدارة الإصدارات والنشر</a> تمنحك الأساس. أما هنا فالحديث عن ما يتعطّل <em>بعد</em> وضع الأساس، وعن الأنماط التي تمنعه من التلف.</p>
<h2 id="component-proliferation-تضخم-المكونات"><bdi>Component proliferation </bdi>(تضخّم المكوّنات)</h2>
<p>أكثر الطرق شيوعًا لتحلّل design system هي التراكم لا الإهمال. يبدأ كل مكوّن بغرض واضح. ثم يضيف أحدهم متغيّرًا. ثم خيار حجم. ثم خاصية <code>renderCustomHeader</code>. ثم علامة <code>isLegacy</code> تُصيّر مكوّنًا مختلفًا تمامًا تحت الاسم نفسه تصييرًا شرطيًا.</p>
<p>مكوّن <code>Button</code> بأربعة متغيّرات وثلاثة أحجام يعني 12 توليفة. أضف موضع أيقونة (يسار، يمين، بلا)، وحالة تحميل، وحالة تعطيل فتصل إلى 144 تبديلة—لم يختبر أحد معظمها معًا. هذا هو <strong>انفجار المتغيّرات</strong>، وهو السبب الرئيسي في أن أحجام حزم design system تنمو أسرع من عدد الميزات.</p>
<p>والحل ليس تجميد واجهة برمجة component. بل جعل كلفة المتغيّر الجديد مرئية.</p>
<p><strong>دقّق قبل الإضافة.</strong> قبل نشر أي متغيّر جديد، اطلب حصرًا موجزًا: أي المنتجات تحتاجه، وأي متغيّر قائم هو أقرب إليه، وهل يمكن تحقيقه بالتركيب بدلًا من ذلك. هذه ليست بيروقراطية—إنها الحوار نفسه «هل نحتاج هذا؟» الذي تجريه قبل إضافة جدول قاعدة بيانات جديد.</p>
<p><strong>التركيب قبل التهيئة.</strong> مكوّن <code>Card</code> باثنتي عشرة خاصية للترويسة والتذييل والوسائط والإجراءات والشارات وقوائم الفائض هو تخطيط صفحة متنكّر في هيئة مكوّن.</p>
<pre><code>flowchart LR
  subgraph config[&quot;Configuration (fragile)&quot;]
    MonoCard[&quot;Card\\nheader, footer, media,\\nactions, badges, overflow,\\nonClick, renderCustom...&quot;]
  end

  subgraph composition[&quot;Composition (flexible)&quot;]
    Card[&quot;Card&quot;]
    CardHeader[&quot;CardHeader&quot;]
    CardMedia[&quot;CardMedia&quot;]
    CardActions[&quot;CardActions&quot;]
    Card --- CardHeader
    Card --- CardMedia
    Card --- CardActions
  end

  style config fill:#f87171,color:#000
  style composition fill:#4ade80,color:#000
</code></pre>
<p>فكّكه إلى قطع قابلة للتركيب—<code>Card</code> و<code>CardHeader</code> و<code>CardMedia</code> و<code>CardActions</code>—ودع المستهلكين يجمّعون ما يحتاجونه. تبقى مساحة واجهة البرمجة صغيرة. وترتفع المرونة. ولا ينتهي بك الأمر بمكوّن <code>Card</code> يقبل دالة <code>renderCustomEverything</code>.</p>
<p><strong>أوقف الاستخدام بجرأة.</strong> إذا لم يُستخدم متغيّر في أي تطبيق مستهلك على الإطلاق، فأزله. وإذا كان متغيّران متطابقين وظيفيًا إلا في قيمة حشو، فادمجهما. تتبّع مقاييس الاستخدام (مزيد عن ذلك أدناه) واجعل الإزالة جزءًا منتظمًا من دورة الإصدار، لا شيئًا ينتظر «دورة تنظيف» لا تأتي أبدًا.</p>
<h2 id="fork-culture-ثقافة-التفرع"><bdi>Fork culture </bdi>(ثقافة التفرّع)</h2>
<p>التفرّع هو الاستجابة المناعية لفريق لا يستطيع الحصول على ما يحتاجه من النظام بالسرعة الكافية. يحتاج الفريق ميزة. وقائمة أعمال design system ممتلئة. فينسخ component، ويعدّله محليًا، ويمضي. قرار عقلاني تمامًا. ومدمّر تمامًا.</p>
<p>المشكلة في التفرّعات ليست النسخة الأولى. بل ما يحدث بعدها.</p>
<pre><code>flowchart TB
  DS[&quot;Design System\\nDatePicker v2.0&quot;] --&gt;|&quot;a11y fix&quot;| DS2[&quot;DatePicker v2.1&quot;]
  DS2 --&gt;|&quot;token migration&quot;| DS3[&quot;DatePicker v2.2&quot;]
  DS3 --&gt;|&quot;keyboard nav fix&quot;| DS4[&quot;DatePicker v2.3&quot;]

  DS --&gt;|&quot;team copies&quot;| ForkA[&quot;Team A Fork&quot;]
  DS --&gt;|&quot;team copies&quot;| ForkB[&quot;Team B Fork&quot;]

  ForkA --&gt;|&quot;adds feature&quot;| ForkA2[&quot;Team A Fork v???&quot;]
  ForkB --&gt;|&quot;different feature&quot;| ForkB2[&quot;Team B Fork v???&quot;]

  ForkA2 ~~~ Drift[&quot;No a11y fix\\nNo token migration\\nNo keyboard nav fix&quot;]

  style ForkA fill:#f87171,color:#000
  style ForkB fill:#f87171,color:#000
  style ForkA2 fill:#f87171,color:#000
  style ForkB2 fill:#f87171,color:#000
  style Drift fill:#fbbf24,color:#000
  style DS fill:#4ade80,color:#000
  style DS2 fill:#4ade80,color:#000
  style DS3 fill:#4ade80,color:#000
  style DS4 fill:#4ade80,color:#000
</code></pre>
<p>لا تتلقى التفرّعات تحديثات إمكانية الوصول. ولا ترحيل الرموز. ولا إصلاحات العلل. إنها تتباعد عن النظام وعن بعضها بعضًا، وبعد ستة أشهر يصبح لديك ثلاثة تطبيقات لـ<code>DatePicker</code> بثلاثة أنماط مختلفة للتفاعل بلوحة المفاتيح، ولا يتذكّر أحد أيّها المرجع.</p>
<p>لا يمكنك إلغاء التفرّع بالسياسات وحدها. عليك تقليل الضغط الذي يسبّبه.</p>
<p><strong>مسارات المساهمة.</strong> اجعل من الممكن لفرق المنتجات أن تساهم في النظام دون المرور بدورة مراجعة تستغرق ستة أسابيع. دليل مساهمة واضح بقوالب وفحوص آلية وعملية مراجعة سريعة الاستجابة يحوّل التفرّعات إلى طلبات سحب. وفريق <a href="https://primer.style/guides/contribute">GitHub Primer</a> مرجع جيد هنا—فهو يستثمر بكثافة في توثيق المساهمة ومعايير المراجعة، ما يُبقي النظام ينمو دون أن يصبح الفريق الأساسي عنق زجاجة.</p>
<p><strong>نقاط التوسعة.</strong> صمّم components بأسطح تخصيص مصرّح بها. خصائص CSS المخصصة للتنسيق. أو الفتحات (slots) أو خصائص التصيير لحقن المحتوى. محددات <code>::part()</code> لمكوّنات الويب. إذا استطاعت الفرق التخصيص <em>داخل</em> النظام، قلّ احتمال فرارها <em>حوله</em>.</p>
<p><strong>سجل التفرّعات.</strong> حين تحدث التفرّعات فعلًا (وستحدث)، تتبّعها. جدول بسيط—اسم component، والفريق المتفرّع، والسبب، والتاريخ، والترحيل المخطّط—يجعل التفرّعات مرئية بدل أن تكون خفية. التفرّعات الخفية تتراكم. والمرئية تُعالج.</p>
<h2 id="version-fragmentation-تشظي-الإصدارات"><bdi>Version fragmentation </bdi>(تشظّي الإصدارات)</h2>
<p>في عالم تعدد المستودعات، تتشظّى إصدارات design system افتراضيًا. كل فريق يرقّي وفق جدوله الخاص، و«جدوله الخاص» تعني عادةً «أبدًا، إلا إذا تعطّل شيء». فتنتهي بذيل طويل من الإصدارات في الإنتاج، ما يجعل كل تغيير في design system سؤالًا: «لكن أي إصدار يستخدمون؟»</p>
<p>يغطي جزء الحوكمة <a href="https://stevekinney.com/courses/enterprise-ui/versioning-and-release-management">عقود الإصدارات</a>، لكن مشكلة الصيانة تختلف عن مشكلة الإصدارات. فالإصدارات تتعلق بمعنى <em>الأرقام</em>. أما الصيانة فتتعلق <em>بجعل الناس يتحرّكون</em>.</p>
<p><strong>تتبّع توزيع الإصدارات.</strong> لا يمكنك إصلاح تشظٍّ لا تراه. ابنِ لوحة معلومات (أو حتى جدول بيانات—ابدأ بشكل قبيح) تُظهر أي إصدار من كل حزمة من حزم design system يشغّله كل تطبيق. حدّثها من CI أو من بيانات السجل الوصفية. وحين ترى أن 40% من تطبيقاتك متأخرة بثلاثة إصدارات رئيسية، يتحوّل الحوار من «يُفترض أن نرقّي» إلى «لدينا مشكلة دين منصّي قابلة للقياس».</p>
<p><strong>موازنات الترقية.</strong> خصّص وقتًا صريحًا لترقيات design system، تمامًا كما تخصّص وقتًا لرقعات الأمان. وإذا كانت الترقيات دائمًا «سنصل إليها بعد عمل الميزات»، فهي لا تحدث. وتضع بعض الفرق سياسة: يجب أن تكون في نطاق إصدار رئيسي واحد من الحالي، ولديك 90 يومًا بعد إصدار رئيسي لتتبنّاه. هذا ليس اقتراحًا—إنه سياسة إصدار لها أنياب.</p>
<p><strong>أدوات تعديل code (codemods) للتغييرات الميكانيكية.</strong> ينبغي أن يُنشر مع كل تغيير كاسر في إصدار رئيسي codemod يتولى الترحيل الميكانيكي—إعادة تسمية الخصائص، ونقل الاستيرادات، والرموز المُهمَلة. <a href="https://github.com/facebook/jscodeshift">jscodeshift</a> لـJavaScript وTypeScript، وإضافات <a href="https://postcss.org/">PostCSS</a> لـCSS. والهدف جعل جهد الترقية متناسبًا مع التغييرات <em>المثيرة</em>، لا المملة. فإذا كان 80% من الترقية بحثًا واستبدالًا، فأتمت البحث والاستبدال.</p>
<p><strong>إصدارات الكناري.</strong> قبل أن يستقر إصدار رئيسي، انشر قناة كناري واطلب من فريقين أو ثلاثة من الفرق المستهلكة تجربتها. هذا يلتقط مشكلات التكامل قبل أن تصيب الجميع. ويمنح تلك الفرق سبقًا في الترحيل، فيصبحون مؤيدين لا متشكّكين عند صدور الإصدار المستقر.</p>
<h2 id="token-sprawl-تناثر-الرموز"><bdi>Token sprawl </bdi>(تناثر الرموز)</h2>
<p>الرموز تتكاثر. تبدأ البراءة—تضيف <code>color-primary-light</code> إلى جانب <code>color-primary</code> لأن التصميم طلب ذلك. ثم <code>color-primary-lighter</code>. ثم <code>color-primary-subtle</code>. ثم <code>color-primary-muted</code>. ثم يسأل أحدهم عن الفرق بين «subtle» و«muted»، فتكون الإجابة: «أحدهما أُضيف في الربع الثاني والآخر في الربع الرابع على يد مصمّم مختلف».</p>
<p>تناثر الرموز هو مقابل حروب التخصيص (specificity) في CSS داخل design system. كل رمز على حدة يبدو معقولًا. لكنها مجتمعةً تُنشئ نظامًا لا يستطيع أحد التنقّل فيه دون معجم، والمعجم دائمًا قديم.</p>
<p><strong>الدلالي قبل الحرفي.</strong> سمِّ الرموز بحسب <em>الدور</em>، لا بحسب <em>القيمة</em>. <code>color-text-secondary</code> يخبرك متى تستخدمه. أما <code>color-gray-400</code> فيخبرك كيف يبدو. وحين تغيّر إعادة الهوية لوحة الرمادي لديك، يحتاج كل مرجع حرفي إلى مراجعة يدوية. أما كل مرجع دلالي فيعمل ببساطة—تحدّث القيمة خلف <code>color-text-secondary</code> فتتبعه كل مواضع الاستخدام.</p>
<p><strong>طبقات الرموز.</strong> رتّب الرموز في طبقات. <strong>الرموز العامة</strong> تعرّف اللوحة الخام (<code>blue-500</code>، <code>gray-200</code>). و<strong>الرموز الدلالية</strong> تربط الأدوار بالرموز العامة (<code>color-action-primary</code> → <code>blue-500</code>). و<strong>رموز components</strong> تربط القرارات الخاصة بـ component بالرموز الدلالية (<code>button-background</code> → <code>color-action-primary</code>). ويستخدم المستهلكون الرموز الدلالية ورموز components. أما الرموز العامة فهي تفاصيل تنفيذ داخلية—ليست جزءًا من واجهة البرمجة العامة.</p>
<pre><code>flowchart LR
  subgraph global[&quot;Global Tokens (internal)&quot;]
    blue500[&quot;blue-500\\n#2563eb&quot;]
    gray200[&quot;gray-200\\n#e2e8f0&quot;]
  end

  subgraph semantic[&quot;Semantic Tokens (public)&quot;]
    action[&quot;color-action-primary&quot;]
    border[&quot;color-border-default&quot;]
  end

  subgraph component[&quot;Component Tokens (public)&quot;]
    btnBg[&quot;button-background&quot;]
    btnBorder[&quot;button-border&quot;]
  end

  blue500 --&gt; action
  gray200 --&gt; border
  action --&gt; btnBg
  border --&gt; btnBorder

  style global fill:#1e293b,color:#f1f5f9
  style semantic fill:#2563eb,color:#fff
  style component fill:#4ade80,color:#000
</code></pre>
<p>يستخدم المستهلكون الرموز الدلالية ورموز components. أما الرموز العامة فهي تفاصيل تنفيذ داخلية—اللوحة الخام التي لا ينبغي لأحد الرجوع إليها مباشرة. وهذا النموذج الطبقي هو بالضبط ما تدعمه <a href="https://www.designtokens.org/TR/2025.10/format/">صيغة DTCG</a> عبر الأسماء المستعارة. فالرمز الدلالي يشير إلى رمز عام بالمسار، ويحلّ Style Dictionary السلسلة وقت البناء.</p>
<p><strong>تدقيقات منتظمة.</strong> اجدول مراجعة ربع سنوية للرموز. واستخرج بيانات الاستخدام من قاعدة شيفرتك (grep يكفي—هذا لا يحتاج منصّة). حدّد الرموز غير المستخدمة على الإطلاق، والرموز ذات القيم المتطابقة تقريبًا، والرموز التي تخالف اصطلاح التسمية لديك. أزل الميتة. وادمج المكرّرة. وأصلح الأسماء. وإن لم تفعل هذا بانتظام، يصبح ملف الرموز سجلًا جيولوجيًا لكل قرار تصميمي اتخذه أي أحد يومًا، بما فيها القرارات السيئة.</p>
<h2 id="api-inconsistency-تضارب-واجهة-البرمجة"><bdi>API inconsistency </bdi>(تضارب واجهة البرمجة)</h2>
<p>حين ينمو design system إلى ما هو أكثر من حفنة مكوّنات، يتسلّل تضارب واجهة البرمجة. فمكوّن يستخدم <code>variant</code> للنمط البصري، وآخر يستخدم <code>appearance</code>. وواحد يستخدم <code>onPress</code>، وآخر يستخدم <code>onClick</code>. وواحد يقبل الأبناء كخاصية تصيير، وآخر كفتحة، وثالث كخاصية مُسمّاة. صُمّم كل مكوّن على يد من بناه، واتخذ كل منهم خيارات معقولة محليًا تُنتج مجتمعةً سطح واجهة برمجة غير متوقّع.</p>
<p>وهذا مهم لأن التضارب ضريبة على كل مستهلك. إن كنت أعرف كيف يعمل <code>Button</code>، فينبغي أن أستطيع تخمين كيف يعمل <code>IconButton</code>. وإن لم أستطع، فعليّ البحث عنه في كل مرة—ما يعني أن design system أبطأ في الاستخدام من بناء component من الصفر.</p>
<p><strong>اصطلاحات التسمية.</strong> أثبت الاصطلاحات مبكرًا وافرضها. اختر كلمة واحدة للنمط البصري (<code>variant</code>، لا مرة <code>variant</code> ومرة <code>appearance</code>). واختر نمطًا واحدًا لمعالجات الأحداث (<code>onAction</code>، لا خليطًا من <code>onPress</code> و<code>onClick</code> و<code>onActivate</code>). واختر مقاربة واحدة للأحجام (<code>size=&quot;small&quot;</code>، لا مرة <code>size=&quot;sm&quot;</code> ومرة <code>compact={true}</code>). ووثّق هذه الاصطلاحات في دليل المساهمين وافحصها آليًا في CI.</p>
<p><strong>قائمة مراجعة واجهة البرمجة.</strong> قبل نشر مكوّن جديد، افحصه مقابل أنماط واجهة البرمجة القائمة:</p>
<ul>
<li>هل يستخدم أسماء الخصائص نفسها التي تستخدمها components المشابهة؟</li>
<li>هل يتبع نمط التركيب نفسه (الأبناء، الفتحات، خصائص التصيير)؟</li>
<li>هل تتوافق القيم الافتراضية مع بقية النظام؟</li>
<li>هل يتعامل مع الحالات القياسية (معطَّل، تحميل، خطأ) بالطريقة نفسها؟</li>
</ul>
<p>هذه ليست هيئة مراجعة رسمية. إنها قائمة تحقّق في قالب طلب السحب. خمس دقائق من الفحص تمنع شهورًا من التضارب.</p>
<p><strong>أعد الهيكلة على دفعات.</strong> إن كنت قد راكمت تضاربات بالفعل، فلا تصلحها واحدة تلو الأخرى عبر إصدارات رئيسية منفصلة. يستطيع المستهلكون تحمّل ترحيل واحد. ولا يستطيعون تحمّل ترحيل جديد كل ربع سنة لأنك تصلح تضاربات واجهة البرمجة تدريجيًا. اجمع توحيد واجهة البرمجة في إصدار واحد منسّق مع codemods.</p>
<h2 id="documentation-rot-تعفن-التوثيق"><bdi>Documentation rot </bdi>(تعفّن التوثيق)</h2>
<p>التوثيق الذي لا يطابق code أسوأ من غياب التوثيق، لأنه مخطئ <em>بثقة</em>. يثق به المستهلكون، ويبنون عليه، ثم يبلّغون عن علل حين لا يطابق الواقع ما قاله التوثيق.</p>
<p>والسبب المعتاد أن التوثيق يسكن نظامًا منفصلًا عن code. فيُحدَّث component في طلب سحب. ويبقى التوثيق في Notion، أو Confluence، أو ملف MDX في Storybook لم يتذكّر أحد لمسه.</p>
<p><strong>ضع التوثيق بجوار code.</strong> أبقِ توثيق component في <strong>package (الحزمة)</strong> نفسها التي فيها component—ملفات MDX بجانب المصدر، أو مضمّنة في قصص Storybook. وحين يغيّر طلب سحب component، ينبغي أن يُظهر فرق code تغيير التوثيق أيضًا. فإن لم يفعل، سأل المراجع عن السبب.</p>
<p><strong>التوثيق الآلي كحدّ أدنى.</strong> يولّد <a href="https://storybook.js.org/docs/writing-docs/autodocs">Storybook Autodocs</a> التوثيق من قصصك وأنواع TypeScript. وهو ليس بديلًا عن الإرشاد المكتوب—فلن يخبرك <em>متى</em> تستخدم مكوّنًا ولا <em>لماذا</em> وُجد متغيّر معيّن—لكنه يضمن أن جدول الخصائص والأمثلة الحيّة تطابق code دائمًا. اجعل Autodocs الأرضية وأضف فوقها إرشادًا مكتوبًا بشريًا.</p>
<p><strong>توثيق الإهمال توثيق.</strong> حين تُهمل مكوّنًا أو رمزًا، فإن إشعار الإهمال <em>هو</em> توثيق. ينبغي أن يقول ما يُستخدم بدلًا منه، ويربط بدليل ترحيل، ويضمّن مثاليًا مثال شيفرة يوضّح ما قبل وما بعد. وتحذير إهمال يقول «هذا مُهمَل» دون أن يقول ما الخطوة التالية هو تعليق TODO يرتدي معطفًا.</p>
<h2 id="performance-creep-زحف-الأداء"><bdi>Performance creep </bdi>(زحف الأداء)</h2>
<p>يميل أثر design system في bundle إلى النمو المطّرد. تُضاف مكوّنات. وتتراكم الاعتمادات. ولا يزيل أحد شيئًا لأن الإزالة مخيفة والإضافة ممتعة.</p>
<p>ثم يفحص أحدهم أداء صفحة يومًا ما فيكتشف أن design system يشكّل 40% من حزمة JavaScript، وأن نصف ذلك مكوّنات لا تستخدمها الصفحة.</p>
<p><strong>اهتزاز الشجرة افتراضيًا.</strong> انشر ESM مع إعلانات <code>sideEffects</code> صحيحة في <code>package.json</code>. هذا يتيح للمُجمِّعات إزالة components غير المستخدمة وقت البناء. وإن كانت مكوّناتك ذات آثار جانبية (حقن أنماط عامة، أو تسجيل عناصر مخصصة)، فوسّمها صراحةً كي لا يزيلها المُجمِّع مع الأشجار—لكن كن صادقًا بشأن ما له آثار جانبية فعلًا. فالإفراط في إعلان الآثار الجانبية ينقض الغرض.</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;name&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;@acme/react-components&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;sideEffects&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;*.css&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;module&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;dist/esm/index.js&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;exports&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;.&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;import&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist/esm/index.js&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;require&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist/cjs/index.js&quot;</span>
    <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;./Button&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;import&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist/esm/Button.js&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p><strong>نقاط دخول دقيقة.</strong> وفّر نقاط دخول لكل مكوّن (<code>@acme/ui/Button</code>) إلى جانب التصدير البرميلي (<code>@acme/ui</code>). بعض المُجمِّعات تتعامل جيدًا مع التصديرات البرميلية. وبعضها لا. والاستيراد لكل مكوّن يزيل الالتباس.</p>
<p><strong>موازنات الحجم في CI.</strong> ضع موازنة حجم لحزم design system وافرضها في CI. فإن دفع طلب سحب bundle إلى ما يتجاوز العتبة، فشل البناء. وهذا يجعل تراجعات الحجم مرئية كفشل الاختبارات—أي أنها تُصلح بدل أن تُلاحَظ بعد ثلاثة أشهر أثناء مراجعة أداء.</p>
<h2 id="responsive-components-with-container-queries-مكونات-متجاوبة-باستعلامات-الحاوية"><bdi>Responsive components with container queries </bdi>(مكوّنات متجاوبة باستعلامات الحاوية)</h2>
<p>تغيّر استعلامات حاوية CSS معادلة الصيانة للمكوّنات المتجاوبة. فاستعلامات الوسائط تستجيب <em>لإطار العرض</em>. أما استعلامات الحاوية فتستجيب <em>لحجم العنصر الأب</em>. ولنظام تصميم يُستهلك في سياقات مختلفة—بطاقة في لوحة معلومات بعرض كامل مقابل البطاقة نفسها في شريط جانبي ضيّق—تتيح استعلامات الحاوية للمكوّن أن يتكيّف دون أن يمرّر المستهلك خصائص حجم أو أصناف تغليف.</p>
<p>وهذا مهم للصيانة لأن متغيّرات الحجم من أسرع الأسطح نموًا في design system. فمكوّن <code>Card</code> بسلوك تجاوب قائم على إطار العرض يعمل جيدًا حتى يضعه أحدهم في شريط جانبي بعرض 300 بكسل فيكتشف أن تخطيط «سطح المكتب» ما زال يُصيّر بالعرض الكامل. والحل المعتاد خاصية <code>compact</code>، أو خاصية <code>size</code>، أو تغليفه بـ<code>&lt;CardContainer width=&quot;narrow&quot;&gt;</code>. وكل واحد منها متغيّر آخر يحتاج اختبارًا وتوثيقًا وصيانة.</p>
<p>وتُزيل استعلامات الحاوية تلك الفئة كاملة من المتغيّرات:</p>
<pre><code class="language-css"><span class="hljs-comment">/* design-system/components/card.css */</span>
<span class="hljs-selector-class">.card-container</span> {
  <span class="hljs-attribute">container-type</span>: inline-size;
  <span class="hljs-attribute">container-name</span>: card;
}

<span class="hljs-keyword">@container</span> card (<span class="hljs-attribute">min-width</span>: <span class="hljs-number">400px</span>) {
  <span class="hljs-selector-class">.card</span> {
    <span class="hljs-attribute">flex-direction</span>: row;
  }
  <span class="hljs-selector-class">.card-image</span> {
    <span class="hljs-attribute">width</span>: <span class="hljs-number">40%</span>;
  }
}

<span class="hljs-keyword">@container</span> card (<span class="hljs-attribute">max-width</span>: <span class="hljs-number">399px</span>) {
  <span class="hljs-selector-class">.card</span> {
    <span class="hljs-attribute">flex-direction</span>: column;
  }
  <span class="hljs-selector-class">.card-image</span> {
    <span class="hljs-attribute">width</span>: <span class="hljs-number">100%</span>;
  }
}
</code></pre>
<p>يستعلم component عن حاويته الخاصة ويعدّل التخطيط وفقًا لذلك. لا خاصية حجم. ولا استعلام وسائط يفترض أن عرض إطار العرض يساوي العرض المتاح. component محايد للسياق بحق—يعمل في منطقة محتوى رئيسية بعرض 1200 بكسل وفي شريط جانبي بعرض 300 بكسل دون أن يفعل المستهلك شيئًا.</p>
<p>وبالنسبة لفرق design system، التحوّل العملي هو: تبنَّ استعلامات الحاوية كآلية التجاوب الافتراضية <em>للمكوّنات</em>، واحفظ استعلامات الوسائط لهموم تخطيط <em>مستوى الصفحة</em>. وهذا يتوافق مع التركيب قبل التهيئة. فـ component الذي يتكيّف مع حاويته هو خاصية أقل، ومتغيّر أقل، وشيء أقل للتوثيق والاختبار.</p>
<h2 id="accessibility-regression-تراجع-إمكانية-الوصول"><bdi>Accessibility regression </bdi>(تراجع إمكانية الوصول)</h2>
<p>إمكانية الوصول سهلة الإتقان في المرة الأولى وسهلة الكسر في كل مرة تالية. يُنشر مكوّن بخصائص ARIA صحيحة، وتنقّل بلوحة المفاتيح، وإدارة تركيز. ثم يضيف أحدهم متغيّرًا يتجاهل <code>aria-label</code>. ثم تكسر إعادة هيكلة ترتيب التنقّل بمفتاح Tab. ثم تضيف ميزة جديدة معالج نقر إلى <code>div</code> بدل <code>button</code>.</p>
<p>والمشكلة أن تراجعات إمكانية الوصول غير مرئية في الاختبار البصري. يبدو component سليمًا. لكنه ببساطة لا يعمل مع أي شخص يستخدم لوحة المفاتيح أو قارئ شاشة.</p>
<p><strong>فحوص آلية في القصص.</strong> تشغّل <a href="https://storybook.js.org/docs/8/writing-tests/accessibility-testing">إضافة إمكانية الوصول في Storybook</a> فحوص axe-core على كل قصة. اربطها بـCI كي تُفشل المخالفات البناء. وهذا يلتقط السهل: التسميات المفقودة، والتباين غير الكافي، وخصائص ARIA غير الصحيحة.</p>
<p><strong>اختبارات التفاعل بلوحة المفاتيح.</strong> لا تستطيع الفحوص الآلية التحقق من أنماط التفاعل. اكتب اختبارات صريحة لسلوك لوحة المفاتيح—ترتيب Tab، والتنشيط بمفتاح Enter أو المسافة، والإغلاق بمفتاح Escape، والتنقّل بمفاتيح الأسهم داخل الودجات المركّبة. هذه أنماط التفاعل المعرّفة في <a href="https://www.w3.org/WAI/ARIA/apg/">دليل ممارسات تأليف ARIA</a>، وينبغي اختبارها بالصرامة نفسها التي تُختبر بها المخرجات البصرية.</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;dropdown closes on Escape&#x27;</span>, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  <span class="hljs-keyword">const</span> trigger = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Options&#x27;</span> });
  <span class="hljs-keyword">await</span> trigger.<span class="hljs-title function_">click</span>();
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;menu&#x27;</span>)).<span class="hljs-title function_">toBeVisible</span>();

  <span class="hljs-keyword">await</span> page.<span class="hljs-property">keyboard</span>.<span class="hljs-title function_">press</span>(<span class="hljs-string">&#x27;Escape&#x27;</span>);
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;menu&#x27;</span>)).<span class="hljs-property">not</span>.<span class="hljs-title function_">toBeVisible</span>();
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(trigger).<span class="hljs-title function_">toBeFocused</span>();
});
</code></pre>
<p><strong>راجع المتغيّرات الجديدة من ناحية إمكانية الوصول.</strong> كل متغيّر جديد، وكل نمط تركيب جديد، وكل حالة تفاعل جديدة تحتاج مراجعة لإمكانية الوصول. لا تدقيقًا كاملًا—بل فحصًا مركّزًا: هل يرث هذا المتغيّر سلوك ARIA من component الأساس؟ وهل تُبلّغ هذه الحالة الجديدة عن وضعها للتقنيات المساعِدة؟ وهل يحافظ نمط التركيب هذا على ترتيب التركيز؟ أضفه إلى قائمة تحقّق طلب السحب واجعله مسؤولية صريحة لأحدهم.</p>
<h2 id="design-engineering-drift-التباعد-بين-التصميم-والهندسة"><bdi>Design-engineering drift </bdi>(التباعد بين التصميم والهندسة)</h2>
<p>تقول Figma إن نصف قطر الحواف 8 بكسل. وتقول code <code>--acme-radius-md</code> التي تُحلّ إلى 6 بكسل. كلاهما «صحيح» داخل نظامه. ولا يطابق أحدهما الآخر. هذا هو <strong>التباعد بين التصميم والهندسة</strong>، وهو أكثر مصادر شكاوى «design system لا يطابق التصاميم» شيوعًا.</p>
<p>ويحدث التباعد لأن أدوات التصميم وـ code أثران منفصلان يصونهما أشخاص مختلفون وفق جداول مختلفة. يحدّث مصمّم مكوّنًا في Figma. ولا ينتقل التغيير إلى code تلقائيًا. ثم يلاحظ أحدهم الأمر أخيرًا، ويفتح تذكرة، وتبقى التذكرة في قائمة الأعمال حتى تصبح مهمة بما يكفي لإصلاحها—وعندها يكون Figma قد تغيّر مرة أخرى.</p>
<p><strong>مصدر حقيقة واحد للرموز.</strong> اختر واحدًا. إما أن تُؤلَّف الرموز في Figma وتُصدَّر إلى code، وإما أن تُؤلَّف في code وتُستورد إلى Figma. لا الاثنان.</p>
<pre><code>flowchart LR
  subgraph wrong[&quot;Two Sources (drift)&quot;]
    direction LR
    Figma1[&quot;Figma Tokens&quot;] ---|&quot;manual sync?&quot;| Code1[&quot;Code Tokens&quot;]
  end

  subgraph right[&quot;One Source (sync)&quot;]
    direction LR
    Source[&quot;Token Source\\n(DTCG JSON)&quot;] --&gt; FigmaOut[&quot;Figma\\n(via Tokens Studio)&quot;]
    Source --&gt; CSSOut[&quot;CSS Variables&quot;]
    Source --&gt; JSOut[&quot;JS/TS Constants&quot;]
  end

  style wrong fill:#f87171,color:#000
  style right fill:#4ade80,color:#000
</code></pre>
<p>تزامن إضافة <a href="https://tokens.studio/">Tokens Studio</a> رموز التصميم بين Figma ومستودعات code، مستخدمةً صيغة DTCG كطبقة تبادل. واتجاه التدفّق أقل أهمية من كون الاتجاه <em>واحدًا</em>.</p>
<p><strong>مقارنة Figma بـ code.</strong> ابنِ فحصًا (آليًا أو يدويًا، وفق وتيرة منتظمة) يقارن مواصفات مكوّنات Figma بمخرجات code. وبالحد الأدنى، افحص قيم الرموز والتباعد والطباعة. لا تحتاج تطابقًا مثاليًا على مستوى البكسل—تحتاج التقاط التباعدات قبل أن تتراكم.</p>
<p><strong>لغة مشتركة.</strong> حين يُسمّى component في Figma «Card / Elevated / Large» ويكون مكوّن code <code>&lt;Card variant=&quot;raised&quot; size=&quot;lg&quot;&gt;</code>، تبدأ كل محادثة بين التصميم والهندسة بتمرين ترجمة. استخدم الأسماء نفسها. فإن كان المتغيّر في Figma اسمه «elevated»، فينبغي أن تكون قيمة الخاصية في code <code>&quot;elevated&quot;</code> لا <code>&quot;raised&quot;</code>. يبدو هذا تافهًا. لكنه يمنع قدرًا هائلًا من الالتباس.</p>
<h2 id="the-central-team-bottleneck-عنق-زجاجة-الفريق-المركزي"><bdi>The central team bottleneck </bdi>(عنق زجاجة الفريق المركزي)</h2>
<p>فريق نظام تصميم يملك كل شيء يصبح فريقًا يعطّل كل شيء. فكل مكوّن جديد، وكل إصلاح علّة، وكل طلب متغيّر يمرّ عبر الأشخاص الثلاثة أنفسهم. تنمو قائمة الأعمال. وترتفع أزمنة الاستجابة. وتبدأ فرق المنتجات بالتفرّع (انظر أعلاه) لأن الانتظار ليس خيارًا حين يكون لديك موعد نهائي.</p>
<p>وهذه أخبث مشكلة صيانة لأن الفريق المركزي يفعل كل شيء <em>بشكل صحيح</em>—فهو يراجع بعناية، ويحافظ على الجودة، ويضمن الاتساق—ومع ذلك يفشل النظام لأنه لا يستطيع مواكبة الطلب.</p>
<p><strong>ملكية طبقية.</strong> ليست كل مكوّنات تحتاج المستوى نفسه من التحكّم المركزي. عرّف طبقات:</p>
<pre><code>flowchart TB
  subgraph core[&quot;Core (DS Team Owns)&quot;]
    Tokens[&quot;Tokens&quot;] ~~~ Themes[&quot;Themes&quot;]
    Themes ~~~ Primitives[&quot;Button, Input, Typography&quot;]
  end

  subgraph composed[&quot;Composed (Product Teams Own)&quot;]
    DataTable[&quot;DataTable&quot;] ~~~ FormField[&quot;FormField&quot;]
    FormField ~~~ Wizard[&quot;Wizard&quot;]
  end

  subgraph community[&quot;Community (Anyone Contributes)&quot;]
    Experimental[&quot;Experimental&quot;] ~~~ Domain[&quot;Domain-Specific&quot;]
  end

  core --&gt;|&quot;full review&quot;| composed
  composed --&gt;|&quot;API + a11y review&quot;| community

  style core fill:#2563eb,color:#fff
  style composed fill:#4ade80,color:#000
  style community fill:#fbbf24,color:#000
</code></pre>
<ul>
<li><strong>النواة</strong>: الرموز، والسمات، والعناصر الأولية (Button وInput وTypography). يملكها ويصونها فريق design system. وتتطلب تغييراتها مراجعة كاملة.</li>
<li><strong>المركّبة</strong>: أنماط أعلى مستوى مبنية من مكوّنات النواة (DataTable وFormField وWizard). تملكها فرق المنتجات، وتُبنى باستخدام العناصر الأولية في النواة. ويراجع فريق design system اتساق واجهة البرمجة وإمكانية الوصول، لكن فرق المنتجات هي التي تقود خارطة الطريق.</li>
<li><strong>المجتمع</strong>: مكوّنات تجريبية أو خاصة بمجال. يساهم بها أي أحد. مراجعة دنيا. وليس مضمونًا أن تكون مستقرة أو مصانة. وتُوسم بوضوح على هذا الأساس.</li>
</ul>
<p>وهذا يوزّع عبء الصيانة دون التخلّي عن الجودة حيث تهمّ أكثر ما يهم.</p>
<p><strong>ساعات مكتبية بدل التذاكر.</strong> تذكرة Jira تقول «هل يمكنكم إضافة خاصية موضع أيقونة إلى Button» بطيئة وغير متزامنة وتفقد السياق. أما ساعة مكتبية أسبوعية يجلب فيها مهندسو المنتجات أسئلتهم وطلباتهم وإحباطاتهم بشأن design system فهي أسرع وتبني العلاقات. ويتضح أن معظم الطلبات إما «لم أكن أعلم أن النظام يستطيع فعل هذا أصلًا» وإما «إليك تغييرًا من سطرين يمكنك تنفيذه بنفسك مع بعض الإرشاد».</p>
<p><strong>نموذج المصدر الداخلي.</strong> عامل design system كمشروع مصدر داخلي. يستطيع أي أحد المساهمة. ويراجع الفريق الأساسي ويدمج. إرشادات مساهمة واضحة، و<code>CONTRIBUTING.md</code> جيد، وفحوص آلية تلتقط مشكلات الأسلوب والجودة قبل المراجعة. والهدف جعل المساهمة <em>أسهل</em> من التفرّع.</p>
<h2 id="the-contribution-pipeline-خط-أنابيب-المساهمة"><bdi>The contribution pipeline </bdi>(خط أنابيب المساهمة)</h2>
<p>تقلّل الملكية الطبقية والساعات المكتبية من عنق الزجاجة، لكنها لا تعالج أكثر الشكاوى شيوعًا لدى فرق المنتجات بشأن أنظمة التصميم: «قدّمت طلبًا قبل ثلاثة أشهر ولم يردّ أحد».</p>
<p>والحل خط أنابيب مساهمة مرئي ومحدّد زمنيًا بمستويات خدمة.</p>
<p><strong>يبدو التدفّق هكذا.</strong> يقدّم أحدهم طلبًا استقبالًا يتضمن المشكلة التي يحاول حلّها ودليلًا على أن النظام لا يعالجها بالفعل. ويفرزه الفرز إلى أحد أربعة صناديق: <code>reject</code> (لا ينتمي إلى النظام)، أو <code>compose</code> (يمكن بناؤه من العناصر الأولية القائمة)، أو <code>RFC</code> (يحتاج تصميمًا ومراجعة)، أو <code>expedite</code> (إصلاح عاجل لسلوك قائم). ويمرّ RFC بمراجعة التصميم والهندسة وإمكانية الوصول. ويجري التنفيذ خلف بوابات جودة. ويُنشر الإصدار مع إرشاد ترحيل. وبعد النشر، راقب التبنّي ونفّذ مراجعة استخلاصية.</p>
<p>هذا ليس غريبًا بشكل خاص. والجزء الذي يجعله <em>يعمل</em> هو مستويات الخدمة.</p>
<p><strong>ضع أهداف استجابة وانشرها.</strong> استجابة للطلب المستقر خلال يومَي عمل. ومراجعة أولى لـRFC خلال خمسة أيام عمل. وقرار غير كاسر خلال عشرة. وقرار تغيير كاسر خلال خمسة عشر، مع خطة طرح. هذه ليست أهدافًا أمنيات على ويكي داخلية—إنها التزامات. وإن أخفقت فيها بانتظام، تتعلّم فرق المنتجات أن النظام بطيء وتبدأ بالالتفاف حوله.</p>
<p><strong>معايير القبول قبل الإدراج.</strong> ليست كل طلب يجب أن يصبح مكوّنًا. قبل أن يدخل شيء إلى النظام، تحقّق من إمكان إعادة استخدامه عبر فرق متعددة، واختبر سلوك إمكانية الوصول ووثّقه، وأكمل ربط الرموز للسياقات الافتراضية والموسومة بسمات، وراجع واجهة البرمجة من حيث توليفات الحالات غير الصحيحة، واكتب توثيقًا يتضمن أمثلة وأنماطًا مضادة وملاحظات ترحيل.</p>
<p>ويُبقي قالب RFC المقترحات مركّزة:</p>
<pre><code class="language-markdown"><span class="hljs-section"># RFC: <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">proposal-title</span>&gt;</span></span></span>

<span class="hljs-section">## Problem</span>

<span class="hljs-section">## User and business impact</span>

<span class="hljs-section">## Why existing DS capabilities are insufficient</span>

<span class="hljs-section">## Proposed API and behavior</span>

<span class="hljs-section">## Accessibility considerations</span>

<span class="hljs-section">## Token and theming implications</span>

<span class="hljs-section">## Migration impact</span>

<span class="hljs-section">## Alternatives considered</span>

<span class="hljs-section">## Rollout and rollback plan</span>
</code></pre>
<p>إن بدا هذا ثقيلًا، فاضبط العملية على حجم التغيير. فرموز لون جديد لا يحتاج RFC. أما مكوّن مركّب جديد بخمس حالات تفاعلية فيحتاج. والفكرة إظهار <em>مسار</em> المساهمة، لا جعل كل مساهمة <em>بطيئة</em>.</p>
<h2 id="measuring-system-health-قياس-صحة-النظام"><bdi>Measuring system health </bdi>(قياس صحة النظام)</h2>
<p>لا يمكنك صيانة ما لا تقيسه. ويغطي جزء الحوكمة <a href="https://stevekinney.com/courses/enterprise-ui/design-system-governance">ما ينبغي قياسه</a> على المستوى التنظيمي. وللصيانة المستمرة، ركّز على هذه الإشارات التشغيلية:</p>
<ul>
<li><strong>معدّل تبنّي components</strong>: ما النسبة المئوية من واجهة المستخدم في كل تطبيق التي تستخدم مكوّنات design system مقابل تطبيقات مخصّصة؟ وتراجع التبنّي يعني أن النظام لا يواكب الاحتياجات.</li>
<li><strong>حداثة الإصدار</strong>: العمر الوسيط لإصدار design system عبر التطبيقات المستهلكة. وارتفاع العمر يعني أن الترقيات مؤلمة جدًا.</li>
<li><strong>معدّل المساهمة</strong>: كم مساهمة خارجية (من فرق المنتجات) تُدمج كل ربع سنة؟ ومعدّل المساهمة المنخفض يعني أن المساهمة في النظام صعبة جدًا أو أن الفريق الأساسي عنق زجاجة.</li>
<li><strong>عدد التفرّعات</strong>: كم تفرّعًا معروفًا موجود؟ وتزايد التفرّعات هو كناري منجم الفحم.</li>
<li><strong>زمن الإدماج</strong>: كم يمضي من «أحتاج مكوّنًا جديدًا» إلى «هو متاح في النظام»؟ إن كان هذا يُقاس بالأشهر، فستلتفّ فرق المنتجات حول النظام.</li>
<li><strong>اتجاه حجم bundle</strong>: هل يصبح النظام أثقل؟ تتبّع أحجام packages عبر الزمن واربطها بعدد components.</li>
</ul>
<p>لا يحتاج أي منها لوحة معلومات فاخرة من اليوم الأول. جدول بيانات يُحدَّث شهريًا يكفي. والفكرة <em>امتلاك</em> البيانات لتستند القرارات إلى الدليل لا إلى الإحساس.</p>
<h2 id="the-enforcement-ladder-سلم-الفرض"><bdi>The enforcement ladder </bdi>(سلّم الفرض)</h2>
<p>قواعد فحص code وبوابات CI هي آلية الفرض—لكن الفرض الذي يأتي قبل أن يحقّق النظام تغطية كافية سيُحبِط الفرق. فإن لم يكن لـ30% من أسطح واجهة المستخدم لديك مقابل في design system، فحجب عناصر <code>&lt;button&gt;</code> الخام في CI يعني أن الفرق لن تستطيع النشر حتى تلحق. وهذه وصفة لـ<code>eslint-disable</code> في كل مكان، وهي أسوأ من عدم وجود قاعدة أصلًا.</p>
<p>وينبغي أن يتدرّج الفرض على مراحل:</p>
<ul>
<li><strong>إرشاد فقط:</strong> توثيق ومراجعات تصميم وتوصيات. بلا أتمتة. وهنا تبدأ بينما لا يزال النظام يسدّ الفجوات.</li>
<li><strong>تحذيرات الفحص:</strong> ترى الفرق الإرشاد في محرراتها وسجلات CI، لكن لا شيء يحجب. هذا تعليم.</li>
<li><strong>تعليقات طلبات السحب:</strong> تظهر التحذيرات في مراجعة code مع روابط إلى مكوّن design system أو رمزه ذي الصلة. فيلاحظ المراجعون. ويصلح المؤلفون.</li>
<li><strong>فحوص إلزامية:</strong> تُفشل ألوان hex الخام بناء CI. وتُفشله عناصر <code>&lt;button&gt;</code> الأصلية. وهذا لا ينجح إلا حين يوفّر النظام بديلًا حقيقيًا لكل نمط محجوب.</li>
<li><strong>استثناءات مضبوطة بتواريخ انتهاء:</strong> حين يحتاج فريق فعلًا إلى الخروج عن القاعدة—صفحة هبوط لمرة واحدة، أو تكامل طرف ثالث بأنماطه الخاصة—فامنحه استثناءً محدّد المدة بمالك وسبب وتاريخ يجب أن يُحلّ الخروج قبله.</li>
</ul>
<p>يتحرّك السلّم في اتجاه واحد فقط: إلى الأعلى. لكنه يتحرّك <em>ببطء</em>، وفقط بعد أن يستحق النظام حقّ الصرامة. افرض بصرامة بعد أن تصبح التغطية عالية بما يكفي بحيث لا تُحجب الفرق بقدرات ناقصة. وقبل ذلك، لن تجني إلا الأعداء.</p>
<h2 id="assessing-your-maturity-تقييم-نضجك"><bdi>Assessing your maturity </bdi>(تقييم نضجك)</h2>
<p>لا تحتاج كل مؤسسة الاستثمار نفسه في الصيانة. ومن التشخيصات المفيدة أن تسأل أين تقع على طيف النضج:</p>
<table>
<thead>
<tr>
<th>المستوى</th>
<th>الخصائص</th>
<th>الخطر الرئيسي</th>
<th>ما العمل عليه تاليًا</th>
</tr>
</thead>
<tbody>
<tr>
<td>L0: ارتجالي</td>
<td>قرارات واجهة مستخدم متكررة لمرة واحدة، وبلا أثر مشترك</td>
<td>تجربة مستخدم غير متسقة وأعمال إعادة متضاعفة</td>
<td>أنشئ أساسًا للرموز وانشره</td>
</tr>
<tr>
<td>L1: مكتبة مشتركة</td>
<td>مكوّنات قابلة لإعادة الاستخدام موجودة، بحوكمة دنيا</td>
<td>التباعد وواجهات برمجة هشّة</td>
<td>أضف نموذج مساهمة ومراجعة واجهة برمجة</td>
</tr>
<tr>
<td>L2: منصّة محوكمة</td>
<td>طلبات تغيير (RFCs)، وملاحظات إصدار، وبوابات جودة</td>
<td>عنق زجاجة الفريق المركزي</td>
<td>وزّع المساهمات بملكية طبقية</td>
</tr>
<tr>
<td>L3: منصّة موسّعة</td>
<td>دعم علامات متعددة، وأدوات ترحيل، ومقاييس</td>
<td>تعقيد تشغيلي</td>
<td>شدّد الرصد وأتمت الترقيات</td>
</tr>
<tr>
<td>L4: بنية تحتية للمنتج</td>
<td>يعمل design system كمنتج داخلي باتفاقيات مستوى خدمة</td>
<td>الرضا والركون إلى المنجز، وابتكار أبطأ</td>
<td>مراجعات قدرات مستمرة وإهمال منظّم</td>
</tr>
</tbody>
</table>
<p>تُبالغ معظم المؤسسات في تقدير مستواها. فإن كانت مكوّناتك موجودة لكن لا يراجع أحد اتساق واجهة البرمجة، فأنت في L1 مهما بدا Storybook مصقولًا. وإن كان لديك عملية RFC لكن بلا مستويات خدمة وبقائمة أعمال تراكمت ثلاثة أشهر، فأنت ما زلت في L2 بطموحات L3.</p>
<p>نموذج النضج ليس سلّمًا تصعدته مرة واحدة. فالأنظمة قد تتراجع. وإعادة تنظيم تحلّ فريق design system تُسقطك من L3 إلى L1 بين ليلة وضحاها. وربع سنة من العمل المنتجي المكثّف بلا وقت للصيانة يخلق تناثرًا في الرموز يقوّض حوكمة L2. والصيانة هي القوة التي تمنع التراجع.</p>
<h2 id="the-symptom-to-action-map-خريطة-العرض-إلى-الإجراء"><bdi>The symptom-to-action map </bdi>(خريطة العَرَض إلى الإجراء)</h2>
<p>حين تعلم أن هناك خطبًا لكنك لا تعرف من أين تبدأ، طابق العَرَض مع سببه الجذري المرجّح:</p>
<table>
<thead>
<tr>
<th>العَرَض</th>
<th>السبب الجذري المرجّح</th>
<th>الإجراء التالي</th>
</tr>
</thead>
<tbody>
<tr>
<td>الفرق تواصل الالتفاف حول design system</td>
<td>قدرات ناقصة أو استقبال بطيء</td>
<td>حسّن اتفاقية مستوى خدمة الاستقبال وأضف نقاط توسعة</td>
</tr>
<tr>
<td>تتراجع الترقيات مرارًا</td>
<td>احتكاك الترحيل مرتفع جدًا</td>
<td>استثمر في codemods ودعم الإصدار</td>
</tr>
<tr>
<td>عدم اتساق بصري بين العلامات</td>
<td>عقد رموز دلالية ضعيف</td>
<td>أعد بناء التنسيق حول الرموز الدلالية</td>
</tr>
<tr>
<td>قائمة الحوكمة مثقلة</td>
<td>عنق زجاجة قرار مركزي</td>
<td>فوّض الموافقات المحدودة النطاق وحسّن الفرز</td>
</tr>
<tr>
<td>تتكرّر تراجعات إمكانية الوصول</td>
<td>إمكانية الوصول ليست مدمجة في تعريف الإنجاز</td>
<td>أضف بوابات إلزامية لإمكانية الوصول ومراجعة يدوية</td>
</tr>
<tr>
<td>تبدو components الجديدة غير متوقّعة</td>
<td>لا اصطلاحات لاتساق واجهة البرمجة</td>
<td>أثبت اصطلاحات التسمية وقائمة تحقّق لواجهة البرمجة</td>
</tr>
</tbody>
</table>
<p>هذه ليست مخططًا انسيابيًا. فقد تكون أعراض متعددة نشطة في الوقت نفسه، وتتقاطع الأسباب الجذرية. لكن إن استطعت تحديد عَرَض واحد فقط ومعالجة سببه الجذري، فتميل آثاره اللاحقة إلى تحسين الأخرى.</p>
<h2 id="the-maintenance-mindset-عقلية-الصيانة"><bdi>The maintenance mindset </bdi>(عقلية الصيانة)</h2>
<p>أصعب ما في صيانة design system ليس مشكلة بعينها. بل التحوّل من «بناء النظام» إلى «رعاية النظام». فالبناء يبدو منتجًا. والرعاية تبدو عملًا من أعمال الحراسة. لكن نظام تصميم يُبنى ثم يُترك وحده سيتباعد ويتضخّم، وينتهي به الأمر إلى أن يستبدله نظام آخر يُبنى ثم يُترك وحده.</p>
<p>الفرق التي تصون أنظمة التصميم جيدًا تعاملها كبنية تحتية: مملة، وأساسية، وتستحق استثمارًا مستمرًا. تخصّص وقتًا للإهمال والإزالة، لا للإضافة وحدها. وتتبّع مقاييس الصحة. وتجعل الترقية أسهل من التفرّع. وتراجع components من حيث اتساق واجهة البرمجة كما تراجع code من حيث الصحّة.</p>
<p>design system منتج. والمنتجات التي تُنشر مرة ولا تتطوّر تموت. والقاعدة نفسها تنطبق هنا—لكن ملاحظة ذلك تستغرق وقتًا أطول.</p>
<hr>
<h2 id="tldr-الخلاصة-السريعة"><bdi>TL;DR </bdi>(الخلاصة السريعة)</h2>
<h3 id="maintaining-a-design-system-صيانة-نظام-التصميم"><bdi>Maintaining a design system </bdi>(صيانة نظام التصميم)</h3>
<blockquote>
<p>تحديات ما بعد الإطلاق.</p>
</blockquote>
<ul>
<li><strong>تضخّم components</strong> — متغيّرات أكثر من اللازم. دقّق بلا رحمة، وأهمل بحزم.</li>
<li><strong>ثقافة التفرّع</strong> — الفرق تنسخ وتلصق بدل المساهمة. أصلح مسار المساهمة.</li>
<li><strong>تشظّي الإصدارات</strong> — 5 تطبيقات على 5 إصدارات مختلفة. تتبّع التبنّي، واضبط جداول زمنية للإهمال.</li>
<li><strong>تعفّن التوثيق</strong> — التوثيق يتباعد عن التنفيذ. ضع التوثيق بجوار code. وأتمِت.</li>
</ul>
<p><strong>خط أنابيب المساهمة:</strong></p>
<ol>
<li>مقترح (issue/RFC) → 2. مراجعة تصميم → 3. تنفيذ → 4. اختبار التراجع البصري → 5. إصدار</li>
</ol>
<ul>
<li>يراجع الفريق المركزي الاتساق وإمكانية الوصول.</li>
<li>تساهم فرق المنتجات بـ components التي تحتاجها.</li>
<li>مستوى الخدمة: الردّ على المقترحات خلال N يوم.</li>
</ul>
`,c={book:n,chapter:t,chapterTitle:s,slug:e,title:o,headings:a,html:i};export{n as book,t as chapter,s as chapterTitle,c as default,a as headings,i as html,e as slug,o as title};
