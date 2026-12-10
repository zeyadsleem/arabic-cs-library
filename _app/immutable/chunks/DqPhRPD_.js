const s="go-tasker",t="part1",n="الجزء الأول: قاعدة البيانات والنماذج وكائنات النقل",a="api-testing-and-docs",p="اختبار الواجهة وتوثيقها",e=[{depth:2,id:"أول-تشغيل-ناجح",text:"أول تشغيل ناجح"},{depth:2,id:"صفحة-التوثيق-التفاعلية",text:"صفحة التوثيق التفاعلية"},{depth:2,id:"اختبار-فحص-الصحة",text:"اختبار فحص الصحة"},{depth:2,id:"من-الواجهة-إلى-المخطط",text:"من الواجهة إلى المخطّط"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="أول-تشغيل-ناجح">أول تشغيل ناجح</h2>
<p>بعد إنشاء قاعدة البيانات يعمل الخادم كاملًا: يتصل بقاعدة البيانات، ويبدأ خادم المهام الخلفية، ثم يستمع على منفذه. هذه اللحظة هي الحدّ الفاصل بين تهيئة المشروع وكتابة التطبيق.</p>
<h2 id="صفحة-التوثيق-التفاعلية">صفحة التوثيق التفاعلية</h2>
<p>المشروع يولّد وثيقة OpenAPI من شيفرة الخادم، ويعرضها بواجهة تفاعلية يمكن تجربة الطلبات منها مباشرة. هذا ليس ترفًا: العقد المولَّد هو نفسه الذي تستهلكه الواجهة الأمامية لبناء أنواعها، فأي تغيير في الخادم يظهر في الوثيقة وفي الواجهة معًا بدل أن يظهر كخطأ في وقت التشغيل.</p>
<h2 id="اختبار-فحص-الصحة">اختبار فحص الصحة</h2>
<p>أول ما يُجرَّب هو مسار فحص الصحة. إرسال طلب واحد يعطي صورة كاملة عن حالة الخدمة: البيئة، والحالة العامة، والتوقيت، ثم حالة كل مورد على حدة مع زمن استجابته.</p>
<p>والمعالج يبني هذا الردّ من خريطة واحدة، ثم يضيف فيها نتيجة كل فحص:</p>
<pre><code class="language-go">	response := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-keyword">interface</span>{}{
		<span class="hljs-string">&quot;status&quot;</span>:      <span class="hljs-string">&quot;healthy&quot;</span>,
		<span class="hljs-string">&quot;timestamp&quot;</span>:   time.Now().UTC(),
		<span class="hljs-string">&quot;environment&quot;</span>: h.server.Config.Primary.Env,
		<span class="hljs-string">&quot;checks&quot;</span>:      <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-keyword">interface</span>{}),
	}
</code></pre>
<p>قراءة الردّ في الصورة تؤكّد ثلاثًا: الخادم يستجيب، وقاعدة البيانات سليمة، والذاكرة المؤقتة سليمة. ولو كان أحد الموردين معطّلًا لظهر في الردّ مع نصّ الخطأ بدل أن يظهر في السجلّات وحدها.</p>
<p><img src="/arabic-cs-library/images/go-tasker/part1--api-testing-and-docs--swagger.webp" alt="صفحة التوثيق التفاعلية بعد إرسال طلب فحص الصحة، وفيها الردّ بصيغة JSON: البيئة المحلية، والحالة العامة سليمة، وزمن استجابة قاعدة البيانات والذاكرة المؤقتة"></p>
<h2 id="من-الواجهة-إلى-المخطط">من الواجهة إلى المخطّط</h2>
<p>ينتقل الفصل بعد ذلك إلى ما سنبنيه: مهام لها عنوان ووصف وأولوية وتاريخ استحقاق، وتصنيفات يمكن ربط المهام بها، ومرفقات تأتي لاحقًا. هذه القائمة هي مدخل تصميم قاعدة البيانات، وهي الخطوة التالية مباشرة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=dfcyJQEckYU&amp;t=1349s">فيديو الفصل: اختبار الواجهة وتوثيقها</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/articles/wiki/">توثيق Go: كتابة خادم ويب</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «API testing and docs» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,o={book:s,chapter:t,chapterTitle:n,slug:a,title:p,headings:e,html:i};export{s as book,t as chapter,n as chapterTitle,o as default,e as headings,i as html,a as slug,p as title};
