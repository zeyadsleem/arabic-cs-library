const e="kinney",s="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="flaky-test-triage",a="فرز الاختبارات المتذبذبة: حين تخدعك إعادة المحاولات",i=[{depth:2,id:"four-causes-of-flakiness-not-one-أربعة-أسباب-للتذبذب-لا-سبب-واحد",text:"Four causes of flakiness, not one (أربعة أسباب للتذبذب، لا سبب واحد)"},{depth:3,id:"1-a-timing-race-1-سباق-التوقيت",text:"1. A timing race (1. سباق التوقيت)"},{depth:3,id:"2-shared-state-leaking-2-تسريب-الحالة-المشتركة",text:"2. Shared state leaking (2. تسريب الحالة المشتركة)"},{depth:3,id:"3-order-dependent-rendering-or-selector-ambiguity-3-تصيير-معتمد-على-الترتيب-أو-غموض-في-المحدد",text:"3. Order-dependent rendering or selector ambiguity (3. تصيير معتمد على الترتيب أو غموض في المحدِّد)"},{depth:3,id:"4-config-or-auth-mismatch-4-عدم-تطابق-التهيئة-أو-المصادقة",text:"4. Config or auth mismatch (4. عدم تطابق التهيئة أو المصادقة)"},{depth:2,id:"the-triage-workflow-سير-عمل-الفرز",text:"The triage workflow (سير عمل الفرز)"},{depth:2,id:"quarantine-without-hiding-الحجر-الصحي-دون-إخفاء",text:"Quarantine without hiding (الحجر الصحي دون إخفاء)"},{depth:2,id:"what-retries-really-are-ما-هي-إعادة-المحاولات-في-الحقيقة",text:"What retries really are (ما هي إعادة المحاولات في الحقيقة)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-thing-to-remember-الشيء-الذي-يجب-تذكره",text:"The thing to remember (الشيء الذي يجب تذكّره)"},{depth:2,id:"further-reading-قراءة-إضافية",text:"Further reading (قراءة إضافية)"}],o=`<p>اختبار البحث في Shelf ينجح تسع مرات من عشر على حاسوبي المحمول، ومرة واحدة من عشر في CI. الفعل الصادق أن أعترف بأنني لا أعرف السبب. والفعل غير الصادق أن أرفع <code>retries</code> من 2 إلى 3 وأعتبر الأمر منتهيًا.</p>
<p>هذا الدرس عن الحركة الثانية تلك — التي يمدّ إليها كل وكيل عملت معه يده حين يتذبذب اختبار. <strong>retries (إعادة المحاولات)</strong> مسكّن للألم. تُخفي العَرَض، وتترك العلّة الكامنة تنمو، وفي النهاية يصبح الورم كبيرًا بما يكفي لإسقاط مجموعة الاختبارات بأكملها. كل ما في هذا الدرس بديل عن ذلك الانعكاس.</p>
<h2 id="four-causes-of-flakiness-not-one-أربعة-أسباب-للتذبذب-لا-سبب-واحد"><bdi>Four causes of flakiness, not one </bdi>(أربعة أسباب للتذبذب، لا سبب واحد)</h2>
<p>للاختبارات المتذبذبة شخصية. وحين ترى بعضها، تتعلّم أن تميّز إلى أي عائلة ينتمي <strong>flake (التذبذب)</strong> بعينه قبل أن تفتح التتبّع أصلًا. هناك أربع عائلات، ولكل واحدة إصلاح مختلف. فإن استطعت تصنيف التذبذب، فقد عرفت ما تفعل.</p>
<h3 id="1-a-timing-race-1-سباق-التوقيت"><bdi>1. A timing race </bdi>(1. سباق التوقيت)</h3>
<p><strong>العَرَض</strong>: يتحقّق الاختبار من شيء <em>قبل</em> طلب الشبكة الذي كان سيجعل التحقّق ينجح. أحيانًا يكون الطلب سريعًا فيفوز التحقّق بالمصادفة. وأحيانًا يكون الطلب بطيئًا فيفشل التحقّق.</p>
<p><strong>مثال</strong>: اختبار كتاب التقييم ينقر «Rate this book» ثم يتحقّق فورًا من ظهور نص التقييم، دون انتظار استجابة <code>PATCH /api/shelf/:id</code>. على جهاز سريع تُحلّ استجابة PATCH قبل أن يُنفَّذ التحقّق. وعلى جهاز بطيء، لا.</p>
<p><strong>الإصلاح</strong>: استخدم <code>page.waitForResponse</code> على الطلب المحدّد، أو دع التحقّقات ذاتية إعادة المحاولة في Playwright تقوم بالانتظار نيابةً عنك. لا ترفع مهلة التحقّق أبدًا كأول استجابة — فذلك يجعل السباق أقلّ وضوحًا فحسب، لا أقلّ واقعية.</p>
<p>رجوع إلى الدرس: هذا هو نمط الفشل نفسه الذي حذّرك منه <a href="https://stevekinney.com/courses/self-testing-ai-agents/the-waiting-story">حكاية الانتظار</a>. اقرأ ذلك الدرس إن أردت المعالجة الكاملة.</p>
<h3 id="2-shared-state-leaking-2-تسريب-الحالة-المشتركة"><bdi>2. Shared state leaking </bdi>(2. تسريب الحالة المشتركة)</h3>
<p><strong>العَرَض</strong>: ينجح الاختبار رقم N في العزلة، ويفشل حين يُشغَّل الاختبار رقم N−1 قبله. والفشل يتعلّق بكتاب أو مستخدم أو إعداد تركه الاختبار رقم N−1 خلفه. شغّل مجموعة الاختبارات كاملة فتجد تذبذبًا. وشغّل الاختبار واحدًا فينجح.</p>
<p><strong>مثال</strong>: الاختبار رقم N−1 يضيف Annihilation إلى الرفّ ولا ينظّف بعده. والاختبار رقم N يعدّ مدخلات الرفّ ويتوقّع اثنين، لأن الاثنين هما ما يضعه <code>resetShelfContent()</code> على الرفّ. فيجد ثلاثة. فشل.</p>
<p><strong>الإصلاح</strong>: ضع إدارة الحالة في <em>تجهيزة مع تفكيك</em>، لا في انضباط <code>beforeEach</code>. و<a href="https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped">درس التجهيزات</a> هو المتطلب السابق هنا. والقاعدة أن للتجهيزات المُعدِّلة نصفًا للتفكيك يُنتظر إتمامه، والتفكيك هو ما يمنع التسريب من الوصول إلى الاختبار التالي.</p>
<h3 id="3-order-dependent-rendering-or-selector-ambiguity-3-تصيير-معتمد-على-الترتيب-أو-غموض-في-المحدد"><bdi>3. Order-dependent rendering or selector ambiguity </bdi>(3. تصيير معتمد على الترتيب أو غموض في المحدِّد)</h3>
<p><strong>العَرَض</strong>: يُحلّ محدِّد الموقع إلى العنصر الخطأ، إما لأن نافذة منبثقة أو إشعارًا عابرًا متراكم فوق الصفحة، وإما لأن تركيب الدور والاسم نفسه موجود على أكثر من عنصر في وقت واحد. فترمي Playwright مخالفة الوضع الصارم أو تنقر العنصر الخطأ بصمت.</p>
<p><strong>مثال</strong>: يعرض الرفّ زرًّا واحدًا «Rate this book» لكل كتاب موضوع عليه. و<code>page.getByRole('button', { name: 'Rate this book' })</code> يطابق الاثنين معًا. مخالفة الوضع الصارم.</p>
<p><strong>الإصلاح</strong>: احصر المحدِّد في منطقة. فـ<code>page.getByRole('article', { name: /Station Eleven/ }).getByRole('button', { name: 'Rate this book' })</code> يُحلّ إلى زر واحد بالضبط. و<a href="https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy">درس المحدِّدات</a> يسمّي هذا «محدِّدات محصورة في منطقة»، وهو الإصلاح الوحيد الأكثر موثوقية لهذه الفئة من التذبذب.</p>
<h3 id="4-config-or-auth-mismatch-4-عدم-تطابق-التهيئة-أو-المصادقة"><bdi>4. Config or auth mismatch </bdi>(4. عدم تطابق التهيئة أو المصادقة)</h3>
<p><strong>العَرَض</strong>: يجري الاختبار تحت مشروع Playwright الخطأ، أو يفتقد حالة التخزين الخاصة به، أو يصطدم بخادم لم تُغذَّ فيه البيانات، أو يعتمد على <code>setup</code> دون أن يعلن ذلك. ويبدو الفشل كأنه «العنصر مفقود» أو «أُعيد التوجيه إلى /login». جسم الاختبار سليم — والتوصيلات هي المعطوبة.</p>
<p><strong>مثال</strong>: اختبار يقيم في <code>tests/rate-book.spec.ts</code> لكنه يُشغَّل بالخطأ تحت مشروع <code>public</code> بدلًا من <code>authenticated</code>. فليس لديه حالة تخزين. ينتقل إلى <code>/shelf</code> فيعيده الخادم إلى <code>/login</code> قبل أن يُنفَّذ تحقّق واحد.</p>
<p><strong>الإصلاح</strong>: افحص المشروع، وافحص سطر <code>dependencies: ['setup']</code>، وافحص <code>storageState</code> في تهيئة المشروع. فالإصلاح في <em>التوصيلات</em>، لا في جسم الاختبار. رجوع إلى الدرس: <a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-projects">مشاريع Playwright</a> و<a href="https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication">مصادقة حالة التخزين</a>.</p>
<h2 id="the-triage-workflow-سير-عمل-الفرز"><bdi>The triage workflow </bdi>(سير عمل الفرز)</h2>
<p>حين يتذبذب اختبار، شغّله. شغّله عشر مرات.</p>
<pre><code class="language-bash"><span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> {1..10}; <span class="hljs-keyword">do</span> npm run <span class="hljs-built_in">test</span> -- --grep <span class="hljs-string">&quot;your test name&quot;</span> || <span class="hljs-literal">true</span>; <span class="hljs-keyword">done</span>
</code></pre>
<p>عُدّ حالات الفشل.</p>
<ul>
<li><strong>0 من 10</strong>: ليس متذبذبًا على جهازك. الأرجح أنه في CI وحده. فاشتبه في التوقيت (الدلو 1) أو في عزلة العامل (الدلو 2). شغّل الاختبار نفسه على CI بضع مرات وانظر هل يفشل هناك.</li>
<li><strong>1 إلى 3 من 10</strong>: تذبذب حقيقي. افتح التتبّع من تشغيل فاشل وصنّفه في أحد الدلاء الأربعة. ثم طبّق الإصلاح المقابل.</li>
<li><strong>4 أو أكثر من 10</strong>: ليس متذبذبًا — بل معطوب. توقّف عن تسميته متذبذبًا. إنه اختبار يفشل نصف الوقت لأن شيئًا خطأ فعلًا في الاختبار أو في الشيفرة التي يختبرها. تعامل معه كتقرير خلل، لا كتذبذب.</li>
<li><strong>10 من 10</strong>: شيء خطأ في تهيئتك. والأرجح أنك لا تشغّل الاختبار الذي تظنّ أنك تشغّله.</li>
</ul>
<p>الحدّ الفاصل بين «التذبذب الحقيقي» و«المعطوب» هو الجزء المهم. فالوكلاء يميلون تلقائيًا إلى تسمية كل شيء «متذبذبًا»، لأن كلمة «متذبذب» تتيح لهم رفع <code>retries</code> والمضي. ومعدّل فشل 40% ليس تذبذبًا. إنه اختبار يحتاج إلى إصلاح أو حذف.</p>
<blockquote>
<p><strong>قاعدة الوكيل</strong></p>
<p>قبل أن يمسّ الوكيل شيفرة الاختبار المتذبذب، عليه أن (أ) يقرأ تتبّعًا من تشغيل فاشل، و(ب) يصنّف الفشل في أحد الدلاء الأربعة أعلاه، و(ج) يقترح إصلاحًا في <em>المحدِّد أو التجهيزة أو الانتظار أو تهيئة المشروع</em>، لا رفعًا لإعادة المحاولات. والدرس التالي، <a href="https://stevekinney.com/courses/self-testing-ai-agents/reading-a-trace">قراءة تتبّع</a>، يبيّن كيف تعمل الخطوة (أ) في الممارسة.</p>
</blockquote>
<h2 id="quarantine-without-hiding-الحجر-الصحي-دون-إخفاء"><bdi>Quarantine without hiding </bdi>(الحجر الصحي دون إخفاء)</h2>
<p>أحيانًا لا تستطيع إصلاح التذبذب اليوم. فالميزة تُشحن، والاختبار يبطّئ الفريق، وتحتاج إلى إبعاده عن الطريق. والحركة ليست حذف الاختبار. والحركة ليست رفع المهلة. الحركة هي:</p>
<pre><code class="language-typescript">test.<span class="hljs-title function_">fixme</span>(<span class="hljs-string">&#x27;adding a search result through the UI lands it on the shelf&#x27;</span>, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  test.<span class="hljs-title function_">info</span>().<span class="hljs-property">annotations</span>.<span class="hljs-title function_">push</span>({
    <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;issue&#x27;</span>,
    <span class="hljs-attr">description</span>:
      <span class="hljs-string">&#x27;https://github.com/stevekinney/shelf-life/issues/TBD — HAR replay races the network&#x27;</span>,
  });
  <span class="hljs-comment">// ... rest of the test unchanged</span>
});
</code></pre>
<p><code>test.fixme</code> يعلّم الاختبار بأنه «متوقّع أن يفشل». فـPlaywright ما زال يشغّله، وما زال يلتقط التتبّع، و<em>يفشل التشغيل إن بدأ الاختبار ينجح</em>. هذا الجزء الأخير هو الميزة الحاسمة: ففي اللحظة التي يُصلَح فيها الاختبار المتذبذب بالمصادفة (بواسطتك أو بواسطة من يمسّ شيفرة متصلة)، يخبرك <code>test.fixme</code> بذلك كي تحذف علامة <strong>quarantine (الحجر الصحي)</strong>. لا شيء يختفي.</p>
<p>قارن ذلك بـ<code>test.skip</code>، الذي لا يشغّل الاختبار فحسب. فـskip يخفي. وfixme يُعلن.</p>
<p>والتعليق التوضيحي ليس اختياريًا — فهو كيف يتذكّر «أنت المستقبلي» سبب وجود هذا الاختبار في الـ quarantine. و«TBD» في الرابط لا بأس به في الجولة الأولى، ما دام أنك تعود وتفتح المشكلة الحقيقية قبل نهاية اليوم.</p>
<h2 id="what-retries-really-are-ما-هي-إعادة-المحاولات-في-الحقيقة"><bdi>What retries really are </bdi>(ما هي إعادة المحاولات في الحقيقة)</h2>
<p>إعادة المحاولات وُجدت لسبب واحد: حماية <code>main</code> من التذبذبات <em>البيئية</em>. مثل DNS، والبدايات الباردة، وسباقات تثبيت المتصفّح، واهتزاز بدء خادم الويب. ذلك النوع الذي يكون فيه الفشل في البنية المحيطة بالاختبار، لا في الاختبار نفسه.</p>
<p>نمط CI القياسي هو <code>retries: process.env.CI ? 2 : 0</code>. عامل الرقم 2 كسقف. لا ترفعه. والصفر في التشغيلات المحلية غير قابل للتفاوض: فالاختبار الذي يفشل مرة محليًا معلومة، وأنت تريد أن ترى تلك المعلومة، لا أن تخفيها تحت محاولة ثانية.</p>
<p>نمط فشل الوكيل المحدَّد الذي أريد أن أمنعه مسبقًا: «هذا الاختبار متذبذب، دعني أضبط <code>retries: 5</code>». لا. فإن لم تكفِ محاولتان، فأنت لا تتعامل مع تذبذب بيئي. أنت تتعامل مع أحد الدلاء الأربعة أعلاه، والإصلاح يقيم هناك.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## Flaky-test triage</span>

