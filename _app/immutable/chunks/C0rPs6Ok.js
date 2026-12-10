const s="backend-first-principles",e="task-queues",n="طوابير المهام والأعمال الخلفية",a="idempotency-and-retries",t="إعادة المحاولة وأمان التكرار",p=[{depth:2,id:"the-recurring-job-cleaning-up-what-is-unused-المهمة-المتكررة-تنظيف-ما-لا-يستخدم",text:"The recurring job: cleaning up what is unused (المهمة المتكرّرة: تنظيف ما لا يُستخدم)"},{depth:2,id:"the-chained-job-a-video-production-line-المهمة-المتسلسلة-خط-إنتاج-الفيديو",text:"The chained job: a video production line (المهمة المتسلسلة: خطّ إنتاج الفيديو)"},{depth:2,id:"the-batch-job-deleting-a-whole-account-المهمة-الدفعية-حذف-حساب-كامل",text:"The batch job: deleting a whole account (المهمة الدفعية: حذف حساب كامل)"},{depth:2,id:"repeat-safety-what-it-means-to-run-a-job-twice-أمان-التكرار-ما-معنى-أن-تنفذ-المهمة-مرتين",text:"Repeat safety: what it means to run a job twice (أمان التكرار: ما معنى أن تُنفّذ المهمة مرتين)"},{depth:2,id:"why-the-acknowledgement-alone-is-not-enough-لماذا-لا-يكفي-التأكيد-وحده",text:"Why the acknowledgement alone is not enough (لماذا لا يكفي التأكيد وحده)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="the-recurring-job-cleaning-up-what-is-unused-المهمة-المتكررة-تنظيف-ما-لا-يستخدم"><bdi>The recurring job: cleaning up what is unused </bdi>(المهمة المتكرّرة: تنظيف ما لا يُستخدم)</h2>
<p>بعض المهام لا يطلقها طلب، بل يطلقها الوقت. تقرير يُرسل كل يوم أو كل شهر، أو مهمة صيانة تمسح ما تخلّف من عمل قديم.</p>
<p>مثالها الواضح في نظام مصادقة ذي حالة: كل تسجيل دخول وخروج يترك صفًّا في جدول الجلسات، والجلسات المهجورة تتراكم لأن أحدًا لا يحذفها. فتُضاف مهمة تعمل كل شهر أو كل نهاية شهر، تمرّ على الجلسات المنتهية وتحذفها، فيبقى الجدول صغيرًا والقرص غير مشغول بما لا نفع فيه.</p>
<h2 id="the-chained-job-a-video-production-line-المهمة-المتسلسلة-خط-إنتاج-الفيديو"><bdi>The chained job: a video production line </bdi>(المهمة المتسلسلة: خطّ إنتاج الفيديو)</h2>
<p>في منصّة تعليمية يرفع المدرّب فيديو، ولا يمكن معالجته كله في طلب واحد. فيُقبل الرفع ويُعاد الردّ فورًا، ثم تبدأ سلسلة: ترميز الفيديو إلى درجات جودة مختلفة، ثم توليد الصورة المصغّرة، ثم تجهيز مقاسات من الصورة نفسها، وفي الوقت ذاته يُستخرج النصّ الصوتي للترجمة.</p>
<p>ولاحظ العلاقات: الترميز أب للجميع، والترجمة وتوليد الصورة المصغّرة لا يعتمد أحدهما على الآخر فيمكن أن يعملا معًا. هذه الأبوّة بين المهام هي معنى التسلسل: المهمة الابنة لا تبدأ إلا بعد نجاح أبيها.</p>
<h2 id="the-batch-job-deleting-a-whole-account-المهمة-الدفعية-حذف-حساب-كامل"><bdi>The batch job: deleting a whole account </bdi>(المهمة الدفعية: حذف حساب كامل)</h2>
<p>حذف حساب ليس عملية واحدة. فبيانات المستخدم موزّعة على جداول وكيانات وملفّات، وقد تكون على أكثر من خادم. وتنفيذها في دورة الطلب يعني تعليق المستخدم دقيقة كاملة أو أكثر، وهذا غير مقبول.</p>
<p>فما يحدث أن طلب الحذف يردّ فورًا بالنجاح، ويُخرج المستخدم من المنصّة، ويُدفع إلى الطابور عملٌ اسمه «احذف الحساب». ثم يمرّ العامل على ملكيّات المستخدم: يزيله من المشاريع التي يملكها، ويحذف أصوله كالصور والشعارات، ويحذف ملفّه، ثم يحذف حسابه، وأخيرًا يرسل إليه بريدًا يؤكّد الحذف. مهمة واحدة تطلق مهامّ كثيرة، ولهذا تُسمّى دفعية.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/task-queues--idempotency-and-retries--delete-account.jpg" alt="رسم المؤلف على السبورة يوضح مسار حذف الحساب وما يتفرّع عنه من أعمال"></p>
<h2 id="repeat-safety-what-it-means-to-run-a-job-twice-أمان-التكرار-ما-معنى-أن-تنفذ-المهمة-مرتين"><bdi>Repeat safety: what it means to run a job twice </bdi>(أمان التكرار: ما معنى أن تُنفّذ المهمة مرتين)</h2>
<p>هنا يظهر الشرط الذي يفرضه الطابور على كل مهمة: قد تُنفّذ أكثر من مرة. لأن العامل قد يسقط قبل أن يؤكّد، فيعيد الوسيط المهمة إلى عامل آخر، وقد يكون الأول أنجز نصف العمل.</p>
<p>فالمهمة يجب أن تُصمّم بحيث لا يُنتج تنفيذها مرتين أثرًا مضاعفًا: لا خصم مكرّر، ولا بريد ثانٍ، ولا صفّ يُحذف مرتين بخطأ.</p>
<p>والطريق الأول: اجعل كل ما تفعله المهمة داخل معاملة واحدة، فإن فشل جزء منها رجعت بالكامل، ثم تُعاد المحاولة من الصفر. والطريق الثاني: افحص قبل العمل هل أُنجز سابقًا، وعلامة صغيرة تحفظ ذلك تكفي.</p>
<pre><code class="language-js"><span class="hljs-comment">// مهمة قابلة للتكرار: بوابة على الحالة، ثم عمل واحد في معاملة</span>
<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">deleteAccount</span>(<span class="hljs-params">job</span>) {
  <span class="hljs-keyword">const</span> { userId } = job.<span class="hljs-property">data</span>;
  <span class="hljs-keyword">const</span> user = <span class="hljs-keyword">await</span> db.<span class="hljs-property">users</span>.<span class="hljs-title function_">findById</span>(userId);
  <span class="hljs-keyword">if</span> (!user || user.<span class="hljs-property">status</span> === <span class="hljs-string">&#x27;deleted&#x27;</span>) <span class="hljs-keyword">return</span>; <span class="hljs-comment">// نُفّذت من قبل</span>

  <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">transaction</span>(<span class="hljs-title function_">async</span> (trx) =&gt; {
    <span class="hljs-keyword">await</span> trx.<span class="hljs-property">projects</span>.<span class="hljs-title function_">removeOwnership</span>(userId);
    <span class="hljs-keyword">await</span> trx.<span class="hljs-property">assets</span>.<span class="hljs-title function_">deleteForUser</span>(userId);
    <span class="hljs-keyword">await</span> trx.<span class="hljs-property">users</span>.<span class="hljs-title function_">markDeleted</span>(userId);
  });
  <span class="hljs-keyword">await</span> mailer.<span class="hljs-title function_">send</span>(user.<span class="hljs-property">email</span>, <span class="hljs-string">&#x27;account-deleted&#x27;</span>, {});
}
</code></pre>
<h2 id="why-the-acknowledgement-alone-is-not-enough-لماذا-لا-يكفي-التأكيد-وحده"><bdi>Why the acknowledgement alone is not enough </bdi>(لماذا لا يكفي التأكيد وحده)</h2>
<p>التأكيد يقول للوسيط «تمّت»، لكنه لا يضمن أن العمل لم يبدأ قبل السقوط. ولهذا يبقى التصميم الآمن هو الذي يجعل تكرار التنفيذ بلا أثر، لا الذي يعتمد على أن التكرار لن يحدث. ومعه معالجة أخطاء صريحة وتسجيل لكل فشل، لأن المهمة تعمل في عملية أخرى لا تراها عينك.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=r-nQsyguU1Y&amp;t=2100s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rabbitmq.com/tutorials">دروس RabbitMQ الرسمية</a></li>
<li><a href="https://www.rabbitmq.com/docs/confirms">تأكيدات النشر في RabbitMQ</a></li>
</ul>
`,c={book:s,chapter:e,chapterTitle:n,slug:a,title:t,headings:p,html:i};export{s as book,e as chapter,n as chapterTitle,c as default,p as headings,i as html,a as slug,t as title};
