const s="kinney",e="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",a="api-request-context-beyond-storage-state",n="APIRequestContext: ما هو أبعد من حالة التخزين",p=[{depth:2,id:"what-storage-state-actually-is-ما-هي-حالة-التخزين-فعلا",text:"What storage state actually is (ما هي حالة التخزين فعلًا)"},{depth:2,id:"the-request-fixture-is-a-full-http-client-تجهيزة-request-عميل-http-كامل",text:"The request fixture is a full HTTP client (تجهيزة request عميل HTTP كامل)"},{depth:2,id:"pattern-authenticated-setup-without-a-browser-النمط-تهيئة-موثقة-بدون-متصفح",text:"Pattern: authenticated setup without a browser (النمط: تهيئة موثّقة بدون متصفح)"},{depth:2,id:"pattern-a-second-user-mid-test-النمط-مستخدم-ثان-في-منتصف-الاختبار",text:"Pattern: a second user mid-test (النمط: مستخدم ثانٍ في منتصف الاختبار)"},{depth:2,id:"pattern-same-actor-shared-cookies-النمط-الفاعل-نفسه-ملفات-تعريف-ارتباط-مشتركة",text:"Pattern: same actor, shared cookies (النمط: الفاعل نفسه، ملفات تعريف ارتباط مشتركة)"},{depth:2,id:"pattern-surviving-a-token-refresh-النمط-النجاة-من-تحديث-الرمز",text:"Pattern: surviving a token refresh (النمط: النجاة من تحديث الرمز)"},{depth:2,id:"when-not-to-use-apirequestcontext-متى-لا-تستخدم-apirequestcontext",text:"When NOT to use APIRequestContext (متى لا تستخدم APIRequestContext)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-thing-to-remember-الشيء-الذي-يجب-تذكره",text:"The thing to remember (الشيء الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],l=`<p><strong>storage state (حالة التخزين)</strong> صورة فوتوغرافية لمتصفح مسجَّل الدخول. والصور الفوتوغرافية لا تتحدّث، ولا تسجّل الدخول بمستخدم ثانٍ في منتصف الاختبار، ولا تمنحك طلب API موثّقًا دون تشغيل سياق Playwright كامل أولًا. غطّى <a href="https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication">درس مصادقة storage state</a> الحالة التي تمثل 90%. وهذا الدرس عن الـ10% التي تُعثر الوكلاء في كل مرة.</p>
<p>الشيء الذي أريدك أن تخرج من هذا الدرس وأنت تفهمه هو أن <strong>fixture (التجهيزة)</strong> <code>request</code> التي كنت تستدعيها على هامش اختباراتك هي في الحقيقة عميل HTTP كامل. يُسمى <code>APIRequestContext</code>، وله <strong>cookie jar (جرّة ملفات تعريف ارتباط)</strong> خاصة به، ويمكنك بناء أكثر من واحد منه في اختبار واحد.</p>
<p>تذكر <a href="https://playwright.dev/docs/api-testing">وثائق اختبار API</a> حقيقتين مفيدتين أخريين بوضوح:</p>
<ul>
<li>fixture <code>request</code> المدمجة ترث أصلًا إعدادات مثل <code>baseURL</code> والـ headers الافتراضية</li>
<li><code>browserContext.request</code> يشارك <strong>cookies (ملفات تعريف الارتباط)</strong> مع سياق المتصفح ذلك</li>
</ul>
<p>هاتان التفصيلتان هما سبب كون هذا أكثر من «<code>fetch</code> أجمل قليلًا».</p>
<h2 id="what-storage-state-actually-is-ما-هي-حالة-التخزين-فعلا"><bdi>What storage state actually is </bdi>(ما هي حالة التخزين فعلًا)</h2>
<p><strong>setup project (مشروع التهيئة)</strong> في Shelf يسجّل الدخول مرة واحدة، ويكتب <code>playwright/.authentication/user.json</code>، وكل اختبار موثّق يرث ذلك الملف عبر خيار المشروع <code>storageState</code>. والملف نفسه كتلة JSON — ملفات تعريف ارتباط وإدخالات <code>localStorage</code> — يركّبها Playwright في سياق متصفح جديد قبل أن يبدأ اختبارك. هذه هي الآلية بأكملها.</p>
<p>هذا رائع للحالة الشائعة، وعديم الفائدة تمامًا في ثلاث حالات أخرى:</p>
<ol>
<li>تحتاج إلى تسجيل الدخول بمستخدم <em>ثانٍ</em> في منتصف الاختبار (مدير + قارئ، فريقان، تدفّق تسليم).</li>
<li>تريد الوصول إلى <strong>endpoint (نقطة نهاية)</strong> API موثّقة دون تشغيل متصفح على الإطلاق — لأنك تزرع حالة، أو تتحقق من الاستمرارية، أو تريد فقط أن تكون أسرع مما تستطيع واجهة المستخدم.</li>
<li>تنتهي الجلسة أثناء الاختبار، وتحتاج إلى تحديثها وإعادة المحاولة.</li>
</ol>
<p>هذه الحالات الثلاث كلها تقع خارج ما تستطيع storage state فعله لك. وكلها من اختصاص <code>APIRequestContext</code>.</p>
<h2 id="the-request-fixture-is-a-full-http-client-تجهيزة-request-عميل-http-كامل"><bdi>The <code>request</code> fixture is a full HTTP client </bdi>(تجهيزة <code>request</code> عميل HTTP كامل)</h2>
<p>رأيت هذا بالفعل في <a href="https://stevekinney.com/courses/self-testing-ai-agents/api-and-ui-hybrid-tests">درس اختبارات API وواجهة المستخدم الهجينة</a>. ينتهي اختبار تقييم الكتاب باستدعاء <code>request.get('/api/shelf')</code> للتحقق من الاستمرارية بعد أن تنتهي الواجهة من الكتابة. ذلك <code>request</code> هو fixture <code>APIRequestContext</code> لكل اختبار، وهو موثّق أصلًا لأن مشروع <code>authenticated</code> ركّب حالة تخزين القارئ على السياق.</p>
<p>وهنا الشيء الذي لم يخبرك به الدرس: <code>request</code> ليس غلافًا للتسهيل. إنه عميل HTTP كامل. له cookie jar خاصة به، ويستطيع تعيين headers إضافية، و— <em>وهذا هو الجزء الذي يخطئ فيه الوكلاء باستمرار</em> — يمكنك إنشاء <em>أكثر من واحد</em> منه في اختبار واحد:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { request <span class="hljs-keyword">as</span> playwrightRequest } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;two actors&#x27;</span>, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  <span class="hljs-keyword">const</span> adminApi = <span class="hljs-keyword">await</span> playwrightRequest.<span class="hljs-title function_">newContext</span>({
    <span class="hljs-attr">storageState</span>: <span class="hljs-string">&#x27;playwright/.authentication/admin.json&#x27;</span>,
  });

  <span class="hljs-comment">// ... use adminApi.get(...) alongside the test&#x27;s authenticated \`page\`</span>
  <span class="hljs-keyword">await</span> adminApi.<span class="hljs-title function_">dispose</span>();
});
</code></pre>
<p>لاحظ الشكل. <code>playwrightRequest.newContext(...)</code> — التصدير الأعلى مستوى <code>request</code> من <code>@playwright/test</code>، <em>وليس</em> طريقة fixture <code>request</code> الخاصة بكل اختبار. يكتب الوكلاء <code>request.newContext(...)</code> في اختبار فيحصلون على خطأ نوعي، ثم يكتبون <code>this.request.newContext(...)</code> فيحصلون على خطأ مختلف، ثم يستسلمون ويدفعون المستخدم الثاني عبر الواجهة. لا تحتاج إلى أي من ذلك. تحتاج إلى الاستيراد الأعلى مستوى.</p>
<p>إن كنت <strong>لا</strong> تحتاج إلى <strong>actor (الفاعل)</strong> ثانٍ، فلا تنشئ واحدًا. فالـ fixture المدمجة تحمل أصلًا <code>baseURL</code> الخاص بالمشروع والـ headers وحالة المصادقة. قدر مدهش من شيفرة عميل API المكتوبة يدويًا في مجموعات الاختبارات ليس إلا طريقة أبطأ لإعادة إنشاء ما تعرفه الـ fixture أصلًا.</p>
<h2 id="pattern-authenticated-setup-without-a-browser-النمط-تهيئة-موثقة-بدون-متصفح"><bdi>Pattern: authenticated setup without a browser </bdi>(النمط: تهيئة موثّقة بدون متصفح)</h2>
<p>رأيت بالفعل اختبار تقييم الكتاب الهجين يستخدم <code>request.get('/api/shelf')</code> للتحقق من الاستمرارية. وهذه هي النسخة المنهجية لما كنت تفعله أصلًا.</p>
<p>بدلًا من استدعاء نقطة النهاية على هامش اختبار واجهة مستخدم، يمكنك <em>تركيب</em> fixture تمنح كل اختبار <code>APIRequestContext</code> مُهيأ مسبقًا ببيانات اعتماد المدير. مثال تركيب <strong>fixtures (التجهيزات)</strong> من <a href="https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped">درس الـ fixtures</a> هو الشكل؛ وهنا هو بمسارات Shelf الحقيقية:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> test = base.<span class="hljs-property">extend</span>&lt;{ <span class="hljs-attr">adminRequest</span>: <span class="hljs-title class_">APIRequestContext</span> }&gt;({
  <span class="hljs-attr">adminRequest</span>: <span class="hljs-title function_">async</span> ({ playwright }, use) =&gt; {
    <span class="hljs-keyword">const</span> context = <span class="hljs-keyword">await</span> playwright.<span class="hljs-property">request</span>.<span class="hljs-title function_">newContext</span>({
      <span class="hljs-attr">storageState</span>: <span class="hljs-string">&#x27;playwright/.authentication/admin.json&#x27;</span>,
    });
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(context);
    <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">dispose</span>();
  },
});
</code></pre>
<p>أي اختبار يطلب <code>adminRequest</code> الآن يحصل على عميل HTTP يحمل ملف تعريف ارتباط جلسة المدير. لا متصفح. لا تدفّق تسجيل دخول. مشروع Shelf الأولي لا يشحن ملف تهيئة حالة تخزين المدير، لذا تنشئه كجزء من سير العمل هذا وتكتب <code>playwright/.authentication/admin.json</code> بنفسك. ستسجّل التهيئة دخول المدير المزروع عبر نموذج <code>/login</code> الموجود في Shelf (حقل <code>Display name</code> موجود فقط في وضع إنشاء الحساب، لذا يستخدم تسجيل الدخول العادي حقلي البريد الإلكتروني وكلمة المرور فقط):</p>
<pre><code class="language-typescript"><span class="hljs-comment">// tests/labs/admin.setup.ts</span>
<span class="hljs-keyword">import</span> path <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:path&#x27;</span>;
<span class="hljs-keyword">import</span> { expect, test <span class="hljs-keyword">as</span> setup } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;
<span class="hljs-keyword">import</span> { admin } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;../data&#x27;</span>;
<span class="hljs-keyword">import</span> { resetShelfContent } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;../helpers/seed&#x27;</span>;

