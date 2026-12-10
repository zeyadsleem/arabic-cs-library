const s="kinney",a="storybook",n="بناء أنظمة التصميم في Storybook",e="accessibility-testing",t="اختبار إمكانية الوصول (Accessibility Testing)",o=[{depth:2,id:"running-accessibility-audits-in-your-test-suite-تشغيل-تدقيقات-إمكانية-الوصول-ضمن-مجموعة-اختباراتك",text:"Running accessibility audits in your test suite (تشغيل تدقيقات إمكانية الوصول ضمن مجموعة اختباراتك)"}],p=`<p>تتيح لك Storybook إجراء تدقيق لإمكانية الوصول على قصصك باستخدام الملحق <a href="https://npm.im/@storybook/addon-a11y"><code>@storybook/addon-a11y</code></a>. هيا نشغّله.</p>
<pre><code class="language-bash">npx storybook@latest add @storybook/addon-a11y
</code></pre>
<p>سيضيف هذا تبويبًا جديدًا إلى لوحة الملحقات لديك يعرض أي مشكلات قد تكون في مكوّنك. وهو يستخدم في الخفاء <a href="https://www.npmjs.com/package/axe-core"><code>axe-core</code></a> لتشغيل التدقيق.</p>
<p>من ملف <a href="https://github.com/dequelabs/axe-core/blob/develop/README.md"><code>README.md</code></a> الخاص بـ <code>axe-core</code>:</p>
<blockquote>
<p>باستخدام axe-core، يمكنك اكتشاف 57% من مشكلات WCAG تلقائيًا في المتوسط. وإضافة إلى ذلك، يعيد axe-core العناصر بحالة «غير مكتمل» حيث لا يستطيع الجزم، فتحتاج إلى مراجعة يدوية.</p>
</blockquote>
<h2 id="running-accessibility-audits-in-your-test-suite-تشغيل-تدقيقات-إمكانية-الوصول-ضمن-مجموعة-اختباراتك"><bdi>Running accessibility audits in your test suite </bdi>(تشغيل تدقيقات إمكانية الوصول ضمن مجموعة اختباراتك)</h2>
<p>توجد تكاملة بين <a href="https://www.deque.com/axe/">Axe</a> و<a href="https://playwright.dev/">Playwright</a> تُسمّى—بلا مفاجأة—<a href="https://npm.im/axe-playwright"><code>axe-playwright</code></a>. والرائع جدًا أن Storybook يستطيع تشغيل Playwright وتنفيذ هذه الاختبارات لك عبر <a href="https://stevekinney.com/courses/storybook/test-runner">مشغّل الاختبارات</a> الخاص به.</p>
<blockquote>
<p><strong>Dependencies (الاعتمادات)</strong></p>
<p>ستحتاج إلى تثبيت <code>axe-playwright</code> إن لم يكن مثبّتًا لديك بالفعل. يمكنك تدبّر ذلك بتشغيل <code>npm install axe-playwright --save-dev</code>.</p>
<p>كذلك، إن كانت هذه أول تجربة لك مع Playwright في مشروعك، فستحتاج إلى تثبيت متصفحاته. يمكنك تدبّر ذلك بتشغيل <code>npx playwright install</code>.</p>
</blockquote>
<p>في <code>.storybook/test-runner.ts</code>، يمكنك إعداد التهيئة التالية.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> <span class="hljs-keyword">type</span> { <span class="hljs-title class_">TestRunnerConfig</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@storybook/test-runner&#x27;</span>;
<span class="hljs-keyword">import</span> { injectAxe, checkA11y } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;axe-playwright&#x27;</span>;

<span class="hljs-keyword">const</span> <span class="hljs-attr">config</span>: <span class="hljs-title class_">TestRunnerConfig</span> = {
  <span class="hljs-keyword">async</span> <span class="hljs-title function_">preVisit</span>(<span class="hljs-params">page</span>) {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">injectAxe</span>(page);
  },
  <span class="hljs-keyword">async</span> <span class="hljs-title function_">postVisit</span>(<span class="hljs-params">page</span>) {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">checkA11y</span>(page, <span class="hljs-string">&#x27;#storybook-root&#x27;</span>, {
      <span class="hljs-attr">detailedReport</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">detailedReportOptions</span>: {
        <span class="hljs-attr">html</span>: <span class="hljs-literal">true</span>,
      },
    });
  },
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> config;
</code></pre>
<p>الآن، عند تشغيل <code>npx test-storybook</code>، سيتحقّق <em>أيضًا</em> من مخالفات إمكانية الوصول كذلك.</p>
`,c={book:s,chapter:a,chapterTitle:n,slug:e,title:t,headings:o,html:p};export{s as book,a as chapter,n as chapterTitle,c as default,o as headings,p as html,e as slug,t as title};
