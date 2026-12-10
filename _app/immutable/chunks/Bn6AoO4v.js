const t="go-tasker",n="part1",e="الجزء الأول: قاعدة البيانات والنماذج وكائنات النقل",s="observability-and-email",a="المراقبة والبريد الإلكتروني",i=[{depth:2,id:"خدمتان-لا-تعملان-بلا-حساب",text:"خدمتان لا تعملان بلا حساب"},{depth:2,id:"مفتاح-المراقبة",text:"مفتاح المراقبة"},{depth:2,id:"شكل-إعداد-المراقبة-في-الشيفرة",text:"شكل إعداد المراقبة في الشيفرة"},{depth:2,id:"فحوص-الصحة",text:"فحوص الصحة"},{depth:2,id:"مفتاح-البريد",text:"مفتاح البريد"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="خدمتان-لا-تعملان-بلا-حساب">خدمتان لا تعملان بلا حساب</h2>
<p>المراقبة والبريد في هذا المشروع ليسا كودًا نكتبه من الصفر، بل تكامل مع خدمتين خارجيتين تحتاج كلٌّ منهما مفتاحًا. الفصل هنا عمليّ بالكامل: إنشاء الحسابين، وأخذ المفتاحين، ووضعهما في ملف المتغيّرات.</p>
<h2 id="مفتاح-المراقبة">مفتاح المراقبة</h2>
<p>عند مزوّد المراقبة يُنشأ مفتاح ترخيص يُستخدم لإرسال السجلّات والآثار من الخادم إلى اللوحة. تنبيه مهمّ في الفيديو: المفتاح يظهر مرة واحدة عند إنشائه، فإن أُغلق الحوار بلا نسخه لزم إنشاء مفتاح آخر.</p>
<p>ويُختار عند الإنشاء ما يُرسَل: السجلّات، والتتبّع الموزّع، أم كليهما. وبهذين الخيارين يمكن أن نرى الطلب الواحد يمرّ من الخادم إلى قاعدة البيانات في لوحة واحدة.</p>
<h2 id="شكل-إعداد-المراقبة-في-الشيفرة">شكل إعداد المراقبة في الشيفرة</h2>
<p>الإعدادات ليست قيمًا مبثوثة، بل بنية واحدة تُقرأ من البيئة وتُتحقّق قبل الاستخدام:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> ObservabilityConfig <span class="hljs-keyword">struct</span> {
	ServiceName  <span class="hljs-type">string</span>             <span class="hljs-string">\`koanf:&quot;service_name&quot; validate:&quot;required&quot;\`</span>
	Environment  <span class="hljs-type">string</span>             <span class="hljs-string">\`koanf:&quot;environment&quot; validate:&quot;required&quot;\`</span>
	Logging      LoggingConfig      <span class="hljs-string">\`koanf:&quot;logging&quot; validate:&quot;required&quot;\`</span>
	NewRelic     NewRelicConfig     <span class="hljs-string">\`koanf:&quot;new_relic&quot; validate:&quot;required&quot;\`</span>
	HealthChecks HealthChecksConfig <span class="hljs-string">\`koanf:&quot;health_checks&quot; validate:&quot;required&quot;\`</span>
}
</code></pre>
<p>اسم الخدمة والبيئة مطلوبان دائمًا، لأنّهما ما يميّز سجلّات الإنتاج عن سجلّات التطوير في اللوحة نفسها. وإعدادات السجلّات تحمل مستوى التسجيل وصيغته وحدًّا للاستعلام البطيء: كل استعلام يتجاوز هذا الحدّ يُسجَّل، فتصير مشكلة الأداء ظاهرة قبل أن يشعر بها المستخدم.</p>
<h2 id="فحوص-الصحة">فحوص الصحة</h2>
<p>البنية نفسها تحمل إعداد فحوص الصحة: هل تُشغَّل، وبأي فاصل زمني، وما المهلة القصوى، وأي الموارد تُفحص. القيمة الافتراضية تفحص قاعدة البيانات والذاكرة المؤقتة، وهذا هو الحدّ الأدنى لخدمة تُنشر خلف موازن حمل.</p>
<p><img src="/arabic-cs-library/images/go-tasker/part1--observability-and-email--obs.webp" alt="لوحة خدمة المراقبة بعد إنشاء الحساب، وفيها قسم التطبيقات والخدمات وشاشة بدء استقبال البيانات"></p>
<h2 id="مفتاح-البريد">مفتاح البريد</h2>
<p>أمّا البريد فيُستخدم مزوّد إرسال، ويُؤخذ منه مفتاح واجهة برمجية بصلاحية كاملة، ويوضع في متغيّر واحد في ملف البيئة. القوالب نفسها تُكتب في حزمة <code>emails</code> وتُبنى إلى قوالب جاهزة، وسنعود إليها في الجزء الثالث حين نرسل التذكيرات والمتأخرات.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=dfcyJQEckYU&amp;t=885s">فيديو الفصل: المراقبة والبريد</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go: السجلّات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Observability and email» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,l={book:t,chapter:n,chapterTitle:e,slug:s,title:a,headings:i,html:o};export{t as book,n as chapter,e as chapterTitle,l as default,i as headings,o as html,s as slug,a as title};
