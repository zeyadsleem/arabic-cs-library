const s="backend-first-principles",e="layers",n="المعالجات والخدمات والمستودعات والوسطاء وسياق الطلب",a="middlewares",t="البرمجيات الوسيطة: دوالّ بين المراحل",i=[{depth:2,id:"functions-in-the-middle-دوال-في-المنتصف",text:"Functions in the middle (دوالّ في المنتصف)"},{depth:2,id:"a-chain-not-a-step-سلسلة-لا-خطوة",text:"A chain, not a step (سلسلة لا خطوة)"},{depth:2,id:"when-to-write-middleware-متى-تكتب-وسيطة",text:"When to write middleware (متى تكتب وسيطة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h2 id="functions-in-the-middle-دوال-في-المنتصف"><bdi>Functions in the middle </bdi>(دوالّ في المنتصف)</h2>
<p>بين نقطة الدخول والمعالج، وبين المعالج والاستجابة، تقف دوالّ تُنفّذ في المنتصف. ومن هنا اسمها: وسيطة. وهي دالّة كالمعالج، تستقبل الطلب والاستجابة، لكنها تملك قدرة إضافية: أن تُمرّر الطلب إلى ما بعدها، أو توقفه وتعيد استجابة بنفسها.</p>
<pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">authMiddleware</span>(<span class="hljs-params">req, res, next</span>) {
  <span class="hljs-keyword">const</span> token = req.<span class="hljs-property">headers</span>.<span class="hljs-property">authorization</span>;
  <span class="hljs-keyword">if</span> (!token) {
    <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">401</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">error</span>: <span class="hljs-string">&quot;missing token&quot;</span> });
  }
  req.<span class="hljs-property">user</span> = <span class="hljs-title function_">verify</span>(token);
  <span class="hljs-title function_">next</span>();
}
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/layers--middlewares--pipeline.jpg" alt="رسم المؤلف لخط الوسائط: دوالّ متتابعة، وبينها مطابقة المسار، ثم المعالج فالخدمة فالمستودع"></p>
<h2 id="a-chain-not-a-step-سلسلة-لا-خطوة"><bdi>A chain, not a step </bdi>(سلسلة لا خطوة)</h2>
<p>الوسائط سلسلة، لا خطوة واحدة: كل واحدة تستدعي التالية، ويمكنها أن تعمل قبل الاستدعاء وبعده. فيصير التسجيل في أولها، والمصادقة في وسطها، والتحقق من الصلاحيات قرب النهاية، والاستجابة تعود مارّة بهم في الاتجاه المعاكس.</p>
<h2 id="when-to-write-middleware-متى-تكتب-وسيطة"><bdi>When to write middleware </bdi>(متى تكتب وسيطة)</h2>
<p>حين يتكرر عمل واحد في أكثر من مسار: تسجيل، أو حدّ للطلبات، أو قراءة رمز، أو إضافة رأس إلى كل استجابة. أما ما يخصّ مسارًا واحدًا فيبقى في معالجه.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=hyc-7w3pee8&amp;t=1660s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Glossary/Middleware">تعريف البرمجيات الوسيطة على موقع MDN</a></li>
<li><a href="https://martinfowler.com/eaaCatalog/repository.html">نمط المستودع عند مارتن فاولر</a></li>
</ul>
`,p={book:s,chapter:e,chapterTitle:n,slug:a,title:t,headings:i,html:l};export{s as book,e as chapter,n as chapterTitle,p as default,i as headings,l as html,a as slug,t as title};
