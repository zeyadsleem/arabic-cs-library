const s="go-tasker",n="part3",a="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",e="reminder-email-job",t="مهمة بريد التذكير",l=[{depth:2,id:"أنواع-المهام",text:"أنواع المهام"},{depth:2,id:"حمل-المهمة",text:"حِمل المهمة"},{depth:2,id:"لماذا-طابور-أصلا",text:"لماذا طابور أصلًا؟"},{depth:2,id:"المصادقة-كواجهة",text:"المصادقة كواجهة"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="أنواع-المهام">أنواع المهام</h2>
<pre><code class="language-go"><span class="hljs-keyword">const</span> (
	TaskWelcome           = <span class="hljs-string">&quot;email:welcome&quot;</span>
	TaskReminderEmail     = <span class="hljs-string">&quot;email:reminder&quot;</span>
	TaskWeeklyReportEmail = <span class="hljs-string">&quot;email:weekly_report&quot;</span>
)
</code></pre>
<p>كل نوع مفتاح نصّي ثابت. هذا المفتاح هو ما يقرأه العمّال ليعرفوا أي دالة تنفّذ المهمة، ولهذا لا يجوز أن يتغيّر بعد أن تصبح مهامّ في الطابور: التغيير يعني مهامّ بلا مُنفِّذ.</p>
<h2 id="حمل-المهمة">حِمل المهمة</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> ReminderEmailTask <span class="hljs-keyword">struct</span> {
	UserID    <span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;user_id&quot;\`</span>
	TodoID    uuid.UUID <span class="hljs-string">\`json:&quot;todo_id&quot;\`</span>
	TodoTitle <span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;todo_title&quot;\`</span>
	DueDate   time.Time <span class="hljs-string">\`json:&quot;due_date&quot;\`</span>
	TaskType  <span class="hljs-type">string</span>    <span class="hljs-string">\`json:&quot;task_type&quot;\`</span> <span class="hljs-comment">// &quot;due_date_reminder&quot; or &quot;overdue_notification&quot;</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">EnqueueReminderEmail</span><span class="hljs-params">(client *asynq.Client, task *ReminderEmailTask)</span></span> <span class="hljs-type">error</span> {
	payload, err := json.Marshal(task)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}

	asynqTask := asynq.NewTask(TaskReminderEmail, payload,
		asynq.MaxRetry(<span class="hljs-number">3</span>),
		asynq.Queue(<span class="hljs-string">&quot;default&quot;</span>),
		asynq.Timeout(<span class="hljs-number">30</span>*time.Second))

	_, err = client.Enqueue(asynqTask)
	<span class="hljs-keyword">return</span> err
}

<span class="hljs-keyword">type</span> WeeklyReportEmailTask <span class="hljs-keyword">struct</span> {
	UserID         <span class="hljs-type">string</span>               <span class="hljs-string">\`json:&quot;user_id&quot;\`</span>
	WeekStart      time.Time            <span class="hljs-string">\`json:&quot;week_start&quot;\`</span>
	WeekEnd        time.Time            <span class="hljs-string">\`json:&quot;week_end&quot;\`</span>
	CompletedCount <span class="hljs-type">int</span>                  <span class="hljs-string">\`json:&quot;completed_count&quot;\`</span>
	ActiveCount    <span class="hljs-type">int</span>                  <span class="hljs-string">\`json:&quot;active_count&quot;\`</span>
	OverdueCount   <span class="hljs-type">int</span>                  <span class="hljs-string">\`json:&quot;overdue_count&quot;\`</span>
	CompletedTodos []todo.PopulatedTodo <span class="hljs-string">\`json:&quot;completed_todos&quot;\`</span>
	OverdueTodos   []todo.PopulatedTodo <span class="hljs-string">\`json:&quot;overdue_todos&quot;\`</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">EnqueueWeeklyReportEmail</span><span class="hljs-params">(client *asynq.Client, task *WeeklyReportEmailTask)</span></span> <span class="hljs-type">error</span> {
	payload, err := json.Marshal(task)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}

	asynqTask := asynq.NewTask(TaskWeeklyReportEmail, payload,
		asynq.MaxRetry(<span class="hljs-number">3</span>),
		asynq.Queue(<span class="hljs-string">&quot;default&quot;</span>),
		asynq.Timeout(<span class="hljs-number">60</span>*time.Second)) <span class="hljs-comment">// Longer timeout for report generation</span>

	_, err = client.Enqueue(asynqTask)
	<span class="hljs-keyword">return</span> err
}
</code></pre>
<p>الحِمل بنية Go تُسلسَل إلى JSON قبل الدفع إلى الطابور. وقيمة <code>TaskType</code> تفصل حالتين: <code>due_date_reminder</code> للتنبيه قبل الاستحقاق، و<code>overdue</code> للتنبيه بعده. الحالة جزء من البيانات لا من اسم المهمة، لأنّ المعالجة واحدة والنصّ يختلف.</p>
<h2 id="لماذا-طابور-أصلا">لماذا طابور أصلًا؟</h2>
<p>إرسال البريد عملية شبكية بطيئة وقد تفشل. لو أُرسل داخل الطلب، لانتظر المستخدم ثوانيَ، ولفقدت الرسالة كلها إن سقط الاتصال بعد حفظ البيانات. الطابور يفصل الاثنين: الطلب يدفع مهمة وينتهي، والعامل يحاول الإرسال بعد ثوانٍ، ويعيد المحاولة إن فشل.</p>
<h2 id="المصادقة-كواجهة">المصادقة كواجهة</h2>
<p>خدمة المهام تحتاج بريد المستخدم، وبريده عند مزوّد المصادقة (Clerk) لا في قاعدة بياناتنا. ولهذا تُعرَّف واجهة صغيرة:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> JobService <span class="hljs-keyword">struct</span> {
	Client      *asynq.Client
	server      *asynq.Server
	logger      *zerolog.Logger
	authService AuthServiceInterface
	emailClient *email.Client
}

<span class="hljs-keyword">type</span> AuthServiceInterface <span class="hljs-keyword">interface</span> {
	GetUserEmail(ctx context.Context, userID <span class="hljs-type">string</span>) (<span class="hljs-type">string</span>, <span class="hljs-type">error</span>)
}
</code></pre>
<p><code>AuthServiceInterface</code> بدالة واحدة <code>GetUserEmail</code>. التعريف بواجهة لا بنوع محدّد يعني أن تبديل مزوّد المصادقة لا يمسّ كود المهام: يكفي أن يوفّر النوع الجديد الدالة نفسها.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=1980s">فيديو الفصل: مهمة بريد التذكير</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Reminder email job» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:l,html:o};export{s as book,n as chapter,a as chapterTitle,p as default,l as headings,o as html,e as slug,t as title};
