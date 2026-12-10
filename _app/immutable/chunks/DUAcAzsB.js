const e="backend-first-principles",s="twelve-factor",t="منهجية التطبيقات ذات الاثني عشر عاملاً",o="concurrency-and-disposability",n="processes بلا ذاكرة، وdisposability في أي لحظة",c=[{depth:2,id:"process-لا-تتذكر",text:"process لا تتذكّر"},{depth:2,id:"sticky-session-خرق-صريح",text:"sticky session خرق صريح"},{depth:2,id:"the-only-exception-الاستثناء-الوحيد",text:"The only exception (الاستثناء الوحيد)"},{depth:2,id:"scale-out-بـ-processes",text:"scale out بـ processes"},{depth:2,id:"boot-سريع-وgraceful-shutdown",text:"boot سريع وgraceful shutdown"},{depth:2,id:"a-gentle-signal-and-a-sudden-death-إشارة-لطيفة-وموت-مفاجئ",text:"A gentle signal and a sudden death (إشارة لطيفة وموت مفاجئ)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],p=`<h2 id="process-لا-تتذكر">process لا تتذكّر</h2>
<p>العامل السادس: نفّذ تطبيقك كـ process أو أكثر بلا state. لا تحتفظ بشيء بين طلب وطلب، ولا تشارك ذاكرة ولا قرصًا بين عمليتين، وكل ما يجب أن يبقى يذهب إلى backing service معلّقة. وتوقّع أن أي طلب قد تخدمه أي process، وأن أي process قد تختفي في أي لحظة.</p>
<p>ويُسمح بشيء واحد: الذاكرة والقرص المؤقّت داخل معاملة واحدة. تنزّل ملفًا وتعالجه وتكتب النتيجة، فالملف المؤقّت جزء من تلك المعاملة، وبعدها لا ينتظره أحد. أما إن كان طلب قادم يعتمد على بقاء ذلك الملف، فمن هنا يبدأ الخطر.</p>
<h2 id="sticky-session-خرق-صريح">sticky session خرق صريح</h2>
<p>حين تخزّن الـ session الدخول في ذاكرة process، تعمل الخدمة على نسخة واحدة، ثم توسّعها إلى ثلاث خلف الـ load balancer، فيدخل المستخدم من الأولى ويأتي طلبه التالي إلى الثانية التي لم تسمع عنه، فيُطرد. والحلّ الملتوِي أن يتذكّر موازن الحمل من أي نسخة جاء كل مستخدم ويثبّته عليها: هذه هي الـ sticky session.</p>
<p>الوثيقة ترفض ذلك رفضًا صريحًا، لأن التثبيت يُبطل الغرض من ثلاث نسخ: تُقتل واحدة فيخرج مستخدموها، وتُضاف رابعة فلا يستفيد منها أحد قائم. والعلاج أن تذهب الـ session إلى backing service، كاش أو قاعدة بيانات، بحسب ما تحتمله من زمن استجابة.</p>
<h2 id="the-only-exception-الاستثناء-الوحيد"><bdi>The only exception </bdi>(الاستثناء الوحيد)</h2>
<p>الاتصال الحيّ في الزمن الحقيقي حالة تسكن ذاكرة process بالضرورة: النسخة التي تحمل المقبس هي وحدها التي يستطيع المستخدم المتصل بها أن يكلّمها. وقد عالجنا ذلك بالنشر والاشتراك، فتُنشر كل حادثة لتستقبلها أي نسخة. القاعدة تبقى الأصل، ويُخرَق حين تكون الميزة نفسها هي الحالة.</p>
<h2 id="scale-out-بـ-processes">scale out بـ processes</h2>
<p>العامل الثامن: توسّع بالخروج عبر نموذج العمليات. اجعل الـ process مواطنًا من الدرجة الأولى، وأعطِ كل نوع عمل نوعًا خاصًّا من العمليات: web processes لطلبات الشبكة، وworker processes للمهام الثقيلة، وscheduler processes للمواعيد. ثم وسّع كل نوع وحده.</p>
<p>مثال الغداء: عشرة web processes واثنان للطابور يكفيان وقت الذروة. لو كان النوعان process واحدة، لتضاعف الطابور مع الويب بلا عمل، فتنفق عشرة جيجابايت بدل ستة. وفي الليل تقلّ طلبات الويب وتكثر مهام الخلفية، فتصير الخمسة والعشرين بحسب الحاجة.</p>
<p>هذا التوزيع اسمه process formation (تشكيلة العمليات)، وما زلنا نكتبه اليوم في ملفات النشر بعدد replicas.</p>
<p>وداخل process لك أن تستعمل threads أو goroutines أو event loop، لكن وحدة التوسّع تبقى process، لأن الآلة الواحدة تنتهي حدودها. ولذلك أيضًا لا يُشغّل التطبيق نفسه كخدمة خلفية ولا يكتب PID file: إدارة الحياة عمل المنصّة.</p>
<h2 id="boot-سريع-وgraceful-shutdown">boot سريع وgraceful shutdown</h2>
<p>العامل التاسع: أقصى متانة بـ fast boot وgraceful shutdown. المنصّة تُقلع العمليات وتقتلها كما تشاء، وكل نشر يومي على عشر نسخ يعني خمسين إقلاعًا وخمسين إيقافًا. موت الـ process ليس حادثًا، بل جزء من دورة الحياة.</p>
<p>وإن كان الـ boot ستّين ثانية، فطرح عشر نسخ يستغرق عشر دقائق، والـ autoscaler يتأخّر دقيقة كاملة عند كل ارتفاع حمل. وإن كان ثانيتين صار الأمر غير ملحوظ.</p>
<p>وعند الإغلاق يتوقّف الـ web process عن قبول طلبات جديدة ويُكمل ما في يده ثم يخرج. والـ worker process تُعيد مهمّتها إلى الطابور، وهذا يفترض أن تكون المهمّة idempotent: إما داخل معاملة واحدة، أو عملية لا يضرّ تكرارها.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/twelve-factor--concurrency-and-disposability--boot-and-shutdown.jpg" alt="لقطة من الفيديو تظهر مقارنة بين إقلاع يستغرق ستّين ثانية وآخر يستغرق ثانيتين، ثم إغلاق متعجّل يترك طلبات معلّقة، ثم مسار الإغلاق اللطيف من الإشارة إلى وقف العمل الجديد إلى إكمال ما في الطريق"></p>
<h2 id="a-gentle-signal-and-a-sudden-death-إشارة-لطيفة-وموت-مفاجئ"><bdi>A gentle signal and a sudden death </bdi>(إشارة لطيفة وموت مفاجئ)</h2>
<p>الـ SIGTERM حالة مؤدّبة تمنحك نحو ثلاثين ثانية لتنتهي. أما نفاد الذاكرة فلا يُنبّه، بل يقتل الحاوية فورًا. ومن هنا تصميم اسمه crash-only: إن كنت تصمد للانهيار فلا حاجة لك بمسار إغلاق لطيف أصلًا، لأن مسار الانهيار هو مسار الإغلاق.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=2_fcv3-XfN4&amp;t=3900s">الفيديو على يوتيوب</a></li>
<li><a href="https://12factor.net/">نصّ التطبيق ذي الاثني عشر عاملاً</a></li>
</ul>
`,i={book:e,chapter:s,chapterTitle:t,slug:o,title:n,headings:c,html:p};export{e as book,s as chapter,t as chapterTitle,i as default,c as headings,p as html,o as slug,n as title};
