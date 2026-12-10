const n="backend-first-principles",s="twelve-factor",e="منهجية التطبيقات ذات الاثني عشر عاملاً",t="config-and-backing-services",a="config في البيئة، وbacking services تُعلَّق لا تُبنى",i=[{depth:2,id:"ما-الذي-يعد-config",text:"ما الذي يُعدّ config"},{depth:2,id:"لماذا-environment-variables",text:"لماذا environment variables"},{depth:2,id:"لا-تجمع-config-في-بيئات-مسماة",text:"لا تجمّع config في بيئات مسمّاة"},{depth:2,id:"الاستثناء-secrets",text:"الاستثناء: secrets"},{depth:2,id:"backing-services-تعلق",text:"backing services تُعلَّق"},{depth:2,id:"شكل-handle",text:"شكل handle"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="ما-الذي-يعد-config">ما الذي يُعدّ config</h2>
<p>الـ config (التهيئة) كل ما يُرجَّح أن يختلف بين deploy وأخرى: رابط قاعدة البيانات، ومفتاح مزوّد البريد، ونقطة تخزين الملفات، ورابط الكاش. في حاسوبك تتصل بقاعدة داخل حاوية، وفي الإنتاج بقاعدة مُدارة داخل شبكة خاصة، والشيفرة نفسها في الحالتين.</p>
<p>والسؤال الذي يحلّ الخلاف: هل تستطيع أن تفتح مستودعك للعالم الآن، لا بعد سنة، دون أن تنكشف بيانات اعتماد واحدة؟ لا يسألك هل ستفعل، بل هل تقدر. فإن كان الجواب لا، فالـ config تسكن داخل شيفرتك حيث لا يجب.</p>
<h2 id="لماذا-environment-variables">لماذا environment variables</h2>
<p>لأنها تتغيّر بين النشرات دون لمس ملف، ولأنها لا تُدفع إلى المستودع سهوًا، وهو السبيل الذي تتسرّب منه البيانات كل يوم، ولأنها جزء من نظام التشغيل نفسه لا من لغة أو إطار، فتصلح لبرنامج جو كما تصلح لسكربت صدفة.</p>
<p>وقبلها كان لكل إطار ملفّه: خصائص جافا، وملف قاعدة البيانات في روبي، وكلها انتهى بها الأمر مرفوعة في المستودع.</p>
<p>وفي تطبيق المهام الذي بُني في هذه السلسلة، حزمة الـ config تُعلن كل شيء في بُنية واحدة: الخادم، وقاعدة البيانات، والمصادقة، والكاش، والبريد، والتخزين، والمراقبة. ثمانية وثلاثون قيمة، كلها تُقرأ من الـ environment variables ببادئة واحدة. والشيفرة التي تقرأها لم تتغيّر تقريبًا، بينما تغيّرت القيم عشرات المرّات. شيئان بمعدّلَي تغيّر مختلفين لا يسكنان في مكان واحد.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Config <span class="hljs-keyword">struct</span> {
	ServerPort <span class="hljs-type">string</span>
	DBURL      <span class="hljs-type">string</span>
	RedisURL   <span class="hljs-type">string</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Load</span><span class="hljs-params">()</span></span> Config {
	<span class="hljs-keyword">return</span> Config{
		ServerPort: os.Getenv(<span class="hljs-string">&quot;TASKER_SERVER_PORT&quot;</span>),
		DBURL:      os.Getenv(<span class="hljs-string">&quot;TASKER_DATABASE_URL&quot;</span>),
		RedisURL:   os.Getenv(<span class="hljs-string">&quot;TASKER_REDIS_URL&quot;</span>),
	}
}
</code></pre>
<h2 id="لا-تجمع-config-في-بيئات-مسماة">لا تجمّع config في بيئات مسمّاة</h2>
<p>ملف لكل بيئة: تطوير، واختبار، وتجريب، وإنتاج. يبدو مرتّبًا، ثم يحتاج أحدهم deploy تشبه التجريب إلا في قاعدة البيانات، فتضيف ملفًا رابعًا، ثم خامسًا. القاعدة أن تكون كل قيمة مستقلة، وأن تُركَّب الـ deploy بضبط القيم لا باختيار اسم وضع.</p>
<h2 id="الاستثناء-secrets">الاستثناء: secrets</h2>
<p>الـ environment variables مناسبة لاسم مضيف قاعدة بيانات، لكنها ليست المكان الأمثل لكلمة سرّها. الـ secrets (الأسرار) تتسرّب: العمليات الابنة ترث البيئة، وأدوات تتبّع الأعطال تطبعها كاملة، وفي لينكس يستطيع من يملك الصلاحية قراءتها من مسار العملية.</p>
<p>الطريق الأسلم خدمة secrets مخصّصة يقرأ منها التطبيق عند الإقلاع ويحفظها في الذاكرة، ثم يدير تدويرها وتدقيقها. ومن يعمل وحده أو في فريق صغير تكفيه أسرار المنصّة، وهي أفضل من كلمة سرّ مرفوعة في المستودع.</p>
<h2 id="backing-services-تعلق">backing services تُعلَّق</h2>
<p>الـ backing service (الخدمة المساندة) كل ما تستهلكه خدمتك عبر الشبكة: قاعدة البيانات، والكاش، والطابور، والبريد، والتخزين، ومزوّد الدفع. والقاعدة ألّا تفرّق في شيفرتك بين خدمة تشغّلها أنت وخدمة يشغّلها غيرك. كلها موارد معلّقة تُوصَل بـ handle (مقبض): رابط مع بيانات اعتماد.</p>
<p>والاختبار: بدّل قاعدة بياناتك المحلية بخدمة مُدارة، أو العكس، دون تغيير سطر واحد. إن نجحت، فأنت على العامل. وإن اضطررت إلى شرط في الشيفرة يقول: إن كنا في الإنتاج فافعل كذا، فقد خرجت عنه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/twelve-factor--config-and-backing-services--backing-services.jpg" alt="لقطة من الفيديو تظهر صفحة العامل الرابع: الخدمات المساندة موارد معلّقة، وتُوصف بأنها تُستهلك عبر الشبكة، وأن كل مورد يُوصَل بمقبض واحد"></p>
<h2 id="شكل-handle">شكل handle</h2>
<p>رابط واحد يحمل كل ما تحتاجه: المخطّط الذي يقول بأي بروتوكول تتكلّم، ثم اسم المستخدم وكلمة السرّ، ثم المضيف، ثم المنفذ، ثم اسم قاعدة البيانات. سلسلة واحدة، وهي وحدها ما يتغيّر بين البيئات.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=2_fcv3-XfN4&amp;t=1900s">الفيديو على يوتيوب</a></li>
<li><a href="https://12factor.net/config">العامل الثالث: التهيئة</a></li>
</ul>
`,p={book:n,chapter:s,chapterTitle:e,slug:t,title:a,headings:i,html:c};export{n as book,s as chapter,e as chapterTitle,p as default,i as headings,c as html,t as slug,a as title};
