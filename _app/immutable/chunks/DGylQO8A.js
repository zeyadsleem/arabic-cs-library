const e="kinney",t="self-testing-ai-agents",o="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="playwright-ui-mode",i="وضع واجهة المستخدم في Playwright",a=[{depth:2,id:"launching-ui-mode-تشغيل-وضع-واجهة-المستخدم",text:"Launching UI Mode (تشغيل وضع واجهة المستخدم)"},{depth:2,id:"the-action-timeline-الخط-الزمني-للإجراءات",text:"The action timeline (الخط الزمني للإجراءات)"},{depth:2,id:"pick-locator-التقاط-المحدد",text:"Pick locator (التقاط المحدّد)"},{depth:2,id:"code-level-locator-debugging-تصحيح-المحددات-على-مستوى-الشيفرة",text:"Code-level locator debugging (تصحيح المحدّدات على مستوى الشيفرة)"},{depth:2,id:"watch-mode-وضع-المراقبة",text:"Watch mode (وضع المراقبة)"},{depth:2,id:"the-other-panels-اللوحات-الأخرى",text:"The other panels (اللوحات الأخرى)"},{depth:2,id:"when-to-use-what-متى-تستخدم-أيا-منها",text:"When to use what (متى تستخدم أيًّا منها)"},{depth:2,id:"connection-to-the-locator-hierarchy-الصلة-بالتسلسل-الهرمي-للمحددات",text:"Connection to the locator hierarchy (الصلة بالتسلسل الهرمي للمحدّدات)"},{depth:2,id:"things-to-remember-أشياء-تستحق-التذكر",text:"Things to remember (أشياء تستحق التذكّر)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],s=`<p>كتبتَ اختبارًا، واستخدمت <code>getByRole</code> كما يفعل شخص مسؤول، ثم فشل الاختبار برسالة «element not found». ماذا الآن؟ تُحدّق في الخطأ. تضيف <code>console.log</code>. تضيف ثلاثة أخرى. تُعيد تشغيل الاختبار. تُضيّق عينيك في مخرجات الطرفية وتحاول إعادة بناء الصفحة في ذهنك من جدار من HTML.</p>
<p>توقّف عن فعل ذلك. لدى Playwright مُشغّل اختبارات مرئي يتيح لك أن <em>ترى</em> الصفحة في كل خطوة من خطوات الاختبار. اسمه UI Mode (UI Mode)، وبعد أن تستخدمه مرة واحدة ستبدو لك حفريات <code>console.log</code> أشبه بشيء من العصور الوسطى.</p>
<p><img src="/arabic-cs-library/images/kinney/580bec99e735ddb4.webp" alt="واجهة Playwright"></p>
<h2 id="launching-ui-mode-تشغيل-وضع-واجهة-المستخدم"><bdi>Launching UI Mode </bdi>(تشغيل وضع واجهة المستخدم)</h2>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span> --ui
</code></pre>
<p>هذا كل شيء. يفتح Playwright نافذة متصفح تحمل <strong>test runner (مُشغّل الاختبارات)</strong> المرئي. تظهر ملفات اختباراتك في شريط جانبي على اليسار، منظّمة حسب الملف واسم الاختبار. انقر على اختبار لتشغيله. وانقر عليه مرة أخرى لإعادة تشغيله.</p>
<p>ويمكنك أيضًا حصره في ملف واحد إن كنت لا تريد أن تحدّق فيك مجموعة الاختبارات كاملة:</p>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span> tests/smoke.spec.ts --ui
</code></pre>
<h2 id="the-action-timeline-الخط-الزمني-للإجراءات"><bdi>The action timeline </bdi>(الخط الزمني للإجراءات)</h2>
<p>عندما يعمل اختبار في UI Mode، يظهر كل إجراء — <code>goto</code> و<code>click</code> و<code>fill</code> و<code>expect</code> — كخطوة في خط زمني على اليسار. انقر على أي خطوة فتظهر لقطة DOM <em>لتلك اللحظة بالذات</em> على اليمين. تبويب «قبل» وتبويب «بعد»، جنبًا إلى جنب.</p>
<p>هذا هو الشيء الذي يعوّض النموذج الذهني الذي كنت تحاول بناؤه من مخرجات <code>console.log</code>. فبدلًا من تخيّل شكل الصفحة لحظة فشل <strong>locator (المحدّد)</strong>، أنت تنظر إليه فعلًا. تستطيع أن ترى هل كان الزر موجودًا، وهل كان ظاهرًا، وهل كان يحمل <strong>accessible name (الاسم المتاح)</strong> الذي ظننته.</p>
<p>تبويبا «قبل/بعد» مفيدان على نحو خاص مع إجراءي <code>click</code> و<code>fill</code>: ترى شكل الصفحة قبيل التفاعل مباشرةً، ثم ما تغيّر نتيجةً له. وإن لم يتغيّر شيء، فذلك هو الخطأ الذي تبحث عنه.</p>
<h2 id="pick-locator-التقاط-المحدد"><bdi>Pick locator </bdi>(التقاط المحدّد)</h2>
<p>هذه هي الميزة القاتلة في هذه الدورة.</p>
<p><img src="/arabic-cs-library/images/kinney/bf5825154c845e55.webp" alt="لوحة الـ locator في واجهة Playwright"></p>
<p>انقر على زر «Pick locator» في شريط الأدوات، ثم مرّر المؤشر فوق أي عنصر في لقطة DOM. يقترح Playwright locatorًا لذلك العنصر، وهو يتبع التسلسل الهرمي نفسه من <a href="https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy"><strong>locators (المحدّدات)</strong> وتدرّج إمكانية الوصول</a>. الدور أولًا، ثم التسمية، ثم النص، ثم معرّف الاختبار، وCSS كملاذ أخير.</p>
<p>انقر على العنصر فيظهر الـ locator المقترح في ساحة تجريب أسفل اللوحة. يمكنك تعديله، وتُبرز الساحة في الوقت الحقيقي أي العناصر في الصفحة يطابقها الـ locator المعدّل. هل المطابقات كثيرة جدًا؟ ضيّق الاستعلام. هل المطابقات صفر؟ إذن أخطأت في الإملاء، أو أن العنصر لا يحمل accessible name الذي افترضته.</p>
<p>وحين ترضى عن الـ locator، انسخه إلى اختبارك. بلا تخمين، وبلا فحص DOM في تبويب متصفح منفصل، وبلا كتابة locator ثم تشغيل الاختبار لترى هل يجد شيئًا.</p>
<p>أما للوكلاء، فهذا هو سير العمل الذي تريد أن تستوعبه: إن لم تكن متأكدًا من الـ locator الذي تستخدمه، فلا تخمّن. افتح UI Mode، والتقط الـ locator بصريًا، ودع Playwright يخبرك بما ينجح.</p>
<h2 id="code-level-locator-debugging-تصحيح-المحددات-على-مستوى-الشيفرة"><bdi>Code-level locator debugging </bdi>(تصحيح المحدّدات على مستوى الشيفرة)</h2>
<p>يبقى UI Mode المحطة الأولى. لكن أحيانًا تكون بالفعل في تشغيل بنافذة مرئية وتحتاج فقط إلى دليل على أن الـ locator الخاص بك يشير إلى الشيء الذي تظنه. <a href="https://playwright.dev/docs/api/class-locator"><code>locator.highlight()</code></a> هو النسخة البرمجية من ذلك الفحص.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> saveButton = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Save draft&#x27;</span> });
<span class="hljs-keyword">await</span> saveButton.<span class="hljs-title function_">highlight</span>();
</code></pre>
<p>استخدمه عندما:</p>
<ul>
<li>يقول <strong>strict mode (الوضع الصارم)</strong> إن الـ locator يطابق عنصرين وتحتاج إلى رؤية أيهما</li>
<li>يظل locator مُصلَح أو مولَّد يهبط على البطاقة أو الزر الخطأ</li>
<li>تريد التأكد من أن locatorًا متسلسلًا محصور في المنطقة الصحيحة قبل أن تعيد كتابة الاختبار</li>
</ul>
<p>ثم احذفه. <code>highlight()</code> أداة مساعدة للتنقيح، وليس جزءًا مُودَعًا من مجموعة الاختبارات. فالتقاط الـ locator نفسه يعيش أصلًا داخل UI Mode، وهو مكانه الصحيح تمامًا.</p>
<h2 id="watch-mode-وضع-المراقبة"><bdi>Watch mode </bdi>(وضع المراقبة)</h2>
<p>أترى أيقونة العين بجوار كل اختبار في الشريط الجانبي؟ انقر عليها. الآن يُعاد تشغيل ذلك الاختبار تلقائيًا كلما تغيّر ملف المصدر. اكتب الاختبار، واحفظ، وشاهده يفشل. اكتب التنفيذ، واحفظ، وشاهده ينجح. أعد الهيكلة، واحفظ، وشاهده يبقى أخضر.</p>
<p>إنها حلقة الأحمر-الأخضر-إعادة الهيكلة دون مراسم التنقل بين النوافذ وإعادة التشغيل.</p>
<p>ويصبح UI Mode أكثر نفعًا بكثير حين تكبر مجموعة الاختبارات إلى حدّ تحتاج فيه إلى تنقيب لا إلى تنقيح فقط. يمكنك الترشيح حسب المشروع والوسم والحالة، وهذا هو الفرق بين «افتح المجموعة كلها» و«أرني اختبارات <code>@critical</code> الفاشلة التي تعمل على Firefox وحدها منذ أمس».</p>
<h2 id="the-other-panels-اللوحات-الأخرى"><bdi>The other panels </bdi>(اللوحات الأخرى)</h2>
<p>في أسفل UI Mode صفّ من التبويبات يمنحك زوايا نظر مختلفة إلى ما جرى أثناء الاختبار. جولة سريعة:</p>
<ul>
<li><strong>Source:</strong> يعرض شيفرة الاختبار مع إبراز سطر الإجراء الحالي. مفيد لتحديد موقعك حين تتنقّل في <strong>timeline (الخط الزمني)</strong>.</li>
<li><strong>Log:</strong> ما فعله Playwright فعليًا خلف الكواليس لكل إجراء — تمرير العنصر إلى مجال الرؤية، والانتظار حتى يصبح قابلًا للتنفيذ، وإعادة محاولة الـ locator. عندما يكون الاختبار بطيئًا ولا تعرف السبب، فالسجل هو من يخبرك عادةً.</li>
<li><strong>Errors:</strong> أين انكسر الاختبار ولماذا. <strong>stack trace (تتبّع المكدّس)</strong>، والقيم المتوقعة مقابل المستلمة، و<strong>accessibility tree (شجرة إمكانية الوصول)</strong> عند نقطة الفشل.</li>
<li><strong>Console:</strong> مخرجات طرفية المتصفح. إن سجّل التطبيق شيئًا، فهو هنا.</li>
<li><strong>Network:</strong> كل طلب HTTP أرسلته الصفحة أثناء الاختبار، مع التوقيت وشيفرات الحالة والحُمولات.</li>
</ul>
<p>لا تحتاج إلى حفظ هذه اللوحات. تحتاج فقط إلى معرفة أنها موجودة حتى تمدّ يدك إلى اللوحة الصحيحة حين تتعثّر.</p>
<h2 id="when-to-use-what-متى-تستخدم-أيا-منها"><bdi>When to use what </bdi>(متى تستخدم أيًّا منها)</h2>
<p>يمنحك Playwright ثلاثة أعلام للتنقيح المرئي، وهي ليست بدائل لبعضها:</p>
<ul>
<li><strong><code>--ui</code>:</strong> test runner المرئي الكامل. تفاعلي، وقابل للاستكشاف، وفيه التقاط الـ locator و<strong>watch mode (وضع المراقبة)</strong>. هذا هو الذي ستستخدمه أكثر من غيره.</li>
<li><strong><code>--headed</code>:</strong> يشغّل الاختبار في نافذة متصفح مرئية لتشاهد ما يحدث في الوقت الحقيقي، لكن بلا فاحص، وبلا خط زمني، وبلا التقاط locator. جيد لفحص سريع حين تريد فقط أن <em>ترى</em> التدفّق.</li>
<li><strong><code>--debug</code>:</strong> يفتح فاحص Playwright، وهو المُنقّح الأقدم القائم على التقدّم خطوة خطوة. تتقدّم بإجراء واحد كل مرة عبر زر «Step». مفيد للتنقيح الجراحي لتفاعل متقلّب واحد، لكنه أثقل من UI Mode في العمل اليومي.</li>
</ul>
<p>إن كنت تستكشف أو تكتب اختبارًا جديدًا، فاستخدم <code>--ui</code>. وإن كنت تشاهد اختبارًا يعمل لترى هل يبدو التدفّق سليمًا، فاستخدم <code>--headed</code>. وإن احتجت إلى التوقّف عند سطر بعينه وفحص الصفحة الحيّة، فاستخدم <code>--debug</code>.</p>
<p>وللحظات «توقّف هنا بالضبط»، أبقِ اثنتين من الواجهات البرمجية في جيبك:</p>
<ul>
<li><a href="https://playwright.dev/docs/api/class-page#page-pause"><code>page.pause()</code></a> يتوقّف فورًا عند موضع الاستدعاء ذاك</li>
<li><a href="https://playwright.dev/docs/api/class-debugger#debugger-request-pause"><code>browserContext.debugger.requestPause()</code></a> يتوقّف قبل إجراء Playwright <strong>التالي</strong></li>
</ul>
<p>والثانية مفيدة بشكل مفاجئ حين تريد التوقّف قبل النقرة أو التعبئة التالية دون إعادة كتابة التدفّق كله حول توقّف مُثبَّت في الشيفرة.</p>
<h2 id="connection-to-the-locator-hierarchy-الصلة-بالتسلسل-الهرمي-للمحددات"><bdi>Connection to the locator hierarchy </bdi>(الصلة بالتسلسل الهرمي للمحدّدات)</h2>
<p>أداة التقاط الـ locator لا تقترح <em>أي</em> locator، بل تقترح أفضل ما تستطيع، وفق ترتيب الأولوية نفسه من الدرس السابق. فإن مرّرت المؤشر فوق زر واقترح Playwright <code>getByRole('button', { name: 'Add book' })</code>، فذلك تأكيد من الأداة بأن إمكانية الوصول في المكوّن متينة.</p>
<p>وإن مرّرت المؤشر فوق زر واقترح Playwright بدلًا من ذلك <code>getByTestId('add-book-btn')</code>، فذلك إشارة. معناها أن الزر لا يحمل اسمًا متاحًا يستطيع Playwright مطابقته — وهي الإشارة نفسها التي وصفها درس الـ locators بأنها خطأ حقيقي. أداة التقاط الـ locator جعلت ذلك الخطأ مرئيًا دون أن تضطر إلى التفكير فيه.</p>
<p>ولهذا يهمّ UI Mode في الاختبار الذي يقوده وكيل على وجه الخصوص: فهو تأكيد بصري للتسلسل الهرمي للـ locators الذي تُضمّنه في تعليمات وكيلك. الأداة والقاعدة تتفقان.</p>
<h2 id="things-to-remember-أشياء-تستحق-التذكر"><bdi>Things to remember </bdi>(أشياء تستحق التذكّر)</h2>
<p>حين يفشل locator ولا تعرف السبب، فـ<code>--ui</code> أسرع من <code>console.log</code>. والتقاط الـ locator أسرع من قراءة DOM. وإن لم يكن الـ locator المقترح <code>getByRole</code>، فالمكوّن فيه مشكلة — لا الاختبار.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy">الـ locators وتدرّج إمكانية الوصول</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-codegen">توليد شيفرة Playwright</a></li>
<li><a href="https://playwright.dev/docs/test-ui-mode">UI Mode</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/configuring-playwright">تهيئة Playwright</a></li>
</ul>
`,l={book:e,chapter:t,chapterTitle:o,slug:n,title:i,headings:a,html:s};export{e as book,t as chapter,o as chapterTitle,l as default,a as headings,s as html,n as slug,i as title};
