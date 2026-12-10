const e="kinney",i="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="lab-add-a-nightly-verification-workflow",l="مختبر",o=[{depth:2,id:"the-task-المهمة",text:"The task (المهمة)"},{depth:2,id:"step-1-create-the-workflow-file-الخطوة-1-إنشاء-ملف-سير-العمل",text:"Step 1: create the workflow file (الخطوة 1: إنشاء ملف سير العمل)"},{depth:2,id:"step-2-add-the-right-jobs-الخطوة-2-إضافة-المهام-المناسبة",text:"Step 2: add the right jobs (الخطوة 2: إضافة المهام المناسبة)"},{depth:2,id:"step-3-keep-the-jobs-legibly-separate-الخطوة-3-أبق-المهام-منفصلة-بشكل-مقروء",text:"Step 3: keep the jobs legibly separate (الخطوة 3: أبقِ المهام منفصلة بشكل مقروء)"},{depth:2,id:"step-4-define-failure-delivery-الخطوة-4-تحديد-تسليم-الفشل",text:"Step 4: define failure delivery (الخطوة 4: تحديد تسليم الفشل)"},{depth:2,id:"step-5-verify-the-unhappy-path-الخطوة-5-التحقق-من-المسار-غير-السعيد",text:"Step 5: verify the unhappy path (الخطوة 5: التحقق من المسار غير السعيد)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"troubleshooting-استكشاف-الأخطاء-وإصلاحها",text:"Troubleshooting (استكشاف الأخطاء وإصلاحها)"},{depth:2,id:"extra-goals-أهداف-إضافية",text:"Extra goals (أهداف إضافية)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],d=`<p>يحوّل مختبر الملحق هذا قصة التشغيل الليلي النائبة إلى سير عمل حقيقي.</p>
<p>الهدف ليس أن يكون سير العمل الليلي ضخمًا. الهدف أن يكون مفيدًا.</p>
<blockquote>
<p><strong>المتطلب السابق</strong></p>
<p>أكمل <a href="https://stevekinney.com/courses/self-testing-ai-agents/nightly-verification-loops">حلقات التحقق الليلي</a> أولًا. يفترض هذا المختبر أيضًا أن أمر الفحص السريع عبر المتصفحات وأوامر CI الأساسية موجودة بالفعل.</p>
</blockquote>
<h2 id="the-task-المهمة"><bdi>The task </bdi>(المهمة)</h2>
<p>أنشئ سير عمل ليليًا في GitHub Actions يشغّل الفحوصات البطيئة أو الواسعة التي أبعدتها عمدًا عن حلقة طلبات السحب السريعة.</p>
<h2 id="step-1-create-the-workflow-file-الخطوة-1-إنشاء-ملف-سير-العمل"><bdi>Step 1: create the workflow file </bdi>(الخطوة 1: إنشاء ملف سير العمل)</h2>
<p>أنشئ <code>.github/workflows/nightly.yml</code>.</p>
<p>استخدم كليهما:</p>
<ul>
<li><code>schedule</code></li>
<li><code>workflow_dispatch</code></li>
</ul>
<p>أوصي بجدولته بعيدًا عن رأس الساعة. التعبير <code>17 8 * * *</code> متحضر تمامًا.</p>
<p>يعرض قسم <strong>الحد الأدنى لسير العمل الليلي</strong> في درس <a href="https://stevekinney.com/courses/self-testing-ai-agents/nightly-verification-loops">حلقات التحقق الليلي</a> هيكل YAML الكامل بما فيه زوج <code>schedule</code> + <code>workflow_dispatch</code>، ومهمة <code>dependency-audit</code> حقيقية تستخدم <code>npm audit --audit-level=high</code>، ومهمة نائبة صريحة قائمة على echo تُبقي الشكل مرئيًا في واجهة GitHub حتى تصل الأتمتة الحقيقية. استخدم ذلك كنقطة انطلاق.</p>
<h2 id="step-2-add-the-right-jobs-الخطوة-2-إضافة-المهام-المناسبة"><bdi>Step 2: add the right jobs </bdi>(الخطوة 2: إضافة المهام المناسبة)</h2>
<p>اختر مهمتين أو ثلاثًا تنتمي فعلًا إلى التشغيل الليلي. مجموعة بداية قوية:</p>
<ul>
<li><code>cross-browser-smoke</code></li>
<li><code>dependency-audit</code></li>
<li><code>har-refresh-check</code> أو مهمة تحقق أخرى في المنبع حساسة للانحراف</li>
</ul>
<p>إن كنت قد أضفت ميزانيات أداء بالفعل، فيمكن أن يعيش هنا أيضًا فحص أوسع لزمن التشغيل أو لحزمة البناء.</p>
<h2 id="step-3-keep-the-jobs-legibly-separate-الخطوة-3-أبق-المهام-منفصلة-بشكل-مقروء"><bdi>Step 3: keep the jobs legibly separate </bdi>(الخطوة 3: أبقِ المهام منفصلة بشكل مقروء)</h2>
<p>ينبغي لكل مهمة أن:</p>
<ul>
<li>تشغّل أمرًا واحدًا مسمّى</li>
<li>ترفع المخرجات عند الفشل</li>
<li>تستخدم <code>retention-days</code> محدودة</li>
<li>تكتب ملخصًا قصيرًا إن كانت النتيجة تحتاج إلى شرح</li>
</ul>
<p>قاوم الرغبة في إخفاء كل هذا خلف سكربت صدفة واحد عملاق. ينبغي أن يبقى سير العمل مقروءًا في واجهة GitHub.</p>
<h2 id="step-4-define-failure-delivery-الخطوة-4-تحديد-تسليم-الفشل"><bdi>Step 4: define failure delivery </bdi>(الخطوة 4: تحديد تسليم الفشل)</h2>
<p>اختر أحد مسارات المتابعة هذه ووثّقه في تعليقات سير العمل أو وثائق المستودع:</p>
<ul>
<li>فتح مشكلة</li>
<li>فتح طلب سحب للتحديثات المولّدة آليًا</li>
<li>رفع المخرجات وطلب أن يفحصها وكيل أو إنسان في اليوم التالي</li>
</ul>
<p>الجزء المهم هو أن تختار واحدًا. فلا يمكن لأعطال التشغيل الليلي أن تبقى حمراء في تبويب لا يفتحه أحد.</p>
<h2 id="step-5-verify-the-unhappy-path-الخطوة-5-التحقق-من-المسار-غير-السعيد"><bdi>Step 5: verify the unhappy path </bdi>(الخطوة 5: التحقق من المسار غير السعيد)</h2>
<p>اجعل مهمة ليلية واحدة تفشل عمدًا:</p>
<ul>
<li>شدّد ميزانية أداء مؤقتًا</li>
<li>وجّه تحديث HAR إلى ملف سيئ</li>
<li>اكسر تأكيدًا في الفحص السريع عبر المتصفحات</li>
</ul>
<p>ثم تأكد من أن سير العمل يمنحك:</p>
<ul>
<li>اسم مهمة أحمر واضحًا</li>
<li>مخرجًا أو ملخصًا</li>
<li>إجراءً تاليًا محددًا</li>
</ul>
<p>إن كان الإجراء التالي هو «ينبغي أن ينظر أحد في هذا يومًا ما»، فاستمر في تشديد سير العمل.</p>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<ul>
<li><code>.github/workflows/nightly.yml</code> موجود</li>
<li>يستخدم سير العمل كلاً من <code>schedule</code> و<code>workflow_dispatch</code></li>
<li>الجدولة ليست مثبّتة على رأس الساعة</li>
<li>يشغّل سير العمل مهمتين على الأقل مستبعدتين عمدًا من حلقة طلبات السحب السريعة</li>
<li>كل مهمة ليلية تقابل أمرًا مسمّى في المستودع</li>
<li>تُرفع مخرجات الفشل أو ملخصاته بمدة احتفاظ محدودة</li>
<li>يوثّق المستودع كيف تعود الأعطال الليلية إلى عمل عادي</li>
<li>الفشل المتعمد ينتج تشغيلًا ليليًا مقروءًا</li>
</ul>
<h2 id="troubleshooting-استكشاف-الأخطاء-وإصلاحها"><bdi>Troubleshooting </bdi>(استكشاف الأخطاء وإصلاحها)</h2>
<ul>
<li>إن كان سير العمل الليلي يبدو كخط أنابيب CI كامل ثانٍ، فقلّصه.</li>
<li>إن كانت مهمة تنتمي إلى كل طلب سحب، فأخرجها من التشغيل الليلي. لا تخفِ الفحوصات المطلوبة في جدولة cron.</li>
<li>إن كانت مخرجات الفشل الليلي هزيلة، فأعد استخدام أنماط ملفّ الفشل والمخرجات من الحلقة الأساسية بدلًا من اختراع أسلوب تقارير جديد.</li>
</ul>
<h2 id="extra-goals-أهداف-إضافية"><bdi>Extra goals </bdi>(أهداف إضافية)</h2>
<ul>
<li>أضف مرشّحات مسارات أو شروط مهام بحيث لا تعمل الفحوصات المكلفة خصوصًا إلا عندما تتغير الأجزاء ذات الصلة من المستودع مؤخرًا.</li>
<li>افتح مشكلة تلقائيًا للأعطال الليلية غير القابلة للإصلاح آليًا.</li>
<li>أضف نسخة أسبوعية من سير العمل للمهام البطيئة حقًا، وأبقِ التشغيل الليلي للمهام المتوسطة.</li>
</ul>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>لا يستحق العمل الليلي تكلفته إلا عندما يبقى خارج الحلقة السريعة <em>و</em>يعود مع ذلك كدليل قابل للتنفيذ عندما يفشل.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/add-a-nightly-verification-workflow-solution">الحل</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/nightly-verification-loops">حلقات التحقق الليلي</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/ci-as-the-loop-of-last-resort">CI كحلقة الملاذ الأخير</a></li>
</ul>
`,h={book:e,chapter:i,chapterTitle:t,slug:n,title:l,headings:o,html:d};export{e as book,i as chapter,t as chapterTitle,h as default,o as headings,d as html,n as slug,l as title};
