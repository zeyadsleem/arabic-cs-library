const s="go-tasker",a="part3",n="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",t="email-templates",l="قوالب البريد بـ React Email",e=[{depth:2,id:"القالب-كمكون",text:"القالب كمكوّن"},{depth:2,id:"من-القالب-إلى-الخادم",text:"من القالب إلى الخادم"},{depth:2,id:"لماذا-html-جاهز",text:"لماذا HTML جاهز؟"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="القالب-كمكون">القالب كمكوّن</h2>
<p>قوالب البريد في هذا المشروع مكتوبة بـ React Email، أي كمكوّنات React تُصيَّر إلى HTML يصلح للبريد. هذا هو رأس قالب التذكير:</p>
<pre><code class="language-tsx"><span class="hljs-keyword">import</span> {
  <span class="hljs-title class_">Body</span>,
  <span class="hljs-title class_">Button</span>,
  <span class="hljs-title class_">Container</span>,
  <span class="hljs-title class_">Head</span>,
  <span class="hljs-title class_">Heading</span>,
  <span class="hljs-title class_">Hr</span>,
  <span class="hljs-title class_">Html</span>,
  <span class="hljs-title class_">Img</span>,
  <span class="hljs-title class_">Link</span>,
  <span class="hljs-title class_">Preview</span>,
  <span class="hljs-title class_">Section</span>,
  <span class="hljs-title class_">Text</span>,
  <span class="hljs-title class_">Tailwind</span>,
} <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@react-email/components&quot;</span>;

<span class="hljs-keyword">interface</span> <span class="hljs-title class_">DueDateReminderEmailProps</span> {
  <span class="hljs-attr">todoTitle</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">todoID</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">dueDate</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">daysUntilDue</span>: <span class="hljs-built_in">string</span>;
}

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">DueDateReminderEmail</span> = (<span class="hljs-params">{
  todoTitle = <span class="hljs-string">&quot;{{.TodoTitle}}&quot;</span>,
  todoID = <span class="hljs-string">&quot;{{.TodoID}}&quot;</span>,
  dueDate = <span class="hljs-string">&quot;{{.DueDate}}&quot;</span>,
  daysUntilDue = <span class="hljs-string">&quot;{{.DaysUntilDue}}&quot;</span>,
}: <span class="hljs-title class_">DueDateReminderEmailProps</span></span>) =&gt; {
</code></pre>
<p>ثلاثة أشياء تُقرأ من هنا:</p>
<p><strong>الخصائص</strong> هي بيانات القالب: عنوان المهمة، ومعرّفها، وتاريخ الاستحقاق، وعدد الأيام الباقية. لا شيء يُقرأ من الشبكة داخل القالب، فالتصيير قابل للاختبار بلا خدمة.</p>
<p><strong>القيم الافتراضية</strong> <code>{{.TodoTitle}}</code> وأخواتها ليست زينة: هذه هي العلامات التي يبحث عنها مُصيِّر Go ويستبدلها بالقيم الحقيقية. ولهذا يستطيع القالب الواحد أن يُصيَّر من الخادم بلا Node.js في وقت التشغيل.</p>
<p><strong>اللون يتغيّر بالمعطى</strong>، <code>daysUntilDue &lt;= 1</code> أحمر وإلا برتقالي. قرار العرض يُتّخذ في القالب لا في الخادم.</p>
<h2 id="من-القالب-إلى-الخادم">من القالب إلى الخادم</h2>
<p>القوالب تُصيَّر إلى ملفات HTML في مجلّد القوالب، والخادم يعرفها بالاسم:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> email

<span class="hljs-keyword">type</span> Template <span class="hljs-type">string</span>

<span class="hljs-keyword">const</span> (
	TemplateWelcome             Template = <span class="hljs-string">&quot;welcome&quot;</span>
	TemplateDueDateReminder     Template = <span class="hljs-string">&quot;due-date-reminder&quot;</span>
	TemplateOverdueNotification Template = <span class="hljs-string">&quot;overdue-notification&quot;</span>
	TemplateWeeklyReport        Template = <span class="hljs-string">&quot;weekly-report&quot;</span>
)
</code></pre>
<p><code>Template</code> نوع نصّي لا <code>string</code> عادي: يمنع تمرير أي نصّ عشوائي إلى دالة الإرسال، ويجعل أسماء القوالب الأربعة قائمةً مغلقة يتحقّق منها المُصرِّف.</p>
<h2 id="لماذا-html-جاهز">لماذا HTML جاهز؟</h2>
<p>تصيير البريد في وقت الإرسال يعني أن ينتظر المستخدم ثوانيَ إضافية، وأن يتحمّل الخادم تكلفة محرّك تصيير في كل رسالة. تصييره مرة واحدة عند البناء يجعل الإرسال قراءة ملف وإرساله.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=1620s">فيديو الفصل: قوالب البريد بـ React Email</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Email templates with React Email» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,o={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:e,html:p};export{s as book,a as chapter,n as chapterTitle,o as default,e as headings,p as html,t as slug,l as title};
