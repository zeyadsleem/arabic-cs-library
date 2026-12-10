const e="go-tasker",t="part3",o="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",n="cron-module-setup",s="تهيئة وحدة العمليات المجدولة",r=[{depth:2,id:"ما-تحتاجه-العملية-المجدولة",text:"ما تحتاجه العملية المجدولة"},{depth:2,id:"لماذا-عملية-منفصلة",text:"لماذا عملية منفصلة؟"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="ما-تحتاجه-العملية-المجدولة">ما تحتاجه العملية المجدولة</h2>
<p>الخادم يُنشأ مرة واحدة ويعيش. العملية المجدولة تعمل دقائق ثم تنتهي، فتحتاج أن تبني كل ما يحتاجه الخادم بنفسها: الإعدادات، والسجلّ، وقاعدة البيانات، و Redis، والمستودعات. هذا هو الحاوية التي تحملها:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> JobContext <span class="hljs-keyword">struct</span> {
	Config        *config.Config
	Server        *server.Server
	JobClient     *asynq.Client
	Repositories  *repository.Repositories
	LoggerService *logger.LoggerService
}
</code></pre>
<p><code>JobContext</code> ليس نسخة من <code>server.Server</code>؛ هو ما تحتاجه المهمة المجدولة فعلًا: الإعدادات (لتعرف كم ساعة قبل الاستحقاق تُرسل التذكيرات وكم حجم الدفعة)، و<code>JobClient</code> لدفع مهامّ البريد إلى الطابور، والمستودعات للقراءة. ولا يحتوي معالجات HTTP ولا وسائط، لأنّ لا طلب هنا.</p>
<p><code>NewJobContext</code> يبني كل ذلك بالترتيب نفسه الذي يبنيه به الخادم. التكرار مقصود: العمليتان مستقلّتان، ولكل منهما دورة حياة مختلفة.</p>
<h2 id="لماذا-عملية-منفصلة">لماذا عملية منفصلة؟</h2>
<p>لأنّ جدولة شيء يعمل كل يوم لا تحتاج أن تعيش في خادم الويب. لو وُضعت داخله، لأُعيد تشغيلها مع كل نشر، ولكانت مصيرها مصير نسخة واحدة من الخادم. العملية المنفصلة تُشغَّل من مُجدول خارجي (مثل مهمة مجدولة في منصّة الاستضافة) وتعطي رمز خروج يسجّله المشغّل.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=2700s">فيديو الفصل: تهيئة وحدة العمليات المجدولة</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Cron module setup» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:e,chapter:t,chapterTitle:o,slug:n,title:s,headings:r,html:p};export{e as book,t as chapter,o as chapterTitle,c as default,r as headings,p as html,n as slug,s as title};