<span class="hljs-bullet">-</span> Never raise <span class="hljs-code">\`retries\`</span> above <span class="hljs-code">\`process.env.CI ? 2 : 0\`</span> to &quot;fix&quot; a flaky test. Retries are for environmental flakes only.
<span class="hljs-bullet">-</span> When a test flakes, run it 10x locally first. 0/10 means CI-only. 1–3/10 means real flake, classify and fix. 4+/10 means it&#x27;s broken, not flaky.
<span class="hljs-bullet">-</span> Classify every flake into one of four buckets: timing race, shared state leak, order-dependent rendering, config/auth mismatch. Each has a specific fix.
<span class="hljs-bullet">-</span> Before proposing a fix, open the trace from a failing run and cite specific evidence (DOM snapshot at failure, network timing, console output).
<span class="hljs-bullet">-</span> Quarantine with <span class="hljs-code">\`test.fixme\`</span> plus an issue annotation, never with <span class="hljs-code">\`test.skip\`</span> and never with a retry bump. <span class="hljs-code">\`fixme\`</span> stays loud; skip hides.
</code></pre>
<h2 id="the-thing-to-remember-الشيء-الذي-يجب-تذكره"><bdi>The thing to remember </bdi>(الشيء الذي يجب تذكّره)</h2>
<p>«متذبذب» ليس تشخيصًا. إنها الكلمة التي تستخدمها <em>قبل</em> أن تعرف إلى أي دلو من الدلاء الأربعة ينتمي الفشل. ومقصود هذا الدرس كله أن لكل تذبذب سببًا، ولكل سبب إصلاحًا، وأن رفع <code>retries</code> ليس واحدًا منها. وحين تلمس نفسك تمتدّ يدك إلى مقبض إعادة المحاولات، توقّف — وافتح التتبّع بدلًا من ذلك. والدرس التالي عن كيفية قراءته.</p>
<h2 id="further-reading-قراءة-إضافية"><bdi>Further reading </bdi>(قراءة إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/reading-a-trace">قراءة تتبّع</a> — الدرس التالي، وفيه كيف تعمل الخطوة الثالثة من سير عمل <strong>triage (الفرز)</strong> فعليًا.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-waiting-story">حكاية الانتظار</a> — درس البيت لدلو سباق التوقيت.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped">التجهيزات: على مستوى العامل، وعلى مستوى الاختبار، والفخّ بينهما</a> — درس البيت لدلو تسريب الحالة المشتركة.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy">المحدِّدات وهرمية إمكانية الوصول</a> — درس البيت لدلو غموض المحدِّد.</li>
</ul>
`,r={book:e,chapter:s,chapterTitle:t,slug:n,title:a,headings:i,html:o};export{e as book,s as chapter,t as chapterTitle,r as default,i as headings,o as html,n as slug,a as title};
