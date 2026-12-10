const e="backend-first-principles",t="twelve-factor",n="منهجية التطبيقات ذات الاثني عشر عاملاً",s="build-release-run",i="build، ثم release، ثم run: ثلاث مراحل لا تُخلط",a=[{depth:2,id:"three-stages-with-explicit-boundaries-ثلاث-مراحل-بحدود-صريحة",text:"Three stages with explicit boundaries (ثلاث مراحل بحدود صريحة)"},{depth:2,id:"the-first-benefit-an-instant-rollback-الفائدة-الأولى-rollback-فوري",text:"The first benefit: an instant rollback (الفائدة الأولى: rollback فوري)"},{depth:2,id:"the-second-benefit-no-path-from-production-to-code-الفائدة-الثانية-لا-طريق-من-الإنتاج-إلى-الشيفرة",text:"The second benefit: no path from production to code (الفائدة الثانية: لا طريق من الإنتاج إلى الشيفرة)"},{depth:2,id:"what-the-recent-review-added-ماذا-أضافت-المراجعة-الحديثة",text:"What the recent review added (ماذا أضافت المراجعة الحديثة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="three-stages-with-explicit-boundaries-ثلاث-مراحل-بحدود-صريحة"><bdi>Three stages with explicit boundaries </bdi>(ثلاث مراحل بحدود صريحة)</h2>
<p>الـ build (البناء) يأخذ الشيفرة عند commit محدّد، ويجلب الـ dependencies من الـ manifest، ثم يُصرّف أو يجمع، فيخرج بحزمة واحدة: ملف تنفيذي واحد في لغة مجمّعة، أو التطبيق مع مكتباته في لغة مفسّرة. في عالم الحاويات هذه الحزمة هي الصورة. وشرطها أن تحمل الشيفرة وتبعياتها فقط، لا الـ config.</p>
<p>الـ release (الإطلاق) يأخذ تلك الحزمة ويضيف إليها config الخاص بـ deploy المعنيّة، فينتج ما نسمّيه إصدارًا: حزمة بعينها مع config بعينه، جاهزة للعمل. الحزمة نفسها مع config الإنتاج تصير إصدار الإنتاج، ومع config التجريب تصير إصدار التجريب.</p>
<p>الـ run (التشغيل) يُقلع process من ذلك الإصدار. وهذا كل ما تفعله خطوط النشر: build، ثم release، ثم run.</p>
<pre><code class="language-go"><span class="hljs-comment">// build: produces one immutable artefact</span>
<span class="hljs-comment">// go build -trimpath -o bin/tasker ./cmd/tasker</span>

<span class="hljs-comment">// run: starts a process from a release, nothing else</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	cfg := config.Load()
	srv := server.New(cfg)
	srv.ListenAndServe()
}
</code></pre>
<h2 id="the-first-benefit-an-instant-rollback-الفائدة-الأولى-rollback-فوري"><bdi>The first benefit: an instant rollback </bdi>(الفائدة الأولى: rollback فوري)</h2>
<p>لأن الإصدار حزمة زائد config، فالحزم immutable (غير قابلة للتغيير). والسجلّ يجب أن يكون append-only ledger (سجلًّا تراكميًّا): لا يُعدّل الـ release بعد إنشائه، ولكل release معرّف أو رقم متزايد أو وقت.</p>
<p>تخيّل: بنيت عند commit السابع والتسعين وأطلقت الإصدار المئة، ثم دُوّرت كلمة سرّ القاعدة بعد ساعتين فصار إصدارًا جديدًا بالحزمة نفسها، ثم دمجت تغييرات فصار الإصدار مئة واثنين بحزمة جديدة. بعد دقائق تظهر أخطاء وشكاوى. لا تُصلح في الإنتاج وأنت تحت الضغط، بل تعيد تشغيل الإصدار مئة وواحد. ثوانٍ ويعود الإنتاج سليمًا، ثم تنظر في الحزمة السيّئة على مهلك.</p>
<p>هذا ممكن فقط لأن الإصدار المئة وواحد يعني اليوم ما عناه قبل ساعتين: الحزمة نفسها وconfig نفسه.</p>
<h2 id="the-second-benefit-no-path-from-production-to-code-الفائدة-الثانية-لا-طريق-من-الإنتاج-إلى-الشيفرة"><bdi>The second benefit: no path from production to code </bdi>(الفائدة الثانية: لا طريق من الإنتاج إلى الشيفرة)</h2>
<p>إن كانت الشيفرة لا تدخل إلا في مرحلة الـ build، فلا يستطيع أحد تحريرها على خادم الإنتاج، لأنه لا يوجد طريق من الآلة العاملة رجوعًا إلى الـ build. في عالم الخوادم اليدوية كان الدخول عن بعد وhot patch (ترقيع ساخن) وإعادة تحميل أمرًا معتادًا، وهو ما جعل الإنتاج والمستودع حالتين مختلفتين في النهاية.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/twelve-factor--build-release-run--clause-table.jpg" alt="لقطة من الفيديو تظهر جدول العوامل الستة الأولى: قاعدة الكود، التبعيات، التهيئة، الخدمات المساندة، البناء والإطلاق والتشغيل، والعمليات، وفي كل سطر ما يجب على التطبيق وما تفعله المنصّة"></p>
<h2 id="what-the-recent-review-added-ماذا-أضافت-المراجعة-الحديثة"><bdi>What the recent review added </bdi>(ماذا أضافت المراجعة الحديثة)</h2>
<p>لم تُضف إلا شيئًا واحدًا: جعلت الـ immutability صريحة وملزمة، بعد أن كانت مفهومة ضمنًا. صار كل release لقطة فريدة لا تتغيّر. وكل ما نعرفه اليوم من وسوم صور الحاويات ومن طرح كوبرنيتس ومن إصدارات هيروكو نفسها يسير على هذا النمط.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=2_fcv3-XfN4&amp;t=2900s">الفيديو على يوتيوب</a></li>
<li><a href="https://12factor.net/">نصّ التطبيق ذي الاثني عشر عاملاً</a></li>
</ul>
`,c={book:e,chapter:t,chapterTitle:n,slug:s,title:i,headings:a,html:r};export{e as book,t as chapter,n as chapterTitle,c as default,a as headings,r as html,s as slug,i as title};
