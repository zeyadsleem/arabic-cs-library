const s="go-tasker",n="part3",a="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",o="index",t="نظرة عامة على الجزء الثالث",e=[{depth:2,id:"ما-بقي-من-المشروع",text:"ما بقي من المشروع"},{depth:2,id:"لماذا-جدول-جديد-لا-عمود",text:"لماذا جدول جديد لا عمود؟"},{depth:2,id:"بنية-go-التي-تقابل-الجدول",text:"بنية Go التي تقابل الجدول"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="ما-بقي-من-المشروع">ما بقي من المشروع</h2>
<p>انتهى الجزء الثاني عند واجهة برمجية تعمل: مسارات، ومعالجات، وخدمات، ومستودعات، وعقد OpenAPI مُختبَر في Scalar. لكن تطبيق مهام بلا مرفقات وبلا تذكير ليس تطبيقًا إنتاجيًا بعد.</p>
<p>هذا الجزء يضيف ما يجعله كذلك:</p>
<ol>
<li><strong>المرفقات:</strong> جدول جديد، ورفع إلى تخزين متوافق مع S3، وتنزيل برابط موقّع مسبقًا، وحذف يفرّغ التخزين أيضًا.</li>
<li><strong>قوالب البريد:</strong> قوالب React Email تُصيَّر إلى HTML.</li>
<li><strong>المهام في الخلفية:</strong> طابور مهام وعمّال (workers) لتنفيذ ما لا يصحّ تنفيذه داخل الطلب.</li>
<li><strong>العمليات المجدولة (Cron):</strong> تذكير بالمهام القريبة، وتقرير أسبوعي، وتنبيه بالمتأخرات.</li>
<li><strong>الاختبارات التكاملية:</strong> قاعدة بيانات حقيقية داخل حاوية، واختبارات للمستودعات.</li>
</ol>
<h2 id="لماذا-جدول-جديد-لا-عمود">لماذا جدول جديد لا عمود؟</h2>
<p>المرفق كائن له معرّف واسم وحجم ونوع ومن رفعه ومفتاح التنزيل. مهمة واحدة قد تحمل عدّة مرفقات، فالتخزين في عمود واحد يعني نصًّا مفكوكًا يُعاد تحليله في كل قراءة. الجدول الجديد يحمل كل ذلك بأنواعه:</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> todo_attachments (
    id UUID <span class="hljs-keyword">PRIMARY KEY</span> <span class="hljs-keyword">DEFAULT</span> gen_random_uuid(),
    created_at <span class="hljs-type">TIMESTAMP</span>(<span class="hljs-number">3</span>) <span class="hljs-keyword">WITH</span> <span class="hljs-type">TIME</span> ZONE <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    updated_at <span class="hljs-type">TIMESTAMP</span>(<span class="hljs-number">3</span>) <span class="hljs-keyword">WITH</span> <span class="hljs-type">TIME</span> ZONE <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> <span class="hljs-built_in">CURRENT_TIMESTAMP</span>,
    
    todo_id UUID <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">REFERENCES</span> todos <span class="hljs-keyword">ON</span> <span class="hljs-keyword">DELETE</span> CASCADE,
    name TEXT <span class="hljs-keyword">NOT NULL</span>,
    uploaded_by TEXT <span class="hljs-keyword">NOT NULL</span>,
    download_key TEXT <span class="hljs-keyword">NOT NULL</span>,
    file_size <span class="hljs-type">BIGINT</span>,
    mime_type TEXT
);

<span class="hljs-comment">-- Indexes for todo_attachments</span>
<span class="hljs-keyword">CREATE</span> INDEX idx_todo_attachments_todo_id <span class="hljs-keyword">ON</span> todo_attachments(todo_id);
<span class="hljs-keyword">CREATE</span> INDEX idx_todo_attachments_uploaded_by <span class="hljs-keyword">ON</span> todo_attachments(uploaded_by);

<span class="hljs-comment">-- Updated at trigger for todo_attachments</span>
<span class="hljs-keyword">CREATE</span> <span class="hljs-keyword">TRIGGER</span> set_updated_at_todo_attachments
    BEFORE <span class="hljs-keyword">UPDATE</span> <span class="hljs-keyword">ON</span> todo_attachments
    <span class="hljs-keyword">FOR</span> <span class="hljs-keyword">EACH</span> <span class="hljs-type">ROW</span>
    <span class="hljs-keyword">EXECUTE</span> <span class="hljs-keyword">FUNCTION</span> trigger_set_updated_at();
</code></pre>
<p>لاحظ ثلاثة قرارات في هذه الترحيلة:</p>
<p><strong><code>REFERENCES todos ON DELETE CASCADE</code>.</strong> حذف المهمة يحذف مرفقاتها من قاعدة البيانات تلقائيًا. البديل (حذف يدوي في الكود) يعني صفوفًا يتيمة كلما نُسي مسار.</p>
<p><strong><code>download_key</code> لا <code>url</code>.</strong> يُخزَّن مفتاح الكائن في التخزين، لا رابطًا. الروابط الموقّعة تنتهي صلاحيتها، وتخزينها يعني روابط ميتة في قاعدة البيانات.</p>
<p><strong>فهارس على <code>todo_id</code> و<code>uploaded_by</code>.</strong> كل قراءة تقريبًا تُرشَّح بأحدهما.</p>
<h2 id="بنية-go-التي-تقابل-الجدول">بنية Go التي تقابل الجدول</h2>
<pre><code class="language-go"><span class="hljs-keyword">package</span> todo

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;github.com/google/uuid&quot;</span>
	<span class="hljs-string">&quot;github.com/sriniously/tasker/internal/model&quot;</span>
)

<span class="hljs-keyword">type</span> TodoAttachment <span class="hljs-keyword">struct</span> {
	model.Base
	TodoID      uuid.UUID <span class="hljs-string">\`json:&quot;todoId&quot; db:&quot;todo_id&quot;\`</span>
	Name        <span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;name&quot; db:&quot;name&quot;\`</span>
	UploadedBy  <span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;uploadedBy&quot; db:&quot;uploaded_by&quot;\`</span>
	DownloadKey <span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;downloadKey&quot; db:&quot;download_key&quot;\`</span>
	FileSize    *<span class="hljs-type">int64</span>    <span class="hljs-string">\`json:&quot;fileSize&quot; db:&quot;file_size&quot;\`</span>
	MimeType    *<span class="hljs-type">string</span>   <span class="hljs-string">\`json:&quot;mimeType&quot; db:&quot;mime_type&quot;\`</span>
}
</code></pre>
<p><code>model.Base</code> تحمل المعرّف وطوابع الوقت المشتركة بين الجداول، ووسوم <code>db</code> تربط الأعمدة بالحقول. و<code>FileSize *int64</code> و<code>MimeType *string</code> مؤشّران لأنّ العمودين يقبلان <code>NULL</code>: قد يصل ملف بلا نوع معروف.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=0s">فيديو الفصل: نظرة عامة على الجزء الثالث</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Attachments models and DTOs» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,l={book:s,chapter:n,chapterTitle:a,slug:o,title:t,headings:e,html:p};export{s as book,n as chapter,a as chapterTitle,l as default,e as headings,p as html,o as slug,t as title};
