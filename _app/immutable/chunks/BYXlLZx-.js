const s="go-tasker",n="part3",t="الجزء الثالث: المرفقات وقوالب البريد والطابور والمهام المجدولة",a="cron-entrypoint",e="سطر الأوامر وسجلّ المهام",o=[{depth:2,id:"السجل",text:"السجلّ"},{depth:2,id:"لماذا-سجل-لا-شروط",text:"لماذا سجلّ لا شروط؟"},{depth:2,id:"سطر-الأوامر",text:"سطر الأوامر"},{depth:2,id:"الاستدعاء",text:"الاستدعاء"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="السجل">السجلّ</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewJobRegistry</span><span class="hljs-params">()</span></span> *JobRegistry {
	registry := &amp;JobRegistry{
		jobs: <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]Job),
	}

	registry.Register(&amp;DueDateRemindersJob{})
	registry.Register(&amp;OverdueNotificationsJob{})
	registry.Register(&amp;WeeklyReportsJob{})
	registry.Register(&amp;AutoArchiveJob{})

	<span class="hljs-keyword">return</span> registry
}
</code></pre>
<p>بنية واحدة تحمل كل المهام في خريطة بالاسم، ودالة إنشاء تسجّل الأربع. ثم <code>Get</code> بالاسم و<code>List</code> للأسماء و<code>Help</code> لوصف كل مهمة.</p>
<h2 id="لماذا-سجل-لا-شروط">لماذا سجلّ لا شروط؟</h2>
<p>بدون السجل، كان تشغيل مهمة يعني كتلة <code>switch</code> على اسم، وسطرًا جديدًا في مكانين عند إضافة مهمة. بالسجل، إضافة مهمة سطر واحد في دالة الإنشاء، وكل شيء آخر (الأوامر، والمساعدة، والتشغيل) يعمل بها تلقائيًا.</p>
<h2 id="سطر-الأوامر">سطر الأوامر</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	rootCmd := &amp;cobra.Command{
		Use:   <span class="hljs-string">&quot;cron&quot;</span>,
		Short: <span class="hljs-string">&quot;Tasker Cron Job Runner&quot;</span>,
		Long:  <span class="hljs-string">&quot;Tasker Cron Job Runner - Execute scheduled jobs for the Tasker task management system&quot;</span>,
	}

	<span class="hljs-comment">// List command</span>
	listCmd := &amp;cobra.Command{
		Use:   <span class="hljs-string">&quot;list&quot;</span>,
		Short: <span class="hljs-string">&quot;List available cron jobs&quot;</span>,
		Run: <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(cmd *cobra.Command, args []<span class="hljs-type">string</span>)</span></span> {
			registry := cron.NewJobRegistry()
			fmt.Print(registry.Help())
		},
	}
	rootCmd.AddCommand(listCmd)

	<span class="hljs-comment">// Create subcommands for each job</span>
	registry := cron.NewJobRegistry()
	<span class="hljs-keyword">for</span> _, jobName := <span class="hljs-keyword">range</span> registry.List() {
		job, _ := registry.Get(jobName)
		<span class="hljs-comment">// Capture jobName in closure</span>
		name := jobName
		jobCmd := &amp;cobra.Command{
			Use:   job.Name(),
			Short: job.Description(),
			RunE: <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(cmd *cobra.Command, args []<span class="hljs-type">string</span>)</span></span> <span class="hljs-type">error</span> {
				<span class="hljs-keyword">return</span> runJob(name)
			},
		}
		rootCmd.AddCommand(jobCmd)
	}

	<span class="hljs-keyword">if</span> err := rootCmd.Execute(); err != <span class="hljs-literal">nil</span> {
		os.Exit(<span class="hljs-number">1</span>)
	}
}
</code></pre>
<p>هذا الملف يبني أداة سطر أوامر بـ Cobra: أمر <code>list</code> يطبع المهام المتاحة، وأمر لكل مهمة باسمها.</p>
<p>السطر الذي يستحقّ التوقّف هو <code>for _, jobName := range registry.List()</code>: الأوامر تُبنى من السجل نفسه. أضف مهمة إلى السجل فتصير أمرًا في الأداة بلا لمس هذا الملف.</p>
<p>ولاحظ التعليق <code>// Capture jobName in closure</code>: متغيّر الحلقة في Go يتغيّر مع كل دورة، فلو أُغلق عليه مباشرةً لأشارت كل الأوامر إلى المهمة الأخيرة. لهذا تُنسخ القيمة إلى متغيّر جديد <code>name</code> قبل الإغلاق. هذا خطأ يقع كثيرًا، وأثره أن كل أمر يشغّل المهمة الخطأ.</p>
<h2 id="الاستدعاء">الاستدعاء</h2>
<p>من سطر الأوامر: <code>cron list</code> يطبع المهام المتاحة، و<code>cron due-date-reminders</code> يشغّل مهمة واحدة. التشغيل من مُجدول خارجي، والمهمة تُنفّذ ثم تنتهي، ورمز الخروج يخبر المُجدول بالنتيجة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=ANSO2Y9szJI&amp;t=3360s">فيديو الفصل: سطر الأوامر وسجلّ المهام</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Cron entrypoint and registry» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,p={book:s,chapter:n,chapterTitle:t,slug:a,title:e,headings:o,html:r};export{s as book,n as chapter,t as chapterTitle,p as default,o as headings,r as html,a as slug,e as title};
