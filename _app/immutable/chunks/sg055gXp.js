const e="kinney",t="testing",s="مدخل إلى الاختبارات",n="mocking-best-practices",o="قائمة غير مكتملة بأفضل الممارسات للمحاكاة",i=[{depth:2,id:"mock-only-what-you-need-حاك-فقط-ما-تحتاجه",text:"Mock Only What You Need (حاكِ فقط ما تحتاجه)"},{depth:2,id:"reset-mocks-between-tests-أعد-ضبط-البدائل-المحاكاة-بين-الاختبارات",text:"Reset Mocks Between Tests (أعِد ضبط البدائل المُحاكاة بين الاختبارات)"},{depth:2,id:"use-spies-to-verify-interactions-استخدم-الجواسيس-للتحقق-من-التفاعلات",text:"Use Spies to Verify Interactions (استخدم الجواسيس للتحقق من التفاعلات)"},{depth:2,id:"keep-tests-readable-أبق-الاختبارات-قابلة-للقراءة",text:"Keep Tests Readable (أبقِ الاختبارات قابلة للقراءة)"},{depth:2,id:"be-cautious-with-global-mocks-توخ-الحذر-مع-المحاكاة-العامة",text:"Be Cautious with Global Mocks (توخَّ الحذر مع المحاكاة العامة)"},{depth:2,id:"common-pitfalls-and-how-to-avoid-them-المزالق-الشائعة-وكيف-تتجنبها",text:"Common Pitfalls and How to Avoid Them (المزالق الشائعة وكيف تتجنّبها)"},{depth:3,id:"overusing-mocks-الإفراط-في-استخدام-البدائل-المحاكاة",text:"Overusing Mocks (الإفراط في استخدام البدائل المُحاكاة)"},{depth:3,id:"mock-leakage-between-tests-تسرب-البدائل-المحاكاة-بين-الاختبارات",text:"Mock Leakage Between Tests (تسرّب البدائل المُحاكاة بين الاختبارات)"},{depth:3,id:"forgetting-to-restore-mocked-modules-نسيان-إعادة-الوحدات-المحاكاة",text:"Forgetting to Restore Mocked Modules (نسيان إعادة الوحدات المُحاكاة)"},{depth:3,id:"testing-implementation-details-اختبار-تفاصيل-التنفيذ",text:"Testing Implementation Details (اختبار تفاصيل التنفيذ)"}],l=`<p>لننظر في بعض أفضل الممارسات عند استخدام <a href="https://stevekinney.com/courses/testing/mocks">البدائل المُحاكاة</a>، و<a href="https://stevekinney.com/courses/testing/stubs">البدائل</a>، و<a href="https://stevekinney.com/courses/testing/spies">الجواسيس</a>، وأنواع أخرى من <a href="https://stevekinney.com/courses/testing/test-doubles">البدائل الاختبارية</a>.</p>
<h2 id="mock-only-what-you-need-حاك-فقط-ما-تحتاجه"><bdi>Mock Only What You Need </bdi>(حاكِ فقط ما تحتاجه)</h2>
<ul>
<li><strong>avoid over-mocking (تجنّب الإفراط في المحاكاة)</strong>: المحاكاة المفرطة قد تجعل الاختبارات أقل قيمة.</li>
<li><strong>mock external dependencies (حاكِ الاعتمادات الخارجية)</strong>: ركّز على محاكاة واجهات API وقواعد البيانات أو الوحدات الخارجة عن سيطرتك.</li>
</ul>
<h2 id="reset-mocks-between-tests-أعد-ضبط-البدائل-المحاكاة-بين-الاختبارات"><bdi>Reset Mocks Between Tests </bdi>(أعِد ضبط البدائل المُحاكاة بين الاختبارات)</h2>
<p><strong>ensure isolation (اضمن العزل)</strong>: استخدم <code>vi.clearAllMocks()</code> أو <code>vi.resetAllMocks()</code> داخل <code>afterEach</code> لإعادة ضبط البدائل المُحاكاة.</p>
<pre><code class="language-javascript"><span class="hljs-title function_">afterEach</span>(<span class="hljs-function">() =&gt;</span> {
  vi.<span class="hljs-title function_">clearAllMocks</span>();
});
</code></pre>
<h2 id="use-spies-to-verify-interactions-استخدم-الجواسيس-للتحقق-من-التفاعلات"><bdi>Use Spies to Verify Interactions </bdi>(استخدم الجواسيس للتحقق من التفاعلات)</h2>
<p><strong>when not to mock (متى لا تُحاكي)</strong>: إن أردت اختبار التنفيذ الفعلي مع التحقق من التفاعلات أيضًا، فاستخدم الجواسيس.</p>
<h2 id="keep-tests-readable-أبق-الاختبارات-قابلة-للقراءة"><bdi>Keep Tests Readable </bdi>(أبقِ الاختبارات قابلة للقراءة)</h2>
<ul>
<li><strong>descriptive names (أسماء وصفية)</strong>: سمِّ بدائلك المُحاكاة وجواسيسك بوضوح لتعزيز القراءة.</li>
<li><strong>arrange-act-assert pattern (نمط الترتيب-التنفيذ-التحقق)</strong>: نظّم الاختبارات في مراحل التهيئة والتنفيذ والتحقق.</li>
</ul>
<h2 id="be-cautious-with-global-mocks-توخ-الحذر-مع-المحاكاة-العامة"><bdi>Be Cautious with Global Mocks </bdi>(توخَّ الحذر مع المحاكاة العامة)</h2>
<ul>
<li><strong>restore global objects (أعِد الكائنات العامة)</strong>: عند محاكاة كائنات عامة (مثل <code>fetch</code> أو <code>console</code>)، احرص على إعادتها بعد الاختبار.</li>
</ul>
<h2 id="common-pitfalls-and-how-to-avoid-them-المزالق-الشائعة-وكيف-تتجنبها"><bdi>Common Pitfalls and How to Avoid Them </bdi>(المزالق الشائعة وكيف تتجنّبها)</h2>
<h3 id="overusing-mocks-الإفراط-في-استخدام-البدائل-المحاكاة"><bdi>Overusing Mocks </bdi>(الإفراط في استخدام البدائل المُحاكاة)</h3>
<p><strong>المشكلة</strong>: المحاكاة المفرطة قد تؤدي إلى اختبارات تنجح حتى عندما تكون الشيفرة معطوبة.</p>
<p><strong>الحل</strong>:</p>
<ul>
<li>حاكِ الاعتمادات الخارجية فقط.</li>
<li>اسمح للشيفرة قيد الاختبار بتنفيذ أكبر قدر ممكن من المنطق الحقيقي.</li>
</ul>
<h3 id="mock-leakage-between-tests-تسرب-البدائل-المحاكاة-بين-الاختبارات"><bdi>Mock Leakage Between Tests </bdi>(تسرّب البدائل المُحاكاة بين الاختبارات)</h3>
<p><strong>المشكلة</strong>: تحتفظ البدائل المُحاكاة بحالتها بين الاختبارات، مما يسبب سلوكًا غير متوقع.</p>
<p><strong>الحل</strong>:</p>
<ul>
<li>استخدم <code>vi.resetAllMocks()</code> أو <code>vi.clearAllMocks()</code> داخل خُطّاف <code>beforeEach</code> أو <code>afterEach</code>.</li>
</ul>
<h3 id="forgetting-to-restore-mocked-modules-نسيان-إعادة-الوحدات-المحاكاة"><bdi>Forgetting to Restore Mocked Modules </bdi>(نسيان إعادة الوحدات المُحاكاة)</h3>
<p><strong>المشكلة</strong>: تبقى الوحدات المُحاكاة قائمة عبر الاختبارات.</p>
<p><strong>الحل</strong>:</p>
<ul>
<li>استخدم <code>vi.resetModules()</code> لإعادة ضبط سجل الوحدات إن لزم. <code><span class="line"><span style="color:#82AAFF;font-style:italic">beforeEach</span><span style="color:#D6DEEB">(</span><span style="color:#D9F5DD">()</span><span style="color:#C792EA"> =&gt;</span><span style="color:#D6DEEB"> {</span></span>
<span class="line"><span style="color:#7FDBCA;font-style:italic"> vi</span><span style="color:#C792EA;font-style:italic">.</span><span style="color:#82AAFF;font-style:italic">resetModules</span><span style="color:#D6DEEB">();</span></span>
<span class="line"><span style="color:#D6DEEB">});</span></span></code></li>
</ul>
<h3 id="testing-implementation-details-اختبار-تفاصيل-التنفيذ"><bdi>Testing Implementation Details </bdi>(اختبار تفاصيل التنفيذ)</h3>
<p><strong>المشكلة</strong>: تنكسر الاختبارات عندما يتغير التنفيذ الداخلي، حتى لو بقي السلوك الخارجي كما هو.</p>
<p><strong>الحل</strong>:</p>
<ul>
<li>ركّز على اختبار المخرجات والآثار الجانبية.</li>
<li>استخدم البدائل المُحاكاة والجواسيس للتحقق من التفاعلات، لا من المنطق الداخلي.</li>
</ul>
`,a={book:e,chapter:t,chapterTitle:s,slug:n,title:o,headings:i,html:l};export{e as book,t as chapter,s as chapterTitle,a as default,i as headings,l as html,n as slug,o as title};