<span class="hljs-keyword">const</span> adminStorageStatePath = path.<span class="hljs-title function_">resolve</span>(<span class="hljs-string">&#x27;playwright/.authentication/admin.json&#x27;</span>);

<span class="hljs-title function_">setup</span>(<span class="hljs-string">&#x27;authenticate the seeded admin&#x27;</span>, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">resetShelfContent</span>();

  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/login&#x27;</span>);
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByLabel</span>(<span class="hljs-string">&#x27;Email&#x27;</span>).<span class="hljs-title function_">fill</span>(admin.<span class="hljs-property">email</span>);
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByLabel</span>(<span class="hljs-string">&#x27;Password&#x27;</span>).<span class="hljs-title function_">fill</span>(admin.<span class="hljs-property">password</span>);
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Sign in&#x27;</span> }).<span class="hljs-title function_">click</span>();

  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page).<span class="hljs-title function_">toHaveURL</span>(<span class="hljs-regexp">/\\/shelf/</span>);
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">context</span>().<span class="hljs-title function_">storageState</span>({ <span class="hljs-attr">path</span>: adminStorageStatePath });
});
</code></pre>
<p>مشروع Shelf الأولي لا يشحن ذلك الملف. تنشئه أثناء المختبر، ثم تشغّله مع تمكين المختبرات:</p>
<pre><code class="language-bash">PLAYWRIGHT_INCLUDE_LABS=1 npx playwright <span class="hljs-built_in">test</span> tests/labs/admin.setup.ts
</code></pre>
<p>ذلك التشغيل الواحد يكتب <code>playwright/.authentication/admin.json</code>، ويمكن لـfixture <code>adminRequest</code> إعادة استخدامه بعد ذلك.</p>
<p>وبوجود الـ fixture، يمكن لاختبار يحتاج إلى إنشاء كتاب كمدير والتحقق منه كقارئ أن يبقى بهذا الصغر:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;admin curates, reader sees&#x27;</span>, <span class="hljs-title function_">async</span> ({ page, adminRequest }) =&gt; {
  <span class="hljs-keyword">await</span> adminRequest.<span class="hljs-title function_">post</span>(<span class="hljs-string">&#x27;/api/admin/featured-books&#x27;</span>, {
    <span class="hljs-attr">data</span>: { <span class="hljs-attr">openLibraryId</span>: <span class="hljs-string">&#x27;OL1W&#x27;</span> },
  });

  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/&#x27;</span>);
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;heading&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/featured/i</span> })).<span class="hljs-title function_">toBeVisible</span>();
});
</code></pre>
<p>فاعلان، اختبار واحد، بلا تسجيل دخول إضافي عبر الواجهة. هذا هو الجزء من fixture API الذي يجعل الاختبارات أسرع بعشر مرات من تدفّق المتصفح المكافئ، لأنك تتخطى كل الرسم.</p>
<h2 id="pattern-a-second-user-mid-test-النمط-مستخدم-ثان-في-منتصف-الاختبار"><bdi>Pattern: a second user mid-test </bdi>(النمط: مستخدم ثانٍ في منتصف الاختبار)</h2>
<p>عندما يكون الشيء الذي تختبره <em>هو</em> التفاعل بين فاعلين — المدير يرقّي كتابًا، والقارئ يراه يظهر — فأنت تحتاج إلى العميلين جنبًا إلى جنب. الـ fixture تتعامل مع جانب المدير؛ و<code>page</code> في الاختبار يتعامل مع جانب القارئ:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;promoted book appears on the reader home page&#x27;</span>, <span class="hljs-title function_">async</span> ({ page, adminRequest }) =&gt; {
  <span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> adminRequest.<span class="hljs-title function_">post</span>(<span class="hljs-string">&#x27;/api/admin/featured-books&#x27;</span>, {
    <span class="hljs-attr">data</span>: { <span class="hljs-attr">openLibraryId</span>: <span class="hljs-string">&#x27;OL1W&#x27;</span> },
  });
  <span class="hljs-title function_">expect</span>(response.<span class="hljs-title function_">ok</span>()).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);

  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/&#x27;</span>);
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Station Eleven/</span> })).<span class="hljs-title function_">toBeVisible</span>();
});
</code></pre>
<p>اختبار واحد، هويتان موثّقتان، صفر حالة مشتركة. هذا هو النمط الذي يستحق فيه <code>APIRequestContext</code> وجوده.</p>
<blockquote>
<p><strong>actor واحد لكل اختبار افتراضيًا</strong></p>
<p>اختبارات تعدد الفاعلين قوية، وسوف تلسعك. اجعل الافتراضي actorًا واحدًا لكل اختبار. وامدّ يدك إلى اثنين عندما يكون السلوك قيد الاختبار <em>هو</em> التسليم بينهما. أما ثلاثة فاعلين في اختبار واحد فهي رائحة دائمًا تقريبًا.</p>
</blockquote>
<h2 id="pattern-same-actor-shared-cookies-النمط-الفاعل-نفسه-ملفات-تعريف-ارتباط-مشتركة"><bdi>Pattern: same actor, shared cookies </bdi>(النمط: الفاعل نفسه، ملفات تعريف ارتباط مشتركة)</h2>
<p>أحيانًا لا تحتاج إلى actor ثانٍ على الإطلاق. تحتاج إلى أن يكون المتصفح وعميل API الـ actor نفسه بجلسة واحدة مشتركة. وذلك هو <a href="https://playwright.dev/docs/api-testing"><code>browserContext.request</code></a>.</p>
<p>سجّل الدخول عبر الصفحة، واستدعِ endpoint عبر <code>browserContext.request</code>، فتبقى جرّة cookies متزامنة. هذا أنظف من نسخ headers <code>Cookie</code> هنا وهناك، وأصدق من التظاهر بأن قراءة API والمتصفح مستخدمان غير مرتبطين.</p>
<h2 id="pattern-surviving-a-token-refresh-النمط-النجاة-من-تحديث-الرمز"><bdi>Pattern: surviving a token refresh </bdi>(النمط: النجاة من تحديث الرمز)</h2>
<p>جلسة Shelf المكتوبة يدويًا (انظر <code>src/lib/server/session.ts</code>) طويلة العمر بما يكفي لأنك لن ترى هذا عمليًا، لكنه فخ شائع للوكلاء، لذا يستحق العرض. إن انتهت جلسة تطبيقك في منتصف الاختبار (فكّر: رموز مدتها 15 دقيقة مع تحديث)، فإن نمط تركيب الـ fixtures يمنحك مكانًا واحدًا نظيفًا للتعامل مع إعادة المصادقة:</p>
<pre><code class="language-typescript"><span class="hljs-attr">refreshableAdmin</span>: <span class="hljs-title function_">async</span> ({ playwright }, use) =&gt; {
  <span class="hljs-keyword">let</span> context = <span class="hljs-keyword">await</span> playwright.<span class="hljs-property">request</span>.<span class="hljs-title function_">newContext</span>({
    <span class="hljs-attr">storageState</span>: <span class="hljs-string">&#x27;playwright/.authentication/admin.json&#x27;</span>,
  });

  <span class="hljs-keyword">const</span> <span class="hljs-attr">withRetry</span>: <span class="hljs-title class_">APIRequestContext</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Proxy</span>(context, {
    <span class="hljs-title function_">get</span>(<span class="hljs-params">target, prop</span>) {
      <span class="hljs-keyword">const</span> original = <span class="hljs-title class_">Reflect</span>.<span class="hljs-title function_">get</span>(target, prop);
      <span class="hljs-keyword">if</span> (<span class="hljs-keyword">typeof</span> original !== <span class="hljs-string">&#x27;function&#x27;</span>) <span class="hljs-keyword">return</span> original;
      <span class="hljs-keyword">return</span> <span class="hljs-title function_">async</span> (...<span class="hljs-attr">args</span>: <span class="hljs-built_in">unknown</span>[]) =&gt; {
        <span class="hljs-keyword">const</span> result = <span class="hljs-keyword">await</span> original.<span class="hljs-title function_">apply</span>(target, args);
        <span class="hljs-keyword">if</span> (result?.<span class="hljs-property">status</span>?.() === <span class="hljs-number">401</span>) {
          <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">dispose</span>();
          context = <span class="hljs-keyword">await</span> playwright.<span class="hljs-property">request</span>.<span class="hljs-title function_">newContext</span>({
            <span class="hljs-attr">storageState</span>: <span class="hljs-string">&#x27;playwright/.authentication/admin.json&#x27;</span>,
          });
          <span class="hljs-keyword">return</span> (<span class="hljs-title class_">Reflect</span>.<span class="hljs-title function_">get</span>(context, prop) <span class="hljs-keyword">as</span> <span class="hljs-title class_">Function</span>).<span class="hljs-title function_">apply</span>(context, args);
        }
        <span class="hljs-keyword">return</span> result;
      };
    },
  });

  <span class="hljs-keyword">await</span> <span class="hljs-title function_">use</span>(withRetry);
  <span class="hljs-keyword">await</span> context.<span class="hljs-title function_">dispose</span>();
};
</code></pre>
<p>هذا أطول مما تتوقع، وهذا هو المقصود. تحديث الجلسة من الأشياء التي تبدو سطرًا واحدًا ثم تتحول إلى أمسية كاملة عندما تخطئ فيها. ضعه في fixture، وأحسنه مرة واحدة، فيرث كل اختبار في المجموعة الإصلاح.</p>
<p>إن كنت لا تحتاج إلى تحديث الرمز — وعلى الأرجح لا تحتاج اليوم — فلا تكتب هذا. لكن الشكل يستحق التعرّف عليه استعدادًا للحظة التي تحتاجه فيها.</p>
<h2 id="when-not-to-use-apirequestcontext-متى-لا-تستخدم-apirequestcontext"><bdi>When NOT to use <code>APIRequestContext</code> </bdi>(متى لا تستخدم <code>APIRequestContext</code>)</h2>
<p>الاختبار الذي أريدك أن تكتبه <em>هو</em> اختبار واجهة مستخدم. والشيء الذي تتحقق منه <em>هو</em> الواجهة. لا تتخطَّ الواجهة لأن API أسرع — فستكون تختبر الشيء الخطأ. <code>APIRequestContext</code> مخصص لـ <em>التهيئة</em> و<em>التحقق</em>، لا لاستبدال السلوك الذي تختبره فعلًا.</p>
<p>تحديدًا:</p>
<ul>
<li>التحقق من تدفّق تسجيل الدخول نفسه: استخدم المتصفح. فهذا هو ما تحت الاختبار.</li>
<li>التحقق من تحقّق الواجهة من المدخلات وحالات الخطأ ودوّارات التحميل وتركيز لوحة المفاتيح: استخدم المتصفح.</li>
<li>التحقق من أن إجراء خادم قد حُفظ فعلًا: استخدم <code>request.get(...)</code> على الهامش. هذا هو النمط الهجين من <a href="https://stevekinney.com/courses/self-testing-ai-agents/api-and-ui-hybrid-tests">درس اختبارات API وواجهة المستخدم الهجينة</a>.</li>
<li>التحقق من أن API يرفض المدخلات السيئة: اكتب اختبار API خالصًا. فالمتصفح هنا مجرد مراسم.</li>
</ul>
<p>القاعدة التي أطبّقها: إن كان في اختباري تأكيد <code>page.getByRole(...)</code> يمكنني إعادة كتابته كتأكيد <code>request.get(...)</code> <em>دون فقدان أي شيء</em>، فإني كنت أختبر API عبر الواجهة، وينبغي أن أقسم الاختبار إلى اثنين.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## APIRequestContext</span>

<span class="hljs-bullet">-</span> Prefer API setup for state (<span class="hljs-code">\`resetShelfContent\`</span>, <span class="hljs-code">\`seedFreshDatabase\`</span>, direct POSTs). Reserve the UI for the behavior actually under test.
<span class="hljs-bullet">-</span> One test, one actor by default. Add a second actor only when the behavior under test <span class="hljs-emphasis">_is_</span> the handoff.
<span class="hljs-bullet">-</span> For multi-actor tests, build a fixture that exposes an authenticated <span class="hljs-code">\`APIRequestContext\`</span> via <span class="hljs-code">\`playwright.request.newContext({ storageState })\`</span>. Do not type <span class="hljs-code">\`request.newContext(...)\`</span>—that is not a method on the per-test fixture.
<span class="hljs-bullet">-</span> Use <span class="hljs-code">\`browserContext.request\`</span> when the browser page and the API call are
  the same actor and should share cookies automatically.
<span class="hljs-bullet">-</span> Worker-scope the fixture when the session is read-only (verifying, listing). Test-scope it when the actor mutates state.
<span class="hljs-bullet">-</span> Dispose every <span class="hljs-code">\`APIRequestContext\`</span> you construct yourself. The test&#x27;s per-test <span class="hljs-code">\`request\`</span> fixture disposes itself; hand-built ones don&#x27;t.
</code></pre>
<h2 id="the-thing-to-remember-الشيء-الذي-يجب-تذكره"><bdi>The thing to remember </bdi>(الشيء الذي يجب تذكّره)</h2>
<p>storage state صورة فوتوغرافية. و<code>APIRequestContext</code> كاميرا. الصورة مثالية للشخص الواحد الذي تسجّل الدخول باسمه وقت التهيئة. والكاميرا هي ما تمدّ يدك إليه عندما يحتاج الاختبار إلى شخص ثانٍ، أو جلسة ثانية، أو فرصة ثانية للمصادقة. معظم الاختبارات تكتفي بالصورة. أما التي لا تكتفي، فهي موضوع هذا الدرس.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication">مصادقة storage state</a> — المتطلب السابق. يفترض هذا الدرس أنك تعرف أصلًا كيف تُكتب storage state وتُركَّب.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/api-and-ui-hybrid-tests">اختبارات API وواجهة المستخدم الهجينة</a> — الدرس الذي ظهرت فيه fixture <code>request</code> أول مرة، ومصدر نمط التحقق الهجين الذي يعمّمه هذا الدرس.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped">الـ fixtures: على نطاق العامل وعلى نطاق الاختبار والفخ بينهما</a> — من أجل مثال التركيب الذي يجعل نمط الـ actor الثاني ممكنًا دون لصق استدعاء <code>newContext</code> في كل ملف اختبار.</li>
</ul>
`,o={book:s,chapter:e,chapterTitle:t,slug:a,title:n,headings:p,html:l};export{s as book,e as chapter,t as chapterTitle,o as default,p as headings,l as html,a as slug,n as title};
