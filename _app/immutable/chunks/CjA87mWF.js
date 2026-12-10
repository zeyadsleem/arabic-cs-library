const e="backend-first-principles",n="twelve-factor",s="منهجية التطبيقات ذات الاثني عشر عاملاً",a="build-release-run",t="build، ثم release، ثم run: ثلاث مراحل لا تُخلط",l=[{depth:2,id:"ثلاث-مراحل-بحدود-صريحة",text:"ثلاث مراحل بحدود صريحة"},{depth:2,id:"الفائدة-الأولى-rollback-فوري",text:"الفائدة الأولى: rollback فوري"},{depth:2,id:"الفائدة-الثانية-لا-طريق-من-الإنتاج-إلى-الشيفرة",text:"الفائدة الثانية: لا طريق من الإنتاج إلى الشيفرة"},{depth:2,id:"ماذا-أضافت-المراجعة-الحديثة",text:"ماذا أضافت المراجعة الحديثة"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="ثلاث-مراحل-بحدود-صريحة">ثلاث مراحل بحدود صريحة</h2>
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
<h2 id="الفائدة-الأولى-rollback-فوري">الفائدة الأولى: rollback فوري</h2>
<p>لأن الإصدار حزمة زائد config، فالحزم immutable (غير قابلة للتغيير). والسجلّ يجب أن يكون append-only ledger (سجلًّا تراكميًّا): لا يُعدّل الـ release بعد إنشائه، ولكل release معرّف أو رقم متزايد أو وقت.</p>
<p>تخيّل: بنيت عند commit السابع والتسعين وأطلقت الإصدار المئة، ثم دُوّرت كلمة سرّ القاعدة بعد ساعتين فصار إصدارًا جديدًا بالحزمة نفسها، ثم دمجت تغييرات فصار الإصدار مئة واثنين بحزمة جديدة. بعد دقائق تظهر أخطاء وشكاوى. لا تُصلح في الإنتاج وأنت تحت الضغط، بل تعيد تشغيل الإصدار مئة وواحد. ثوانٍ ويعود الإنتاج سليمًا، ثم تنظر في الحزمة السيّئة على مهلك.</p>
<p>هذا ممكن فقط لأن الإصدار المئة وواحد يعني اليوم ما عناه قبل ساعتين: الحزمة نفسها وconfig نفسه.</p>
<h2 id="الفائدة-الثانية-لا-طريق-من-الإنتاج-إلى-الشيفرة">الفائدة الثانية: لا طريق من الإنتاج إلى الشيفرة</h2>
<p>إن كانت الشيفرة لا تدخل إلا في مرحلة الـ build، فلا يستطيع أحد تحريرها على خادم الإنتاج، لأنه لا يوجد طريق من الآلة العاملة رجوعًا إلى الـ build. في عالم الخوادم اليدوية كان الدخول عن بعد وhot patch (ترقيع ساخن) وإعادة تحميل أمرًا معتادًا، وهو ما جعل الإنتاج والمستودع حالتين مختلفتين في النهاية.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/twelve-factor--build-release-run--clause-table.jpg" alt="لقطة من الفيديو تظهر جدول العوامل الستة الأولى: قاعدة الكود، التبعيات، التهيئة، الخدمات المساندة، البناء والإطلاق والتشغيل، والعمليات، وفي كل سطر ما يجب على التطبيق وما تفعله المنصّة"></p>
<h2 id="ماذا-أضافت-المراجعة-الحديثة">ماذا أضافت المراجعة الحديثة</h2>
<p>لم تُضف إلا شيئًا واحدًا: جعلت الـ immutability صريحة وملزمة، بعد أن كانت مفهومة ضمنًا. صار كل release لقطة فريدة لا تتغيّر. وكل ما نعرفه اليوم من وسوم صور الحاويات ومن طرح كوبرنيتس ومن إصدارات هيروكو نفسها يسير على هذا النمط.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=2_fcv3-XfN4&amp;t=2900s">الفيديو على يوتيوب</a></li>
<li><a href="https://12factor.net/">نصّ التطبيق ذي الاثني عشر عاملاً</a></li>
</ul>
`,i={book:e,chapter:n,chapterTitle:s,slug:a,title:t,headings:l,html:c};export{e as book,n as chapter,s as chapterTitle,i as default,l as headings,c as html,a as slug,t as title};
