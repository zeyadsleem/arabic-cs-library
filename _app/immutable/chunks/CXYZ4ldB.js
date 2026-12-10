const s="backend-first-principles",e="task-queues",n="طوابير المهام والأعمال الخلفية",a="producer-and-consumer",t="المنتج والمستهلك والتأكيد",i=[{depth:2,id:"five-jobs-you-take-out-of-the-request-خمسة-أعمال-تخرجها-من-الطلب",text:"Five jobs you take out of the request (خمسة أعمال تخرجها من الطلب)"},{depth:2,id:"three-parties-producer-broker-and-consumer-أطراف-ثلاثة-المنتج-والوسيط-والمستهلك",text:"Three parties: producer, broker and consumer (أطراف ثلاثة: المنتج والوسيط والمستهلك)"},{depth:2,id:"putting-in-and-taking-out-of-the-queue-الإدخال-والإخراج-من-الطابور",text:"Putting in and taking out of the queue (الإدخال والإخراج من الطابور)"},{depth:2,id:"acknowledgement-and-the-visibility-timeout-التأكيد-ومهلة-الظهور",text:"Acknowledgement and the visibility timeout (التأكيد ومهلة الظهور)"},{depth:2,id:"kinds-of-jobs-أنواع-المهام",text:"Kinds of jobs (أنواع المهام)"},{depth:2,id:"the-code-producing-and-consuming-a-job-الكود-إنتاج-مهمة-واستهلاكها",text:"The code: producing and consuming a job (الكود: إنتاج مهمة واستهلاكها)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="five-jobs-you-take-out-of-the-request-خمسة-أعمال-تخرجها-من-الطلب"><bdi>Five jobs you take out of the request </bdi>(خمسة أعمال تخرجها من الطلب)</h2>
<p>في تطبيق نموذجي تتكرّر خمسة أعمال: إرسال البريد، ومعالجة الصور والفيديو بعد الرفع وتجهيز مقاسات مختلفة للشاشات، وتوليد التقارير الدورية وملفّاتها ثم إرسالها على جدول، وإشعارات الهاتف التي تمرّ بخدمة نظام التشغيل لا بخادمك مباشرة، والنداءات إلى أي خدمة خارجية أخرى.</p>
<p>القاسم المشترك في الخمسة أن نتيجتها لا يحتاجها الردّ، وأن الفشل فيها قابل للتكرار بلا ضرر على المستخدم.</p>
<h2 id="three-parties-producer-broker-and-consumer-أطراف-ثلاثة-المنتج-والوسيط-والمستهلك"><bdi>Three parties: producer, broker and consumer </bdi>(أطراف ثلاثة: المنتج والوسيط والمستهلك)</h2>
<p>المنتج هو شيفرة تطبيقك: تبني المهمة بكل ما يحتاجه تنفيذها، وتُسلسلها إلى صيغة قابلة للنقل، وتدفعها إلى الطابور. والطابور يُسمّى الوسيط، وهو مساحة حفظ مؤقتة تحتفظ بالمهام إلى أن يلتقطها عامل.</p>
<p>والمستهلك عملية منفصلة عن عملية التطبيق، قد تكون في الشيفرة نفسها أو في مشروع آخر. يراقب الطابور باستمرار، ويسحب المهمة حين تظهر، ويشغّل المعالج الذي سجّلته لها.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/task-queues--producer-and-consumer--queue.jpg" alt="رسم المؤلف على السبورة يوضح المنتج والطابور والمستهلك بينهما"></p>
<h2 id="putting-in-and-taking-out-of-the-queue-الإدخال-والإخراج-من-الطابور"><bdi>Putting in and taking out of the queue </bdi>(الإدخال والإخراج من الطابور)</h2>
<p>دفع المهمة إلى الطابور إدخال، وسحبها إخراج. والتسلسل عند الإدخال ليس تفصيلًا: المهمة تصبح بيانات لا كائنًا حيًّا في الذاكرة، ولهذا تستطيع أن تعبر من عملية إلى أخرى ومن جهاز إلى آخر.</p>
<p>وهناك طوابير منفصلة لكل نوع: طابور للبريد، وآخر للإشعارات، وثالث للتقارير، ولكل طابور مستهلكه وإعداده. هذا الفصل يمنع مهمة ثقيلة في التقارير من تأخير بريد تحقّق ينتظره مستخدم.</p>
<h2 id="acknowledgement-and-the-visibility-timeout-التأكيد-ومهلة-الظهور"><bdi>Acknowledgement and the visibility timeout </bdi>(التأكيد ومهلة الظهور)</h2>
<p>حين يُتمّ المستهلك المهمة يرسل تأكيدًا إلى الوسيط، فيحذفها. وإن سكت، فلا يعرف الوسيط: هل سقط العامل أم ما زال يعمل؟ لذلك يُضبط ما يشبه مهلة الظهور: مدة تُعتبر فيها المهمة قيد التنفيذ، فإن انقضت بلا تأكيد أُعيدت إلى الطابور ليأخذها عامل آخر.</p>
<p>هذه المهلة هي ما يمنع ضياع المهمة عند سقوط العامل في منتصف العمل، وهي أيضًا ما يفرض عليك أن يكون تنفيذ المهمة قابلًا للتكرار بأمان.</p>
<h2 id="kinds-of-jobs-أنواع-المهام"><bdi>Kinds of jobs </bdi>(أنواع المهام)</h2>
<p><img src="/arabic-cs-library/images/backend-first-principles/task-queues--producer-and-consumer--kinds.jpg" alt="رسم المؤلف يوضح أنواع المهام: متكرّرة ومتسلسلة ودفعية"></p>
<ul>
<li>مهمة واحدة: حدث في الطلب يطلق عملًا واحدًا، كبريد ترحيب بعد نجاح التحقّق.</li>
<li>مهمة متسلسلة: ناتج مهمة يصبح مدخلًا للمهمة التالية.</li>
<li>مهمة متكرّرة: تُنفّذ على جدول ثابت، كتقرير أسبوعي كل أحد.</li>
<li>مهمة دفعية: مجموعة كبيرة من العناصر تُعالج في تشغيل واحد.</li>
</ul>
<h2 id="the-code-producing-and-consuming-a-job-الكود-إنتاج-مهمة-واستهلاكها"><bdi>The code: producing and consuming a job </bdi>(الكود: إنتاج مهمة واستهلاكها)</h2>
<pre><code class="language-js"><span class="hljs-comment">// داخل الطلب: نبني المهمة ونرميها في الطابور ثم نردّ</span>
<span class="hljs-keyword">await</span> emailQueue.<span class="hljs-title function_">add</span>(<span class="hljs-string">&#x27;send-verification-email&#x27;</span>, {
  <span class="hljs-attr">userId</span>: user.<span class="hljs-property">id</span>,
  <span class="hljs-attr">email</span>: user.<span class="hljs-property">email</span>,
  <span class="hljs-attr">code</span>: verificationCode,
});
<span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">201</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;verification email queued&#x27;</span> });
</code></pre>
<pre><code class="language-js"><span class="hljs-comment">// عملية أخرى: نستمع للطابور وننفّذ، والتأكيد يقع بعد نجاح الدالة</span>
emailQueue.<span class="hljs-title function_">process</span>(<span class="hljs-string">&#x27;send-verification-email&#x27;</span>, <span class="hljs-title function_">async</span> (job) =&gt; {
  <span class="hljs-keyword">const</span> { email, code } = job.<span class="hljs-property">data</span>;
  <span class="hljs-keyword">await</span> mailer.<span class="hljs-title function_">send</span>(email, <span class="hljs-string">&#x27;verify-email&#x27;</span>, { code });
  <span class="hljs-comment">// خروج الدالة بلا خطأ = تأكيد للوسيط</span>
});
</code></pre>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=r-nQsyguU1Y&amp;t=1200s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rabbitmq.com/tutorials">دروس RabbitMQ الرسمية</a></li>
<li><a href="https://www.rabbitmq.com/docs/confirms">تأكيدات النشر في RabbitMQ</a></li>
</ul>
`,p={book:s,chapter:e,chapterTitle:n,slug:a,title:t,headings:i,html:o};export{s as book,e as chapter,n as chapterTitle,p as default,i as headings,o as html,a as slug,t as title};
