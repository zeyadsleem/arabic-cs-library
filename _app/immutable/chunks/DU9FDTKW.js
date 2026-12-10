const s="go-tasker",t="part3",n="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",o="notification-jobs",e="مهام التذكير والتنبيه بالمتأخرات",a=[{depth:2,id:"تنفيذ-المهمة-المجدولة",text:"تنفيذ المهمة المجدولة"},{depth:2,id:"الحالات-الأربع",text:"الحالات الأربع"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="تنفيذ-المهمة-المجدولة">تنفيذ المهمة المجدولة</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(j *DueDateRemindersJob)</span></span> Run(ctx context.Context, jobCtx *JobContext) <span class="hljs-type">error</span> {
	todos, err := jobCtx.Repositories.Todo.GetTodosDueInHours(
		ctx,
		jobCtx.Config.Cron.ReminderHours,
		jobCtx.Config.Cron.BatchSize,
	)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> err
	}

	jobCtx.Server.Logger.Info().
		Int(<span class="hljs-string">&quot;todo_count&quot;</span>, <span class="hljs-built_in">len</span>(todos)).
		Int(<span class="hljs-string">&quot;hours&quot;</span>, jobCtx.Config.Cron.ReminderHours).
		Msg(<span class="hljs-string">&quot;Found todos due soon&quot;</span>)

	userTodos := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>][]<span class="hljs-type">string</span>)
	enqueuedCount := <span class="hljs-number">0</span>

	<span class="hljs-keyword">for</span> _, todo := <span class="hljs-keyword">range</span> todos {
		<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(userTodos[todo.UserID]) &lt; jobCtx.Config.Cron.MaxTodosPerUserNotification {
			userTodos[todo.UserID] = <span class="hljs-built_in">append</span>(userTodos[todo.UserID], todo.Title)
		}

		reminderTask := &amp;job.ReminderEmailTask{
			UserID:    todo.UserID,
			TodoID:    todo.ID,
			TodoTitle: todo.Title,
			DueDate:   *todo.DueDate,
			TaskType:  <span class="hljs-string">&quot;due_date_reminder&quot;</span>,
		}

		err := job.EnqueueReminderEmail(jobCtx.JobClient, reminderTask)
		<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
			jobCtx.Server.Logger.Error().
				Err(err).
				Str(<span class="hljs-string">&quot;todo_id&quot;</span>, todo.ID.String()).
				Str(<span class="hljs-string">&quot;user_id&quot;</span>, todo.UserID).
				Msg(<span class="hljs-string">&quot;Failed to enqueue reminder email&quot;</span>)
			<span class="hljs-keyword">continue</span>
		}

		enqueuedCount++
		jobCtx.Server.Logger.Info().
			Str(<span class="hljs-string">&quot;todo_id&quot;</span>, todo.ID.String()).
			Str(<span class="hljs-string">&quot;todo_title&quot;</span>, todo.Title).
			Str(<span class="hljs-string">&quot;user_id&quot;</span>, todo.UserID).
			Msg(<span class="hljs-string">&quot;Enqueued reminder for todo&quot;</span>)
	}

	jobCtx.Server.Logger.Info().
		Int(<span class="hljs-string">&quot;enqueued_count&quot;</span>, enqueuedCount).
		Int(<span class="hljs-string">&quot;total_todos&quot;</span>, <span class="hljs-built_in">len</span>(todos)).
		Msg(<span class="hljs-string">&quot;Due date reminder emails enqueued&quot;</span>)
	<span class="hljs-keyword">for</span> userID, titles := <span class="hljs-keyword">range</span> userTodos {
		jobCtx.Server.Logger.Info().
			Str(<span class="hljs-string">&quot;user_id&quot;</span>, userID).
			Int(<span class="hljs-string">&quot;reminder_count&quot;</span>, <span class="hljs-built_in">len</span>(titles)).
			Msg(<span class="hljs-string">&quot;User reminders enqueued&quot;</span>)
	}

	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
}

<span class="hljs-comment">// --------------------------</span>

<span class="hljs-keyword">type</span> OverdueNotificationsJob <span class="hljs-keyword">struct</span>{}
</code></pre>
<p>اقرأ الدالة بالترتيب:</p>
<ol>
<li><strong>الاستعلام</strong>: <code>GetTodosDueInHours</code> تأخذ عدد الساعات وحجم الدفعة من الإعدادات. الدفعة تحدّ من حجم العمل في تشغيل واحد، فلا تتحوّل مهمة مجدولة إلى انفجار رسائل.</li>
<li><strong>السجلّ</strong>: عدد المهام الملتقطة وعدد الساعات، قبل أي إرسال. هذا السطر هو الفرق بين تشغيل صامت ناجح وتشغيل صامت فاشل.</li>
<li><strong>التجميع</strong>: <code>userTodos</code> تجمع المهام بحسب المستخدم. المستخدم الذي عنده خمس مهام مستحقّة غدًا يجب أن يتلقّى رسالة واحدة عنها، لا خمسًا.</li>
<li><strong>الدفع إلى الطابور</strong>: لكل مستخدم تُدفع مهمة بريد واحدة تحمل بيانات مهامه.</li>
</ol>
<h2 id="الحالات-الأربع">الحالات الأربع</h2>
<p>السجل نفسه يسجّل أربع مهام:</p>
<ul>
<li><code>due-date-reminders</code>: تذكير بما يستحقّ قريبًا.</li>
<li><code>overdue-notifications</code>: تنبيه بما فات موعده.</li>
<li><code>weekly-reports</code>: تقرير أسبوعي بما أُنجز وما بقي.</li>
<li><code>auto-archive</code>: أرشفة المهام المكتملة القديمة.</li>
</ul>
<p>كلها تشترك في الشكل: <code>Name</code> و<code>Description</code> و<code>Run</code>. وهذا الشكل هو الواجهة التي تُدار بها، لا أسماء دوال متفرّقة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=3000s">فيديو الفصل: مهام التذكير والتنبيه بالمتأخرات</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/database/">توثيق Go: الوصول إلى قواعد البيانات</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Reminder and overdue notification jobs» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,l={book:s,chapter:t,chapterTitle:n,slug:o,title:e,headings:a,html:r};export{s as book,t as chapter,n as chapterTitle,l as default,a as headings,r as html,o as slug,e as title};
