const t="backend-first-principles",s="observability",n="السجلات والمراقبة وقابلية فهم النظام",a="structured-logging",o="سجلات مهيكلة على طول دورة حياة الطلب",p=[{depth:2,id:"نص-للبشر-وبنية-للآلات",text:"نصّ للبشر وبنية للآلات"},{depth:2,id:"القياس-أن-تجعل-الداخل-مرئيا",text:"القياس: أن تجعل الداخل مرئيًّا"},{depth:2,id:"طلب-واحد-أثر-واحد",text:"طلب واحد، أثر واحد"},{depth:2,id:"ما-تكسبه-من-هذا-الترتيب",text:"ما تكسبه من هذا الترتيب"},{depth:2,id:"المراجع",text:"المراجع"}],e=`<h2 id="نص-للبشر-وبنية-للآلات">نصّ للبشر وبنية للآلات</h2>
<p>في جهازك تريد السجل مقروءًا: سطر ملوّن تقرؤه بعينك وتكتشف الخطأ في ثانية. وفي الإنتاج تريد شيئًا آخر: سطرًا منظّمًا يفهمه غيرك من الأدوات. فأنظمة إدارة السجلات تجمعها وتبحث فيها، وإن كانت نصًّا حرًّا تعبت في استخراج معرّف المستخدم ومعرّف الطلب منها، وكثيرًا ما تخطئ.</p>
<p>ولهذا تسجّل في الإنتاج بصيغة منظّمة، كل قيمة فيها باسمها، فيسهل على الأداة أن تقرأها وتستخرج منها ما يفيد. الشكل نفسه الذي يبدو قبيحًا لعينك هو الذي يجعل التحليل ممكنًا.</p>
<h2 id="القياس-أن-تجعل-الداخل-مرئيا">القياس: أن تجعل الداخل مرئيًّا</h2>
<p>حين تقول إن نظامك قابل للفهم فأنت تدّعي أنك قادر على قياس ما يجري داخله. وهذه الممارسة تسمّى القياس: أن تُضيف إلى الدوال والمكوّنات نقاطًا تُسجّل سماتها، كم استغرقت وماذا لمست.</p>
<p>وهناك معيار مفتوح يجمع لهذا الغرض مكتبات وأدوات وممارسات للغات البرمجة كلها، ويمكن دمجه مع أدوات تجارية أيضًا، فتظلّ حريتك في اختيار من يعالج بياناتك.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/observability--structured-logging--code.jpg" alt="لقطة من محرّر الشيفرة تعرض دالة إنشاء مهمّة مكتوبة بلغة جو، وفيها سجل مندوب يحمل عملية ومعرّف مستخدم وعنوان المهمّة ثم يسجّل رسالة معلومات"></p>
<h2 id="طلب-واحد-أثر-واحد">طلب واحد، أثر واحد</h2>
<p>في التطبيق الذي يعرضه المؤلف يبدأ كل شيء من وسيط يلتقط الطلب أول ما يصل: ينشئ معاملة، ويضع فيها اسم الخدمة والبيئة وعنوان الشبكة ومعرّف الطلب ومعرّف المستخدم وبريده ومعرّف المستأجر، ثم يضع المعاملة في سياق الطلب.</p>
<p>من هناك يمرّ الطلب على طبقة التحقّق ثم الخدمة ثم المستودع، وكلها تسجّل في المعاملة نفسها. وحين تصل إلى دالة إنشاء المهمّة تجد المعاملة جاهزة في السياق، فتضيف إليها معرّف المستخدم وعنوان المهمّة وأولويّتها، ثم تسجّل حدثًا، ثم تنهي المعاملة عند خروجها.</p>
<pre><code class="language-go">opLogger := middleware.GetLogger(ctx).With().
    Str(<span class="hljs-string">&quot;operation&quot;</span>, <span class="hljs-string">&quot;create_todo&quot;</span>).
    Str(<span class="hljs-string">&quot;todo_title&quot;</span>, payload.Title).
    Logger()

opLogger.Info().Msg(<span class="hljs-string">&quot;creating new todo&quot;</span>)

<span class="hljs-keyword">if</span> payload.Priority != <span class="hljs-literal">nil</span> {
    opLogger = opLogger.With().Str(<span class="hljs-string">&quot;priority&quot;</span>, <span class="hljs-type">string</span>(*payload.Priority)).Logger()
}

<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    opLogger.Error().Err(err).Msg(<span class="hljs-string">&quot;parent todo validation failed&quot;</span>)
}
</code></pre>
<p>والنتيجة أن الطلب الواحد يترك أثرًا واحدًا متصلًا: من الوسيط إلى التحقّق إلى الخدمة إلى القاعدة. ولهذا يصير السؤال «أين تعطّل هذا الطلب؟» سؤالًا له جواب، لا تخمينًا.</p>
<h2 id="ما-تكسبه-من-هذا-الترتيب">ما تكسبه من هذا الترتيب</h2>
<p>المكسب ليس جمال السجلات، بل أن كل سطر يحمل سياقه معه: من أي خدمة صدر، وفي أي بيئة، وفي أي طلب، وعن أي مستخدم. وحين تبحث عن فشل واحد تجد سطوره وحدها، لا آلاف السطور التي لا علاقة لها به.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=5PEuwgLOQQM&amp;t=1440s">الفيديو على يوتيوب</a></li>
<li><a href="https://opentelemetry.io/docs/">توثيق المصدر المفتوح للتتبّع والقياس</a></li>
</ul>
`,i={book:t,chapter:s,chapterTitle:n,slug:a,title:o,headings:p,html:e};export{t as book,s as chapter,n as chapterTitle,i as default,p as headings,e as html,a as slug,o as title};
