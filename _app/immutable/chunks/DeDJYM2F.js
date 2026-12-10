const t="go-tasker",a="part1",s="الجزء الأول: قاعدة البيانات والنماذج وكائنات النقل",n="database-configuration",e="إعداد قاعدة البيانات",o=[{depth:2,id:"ما-يتبقى-بعد-المفاتيح",text:"ما يتبقّى بعد المفاتيح"},{depth:2,id:"بناء-سلسلة-الاتصال",text:"بناء سلسلة الاتصال"},{depth:2,id:"قاعدة-البيانات-والذاكرة-المؤقتة",text:"قاعدة البيانات والذاكرة المؤقتة"},{depth:2,id:"صحة-الاتصال",text:"صحة الاتصال"},{depth:2,id:"الخطأ-التالي-قاعدة-البيانات-غير-موجودة",text:"الخطأ التالي: قاعدة البيانات غير موجودة"},{depth:2,id:"المراجع",text:"المراجع"}],d=`<h2 id="ما-يتبقى-بعد-المفاتيح">ما يتبقّى بعد المفاتيح</h2>
<p>بعد مفاتيح المصادقة والبريد والمراقبة والتخزين، يبقى أكبر قسم في ملف البيئة: قاعدة البيانات. المشروع يستخدم قاعدة بيانات علائقية، ويتصل بها عبر حزمة Go معروفة، وتُبنى سلسلة الاتصال من قيم البيئة لا من نصّ ثابت.</p>
<h2 id="بناء-سلسلة-الاتصال">بناء سلسلة الاتصال</h2>
<p>لاحظ في الشيفرة أنّ كلمة المرور تُرمَّز قبل وضعها في السلسلة. هذا سطر صغير يمنع خطأً مزعجًا: كلمة مرور فيها رموز خاصة تُفسد السلسلة إن لم تُرمَّز، فيظهر الخطأ كأنّه خطأ شبكة أو اسم مستخدم، ويضيع وقت طويل في البحث عن سببه:</p>
<pre><code class="language-go">	hostPort := net.JoinHostPort(cfg.Database.Host, strconv.Itoa(cfg.Database.Port))

	<span class="hljs-comment">// URL-encode the password</span>
	encodedPassword := url.QueryEscape(cfg.Database.Password)
	dsn := fmt.Sprintf(<span class="hljs-string">&quot;postgres://%s:%s@%s/%s?sslmode=%s&quot;</span>,
		cfg.Database.User,
		encodedPassword,
		hostPort,
		cfg.Database.Name,
		cfg.Database.SSLMode,
	)
</code></pre>
<h2 id="قاعدة-البيانات-والذاكرة-المؤقتة">قاعدة البيانات والذاكرة المؤقتة</h2>
<p>في التطوير يعمل كلٌّ منهما على الجهاز نفسه: قاعدة البيانات على منفذها المعتاد، والذاكرة المؤقتة على عنوان محلّي. وفي الإنتاج يُستبدل العنوانان بعنوان خدمة مُدارة. لا يتغيّر في الشيفرة سطر واحد، لأنّ كل شيء يُقرأ من البيئة.</p>
<p>والمؤلف في الفيديو يشغّل خدمتيه على خادم منزلي منفصل، فيبدّل اسم المضيف فقط. هذا التفصيل مفيد: هو يبيّن أنّ الحدّ الفاصل ليس بين تطوير وإنتاج، بل بين قيمة تُقرأ وقيمة مكتوبة في الشيفرة.</p>
<h2 id="صحة-الاتصال">صحة الاتصال</h2>
<p>آخر ما يُضبط في الملف هو فحوص الصحة: هل تُشغَّل، وبأي فاصل، وما المهلة، وأي الموارد تُفحص:</p>
<pre><code class="language-env">TASKER_OBSERVABILITY.HEALTH_CHECKS.ENABLED=&quot;true&quot;
TASKER_OBSERVABILITY.HEALTH_CHECKS.INTERVAL=&quot;30s&quot;
TASKER_OBSERVABILITY.HEALTH_CHECKS.TIMEOUT=&quot;5s&quot;
TASKER_OBSERVABILITY.HEALTH_CHECKS.CHECKS=&quot;database,redis&quot;
</code></pre>
<p>مهلة الفحص هنا خمس ثوانٍ، والفاصل ثلاثون. وهذان الرقمان يحدّدان سلوك الخدمة عند تعطّل قاعدة البيانات: الفحص يفشل بعد خمس ثوانٍ لا بعد دقيقة، ويُعاد كل نصف دقيقة.</p>
<h2 id="الخطأ-التالي-قاعدة-البيانات-غير-موجودة">الخطأ التالي: قاعدة البيانات غير موجودة</h2>
<p>بعد ضبط كل المتغيّرات يعمل الخادم ويحاول الاتصال، فيفشل لأنّ قاعدة البيانات المطلوبة لم تُنشأ بعد. الحلّ ليس في الشيفرة: تُنشأ القاعدة من أداة إدارة قاعدة البيانات، ثم يعمل الاتصال. ولهذا يظهر في سجلّ الخادم بعد ذلك ثلاثة أسطر: اتصال قاعدة البيانات، ثم بدء خادم المهام الخلفية، ثم بدء الخادم على منفذه.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=dfcyJQEckYU&amp;t=1163s">فيديو الفصل: إعداد قاعدة البيانات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: قاعدة البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Database configuration» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:t,chapter:a,chapterTitle:s,slug:n,title:e,headings:o,html:d};export{t as book,a as chapter,s as chapterTitle,p as default,o as headings,d as html,n as slug,e as title};
