const e="backend-first-principles",s="concurrency",n="التزامن والتوازي: العمل المحظور بالمدخلات والمخرجات مقابل المحظور بالمعالج",t="green-threads",r="الخيوط الخضراء: مخطِّط اللغة",a=[{depth:2,id:"another-layer-between-the-code-and-the-operating-system-طبقة-أخرى-بين-الشيفرة-ونظام-التشغيل",text:"Another layer between the code and the operating system (طبقة أخرى بين الشيفرة ونظام التشغيل)"},{depth:2,id:"how-the-distribution-works-كيف-يعمل-التوزيع",text:"How the distribution works (كيف يعمل التوزيع)"},{depth:2,id:"the-stack-grows-and-is-not-reserved-in-advance-المكدس-ينمو-ولا-يحجز-مقدما",text:"The stack grows and is not reserved in advance (المكدّس ينمو ولا يُحجز مقدّمًا)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],c=`<h2 id="another-layer-between-the-code-and-the-operating-system-طبقة-أخرى-بين-الشيفرة-ونظام-التشغيل"><bdi>Another layer between the code and the operating system </bdi>(طبقة أخرى بين الشيفرة ونظام التشغيل)</h2>
<p>بين الخيط الذي يعرفه نظام التشغيل وبين المهمّة التي تكتبها، يمكن أن تضع اللغة طبقتها: مهامّ خفيفة يخطّطها وقت التشغيل، ثم يوزّعها على عدد قليل من خيوط نظام التشغيل.</p>
<p>هذا ما تفعله جو بمهامّها: تبدأ الألف مهمّة بخيط نظام التشغيل نفسه، فيصير لديك تزامن واسع بكلفة صغيرة.</p>
<h2 id="how-the-distribution-works-كيف-يعمل-التوزيع"><bdi>How the distribution works </bdi>(كيف يعمل التوزيع)</h2>
<p>يتكوّن المخطِّط من ثلاثة أجزاء: خيوط نظام التشغيل، ومهامّ اللغة، وطوابير جاهزة. وحين تحجب مهمّة على القراءة، يأخذ المخطِّط مهمّة أخرى من الطابور ويضعها على الخيط نفسه، بلا تدخّل من نظام التشغيل ولا استدعاء له.</p>
<p>والمكسب أن كلفة الانتقال بين مهمّتين صارت تبديل مؤشّرات في الذاكرة، لا حفظ مكدّس كامل. ولهذا يمكن لمخطِّط اللغة أن يبدّل آلاف المرات في الثانية بلا أثر يُذكر.</p>
<pre><code class="language-go"><span class="hljs-comment">// مهمّة خفيفة لكل طلب: المخطِّط يوزّعها على خيوط قليلة</span>
http.HandleFunc(<span class="hljs-string">&quot;/users&quot;</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(w http.ResponseWriter, r *http.Request)</span></span> {
    users, err := db.Query(<span class="hljs-string">&quot;SELECT * FROM users&quot;</span>) <span class="hljs-comment">// blocks, but cheaply</span>
    <span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
        http.Error(w, <span class="hljs-string">&quot;query failed&quot;</span>, <span class="hljs-number">500</span>)
        <span class="hljs-keyword">return</span>
    }
    json.NewEncoder(w).Encode(users)
})
</code></pre>
<h2 id="the-stack-grows-and-is-not-reserved-in-advance-المكدس-ينمو-ولا-يحجز-مقدما"><bdi>The stack grows and is not reserved in advance </bdi>(المكدّس ينمو ولا يُحجز مقدّمًا)</h2>
<p>فرق ثالث مهم: مكدّس الخيط عند نظام التشغيل محجوز بحجمه من البداية، أما مكدّس المهمّة الخفيفة فيبدأ صغيرًا وينمو عند الحاجة. فتحصل على آلاف المهامّ في الذاكرة التي كانت تكفي عشرات الخيوط.</p>
<p>وهذا لا يعني أن الحدّ اختفى: الحدّ صار في الذاكرة والزمن المخصّص للتنفيذ، وفي عدد الاتصالات المفتوحة. وقد يظهر الحدّ في مكان لا تتوقّعه، كما سنرى في درس الخلفيات الزمنية.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/concurrency--green-threads--runtime.jpg" alt="رسم المؤلف على السبورة يكتب فيه مخطِّط وقت التشغيل وخيوط نظام التشغيل وطوابير المهامّ"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=bs9MEYRTA30&amp;t=3450s">الفيديو على يوتيوب</a></li>
<li><a href="https://go.dev/tour/concurrency/1">جولة في تزامن جو</a></li>
</ul>
`,o={book:e,chapter:s,chapterTitle:n,slug:t,title:r,headings:a,html:c};export{e as book,s as chapter,n as chapterTitle,o as default,a as headings,c as html,t as slug,r as title};
