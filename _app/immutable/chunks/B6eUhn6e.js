const t="go-tasker",s="part1",n="الجزء الأول: قاعدة البيانات والنماذج وكائنات النقل",a="data-models",o="بناء النماذج (Models)",e=[{depth:2,id:"ما-هو-النموذج-هنا",text:"ما هو النموذج هنا؟"},{depth:2,id:"الحقول-المشتركة-أولا",text:"الحقول المشتركة أولًا"},{depth:2,id:"الأنواع-المحدودة-الحالة-والأولوية",text:"الأنواع المحدودة: الحالة والأولوية"},{depth:2,id:"النموذج-نفسه",text:"النموذج نفسه"},{depth:2,id:"ما-يبنى-على-النموذج",text:"ما يُبنى على النموذج"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="ما-هو-النموذج-هنا">ما هو النموذج هنا؟</h2>
<p>النموذج بنية Go تقابل جدولًا في قاعدة البيانات، حقلًا بحقل. وجوده يفصل عالمين: الشيفرة تتعامل مع أنواع Go، وقاعدة البيانات تتعامل مع أعمدة. والوسيط بينهما هو ما يجعل الخطأ يظهر عند البناء لا عند التشغيل.</p>
<h2 id="الحقول-المشتركة-أولا">الحقول المشتركة أولًا</h2>
<p>كل جدول في هذا المشروع فيه ثلاثة حقول: المعرّف ووقت الإنشاء ووقت التعديل. بدل تكرارها في كل نموذج تُجمع في بنية واحدة تُضمَّن في غيرها:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Base <span class="hljs-keyword">struct</span> {
	BaseWithId
	BaseWithCreatedAt
	BaseWithUpdatedAt
}
</code></pre>
<p>التضمين هنا ليس وراثة، بل تركيب: كل نموذج يحصل على الحقول الثلاثة ويبقى قادرًا على إضافة ما يخصّه.</p>
<h2 id="الأنواع-المحدودة-الحالة-والأولوية">الأنواع المحدودة: الحالة والأولوية</h2>
<p>قيمتا الحالة والأولوية في قاعدة البيانات نصّيتان، لكنّ الشيفرة لا تقبل أي نص: تُعرَّف أنواع خاصة لا تحمل إلّا قيمًا معدودة معروفة وقت البناء:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Status <span class="hljs-type">string</span>

<span class="hljs-keyword">const</span> (
	StatusDraft     Status = <span class="hljs-string">&quot;draft&quot;</span>
	StatusActive    Status = <span class="hljs-string">&quot;active&quot;</span>
	StatusCompleted Status = <span class="hljs-string">&quot;completed&quot;</span>
	StatusArchived  Status = <span class="hljs-string">&quot;archived&quot;</span>
)

<span class="hljs-keyword">type</span> Priority <span class="hljs-type">string</span>

<span class="hljs-keyword">const</span> (
	PriorityLow    Priority = <span class="hljs-string">&quot;low&quot;</span>
	PriorityMedium Priority = <span class="hljs-string">&quot;medium&quot;</span>
	PriorityHigh   Priority = <span class="hljs-string">&quot;high&quot;</span>
)

</code></pre>
<p>هذا يحوّل خطأً كان سيظهر في وقت التشغيل (نصّ غير معروف في عمود الحالة) إلى خطأ في وقت البناء، ويجعل قائمة القيم المسموحة مقروءة في مكان واحد.</p>
<h2 id="النموذج-نفسه">النموذج نفسه</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Todo <span class="hljs-keyword">struct</span> {
	model.Base
	UserID       <span class="hljs-type">string</span>     <span class="hljs-string">\`json:&quot;userId&quot; db:&quot;user_id&quot;\`</span>
	Title        <span class="hljs-type">string</span>     <span class="hljs-string">\`json:&quot;title&quot; db:&quot;title&quot;\`</span>
	Description  *<span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;description&quot; db:&quot;description&quot;\`</span>
	Status       Status     <span class="hljs-string">\`json:&quot;status&quot; db:&quot;status&quot;\`</span>
	Priority     Priority   <span class="hljs-string">\`json:&quot;priority&quot; db:&quot;priority&quot;\`</span>
	DueDate      *time.Time <span class="hljs-string">\`json:&quot;dueDate&quot; db:&quot;due_date&quot;\`</span>
	CompletedAt  *time.Time <span class="hljs-string">\`json:&quot;completedAt&quot; db:&quot;completed_at&quot;\`</span>
	ParentTodoID *uuid.UUID <span class="hljs-string">\`json:&quot;parentTodoId&quot; db:&quot;parent_todo_id&quot;\`</span>
	CategoryID   *uuid.UUID <span class="hljs-string">\`json:&quot;categoryId&quot; db:&quot;category_id&quot;\`</span>
	Metadata     *Metadata  <span class="hljs-string">\`json:&quot;metadata&quot; db:&quot;metadata&quot;\`</span>
	SortOrder    <span class="hljs-type">int</span>        <span class="hljs-string">\`json:&quot;sortOrder&quot; db:&quot;sort_order&quot;\`</span>
}
</code></pre>
<p>القاعدة التي تحكم هذا النموذج بسيطة وتُطبَّق على كل النماذج: كل عمود لا يقبل الفراغ يصير نوع قيمة، وكل عمود يقبل الفراغ يصير مؤشّرًا. السبب أنّ القيمة الصفرية للنصّ هي نصّ فارغ، وللعدد صفر، فلو استُخدم نوع قيمة لعمود يقبل الفراغ لما أمكن التمييز بين «لم يُرسَل» و«أُرسل فارغًا». أمّا المؤشّر فقيمته الصفرية لا شيء، وهي إشارة صريحة إلى الغياب.</p>
<p>والتوسيمات في نهاية كل سطر تحمل وظيفتين معًا: اسم الحقل في JSON الذي تراه الواجهة، واسم العمود في قاعدة البيانات الذي تقرأه الاستعلامات.</p>
<h2 id="ما-يبنى-على-النموذج">ما يُبنى على النموذج</h2>
<p>إلى جانب النموذج الأساسي تُعرَّف بنى مشتقّة منه: نسخة «مكتملة» تضمّ التصنيف والأبناء والتعليقات والمرفقات، وبنية إحصاءات للمستخدم، ودالتان صغيرتان على النموذج نفسه: هل المهمة متأخّرة، وهل يمكن أن يكون لها أبناء. هذه الدوال تمنع تكرار الشرط نفسه في كل مكان لاحقًا.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=dfcyJQEckYU&amp;t=2553s">فيديو الفصل: بناء النماذج</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/ref/spec">توثيق Go: الأنواع والبنى</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Data model creation» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,r={book:t,chapter:s,chapterTitle:n,slug:a,title:o,headings:e,html:p};export{t as book,s as chapter,n as chapterTitle,r as default,e as headings,p as html,a as slug,o as title};
