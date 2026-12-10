const n="backend-first-principles",s="concurrency",e="التزامن والتوازي: العمل المحظور بالمدخلات والمخرجات مقابل المحظور بالمعالج",a="async-await",i="الانتظار كآلة حالات",t=[{depth:2,id:"sequential-code-on-an-asynchronous-scheduler-الشيفرة-المتسلسلة-على-مخطط-غير-متزامن",text:"Sequential code on an asynchronous scheduler (الشيفرة المتسلسلة على مخطِّط غير متزامن)"},{depth:2,id:"why-waiting-only-happens-inside-an-async-function-لماذا-لا-يكون-الانتظار-إلا-داخل-دالة-غير-متزامنة",text:"Why waiting only happens inside an async function (لماذا لا يكون الانتظار إلا داخل دالة غير متزامنة)"},{depth:2,id:"another-price-sequence-not-parallelism-ثمن-آخر-تتابع-لا-تواز",text:"Another price: sequence, not parallelism (ثمن آخر: تتابع لا توازٍ)"},{depth:2,id:"what-is-still-unsolved-ما-لم-يحل-بعد",text:"What is still unsolved (ما لم يُحلّ بعد)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],c=`<h2 id="sequential-code-on-an-asynchronous-scheduler-الشيفرة-المتسلسلة-على-مخطط-غير-متزامن"><bdi>Sequential code on an asynchronous scheduler </bdi>(الشيفرة المتسلسلة على مخطِّط غير متزامن)</h2>
<p>الصياغة التي نكتب بها اليوم تُخفي التعقيد: تكتب الدالة كأنها متسلسلة، وتضع عند كل عملية انتظار كلمة واحدة، ثم تُعاد النتيجة كأن شيئًا لم يتوقّف.</p>
<p>لكن ما يجري تحت السطح ليس سحرًا: الدالة تُحوَّل إلى آلة حالات، ولكل موضع انتظار فيها حالة، وفي كل مرة تجهز نتيجة تنتقل الآلة إلى الحالة التالية.</p>
<h2 id="why-waiting-only-happens-inside-an-async-function-لماذا-لا-يكون-الانتظار-إلا-داخل-دالة-غير-متزامنة"><bdi>Why waiting only happens inside an async function </bdi>(لماذا لا يكون الانتظار إلا داخل دالة غير متزامنة)</h2>
<p>هذا التفسير يجيب سؤالًا يبدو لغويًّا: لماذا لا يُسمح بالانتظار إلا داخل دالة مُعلَّمة بأنها غير متزامنة؟ لأن الدالة العادية لا تملك آلة حالات تُوقفها وتعيدها، ولا مكانًا تُحفظ فيه متغيّراتها المحلّية بين حالتين.</p>
<p>وإذا استوعبت هذا، فهمت أيضًا أن ما يبدو خطًّا واحدًا من الشيفرة قد يكون ممتدًّا على أزمنة متباعدة، وأن المتغيّرات بين موضعَي انتظار قد تتغيّر من تحت يدك.</p>
<pre><code class="language-js"><span class="hljs-comment">// الشكل الذي تكتبه</span>
<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">load</span>(<span class="hljs-params">userId</span>) {
  <span class="hljs-keyword">const</span> user = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">getUser</span>(userId);
  <span class="hljs-keyword">const</span> orders = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">getOrders</span>(user.<span class="hljs-property">id</span>);
  <span class="hljs-keyword">return</span> { user, orders };
}
</code></pre>
<h2 id="another-price-sequence-not-parallelism-ثمن-آخر-تتابع-لا-تواز"><bdi>Another price: sequence, not parallelism </bdi>(ثمن آخر: تتابع لا توازٍ)</h2>
<p>الصياغة تشجّع على التسلسل، والتسلسل ليس دائمًا ما تريد: انتظار استعلامين لا تربط بينهما علاقة يستغرق ضعف اللازم. والحلّ أن تُطلق العمليتين معًا ثم تنتظر نتيجتيهما، بدل أن تنتظر الأولى قبل أن تبدأ الثانية.</p>
<h2 id="what-is-still-unsolved-ما-لم-يحل-بعد"><bdi>What is still unsolved </bdi>(ما لم يُحلّ بعد)</h2>
<p>كل ما سبق حلّ مشكلة الكلفة وشكل الشيفرة، ولم يحلّ مشكلة أخرى: أن الشيفرة التي تنتظر يمكن أن تتداخل مع نفسها. وهذا موضوع الدرس الأخير في هذه المجموعة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/concurrency--async-await--state-machine.jpg" alt="رسم المؤلف على السبورة يكتب فيه دالة غير متزامنة على شكل آلة حالات، وأسهمًا تنتقل بين الحالات"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=bs9MEYRTA30&amp;t=4350s">الفيديو على يوتيوب</a></li>
<li><a href="https://nodejs.org/en/learn/asynchronous-work/event-loop-timelines">نموذج حلقة الأحداث في توثيق نود</a></li>
</ul>
`,l={book:n,chapter:s,chapterTitle:e,slug:a,title:i,headings:t,html:c};export{n as book,s as chapter,e as chapterTitle,l as default,t as headings,c as html,a as slug,i as title};
