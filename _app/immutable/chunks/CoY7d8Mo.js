const t="backend-first-principles",e="observability",s="السجلات والمراقبة وقابلية فهم النظام",n="structured-logging",i="سجلات مهيكلة على طول دورة حياة الطلب",r=[{depth:2,id:"text-for-humans-structure-for-machines-نص-للبشر-وبنية-للآلات",text:"Text for humans, structure for machines (نصّ للبشر وبنية للآلات)"},{depth:2,id:"instrumentation-making-the-inside-visible-القياس-أن-تجعل-الداخل-مرئيا",text:"Instrumentation: making the inside visible (القياس: أن تجعل الداخل مرئيًّا)"},{depth:2,id:"one-request-one-trace-طلب-واحد-أثر-واحد",text:"One request, one trace (طلب واحد، أثر واحد)"},{depth:2,id:"what-this-order-buys-you-ما-تكسبه-من-هذا-الترتيب",text:"What this order buys you (ما تكسبه من هذا الترتيب)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="text-for-humans-structure-for-machines-نص-للبشر-وبنية-للآلات"><bdi>Text for humans, structure for machines </bdi>(نصّ للبشر وبنية للآلات)</h2>
<p>في جهازك تريد السجل مقروءًا: سطر ملوّن تقرؤه بعينك وتكتشف الخطأ في ثانية. وفي الإنتاج تريد شيئًا آخر: سطرًا منظّمًا يفهمه غيرك من الأدوات. فأنظمة إدارة السجلات تجمعها وتبحث فيها، وإن كانت نصًّا حرًّا تعبت في استخراج معرّف المستخدم ومعرّف الطلب منها، وكثيرًا ما تخطئ.</p>
<p>ولهذا تسجّل في الإنتاج بصيغة منظّمة، كل قيمة فيها باسمها، فيسهل على الأداة أن تقرأها وتستخرج منها ما يفيد. الشكل نفسه الذي يبدو قبيحًا لعينك هو الذي يجعل التحليل ممكنًا.</p>
<h2 id="instrumentation-making-the-inside-visible-القياس-أن-تجعل-الداخل-مرئيا"><bdi>Instrumentation: making the inside visible </bdi>(القياس: أن تجعل الداخل مرئيًّا)</h2>
<p>حين تقول إن نظامك قابل للفهم فأنت تدّعي أنك قادر على قياس ما يجري داخله. وهذه الممارسة تسمّى القياس: أن تُضيف إلى الدوال والمكوّنات نقاطًا تُسجّل سماتها، كم استغرقت وماذا لمست.</p>
<p>وهناك معيار مفتوح يجمع لهذا الغرض مكتبات وأدوات وممارسات للغات البرمجة كلها، ويمكن دمجه مع أدوات تجارية أيضًا، فتظلّ حريتك في اختيار من يعالج بياناتك.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/observability--structured-logging--code.jpg" alt="لقطة من محرّر الشيفرة تعرض دالة إنشاء مهمّة مكتوبة بلغة جو، وفيها سجل مندوب يحمل عملية ومعرّف مستخدم وعنوان المهمّة ثم يسجّل رسالة معلومات"></p>
<h2 id="one-request-one-trace-طلب-واحد-أثر-واحد"><bdi>One request, one trace </bdi>(طلب واحد، أثر واحد)</h2>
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
<h2 id="what-this-order-buys-you-ما-تكسبه-من-هذا-الترتيب"><bdi>What this order buys you </bdi>(ما تكسبه من هذا الترتيب)</h2>
<p>المكسب ليس جمال السجلات، بل أن كل سطر يحمل سياقه معه: من أي خدمة صدر، وفي أي بيئة، وفي أي طلب، وعن أي مستخدم. وحين تبحث عن فشل واحد تجد سطوره وحدها، لا آلاف السطور التي لا علاقة لها به.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=5PEuwgLOQQM&amp;t=1440s">الفيديو على يوتيوب</a></li>
<li><a href="https://opentelemetry.io/docs/">توثيق المصدر المفتوح للتتبّع والقياس</a></li>
</ul>
`,o={book:t,chapter:e,chapterTitle:s,slug:n,title:i,headings:r,html:a};export{t as book,e as chapter,s as chapterTitle,o as default,r as headings,a as html,n as slug,i as title};
