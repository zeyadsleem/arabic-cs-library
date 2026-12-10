const t="kinney",n="figma",i="Figma للمطوّرين",o="prototyping",e="النمذجة الأولية (Prototyping)",r=[{depth:2,id:"setting-up-your-first-prototype-إعداد-نموذجك-الأولي-الأول",text:"Setting up your first prototype (إعداد نموذجك الأولي الأول)"},{depth:3,id:"creating-frames-and-connections-إنشاء-الإطارات-والوصلات",text:"Creating frames and connections (إنشاء الإطارات والوصلات)"},{depth:3,id:"interactions-and-transitions-التفاعلات-والانتقالات",text:"Interactions and transitions (التفاعلات والانتقالات)"},{depth:2,id:"advanced-prototyping-features-ميزات-النمذجة-الأولية-المتقدمة",text:"Advanced prototyping features (ميزات النمذجة الأولية المتقدّمة)"},{depth:3,id:"using-overlays-استخدام-التراكبات",text:"Using overlays (استخدام التراكبات)"},{depth:3,id:"scrolling-and-fixed-elements-التمرير-والعناصر-الثابتة",text:"Scrolling and fixed elements (التمرير والعناصر الثابتة)"},{depth:3,id:"smart-animate",text:"Smart Animate"},{depth:3,id:"interactive-components-المكونات-التفاعلية",text:"Interactive components (المكوّنات التفاعلية)"},{depth:2,id:"best-practices-for-prototyping-أفضل-الممارسات-في-النمذجة-الأولية",text:"Best practices for prototyping (أفضل الممارسات في النمذجة الأولية)"},{depth:2,id:"building-a-complete-prototype-بناء-نموذج-أولي-كامل",text:"Building a complete prototype (بناء نموذج أولي كامل)"}],s=`<p>تحوّل النمذجة الأولية في Figma التصميمات الساكنة إلى محاكاات تفاعلية، ما يتيح للمصمّمين استكشاف تجارب المستخدم واختبارها والتحقق منها قبل أن يبدأ أي تطوير. وهذا يتيح لأصدقائنا المصمّمين تجميع مسار كامل للتجربة واختباره مع العملاء قبل أن نصرف ساعات لا تُحصى في بناء شيء يكرهه الجميع.</p>
<h2 id="setting-up-your-first-prototype-إعداد-نموذجك-الأولي-الأول"><bdi>Setting up your first prototype </bdi>(إعداد نموذجك الأولي الأول)</h2>
<h3 id="creating-frames-and-connections-إنشاء-الإطارات-والوصلات"><bdi>Creating frames and connections </bdi>(إنشاء الإطارات والوصلات)</h3>
<ol>
<li><strong>ابدأ بالإطارات (Frames)</strong>: في Figma، تُحتوى شاشات تصميمك داخل إطارات. ابدأ بتنظيم تصميمك في إطارات منفصلة لكل شاشة من شاشات نموذجك الأولي.</li>
<li><strong>ربط الإطارات</strong>: استخدم تبويب Prototype في الشريط الجانبي الأيمن لإنشاء وصلات بين الإطارات. حدّد كائنًا أو إطارًا، ثم اسحب الوصلة (دائرة صغيرة) إلى إطار آخر لإنشاء تفاعل.</li>
</ol>
<h3 id="interactions-and-transitions-التفاعلات-والانتقالات"><bdi>Interactions and transitions </bdi>(التفاعلات والانتقالات)</h3>
<ol>
<li><strong>إضافة التفاعلات</strong>: بعد ربط الإطارات، حدّد نوع التفاعل (مثل click أو hover) الذي يُشغّل الانتقال.</li>
<li><strong>اختيار الانتقالات</strong>: يقدّم Figma تأثيرات انتقال متنوعة مثل dissolve وslide وpush. جرّبها لتجد الأنسب لمسار نموذجك الأولي.</li>
</ol>
<h2 id="advanced-prototyping-features-ميزات-النمذجة-الأولية-المتقدمة"><bdi>Advanced prototyping features </bdi>(ميزات النمذجة الأولية المتقدّمة)</h2>
<h3 id="using-overlays-استخدام-التراكبات"><bdi>Using overlays </bdi>(استخدام التراكبات)</h3>
<p>تتيح لك <strong>overlays (التراكبات)</strong> تركيب إطار فوق آخر دون الانتقال بعيدًا. وهي مثالية للنوافذ المنبثقة (modals) والقوائم المنسدلة (dropdowns) أو أي عنصر يظهر فوق المحتوى الحالي.</p>
<h3 id="scrolling-and-fixed-elements-التمرير-والعناصر-الثابتة"><bdi>Scrolling and fixed elements </bdi>(التمرير والعناصر الثابتة)</h3>
<ol>
<li><strong>تفعيل التمرير</strong>: لمحاكاة التمرير، غلّف محتواك في إطار واضبط ارتفاعه على حجم نافذة العرض. ثم اضبط المحتوى ليتمرّر عموديًا أو أفقيًا.</li>
<li><strong>تثبيت العناصر</strong>: ثبّت العناصر (مثل الترويسات) بتحديد الطبقة واستخدام خيار «Fix position when scrolling» في تبويب Prototype.</li>
</ol>
<h3 id="smart-animate">Smart Animate</h3>
<p>يحرّك Smart Animate الانتقالات بين الإطارات التي تشترك في عناصر مشتركة بطريقة سحرية. ما عليك سوى تسمية العناصر تسمية متسقة عبر الإطارات واختيار «Smart Animate» كنوع الحركة.</p>
<h3 id="interactive-components-المكونات-التفاعلية"><bdi>Interactive components </bdi>(المكوّنات التفاعلية)</h3>
<p><strong>components (المكوّنات)</strong> التفاعلية عناصر قابلة لإعادة الاستخدام بحالات محدّدة مسبقًا (مثل الأزرار بحالات normal وhover وpressed). استخدم الأنماط البديلة لإنشاء هذه العناصر التفاعلية لنماذج أولية أكثر ديناميكية.</p>
<h2 id="best-practices-for-prototyping-أفضل-الممارسات-في-النمذجة-الأولية"><bdi>Best practices for prototyping </bdi>(أفضل الممارسات في النمذجة الأولية)</h2>
<ul>
<li><strong>حافظ على تنظيم النماذج الأولية</strong>: سمِّ إطاراتك وتفاعلاتك تسمية واضحة واستخدم لوحة الطبقات في Figma لإدارة التعقيد.</li>
<li><strong>تبنَّ التصميم التكراري</strong>: استخدم التغذية الراجعة من اختبار المستخدمين لتحسين نموذجك الأولي تكرارًا. فالنمذجة الأولية عملية دورية، والتحسينات على مقربة دائمًا.</li>
</ul>
<h2 id="building-a-complete-prototype-بناء-نموذج-أولي-كامل"><bdi>Building a complete prototype </bdi>(بناء نموذج أولي كامل)</h2>
<p>لنطبّق ما تعلّمناه بإنشاء نموذج أولي لتطبيق جوال بسيط:</p>
<ol>
<li><strong>صمّم إطاراتك</strong>: ابدأ بتصميم الشاشات الأساسية لتطبيقك. تضمّن شاشة رئيسية وصفحة نتائج بحث وشاشة تفاصيل.</li>
<li><strong>اربط إطاراتك</strong>: استخدم تبويب Prototype لسحب الوصلات من الأزرار أو العناصر التفاعلية في إطار إلى الشاشة المقابلة.</li>
<li><strong>أضف التفاعلات</strong>: عرّف التفاعلات لكل عنصر مرتبط. فمثلًا، اضبط تفاعل نقر (tap) على زر بحث للانتقال إلى صفحة نتائج البحث.</li>
<li><strong>نفّذ overlays والتمرير</strong>: إذا كان تطبيقك يحتوي نافذة منبثقة أو قائمة منسدلة، فأنشئ تراكبًا. وفعّل أيضًا التمرير العمودي لصفحة نتائج البحث.</li>
<li><strong>اختبر وشارك</strong>: عاين نموذجك الأولي باستخدام عرض التقديم (presentation view) في Figma، وشاركه مع المستخدمين أو أصحاب المصلحة للحصول على التغذية الراجعة.</li>
</ol>
`,a={book:t,chapter:n,chapterTitle:i,slug:o,title:e,headings:r,html:s};export{t as book,n as chapter,i as chapterTitle,a as default,r as headings,s as html,o as slug,e as title};
