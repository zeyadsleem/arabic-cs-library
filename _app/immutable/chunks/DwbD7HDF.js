const e="kinney",t="self-testing-ai-agents",i="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="lab-port-the-review-loop-beyond-bugbot",o="تمرين تطبيقي",l=[{depth:2,id:"the-task-المهمة",text:"The task (المهمة)"},{depth:2,id:"step-1-write-the-neutral-playbook-الخطوة-1-اكتب-دليل-اللعب-المحايد",text:"Step 1: write the neutral playbook (الخطوة 1: اكتب دليل اللعب المحايد)"},{depth:2,id:"step-2-pick-one-alternative-review-surface-الخطوة-2-اختر-سطح-مراجعة-بديلا-واحدا",text:"Step 2: pick one alternative review surface (الخطوة 2: اختر سطح مراجعة بديلًا واحدًا)"},{depth:2,id:"step-3-add-that-tools-instruction-surface-الخطوة-3-أضف-سطح-التعليمات-الخاص-بتلك-الأداة",text:"Step 3: add that tool's instruction surface (الخطوة 3: أضف سطح التعليمات الخاص بتلك الأداة)"},{depth:2,id:"step-4-define-the-re-review-path-الخطوة-4-عرف-مسار-إعادة-المراجعة",text:"Step 4: define the re-review path (الخطوة 4: عرّف مسار إعادة المراجعة)"},{depth:2,id:"step-5-test-the-process-on-a-planted-diff-الخطوة-5-اختبر-العملية-على-فرق-مزروع",text:"Step 5: test the process on a planted diff (الخطوة 5: اختبر العملية على فرق مزروع)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"troubleshooting-استكشاف-الأخطاء-وإصلاحها",text:"Troubleshooting (استكشاف الأخطاء وإصلاحها)"},{depth:2,id:"extra-goals-أهداف-إضافية",text:"Extra goals (أهداف إضافية)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"further-reading-قراءة-إضافية",text:"Further reading (قراءة إضافية)"}],p=`<p>هذا التمرين الملحق نصفه أدوات ونصفه سياسات. وهذا متعمّد.</p>
<p>فإذا كانت حلقة المراجعة لا تعمل إلا مع منتج واحد، فالعمليات ليست مشفّرة في المستودع بعد. إنها مشفّرة في ذاكرة الفريق الحالي وإعدادات الفوترة لديه. ونحن بصدد إصلاح ذلك.</p>
<blockquote>
<p><strong>متطلب سابق</strong></p>
<p>أكمل <a href="https://stevekinney.com/courses/self-testing-ai-agents/review-portability-beyond-bugbot">قابلية نقل المراجعة خارج Bugbot</a> أولًا. يفترض هذا التمرين أنك تفهم بالفعل الأجزاء القابلة للنقل من الحلقة.</p>
</blockquote>
<h2 id="the-task-المهمة"><bdi>The task </bdi>(المهمة)</h2>
<p>أبقِ إعداد Bugbot القائم إن كنت تستخدمه، ثم وثّق سطح مراجعة بديلًا واحدًا ووصّله، لتصمد حلقة الرأي الثاني أمام تغيير الأدوات.</p>
<h2 id="step-1-write-the-neutral-playbook-الخطوة-1-اكتب-دليل-اللعب-المحايد"><bdi>Step 1: write the neutral playbook </bdi>(الخطوة 1: اكتب دليل اللعب المحايد)</h2>
<p>أنشئ <code>docs/review-loop-playbook.md</code> في مستودع Shelf (أنشئ مجلد <code>docs/</code> إن لم يكن موجودًا).</p>
<p>وثّق:</p>
<ul>
<li>أي النتائج حاجزة</li>
<li>أي النتائج تحتاج حكمًا</li>
<li>أي النتائج تُعدّ ضجيجًا</li>
<li>ماذا تعني «قاعدة الثلاثة» في هذا المستودع</li>
<li>كيف تتصاعد النتيجة المتكررة إلى <code>CLAUDE.md</code> أو قاعدة lint أو اختبار</li>
</ul>
<p>هذا الملف هو الجزء المستقر من الحلقة.</p>
<p>يحتوي قسم <strong>كيف يبدو دليل المراجعة</strong> في درس <a href="https://stevekinney.com/courses/self-testing-ai-agents/review-portability-beyond-bugbot">قابلية نقل المراجعة خارج Bugbot</a> على هيكل كامل من 30 سطرًا لدليل Shelf. انسخ ذلك كنقطة انطلاق، وعدّل القواعد الحاجزة لتطابق ما يهم قاعدة شيفرتك فعليًا. لا يشحن نموذج Shelf الأولي النسخة النهائية — أنت من يؤلّفها هنا.</p>
<h2 id="step-2-pick-one-alternative-review-surface-الخطوة-2-اختر-سطح-مراجعة-بديلا-واحدا"><bdi>Step 2: pick one alternative review surface </bdi>(الخطوة 2: اختر سطح مراجعة بديلًا واحدًا)</h2>
<p>اختر سطحًا واحدًا إلى جانب Bugbot:</p>
<ul>
<li>مراجعة GitHub Copilot</li>
<li>مراجعة Codex</li>
<li>مسار مراجعة يدوي لطلب سحب على GitHub تقوده مطالبة وكيل</li>
</ul>
<p>لا تحتاج إلى تمكين كل أداة على وجه الأرض. لكنك تحتاج إلى جعل مسار بديل واحد ملموسًا.</p>
<h2 id="step-3-add-that-tools-instruction-surface-الخطوة-3-أضف-سطح-التعليمات-الخاص-بتلك-الأداة"><bdi>Step 3: add that tool's instruction surface </bdi>(الخطوة 3: أضف سطح التعليمات الخاص بتلك الأداة)</h2>
<p>أمثلة:</p>
<ul>
<li>إذا اخترت Copilot، أضف <code>.github/copilot-instructions.md</code>.</li>
<li>إذا اخترت مسار مراجعة قائمًا على Codex، أضف ملف مطالبة في المستودع أو ملاحظة مراجعة يستطيع المراجع قراءتها فعلًا.</li>
<li>إذا اخترت المراجعة اليدوية على GitHub، أضف <code>docs/review-agent-prompt.md</code> بالمطالبة الدقيقة التي تستخدمها لطلب مراجعة فرق.</li>
</ul>
<p>ينبغي أن يُقال للمراجع البديل ما يُقال لـ Bugbot:</p>
<ul>
<li>ماذا يعني الصواب هنا</li>
<li>أي الأنماط محظورة</li>
<li>أي فئات النتائج تهم أكثر من غيرها</li>
<li>كم من الضجيج يعتبر ضجيجًا أكثر من اللازم</li>
</ul>
<h2 id="step-4-define-the-re-review-path-الخطوة-4-عرف-مسار-إعادة-المراجعة"><bdi>Step 4: define the re-review path </bdi>(الخطوة 4: عرّف مسار إعادة المراجعة)</h2>
<p>اكتب بالضبط كيف تتكرر الحلقة بعد إصلاح ما.</p>
<p>أمثلة:</p>
<ul>
<li>ادفع إيداعًا جديدًا ودع المراجع المستضاف يعيد التشغيل</li>
<li>اطلب إعادة المراجعة</li>
<li>أعد تشغيل مطالبة الوكيل على الفرق المحدَّث</li>
</ul>
<p>إن لم يكن ذلك المسار صريحًا، تنكسر الحلقة في أول مرة يحاول فيها أحد استخدامها تحت الضغط.</p>
<h2 id="step-5-test-the-process-on-a-planted-diff-الخطوة-5-اختبر-العملية-على-فرق-مزروع"><bdi>Step 5: test the process on a planted diff </bdi>(الخطوة 5: اختبر العملية على فرق مزروع)</h2>
<p>استخدم مشكلة صغيرة مزروعة في Shelf:</p>
<ul>
<li>مسار null غير معالَج</li>
<li>معالج مسار يقرأ بيانات موثوقة من الموضع الخطأ</li>
<li>مشكلة تسمية أو اتساق مريبة</li>
</ul>
<p>شغّل سطحَي المراجعة إن أمكن. وإن كان لديك سطح واحد متاح اليوم فقط، فجرّب السطح الثاني تجربة جافة على الأقل بالتحقق مما إذا كان ملف التعليمات وplaybook الجديدان سيمنحانه سياقًا كافيًا للعثور على المشكلة.</p>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<ul>
<li>وجود <code>docs/review-loop-playbook.md</code></li>
<li>يعرّف playbook فئات الحجز والحكم والضجيج</li>
<li>يوثّق playbook مسار التصاعد من النتيجة المتكررة إلى التعليمات أو قاعدة lint أو الاختبار</li>
<li>اختيار سطح مراجعة بديل واحد إلى جانب Bugbot وتوثيقه</li>
<li>وجود سطح التعليمات الخاص بذلك المراجع البديل في المستودع</li>
<li>كتابة مسار إعادة المراجعة بعد الإصلاح صراحةً</li>
<li>مراجعة الفرق المزروع بواسطة سطح المراجعة المتاح أو تجربته تجربة جافة مقابل العملية المكتوبة</li>
</ul>
<h2 id="troubleshooting-استكشاف-الأخطاء-وإصلاحها"><bdi>Troubleshooting </bdi>(استكشاف الأخطاء وإصلاحها)</h2>
<ul>
<li>إن لم تكن للأداة البديلة واجهة حقيقية لملف تعليمات، فارجع إلى مطالبة في المستودع أو إلى playbook. المقصود هو عملية قابلة للنقل، لا حسد المزايا.</li>
<li>إن ترك المراجع ضجيجًا أكثر من اللازم، فاضبط دلاء الخطورة قبل أن تضبط إعدادات المنتج.</li>
<li>إن كانت المشكلة المزروعة نفسها ستفلت بوضوح من المراجع البديل، فتعليمات مستودعك ليست محددة بما يكفي بعد.</li>
</ul>
<h2 id="extra-goals-أهداف-إضافية"><bdi>Extra goals </bdi>(أهداف إضافية)</h2>
<ul>
<li>أضف إلى playbook جدولًا قصيرًا يربط Bugbot وCopilot وCodex والمراجعة اليدوية على GitHub بأسطح تشغيلها وتعليماتها.</li>
<li>أضف ملف تعليمات خاصًا بمسار معيّن لمنطقة حساسة مثل المصادقة أو كتابات البيانات.</li>
<li>راجع ثلاثة طلبات سحب حقيقية حديثة وحدّد فئة نتيجة متكررة واحدة ينبغي أن تصبح قاعدة في المنبع.</li>
</ul>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>حلقات المراجعة القابلة للنقل تنبع من سياسة مكتوبة، لا من الولاء لأداة. فإذا شرح المستودع كيف ينبغي أن يتصرف المراجع الثاني، يصير تبديل أسطح المراجعة أمرًا مزعجًا بدلًا من أن يكون كارثة.</p>
<h2 id="further-reading-قراءة-إضافية"><bdi>Further reading </bdi>(قراءة إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/port-the-review-loop-beyond-bugbot-solution">الحل</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/review-portability-beyond-bugbot">قابلية نقل المراجعة خارج Bugbot</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/tuning-bugbot-for-your-codebase">ضبط Bugbot لقاعدة شيفرتك</a></li>
</ul>
`,s={book:e,chapter:t,chapterTitle:i,slug:n,title:o,headings:l,html:p};export{e as book,t as chapter,i as chapterTitle,s as default,l as headings,p as html,n as slug,o as title};
