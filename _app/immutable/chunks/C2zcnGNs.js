const s="backend-first-principles",n="scaling-part-2",e="توسيع الخلفية وهندسة الأداء: الجزء الثاني",a="async-and-services",t="ما لا يحتاج أن ينتظر",p=[{depth:2,id:"the-work-the-user-does-not-need-العمل-الذي-لا-يخص-المستخدم",text:"The work the user does not need (العمل الذي لا يخصّ المستخدم)"},{depth:2,id:"the-queue-and-the-workers-الطابور-والعمال",text:"The queue and the workers (الطابور والعمّال)"},{depth:2,id:"the-same-pattern-elsewhere-نفس-النمط-في-مواضع-أخرى",text:"The same pattern elsewhere (نفس النمط في مواضع أخرى)"},{depth:2,id:"service-boundaries-when-to-split-حدود-الخدمات-متى-تفصل",text:"Service boundaries: when to split (حدود الخدمات: متى تفصل)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="the-work-the-user-does-not-need-العمل-الذي-لا-يخص-المستخدم"><bdi>The work the user does not need </bdi>(العمل الذي لا يخصّ المستخدم)</h2>
<p>السؤال الذي يفتح هذا الدرس: أيّ جزء من الطلب يحتاج المستخدم أن ينتظره فعلًا؟ في مسار الدعوة بالبريد، يُنشئ الخادم صفًّا للدعوة بحالة معلّقة، ثم يطلب من مزوّد البريد أن يرسل الرسالة، ثم يردّ على المستخدم. والمستخدم ينتظر كل هذا، مع أن الرسالة نفسها لا تخصّه: هو لا يقرأها، بل المدعوّ.</p>
<p>والأسوأ أن فشل المزوّد الخارجي يُفشل الطلب كله، فيرى المستخدم خطأً ولا شيء محفوظ، مع أن الدعوة كانت صحيحة.</p>
<h2 id="the-queue-and-the-workers-الطابور-والعمال"><bdi>The queue and the workers </bdi>(الطابور والعمّال)</h2>
<p>الحلّ: افصل النيّة عن التنفيذ. سجّل الدعوة في قاعدة البيانات، وانشر مهمّة في طابور، ثم أعدّ الردّ فورًا. وهناك عمّال يقرؤون الطابور وينفّذون المهمّة، ويستطيعون إعادة المحاولة عند الفشل، وتأخيرها بفاصل متزايد بدل أن يطرقوا المزوّد كل ثانية.</p>
<p>وللطابور شروط إن أردت أن تعتمد عليه في الإنتاج: أن يحفظ المهمّة على قرص، وأن يعرف متى تُعدّ منجزة، وأن يعيد ما لم يُؤكَّد، وأن يكون له مكان تُوضع فيه المهامّ التي فشلت مرّات كثيرة ليفحصها إنسان.</p>
<pre><code class="language-js">app.<span class="hljs-title function_">post</span>(<span class="hljs-string">&#x27;/invites&#x27;</span>, <span class="hljs-title function_">async</span> (req, res) =&gt; {
  <span class="hljs-keyword">const</span> invite = <span class="hljs-keyword">await</span> db.<span class="hljs-property">invites</span>.<span class="hljs-title function_">insert</span>({ <span class="hljs-attr">email</span>: req.<span class="hljs-property">body</span>.<span class="hljs-property">email</span>, <span class="hljs-attr">status</span>: <span class="hljs-string">&#x27;pending&#x27;</span> });
  <span class="hljs-keyword">await</span> queue.<span class="hljs-title function_">publish</span>(<span class="hljs-string">&#x27;email.invite&#x27;</span>, { <span class="hljs-attr">inviteId</span>: invite.<span class="hljs-property">id</span> });
  res.<span class="hljs-title function_">status</span>(<span class="hljs-number">202</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">id</span>: invite.<span class="hljs-property">id</span> });
});

queue.<span class="hljs-title function_">subscribe</span>(<span class="hljs-string">&#x27;email.invite&#x27;</span>, <span class="hljs-title function_">async</span> ({ inviteId }) =&gt; {
  <span class="hljs-keyword">const</span> invite = <span class="hljs-keyword">await</span> db.<span class="hljs-property">invites</span>.<span class="hljs-title function_">find</span>(inviteId);
  <span class="hljs-keyword">await</span> mailer.<span class="hljs-title function_">send</span>(invite.<span class="hljs-property">email</span>, <span class="hljs-title function_">tokenFor</span>(invite));
  <span class="hljs-keyword">await</span> db.<span class="hljs-property">invites</span>.<span class="hljs-title function_">update</span>(inviteId, { <span class="hljs-attr">status</span>: <span class="hljs-string">&#x27;sent&#x27;</span> });
});
</code></pre>
<h2 id="the-same-pattern-elsewhere-نفس-النمط-في-مواضع-أخرى"><bdi>The same pattern elsewhere </bdi>(نفس النمط في مواضع أخرى)</h2>
<p>حذف الحساب مثال آخر: للمستخدم جداول كثيرة، وحذفها كلها داخل الطلب يعني انتظارًا طويلًا واحتمال فشل في منتصفه. والأفضل أن يُعلَّم الحساب كمحذوف، ويُعاد الردّ بسرعة، ثم تُنفّذ عملية الحذف في الخلفية مع إمكانية إعادة المحاولة.</p>
<p>ومثله معالجة الفيديو بعد رفع الملف، وإرسال التقارير، ومزامنة البيانات مع خدمة خارجية: كلها أعمال ثقيلة لا يلزم أن يقف المستخدم في طابورها.</p>
<h2 id="service-boundaries-when-to-split-حدود-الخدمات-متى-تفصل"><bdi>Service boundaries: when to split </bdi>(حدود الخدمات: متى تفصل)</h2>
<p>بعد الطابور يأتي سؤال أكبر: هل تبقى كل الشيفرة في تطبيق واحد، أم تُقسَّم خدمات؟ التطبيق الواحد أسهل في التطوير والاختبار والنشر، وكل شيء في مكان واحد، لكنه يربط الفرق ببعضها: تعديل صغير في جزء يُلزم نشر الكلّ، ويُلزم الجميع بلغة واحدة.</p>
<p>والخدمات المنفصلة تعطي كل فريق نشره ولغته، وتضع حدودًا واضحة بين المسؤوليات، لكنها تستبدل بساطة الداخل بكلفة الشبكة: طلب واحد يمرّ بأربع خدمات، وتتبّع خطئه يحتاج سجلات أربع خدمات، وفشل خدمة صغيرة يُفسد المسار كله.</p>
<p>فالقاعدة العملية: افصل حين تكون الحدود واضحة والألم حقيقيًّا، لا حين تكون الموضة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/scaling-part-2--async-and-services--queue.jpg" alt="رسم المؤلف على السبورة يكتب فيه المستخدم، ثم الخادم الذي يعيد الردّ فورًا، ثم طابور يمرّ إليه العمل الثقيل"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=sOhAopEwjH4&amp;t=4440s">الفيديو على يوتيوب</a></li>
<li><a href="https://aws.amazon.com/builders-library/">مكتبة أنماط بناء الأنظمة السحابية</a></li>
</ul>
`,l={book:s,chapter:n,chapterTitle:e,slug:a,title:t,headings:p,html:i};export{s as book,n as chapter,e as chapterTitle,l as default,p as headings,i as html,a as slug,t as title};
