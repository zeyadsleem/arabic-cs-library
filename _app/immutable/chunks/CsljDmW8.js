const e="backend-first-principles",t="webhooks",i="الويب هوكس: حين ينادي الخادم خادمك",r="queueing-and-failures",d="أجب بسرعة، واعمل لاحقًا",n=[{depth:2,id:"a-thin-receiver-مستقبل-رفيع",text:"A thin receiver (مستقبل رفيع)"},{depth:2,id:"and-you-are-a-provider-too-وأنت-مزود-أيضا",text:"And you are a provider too (وأنت مزوّد أيضًا)"},{depth:2,id:"the-outbox-الـ-outbox",text:"The outbox (الـ outbox)"},{depth:2,id:"what-the-dispatcher-does-on-every-delivery-ما-يفعله-الـ-dispatcher-في-كل-تسليم",text:"What the dispatcher does on every delivery (ما يفعله الـ dispatcher في كل تسليم)"},{depth:2,id:"the-security-barrier-when-sending-الحاجز-الأمني-عند-الإرسال",text:"The security barrier when sending (الحاجز الأمني عند الإرسال)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="a-thin-receiver-مستقبل-رفيع"><bdi>A thin receiver </bdi>(مستقبل رفيع)</h2>
<p>عندك ثلاث إلى عشر ثوانٍ لتجيب، وكل تأخير يتحوّل محاولة فاشلة، وكل فاشل يعود إليك حملًا فوق حمل مستخدميك. وفي مواسم مثل تجديد الاشتراكات أول الشهر تصل الأحداث بالملايين.</p>
<p>فاجعل الـ receiver رفيعًا: اقرأ الـ body بايتات، تحقّق من التوقيع، سجّل معرّف التسليم، أجب برمز في سلسلة 200، ثم توقّف. ولا تفعل شيئًا آخر. والعمل الحقيقي يمضي في عامل خلفي يقرأ من طابور، وهذا هو موضوع فيديو الطوابير في هذه السلسلة.</p>
<h2 id="and-you-are-a-provider-too-وأنت-مزود-أيضا"><bdi>And you are a provider too </bdi>(وأنت مزوّد أيضًا)</h2>
<p>في تطبيق المهام، حين تنتقل مهمّة إلى done يريد العميل أن يعرف. فيعطيك عنوانه، وتعطيه سرًّا كما فعل Stripe معك. والتنفيذ الساذج أن تنادي عنوانه داخل handler الحركة، وفيه ثلاث مصائب: تأخيره يصير تأخيرك، وانقطاعه بعد الحفظ يضيّع الحدث، ونجاح النداء قبل فشل حفظك يجعل إخبارك له كذبًا.</p>
<h2 id="the-outbox-الـ-outbox"><bdi>The outbox </bdi>(الـ outbox)</h2>
<p>الحلّ جدول في قاعدة بياناتك نفسها. الحركة تفتح معاملة، تحدّث المهمّة، وتُدخل في الجدول نفسه صفًّا فيه بيانات الحدث، ثم تُثبّت. فإمّا الحدثان أو لا شيء. ثم يقرأ عامل منفصل من الـ outbox ويسلّم على مهله. وهذا هو منطق سجلّ الكتابة المسبق في قواعد البيانات، مطبَّقًا على الأحداث: اكتب نيّتك أولًا في مكان متين، ثم دع غيرك ينفّذ.</p>
<pre><code class="language-go">tx, _ := db.Begin(ctx)
tx.Exec(ctx, <span class="hljs-string">\`UPDATE tasks SET status=&#x27;done&#x27; WHERE id=$1\`</span>, id)
tx.Exec(ctx, <span class="hljs-string">\`INSERT INTO outbox (event_id, type, payload) VALUES ($1,$2,$3)\`</span>, ev.ID, ev.Type, body)
tx.Commit(ctx)
<span class="hljs-comment">// a separate dispatcher reads the outbox and delivers, at its own pace</span>
</code></pre>
<h2 id="what-the-dispatcher-does-on-every-delivery-ما-يفعله-الـ-dispatcher-في-كل-تسليم"><bdi>What the dispatcher does on every delivery </bdi>(ما يفعله الـ dispatcher في كل تسليم)</h2>
<p>يوقّع المعرّف والزمن والـ body بصيغة webhooks القياسية بمفتاح العميل، ثم يرسل POST بمهلة عشر ثوانٍ، وهي عُرف لا حكم، ثم يسجّل المحاولة: رمز الحالة، وأول كيلوبايتين من الردّ، والوقت. فإن جاء 200 سجّل الحدث delivered وانتهى. وإلا حسب موعد المحاولة التالية بتراجع أُسّي مع jitter: التوقيت يتضاعف، ويضاف إليه رقم عشوائي صغير، كي لا تقع آلاف المحاولات في اللحظة نفسها. ويحترم رأس <code>Retry-After</code> إن أرسله العميل، ثم يعلن الحدث exhausted، وبعد عشرة إخفاقات متتالية يعطّل العنوان ويرسل بريدًا لصاحبه.</p>
<p>ولكل عميل طابوره، فعميل معطّل لا يوقف تسليمات الآخرين.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/webhooks--queueing-and-failures--sender-side.jpg" alt="لقطة من الفيديو تظهر الجهة المرسلة: خادمنا وخادم العميل، وبينهما تبادل، وتحته ملاحظة أن العميلين يعطوننا عنوانًا، وأن الحدث يقع عندنا عند انتقال مهمّة إلى done"></p>
<h2 id="the-security-barrier-when-sending-الحاجز-الأمني-عند-الإرسال"><bdi>The security barrier when sending </bdi>(الحاجز الأمني عند الإرسال)</h2>
<p>قبل كل إرسال، لا عند التسجيل فقط، حلّ الاسم وافحصه: إن أشار إلى عنوان داخلي أو إلى loopback فارفض. فمن سجّل عنوانًا عامًّا ثم غيّر تحليله إلى عنوان خاص يريد أن يجعل خادمك ينادي شبكتك الداخلية.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=eWM0CVReP04&amp;t=2100s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/POST">طلب POST في توثيق MDN</a></li>
</ul>
`,s={book:e,chapter:t,chapterTitle:i,slug:r,title:d,headings:n,html:o};export{e as book,t as chapter,i as chapterTitle,s as default,n as headings,o as html,r as slug,d as title};
