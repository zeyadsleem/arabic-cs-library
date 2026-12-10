const s="backend-first-principles",n="caching",a="التخزين المؤقت: السرّ الذي يقف خلف كل شيء",e="key-value-and-rate-limiting",t="مخزن المفتاح والقيمة وحدّ الطلبات",i=[{depth:2,id:"four-descriptions-in-one-name-أربعة-أوصاف-في-اسم-واحد",text:"Four descriptions in one name (أربعة أوصاف في اسم واحد)"},{depth:2,id:"where-it-is-actually-used-أين-تستعمل-فعليا",text:"Where it is actually used (أين تُستعمل فعليًا)"},{depth:2,id:"rate-limiting-starts-at-the-header-حد-الطلبات-يبدأ-من-ترويسة-العنوان",text:"Rate limiting starts at the header (حدّ الطلبات يبدأ من ترويسة العنوان)"},{depth:2,id:"when-it-does-not-fit-متى-لا-تصلح",text:"When it does not fit (متى لا تصلح)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],p=`<h2 id="four-descriptions-in-one-name-أربعة-أوصاف-في-اسم-واحد"><bdi>Four descriptions in one name </bdi>(أربعة أوصاف في اسم واحد)</h2>
<p>توصف هذه الأدوات بأنها في الذاكرة، لأنها تحفظ في الذاكرة الرئيسية لا على القرص. وتوصف بأنها مفتاح وقيمة، لأن بنيتها بسيطة: مفتاح ومعه قيمة قد تكون نصًا أو قائمة أو كائنًا. وتوصف بأنها غير علائقية، لأنها لا تفرض مخطّطًا ولا جداول ولا علاقات. وتوصف بأنها مخزن، لأنها لا تعرف الاستعلامات المعقّدة التي تعرفها القواعد العلائقية.</p>
<p>هذه البساطة هي سبب السرعة، وهي أيضًا حدّها: لا تجمع ولا تربط ولا تفرز. تأخذ مفتاحًا وتعيد قيمة.</p>
<h2 id="where-it-is-actually-used-أين-تستعمل-فعليا"><bdi>Where it is actually used </bdi>(أين تُستعمل فعليًا)</h2>
<p>أولًا نتيجة استعلام ثقيل: استعلام يجمع عدة جداول ويحسب تجميعات على ملايين الصفوف، ويُستدعى من صفحة يزورها كثيرون. فتحفظ نتيجته بمدة صلاحية، ويُخدم الطلب من الذاكرة بدل أن يعود الحمل إلى القاعدة.</p>
<p>ثانيًا بيانات شبه ثابتة: تفاصيل منتج في متجر إلكتروني، أو أسعار، أو ملف مستخدم لا يتغيّر إلا نادرًا. فالصفحة التي يزورها الملايين لا تحتاج أن تسأل القاعدة في كل مرة عن وصف لم يتغيّر.</p>
<p>ثالثًا الجلسة: بعد نجاح المصادقة يُنشأ رمز جلسة، ويُحفظ في مخزن سريع، لأن كل طلب لاحق سيقرأه. ولو حُفظ في القاعدة لدفع كل طلب ثمن استعلام لا لزوم له.</p>
<p>رابعًا واجهة خارجية: خدمة طقس أو ما شابه، لها حدّ للاستخدام وسعر بحسب عدد الطلبات. فتحفظ جوابها ساعة، فتخفض الفاتورة وتتجنّب تجاوز الحدّ، والبيانات نفسها لا تتغيّر في ثوانٍ.</p>
<h2 id="rate-limiting-starts-at-the-header-حد-الطلبات-يبدأ-من-ترويسة-العنوان"><bdi>Rate limiting starts at the header </bdi>(حدّ الطلبات يبدأ من ترويسة العنوان)</h2>
<p>حدّ الطلبات يُنفَّذ عادة في برمجية وسيطة تقف قبل المسار نفسه. تقرأ ترويسة تحمل عنوان العميل، وأشهرها تلك التي يضيفها الوسيط العكسي، ثم تعدّ الطلبات لكل عنوان في نافذة زمنية.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/caching--key-value-and-rate-limiting--middleware.jpg" alt="رسم المؤلف يوضح الوسيطة بين العميل والخادم وهي تقرأ ترويسة عنوان العميل"></p>
<p>والعدّاد نفسه يُحفظ في مخزن الذاكرة، لا في القاعدة العلائقية. والسبب رقمان: زمن الاستجابة، والحمل. ففرق عشرين أو ثلاثين ملّي ثانية في كل طلب يظهر في زمن الواجهة، ولو كان العدّ في القاعدة لصار كل طلب يستدعي القاعدة استدعاءً لا علاقة له بالعمل المطلوب.</p>
<pre><code class="language-js"><span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">rateLimit</span>(<span class="hljs-params">req, res, next</span>) {
  <span class="hljs-keyword">const</span> ip = req.<span class="hljs-property">headers</span>[<span class="hljs-string">&#x27;x-forwarded-for&#x27;</span>]?.<span class="hljs-title function_">split</span>(<span class="hljs-string">&#x27;,&#x27;</span>)[<span class="hljs-number">0</span>] ?? req.<span class="hljs-property">ip</span>;
  <span class="hljs-keyword">const</span> key = <span class="hljs-string">\`rl:<span class="hljs-subst">\${ip}</span>:<span class="hljs-subst">\${<span class="hljs-built_in">Math</span>.floor(<span class="hljs-built_in">Date</span>.now() / <span class="hljs-number">60000</span>)}</span>\`</span>;
  <span class="hljs-keyword">const</span> count = <span class="hljs-keyword">await</span> cache.<span class="hljs-title function_">incr</span>(key);
  <span class="hljs-keyword">if</span> (count === <span class="hljs-number">1</span>) <span class="hljs-keyword">await</span> cache.<span class="hljs-title function_">expire</span>(key, <span class="hljs-number">60</span>); <span class="hljs-comment">// أول طلب في الدقيقة يضبط المهلة</span>
  <span class="hljs-keyword">if</span> (count &gt; <span class="hljs-number">50</span>) <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">429</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">error</span>: <span class="hljs-string">&#x27;too many requests&#x27;</span> });
  <span class="hljs-title function_">next</span>();
}
</code></pre>
<p>ولاحظ أن المفتاح يحمل الدقيقة الحالية، فتبدأ النافذة من جديد تلقائيًا، وأن أول طلب فقط هو الذي يضبط المهلة. والرمز 429 معناه أن العميل تجاوز الحدّ، وعليه أن يتوقّف لا أن يعيد المحاولة فورًا.</p>
<h2 id="when-it-does-not-fit-متى-لا-تصلح"><bdi>When it does not fit </bdi>(متى لا تصلح)</h2>
<p>حين تكون البيانات حرجة بحيث لا يجوز فقدانها عند إعادة التشغيل، أو حين تحتاج استعلامات وعلاقات. في الحالتين مكانها قاعدة تحفظ على القرص، والذاكرة المؤقتة تبقى طبقة أمامها لا بديلًا عنها.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=estH64OkwxU&amp;t=3420s">الفيديو على يوتيوب</a></li>
<li><a href="https://redis.io/docs/latest/">توثيق Redis</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching">التخزين المؤقت في HTTP من توثيق MDN</a></li>
</ul>
`,l={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:i,html:p};export{s as book,n as chapter,a as chapterTitle,l as default,i as headings,p as html,e as slug,t as title};
