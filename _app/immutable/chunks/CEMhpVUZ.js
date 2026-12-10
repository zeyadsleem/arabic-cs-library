const s="kinney",e="self-testing-ai-agents",a="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="advanced-playwright-apis",t="واجهات Playwright المتقدمة",l=[{depth:2,id:"let-the-page-keep-its-own-records-دع-الصفحة-تحتفظ-بسجلاتها-بنفسها",text:"Let the page keep its own records (دع الصفحة تحتفظ بسجلاتها بنفسها)"},{depth:2,id:"requestgc-is-how-you-stop-hand-waving-about-leaks-requestgc-هي-طريقتك-للتوقف-عن-التلويح-باليد-في-مسألة-التسريبات",text:"requestGC() is how you stop hand-waving about leaks (requestGC() هي طريقتك للتوقف عن التلويح باليد في مسألة التسريبات)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"further-reading-قراءة-إضافية",text:"Further reading (قراءة إضافية)"}],p=`<p>تضم Playwright عددًا كبيرًا من الواجهات البرمجية التي تبدو مثيرة للاهتمام في التجريد، لكنها لا صلة لها إطلاقًا بمجموعة اختبارات حقيقية. هذا الملحق ليس تلك القائمة.</p>
<p>وهو قصير عمدًا الآن. فتصحيح أعطال محدِّدات المواقع (locators) له موضعه في <a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-ui-mode">وضع واجهة Playwright</a>. وتثبيت لقطات الشاشة له موضعه في <a href="https://stevekinney.com/courses/self-testing-ai-agents/visual-regression-as-a-feedback-loop">الانحدار البصري كحلقة تغذية راجعة</a>. وتفاصيل دورة حياة ملفات HAR لها موضعها في <a href="https://stevekinney.com/courses/self-testing-ai-agents/recording-hars-for-network-isolation">تسجيل ملفات HAR لعزل الشبكة</a>.</p>
<p>ما يبقى هنا هو <a href="https://playwright.dev/docs/api/class-page">واجهات الصفحة</a> الغريبة حقًا، التي تستحق بقاءها بمجرد أن تصير مجموعة الاختبارات غريبة بدورها: تشريح سريع لما بعد الحادثة داخل شيفرة الاختبار، وفحوص تسريب صريحة.</p>
<h2 id="let-the-page-keep-its-own-records-دع-الصفحة-تحتفظ-بسجلاتها-بنفسها"><bdi>Let the page keep its own records </bdi>(دع الصفحة تحتفظ بسجلاتها بنفسها)</h2>
<p>تكشف <a href="https://playwright.dev/docs/api/class-page">واجهة الصفحة</a> عن <code>page.consoleMessages()</code> و<code>page.pageErrors()</code>، وهما أنسب بكثير من توصيل جامعي أحداث خاصين بك في كل مرة يصبح فيها اختبار ما صاخبًا. وهذا يتناسب جيدًا مع <a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-trace-viewer">عارض آثار Playwright</a>: فالآثار تبقى وثيقة الأدلة الرئيسية، لكنك أحيانًا تريد تشريحًا سريعًا لما بعد الحادثة داخل شيفرة الاختبار مباشرة.</p>
<p>النمط المفيد ليس «أفرغ كل رسالة إلى الأبد». النمط المفيد هو «التقط العدّادات الحالية، نفّذ الفعل الخطير، ثم افحص ما أُضيف».</p>
<p>استخدم هذه الواجهات عندما:</p>
<ul>
<li>تنجح نقرة ما لكن الصفحة تسجّل بهدوء <code>console.error(...)</code> فيفشل التحقق المرئي بعد ثلاث خطوات</li>
<li>ينفجر مسار الحفظ أحيانًا في المتصفح باستثناء غير ملتقط، لكن الأثر أكبر من الأدلة التي تحتاجها في المحاولة الأولى</li>
<li>تريد أن يفشل اختبار برسالة «رمت الصفحة استثناءً بعد النشر» بدلًا من «كان يُتوقع أن يكون العنوان مرئيًا»</li>
</ul>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> messageCountBefore = (<span class="hljs-keyword">await</span> page.<span class="hljs-title function_">consoleMessages</span>()).<span class="hljs-property">length</span>;
<span class="hljs-keyword">const</span> errorCountBefore = (<span class="hljs-keyword">await</span> page.<span class="hljs-title function_">pageErrors</span>()).<span class="hljs-property">length</span>;

<span class="hljs-keyword">await</span> page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Publish&#x27;</span> }).<span class="hljs-title function_">click</span>();

<span class="hljs-keyword">const</span> consoleMessages = (<span class="hljs-keyword">await</span> page.<span class="hljs-title function_">consoleMessages</span>()).<span class="hljs-title function_">slice</span>(messageCountBefore);
<span class="hljs-keyword">const</span> pageErrors = (<span class="hljs-keyword">await</span> page.<span class="hljs-title function_">pageErrors</span>()).<span class="hljs-title function_">slice</span>(errorCountBefore);

<span class="hljs-title function_">expect</span>(pageErrors).<span class="hljs-title function_">toHaveLength</span>(<span class="hljs-number">0</span>);
<span class="hljs-title function_">expect</span>(consoleMessages.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">message</span>) =&gt;</span> message.<span class="hljs-title function_">type</span>())).<span class="hljs-property">not</span>.<span class="hljs-title function_">toContain</span>(<span class="hljs-string">&#x27;error&#x27;</span>);
</code></pre>
<p>هذه هي الحركة كاملة:</p>
<ul>
<li>تعطيك <code>consoleMessages()</code> و<code>pageErrors()</code> أحدث سجل محدود الحجم من الصفحة</li>
<li>تحتفظ الواجهة بآخر 200 رسالة فقط، لذا فهذه مخصصة لتشريح مركّز لما بعد الحادثة، لا للاحتفاظ الدائم بالسجلات</li>
<li>العدّ قبل الفعل الخطير والتقطيع بعده يمنحك رؤية بسيطة لسؤال «ما الذي تغيّر؟» دون بناء ناقل أحداث خاص بك</li>
</ul>
<blockquote>
<p><strong>حد الـ 200 رسالة</strong></p>
<p>لأن المخزن المؤقت محدود بنحو 200 رسالة، فإن نمط «العدّ قبل ثم التقطيع بعد» ينكسر بهدوء إذا أنتج الفعل قيد الاختبار أكثر من <code>200 - messageCountBefore</code> رسالة — فتسقط الرسائل الأقدم ويشير فهرس التقطيع إلى الموضع الخطأ. للأفعال الصاخبة، استخدم الخيار <code>{ filter: 'since-navigation' }</code> مع <code>consoleMessages()</code> أو أضف علامة تنقّل صريحة قبل الخطوة الخطيرة.</p>
</blockquote>
<p>هذا ليس بديلًا عن عارض الآثار. إنه طريقة جيدة لجعل الاختبار يفشل بشيء أكثر إفادة من «كان يُتوقع أن تكون القيمة true لكنها false».</p>
<h2 id="requestgc-is-how-you-stop-hand-waving-about-leaks-requestgc-هي-طريقتك-للتوقف-عن-التلويح-باليد-في-مسألة-التسريبات"><bdi><code>requestGC()</code> is how you stop hand-waving about leaks (<code>requestGC</bdi>()</code> هي طريقتك للتوقف عن التلويح باليد في مسألة التسريبات)</h2>
<p>تكشف <a href="https://playwright.dev/docs/api/class-page#page-request-gc">واجهة الصفحة</a> أيضًا عن <code>page.requestGC()</code>، وهو ما يبدو منخفض المستوى بشكل مريب حتى تتذكر أن <strong>leaks (التسريبات)</strong> الذاكرة تُشخَّص عادة بالإحساس والإنكار. وهذا يتناسب طبيعيًا مع <a href="https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation">الحالة الحتمية وعزل الاختبارات</a>: إذا كان يُفترض بالصفحة أن تُسقط كائنًا ما بعد التنقّل أو بعد التهيئة، فيمكنك التحقق بدلًا من التخمين.</p>
<p>استخدم هذا عندما:</p>
<ul>
<li>يُنشأ مربّع حوار أو محرّر أو نسخة رسم بياني ثم يُدمَّر مرارًا وتكرارًا، وتشك في أن النسخ القديمة تبقى عالقة</li>
<li>يُفترض بانتقال مسار ما أن ينهي اشتراكات أو مراقبات أو عناصر واجهة ثقيلة، وتريد فحصًا صارمًا واحدًا بدلًا من تلويح باليد في مراجعة الشيفرة</li>
<li>تحقق في «التشغيل الخامس أبطأ من الأول» وتحتاج فحص تسريب ضيقًا قبل اللجوء إلى تنميط المتصفح الكامل</li>
</ul>
<p>توضح الوثائق النمط الصحيح: احتفظ بـ <code>WeakRef</code>، اطلب جمع القمامة، ثم أكّد أن الكائن قد اختفى.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">await</span> page.<span class="hljs-title function_">evaluate</span>(<span class="hljs-function">() =&gt;</span> {
  globalThis.<span class="hljs-property">dialogWeakRef</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">WeakRef</span>(<span class="hljs-variable language_">window</span>.<span class="hljs-property">__testDialog</span>);
  <span class="hljs-variable language_">window</span>.<span class="hljs-property">__testDialog</span> = <span class="hljs-literal">undefined</span>;
});

<span class="hljs-keyword">await</span> page.<span class="hljs-title function_">requestGC</span>();

<span class="hljs-keyword">const</span> leaked = <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">evaluate</span>(<span class="hljs-function">() =&gt;</span> !!globalThis.<span class="hljs-property">dialogWeakRef</span>.<span class="hljs-title function_">deref</span>());
<span class="hljs-title function_">expect</span>(leaked).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">false</span>);
</code></pre>
<p>هذا لا يزال استدلالًا تقريبيًا. فجمع القمامة ليس عهدًا مقدّسًا بأن كل كائن غير قابل للوصول قد زال فورًا. لكنه إشارة حقيقية، وهذا أفضل بالفعل من معظم فحوص التسريب التي تصدرها الفرق.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## Playwright debugging APIs</span>

<span class="hljs-bullet">-</span> Use <span class="hljs-code">\`page.consoleMessages()\`</span> and <span class="hljs-code">\`page.pageErrors()\`</span> for focused
  postmortems, not as permanent log dumping infrastructure.
<span class="hljs-bullet">-</span> If a test needs to assert on new console noise or browser errors, read
  the current buffers first, perform the risky action, then inspect the
  new slice.
<span class="hljs-bullet">-</span> Use <span class="hljs-code">\`page.requestGC()\`</span> only for explicit leak checks where the page
  code exposes a <span class="hljs-code">\`WeakRef\`</span> or similarly testable handle.
</code></pre>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>واجهات Playwright المتقدمة المفيدة ليست تلك الطريفة. إنها تلك التي تجعل الإخفاقات أسهل في التفسير وفحوص التسريب أصعب في التملّص منها بالتّلويح باليد.</p>
<h2 id="further-reading-قراءة-إضافية"><bdi>Further reading </bdi>(قراءة إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/visual-regression-as-a-feedback-loop">الانحدار البصري كحلقة تغذية راجعة</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/recording-hars-for-network-isolation">تسجيل ملفات HAR لعزل الشبكة</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-ui-mode">وضع واجهة Playwright</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-trace-viewer">عارض آثار Playwright</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation">الحالة الحتمية وعزل الاختبارات</a></li>
<li><a href="https://playwright.dev/docs/api/class-page">واجهة الصفحة</a></li>
</ul>
`,o={book:s,chapter:e,chapterTitle:a,slug:n,title:t,headings:l,html:p};export{s as book,e as chapter,a as chapterTitle,o as default,l as headings,p as html,n as slug,t as title};
