const s="backend-first-principles",e="devops",a="ديف أوبس لمهندسي الخلفية",n="containers-and-images",o="الصور والطبقات وعملية الـ daemon",c=[{depth:2,id:"لماذا-نشحن-البيئة-مع-الكود",text:"لماذا نشحن البيئة مع الكود"},{depth:2,id:"ليست-آلة-افتراضية-صغيرة",text:"ليست آلة افتراضية صغيرة"},{depth:2,id:"الطبقات-والـ-image-والـ-registry",text:"الطبقات والـ image والـ registry"},{depth:2,id:"من-يكلم-النواة-فعلا",text:"من يكلّم النواة فعلًا"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="لماذا-نشحن-البيئة-مع-الكود">لماذا نشحن البيئة مع الكود</h2>
<p>الـ binary الذي عمل على حاسوبك يفشل على الخادم: نسخة أقدم من مكتبة نظام، أو مخزن شهادات مختلف، أو لا قاعدة بيانات مناطق زمنية. وخدمة Node كُتبت على النسخة 22 تجد على الخادم النسخة 18. فالعلاج أن لا نشحن الكود وحده، بل نشحن البيئة التي يحتاجها: الـ runtime والمكتبات والملفات بنسخها المحددة، محزومة في وحدة واحدة تتصرّف تصرّفًا واحدًا على حاسوبك وعلى آلة في مركز بيانات.</p>
<p>هذه الوحدة هي الـ container: عملية لها نظام ملفاتها الخاص، ولا ترى من الآلة الفيزيائية إلا الجزء الذي تحتاجه.</p>
<h2 id="ليست-آلة-افتراضية-صغيرة">ليست آلة افتراضية صغيرة</h2>
<p>الـ virtual machine تقسم العتاد وتمنح كل قسم نواة نظام تشغيل كاملة، فعزلها قوي جدًّا وثمنها ثقيل: جيجابايتات من الذاكرة ووقت إقلاع طويل. أما الـ container فعملية عادية يراها <code>ps</code> على المضيف، ولها نواة المضيف نفسها، والعزل كله وهمٌ منظّم يمنحه إياها الـ kernel.</p>
<p>والوهم تقوم به ثلاث خصائص في نواة لينكس. الأولى namespaces، وهي تغلّف موردًا عامًّا لترى مجموعة عمليات نسختها الخاصة: namespace الـ PID يعطي العملية رقم 1 ويريها عملياتها وحدها، و UTS يعطيها hostname خاصًّا، و mount يعطيها جدول نقاط تركيب خاصًّا، و network يعطيها واجهاتها ومنافذها حتى تستطيع عمليتان الاستماع إلى المنفذ 8080 معًا. وفي لينكس الحالي نحو ثمانية أنواع، وتُنشأ بثلاثة system calls: <code>clone</code> و<code>unshare</code> و<code>setns</code>، وكل أدوات الحاويات التي سمعت بها تستعمل هذه الثلاثة.</p>
<p>والثانية cgroups، لأن الـ namespace يحدّ ما تراه العملية ولا يحدّ ما تستهلكه. والـ cgroup مجلد تحت <code>/sys/fs/cgroup</code> فيه ملفات عادية: تكتب في <code>memory.max</code> فتتقاسم عمليات المجموعة ذلك الحد، وتكتب رقم العملية في <code>cgroup.procs</code> فتنضمّ إلى المجلد. وحين تقول Kubernetes إن للحاوية حدًّا قدره 512 ميغابايت، فما يحدث أن kubelet يكتب الرقم في <code>memory.max</code>، وإن تجاوزته العملية قتلها out-of-memory killer في النواة، ومن هنا رسالة OOMKilled الشهيرة.</p>
<h2 id="الطبقات-والـ-image-والـ-registry">الطبقات والـ image والـ registry</h2>
<p>والثالثة نظام ملفات طبقًا فوق طبق. الـ layer حزمة تغييرات: هذه الملفات أُضيفت وهذه عُدّلت وتلك حُذفت. والـ image رصفة من هذه الطبقات، والنواة ترصفها وقت التشغيل بـ OverlayFS: مجلدات دنيا للقراءة فقط ومجلد علوي للكتابة، والقراءة تأخذ الملف من أعلى طبقة تحتويه، والكتابة تنسخ الملف إلى الأعلى. لذلك عشرة containers من صورة واحدة تتشارك كل الطبقات، ويأخذ كل واحد طبقة كتابة رقيقة خاصة. وحين تحذف الـ container يضيع ما كتبته، وهذا ما يعني أن نظام ملفاتها قابل للرمي، وما تريد حفظه يُحفظ خارجها.</p>
<p>والصورة نفسها ليست ملفًّا واحدًا: blobs للطبقات، معرّفة بـ SHA-256 لمحتواها، ثم config بصيغة JSON فيه ترتيب الطبقات وإعدادات التشغيل، ثم manifest يشير إلى الـ config وطبقاته، وهوية الصورة هي hash الـ manifest. والتشارك بين الصور يقوم على هذه البصمات: الـ registry يخزّن الطبقة مرة واحدة ويشاركها بين كل من يحتاجها.</p>
<pre><code class="language-dockerfile"><span class="hljs-keyword">FROM</span> golang:<span class="hljs-number">1.23</span> AS build
<span class="hljs-keyword">WORKDIR</span><span class="language-bash"> /src</span>
<span class="hljs-keyword">COPY</span><span class="language-bash"> go.mod go.sum ./</span>
<span class="hljs-keyword">RUN</span><span class="language-bash"> go mod download</span>
<span class="hljs-keyword">COPY</span><span class="language-bash"> . .</span>
<span class="hljs-keyword">RUN</span><span class="language-bash"> CGO_ENABLED=0 go build -o /app ./cmd/server</span>

<span class="hljs-keyword">FROM</span> gcr.io/distroless/static
<span class="hljs-keyword">COPY</span><span class="language-bash"> --from=build /app /app</span>
<span class="hljs-keyword">USER</span> <span class="hljs-number">65532</span>:<span class="hljs-number">65532</span>
<span class="hljs-keyword">ENTRYPOINT</span><span class="language-bash"> [<span class="hljs-string">&quot;/app&quot;</span>]</span>
</code></pre>
<p>والـ Dockerfile وصفة تلك الطبقات، وكل تعليمة تغيّر نظام الملفات تنتج طبقة، والكاش يعمل من الأعلى نزولًا حتى أول تعليمة تغيّر مدخلاتها فما تحتها يُعاد بناؤه. فترتيب التعليمات هو الاقتصاد كله: انسخ ملف الاعتماديات وثبّتها ثم انسخ الكود، لأن الكود يتغيّر مئة مرة في اليوم والاعتماديات نادرًا. ومع اللغات المترجمة يضاف multi-stage build: مرحلة تبني الـ binary بكل أدواتها، ومرحلة تبدأ من صورة صغيرة جدًّا تنسخ الـ binary وحده، فتسقط كل أدوات البناء من الصورة النهائية.</p>
<p>والـ registry خادم HTTP فيه نوعان: blobs تُجلب ببصمتها، وmanifests تُجلب بوسم أو بصمة. وعند الدفع لا تُرفع إلا الطبقات التي لا يملكها، وعند السحب يُقرأ الـ manifest أولًا ثم تُجلب الطبقات الناقصة فقط، ولهذا يكون سحب نسخة جديدة بعد تغيير صغير ثواني.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/devops--containers-and-images--good-image.jpg" alt="لقطة من الفيديو تظهر خصائص الصورة الجيدة على طبقتين: الأساس ثم الخدمة، وإلى يمينهما: صغيرة، لأن ملفات أقل تعني تحديثًا أقل وتنزيلًا أقل؛ وعملية واحدة، الخدمة فقط بلا init system ولا cron"></p>
<h2 id="من-يكلم-النواة-فعلا">من يكلّم النواة فعلًا</h2>
<p><code>docker run</code> عميل لا أكثر: يكلّم عبر socket عملية خلفية اسمها <code>dockerd</code>، وهي تسلّم المهمة إلى <code>containerd</code> الذي يدير دورة حياة الصور والحاويات، ويسلّم التشغيل إلى <code>runC</code> الذي يقرأ وصفًا بصيغة JSON ثم ينفّذ <code>clone</code> و<code>unshare</code> بالرايات المطلوبة، ويكتب ملفات الـ cgroup، ويغيّر الجذر، ثم يشغّل العملية ويخرج، وتبقى عملية صغيرة تحرسها. والتعدّد مقصود: معيار Open Container Initiative يفصل شكل الصورة عن واجهة التشغيل عن خدمة الـ registry، فتعمل صورة بنيتها بـ Docker داخل مجموعة تتكلّم مع <code>containerd</code> مباشرة عبر واجهة CRI بلا Docker في الطريق.</p>
<p>وخصائص الصورة الجيدة خمس: صغيرة، لأن ملفات أقل تعني تحديثًا أقل وتنزيلًا أقل؛ وعملية واحدة، بلا init system ولا cron داخلها؛ وغير جذر، فتعمل بمستخدم غير مميّز داخل الحاوية؛ ونسختها مثبّتة، لا <code>latest</code>؛ ومفحوصة، لأن صورة الأساس وحزمها تحمل ثغرات معروفة تُنشر كل أسبوع.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=_E8X5RIJfQ4&amp;t=1800s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.docker.com/get-started/">ابدأ مع Docker</a></li>
</ul>
`,r={book:s,chapter:e,chapterTitle:a,slug:n,title:o,headings:c,html:p};export{s as book,e as chapter,a as chapterTitle,r as default,c as headings,p as html,n as slug,o as title};
