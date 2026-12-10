const t="kinney",n="self-testing-ai-agents",e="وكلاء ذكاء اصطناعي يختبرون أنفسهم",i="porting-the-shelf-loop-to-another-stack",l="نقل حلقة Shelf إلى تقنية أخرى",d=[{depth:2,id:"the-translation-rule-قاعدة-الترجمة",text:"The translation rule (قاعدة الترجمة)"},{depth:2,id:"a-nextjs-style-translation-ترجمة-بنمط-nextjs",text:"A Next.js-style translation (ترجمة بنمط Next.js)"},{depth:2,id:"a-rails-style-translation-ترجمة-بنمط-rails",text:"A Rails-style translation (ترجمة بنمط Rails)"},{depth:2,id:"what-not-to-port-blindly-ما-لا-يجب-نقله-على-العمياء",text:"What not to port blindly (ما لا يجب نقله على العمياء)"},{depth:2,id:"the-checklist-i-use-when-porting-قائمة-التحقق-التي-أستخدمها-عند-الترجمة",text:"The checklist I use when porting (قائمة التحقق التي أستخدمها عند الترجمة)"},{depth:2,id:"how-you-know-the-port-worked-كيف-تعرف-أن-الترجمة-نجحت",text:"How you know the port worked (كيف تعرف أن الترجمة نجحت)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"further-reading-قراءة-إضافية",text:"Further reading (قراءة إضافية)"}],o=`<p>Shelf تطبيق تعليمي، لا دين.</p>
<p>فإذا كانت الحلقة لا تعمل إلا في مستودع لُعبَة بـ SvelteKit وTypeScript، فقد علّمنا عرضًا تجريبيًا لا نمطًا هندسيًا. هذا الملحق هو طبقة <strong>porting (الترجمة)</strong>.</p>
<p>سأبقي الأمر عند المستوى الذي يهم فعلًا: تهيئة المصادقة، والبيانات الحتمية، وفحوص وقت التشغيل، وأدلة الإخفاق، والمراجعة، والتكامل المستمر، وفحوص ما بعد النشر. تختلف التفاصيل. أما بنية الحلقة فلا تختلف.</p>
<blockquote>
<p><strong>متطلب سابق</strong></p>
<p>أنهِ الدورة الأساسية أولًا. هذا الملحق أسهل بعد أن تكون قد رأيت الحلقة كاملة في Shelf وأصبحت تميّز الأجزاء البنيوية من الأجزاء العارضة.</p>
</blockquote>
<h2 id="the-translation-rule-قاعدة-الترجمة"><bdi>The translation rule </bdi>(قاعدة الترجمة)</h2>
<p>لا تنقل أسماء الملفات. انقل المسؤوليات.</p>
<p>وهذا يعني:</p>
<ul>
<li>تصبح تعليمات الوكيل «المكان الذي يتعلّم فيه الوكيل قواعد المستودع»</li>
<li>تصبح حالة التخزين «كيف تحصل أتمتة المتصفح على مصادقة حتمية»</li>
<li>تصبح بيانات التهيئة «كيف يعيد المستودع ضبط نفسه إلى حالة معروفة»</li>
<li>يصبح ملف الإخفاق «حزمة الوثائق التي تجعل التشغيل الأحمر قابلًا للإصلاح»</li>
</ul>
<p>وبمجرد أن تترجم على ذلك المستوى، تخبرك التقنية في الغالب أين يريد كل جزء أن يسكن.</p>
<h2 id="a-nextjs-style-translation-ترجمة-بنمط-nextjs"><bdi>A Next.js-style translation </bdi>(ترجمة بنمط Next.js)</h2>
<p>في تقنية React أو Next.js، يكون الشكل قريبًا بشكل مريح.</p>
<p>إن <a href="https://nextjs.org/docs/pages/guides/testing">إرشادات الاختبار في Next.js</a> الرسمية تفترض بالفعل أن Playwright وأدوات اختبار الوحدات أجزاء طبيعية من سير العمل.</p>
<p>والربط عادة:</p>
<table>
<thead>
<tr>
<th>حلقة Shelf</th>
<th>المكافئ بنمط Next.js</th>
</tr>
</thead>
<tbody>
<tr>
<td>قواعد الوكيل</td>
<td><code>AGENTS.md</code> أو <code>CLAUDE.md</code> أو ملف تعليمات المستودع</td>
</tr>
<tr>
<td>مصادقة حالة التخزين</td>
<td>حالة تخزين Playwright أو مسار دخول اختباري مهيأ مسبقًا</td>
</tr>
<tr>
<td>البيانات الحتمية</td>
<td>سكربت تهيئة، أو إعادة ضبط قاعدة بيانات الاختبار، أو محمّل بيانات ثابتة</td>
</tr>
<tr>
<td>مجموعة Playwright</td>
<td>اختبارات Playwright من الطرف إلى الطرف مقابل موجّه التطبيق أو موجّه الصفحات</td>
</tr>
<tr>
<td>الطبقة الساكنة</td>
<td>ESLint وTypeScript وفحوص الشيفرة الميتة وفحص الأسرار</td>
</tr>
<tr>
<td>ملف الإخفاق</td>
<td>آثار Playwright ولقطات الشاشة وسجلات الطرفية ووثائق سير العمل</td>
</tr>
</tbody>
</table>
<p>هذه في معظمها porting واحد لواحد.</p>
<h2 id="a-rails-style-translation-ترجمة-بنمط-rails"><bdi>A Rails-style translation </bdi>(ترجمة بنمط Rails)</h2>
<p>Rails مختلفة في الملمس، لا في الحاجة.</p>
<p>إن <a href="https://guides.rubyonrails.org/testing.html">دليل الاختبار في Rails</a> يمنحك بالفعل اختبارات النظام والبيانات الثابتة وبيئة اختبار. وهذه هي المواد الخام للحلقة نفسها.</p>
<p>ويبدو الربط أقرب إلى هذا:</p>
<table>
<thead>
<tr>
<th>حلقة Shelf</th>
<th>المكافئ بنمط Rails</th>
</tr>
</thead>
<tbody>
<tr>
<td>قواعد الوكيل</td>
<td><code>AGENTS.md</code> أو وثائق المستودع أو ملف مطالبة يقرأه الوكيل أولًا</td>
</tr>
<tr>
<td>مصادقة حالة التخزين</td>
<td>مساعد دخول في اختبارات النظام، أو مستخدم مهيأ مسبقًا، أو تهيئة المتصفح</td>
</tr>
<tr>
<td>البيانات الحتمية</td>
<td><code>test/fixtures</code> أو المصانع أو مهام إعادة ضبط قاعدة البيانات</td>
</tr>
<tr>
<td>حلقة Playwright أو المتصفح</td>
<td>اختبارات نظام Rails أو Playwright أو كلتاهما حسب الفريق</td>
</tr>
<tr>
<td>الطبقة الساكنة</td>
<td>RuboCop وBrakeman وأدوات الأنواع إن استُخدمت وفحص الأسرار</td>
</tr>
<tr>
<td>ملف الإخفاق</td>
<td>لقطات الشاشة والسجلات ومخرجات اختبار النظام الفاشل ووثائق التكامل المستمر</td>
</tr>
</tbody>
</table>
<p>تمنحك Rails أساسات جيدة جاهزة. لكن الحلقة لا تزال بحاجة إلى أن تُجعل صريحة للوكيل.</p>
<h2 id="what-not-to-port-blindly-ما-لا-يجب-نقله-على-العمياء"><bdi>What not to port blindly </bdi>(ما لا يجب نقله على العمياء)</h2>
<p>لا تنسخ أوامر Shelf الحرفية إن كانت تقنيتك تملك أساسات محلية أفضل.</p>
<p>أمثلة:</p>
<ul>
<li>قد تكون اختبارات نظام Rails حلقة متصفح أولى أفضل من Playwright لبعض الفرق</li>
<li>قد يحتاج المستودع الأحادي إلى تكامل مستمر وملفات تعليمات محددة بنطاق المسار</li>
<li>قد يحتاج تطبيق هجين بين الويب والهاتف إلى فحوص وقت تشغيل على بناء معاينة، لا على localhost وحده</li>
</ul>
<p>القاعدة لا تزال نفسها: حلقات رخيصة مبكرًا، وحلقات صارمة لاحقًا، ومخرجات إخفاق يستطيع الوكيل استخدامها فعلًا.</p>
<h2 id="the-checklist-i-use-when-porting-قائمة-التحقق-التي-أستخدمها-عند-الترجمة"><bdi>The checklist I use when porting </bdi>(قائمة التحقق التي أستخدمها عند الترجمة)</h2>
<p>لتقنية جديدة، أسأل:</p>
<ul>
<li>أين تعيش قواعد الوكيل؟</li>
<li>كيف يسجّل المتصفح الدخول بشكل حتمي؟</li>
<li>كيف أعيد ضبط البيانات إلى حالة معروفة؟</li>
<li>ما أرخص دليل على الصواب عند مستوى المتصفح؟</li>
<li>أي الوثائق تجعل الإخفاق قابلًا للإصلاح؟</li>
<li>أي الفحوص الساكنة ينبغي أن تعمل قبل التكامل المستمر؟</li>
<li>ما مسار الفحص السريع بعد النشر؟</li>
</ul>
<p>إن استطعت الإجابة عن هذه الأسئلة السبعة، فأنا قادر عادة على نقل الحلقة بنظافة.</p>
<p>إن كانت تقنيتك الهدف مستودعًا أحاديًا، فقد تبدو المواضع الملموسة مثل <code>apps/web/playwright.config.ts</code> لحلقة المتصفح و<code>test/fixtures/users.yml</code> للمستخدمين المهيأين حتميًا. أسماء ملفات مختلفة، والمسؤوليات نفسها. هذا هو المستوى الذي تنقل عنده.</p>
<h2 id="how-you-know-the-port-worked-كيف-تعرف-أن-الترجمة-نجحت"><bdi>How you know the port worked </bdi>(كيف تعرف أن الترجمة نجحت)</h2>
<p>تكون قد نجحت في porting الحلقة عندما:</p>
<ul>
<li>لكل مسؤولية أساسية موضع ملموس في التقنية الجديدة</li>
<li>تكون أوامر التحقق صريحة</li>
<li>تبقى وثائق الإخفاق واضحة بما يكفي ليستعيد الوكيل توازنه</li>
</ul>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>التقنية ليست هي النمط. النمط هو «علّم الوكيل القواعد، وأعطه طرقًا رخيصة للتحقق من عمله، واجعل الإخفاقات غنية بما يكفي للإصلاح». انقل ذلك، وتكف تفاصيل إطار العمل عن كونها الجزء المثير للاهتمام.</p>
<h2 id="further-reading-قراءة-إضافية"><bdi>Further reading </bdi>(قراءة إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/capstone-the-whole-loop-end-to-end">الحلقة كاملة، من الطرف إلى الطرف</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-translate-the-shelf-loop-to-your-stack">تمرين تطبيقي: انقل حلقة Shelf إلى تقنيتك</a></li>
</ul>
`,r={book:t,chapter:n,chapterTitle:e,slug:i,title:l,headings:d,html:o};export{t as book,n as chapter,e as chapterTitle,r as default,d as headings,o as html,i as slug,l as title};
