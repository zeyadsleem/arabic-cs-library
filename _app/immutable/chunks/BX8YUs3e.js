const s="kinney",n="testing",a="مدخل إلى الاختبارات",e="setting-up-and-tearing-down-with-hooks",t="خطّافات قبل وبعد",l=[{depth:2,id:"why-use-hooks-لماذا-تستخدم-الخطافات",text:"Why Use Hooks? (لماذا تستخدم الخطّافات؟)"},{depth:2,id:"example-1-using-beforeeach-and-aftereach-المثال-1-استخدام-beforeeach-وaftereach",text:"Example 1: Using beforeEach and afterEach (المثال 1: استخدام beforeEach وafterEach)"},{depth:3,id:"solution-use-the-beforeeach-hook-الحل-استخدام-الخطاف-beforeeach",text:"Solution: Use the beforeEach Hook (الحل: استخدام الخطّاف beforeEach)"},{depth:2,id:"using-beforeall-and-afterall-استخدام-beforeall-وafterall",text:"Using beforeAll and afterAll (استخدام beforeAll وafterAll)"},{depth:2,id:"nesting-hooks-with-describe-تداخل-الخطافات-مع-describe",text:"Nesting Hooks with describe (تداخل الخطّافات مع describe)"},{depth:3,id:"example-4-asynchronous-hooks-المثال-4-الخطافات-غير-المتزامنة",text:"Example 4: Asynchronous Hooks (المثال 4: الخطّافات غير المتزامنة)"},{depth:2,id:"some-best-practices-with-hooks-in-vitest-بعض-أفضل-الممارسات-مع-الخطافات-في-vitest",text:"Some Best Practices with Hooks in Vitest (بعض أفضل الممارسات مع الخطّافات في Vitest)"},{depth:2,id:"common-pitfalls-المزالق-الشائعة",text:"Common Pitfalls (المزالق الشائعة)"}],c=`<p><strong>hooks (الخطّافات)</strong> هي دوال تعمل في مراحل محدّدة من <strong>lifecycle (دورة حياة)</strong> تنفيذ اختباراتك. تتيح لك أداء <strong>setup (التهيئة)</strong> و<strong>teardown (التفكيك)</strong>، بما يضمن أن كل اختبار يعمل في بيئة متّسقة. ويوفّر Vitest عدّة خطّافات تحاكي تلك الموجودة في أطر الاختبار الأخرى:</p>
<ul>
<li><code>beforeAll</code>: يعمل مرة واحدة قبل كل الاختبارات في مجموعة الاختبارات.</li>
<li><code>afterAll</code>: يعمل مرة واحدة بعد كل الاختبارات في مجموعة الاختبارات.</li>
<li><code>beforeEach</code>: يعمل قبل كل اختبار في مجموعة الاختبارات.</li>
<li><code>afterEach</code>: يعمل بعد كل اختبار في مجموعة الاختبارات.</li>
</ul>
<h2 id="why-use-hooks-لماذا-تستخدم-الخطافات"><bdi>Why Use Hooks? </bdi>(لماذا تستخدم الخطّافات؟)</h2>
<ul>
<li><strong>setup and teardown (التهيئة والتفكيك)</strong>: جهّز بيئة الاختبار قبل تشغيل الاختبارات ونظّف بعدها.</li>
<li><strong>avoiding duplicated code (تجنّب تكرار الشيفرة)</strong>: شارك شيفرة التهيئة المشتركة بين اختبارات متعددة.</li>
<li><strong>test isolation (عزل الاختبارات)</strong>: اضمن ألّا تتداخل الاختبارات مع بعضها بإعادة ضبط الحالة قبل كل اختبار.</li>
<li><strong>readability (تحسين القراءة)</strong>: أبقِ الاختبارات مركّزة على التحقّقات بدلًا من تفاصيل التهيئة.</li>
</ul>
<h2 id="example-1-using-beforeeach-and-aftereach-المثال-1-استخدام-beforeeach-وaftereach"><bdi>Example 1: Using <code>beforeEach</code> and <code>afterEach</code> </bdi>(المثال 1: استخدام <code>beforeEach</code> و<code>afterEach</code>)</h2>
<p>لنفترض أنك تختبر كائن عدّاد بسيطًا:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// counter.js</span>
<span class="hljs-keyword">let</span> value = <span class="hljs-number">0</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> counter = {
  <span class="hljs-keyword">get</span> <span class="hljs-title function_">value</span>() {
    <span class="hljs-keyword">return</span> value;
  },
  <span class="hljs-title function_">increment</span>(<span class="hljs-params"></span>) {
    value++;
  },
  <span class="hljs-title function_">decrement</span>(<span class="hljs-params"></span>) {
    value--;
  },
  <span class="hljs-title function_">reset</span>(<span class="hljs-params"></span>) {
    value = <span class="hljs-number">0</span>;
  },
};
</code></pre>
<p>هذه الاختبارات ستفشل لأن العدّاد سيحتفظ بالحالة بين الاختبارات.</p>
<pre><code class="language-javascript"><span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;Counter&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;starts at zero&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(counter.<span class="hljs-property">value</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">0</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;can increment&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    counter.<span class="hljs-title function_">increment</span>();
    <span class="hljs-title function_">expect</span>(counter.<span class="hljs-property">value</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">1</span>);
  });

  <span class="hljs-comment">// Let&#x27;s get this test to *not* fail.</span>
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;can decrement&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    counter.<span class="hljs-title function_">increment</span>();
    counter.<span class="hljs-title function_">decrement</span>();
    <span class="hljs-title function_">expect</span>(counter.<span class="hljs-property">value</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">0</span>);
  });
});
</code></pre>
<p>لمزيد من المتعة، جرّب <code>describe.shuffle</code> لتراه يدخل في بعض الحالات الغريبة الأخرى.</p>
<h3 id="solution-use-the-beforeeach-hook-الحل-استخدام-الخطاف-beforeeach"><bdi>Solution: Use the <code>beforeEach</code> Hook </bdi>(الحل: استخدام الخطّاف <code>beforeEach</code>)</h3>
<pre><code class="language-javascript"><span class="hljs-comment">// counter.test.js</span>
<span class="hljs-keyword">import</span> { expect, test, beforeEach } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;
<span class="hljs-keyword">import</span> { counter } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./counter&#x27;</span>;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;Counter&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">beforeEach</span>(<span class="hljs-function">() =&gt;</span> {
    counter.<span class="hljs-title function_">reset</span>();
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;starts at zero&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(counter.<span class="hljs-property">value</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">0</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;can increment&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    counter.<span class="hljs-title function_">increment</span>();
    <span class="hljs-title function_">expect</span>(counter.<span class="hljs-property">value</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">1</span>);
  });

  <span class="hljs-comment">// Let&#x27;s get this test to *not* fail.</span>
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;can decrement&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    counter.<span class="hljs-title function_">increment</span>();
    counter.<span class="hljs-title function_">decrement</span>();
    <span class="hljs-title function_">expect</span>(counter.<span class="hljs-property">value</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">0</span>);
  });
});
</code></pre>
<ul>
<li>يعيد الخطّاف <code>beforeEach</code> ضبط العدّاد إلى الصفر قبل كل اختبار.</li>
<li>يمكن لكل اختبار أن يفترض أن العدّاد يبدأ من الصفر، بما يضمن عزل الاختبارات.</li>
</ul>
<h2 id="using-beforeall-and-afterall-استخدام-beforeall-وafterall"><bdi>Using <code>beforeAll</code> and <code>afterAll</code> </bdi>(استخدام <code>beforeAll</code> و<code>afterAll</code>)</h2>
<p>لنفترض أن لديك اختبارات تتطلّب إعداد اتصال بقاعدة بيانات:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// db.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> db = {
  <span class="hljs-attr">connect</span>: <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-comment">/* … */</span>
  },
  <span class="hljs-attr">disconnect</span>: <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-comment">/* … */</span>
  },
  <span class="hljs-attr">clear</span>: <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-comment">/* … */</span>
  },
};
</code></pre>
<p>إليك مثالًا ممتعًا على شكل مجموعة اختبارات قد تستخدم الخطّافات.</p>
<pre><code class="language-javascript"><span class="hljs-comment">// db.test.js</span>
<span class="hljs-keyword">import</span> { expect, test, beforeAll, afterAll, beforeEach } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;
<span class="hljs-keyword">import</span> { db } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./db&#x27;</span>;

<span class="hljs-title function_">beforeAll</span>(<span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-comment">// Arrange: Connect to the database once before all tests</span>
  <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">connect</span>();
});

<span class="hljs-title function_">afterAll</span>(<span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-comment">// Cleanup: Disconnect from the database after all tests</span>
  <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">disconnect</span>();
});

<span class="hljs-title function_">beforeEach</span>(<span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-comment">// Arrange: Clear the database before each test</span>
  <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">clear</span>();
});

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;fetches data from the database&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-comment">// Act: Insert test data and fetch it</span>
  <span class="hljs-comment">// Assert: Verify the fetched data</span>
});

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;updates data in the database&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-comment">// Act: Update test data</span>
  <span class="hljs-comment">// Assert: Verify the data was updated</span>
});
</code></pre>
<p><strong>الشرح:</strong></p>
<ul>
<li>يتّصل <code>beforeAll</code> بقاعدة البيانات مرة واحدة قبل تشغيل الاختبارات.</li>
<li>يقطع <code>afterAll</code> الاتصال بقاعدة البيانات بعد اكتمال كل الاختبارات.</li>
<li>يُفرغ <code>beforeEach</code> قاعدة البيانات قبل كل اختبار لضمان حالة نظيفة.</li>
</ul>
<h2 id="nesting-hooks-with-describe-تداخل-الخطافات-مع-describe"><bdi>Nesting Hooks with <code>describe</code> </bdi>(تداخل الخطّافات مع <code>describe</code>)</h2>
<p>عند تنظيم الاختبارات في مجموعات باستخدام <code>describe</code>، يمكن أن تكون لديك خطّافات تنطبق على تلك المجموعة وحدها.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { test, expect, describe, beforeEach } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;

<span class="hljs-keyword">let</span> data;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;Group 1&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">beforeEach</span>(<span class="hljs-function">() =&gt;</span> {
    data = { <span class="hljs-attr">value</span>: <span class="hljs-number">1</span> };
  });

  <span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;data value is 1&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(data.<span class="hljs-property">value</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">1</span>);
  });
});

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;Group 2&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">beforeEach</span>(<span class="hljs-function">() =&gt;</span> {
    data = { <span class="hljs-attr">value</span>: <span class="hljs-number">2</span> };
  });

  <span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;data value is 2&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(data.<span class="hljs-property">value</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">2</span>);
  });
});
</code></pre>
<p><strong>الشرح:</strong></p>
<ul>
<li>لكل كتلة <code>describe</code> خطّاف <code>beforeEach</code> خاص بها.</li>
<li>يُضبط المتغيّر <code>data</code> بقيمة مختلفة لكل مجموعة، بما يعزل الاختبارات.</li>
</ul>
<h3 id="example-4-asynchronous-hooks-المثال-4-الخطافات-غير-المتزامنة"><bdi>Example 4: Asynchronous Hooks </bdi>(المثال 4: الخطّافات غير المتزامنة)</h3>
<p>يمكن أن تكون الخطّافات غير متزامنة، بما يتيح لك أداء عمليات مثل جلب البيانات أو انتظار الوعود.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { test, expect, beforeEach } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;

<span class="hljs-keyword">let</span> user;

<span class="hljs-title function_">beforeEach</span>(<span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-comment">// Simulate fetching user data</span>
  user = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetchUser</span>();
});

<span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;user name is Alice&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">expect</span>(user.<span class="hljs-property">name</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-string">&#x27;Alice&#x27;</span>);
});

<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">fetchUser</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">return</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Promise</span>(<span class="hljs-function">(<span class="hljs-params">resolve</span>) =&gt;</span> {
    <span class="hljs-built_in">setTimeout</span>(<span class="hljs-function">() =&gt;</span> {
      <span class="hljs-title function_">resolve</span>({ <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Alice&#x27;</span> });
    }, <span class="hljs-number">100</span>);
  });
}
</code></pre>
<p><strong>الشرح:</strong></p>
<ul>
<li>الخطّاف <code>beforeEach</code> مُعلَّم بـ<code>async</code> وينتظر <code>fetchUser</code>.</li>
<li>يمكن للاختبارات أن تعتمد على توفّر <code>user</code> واحتوائه على البيانات.</li>
</ul>
<h2 id="some-best-practices-with-hooks-in-vitest-بعض-أفضل-الممارسات-مع-الخطافات-في-vitest"><bdi>Some Best Practices with Hooks in Vitest </bdi>(بعض أفضل الممارسات مع الخطّافات في Vitest)</h2>
<ul>
<li><strong>أبقِ الخطّافات خفيفة</strong>: تجنّب وضع منطق كثير في الخطّافات. ينبغي أن تهيّئ البيئة، لا أن تؤدّي عمليات معقّدة.</li>
<li><strong>استخدم الخطّاف المناسب</strong>: اختر <code>beforeAll</code> أو <code>beforeEach</code> بناءً على ما إذا كانت التهيئة تحتاج إلى العمل مرة واحدة أو قبل كل اختبار.</li>
<li><strong>test isolation (عزل الاختبارات)</strong>: اضمن إعادة ضبط الحالة بين الاختبارات لمنع <strong>flaky tests (الاختبارات المتذبذبة)</strong>.</li>
<li><strong>تجنّب الحالة المشتركة</strong>: كن حذرًا مع المتغيّرات العامة. إن استخدمتها، فتأكّد من إدارتها بشكل سليم داخل الخطّافات.</li>
<li><strong>تعامل مع الشيفرة غير المتزامنة بشكل صحيح</strong>: استخدم <code>async</code>/<code>await</code> في الخطّافات عند التعامل مع عمليات غير متزامنة.</li>
<li><strong>معالجة الأخطاء في الخطّافات</strong>: إذا فشل خطّاف، سيتخطّى Vitest الاختبارات في تلك المجموعة. تأكّد من معالجة الأخطاء بشكل مناسب.</li>
</ul>
<h2 id="common-pitfalls-المزالق-الشائعة"><bdi>Common Pitfalls </bdi>(المزالق الشائعة)</h2>
<ul>
<li><strong>نسيان إعادة الوعد أو انتظاره</strong>: إذا كانت لديك شيفرة غير متزامنة في خطّافاتك، فتأكّد من إعادة الوعد أو استخدام <code>async</code>/<code>await</code>.</li>
<li><strong>الإفراط في استخدام الخطّافات العامة</strong>: وضع منطق كثير في <code>beforeAll</code> قد يؤدي إلى اختبارات يصعب فهمها أو تنقيحها.</li>
<li><strong>عدم التنظيف</strong>: الفشل في إعادة ضبط الموارد أو تنظيفها قد يجعل الاختبارات تتداخل مع بعضها.</li>
</ul>
`,p={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:l,html:c};export{s as book,n as chapter,a as chapterTitle,p as default,l as headings,c as html,e as slug,t as title};
