const s="kinney",n="testing",a="مدخل إلى الاختبارات",l="parallelizing-tests",t="تشغيل الاختبارات بالتوازي باستخدام سياق الاختبار",p=[{depth:2,id:"further-reading-قراءات-إضافية",text:"Further Reading (قراءات إضافية)"}],e=`<p><strong>ملاحظة مهمة</strong>: كي تُشغّل الاختبارات بالتوازي، عليك استخدام <a href="https://stevekinney.com/courses/testing/test-context">سياق الاختبار</a>. لذا إن لم نكن قد تحدثنا عن ذلك، فلنتوقف ونفعله الآن.</p>
<p><strong>باختصار</strong>: تشغيل الاختبارات بالتوازي مفيد <em>أساسًا</em> فقط عندما تكون لديك مجموعة من الاختبارات غير المتزامنة طويلة التنفيذ (أي <em>غير الحاجزة</em>).</p>
<p>تأمّل هذا المثال السخيف كممارسة ذهنية:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> <span class="hljs-title function_">sleep</span> = (<span class="hljs-params">time = <span class="hljs-number">1000</span></span>) =&gt; {
  <span class="hljs-keyword">return</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Promise</span>&lt;<span class="hljs-built_in">void</span>&gt;(<span class="hljs-function">(<span class="hljs-params">resolve</span>) =&gt;</span> {
    <span class="hljs-built_in">setTimeout</span>(<span class="hljs-function">() =&gt;</span> {
      <span class="hljs-title function_">resolve</span>();
    }, time);
  });
};

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;sleep&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;should sleep for 500ms&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">sleep</span>(<span class="hljs-number">500</span>);
    <span class="hljs-title function_">expect</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;should sleep for 750ms&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">sleep</span>(<span class="hljs-number">750</span>);
    <span class="hljs-title function_">expect</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;should sleep for 1000ms&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">sleep</span>(<span class="hljs-number">1000</span>);
    <span class="hljs-title function_">expect</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;should sleep for 1500ms&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">sleep</span>(<span class="hljs-number">1500</span>);
    <span class="hljs-title function_">expect</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
  });
});
</code></pre>
<p>عادةً، تُشغّل مجموعة اختباراتك هذه الاختبارات على التوالي. هذا يعني أن كل اختبار يجب أن ينتهي قبل أن يبدأ التالي. ومع ذلك، قد يتراكم هذا الوقت.</p>
<pre><code class="language-typescript">❯ <span class="hljs-title function_">sleep</span> (<span class="hljs-number">4</span>)
  ✓ should sleep <span class="hljs-keyword">for</span> 500ms 502ms
  ✓ should sleep <span class="hljs-keyword">for</span> 750ms 752ms
  ✓ should sleep <span class="hljs-keyword">for</span> 1000ms 1001ms
  ⠴ should sleep <span class="hljs-keyword">for</span> 1500ms 1502ms
</code></pre>
<p>يمكننا <em>أن</em> نختار تشغيل اختباراتنا بالتوازي. معظم الوقت لا تكون الحاجة إلى ذلك قائمة، ولهذا ليس هو السلوك الافتراضي، لكنه قد يكون مفيدًا في حالات معيّنة.</p>
<p>ثمّة قاعدتان أساسيتان:</p>
<ol>
<li>عليك استخدام نسخة <code>expect</code> المرتبطة بالاختبار عبر وسيط <code>context</code> الممرَّر إلى كل دالة اختبار (مثل <code>context.expect</code>).</li>
<li>عليك أن تضع تعليقًا على الاختبارات الفردية التي تريد تشغيلها بالتزامن <em>أو</em> على المجموعة بأكملها.</li>
</ol>
<p>على سبيل المثال، إن أعدنا كتابة اختباراتنا على النحو التالي، فستعمل بالتوازي:</p>
<pre><code class="language-typescript">describe.<span class="hljs-title function_">concurrent</span>(<span class="hljs-string">&#x27;sleep&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;should sleep for 500ms&#x27;</span>, <span class="hljs-title function_">async</span> ({ expect }) =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">sleep</span>(<span class="hljs-number">500</span>);
    <span class="hljs-title function_">expect</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;should sleep for 750ms&#x27;</span>, <span class="hljs-title function_">async</span> ({ expect }) =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">sleep</span>(<span class="hljs-number">750</span>);
    <span class="hljs-title function_">expect</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;should sleep for 1000ms&#x27;</span>, <span class="hljs-title function_">async</span> ({ expect }) =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">sleep</span>(<span class="hljs-number">1000</span>);
    <span class="hljs-title function_">expect</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;should sleep for 1500ms&#x27;</span>, <span class="hljs-title function_">async</span> ({ expect }) =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">sleep</span>(<span class="hljs-number">1500</span>);
    <span class="hljs-title function_">expect</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
  });
});
</code></pre>
<p>الآن سينطلق كل اختبار من الاختبارات الأربعة في الوقت نفسه. وقد قلّص هذا الزمن الكلي للمجموعة من نحو 3.77 ثانية إلى 1.5 ثانية (وهو أطول زمن نوم مرّرناه).</p>
<h2 id="further-reading-قراءات-إضافية"><bdi>Further Reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://vitest.dev/guide/features.html#running-tests-concurrently">Vitest: تشغيل الاختبارات بالتزامن</a></li>
</ul>
`,c={book:s,chapter:n,chapterTitle:a,slug:l,title:t,headings:p,html:e};export{s as book,n as chapter,a as chapterTitle,c as default,p as headings,e as html,l as slug,t as title};
