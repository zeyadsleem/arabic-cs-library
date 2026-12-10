const s="backend-first-principles",e="graceful-shutdown",n="الإيقاف اللطيف للخادم",t="draining",i="أوقف الاستقبال أولًا ثم صرّف ما في الطريق",a=[{depth:2,id:"a-restaurant-closing-its-doors-مطعم-يغلق-أبوابه",text:"A restaurant closing its doors (مطعم يُغلق أبوابه)"},{depth:2,id:"the-requests-in-flight-الطلبات-التي-في-الطريق",text:"The requests in flight (الطلبات التي في الطريق)"},{depth:2,id:"the-shape-differs-by-server-type-الشكل-يختلف-بحسب-نوع-الخادم",text:"The shape differs by server type (الشكل يختلف بحسب نوع الخادم)"},{depth:2,id:"the-real-problem-how-long-to-wait-المشكلة-الحقيقية-كم-تنتظر",text:"The real problem: how long to wait (المشكلة الحقيقية: كم تنتظر)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],p=`<h2 id="a-restaurant-closing-its-doors-مطعم-يغلق-أبوابه"><bdi>A restaurant closing its doors </bdi>(مطعم يُغلق أبوابه)</h2>
<p>تخيّل مطعمًا حان وقت إغلاقه وأنت فيه مع أصدقائك. لا يُطفئ صاحبه الأنوار ولا يطردكم، بل يفعل شيئين بالترتيب: يطلب من الباب أن يتوقّف عن إدخال زبائن جدد، ثم يعلن للجالسين أن أمامهم ربع ساعة يُنهون فيها عشاءهم ثم يغادرون.</p>
<p>وهذا بالضبط ما يسمّى تصريف الاتصالات: أول ما يفعله تطبيقك حين تصل الإشارة أن يتوقّف عن قبول اتصالات جديدة، حتى يتفرّغ لما هو قائم.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/graceful-shutdown--draining--stop-accepting.jpg" alt="رسم المؤلف على السبورة يكتب فيه أنظمة الإشارات، ثم الخطوة الأولى: التوقّف عن قبول اتصالات جديدة"></p>
<h2 id="the-requests-in-flight-الطلبات-التي-في-الطريق"><bdi>The requests in flight </bdi>(الطلبات التي في الطريق)</h2>
<p>في أي لحظة يعالج خادمك عددًا من الطلبات: عشرة أو اثنا عشر في خدمة صغيرة، ومئات أو آلاف في خدمة كبيرة. هذه هي الطلبات التي في الطريق، وهي التي يجب أن تُكمل قبل الإغلاق.</p>
<p>والخطوة الأولى إذن واضحة: أغلق الباب. لا طلبات جديدة، لأن التعامل مع طلب جديد في هذه اللحظة يعني أنك سترفضه أو ستقطعه في منتصفه.</p>
<h2 id="the-shape-differs-by-server-type-الشكل-يختلف-بحسب-نوع-الخادم"><bdi>The shape differs by server type </bdi>(الشكل يختلف بحسب نوع الخادم)</h2>
<p>خادم الويب يتوقّف عن قبول طلبات جديدة ويترك القائمة تُكمل. وقاعدة البيانات تُنهي استعلاماتها ومعاملاتها المفتوحة ثم تُغلق الاتصال. وخادم الاتصالات الحيّة يُبلّغ العملاء أنه سيُغلق ثم يُغلق، لا يقطع الاتصال بغتة.</p>
<p>الخطوات التقنية تختلف، لكن الفكرة واحدة في الثلاثة: توقّف عن القبول، أكمل ما في اليد، ثم أغلق.</p>
<pre><code class="language-js">server.<span class="hljs-title function_">close</span>(<span class="hljs-function">() =&gt;</span> {
  <span class="hljs-comment">// stops accepting new connections; the callback runs when the</span>
  <span class="hljs-comment">// existing ones have finished</span>
  database.<span class="hljs-title function_">close</span>();
});

<span class="hljs-built_in">setTimeout</span>(<span class="hljs-function">() =&gt;</span> {
  process.<span class="hljs-title function_">exit</span>(<span class="hljs-number">1</span>); <span class="hljs-comment">// the hard limit, if draining never finishes</span>
}, <span class="hljs-number">30_000</span>);
</code></pre>
<h2 id="the-real-problem-how-long-to-wait-المشكلة-الحقيقية-كم-تنتظر"><bdi>The real problem: how long to wait </bdi>(المشكلة الحقيقية: كم تنتظر)</h2>
<p>التصريف ليس مجانيًا، فأنت تمنح الطلبات القائمة وقتًا، ولا تستطيع أن تمنحها وقتًا بلا حدّ. ولهذا تضع الأنظمة الجدّية سقفًا للانتظار، وهو موضوع الدرس التالي: ماذا تفعل حين لا ينتهي ما في الطريق في الوقت المحدّد.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=6rfBgphiCWM&amp;t=1200s">الفيديو على يوتيوب</a></li>
<li><a href="https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/">دورة حياة الحاوية في كوبرنيتيس</a></li>
</ul>
`,r={book:s,chapter:e,chapterTitle:n,slug:t,title:i,headings:a,html:p};export{s as book,e as chapter,n as chapterTitle,r as default,a as headings,p as html,t as slug,i as title};
