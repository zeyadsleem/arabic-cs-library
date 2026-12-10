const t="go-tasker",o="part4",e="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",n="backend-production-settings",a="إعدادات الإنتاج في الخلفية",s=[{depth:2,id:"الإعدادات-كلها-في-بنية-واحدة",text:"الإعدادات كلها في بنية واحدة"},{depth:2,id:"الفرق-بين-المحلي-والإنتاج",text:"الفرق بين المحلي والإنتاج"},{depth:2,id:"ما-يجب-أن-يبقى-سرا",text:"ما يجب أن يبقى سرًّا"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="الإعدادات-كلها-في-بنية-واحدة">الإعدادات كلها في بنية واحدة</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Config <span class="hljs-keyword">struct</span> {
	Primary       Primary              <span class="hljs-string">\`koanf:&quot;primary&quot; validate:&quot;required&quot;\`</span>
	Server        ServerConfig         <span class="hljs-string">\`koanf:&quot;server&quot; validate:&quot;required&quot;\`</span>
	Database      DatabaseConfig       <span class="hljs-string">\`koanf:&quot;database&quot; validate:&quot;required&quot;\`</span>
	Auth          AuthConfig           <span class="hljs-string">\`koanf:&quot;auth&quot; validate:&quot;required&quot;\`</span>
	Redis         RedisConfig          <span class="hljs-string">\`koanf:&quot;redis&quot; validate:&quot;required&quot;\`</span>
	Integration   IntegrationConfig    <span class="hljs-string">\`koanf:&quot;integration&quot; validate:&quot;required&quot;\`</span>
	Observability *ObservabilityConfig <span class="hljs-string">\`koanf:&quot;observability&quot;\`</span>
	AWS           AWSConfig            <span class="hljs-string">\`koanf:&quot;aws&quot; validate:&quot;required&quot;\`</span>
	Cron          *CronConfig          <span class="hljs-string">\`koanf:&quot;cron&quot;\`</span>
}
</code></pre>
<p>هذه البنية هي عقد الإعداد: <code>Primary</code> للبيئة، و<code>Server</code> للمنافذ والمهل، و<code>Database</code> و<code>Redis</code>، و<code>Auth</code>، و<code>Integration</code>، و<code>Observability</code>، و<code>AWS</code>، و<code>Cron</code>. ووسم <code>validate:&quot;required&quot;</code> يعني أنّ الخادم يرفض الإقلاع إن نقص قسم كامل بدل أن يعمل بنصف إعداد.</p>
<h2 id="الفرق-بين-المحلي-والإنتاج">الفرق بين المحلي والإنتاج</h2>
<p>محليًا تُقرأ المتغيّرات مسطّحة: <code>DATABASE_HOST</code>، <code>DATABASE_PORT</code>. وفي المنصّة تصل مجموعةً تحت بادئة واحدة: كل ما يبدأ بـ <code>DATABASE_</code> يصل كخريطة واحدة، لا كمتغيّرات منفصلة. ولهذا تحتاج طبقة الإعداد خطوة إضافية تمرّ على الخريطة وتضع كل مفتاح في مكانه.</p>
<p>هذا نوع الفروق التي لا تظهر إلا عند النشر: الكود صحيح، والبيئة مختلفة. ولهذا يستحقّ النشر تحقّقًا مستقلًا لا مجرّد «البناء نجح».</p>
<h2 id="ما-يجب-أن-يبقى-سرا">ما يجب أن يبقى سرًّا</h2>
<p>مفتاح Clerk، وكلمة سرّ قاعدة البيانات، وبيانات اعتماد Redis، ومفتاحا S3. كلها متغيّرات بيئة في المنصّة لا قيمًا في المستودع. ولهذا أيضًا يعمل المشروع محليًا بملف <code>.env</code> لا يُرفع.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=1403s">فيديو الفصل: إعدادات الإنتاج في الخلفية</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Backend production settings» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,d={book:t,chapter:o,chapterTitle:e,slug:n,title:a,headings:s,html:i};export{t as book,o as chapter,e as chapterTitle,d as default,s as headings,i as html,n as slug,a as title};
