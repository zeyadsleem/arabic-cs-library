const s="kinney",e="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="where-fixtures-actually-help",a="أين تساعد التجهيزات فعلًا",i=[{depth:2,id:"the-question-a-fixture-should-answer-السؤال-الذي-ينبغي-أن-تجيب-عنه-التجهيزة",text:"The question a fixture should answer (السؤال الذي ينبغي أن تجيب عنه التجهيزة)"},{depth:2,id:"actor-fixtures-تجهيزات-الفاعل",text:"Actor fixtures (تجهيزات الفاعل)"},{depth:2,id:"state-fixtures-تجهيزات-الحالة",text:"State fixtures (تجهيزات الحالة)"},{depth:2,id:"instrumentation-fixtures-تجهيزات-القياس",text:"Instrumentation fixtures (تجهيزات القياس)"},{depth:2,id:"environment-fixtures-تجهيزات-البيئة",text:"Environment fixtures (تجهيزات البيئة)"},{depth:2,id:"boundary-fixtures-تجهيزات-الحدود",text:"Boundary fixtures (تجهيزات الحدود)"},{depth:2,id:"things-that-should-stay-out-of-fixtures-أشياء-ينبغي-أن-تبقى-خارج-التجهيزات",text:"Things that should stay out of fixtures (أشياء ينبغي أن تبقى خارج التجهيزات)"},{depth:2,id:"a-practical-decision-tree-شجرة-قرار-عملية",text:"A practical decision tree (شجرة قرار عملية)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-thing-to-remember-الشيء-الذي-يجب-تذكره",text:"The thing to remember (الشيء الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],l=`<p>حين تتعلّم معظم الفرق <a href="https://playwright.dev/docs/test-fixtures"><code>test.extend</code></a>، تكون تعرف <em>كيف</em> تكتب <strong>fixture (التجهيزة)</strong>، وما زالت لا تعرف <em>أين</em> تستخدمها. وهكذا ينتهي بك الأمر بملف <strong>fixtures (التجهيزات)</strong> مليء بأسطر مفردة مُمجَّدة، وحالة غامضة، وثلاث دوال مساعدة مختلفة كلها تنتقل إلى الصفحة نفسها. لقد فعلت هذا. يبدو مرتبًا تمامًا إلى أن تبدأ المجموعة بالكذب عليك.</p>
<p>كان <a href="https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped">درس الـ fixtures</a> السابق عن النطاق والتفكيك. هذا الدرس عن الرائحة. تحديدًا: أي أنواع المشكلات تحلّها الـ fixture جيدًا في تطبيق حقيقي، وأي أنواع تحلّها بسوء، وكيف تتعرّف على الفرق قبل أن يتحوّل ملف تجهيزاتك إلى درج خردة.</p>
<h2 id="the-question-a-fixture-should-answer-السؤال-الذي-ينبغي-أن-تجيب-عنه-التجهيزة"><bdi>The question a fixture should answer </bdi>(السؤال الذي ينبغي أن تجيب عنه التجهيزة)</h2>
<p>الـ fixture الجيدة تجيب عن أحد أربعة أسئلة:</p>
<ul>
<li>من يجسّده هذا الاختبار؟</li>
<li>بأي حالة يبدأ التطبيق؟</li>
<li>أي رؤية إضافية يحتاجها الاختبار؟</li>
<li>أي بيئة يحتاج المتصفح أن يصدّقها؟</li>
</ul>
<p>إن لم يجب إعدادك عن أحد تلك الأسئلة، فالأرجح أنه ليس fixture. الأرجح أنه دالة مساعدة، أو طريقة <strong>page object (كائن صفحة)</strong>، أو سكربت زرع، أو مجرد سطر شيفرة ينبغي أن يبقى في الاختبار.</p>
<blockquote>
<p><strong>اختبار رائحة معقول</strong></p>
<p>إن ظل الاسم يظهر في توقيعات الاختبارات عبر ملفات متعددة، فقد يستحق ذلك الاسم أن يصبح fixture. وإن ظهر مرة واحدة فقط، فأبقِه محليًا.</p>
</blockquote>
<h2 id="actor-fixtures-تجهيزات-الفاعل"><bdi>Actor fixtures </bdi>(تجهيزات الفاعل)</h2>
<p>هذه أوضح فئة fixtures، وهي أيضًا الأسرع في دفع الإيجار. فكثيرًا ما تحتاج الاختبارات إلى التصرّف كـ<em>نوع</em> محدد من المستخدمين: قارئ مُوثَّق، أو عميل API إداري، أو سياق متصفح مجهول، أو عميل مميز مع أعلام ميزات مفعّلة.</p>
<p>هذه أرض الـ fixtures لأن الشيء المشترك ليس «الخطوات» بل <em>الهوية</em>. يفترض هذا المثال أنك اتبعت أصلًا مختبر <a href="https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication">المصادقة بحالة التخزين</a> ولديك ملف <code>user.json</code> على القرص — ونسخة Shelf الانطلاقية الجديدة لا تشحنه:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { test <span class="hljs-keyword">as</span> base } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;

<span class="hljs-keyword">type</span> <span class="hljs-title class_">ReaderFixtures</span> = {
  <span class="hljs-attr">authenticatedReaderPage</span>: <span class="hljs-keyword">import</span>(<span class="hljs-string">&#x27;@playwright/test&#x27;</span>).<span class="hljs-property">Page</span>;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> test = base.<span class="hljs-property">extend</span>&lt;<span class="hljs-title class_">ReaderFixtures</span>&gt;({
  <span class="hljs-attr">authenticatedReaderPage</span>: <span class="hljs-title function_">async</span> ({ browser }, use) =&gt; {
    <span class="hljs-keyword">const</span> context = <span class="hljs-keyword">await</span> browser.<span class="hljs-title function_">newContext</span>({
      <span class="hljs-attr">storageState</span>: <span class="hljs-string">&#x27;playwright/.authentication/user.json&#x27;</span>,
    });

    <span class="hljs-keyword">const</span> page = <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">newPage</span>();
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(page);
    <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">close</span>();
  },
});
</code></pre>
<p>الجزء المهم ليس أن الـ fixture تفتح صفحة. الجزء المهم أن الـ fixture تمنح الاختبار <em>متصفحًا على شكل قارئ</em>. وحين يظهر ذلك المفهوم في خمس أو ست مواصفات، تصبح الـ fixture أرخص من تكرار إعداد السياق في كل مكان.</p>
<p>وهنا أيضًا تتألّق fixtures <a href="https://playwright.dev/docs/api/class-apirequestcontext"><code>APIRequestContext</code></a>. فإن كان اختبارك يحتاج فاعلًا إداريًا على الجانب بينما يبقى المتصفح مسجّلًا كقارئ، فالـ fixture التي تسلّمك عميل API مُوثَّقًا هي أنظف نسخة من النمط. و<a href="https://stevekinney.com/courses/self-testing-ai-agents/api-request-context-beyond-storage-state">درس APIRequestContext</a> هو أساسًا هذه الفكرة ممطوطة إلى سير عمل كامل.</p>
<h2 id="state-fixtures-تجهيزات-الحالة"><bdi>State fixtures </bdi>(تجهيزات الحالة)</h2>
<p>توجد fixture الحالة لتجيب: <em>في أي عالم يبدأ هذا الاختبار؟</em> رف مزروع. سلة فارغة. حساب باشتراك منتهٍ. كتاب مُقيَّم أصلًا. علم ميزة مفعّل أصلًا.</p>
<p>هنا أرى أكبر قلّة استخدام. فالفرق تمدّ يدها إلى الـ fixtures حين تريد صفحة مُوثَّقة، لا حين تريد <strong>deterministic state (حالة حتمية)</strong>. وهذا مقلوب. فالمصادقة رفاهية. والحالة الحتمية بقاء.</p>
<p>أبسط نسخة كاملة تبدو هكذا:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { test <span class="hljs-keyword">as</span> base } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;

<span class="hljs-keyword">type</span> <span class="hljs-title class_">StateFixtures</span> = {
  <span class="hljs-attr">seededShelf</span>: <span class="hljs-built_in">void</span>;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> test = base.<span class="hljs-property">extend</span>&lt;<span class="hljs-title class_">StateFixtures</span>&gt;({
  <span class="hljs-attr">seededShelf</span>: <span class="hljs-title function_">async</span> ({ request }, use) =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">resetShelfContent</span>();
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>();
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">resetShelfContent</span>();
  },
});
</code></pre>
<p>الاختبار الذي يستهلكها لا يهمّه <em>كيف</em> زُرع الرف. يهمّه أن يبدأ الرف من مكان معروف، ويترك للاختبار التالي غرفة نظيفة خلفه. وهذا عقد fixture مثالي.</p>
<p>حيث تصبح هذه مفيدة بشكل خاص في تطبيق حقيقي:</p>
<ul>
<li>إعادة ضبط قاعدة البيانات قبل كل اختبار يغيّر حالة التطبيق</li>
<li>زرع حالة أعمال محددة، مثل قارئ كتبه متأخرة أو فريق له فاتورة فاشلة واحدة</li>
<li>تركيب أعلام ميزات أو إسنادات تجارب يقرأها التطبيق عند الإقلاع</li>
<li>تثبيت ساعة أو لغة ثابتة كي تتوقف التواريخ النسبية عن الانزياح بين التشغيلات</li>
<li>التحميل المسبق لبدائل اختبار لجهات خارجية، مثل نقطة نهاية webhook وهمية أو معالج تحليلات جاهز</li>
</ul>
<p>الخطأ الشائع أن تجعل الـ fixture محددة أكثر من اللازم. فـ<code>readerWithTwoUnreadBooksAndOneDraftReview</code> ليس تجريدًا قابلًا لإعادة الاستخدام. أما <code>seededReader</code> و<code>seededShelf</code> فالأرجح أنهما كذلك. ضع تفصيل النطاق في دالة الزرع المساعدة، لا في اسم fixture من سبع كلمات.</p>
<h2 id="instrumentation-fixtures-تجهيزات-القياس"><bdi>Instrumentation fixtures </bdi>(تجهيزات القياس)</h2>
<p>بعض الـ fixtures موجودة لأن الاختبار يحتاج <em>رؤية</em> أكثر، لا إعدادًا أكثر. وfixture <code>page</code> المتجاوَزة في <a href="https://github.com/stevekinney/shelf-life">Shelf</a> هي المثال الذي أعود إليه لأنها مملّة بالطريقة الصحيحة تمامًا: فهي تمرّر أخطاء وحدة تحكّم المتصفح وطلبات الشبكة الفاشلة كي يراها المشغّل وتقرير HTML وملف تشخيص الفشل جميعًا.</p>
<p>ذلك النمط يتوسّع أفضل مما يظن الناس.</p>
<p>من fixtures القياس المفيدة:</p>
<ul>
<li><code>page</code> مغلّفة تمرّر خرج <code>console.error</code> إلى stderr</li>
<li><code>page</code> أو <code>context</code> مغلّفة تسجّل الطلبات الفاشلة مع الطريقة وURL ونص الخطأ</li>
<li>fixture <code>request</code> تسجّل نداءات API الرئيسية من أجل ملفات تشخيص الفشل</li>
<li>fixture صفحة تركّب مراقبات خاصة بالاختبار لعلامات الأداء أو أخطاء جانب العميل</li>
<li>fixture ترفق عناصر إضافية بـ<code>testInfo</code>، مثل حالة التطبيق المسلسلة عند الفشل</li>
</ul>
<p>هذا من استخداماتي المفضلة للتجهيزات لأنه ينقل التشخيص خارج جسم الاختبار. فتبقى المواصفة تتحدث عن السلوك. وتجعل الـ fixture العناصر أفضل بهدوء.</p>
<p><a href="https://playwright.dev/docs/api/class-testinfo">واجهة TestInfo</a> هي السبب في أن هذه الفئة أقوى من «سجّل أشياء أكثر».</p>
<ul>
<li><code>testInfo.outputPath()</code> يمنحك موقع ملف مؤقت آمنًا لكل اختبار</li>
<li><code>testInfo.snapshotPath()</code> يحلّ المكان الذي ينبغي أن تعيش فيه لقطة</li>
<li><code>testInfo.attach()</code> ينسخ الملفات إلى عنصر مرئي للمبلّغ</li>
<li><code>testInfo.retry</code> يخبرك بأي محاولة أنت الآن</li>
<li><code>testInfo.setTimeout()</code> يتيح للاختبار الجاري شراء وقت إضافي عن قصد</li>
</ul>
<p>هذا بالضبط نوع الأشياء التي تنتمي إلى الـ fixtures لا إلى جسم الاختبار. إن أردت التسجيل الإضافي المكلف عند <strong>retry (إعادة المحاولة)</strong> فقط، فـ<code>testInfo.retry</code> هو المفتاح. وإن احتاجت دالة إعداد مساعدة وقتًا أطول لأنها تُقلع خدمة محلية، فـ<code>testInfo.setTimeout()</code> هو المكان الصادق لقول ذلك. وإن أردت ملف JSON لحالة التطبيق مُفرَّغًا عند الفشل، فـ<code>outputPath()</code> مع <code>attach()</code> هو الشكل.</p>
<h2 id="environment-fixtures-تجهيزات-البيئة"><bdi>Environment fixtures </bdi>(تجهيزات البيئة)</h2>
<p>أحيانًا لا يحاول الاختبار تغيير حالة التطبيق على الخادم إطلاقًا. بل يحاول تغيير ما <em>يصدّقه المتصفح</em>. منطقة زمنية مختلفة. أذونات مختلفة. دعم الحافظة. حركة مقلّلة. اتصال مقابل عدم اتصال. واجهات API تجريبية لا يدعمها المتصفح مباشرة.</p>
<p>ذلك الإعداد ينتمي أيضًا إلى الـ fixtures حين يكون مشتركًا وقابلًا للتكرار:</p>
<pre><code class="language-typescript"><span class="hljs-attr">mobileReaderContext</span>: <span class="hljs-title function_">async</span> ({ browser }, use) =&gt; {
  <span class="hljs-keyword">const</span> context = <span class="hljs-keyword">await</span> browser.<span class="hljs-title function_">newContext</span>({
    <span class="hljs-attr">viewport</span>: { <span class="hljs-attr">width</span>: <span class="hljs-number">390</span>, <span class="hljs-attr">height</span>: <span class="hljs-number">844</span> },
    <span class="hljs-attr">colorScheme</span>: <span class="hljs-string">&#x27;light&#x27;</span>,
    <span class="hljs-attr">timezoneId</span>: <span class="hljs-string">&#x27;America/Denver&#x27;</span>,
  });

  <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">grantPermissions</span>([<span class="hljs-string">&#x27;clipboard-read&#x27;</span>, <span class="hljs-string">&#x27;clipboard-write&#x27;</span>]);
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(context);
  <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">close</span>();
},
</code></pre>
<p>النموذج الذهني هنا بسيط: إن كان سياق المتصفح يحتاج إلى تشكيل بطريقة معينة قبل إقلاع التطبيق، فذلك التشكيل مرشح جيد لـfixture.</p>
<p>يتعمّق درس <a href="https://stevekinney.com/courses/self-testing-ai-agents/mocking-browser-apis"><strong>mocking (المحاكاة)</strong> واجهات API في المتصفح</a> الجديد في الواجهات التي لا يصمّمها Playwright مباشرة. والنسخة القصيرة أن الـ fixtures بيت جيد لـ<a href="https://playwright.dev/docs/api/class-browsercontext#browser-context-add-init-script"><code>browserContext.addInitScript()</code></a> وإعداد الأذونات لأن كليهما يحتاج إلى الحدوث <em>قبل</em> الملاحة.</p>
<h2 id="boundary-fixtures-تجهيزات-الحدود"><bdi>Boundary fixtures </bdi>(تجهيزات الحدود)</h2>
<p>تجلس هذه الفئة تمامًا عند <strong>seam (الدرز)</strong> بين تطبيقك وشيء خارجه: API، أو مزوّد مصادقة، أو عامل خلفي، أو بوابة دفع، أو فهرس بحث. ولا تريد fixture هنا دائمًا. لكن حين يظهر الـ seam نفسه في كثير من الاختبارات، تستطيع fixture أن تمنع المجموعة من التمدّد جانبيًا.</p>
<p>أمثلة:</p>
<ul>
<li>عميل API إداري مُوثَّق يزرع الحالة عبر HTTP بدلًا من نقرات الواجهة</li>
<li>fixture mocking مسارات تحظر طلبات التحليلات أو الصور لكل اختبار في ملف</li>
<li>fixture توجّه التطبيق إلى خادم بريد وهمي محلي أو مستقبل webhook</li>
<li>fixture تُقلع سياق متصفح بجلسة مصادقة ملتقطة</li>
</ul>
<p>هنا يبدأ التركيب بالشعور بالقوة. fixture تمنحك المتصفح المُوثَّق. وأخرى تمنحك حالة الواجهة الخلفية المزروعة. وثالثة تضيف التشخيص. وجسم الاختبار يطلب فقط العالم الذي يحتاجه ثم يمضي في شأنه.</p>
<h2 id="things-that-should-stay-out-of-fixtures-أشياء-ينبغي-أن-تبقى-خارج-التجهيزات"><bdi>Things that should stay out of fixtures </bdi>(أشياء ينبغي أن تبقى خارج التجهيزات)</h2>
<p>والآن الجزء الممتع: الأشياء التي يظل الناس يحاولون تهريبها إلى <code>fixtures.ts</code>.</p>
<p>لا تصنع fixture من أجل:</p>
<ul>
<li>ملاحة لمرة واحدة مثل <code>page.goto('/settings')</code></li>
<li>تأكيدات مثل «افتح الصفحة وتحقق من ظهور العنوان»</li>
<li>ثوابت صغيرة يستخدمها ملف اختبار واحد</li>
<li>بواني بيانات خالصة لا تحتاج دورة حياة Playwright أو تفكيكًا</li>
<li>دوال منطق أعمال مساعدة تستطيع العمل تمامًا خارج مشغّل الاختبارات</li>
<li>طرق كائنات الصفحة متنكّرة في أزياء بنية تحتية مزيفة</li>
</ul>
<p>إن كانت الشيفرة مجرد خطوات، فأبقِها خطوات. فالـ fixtures ليست «شيفرة مشتركة». الـ fixtures شيفرة مشتركة تحتاج رسم <strong>dependencies (التبعيات)</strong> ودورة حياة التفكيك في Playwright. وهذه مجموعة أصغر بكثير.</p>
<h2 id="a-practical-decision-tree-شجرة-قرار-عملية"><bdi>A practical decision tree </bdi>(شجرة قرار عملية)</h2>
<p>حين أتردّد، هذا هو التسلسل الذي أستخدمه:</p>
<ol>
<li>هل يظهر هذا الإعداد في اختبارات أو ملفات متعددة؟</li>
<li>هل يحتاج إلى العمل قبل أن يبدأ جسم الاختبار؟</li>
<li>هل يحتاج إلى تفكيك بعد انتهاء جسم الاختبار؟</li>
<li>هل ينتج شيئًا سيطلبه الاختبار <em>بالاسم</em>؟</li>
</ol>
<p>إن كان الجواب نعم على طول الطريق، فالأرجح أني أريد fixture.</p>
<p>إن انكسر الجواب عند الخطوة 1، فهي شيفرة مساعدة محلية.</p>
<p>إن انكسر الجواب عند الخطوة 3، فقد تبقى دالة مساعدة أو سكربت زرع بدلًا من fixture.</p>
<p>إن انكسر الجواب عند الخطوة 4، فالأرجح أني أحاول إخفاء سلوك بدلًا من كشف تبعية مفيدة.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## Choosing fixtures</span>

<span class="hljs-bullet">-</span> Use a fixture when the shared concern is actor identity, deterministic
  starting state, browser environment, or diagnostics instrumentation.
<span class="hljs-bullet">-</span> Name fixtures after what they provide (<span class="hljs-code">\`seededShelf\`</span>, <span class="hljs-code">\`adminRequest\`</span>,
  <span class="hljs-code">\`authenticatedReaderPage\`</span>), not after the implementation steps.
<span class="hljs-bullet">-</span> If the setup is used once, keep it in the test or move it to a helper.
<span class="hljs-bullet">-</span> If the setup mutates state, the fixture owns teardown after <span class="hljs-code">\`await use(...)\`</span>.
<span class="hljs-bullet">-</span> Prefer composing two small fixtures over building one giant fixture that
  hides half the test&#x27;s world behind a vague name.
<span class="hljs-bullet">-</span> When a fixture exists for diagnostics, use <span class="hljs-code">\`testInfo\`</span> on purpose:
  <span class="hljs-code">\`outputPath\`</span>, <span class="hljs-code">\`snapshotPath\`</span>, <span class="hljs-code">\`attach\`</span>, <span class="hljs-code">\`retry\`</span>, and <span class="hljs-code">\`setTimeout\`</span>
  are the tools, not ad-hoc temp-file math.
</code></pre>
<h2 id="the-thing-to-remember-الشيء-الذي-يجب-تذكره"><bdi>The thing to remember </bdi>(الشيء الذي يجب تذكّره)</h2>
<p>الـ fixtures ليست المكان الذي تذهب إليه الشيفرة المشتركة. الـ fixtures هي المكان الذي تذهب إليه <em>dependencies الاختبار</em> المشتركة. الفاعل، والحالة، والبيئة، والتشخيص. تلك هي الدلاء الأربع. ابقَ داخلها تجعل الـ fixtures المجموعة أصغر وأوضح وأكثر حتمية. وتِه خارجها فتحصل على مقبرة دوال مساعدة بأخطاء تفكيك.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped">الـ fixtures: على مستوى العامل، وعلى مستوى الاختبار، والفخّ بينهما</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/api-request-context-beyond-storage-state">APIRequestContext: ما بعد حالة التخزين</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation">الحالة الحتمية وعزل الاختبار</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/mocking-browser-apis">mocking واجهات API في المتصفح</a></li>
</ul>
`,p={book:s,chapter:e,chapterTitle:t,slug:n,title:a,headings:i,html:l};export{s as book,e as chapter,t as chapterTitle,p as default,i as headings,l as html,n as slug,a as title};
