const s="kinney",t="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",e="testing-third-party-authentication",a="اختبار المصادقة عبر طرف ثالث",o=[{depth:2,id:"the-boundary-you-actually-own-الحد-الذي-تملكه-فعلا",text:"The boundary you actually own (الحدّ الذي تملكه فعلًا)"},{depth:2,id:"the-normal-pattern-bootstrap-your-app-session-النمط-المعتاد-هيئ-جلسة-تطبيقك",text:"The normal pattern: bootstrap your app session (النمط المعتاد: هيّئ جلسة تطبيقك)"},{depth:2,id:"when-the-final-state-lives-in-browser-storage-عندما-تعيش-الحالة-النهائية-في-تخزين-المتصفح",text:"When the final state lives in browser storage (عندما تعيش الحالة النهائية في تخزين المتصفّح)"},{depth:2,id:"keep-one-tiny-real-flow-smoke-test-أبق-اختبار-دخان-حقيقيا-صغيرا-واحدا",text:"Keep one tiny real-flow smoke test (أبقِ اختبار دخان حقيقيًا صغيرًا واحدًا)"},{depth:2,id:"put-the-real-provider-flow-in-its-own-lane-ضع-تدفق-المزود-الحقيقي-في-مسار-خاص-به",text:"Put the real provider flow in its own lane (ضع تدفّق المزوّد الحقيقي في مسار خاص به)"},{depth:2,id:"the-failure-mode-to-avoid-نمط-الفشل-الذي-يجب-تجنبه",text:"The failure mode to avoid (نمط الفشل الذي يجب تجنّبه)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],l=`<p>أصعب خلل <strong>authentication (المصادقة)</strong> يمكن أن تشرحه لفريق هو هذا: <em>«لا، لن نجعل كل طلب سحب ينتظر شاشة تسجيل الدخول في Google.»</em> فإن كان تطبيقك يسجّل الدخول عبر Google OAuth أو Okta أو Auth0 أو Microsoft أو أحد تدفّقات SAML المؤسسية التي بالكاد تفهمها، فمن المُغري أن تعامل واجهة <strong>provider (المزوّد)</strong> بوصفها جزءًا من <strong>test suite (مجموعة اختبارات)</strong> الانحدار لديك.</p>
<p>وهذا هو الحدّ الخاطئ.</p>
<p>أنت لا تملك DOM الخاص بـGoogle. ولا تتحكّم بحدود معدّل طلباته، ولا بكشفه للبوتات، ولا بشاشة تحدٍّ إضافية تظهر عنده أحيانًا، ولا بالشخص في قسم تقنية المعلومات الذي بدّل رقم هاتف استرداد حساب الاختبار. فإن جعلت تلك الواجهة جزءًا من كل تشغيل شامل، فأنت تستأجر مجموعة اختباراتك من تقويم حوادث شخص آخر.</p>
<h2 id="the-boundary-you-actually-own-الحد-الذي-تملكه-فعلا"><bdi>The boundary you actually own </bdi>(الحدّ الذي تملكه فعلًا)</h2>
<p>في الـ authentication عبر طرف ثالث، ثمّة ثلاثة أسئلة منفصلة حقًّا:</p>
<ul>
<li>هل يستطيع المستخدم <em>أن يبدأ</em> <strong>flow (التدفّق)</strong> تسجيل الدخول من تطبيقك؟</li>
<li>هل يستطيع تطبيقك إنشاء <strong>session (الجلسة)</strong> الصحيحة بعد استدعاء عودة (callback) ناجح؟</li>
<li>هل يتصرّف تطبيقك بشكل صحيح بعد أن يسجّل المستخدم الدخول؟</li>
</ul>
<p>هذه الأسئلة لا تستحق جميعها النوع نفسه من الاختبار.</p>
<p>الأول فحص تكامل ضيّق. والثاني شأن من شؤون authentication التطبيق. والثالث هو ما تدور حوله معظم مجموعة اختباراتك الشاملة في الحقيقة. فإن جمعتها كلها في اختبار واحد عملاق من نوع «سجّل الدخول إلى Google فعليًا»، دفعت أعلى كلفة ممكنة مقابل أقلّ إشارة نافعة.</p>
<h2 id="the-normal-pattern-bootstrap-your-app-session-النمط-المعتاد-هيئ-جلسة-تطبيقك"><bdi>The normal pattern: bootstrap your app session </bdi>(النمط المعتاد: هيّئ جلسة تطبيقك)</h2>
<p>إذا كان OAuth يُنتج في النهاية <strong>session cookie (كوكي جلسة)</strong> عادية في تطبيق<em>ك</em>، فأنظف نمط هو:</p>
<ol>
<li>أضف مساعدًا أو <strong>endpoint (نقطة نهاية)</strong> خاصّة بالاختبار في التطبيق تُنشئ تلك الـ session نفسها لمستخدم اختبار معروف في بيئة الاختبار أو بيئة التهيئة.</li>
<li>استدعِ ذلك المساعد من مشروع الإعداد في Playwright.</li>
<li>احفظ <strong>storage state (حالة التخزين)</strong> الناتجة ودع بقية المجموعة تعيد استخدامها.</li>
</ol>
<p>المقتطف أدناه توضيحي. فـShelf لا يستخدم authentication عبر طرف ثالث، لذا فـ<code>/test-authentication/session</code> بديل عن أي مسار تهيئة تملكه شيفرتك وتكشفه.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { test <span class="hljs-keyword">as</span> setup, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;
<span class="hljs-keyword">import</span> path <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:path&#x27;</span>;

<span class="hljs-keyword">const</span> authenticationFile = path.<span class="hljs-title function_">resolve</span>(<span class="hljs-string">&#x27;playwright/.authentication/user.json&#x27;</span>);

<span class="hljs-title function_">setup</span>(<span class="hljs-string">&#x27;authenticate test user for OAuth-backed app&#x27;</span>, <span class="hljs-title function_">async</span> ({ request }) =&gt; {
  <span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> request.<span class="hljs-title function_">post</span>(<span class="hljs-string">&#x27;/test-authentication/session&#x27;</span>, {
    <span class="hljs-attr">data</span>: {
      <span class="hljs-attr">email</span>: <span class="hljs-string">&#x27;alice@example.com&#x27;</span>,
      <span class="hljs-attr">provider</span>: <span class="hljs-string">&#x27;google&#x27;</span>,
    },
  });

  <span class="hljs-title function_">expect</span>(response.<span class="hljs-title function_">ok</span>()).<span class="hljs-title function_">toBeTruthy</span>();

  <span class="hljs-keyword">await</span> request.<span class="hljs-title function_">storageState</span>({ <span class="hljs-attr">path</span>: authenticationFile });
});
</code></pre>
<p>هذا ليس غشًّا. إنه اختيار الفاصل الصحيح.</p>
<p>فحركة عودة OAuth الحقيقية لديك تستقبل الهوية من Google وتحوّلها إلى session تطبيق. والمساعد ينبغي أن يفعل ذلك الجزء <em>الذي تملكه</em> أنت مباشرةً. وما تتخطّاه هو واجهة الـ provider، لا نموذج التخويل الخاص بك.</p>
<p>تستخدم الوثائق الرسمية <code>playwright/.auth/</code> مجلدًا تقليديًا لـstorage state. أما Shelf فيستخدم <code>playwright/.authentication/</code> في مواد الورشة. وكلاهما يعمل. اختر واحدًا، وأبعده عن git، ولا تدع الاصطلاحين ينزلقان إلى المستودع نفسه.</p>
<p>وثمّة قاعدتان تهمّان هنا:</p>
<ul>
<li>يجب ألّا يوجد المساعد إلا في بيئتي الاختبار أو التهيئة، وألّا يوجد في الإنتاج أبدًا.</li>
<li>يجب أن يُصدر المساعد النوع نفسه من <strong>session (الجلسة)</strong> الذي تُصدره حركة العودة الحقيقية. لا تُنشئ مفتاحًا مزيفًا من نوع <code>&quot;loggedIn&quot;: true</code> يتخطّى الأدوار أو المطالبات (claims) أو فحوص الأذونات.</li>
</ul>
<p>وإن بدت القاعدة الثانية متشدّدة، فهذا حسن. فالطريق المختصر المزيف في الـ authentication الذي يتخطّى شكل الـ session الحقيقي هو كيف تحصل على test suite خضراء لا تشبه الإنتاج.</p>
<h2 id="when-the-final-state-lives-in-browser-storage-عندما-تعيش-الحالة-النهائية-في-تخزين-المتصفح"><bdi>When the final state lives in browser storage </bdi>(عندما تعيش الحالة النهائية في تخزين المتصفّح)</h2>
<p>بعض المكدّسات لا تنتهي بكوكي خادم عادي. بل تُنزل <strong>tokens (الرموز)</strong> النهائية في <code>localStorage</code> أو <code>IndexedDB</code> عبر SDK يعمل في المتصفح. وفي هذه الحالة تظلّ تستخدم الفكرة العامة نفسها، لكن التهيئة يجب أن تنتهي داخل <strong>browser context (سياق متصفح)</strong> حتى يستطيع Playwright التقاط حالة المتصفح الحقيقية.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { test <span class="hljs-keyword">as</span> setup, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;
<span class="hljs-keyword">import</span> path <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:path&#x27;</span>;

<span class="hljs-keyword">const</span> authenticationFile = path.<span class="hljs-title function_">resolve</span>(<span class="hljs-string">&#x27;playwright/.authentication/user.json&#x27;</span>);

<span class="hljs-title function_">setup</span>(<span class="hljs-string">&#x27;authenticate browser-backed OAuth session&#x27;</span>, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/test-authentication/google?email=alice@example.com&#x27;</span>);
  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page).<span class="hljs-title function_">toHaveURL</span>(<span class="hljs-string">&#x27;/shelf&#x27;</span>);

  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">context</span>().<span class="hljs-title function_">storageState</span>({
    <span class="hljs-attr">path</span>: authenticationFile,
    <span class="hljs-attr">indexedDB</span>: <span class="hljs-literal">true</span>,
  });
});
</code></pre>
<p>و<code>indexedDB: true</code> هو الجزء الذي يفوته الناس. فإن كان SDK الـ provider يخزّن الرموز هناك، فلقطة الكوكيز وحدها ناقصة، وستُعيد اختباراتك التوجيه إلى تسجيل الدخول «بشكل غامض».</p>
<p>هذا لا يزال نمط storage state نفسه من الدرس السابق. والفرق الوحيد أن مسار الإعداد لديك يبني حالة authentication مدعومة بالمتصفح بدلًا من session خادم عادية.</p>
<h2 id="keep-one-tiny-real-flow-smoke-test-أبق-اختبار-دخان-حقيقيا-صغيرا-واحدا"><bdi>Keep one tiny real-flow smoke test </bdi>(أبقِ اختبار دخان حقيقيًا صغيرًا واحدًا)</h2>
<p>ما زلت تريد اختبارًا واحدًا يُثبت أن التكامل يبدأ على نحو صحيح. فالنقر على <code>Continue with Google</code> ينبغي أن يوجّه إلى مسار بدء OAuth لديك أو إلى نطاق الـ provider. وهذا شيء صحيح أن تختبره.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { test, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;google sign-in starts the OAuth redirect&#x27;</span>, <span class="hljs-title function_">async</span> ({ page }) =&gt; {
  <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/login&#x27;</span>);

  <span class="hljs-keyword">await</span> <span class="hljs-title class_">Promise</span>.<span class="hljs-title function_">all</span>([
    page.<span class="hljs-title function_">waitForURL</span>(<span class="hljs-regexp">/\\/auth\\/google|accounts\\.google\\.com/</span>),
    page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Continue with Google&#x27;</span> }).<span class="hljs-title function_">click</span>(),
  ]);

  <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page).<span class="hljs-title function_">toHaveURL</span>(<span class="hljs-regexp">/\\/auth\\/google|accounts\\.google\\.com/</span>);
});
</code></pre>
<p>هذا يكفي لإثبات أن زر تسجيل الدخول لديك ومساره وتوصيلات التوجيه فيه حيّة. ولا يكفي لإثبات كل حالة حدّية في flow تسجيل الدخول في Google، ولا حاجة به إلى ذلك. فهذا <strong>smoke test (اختبار دخان)</strong>، لا test suite انحدار كاملة مُستعارة من الخارج.</p>
<p>وإن كان تطبيقك يفتح نافذة منبثقة بدلًا من توجيه الصفحة الحالية، فالقاعدة نفسها تنطبق: تحقّق من أن النافذة المنبثقة أو التنقّل <em>يبدأ</em>. ولا تحوّل واجهة الـ provider الكاملة إلى الشيء الذي ينتظره كل مطوّر.</p>
<h2 id="put-the-real-provider-flow-in-its-own-lane-ضع-تدفق-المزود-الحقيقي-في-مسار-خاص-به"><bdi>Put the real provider flow in its own lane </bdi>(ضع تدفّق المزوّد الحقيقي في مسار خاص به)</h2>
<p>أحيانًا تحتاج فعلًا إلى اختبار شامل واحد كامل لـflow الـ provider. ربما يطلبه فريق الامتثال لديك. وربما تنكسر تهيئة SAML الخاصّة بعميل ما في كثير من الأحيان بما يكفي لتريد مراقبًا حقيقيًا واحدًا.</p>
<p>لا بأس. اعزله فقط.</p>
<ul>
<li>شغّله على حسابات اختبار مخصّصة بأصغر أذونات ممكنة.</li>
<li>أبعده عن بوابة طلبات السحب الرئيسية إن كان الـ provider قد يحدّد معدّل الطلبات أو يطرح تحديًا أو يتباطأ عشوائيًا.</li>
<li>شغّله وفق جدول زمني أو كفحص بيئة يُستدعى يدويًا، لا كالشيء الذي يقرّر ما إذا كان كل فرع ميزة غير ذي صلة يستطيع الدمج.</li>
<li>إن كان الـ provider يوفّر بيئة اختبار معزولة أو مستأجر اختبار، فاستخدمه.</li>
</ul>
<p>والتمييز الأساسي هو هذا: flow الـ provider الحقيقي قد يكون smoke test نافعًا، لكنه خيار افتراضي بائس لحلقة عمل المطوّر اليومية.</p>
<h2 id="the-failure-mode-to-avoid-نمط-الفشل-الذي-يجب-تجنبه"><bdi>The failure mode to avoid </bdi>(نمط الفشل الذي يجب تجنّبه)</h2>
<p>حين يصطدم فريق بـGoogle OAuth في Playwright لأول مرة، تكون الغريزة المعتادة واحدة من هذه:</p>
<ul>
<li>أتمتة واجهة الـ provider كاملة في كل اختبار.</li>
<li>إضافة <code>page.waitForTimeout(5000)</code> حتى يستقرّ التوجيه في النهاية.</li>
<li>حفظ ملف تعريف مُوثّق واحد طويل العمر والأمل ألّا تنتهي صلاحيته أبدًا.</li>
</ul>
<p>والثلاثة كلها غير مستقرة.</p>
<p>أما النسخة المستقرة فمملّة:</p>
<ul>
<li>smoke test صغير واحد للتوجيه</li>
<li>مسار تهيئة واحد تملكه أنت لاختبارات الـ authentication العادية</li>
<li>ملف حالة تخزين واحد لكل دور</li>
<li>مسار دخان معزول واحد للمزوّد الحقيقي، إن كنت تحتاجه فعلًا</li>
</ul>
<p>وإن احتجت يومًا إلى تبديل browser context واحد من حالة authentication إلى أخرى داخل flow دخان ضيّق، فإن إصدارات Playwright الأحدث تضيف <code>browserContext.setStorageState()</code>. وهذه حالة حدّية متقدّمة، لا المسار الافتراضي. فالافتراضي لا يزال «سياق جديد، وحالة معروفة، وبلا بطولات».</p>
<p>هذا البنيان هو ما يمنع «الـ authentication خارجية» من أن تنقلب إلى «المجموعة كلها خارجية».</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## Third-party authentication</span>

