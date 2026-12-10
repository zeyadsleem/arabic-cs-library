const n="backend-first-principles",t="graceful-shutdown",e="الإيقاف اللطيف للخادم",s="cleanup-and-timeouts",o="التنظيف والمهل والإشارة الثانية",a=[{depth:2,id:"a-ceiling-on-waiting-thirty-seconds-or-sixty-سقف-للانتظار-ثلاثون-ثانية-أم-ستون",text:"A ceiling on waiting: thirty seconds or sixty (سقف للانتظار: ثلاثون ثانية أم ستون)"},{depth:2,id:"what-the-code-does-not-show-coordinating-with-the-outside-ما-لا-يظهر-في-الكود-التنسيق-مع-الخارج",text:"What the code does not show: coordinating with the outside (ما لا يظهر في الكود: التنسيق مع الخارج)"},{depth:2,id:"clean-up-what-you-took-تنظيف-ما-أخذته",text:"Clean up what you took (تنظيف ما أخذته)"},{depth:2,id:"the-practical-shape-of-shutdown-الشكل-العملي-للتوقف",text:"The practical shape of shutdown (الشكل العملي للتوقّف)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="a-ceiling-on-waiting-thirty-seconds-or-sixty-سقف-للانتظار-ثلاثون-ثانية-أم-ستون"><bdi>A ceiling on waiting: thirty seconds or sixty </bdi>(سقف للانتظار: ثلاثون ثانية أم ستون)</h2>
<p>التصريف يحتاج حدًّا، والحدّ الشائع ثلاثون ثانية، وقد يكون ستّين. الفكرة أنك تمنح الطلبات القائمة نافذة تكفيها عادة، فإن لم تكفها عملية عالقة فلا تنتظرها إلى الأبد: عند انتهاء المهلة يتوقّف التطبيق بالقوة.</p>
<p>واختيار المهلة قرار تصميم حقيقي: قصيرة جدًّا تقطع عمليات مشروعة، وطويلة جدًّا تُبطئ كل نشرة وتُشعر النظام بالتباطؤ. ولهذا لا تُنسخ المهلة من مشروع آخر، بل تُشتق من مدّة طلباتك المعتادة ومن متطلّبات التشغيل عندك. وخدمة عادية ثلاثون ثانية فيها واسعة، أما اتصال حيّ طويل العمر فيحتاج حسابًا آخر.</p>
<h2 id="what-the-code-does-not-show-coordinating-with-the-outside-ما-لا-يظهر-في-الكود-التنسيق-مع-الخارج"><bdi>What the code does not show: coordinating with the outside </bdi>(ما لا يظهر في الكود: التنسيق مع الخارج)</h2>
<p>تصريف الاتصالات لا يعمل في عزلة. موازن الحمل يجب أن يعرف أن هذه النسخة لم تعد تستقبل، وأنظمة اكتشاف الخدمات يجب أن تُزيلها من القائمة، وفحص الصحة يجب أن يتوقّف عن اعتبارها سليمة قبل أن تُغلق فعلًا. من يغلق الخادم بلا هذا التنسيق يظلّ يستقبل طلبات جديدة إلى آخر لحظة.</p>
<h2 id="clean-up-what-you-took-تنظيف-ما-أخذته"><bdi>Clean up what you took </bdi>(تنظيف ما أخذته)</h2>
<p>المورد هنا كل ما حصل عليه التطبيق أثناء عمله ولم يُعده: مقابض الملفات، واتصالات الشبكة، واتصالات قاعدة البيانات، والملفات المؤقّتة، والكاشات. وعدم إعادتها لا يضرّ عند الإغلاق فقط، بل يُراكم استهلاك الذاكرة حتى ينفد.</p>
<p>وأخطرها اتصالات قاعدة البيانات: قبل أن تُغلق يجب أن تُحسم معاملاتك المفتوحة، إما بالإتمام أو بالتراجع صراحةً، وإلا بقيت حالة غير متّسقة تُنتج تعارضات وفسادًا في البيانات.</p>
<p>والقاعدة التي يشدّد عليها المؤلف: نظّف بترتيب معاكس لترتيب الأخذ. إن أخذت اتصال الكاش ثم اتصال القاعدة، فأغلق القاعدة أولًا ثم الكاش، حتى لا تُغلق أساسًا تحت شيء يعتمد عليه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/graceful-shutdown--cleanup-and-timeouts--cleanup.jpg" alt="رسم المؤلف على السبورة يكتب فيه الخطوة الثانية: تنظيف الموارد"></p>
<h2 id="the-practical-shape-of-shutdown-الشكل-العملي-للتوقف"><bdi>The practical shape of shutdown </bdi>(الشكل العملي للتوقّف)</h2>
<p>في العرض العملي يسجّل التطبيق معالجًا ينتظر إشارة من النظام، فإذا وصلت نادى دالة الإيقاف. والدالة تفعل الأشياء بالترتيب: تُغلق خادم الطلبات (فيتوقّف عن قبول اتصالات جديدة ويُنهي القائمة)، ثم تُغلق قاعدة البيانات، ثم تُغلق معالج المهام الخلفية.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">gracefulShutdown</span><span class="hljs-params">()</span></span> {
    <span class="hljs-comment">// 1. stop accepting new requests, finish in-flight ones</span>
    ctx, cancel := context.WithTimeout(context.Background(), <span class="hljs-number">30</span>*time.Second)
    <span class="hljs-keyword">defer</span> cancel()
    srv.Shutdown(ctx)

    <span class="hljs-comment">// 2. close the database pool (in-flight transactions finish first)</span>
    db.Close()

    <span class="hljs-comment">// 3. stop the background job server and its connections</span>
    queue.Shutdown()
    log.Info(<span class="hljs-string">&quot;server exited properly&quot;</span>)
}
</code></pre>
<p>وفي السجل ترى الأثر: إغلاق قاعدة البيانات، ثم إيقاف معالج المهام، ثم رسائل انتظار العمال حتى يُنهوا عملهم، ثم سطر يقول إن الخادم خرج كما ينبغي. ويعلّق المؤلف بأن الأمر استغرق نحو ثانية واحدة مع أنه لا توجد طلبات قائمة، وهذا زمن طبيعي لا خلل فيه.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=6rfBgphiCWM&amp;t=1740s">الفيديو على يوتيوب</a></li>
<li><a href="https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/">دورة حياة الحاوية في كوبرنيتيس</a></li>
</ul>
`,c={book:n,chapter:t,chapterTitle:e,slug:s,title:o,headings:a,html:i};export{n as book,t as chapter,e as chapterTitle,c as default,a as headings,i as html,s as slug,o as title};
