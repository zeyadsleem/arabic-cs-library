const e="backend-first-principles",s="observability",n="السجلات والمراقبة وقابلية فهم النظام",a="levels-and-context",t="المستويات والسياق الذي يحمله كل سطر",l=[{depth:2,id:"five-levels-each-with-a-meaning-خمس-درجات-ولكل-درجة-معنى",text:"Five levels, each with a meaning (خمس درجات، ولكل درجة معنى)"},{depth:2,id:"the-level-is-a-decision-not-decoration-المستوى-قرار-لا-زينة",text:"The level is a decision, not decoration (المستوى قرار لا زينة)"},{depth:2,id:"context-is-what-makes-the-line-useful-السياق-هو-ما-يجعل-السطر-مفيدا",text:"Context is what makes the line useful (السياق هو ما يجعل السطر مفيدًا)"},{depth:2,id:"read-your-lines-before-you-need-them-اقرأ-سطورك-قبل-أن-تحتاجها",text:"Read your lines before you need them (اقرأ سطورك قبل أن تحتاجها)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="five-levels-each-with-a-meaning-خمس-درجات-ولكل-درجة-معنى"><bdi>Five levels, each with a meaning </bdi>(خمس درجات، ولكل درجة معنى)</h2>
<p>لكل سطر سجل درجة تقول كم هو مهمّ، والدرجات الشائعة خمس. الأدنى تفصيلي: يكتب في التطوير فقط لأنك تريد أن ترى كل شيء، ويُغلق في الإنتاج لأنه يُغرق السجل فيما لا ينفع.</p>
<p>ثم المعلوماتي: أحداث العمل العادية والعمليات الناجحة، كمهمّة أُنشئت أو طلب اكتمل. ثم التحذيري: حدث ليس نجاحًا وليس خطأً جللًا، كمن يحاول الدخول بكلمة مرور خاطئة، فالمشكلة ليست في نظامك لكنها تستحقّ أن تُسجّل.</p>
<p>ثم الخطأ: ما فشل فعلًا، كاستعلام قاعدة بيانات سقط أو تحقّق رفض. وأخيرًا الحرج: عطل يوقف التطبيق عن العمل، وفيه يُسجَّل السطر ثم يتوقّف التطبيق أو يُعاد تشغيله بحسب بنيتك.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/observability--levels-and-context--levels.jpg" alt="رسم المؤلف على السبورة يكتب فيه مستويات السجل: تفصيلي ومعلوماتي وتحذيري وخطأ وحرج"></p>
<h2 id="the-level-is-a-decision-not-decoration-المستوى-قرار-لا-زينة"><bdi>The level is a decision, not decoration </bdi>(المستوى قرار لا زينة)</h2>
<p>الخطأ الشائع أن تُسجّل كل شيء بالدرجة نفسها، فتضيع الأهمية. المستوى يحدّد ما سيُقرأ: في الإنتاج تُظهر المعلوماتي وما فوقه، وفي التحقيق تُنزل إلى التفصيلي في نطاق ضيّق.</p>
<p>ولهذا يُضبط المستوى بالإعدادات لا بالشيفرة، فيتغيّر بحسب البيئة وبحسب الحاجة، ويبقى الكود نفسه.</p>
<pre><code class="language-js"><span class="hljs-keyword">const</span> logger = <span class="hljs-title function_">createLogger</span>({
  <span class="hljs-attr">level</span>: config.<span class="hljs-property">logLevel</span>, <span class="hljs-comment">// &#x27;debug&#x27; locally, &#x27;info&#x27; in production</span>
  <span class="hljs-attr">format</span>: config.<span class="hljs-property">logFormat</span>, <span class="hljs-comment">// &#x27;console&#x27; locally, &#x27;json&#x27; in production</span>
});

logger.<span class="hljs-title function_">debug</span>({ query }, <span class="hljs-string">&#x27;database query executed&#x27;</span>);
logger.<span class="hljs-title function_">info</span>({ todoId }, <span class="hljs-string">&#x27;todo created&#x27;</span>);
logger.<span class="hljs-title function_">warn</span>({ userId }, <span class="hljs-string">&#x27;login failed: wrong password&#x27;</span>);
logger.<span class="hljs-title function_">error</span>({ err, query }, <span class="hljs-string">&#x27;database query failed&#x27;</span>);
</code></pre>
<h2 id="context-is-what-makes-the-line-useful-السياق-هو-ما-يجعل-السطر-مفيدا"><bdi>Context is what makes the line useful </bdi>(السياق هو ما يجعل السطر مفيدًا)</h2>
<p>سطر يقول «فشل الطلب» لا يفيد. وسطر يقول «فشل الطلب بخطأ مصادقة، في خدمة المهام، على بيئة الإنتاج، بالرمز 401، قبل دقيقة» يفيد. الفرق أن الثاني يحمل سياقه: اسم التطبيق، والبيئة، ورمز الخطأ، والوقت، ومعرّف الطلب.</p>
<p>وفي اللوحة التي يعرضها المؤلف ترى هذا الترابط عمليًّا: من نسبة الأخطاء في المقاييس تنتقل إلى قائمة السجلات، فتفتح سطرًا فتجد أمامك اسم التطبيق والبيئة والرمز وكل ما أُضيف إلى المعاملة.</p>
<h2 id="read-your-lines-before-you-need-them-اقرأ-سطورك-قبل-أن-تحتاجها"><bdi>Read your lines before you need them </bdi>(اقرأ سطورك قبل أن تحتاجها)</h2>
<p>الاختبار الحقيقي للسجلات ليس وقت الحريق، بل قبله: افتح لوحة سجلاتك واسأل سؤالًا حقيقيًّا، كـ«كم طلبًا رُفض بسبب المصادقة في الساعة الأخيرة؟». إن لم تجد الجواب فسجلاتك ناقصة السياق، ووقت الحاجة سيكون الوقت الخطأ لاكتشاف ذلك.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=5PEuwgLOQQM&amp;t=1980s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc5424">معيار بروتوكول السجلات في الأنظمة</a></li>
</ul>
`,o={book:e,chapter:s,chapterTitle:n,slug:a,title:t,headings:l,html:i};export{e as book,s as chapter,n as chapterTitle,o as default,l as headings,i as html,a as slug,t as title};