<span class="hljs-bullet">-</span> For Google OAuth, Okta, Auth0, Microsoft, SAML, or any other
  third-party provider, do not drive the provider UI in every test.
<span class="hljs-bullet">-</span> Keep one narrow smoke test for &quot;the sign-in flow starts.&quot;
<span class="hljs-bullet">-</span> For the normal authenticated suite, bootstrap the application&#x27;s own
  session in test or staging and save Playwright storage state from
  there.
<span class="hljs-bullet">-</span> If the auth state lives in browser storage, capture it with
  <span class="hljs-code">\`browserContext.storageState({ indexedDB: true })\`</span>.
<span class="hljs-bullet">-</span> If you deliberately switch auth state mid-flow, prefer
  <span class="hljs-code">\`browserContext.setStorageState()\`</span> over hand-mutating cookies and
  localStorage.
<span class="hljs-bullet">-</span> Any full real-provider flow belongs in a dedicated smoke lane, not the
  normal pull-request gate.
</code></pre>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>لا تُجرِ اختبار انحدار على صفحة تسجيل الدخول في Google. أجرِ اختبار انحدار على <em>علاقة تطبيقك بالـ authentication</em>. ابدأ التوجيه مرة واحدة، وأثبت أنك تستطيع إنشاء الـ session الصحيحة، واحفظها في storage state، وأنفق بقية ميزانية اختبارك على السلوك الذي تملكه فعلًا.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication">الـ authentication بـstorage state</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-projects">مشاريع Playwright</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/api-request-context-beyond-storage-state">APIRequestContext: ما هو أبعد من storage state</a></li>
</ul>
`,i={book:s,chapter:t,chapterTitle:n,slug:e,title:a,headings:o,html:l};export{s as book,t as chapter,n as chapterTitle,i as default,o as headings,l as html,e as slug,a as title};
