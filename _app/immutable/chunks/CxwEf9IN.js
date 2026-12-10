const s="kinney",n="testing",t="مدخل إلى الاختبارات",a="snapshot-testing",e="اختبار اللقطات (Snapshot Testing)",p=[{depth:2,id:"what-is-snapshot-testing-ما-هو-اختبار-اللقطات",text:"What is Snapshot Testing? (ما هو اختبار اللقطات؟)"},{depth:2,id:"how-does-snapshot-testing-work-in-vitest-كيف-يعمل-اختبار-اللقطات-في-vitest",text:"How Does Snapshot Testing Work in Vitest? (كيف يعمل اختبار اللقطات في Vitest؟)"},{depth:2,id:"setting-up-snapshot-testing-إعداد-اختبار-اللقطات",text:"Setting Up Snapshot Testing (إعداد اختبار اللقطات)"},{depth:2,id:"updating-snapshots-تحديث-اللقطات",text:"Updating Snapshots (تحديث اللقطات)"},{depth:2,id:"best-practices-for-snapshot-testing-أفضل-الممارسات-لاختبار-اللقطات",text:"Best Practices for Snapshot Testing (أفضل الممارسات لاختبار اللقطات)"},{depth:3,id:"keep-snapshots-readable-أبق-اللقطات-قابلة-للقراءة",text:"Keep Snapshots Readable (أبقِ اللقطات قابلة للقراءة)"},{depth:3,id:"use-descriptive-test-names-استخدم-أسماء-اختبارات-وصفية",text:"Use Descriptive Test Names (استخدم أسماء اختبارات وصفية)"},{depth:3,id:"review-snapshots-during-code-reviews-راجع-اللقطات-أثناء-مراجعات-الشيفرة",text:"Review Snapshots During Code Reviews (راجع اللقطات أثناء مراجعات الشيفرة)"},{depth:3,id:"limit-snapshot-size-حد-من-حجم-اللقطة",text:"Limit Snapshot Size (حدّ من حجم اللقطة)"},{depth:3,id:"combine-with-other-assertions-ادمجها-مع-تحققات-أخرى",text:"Combine with Other Assertions (ادمجها مع تحققات أخرى)"},{depth:2,id:"when-are-snapshots-beneficial-متى-تكون-اللقطات-مفيدة",text:"When Are Snapshots Beneficial? (متى تكون اللقطات مفيدة؟)"},{depth:3,id:"rapid-feedback-on-ui-changes-تغذية-راجعة-سريعة-على-تغييرات-واجهة-المستخدم",text:"Rapid Feedback on UI Changes (تغذية راجعة سريعة على تغييرات واجهة المستخدم)"},{depth:3,id:"testing-serializations-اختبار-التسلسل",text:"Testing Serializations (اختبار التسلسل)"},{depth:3,id:"complex-outputs-مخرجات-معقدة",text:"Complex Outputs (مخرجات معقدة)"},{depth:2,id:"potential-pitfalls-of-snapshot-testing-المزالق-المحتملة-لاختبار-اللقطات",text:"Potential Pitfalls of Snapshot Testing (المزالق المحتملة لاختبار اللقطات)"},{depth:3,id:"brittle-snapshots-لقطات-هشة",text:"Brittle Snapshots (لقطات هشة)"},{depth:3,id:"over-reliance-on-snapshots-الاعتماد-المفرط-على-اللقطات",text:"Over-reliance on Snapshots (الاعتماد المفرط على اللقطات)"},{depth:3,id:"large-and-unwieldy-snapshots-لقطات-كبيرة-وعصية-على-الإدارة",text:"Large and Unwieldy Snapshots (لقطات كبيرة وعصية على الإدارة)"},{depth:3,id:"ignoring-snapshot-failures-تجاهل-إخفاقات-اللقطات",text:"Ignoring Snapshot Failures (تجاهل إخفاقات اللقطات)"},{depth:2,id:"strategies-to-manage-brittle-snapshots-استراتيجيات-لإدارة-اللقطات-الهشة",text:"Strategies to Manage Brittle Snapshots (استراتيجيات لإدارة اللقطات الهشة)"},{depth:3,id:"use-inline-snapshots-استخدم-اللقطات-المضمنة",text:"Use Inline Snapshots (استخدم اللقطات المضمّنة)"},{depth:3,id:"customize-snapshot-serialization-تخصيص-تسلسل-اللقطات",text:"Customize Snapshot Serialization (تخصيص تسلسل اللقطات)"},{depth:3,id:"use-property-matchers-استخدم-مطابقات-الخصائص",text:"Use Property Matchers (استخدم مطابقات الخصائص)"},{depth:2,id:"examples-in-practice-أمثلة-عملية",text:"Examples in Practice (أمثلة عملية)"},{depth:3,id:"testing-api-responses-اختبار-استجابات-واجهة-برمجة-التطبيقات",text:"Testing API Responses (اختبار استجابات واجهة برمجة التطبيقات)"},{depth:3,id:"testing-generated-markup-اختبار-الترميز-المولد",text:"Testing Generated Markup (اختبار الترميز المولّد)"},{depth:2,id:"conclusion-الخلاصة",text:"Conclusion (الخلاصة)"}],l=`<p><strong>snapshot testing (اختبار اللقطات)</strong> تقنية قوية في اختبار البرمجيات تلتقط مخرجات قطعة من الشيفرة وتقارنها بلقطة مرجعية مخزّنة إلى جانب الاختبار. إذا تغيرت المخرجات، يفشل الاختبار، منبّهًا المطورين إلى تغييرات غير متوقعة في قاعدة الشيفرة.</p>
<p>يستكشف هذا المقال كيفية تنفيذ اختبار اللقطات باستخدام Vitest، إطار اختبار وحدات سريع لتطبيقات JavaScript الحديثة. سنناقش أفضل الممارسات والفوائد والمزالق المحتملة، بما يساعدك على فهم متى تستخدم اللقطات بفعالية.</p>
<h2 id="what-is-snapshot-testing-ما-هو-اختبار-اللقطات"><bdi>What is Snapshot Testing? </bdi>(ما هو اختبار اللقطات؟)</h2>
<p>يتضمن اختبار اللقطات حفظ مخرجات دالة أو مكوّن ومقارنتها بـ«لقطة» محفوظة في تشغيلات الاختبار اللاحقة. إنه مفيد بشكل خاص لاختبار المخرجات المعقدة أو الكبيرة، مثل الكائنات المتسلسلة أو بنى HTML أو استجابات واجهات برمجة التطبيقات.</p>
<h2 id="how-does-snapshot-testing-work-in-vitest-كيف-يعمل-اختبار-اللقطات-في-vitest"><bdi>How Does Snapshot Testing Work in Vitest? </bdi>(كيف يعمل اختبار اللقطات في Vitest؟)</h2>
<p>يوفر Vitest دعمًا مدمجًا لاختبار اللقطات. عندما تشغّل اختبارًا يتضمن <code>expect(value).toMatchSnapshot()</code>، سيقوم Vitest بما يلي:</p>
<ol>
<li>توليد ملف لقطة (إن لم يكن موجودًا) يحتوي القيمة المتسلسلة.</li>
<li>في التشغيلات اللاحقة، مقارنة القيمة الحالية باللقطة المحفوظة.</li>
<li>الإبلاغ عن أي اختلافات كإخفاقات اختبار.</li>
</ol>
<h2 id="setting-up-snapshot-testing-إعداد-اختبار-اللقطات"><bdi>Setting Up Snapshot Testing </bdi>(إعداد اختبار اللقطات)</h2>
<p><strong>مثال أساسي:</strong></p>
<pre><code class="language-javascript"><span class="hljs-comment">// formatter.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">formatUser</span>(<span class="hljs-params">user</span>) {
  <span class="hljs-keyword">return</span> <span class="hljs-string">\`User: <span class="hljs-subst">\${user.name}</span>, Age: <span class="hljs-subst">\${user.age}</span>\`</span>;
}
</code></pre>
<p><strong>اختبار مع لقطة:</strong></p>
<pre><code class="language-javascript"><span class="hljs-comment">// formatter.test.js</span>
<span class="hljs-keyword">import</span> { test, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;
<span class="hljs-keyword">import</span> { formatUser } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./formatter&#x27;</span>;

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;formats user information correctly&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-keyword">const</span> user = { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Alice&#x27;</span>, <span class="hljs-attr">age</span>: <span class="hljs-number">30</span> };
  <span class="hljs-keyword">const</span> formattedUser = <span class="hljs-title function_">formatUser</span>(user);
  <span class="hljs-title function_">expect</span>(formattedUser).<span class="hljs-title function_">toMatchSnapshot</span>();
});
</code></pre>
<p><strong>الشرح:</strong></p>
<ul>
<li>في المرة الأولى التي يعمل فيها الاختبار، ينشئ Vitest ملف لقطة يحتوي مخرجات <code>formatUser(user)</code>.</li>
<li>في التشغيلات اللاحقة، يقارن Vitest المخرجات باللقطة.</li>
<li>إذا تغيرت المخرجات، يفشل الاختبار.</li>
</ul>
<h2 id="updating-snapshots-تحديث-اللقطات"><bdi>Updating Snapshots </bdi>(تحديث اللقطات)</h2>
<p>عند إجراء تغييرات مقصودة على المخرجات، يمكنك تحديث اللقطات:</p>
<ul>
<li>شغّل <code>vitest -u</code> أو <code>vitest --update</code> لتحديث كل اللقطات.</li>
<li>بدلًا من ذلك، حدّث اللقطات تفاعليًا عند المطالبة.</li>
</ul>
<h2 id="best-practices-for-snapshot-testing-أفضل-الممارسات-لاختبار-اللقطات"><bdi>Best Practices for Snapshot Testing </bdi>(أفضل الممارسات لاختبار اللقطات)</h2>
<h3 id="keep-snapshots-readable-أبق-اللقطات-قابلة-للقراءة"><bdi>Keep Snapshots Readable </bdi>(أبقِ اللقطات قابلة للقراءة)</h3>
<p>تأكد من أن ملفات اللقطات مقروءة للبشر:</p>
<ul>
<li>تجنب التقاط بيانات غير ضرورية.</li>
<li>نسّق الكائنات المعقدة للوضوح.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-javascript"><span class="hljs-title function_">expect</span>(<span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>(largeObject, <span class="hljs-literal">null</span>, <span class="hljs-number">2</span>)).<span class="hljs-title function_">toMatchSnapshot</span>();
</code></pre>
<h3 id="use-descriptive-test-names-استخدم-أسماء-اختبارات-وصفية"><bdi>Use Descriptive Test Names </bdi>(استخدم أسماء اختبارات وصفية)</h3>
<p>تساعد أسماء الاختبارات الواضحة في تحديد أي لقطة تقابل أي اختبار.</p>
<pre><code class="language-javascript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;formats user information with full details&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-comment">// Test code</span>
});
</code></pre>
<h3 id="review-snapshots-during-code-reviews-راجع-اللقطات-أثناء-مراجعات-الشيفرة"><bdi>Review Snapshots During Code Reviews </bdi>(راجع اللقطات أثناء مراجعات الشيفرة)</h3>
<p>تعامل مع تحديثات اللقطات بالتدقيق نفسه الذي تعامل به تغييرات الشيفرة:</p>
<ul>
<li>تحقق من أن التغييرات مقصودة.</li>
<li>تأكد من التحقيق في التغييرات غير المتوقعة.</li>
</ul>
<h3 id="limit-snapshot-size-حد-من-حجم-اللقطة"><bdi>Limit Snapshot Size </bdi>(حدّ من حجم اللقطة)</h3>
<p>اللقطات الكبيرة أصعب في المراجعة والصيانة:</p>
<ul>
<li>تجنب أخذ لقطات لكائنات أو استجابات كبيرة بأكملها.</li>
<li>ركّز على الأجزاء ذات الصلة من المخرجات.</li>
</ul>
<h3 id="combine-with-other-assertions-ادمجها-مع-تحققات-أخرى"><bdi>Combine with Other Assertions </bdi>(ادمجها مع تحققات أخرى)</h3>
<p>استخدم اللقطات إلى جانب تحققات صريحة للقيم الحرجة:</p>
<pre><code class="language-javascript"><span class="hljs-title function_">expect</span>(user.<span class="hljs-property">name</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-string">&#x27;Alice&#x27;</span>);
<span class="hljs-title function_">expect</span>(formattedUser).<span class="hljs-title function_">toMatchSnapshot</span>();
</code></pre>
<h2 id="when-are-snapshots-beneficial-متى-تكون-اللقطات-مفيدة"><bdi>When Are Snapshots Beneficial? </bdi>(متى تكون اللقطات مفيدة؟)</h2>
<h3 id="rapid-feedback-on-ui-changes-تغذية-راجعة-سريعة-على-تغييرات-واجهة-المستخدم"><bdi>Rapid Feedback on UI Changes </bdi>(تغذية راجعة سريعة على تغييرات واجهة المستخدم)</h3>
<ul>
<li><strong>use case (حالة الاستخدام)</strong>: اختبار HTML متسلسل أو مخرجات قوالب.</li>
<li><strong>benefit (الفائدة)</strong>: يكتشف بسرعة التغييرات غير المقصودة في المخرجات المصيّرة.</li>
</ul>
<h3 id="testing-serializations-اختبار-التسلسل"><bdi>Testing Serializations </bdi>(اختبار التسلسل)</h3>
<ul>
<li><strong>use case (حالة الاستخدام)</strong>: ضمان تسلسل الكائنات بشكل متسق.</li>
<li><strong>benefit (الفائدة)</strong>: يلتقط التغييرات في منطق التسلسل التي قد تؤثر في تخزين البيانات أو نقلها.</li>
</ul>
<h3 id="complex-outputs-مخرجات-معقدة"><bdi>Complex Outputs </bdi>(مخرجات معقدة)</h3>
<ul>
<li><strong>use case (حالة الاستخدام)</strong>: دوال تعيد بنى بيانات معقدة.</li>
<li><strong>benefit (الفائدة)</strong>: يبسّط الاختبار بتجنب العديد من التحققات الصريحة.</li>
</ul>
<h2 id="potential-pitfalls-of-snapshot-testing-المزالق-المحتملة-لاختبار-اللقطات"><bdi>Potential Pitfalls of Snapshot Testing </bdi>(المزالق المحتملة لاختبار اللقطات)</h2>
<h3 id="brittle-snapshots-لقطات-هشة"><bdi>Brittle Snapshots </bdi>(لقطات هشة)</h3>
<p><strong>المشكلة</strong>: قد تصبح اللقطات هشة إذا التقطت تغييرات غير ذات صلة، ما يؤدي إلى تحديثات غير ضرورية متكررة.</p>
<p><strong>الحل</strong>:</p>
<ul>
<li>أبقِ اللقطات مركّزة على مخرجات مستقرة.</li>
<li>استبعد البيانات الديناميكية مثل الطوابع الزمنية أو المعرّفات.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">const</span> user = { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Alice&#x27;</span>, <span class="hljs-attr">id</span>: <span class="hljs-number">12345</span>, <span class="hljs-attr">createdAt</span>: <span class="hljs-keyword">new</span> <span class="hljs-title class_">Date</span>() };
<span class="hljs-title function_">expect</span>(user).<span class="hljs-title function_">toMatchSnapshot</span>({
  <span class="hljs-attr">id</span>: expect.<span class="hljs-title function_">any</span>(<span class="hljs-title class_">Number</span>),
  <span class="hljs-attr">createdAt</span>: expect.<span class="hljs-title function_">any</span>(<span class="hljs-title class_">Date</span>),
});
</code></pre>
<h3 id="over-reliance-on-snapshots-الاعتماد-المفرط-على-اللقطات"><bdi>Over-reliance on Snapshots </bdi>(الاعتماد المفرط على اللقطات)</h3>
<p><strong>المشكلة</strong>: الاعتماد على اللقطات وحدها قد يؤدي إلى تفويت أخطاء إذا لم تُراجع تغييرات اللقطة بعناية.</p>
<p><strong>الحل</strong>:</p>
<ul>
<li>استخدم اللقطات مكمّلًا للتحققات الصريحة، لا بديلًا عنها.</li>
<li>راجع تغييرات اللقطات بانتظام أثناء مراجعات الشيفرة.</li>
</ul>
<h3 id="large-and-unwieldy-snapshots-لقطات-كبيرة-وعصية-على-الإدارة"><bdi>Large and Unwieldy Snapshots </bdi>(لقطات كبيرة وعصية على الإدارة)</h3>
<p><strong>المشكلة</strong>: اللقطات الكبيرة صعبة القراءة والصيانة، ما يقلل فعاليتها.</p>
<p><strong>الحل</strong>:</p>
<ul>
<li>حدّ من حجم اللقطات.</li>
<li>قسّم الاختبارات لتركّز على أجزاء محددة من المخرجات.</li>
</ul>
<h3 id="ignoring-snapshot-failures-تجاهل-إخفاقات-اللقطات"><bdi>Ignoring Snapshot Failures </bdi>(تجاهل إخفاقات اللقطات)</h3>
<p><strong>المشكلة</strong>: قد يصبح المطورون غير مبالين بإخفاقات اللقطات ويحدّثونها دون تحقيق مناسب.</p>
<p><strong>الحل</strong>:</p>
<ul>
<li>شجّع ثقافة الفحص الدقيق لتغييرات اللقطات.</li>
<li>حدّث اللقطات فقط عندما تكون التغييرات مقصودة ومفهومة.</li>
</ul>
<h2 id="strategies-to-manage-brittle-snapshots-استراتيجيات-لإدارة-اللقطات-الهشة"><bdi>Strategies to Manage Brittle Snapshots </bdi>(استراتيجيات لإدارة اللقطات الهشة)</h2>
<h3 id="use-inline-snapshots-استخدم-اللقطات-المضمنة"><bdi>Use Inline Snapshots </bdi>(استخدم اللقطات المضمّنة)</h3>
<p>يدعم Vitest اللقطات المضمّنة، التي تخزّن اللقطة داخل ملف الاختبار.</p>
<pre><code class="language-javascript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;formats user information correctly&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-keyword">const</span> user = { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Alice&#x27;</span>, <span class="hljs-attr">age</span>: <span class="hljs-number">30</span> };
  <span class="hljs-keyword">const</span> formattedUser = <span class="hljs-title function_">formatUser</span>(user);
  <span class="hljs-title function_">expect</span>(formattedUser).<span class="hljs-title function_">toMatchInlineSnapshot</span>(<span class="hljs-string">\`&quot;User: Alice, Age: 30&quot;\`</span>);
});
</code></pre>
<p><strong>الفوائد</strong>:</p>
<ul>
<li>مراجعة وصيانة اللقطات الصغيرة أسهل.</li>
<li>يقلل الحاجة إلى التنقل بين ملفات الاختبار واللقطات.</li>
</ul>
<h3 id="customize-snapshot-serialization-تخصيص-تسلسل-اللقطات"><bdi>Customize Snapshot Serialization </bdi>(تخصيص تسلسل اللقطات)</h3>
<p>نفّذ مسلسلات مخصصة (custom serializers) للتحكم في كيفية تسلسل الكائنات في اللقطات.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;

expect.<span class="hljs-title function_">addSnapshotSerializer</span>({
  <span class="hljs-attr">test</span>: <span class="hljs-function">(<span class="hljs-params">val</span>) =&gt;</span> val <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">Date</span>,
  <span class="hljs-attr">serialize</span>: <span class="hljs-function">(<span class="hljs-params">val</span>) =&gt;</span> val.<span class="hljs-title function_">toISOString</span>(),
});
</code></pre>
<p><strong>الفوائد</strong>:</p>
<ul>
<li>يوفر تسلسلًا متسقًا لأنواع بيانات معقدة أو مخصصة.</li>
<li>يقلل الضوضاء في اللقطات الناتجة عن بيانات غير ذات صلة.</li>
</ul>
<h3 id="use-property-matchers-استخدم-مطابقات-الخصائص"><bdi>Use Property Matchers </bdi>(استخدم مطابقات الخصائص)</h3>
<p>استخدم مطابقات مثل <code>expect.any()</code> لتجاهل الخصائص الديناميكية.</p>
<pre><code class="language-javascript"><span class="hljs-title function_">expect</span>(response).<span class="hljs-title function_">toMatchSnapshot</span>({
  <span class="hljs-attr">id</span>: expect.<span class="hljs-title function_">any</span>(<span class="hljs-title class_">Number</span>),
  <span class="hljs-attr">timestamp</span>: expect.<span class="hljs-title function_">any</span>(<span class="hljs-title class_">String</span>),
});
</code></pre>
<p><strong>الفوائد</strong>:</p>
<ul>
<li>يركّز اللقطة على البيانات ذات الصلة.</li>
<li>يمنع إخفاقات اللقطة بسبب تقلب متوقع.</li>
</ul>
<h2 id="examples-in-practice-أمثلة-عملية"><bdi>Examples in Practice </bdi>(أمثلة عملية)</h2>
<h3 id="testing-api-responses-اختبار-استجابات-واجهة-برمجة-التطبيقات"><bdi>Testing API Responses </bdi>(اختبار استجابات واجهة برمجة التطبيقات)</h3>
<pre><code class="language-javascript"><span class="hljs-comment">// apiClient.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">fetchData</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">&#x27;/api/data&#x27;</span>);
  <span class="hljs-keyword">return</span> response.<span class="hljs-title function_">json</span>();
}
</code></pre>
<p><strong>اختبار مع لقطة:</strong></p>
<pre><code class="language-javascript"><span class="hljs-comment">// apiClient.test.js</span>
<span class="hljs-keyword">import</span> { test, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;
<span class="hljs-keyword">import</span> { fetchData } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./apiClient&#x27;</span>;

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;fetches data correctly&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-keyword">const</span> data = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetchData</span>();
  <span class="hljs-title function_">expect</span>(data).<span class="hljs-title function_">toMatchSnapshot</span>({
    <span class="hljs-attr">id</span>: expect.<span class="hljs-title function_">any</span>(<span class="hljs-title class_">Number</span>),
    <span class="hljs-attr">createdAt</span>: expect.<span class="hljs-title function_">any</span>(<span class="hljs-title class_">String</span>),
  });
});
</code></pre>
<p><strong>الشرح</strong>:</p>
<ul>
<li>تُطابق الخصائص الديناميكية مثل <code>id</code> و<code>createdAt</code> باستخدام <code>expect.any()</code>.</li>
<li>تركّز اللقطة على البنية والمحتوى الثابت.</li>
</ul>
<h3 id="testing-generated-markup-اختبار-الترميز-المولد"><bdi>Testing Generated Markup </bdi>(اختبار الترميز المولّد)</h3>
<pre><code class="language-javascript"><span class="hljs-comment">// template.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">renderList</span>(<span class="hljs-params">items</span>) {
  <span class="hljs-keyword">return</span> <span class="hljs-string">\`&lt;ul&gt;<span class="hljs-subst">\${items.map((item) =&gt; <span class="hljs-string">\`&lt;li&gt;<span class="hljs-subst">\${item}</span>&lt;/li&gt;\`</span>).join(<span class="hljs-string">&#x27;&#x27;</span>)}</span>&lt;/ul&gt;\`</span>;
}
</code></pre>
<p><strong>اختبار مع لقطة:</strong></p>
<pre><code class="language-javascript"><span class="hljs-comment">// template.test.js</span>
<span class="hljs-keyword">import</span> { test, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;
<span class="hljs-keyword">import</span> { renderList } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./template&#x27;</span>;

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;renders list correctly&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-keyword">const</span> items = [<span class="hljs-string">&#x27;Apple&#x27;</span>, <span class="hljs-string">&#x27;Banana&#x27;</span>, <span class="hljs-string">&#x27;Cherry&#x27;</span>];
  <span class="hljs-keyword">const</span> html = <span class="hljs-title function_">renderList</span>(items);
  <span class="hljs-title function_">expect</span>(html).<span class="hljs-title function_">toMatchSnapshot</span>();
});
</code></pre>
<p><strong>الشرح</strong>:</p>
<ul>
<li>يلتقط HTML المصيّر للقائمة.</li>
<li>يكتشف بسرعة التغييرات في منطق تصيير القالب.</li>
</ul>
<h2 id="conclusion-الخلاصة"><bdi>Conclusion </bdi>(الخلاصة) <span class="content-anchor" id="conclusion"></span></h2>
<p>اختبار اللقطات مع Vitest أداة قيّمة للتحقق من المخرجات المعقدة بأقل جهد. بفهم متى تستخدم اللقطات وكيف تدير هشاشتها المحتملة، يمكنك تحسين فعالية مجموعة اختباراتك دون المساس بقابلية الصيانة.</p>
`,i={book:s,chapter:n,chapterTitle:t,slug:a,title:e,headings:p,html:l};export{s as book,n as chapter,t as chapterTitle,i as default,p as headings,l as html,a as slug,e as title};
