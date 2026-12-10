const s="backend-first-principles",n="concurrency",a="التزامن والتوازي: العمل المحظور بالمدخلات والمخرجات مقابل المحظور بالمعالج",p="event-loops",t="حلقة الأحداث: خيط واحد لا ينتظر",e=[{depth:2,id:"فكرة-الحلقة",text:"فكرة الحلقة"},{depth:2,id:"القاعدة-الوحيدة-التي-لا-تخالف",text:"القاعدة الوحيدة التي لا تُخالف"},{depth:2,id:"مشكلة-الشيفرة-المتشعبة",text:"مشكلة الشيفرة المتشعّبة"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="فكرة-الحلقة">فكرة الحلقة</h2>
<p>بدل خيط لكل مهمّة، خيط واحد يدير كل المهامّ: يبدأ عملية القراءة، ويسجّل ما يجب تنفيذه عند وصول النتيجة، ثم ينتقل إلى مهمّة أخرى. وحين تصل النتيجة يُنفَّذ ما سُجّل.</p>
<p>والمكسب أن الانتظار لا يشغل شيئًا: لا مكدّس محفوظ لكل طلب، ولا تبديل عند نظام التشغيل، فقط جدول مهامّ يعرف أيّها جاهز.</p>
<h2 id="القاعدة-الوحيدة-التي-لا-تخالف">القاعدة الوحيدة التي لا تُخالف</h2>
<p>في هذا النموذج قاعدة واحدة: لا تُحجب الحلقة. أي حساب ثقيل داخل مهمّة يوقف كل المهامّ الأخرى، لأن الخيط الواحد مشغول به.</p>
<p>ولهذا تُقسم الأعمال الثقيلة: إمّا إلى قطع صغيرة تُعاد للحلقة بينها، أو إلى عمليات خارجية، أو إلى عمّال منفصلين. ومن يضع حلقة حسابية طويلة داخل معالج طلب يرى الخادم كله يتجمّد مع أول طلبين متزامنين.</p>
<pre><code class="language-js"><span class="hljs-comment">// لا تحجب الحلقة: العمل الثقيل يذهب إلى عامل منفصل</span>
app.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;/report&#x27;</span>, <span class="hljs-title function_">async</span> (req, res) =&gt; {
  <span class="hljs-keyword">const</span> rows = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">query</span>(<span class="hljs-string">&#x27;SELECT * FROM orders WHERE user_id = $1&#x27;</span>, [req.<span class="hljs-property">user</span>.<span class="hljs-property">id</span>]);
  <span class="hljs-keyword">const</span> file = <span class="hljs-keyword">await</span> pool.<span class="hljs-title function_">runTask</span>(<span class="hljs-string">&#x27;build-report&#x27;</span>, rows); <span class="hljs-comment">// worker thread</span>
  res.<span class="hljs-title function_">json</span>({ <span class="hljs-attr">url</span>: file.<span class="hljs-property">url</span> });
});
</code></pre>
<h2 id="مشكلة-الشيفرة-المتشعبة">مشكلة الشيفرة المتشعّبة</h2>
<p>الثمن الثاني شكل الشيفرة: كل عملية غير متزامنة تحتاج ما يُنفَّذ بعدها، فتتحوّل الشيفرة المتسلسلة إلى تداخل من ردود النداء، ويصعب تتبّع الترتيب وقراءة الأخطاء.</p>
<p>وهذه المشكلة هي التي أنتجت الصياغة التي نستعملها اليوم، حيث تُكتب الشيفرة كأنها متسلسلة ويُعلَّم موضع الانتظار بكلمة واحدة. وهذا موضوع الدرس القادم بعد الخيوط الخضراء.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/concurrency--event-loops--loop.jpg" alt="رسم المؤلف على السبورة يكتب فيه عبارة «لا تُحجب حلقة الأحداث»، وإلى يمينها مخطط الحلقة والطلبات المنتظرة"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=bs9MEYRTA30&amp;t=2250s">الفيديو على يوتيوب</a></li>
<li><a href="https://nodejs.org/en/learn/asynchronous-work/event-loop-timelines">نموذج حلقة الأحداث في توثيق نود</a></li>
</ul>
`,c={book:s,chapter:n,chapterTitle:a,slug:p,title:t,headings:e,html:l};export{s as book,n as chapter,a as chapterTitle,c as default,e as headings,l as html,p as slug,t as title};
