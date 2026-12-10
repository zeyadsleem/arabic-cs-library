const e="kinney",t="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",a="playwright-trace-viewer",i="عارض تتبّع Playwright",r=[{depth:2,id:"record-traces-on-purpose-سجل-التتبعات-بقصد",text:"Record traces on purpose (سجّل التتبّعات بقصد)"},{depth:2,id:"open-traces-the-quick-way-افتح-التتبعات-بالطريقة-السريعة",text:"Open traces the quick way (افتح التتبّعات بالطريقة السريعة)"},{depth:3,id:"opening-from-the-html-report-الفتح-من-تقرير-html",text:"Opening from the HTML report (الفتح من تقرير HTML)"},{depth:3,id:"opening-remote-traces-directly-فتح-التتبعات-البعيدة-مباشرة",text:"Opening remote traces directly (فتح التتبّعات البعيدة مباشرةً)"},{depth:2,id:"use-the-timeline-as-a-filter-not-decoration-استخدم-الخط-الزمني-كمرشح-لا-كزينة",text:"Use the timeline as a filter, not decoration (استخدم الخط الزمني كمرشّح، لا كزينة)"},{depth:2,id:"know-what-each-tab-is-good-at-اعرف-ما-يجيده-كل-تبويب",text:"Know what each tab is good at (اعرف ما يجيده كل تبويب)"},{depth:3,id:"actions-الإجراءات",text:"Actions (الإجراءات)"},{depth:3,id:"snapshots-اللقطات",text:"Snapshots (اللقطات)"},{depth:3,id:"source-وcall",text:"Source وCall"},{depth:3,id:"log-السجل",text:"Log (السجل)"},{depth:3,id:"console-وnetwork",text:"Console وNetwork"},{depth:3,id:"metadata-وattachments",text:"Metadata وAttachments"},{depth:2,id:"a-good-workflow-for-a-ci-failure-سير-العمل-الجيد-لفشل-ci",text:"A good workflow for a CI failure (سير العمل الجيد لفشل CI)"},{depth:2,id:"the-gotchas-المزالق",text:"The gotchas (المزالق)"},{depth:3,id:"recording-everything-forever-تسجيل-كل-شيء-إلى-الأبد",text:"Recording everything forever (تسجيل كل شيء إلى الأبد)"},{depth:3,id:"forgetting-the-trace-starts-with-the-traced-context-نسيان-أن-التتبع-يبدأ-مع-السياق-المتتبع",text:"Forgetting the trace starts with the traced context (نسيان أن التتبّع يبدأ مع السياق المتتبَّع)"},{depth:3,id:"confusing-a-noisy-server-with-a-noisy-trace-الخلط-بين-الخادم-مليء-بالضجيج-والتتبع-مليء-بالضجيج",text:"Confusing a noisy server with a noisy trace (الخلط بين «الخادم مليء بالضجيج» و«التتبّع مليء بالضجيج»)"},{depth:3,id:"treating-the-viewer-as-a-substitute-for-triage-معاملة-العارض-كبديل-عن-التصنيف",text:"Treating the viewer as a substitute for triage (معاملة العارض كبديل عن التصنيف)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-thing-to-remember-الشيء-الذي-يجب-تذكره",text:"The thing to remember (الشيء الذي يجب تذكّره)"},{depth:2,id:"further-reading-قراءة-إضافية",text:"Further reading (قراءة إضافية)"}],s=`<p><strong>viewer (العارض)</strong> التتبّع واحد من أفضل أدوات تصحيح الأخطاء في منظومة الواجهة الأمامية كلها، وكثير من الفرق ما زال يستخدمه كمجلد لقطات شاشة. يفتحون <code>trace.zip</code>، وينقرون هنا وهناك حتى يشعروا بأنهم صاروا أذكى قليلًا، ثم يذهبون لترقيع الاختبار. هذا ليس سير عمل. هذا طقس.</p>
<p><a href="https://playwright.dev/docs/trace-viewer">وثائق viewer تتبّع Playwright</a> متينة، والـ viewer فعلًا يمنحك كل ما تحتاجه تقريبًا: <strong>timeline (الخط الزمني)</strong> للأفعال، ولقطات DOM، وشريط اللقطات، ومواقع الشيفرة، والسجلات، ومخرجات الطرفية، وحركة الشبكة، والبيانات الوصفية، والمرفقات. والحيلة أن تتعلّم ما هو جيد فيه فتتوقّف عن معاملته كفيديو وتبدأ معاملته كدليل.</p>
<p>والدرس التالي <a href="https://stevekinney.com/courses/self-testing-ai-agents/reading-a-trace">قراءة تتبّع</a> عن التشخيص. أما هذا الدرس فعن تشغيل الأداة نفسها: كيف تسجّل التتبّعات بتمييز، وتفتحها محليًا أو من CI، وتستخدم ميزات الـ viewer التي توفّر أكثر وقت.</p>
<h2 id="record-traces-on-purpose-سجل-التتبعات-بقصد"><bdi>Record traces on purpose </bdi>(سجّل التتبّعات بقصد)</h2>
<p>معظم الفرق إما تسجّل قليلًا جدًا أو كثيرًا جدًا.</p>
<p>نسخة التطوير المحلي بسيطة:</p>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span> --trace on
</code></pre>
<p>ذلك يسجّل تتبّعات لكل اختبار في التشغيل. وهو رائع حين تصحّح شيئًا واحدًا بنشاط. وهو سيئ كخيار افتراضي دائم لأن تسجيل التتبّع ليس مجانيًا.</p>
<p>وللـCI، توصي الوثائق الرسمية بشيء أدقّ:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { defineConfig } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">defineConfig</span>({
  <span class="hljs-attr">retries</span>: <span class="hljs-number">1</span>,
  <span class="hljs-attr">use</span>: {
    <span class="hljs-attr">trace</span>: <span class="hljs-string">&#x27;on-first-retry&#x27;</span>,
  },
});
</code></pre>
<p>ذلك الإعداد ذكي للسبب الذي تظنّه بالضبط: الاختبارات الناجحة تبقى رخيصة، والاختبارات الفاشلة تحصل على تتبّع عند إعادة المحاولة حين تحتاج الأثر فعلًا. وإن كنت لا تستخدم إعادة المحاولات، فـ<code>trace: 'retain-on-failure'</code> هو الافتراضي التالي الأفضل. إنه أثقل، لكنه ما زال معقولًا.</p>
<p>والخيارات الجديرة بالتذكّر:</p>
<ul>
<li><code>'on-first-retry'</code>: افتراضي في CI</li>
<li><code>'retain-on-failure'</code>: جيد حين تريد تتبّعات لكل فشل دون تفعيل إعادة المحاولات</li>
<li><code>'retain-on-failure-and-retries'</code>: ممتاز حين تطارد تذبذبًا بنشاط وتريد محاولات الفشل والمحاولات التي نجحت في النهاية كليهما للمقارنة</li>
<li><code>'on'</code>: مفيد أثناء التصحيح المحلي، وليس افتراضيًا دائمًا جيدًا</li>
<li><code>'off'</code>: الإعداد الذي تنساه حتى اليوم الذي تحتاج فيه التتبّع فعلًا</li>
</ul>
<p>والوثائق صريحة أيضًا بشأن المقايضة: تسجيل كل شيء ثقيل على الأداء. عامل <code>trace: 'on'</code> كوضع تصحيح أخطاء، لا كفضيلة أخلاقية.</p>
<p>وإن كنت تستخدم <a href="https://playwright.dev/docs/test-intro">مشغّل اختبارات Playwright</a>، ففضّل خيار <code>trace</code> على مستوى التهيئة. وإن كنت تستخدم Playwright كمكتبة، فاستخدم <a href="https://playwright.dev/docs/api/class-tracing"><code>browserContext.tracing</code></a>.</p>
<h2 id="open-traces-the-quick-way-افتح-التتبعات-بالطريقة-السريعة"><bdi>Open traces the quick way </bdi>(افتح التتبّعات بالطريقة السريعة)</h2>
<p>الأمر المحلي هو الذي يعرفه الجميع:</p>
<pre><code class="language-bash">npx playwright show-trace path/to/trace.zip
</code></pre>
<p>وسيرا العمل اللذان ينساهما الناس هما الأهمّ في الفرق.</p>
<h3 id="opening-from-the-html-report-الفتح-من-تقرير-html"><bdi>Opening from the HTML report </bdi>(الفتح من تقرير HTML)</h3>
<p>إن كان تقرير Playwright موجودًا عندك على القرص، فاستخدم:</p>
<pre><code class="language-bash">npx playwright show-report
</code></pre>
<p>كل اختبار فاشل في تقرير HTML له رابط إلى تتبّعه. وهذا عادةً أسرع مدخل محلي لأن التقرير يجمع أصلًا الفشل، وتتبّع المكدّس، والمرفقات، والتتبّع في مكان واحد.</p>
<h3 id="opening-remote-traces-directly-فتح-التتبعات-البعيدة-مباشرة"><bdi>Opening remote traces directly </bdi>(فتح التتبّعات البعيدة مباشرةً)</h3>
<p>الوثائق الرسمية تنبّه إلى هذا، وهو نافع بشكل مفاجئ:</p>
<pre><code class="language-bash">npx playwright show-trace https://example.com/trace.zip
</code></pre>
<p>فإن كان CI يرفع آثار <code>trace.zip</code> إلى مخزن متاح، تستطيع القفز مباشرةً من إشعار الفشل إلى viewer التتبّع دون تنزيل أي شيء وفكّه يدويًا أولًا.</p>
<p>وهناك أيضًا <a href="https://trace.playwright.dev/"><code>trace.playwright.dev</code></a>، الـ viewer المستضاف بشكل ثابت. يمكنك سحب ملفّ تتبّع وإفلاته فيه، أو توجيهه إلى رابط بعيد بوسيط استعلام:</p>
<pre><code>https://trace.playwright.dev/?trace=https://example.com/trace.zip
</code></pre>
<p>والوثائق تذكر تفصيلين مهمين:</p>
<ul>
<li>يحمّل الـ viewer التتبّع كله في متصفّحك</li>
<li>قواعد المصادر المتقاطعة ما زالت تنطبق على الروابط البعيدة</li>
</ul>
<p>وهذه النقطة الثانية تفسّر كثيرًا من الالتباس حول «يعمل محليًا، والتتبّع البعيد لا يُحمَّل». فالـ viewer سليم. ومضيف آثارك هو الذي يحجب الوصول عبر المصادر المتقاطعة.</p>
<h2 id="use-the-timeline-as-a-filter-not-decoration-استخدم-الخط-الزمني-كمرشح-لا-كزينة"><bdi>Use the timeline as a filter, not decoration </bdi>(استخدم الخط الزمني كمرشّح، لا كزينة)</h2>
<p>شريط اللقطات العلوي والـ timeline ليسا موجودين لينظرا جيدين فحسب. إنهما أسرع طريق لتضييق فضاء المشكلة.</p>
<p>سير العمل الذي أستخدمه:</p>
<ol>
<li>اعثر على الفعل الطويل.</li>
<li>انقر عليه نقرًا مزدوجًا.</li>
<li>دع الـ viewer يرشّح كل شيء آخر إلى ذلك النطاق الزمني.</li>
</ol>
<p>حين تنقر فعلًا نقرًا مزدوجًا، يضيّق الـ viewer السجلات المرئية ومخرجات الطرفية وطلبات الشبكة إلى نافذة ذلك الفعل. وهذا أمر ضخم. فبدون الترشيح، يبدو اختبار مليء بالضجيج كعشر مشكلات غير مترابطة. ومع الترشيح، يبدو عادةً كمشكلة واحدة.</p>
<p>والأمر نفسه ينطبق على شريط تمرير الـ timeline. اسحب نطاقًا فيرشّح الـ viewer الطرفية والشبكة إلى الأفعال المحدّدة فقط. هذه واحدة من تلك الميزات التي تحوّل فشلًا فوضويًا إلى شيء تستطيع التفكير فيه فعلًا.</p>
<h2 id="know-what-each-tab-is-good-at-اعرف-ما-يجيده-كل-تبويب"><bdi>Know what each tab is good at </bdi>(اعرف ما يجيده كل تبويب)</h2>
<p>لـviewer التتبّع تبويبات أكثر مما يستخدمه معظم الناس بنشاط. والنموذج الذهني المفيد ليس «احفظ كل التبويبات». إنه «اعرف أي سؤال يجيب عنه كل تبويب».</p>
<h3 id="actions-الإجراءات"><bdi>Actions </bdi>(الإجراءات) <span class="content-anchor" id="actions"></span></h3>
<p>هذا جدول محتوياتك. يخبرك بما حاول Playwright فعله، وبأي محدِّد استخدم، وكم استغرق. فإن بدت قائمة الأفعال خطأً، فالاختبار <em>خطأ</em> على الأرجح.</p>
<h3 id="snapshots-اللقطات"><bdi>Snapshots </bdi>(اللقطات) <span class="content-anchor" id="snapshots"></span></h3>
<p>هنا تجيب عن «كيف بدت الصفحة قبل الفعل وأثناءه وبعده؟». والوثائق الرسمية تذكر ثلاث لحظات للقطة: Before وAction وAfter. ولقطة Action أنفع بشكل خاص حين تصحّح هدف نقرة، لأنها تُظهر العقدة بالضبط وموضع النقر.</p>
<h3 id="source-وcall">Source وCall</h3>
<p>هذان التبويبان يجيبان عن «أين في الاختبار حدث هذا؟» و«ماذا ظنّ Playwright أنه يفعله؟». وأستخدمهما معًا باستمرار. فـSource يعطيني السطر. وCall يعطيني المحدِّد، وتفاصيل الوضع الصارم، والمفاتيح المضغوطة، والتوقيت.</p>
<h3 id="log-السجل"><bdi>Log </bdi>(السجل) <span class="content-anchor" id="log"></span></h3>
<p>هذا تبويب «على ماذا كان Playwright ينتظر؟». فإن بدت النقرة فورية في رأسك واستغرقت أربع ثوانٍ في التتبّع، فالسجل يوضّح عادةً هل كان Playwright ينتظر الظهور، أو الاستقرار، أو حالة التمكين، أو خطوة تمرير إلى الرؤية أولًا.</p>
<h3 id="console-وnetwork">Console وNetwork</h3>
<p>هذان التبويبان هما ما يجعل الـ viewer أكثر من إعادة عرض جميلة. مخرجات طرفية المتصفّح، ومخرجات طرفية جانب الاختبار، وتوقيت الطلبات، والترويسات، وأجسام الطلبات، وأجسام الاستجابات. ومعظم حالات الفشل الحقيقية تكفّ عن كونها غامضة بمجرد أن تصفّ هذين التبويبين أمام الـ timeline للأفعال.</p>
<h3 id="metadata-وattachments">Metadata وAttachments</h3>
<p>البيانات الوصفية مُقلَّل من قدرها. فالمتصفّح، ومنفذ العرض، والمدة، وغيرها من حقائق مستوى التشغيل، تهمّ أكثر مما يعترف به الناس، خصوصًا حين تدخل المشاريع أو التشغيلات عبر المتصفّحات في الصورة.</p>
<p>والمرفقات تهمّ في أي وقت ينتج فيه الاختبار آثارًا إضافية. والوثائق الرسمية تذكر فروق لقطات الشاشة هنا، وهو مثال جيد: actual وexpected وdiff، كلها في مكان واحد.</p>
<h2 id="a-good-workflow-for-a-ci-failure-سير-العمل-الجيد-لفشل-ci"><bdi>A good workflow for a CI failure </bdi>(سير العمل الجيد لفشل CI)</h2>
<p>حين يفشل اختبار في CI، هذا هو التسلسل الذي أثق به:</p>
<ol>
<li>اقرأ ملخّص الفشل في تقرير HTML أو في ملفّ الفشل.</li>
<li>افتح التتبّع من ذلك الفشل.</li>
<li>استخدم قائمة الأفعال للعثور على الخطوة البطيئة أو الفاشلة.</li>
<li>رشّح الـ viewer إلى نطاق ذلك الفعل.</li>
<li>قارن اللقطات، ثم افحص الطرفية والشبكة.</li>
<li>بعد ذلك فقط قرّر هل الإصلاح في الاختبار، أم في التطبيق، أم في التهيئة، أم في البيئة.</li>
</ol>
<p>وهذا الترتيب مهم لأنه يمنعك من الشرود الذهني. فviewer التتبّع يكون في أفضل حالاته حين يضيّق الاحتمالات.</p>
<h2 id="the-gotchas-المزالق"><bdi>The gotchas </bdi>(المزالق)</h2>
<h3 id="recording-everything-forever-تسجيل-كل-شيء-إلى-الأبد"><bdi>Recording everything forever </bdi>(تسجيل كل شيء إلى الأبد)</h3>
<p><code>trace: 'on'</code> في كل مكان يبدو آمنًا حتى ينفجر مخزن الآثار ويتباطأ المجموعة. إنه رائع للتصحيح النشط. وهو عادةً الافتراضي الدائم الخطأ في CI.</p>
<h3 id="forgetting-the-trace-starts-with-the-traced-context-نسيان-أن-التتبع-يبدأ-مع-السياق-المتتبع"><bdi>Forgetting the trace starts with the traced context </bdi>(نسيان أن التتبّع يبدأ مع السياق المتتبَّع)</h3>
<p>إن كنت تستخدم واجهة المكتبة، فعلى التتبّع أن يبدأ قبل التنقّل المهم. فبدؤه بعد أن تكون الصفحة قد حُمّلت أصلًا كبدء تسجيل شاشة بعد أن يكون الخلل قد حدث أصلًا.</p>
<h3 id="confusing-a-noisy-server-with-a-noisy-trace-الخلط-بين-الخادم-مليء-بالضجيج-والتتبع-مليء-بالضجيج"><bdi>Confusing a noisy server with a noisy trace </bdi>(الخلط بين «الخادم مليء بالضجيج» و«التتبّع مليء بالضجيج»)</h3>
<p>تتبّع فيه عشرون طلبًا ليس معلومة كثيرة جدًا. إنه الواقع. استخدم ترشيح الأفعال أولًا. فأدوات الترشيح هي ما يحوّل الحجم إلى إشارة.</p>
<h3 id="treating-the-viewer-as-a-substitute-for-triage-معاملة-العارض-كبديل-عن-التصنيف"><bdi>Treating the viewer as a substitute for triage </bdi>(معاملة العارض كبديل عن التصنيف)</h3>
<p>الـ viewer يُظهر لك الدليل. ولا يسمّي لك فئة الفشل. وهذا هو الجسر إلى الدرس التالي: فحين تعرف أين يسكن الدليل، ما زلت تحتاج إلى تصنيف الخلل تصنيفًا صحيحًا.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## Trace viewer</span>

<span class="hljs-bullet">-</span> Record traces intentionally: <span class="hljs-code">\`on-first-retry\`</span> in CI, <span class="hljs-code">\`retain-on-failure\`</span>
  when retries are off, <span class="hljs-code">\`retain-on-failure-and-retries\`</span> when you need flake
  forensics, and <span class="hljs-code">\`on\`</span> only while actively debugging.
<span class="hljs-bullet">-</span> Open the trace from the failing report first, then filter to the slow or
  failing action before reading console or network noise.
<span class="hljs-bullet">-</span> Use the trace viewer to gather evidence, not to justify a guess.
<span class="hljs-bullet">-</span> If the trace is remote, try <span class="hljs-code">\`show-trace &lt;url&gt;\`</span> or <span class="hljs-code">\`trace.playwright.dev\`</span>
  before manually downloading artifacts.
</code></pre>
<h2 id="the-thing-to-remember-الشيء-الذي-يجب-تذكره"><bdi>The thing to remember </bdi>(الشيء الذي يجب تذكّره)</h2>
<p>viewer التتبّع ليس زينة تصحيح أخطاء «من الجيد وجودها». إنه أسرع طريق لتحويل اختبار فاشل إلى تحقيق محدود النطاق. سجّل التتبّعات عن قصد، وافتحها من تقرير الفشل، ورشّح بشراسة، ودع الـ viewer يضيّق القصة قبل أن تمسّ الشيفرة.</p>
<h2 id="further-reading-قراءة-إضافية"><bdi>Further reading </bdi>(قراءة إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/reading-a-trace">قراءة تتبّع</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفات الفشل: ما يحتاجه الوكلاء فعلًا من بناء أحمر</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/flaky-test-triage">فرز الاختبارات المتذبذبة: حين تخدعك إعادة المحاولات</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-ui-mode">وضع واجهة Playwright</a></li>
</ul>
`,o={book:e,chapter:t,chapterTitle:n,slug:a,title:i,headings:r,html:s};export{e as book,t as chapter,n as chapterTitle,o as default,r as headings,s as html,a as slug,i as title};
