const s="backend-first-principles",a="error-handling",n="معالجة الأخطاء وبناء أنظمة تصمد للفشل",e="propagating-and-classifying",r="رفع الخطأ إلى الأعلى دون أن يفقد معناه",p=[{depth:2,id:"error-boundaries-between-services-حدود-الخطأ-بين-الخدمات",text:"Error boundaries between services (حدود الخطأ بين الخدمات)"},{depth:2,id:"the-last-trap-the-catch-all-error-handler-المصيدة-الأخيرة-معالج-الأخطاء-الشامل",text:"The last trap: the catch-all error handler (المصيدة الأخيرة: معالج الأخطاء الشامل)"},{depth:2,id:"one-example-with-three-errors-مثال-واحد-بثلاثة-أخطاء",text:"One example with three errors (مثال واحد بثلاثة أخطاء)"},{depth:2,id:"how-each-error-becomes-a-response-كيف-يترجم-كل-خطأ-إلى-رد",text:"How each error becomes a response (كيف يُترجم كل خطأ إلى ردّ)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h2 id="error-boundaries-between-services-حدود-الخطأ-بين-الخدمات"><bdi>Error boundaries between services </bdi>(حدود الخطأ بين الخدمات)</h2>
<p>لا كل خطأ يُعالج في مكان وقوعه. بعضها يحتاج أن يصعد إلى طبقة أعلى، لأن هناك سياق أكبر: من أي طلب جاء، ومن أي مستخدم، وما الذي يجب أن يراه المستخدم.</p>
<p>لكن الصعود لا يكون بلا حدود. فالخدمة المنفصلة عن غيرها بعملية مستقلة ومهلة زمنية وطابور رسائل تحمي جيرانها: عطل في واحدة لا يمرّ إلى الأخرى. هذه الحدود هي ما يمنع خطأً واحدًا من أن يصير عطلًا شاملًا.</p>
<h2 id="the-last-trap-the-catch-all-error-handler-المصيدة-الأخيرة-معالج-الأخطاء-الشامل"><bdi>The last trap: the catch-all error handler </bdi>(المصيدة الأخيرة: معالج الأخطاء الشامل)</h2>
<p>المسار المعتاد في تطبيق خلفية يبدأ من التوجيه، ثم المعالج الذي يقرأ الحمولة ويتحقق منها، ثم خدمة تنسّق بين عدة استدعاءات، ثم مستودع ينفّذ استعلامًا واحدًا. والخطأ قد يظهر في أي واحدة منها.</p>
<p>والفكرة أن كل هذه الأخطاء تُرفع إلى طبقة أخيرة واحدة: برمجية وسيطة ترى كل طلب وكل ردّ. فيها تُقرأ الأخطاء وتُصنَّف، ويُبنى الردّ المناسب في مكان واحد لا في كل مكان.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/error-handling--propagating-and-classifying--layers.jpg" alt="رسم المؤلف على السبورة يوضح تسلسل الخدمة والمستودع واستعلام القاعدة وصولًا إلى معالج الأخطاء الشامل"></p>
<h2 id="one-example-with-three-errors-مثال-واحد-بثلاثة-أخطاء"><bdi>One example with three errors </bdi>(مثال واحد بثلاثة أخطاء)</h2>
<p>تخيّل واجهة لإنشاء كتاب: اسم إلزامي لا يزيد على خمس مئة حرف، ووصف اختياري. في هذا الطلب وحده يمكن أن تقع ثلاثة أخطاء مختلفة:</p>
<ul>
<li>المستخدم أرسل اسمًا من سبع مئة حرف، فالتحقق في المعالج يرفضه.</li>
<li>الاسم مطابق لكتاب موجود، فتردّ القاعدة بخطأ تفرّد.</li>
<li>الواجهة طلبت كتابًا بمعرّف غير موجود، فتردّ القاعدة بأنه لا توجد صفوف.</li>
</ul>
<p>ثلاثة أخطاء من ثلاث طبقات، وكلها تصعد إلى المكان نفسه، ثم تخرج منه بثلاثة ردود مختلفة.</p>
<h2 id="how-each-error-becomes-a-response-كيف-يترجم-كل-خطأ-إلى-رد"><bdi>How each error becomes a response </bdi>(كيف يُترجم كل خطأ إلى ردّ)</h2>
<p>الخطأ الأول خطأ إدخال، فردّه 400 مع رسائل الحقول التي يجب إصلاحها. والثاني أيضًا سببه بيانات المستخدم، لكن القاعدة وحدها تعرف التفرّد، فيُترجم إلى 400 برسالة تقول إن الكتاب موجود. والثالث يعني أن المورد المطلوب غير موجود، فردّه 404 برسالة تحمل المعرّف. وإن أضفت كتابًا بمعرّف مؤلف غير موجود، فالقاعدة تردّ بخطأ مفتاح أجنبي، ويُترجم إلى 404 أيضًا.</p>
<p>ولاحظ أن أي خطأ لا تعرف كيف تصنّفه يبقى في النهاية 500 برسالة عامة. وهذه هي القيمة الكبرى: لا يوجد مسار يفلت.</p>
<pre><code class="language-js"><span class="hljs-comment">// معالج واحد يقرأ نوع الخطأ ويبني الردّ المناسب</span>
app.<span class="hljs-title function_">use</span>(<span class="hljs-function">(<span class="hljs-params">err, req, res, next</span>) =&gt;</span> {
  <span class="hljs-keyword">if</span> (err.<span class="hljs-property">type</span> === <span class="hljs-string">&#x27;validation&#x27;</span>) {
    <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">400</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">code</span>: <span class="hljs-number">400</span>, <span class="hljs-attr">message</span>: err.<span class="hljs-property">message</span>, <span class="hljs-attr">fields</span>: err.<span class="hljs-property">fields</span> });
  }
  <span class="hljs-keyword">if</span> (err.<span class="hljs-property">code</span> === <span class="hljs-string">&#x27;23505&#x27;</span>) {                       <span class="hljs-comment">// انتهاك تفرّد</span>
    <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">400</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">code</span>: <span class="hljs-number">400</span>, <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;already exists&#x27;</span> });
  }
  <span class="hljs-keyword">if</span> (err.<span class="hljs-property">code</span> === <span class="hljs-string">&#x27;23503&#x27;</span> || err.<span class="hljs-property">code</span> === <span class="hljs-string">&#x27;NOROWS&#x27;</span>) { <span class="hljs-comment">// مفتاح أجنبي أو لا صفوف</span>
    <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">404</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">code</span>: <span class="hljs-number">404</span>, <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;not found&#x27;</span> });
  }
  logger.<span class="hljs-title function_">error</span>({ err, <span class="hljs-attr">requestId</span>: req.<span class="hljs-property">id</span> });
  <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">500</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">code</span>: <span class="hljs-number">500</span>, <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;something went wrong&#x27;</span> });
});
</code></pre>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=8NaM_9aKS24&amp;t=2400s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9457">تفاصيل المشكلة في أخطاء HTTP</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Status">رموز حالة HTTP على توثيق MDN</a></li>
</ul>
`,t={book:s,chapter:a,chapterTitle:n,slug:e,title:r,headings:p,html:l};export{s as book,a as chapter,n as chapterTitle,t as default,p as headings,l as html,e as slug,r as title};
