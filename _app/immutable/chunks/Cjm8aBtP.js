const s="aosabook",e="v2-twisted",n="Twisted",t="index",o="Twisted",a=[{depth:2,id:"211-why-twisted-لماذا-twisted",text:"21.1. Why Twisted? (لماذا Twisted؟)"},{depth:2,id:"212-the-architecture-of-twisted-بنية-twisted",text:"21.2. The Architecture of Twisted (بنية Twisted)"},{depth:3,id:"reusing-existing-applications-إعادة-استعمال-التطبيقات-القائمة",text:"Reusing Existing Applications (إعادة استعمال التطبيقات القائمة)"},{depth:3,id:"the-reactor-المفاعل",text:"The Reactor (المفاعل)"},{depth:3,id:"managing-callback-chains-إدارة-سلاسل-الاستدعاءات",text:"Managing Callback Chains (إدارة سلاسل الاستدعاءات)"},{depth:3,id:"transports-وسائط-النقل",text:"Transports (وسائط النقل)"},{depth:3,id:"protocols-البروتوكولات",text:"Protocols (البروتوكولات)"},{depth:3,id:"applications-التطبيقات",text:"Applications (التطبيقات)"},{depth:2,id:"213-retrospective-and-lessons-learned-نظرة-إلى-الوراء-والدروس-المستفادة",text:"21.3. Retrospective and Lessons Learned (نظرة إلى الوراء والدروس المستفادة)"},{depth:3,id:"twisted-application-persistence-ثبات-تطبيقات-twisted",text:"Twisted Application Persistence (ثبات تطبيقات Twisted)"},{depth:3,id:"web2-درس-في-إعادة-الكتابة",text:"web2: درسٌ في إعادة الكتابة"},{depth:3,id:"keeping-up-with-the-internet-مواكبة-الإنترنت",text:"Keeping Up with the Internet (مواكبة الإنترنت)"}],c=`<p>معمارية تطبيقات المصادر المفتوحة (المجلد 2)Twisted</p>
<h1><bdi>The Architecture of Open Source Applications (Volume 2) Twisted (معمارية تطبيقات المصادر المفتوحة </bdi>(المجلد 2) Twisted)</h1>
<p>Jessica McKellar</p>
<p>إذا استمتعت بهذه الكتب، فربما يعجبك أيضًا <a href="https://third-bit.com/sdxpy/">التصميم البرمجي بالأمثلة في Python</a> و<a href="https://third-bit.com/sdxjs/">التصميم البرمجي بالأمثلة في JavaScript</a>.</p>
<p>‏Twisted هو محرّك شبكات مدفوع بالأحداث (<strong>event-driven</strong>) مكتوب بلغة Python. وقد وُلد في مطلع الألفية الثانية، حين لم يكن في متناول كتّاب الألعاب الشبكية سوى القلّة من المكتبات القابلة للتوسّع، ولا مكتبات عابرة للمنصّات إطلاقًا، بأي لغة كانت. حاول مؤلّفو Twisted تطوير ألعاب ضمن مشهد الشبكات القائم، فواجهون صعوبات، ورأوا حاجة واضحة إلى إطار عمل شبكات قابل للتوسّع ومدفوع بالأحداث وعابر للمنصّات، فقرّروا أن يضيفوا هذا الإطار بأنفسهم، متعلّمين من أخطاء ومشاقّ الكتّاب السابقين في مجال الألعاب والتطبيقات الشبكية.</p>
<p>يدعم Twisted بروتوكولات نقل وتطبيق شائعة كثيرة، منها TCP وUDP وSSL/TLS وHTTP وIMAP وSSH وIRC وFTP. ومثل اللغة التي كُتب بها، فهو «<strong>batteries-included (يشمل كل ما تحتاجه)</strong>»؛ إذ يأتي Twisted مع تطبيقات عميل وتطبيقات خادم لكل بروتوكولاته، إضافة إلى أدوات تسهّل ضبط ونشر تطبيقات Twisted الجاهزة للإنتاج من سطر الأوامر.</p>
<h2 id="211-why-twisted-لماذا-twisted"><bdi>21.1. Why Twisted? </bdi>(لماذا Twisted؟)</h2>
<p>في عام 2000، كان glyph، مبتكر Twisted، يعمل على لعبة جماعية نصية اسمها Twisted Reality. كانت فوضى كبيرة من الخيوط (<strong>threads</strong>)، بثلاثة خيوط لكل اتصال، مكتوبة بلغة Java. فهناك خيط للمدخلات يُعيَّن عند القراءة، وخيط للمخرجات يُعيَّن عند الكتابة بشكل ما، وخيط «للمنطق» ينام في انتظار انتهاء المؤقّتات أو تكدّس الأحداث. وحين كان اللاعبون يتحرّكون في المشهد الافتراضي ويتفاعلون، كانت الخيوط تدخل في <strong>deadlock (تعارضات ميتة)</strong>، وتتلف الـ <strong>caches (الذواكر المؤقتة)</strong>، ولم يكن منطق القفل صحيحًا على الإطلاق—لقد جعل استعمال الخيوط البرمجيات معقّدة وملتوية وصعبة التوسّع.</p>
<p>بحثًا عن بدائل، اكتشف Python، ولا سيما وحدة <code>select</code> في Python للـ <strong>multiplexing (تعدّد الإرسال)</strong> للمدخلات/المخرجات من كائنات التدفّق مثل الـ <strong>sockets (المقابس)</strong> والأنابيب (تصف مواصفة Unix أحادية الإصدار، الإصدار 3 (SUSv3) واجهة <code>select</code>). وفي ذلك الوقت، لم تكن Java تكشف واجهة <code>select</code> الخاصة بنظام التشغيل ولا أي واجهة برمجية أخرى للمدخلات/المخرجات غير المتزامنة (أُضيفت حزمة <code>java.nio</code> الخاصة بالمدخلات/المخرجات غير الحاجبة في J2SE 1.4 الصادرة عام 2002). وأثبت نموذج أولي سريع للعبة بلغة Python باستخدام <code>select</code> على الفور أنه أقلّ تعقيدًا وأكثر موثوقية من النسخة متعددة الخيوط.</p>
<p>تحوّل على الفور إلى Python و<code>select</code> والبرمجة المدفوعة بالأحداث، فكتب عميلًا وخادمًا للعبة بلغة Python باستخدام واجهة <code>select</code>. لكنه أراد بعدها أن يفعل المزيد. وجوهرًا، أراد أن يتمكّن من تحويل النشاط الشبكي إلى استدعاءات دوالّ على الكائنات داخل اللعبة. ماذا لو استطعت استقبال البريد الإلكتروني داخل اللعبة، مثل خادم البريد في Nethack؟ ماذا لو كان لكل لاعب في اللعبة صفحة رئيسية؟ وجد glyph نفسه بحاجة إلى عملاء وخوادم IMAP وHTTP جيّدة في Python تستخدم <code>select</code>.</p>
<p>لجأ أولًا إلى <a href="http://www.nightmare.com/medusa/">Medusa</a>، وهي منصّة طُوّرت في منتصف التسعينيات لكتابة خوادم الشبكات بلغة Python بالاعتماد على وحدة <code>asyncore</code>. و<code>asyncore</code> معالِج مقابس غير متزامن يبني واجهة <strong>dispatcher (موزِّع)</strong> وواجهة استدعاءات فوق واجهة <code>select</code> في نظام التشغيل.</p>
<p>كان هذا اكتشافًا ملهمًا لـ glyph، لكن في Medusa عيبان:</p>
<ol>
<li>كانت في طريقها إلى فقدان الصيانة بحلول عام 2001، حين بدأ glyph العمل على Twisted Reality.</li>
<li>‏<code>asyncore</code> غلاف رقيق جدًا حول المقابس، لدرجة أن مبرمجي التطبيقات ظلّوا مضطرين إلى التعامل مع المقابس مباشرةً. وهذا يعني أن قابلية النقل تبقى مسؤولية المبرمج. إضافةً إلى ذلك، كان دعم <code>asyncore</code> لويندوز معطوبًا في ذلك الوقت، وكان glyph يعلم أنه يريد تشغيل عميل بواجهة رسومية على ويندوز.</li>
</ol>
<p>كان glyph يواجه احتمال تنفيذ منصّة شبكات بنفسه، وأدرك أن Twisted Reality فتحت الباب أمام مسألة لا تقلّ إثارة عن لعبته.</p>
<p>ومع مرور الوقت، تحوّل Twisted Reality — أي اللعبة — إلى Twisted — أي منصّة الشبكات — التي تفعل ما لم تفعله منصّات الشبكات القائمة في Python:</p>
<ul>
<li>استعمال البرمجة المدفوعة بالأحداث بدلًا من البرمجة متعددة الخيوط.</li>
<li>أن تكون عابرة للمنصّات: توفير واجهة موحّدة لأنظمة إشعار الأحداث التي توفّرها أنظمة التشغيل الكبرى.</li>
<li>أن تكون «<strong>batteries-included (شاملة لكل ما تحتاجه)</strong>»: توفير تطبيقات جاهزة للبروتوكولات الشائعة في طبقة التطبيق، بحيث يصبح Twisted مفيدًا للمطوّرين على الفور.</li>
<li>الامتثال لـ RFCs، وإثبات هذا الامتثال عبر مجموعة اختبارات متينة.</li>
<li>جعل استعمال عدّة بروتوكولات شبكية معًا أمرًا يسيرًا.</li>
<li>أن تكون قابلة للتوسّع.</li>
</ul>
<h2 id="212-the-architecture-of-twisted-بنية-twisted"><bdi>21.2. The Architecture of Twisted </bdi>(بنية Twisted)</h2>
<p>‏Twisted هو محرّك شبكات مدفوع بالأحداث. والبرمجة المدفوعة بالأحداث جزء جوهري من فلسفة تصميم Twisted إلى حدّ يستحق أن نُخصص لحظة لمراجعة ما تعنيه هذه البرمجة بالضبط.</p>
<p><strong>event-driven programming (البرمجة المدفوعة بالأحداث)</strong> هي نموذج برمجي يحدّد تدفّق البرنامج أحداثٌ خارجية. ويتميز بـ<strong>event loop (حلقة أحداث)</strong> وباستعمال <strong>callbacks (دوالّ استدعاء)</strong> لتشغيل الإجراءات عند وقوع الأحداث. أمّا النموذجان البرمجيان الشائعان الآخران فهما البرمجة المتزامنة (أحادية الخيط) والبرمجة متعددة الخيوط.</p>
<p>لنقارن نماذج البرمجة أحادية الخيط ومتعددة الخيوط والمدفوعة بالأحداث، ونقابل بينها بمثال واحد. يعرض <a href="#fig.twisted.threadingmodels">الشكل 21.1</a> العمل الذي يؤدّيه برنامج مع مرور الوقت في هذه النماذج الثلاثة. لدى البرنامج ثلاث مهام لإتمامها، تحجز كل منها التنفيذ في انتظار انتهاء المدخلات/المخرجات. وأمّا الوقت الذي تقضيه محجزةً في انتظار المدخلات/المخرجات فهو مشطَّط بمنطقة رمادية.</p>
<p><img src="/arabic-cs-library/images/aosabook/v2-twisted-threading_models.webp" alt="" id="fig.twisted.threadingmodels"> الشكل 21.1: نماذج الخيوط</p>
<p>في النسخة أحادية الخيط المتزامنة من البرنامج، تُنجَز المهام تسلسليًا. فإذا حجزت إحدى المهام تنفيذها لفترة على المدخلات/المخرجات، وجب على بقية المهام الانتظار حتى تنتهي، ثم تُنفَّذ واحدة تلو الأخرى. هذا الترتيب المحسوم والمعالجة المتسلسلة يسهّلان التبرير المنطقي، لكن البرنامج يصبح بطيئًا على غير الضرورية إذا لم تكن المهام تعتمد على بعضها، ومع ذلك تضطر إلى انتظار بعضها بعضًا.</p>
<p>في النسخة متعددة الخيوط من البرنامج، تُنفَّذ المهام الثلاث التي تحجز تنفيذها أثناء عملها في خيوط تحكّم منفصلة. ويدير نظام التشغيل هذه الخيوط، وقد تعمل على عدّة معالجات في الوقت نفسه أو بالتناوب على معالج واحد. وهذا يتيح لبعض الخيوط أن تحقق تقدّمًا بينما يحجز غيرها على موارد. وهو غالبًا أكثر كفاءة زمنيًا من البرنامج المتزامن المكافئ، لكن على المبرمج أن يكتب شيفرة تحمي الموارد المشتركة التي يمكن الوصول إليها من عدّة خيوط في الوقت نفسه. وقد يصعب التبرير المنطقي للبرامج متعددة الخيوط، لأن على المبرمج الآن أن ينتبه إلى سلامة الخيوط عبر الـ <strong>locking (التسلسل)</strong>، أو الـ <strong>reentrancy (إعادة الدخول)</strong>، أو الـ <strong>thread-local storage (التخزين المحلي لكل خيط)</strong>، أو آليات أخرى، وكلّها عند تنفيذها على نحو خاطئ قد تؤدّي إلى أخطاء دقيقة ومؤلمة.</p>
<p>أما النسخة المدفوعة بالأحداث من البرنامج فتتناوب على تنفيذ المهام الثلاث، لكن في خيط تحكّم واحد. وعند إجراء المدخلات/المخرجات أو العمليات المكلفة الأخرى، يُسجَّل callback مع حلقة الأحداث، ثم يتواصل التنفيذ ريثما تكتمل المدخلات/المخرجات. ويصف الاستدعاء كيفية التعامل مع الحدث بعد اكتماله. وتستطلع حلقة الأحداث بحثًا عن الأحداث وتوزّعها فور ورودها على الاستدعاءات التي تنتظرها. وهذا يتيح للبرنامج أن يحقق تقدّمًا متى أمكن ذلك دون استعمال خيوط إضافية. وقد تكون البرامج المدفوعة بالأحداث أسهل في التبرير المنطقي من البرامج متعددة الخيوط، لأن المبرمج لا يحتاج إلى التفكير في سلامة الخيوط.</p>
<p>النموذج المدفوع بالأحداث خيار جيّد عادةً حين تتوفّر الشروط الآتية:</p>
<ol>
<li>مهام كثيرة، تكون…</li>
<li>مستقلّة في معظمها (فلا تحتاج إلى الاتصال ببعضها أو الانتظار بعضها)، و…</li>
<li>بعض هذه المهام يحجز تنفيذها في انتظار الأحداث.</li>
</ol>
<p>وهو أيضًا خيار جيّد حين يضطر التطبيق إلى مشاركة بيانات قابلة للتغيّر بين المهام، لأنه لا يتعيّن عندئذٍ إجراء أي مزامنة.</p>
<p>غالبًا ما تمتلك تطبيقات الشبكات هذه الخصائص بالضبط، وهذا ما يجعلها ملاءمةً إلى حدّ بعيد لنموذج البرمجة المدفوعة بالأحداث.</p>
<h3 id="reusing-existing-applications-إعادة-استعمال-التطبيقات-القائمة"><bdi>Reusing Existing Applications </bdi>(إعادة استعمال التطبيقات القائمة)</h3>
<p>كانت هناك بالفعل عملاء وخوادم شائعة كثيرة لمختلف بروتوكولات الشبكات حين أُنشئ Twisted. فلماذا لم يستخدم glyph ببساطة Apache أو IRCd أو BIND أو OpenSSH أو أي من التطبيقات الأخرى الموجودة مسبقًا، التي كان على Twisted أن يعيد تنفيذ عملائها وخوادمها من الصفر؟</p>
<p>المشكلة أن جميع تطبيقات الخوادم هذه تضمّ شيفرة شبكات مكتوبة من الصفر، عادةً بلغة C، مع شيفرة تطبيق مقترنة مباشرةً بطبقة الشبكات. وهذا يجعل استخدامها كمكتبات صعبًا إلى حدّ كبير. إذ يُتعامل معها على أنها صناديق سوداء عند استخدامها معًا، فلا يتهيأ للمبرمج أي فرصة لإعادة استعمال الشيفرة إن أراد كشف البيانات نفسها عبر بروتوكولات متعدّدة. إضافةً إلى ذلك، فإن تطبيقات الخادم والعميل غالبًا ما تكون تطبيقات منفصلة لا تتشارك الشيفرة. وبذلك يصبح توسيع هذه التطبيقات وصيانة التوافق بين العميل والخادم عبر المنصّات أصعب مما ينبغي.</p>
<p>‏Twisted من ناحية أخرى، تُكتب العملاء والخوادم بلغة Python باستخدام واجهة متّسقة. وهذا يجعل من اليسير كتابة عملاء وخوادم جديدة، ومشاركة الشيفرة بين العملاء والخوادم، ومشاركة منطق التطبيق بين البروتوكولات، واختبار شيفرتك.</p>
<h3 id="the-reactor-المفاعل"><bdi>The Reactor </bdi>(المفاعل)</h3>
<p>يطبّق Twisted نمط التصميم <strong>reactor (المفاعل)</strong>، الذي يصف الـ <strong>demultiplexing (تعدّد الإرسال)</strong> وتوزيع الأحداث من مصادر متعدّدة إلى معالجاتها ضمن بيئة أحادية الخيط.</p>
<p>جوهر Twisted هو حلقة أحداث المفاعل. يعرف المفاعل أحداث الشبكة ونظام الملفات والمؤقّتات. وهو ينتظر هذه الأحداث ثم يعالجها، مجرِّدًا السلوك الخاص بكل منصّة ومقدِّمًا واجهات تجعل الاستجابة للأحداث في أي موضع من حزمة الشبكات أمرًا سهلًا.</p>
<p>يحقّق المفاعل في جوهره الآتي:</p>
<pre><code>while True:
    timeout = time_until_next_timed_event()
    events = wait_for_events(timeout)
    events += timed_events_until(now())
    for event in events:
        event.process()
</code></pre>
<p>‏reactor القائم على واجهة <code>poll</code> (الموصوفة في مواصفة Unix أحادية الإصدار، الإصدار 3 (SUSv3)) هو الافتراضي الحالي على جميع المنصّات. ويدعم Twisted إضافةً إلى ذلك عددًا من واجهات تعدّد الإرسال عالية الحجم الخاصة بكل منصّة. وتشمل المفاعلات الخاصة بالمنصّات مفاعل KQueue القائم على آلية <code>kqueue</code> في FreeBSD، ومفاعلًا قائمًا على <code>epoll</code> للأنظمة التي تدعم واجهة <code>epoll</code> (وهي لينكس 2.6 حاليًا)، ومفاعل IOCP القائم على منافذ إكمال الإدخال/الإخراج في ويندوز.</p>
<p>ومن أمثلة التفاصيل المعتمدة على التنفيذ التي يتكفّل بها Twisted في عملية الـ <strong>polling (الاستطلاع)</strong>:</p>
<ul>
<li>حدود الشبكة ونظام الملفات.</li>
<li>سلوك الـ <strong>buffering (التخزين المؤقّت)</strong>.</li>
<li>كيفية اكتشاف انقطاع الاتصال.</li>
<li>القيم التي تُعاد في حالات الخطأ.</li>
</ul>
<p>كما يتكفّل تنفيذ المفاعل في Twisted باستعمال واجهات عدم الحجب الأساسية على نحو صحيح، ومعالجة الحالات الحدّية النادرة على نحو صحيح. ولا تكشف Python واجهة IOCP إطلاقًا، لذا تحتفظ Twisted بتنفيذها الخاص.</p>
<h3 id="managing-callback-chains-إدارة-سلاسل-الاستدعاءات"><bdi>Managing Callback Chains </bdi>(إدارة سلاسل الاستدعاءات)</h3>
<p>الـ callbacks جزء أساسي من البرمجة المدفوعة بالأحداث، وهي الطريقة التي يُبلّغ بها المفاعل التطبيقَ بأن الأحداث قد اكتملت. ومع نمو البرامج المدفوعة بالأحداث، يزداد تعقيد التعامل مع حالتَي النجاح والخطأ للأحداث في التطبيق. وقد يُفضي عدم تسجيل استدعاء مناسب إلى ترك البرنامج محجوزًا في انتظار معالجة أحداث لن تحدث قط، كما قد تضطر الأخطاء إلى الانتشار صعودًا عبر سلسلة استدعاءات، من حزمة الشبكات صعودًا عبر طبقات التطبيق.</p>
<p>لنستعرض بعض مزالق البرامج المدفوعة بالأحداث بمقارنة نسختين متزامنة وغير متزامنة من أداة مبسّطة لجلب عناوين URL، مكتوبة بشبه بايثون:</p>
<p>جالب URL المتزامن:</p>
<pre><code class="language-python"><span class="hljs-keyword">import</span> getPage

<span class="hljs-keyword">def</span> <span class="hljs-title function_">processPage</span>(<span class="hljs-params">page</span>):
    <span class="hljs-built_in">print</span> page

<span class="hljs-keyword">def</span> <span class="hljs-title function_">logError</span>(<span class="hljs-params">error</span>):
    <span class="hljs-built_in">print</span> error

<span class="hljs-keyword">def</span> <span class="hljs-title function_">finishProcessing</span>(<span class="hljs-params">value</span>):
    <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;Shutting down...&quot;</span>
    exit(<span class="hljs-number">0</span>)

url = <span class="hljs-string">&quot;http://google.com&quot;</span>
<span class="hljs-keyword">try</span>:
    page = getPage(url)
    processPage(page)
<span class="hljs-keyword">except</span> Error, e:
    logError(error)
<span class="hljs-keyword">finally</span>:
    finishProcessing()
</code></pre>
<p>جالب URL غير المتزامن:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> twisted.internet <span class="hljs-keyword">import</span> reactor
<span class="hljs-keyword">import</span> getPage

<span class="hljs-keyword">def</span> <span class="hljs-title function_">processPage</span>(<span class="hljs-params">page</span>):
    <span class="hljs-built_in">print</span> page
    finishProcessing()

<span class="hljs-keyword">def</span> <span class="hljs-title function_">logError</span>(<span class="hljs-params">error</span>):
    <span class="hljs-built_in">print</span> error
    finishProcessing()

<span class="hljs-keyword">def</span> <span class="hljs-title function_">finishProcessing</span>(<span class="hljs-params">value</span>):
    <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;Shutting down...&quot;</span>
    reactor.stop()

url = <span class="hljs-string">&quot;http://google.com&quot;</span>
<span class="hljs-comment"># getPage takes: url, </span>
<span class="hljs-comment">#    success callback, error callback</span>
getPage(url, processPage, logError)

reactor.run()
</code></pre>
<p>في جالب URL غير المتزامن، تُشغّل <code>reactor.run()</code> حلقة أحداث المفاعل. وفي كلٍّ من النسختين المتزامنة وغير المتزامنة، تقوم دالة <code>getPage</code> افتراضية بالعمل الخاص بجلب الصفحة. وتُستدعى <code>processPage</code> إذا نجح الجلب، وتُستدعى <code>logError</code> إذا أُلقي استثناء <code>Exception</code> أثناء محاولة جلب الصفحة. وفي الحالتين معًا، تُستدعى <code>finishProcessing</code> بعد ذلك.</p>
<p>يقابل الاستدعاء الخاص بـ <code>logError</code> في النسخة غير المتزامنة الجزءَ <code>except</code> من الكتلة <code>try/except</code> في النسخة المتزامنة. ويقابل الاستدعاء الخاص بـ <code>processPage</code> الجزءَ <code>else</code>، ويقابل الاستدعاء غير المشروط لـ <code>finishProcessing</code> الجزءَ <code>finally</code>.</p>
<p>في النسخة المتزامنة، وبفضل بنية كتلة <code>try/except</code>، تُستدعى إحدى الدالتين <code>logError</code> و<code>processPage</code> بالضبط، وتُستدعى <code>finishProcessing</code> دائمًا مرة واحدة؛ أمّا في النسخة غير المتزامنة فيصبح من مسؤولية المبرمج استدعاء السلسلة الصحيحة من استدعاءات النجاح والخطأ. فلو أُهملت، بسبب خطأ برمجي، استدعاءُ <code>finishProcessing</code> داخل <code>processPage</code> أو <code>logError</code> ضمن سلسلة الاستدعاءات الخاصة بكل منهما، لما توقّف المفاعل قطّ، ولظلّ البرنامج يعمل إلى الأبد.</p>
<p>يسترشد هذا المثال المبسّط إلى التعقيد الذي أرهق المبرمجين في السنوات الأولى من تطوير Twisted. وقد استجاب Twisted لهذا التعقيد بتنمية كائن اسمه <code>Deferred</code>.</p>
<h4><bdi>Deferreds </bdi>(كائنات Deferred)</h4>
<p>كائن <code>Deferred</code> هو تجريد لفكرة نتيجة لا توجد بعد. كما أنه يساعد في إدارة سلاسل الاستدعاءات الخاصة بهذه النتيجة. فعند إعادته من دالة، يكون <code>Deferred</code> وعدًا بأن للدالة نتيجة <em>في وقت ما</em>. ويحمل ذلك الكائن <code>Deferred</code> المُعاد الواحد مراجع إلى جميع الاستدعاءات المسجّلة لحدث ما، لذا لا يلزم تمرير سوى هذا الكائن الواحد بين الدوالّ، وهو أسهل بكثير في التتبّع من إدارة الاستدعاءات فرادى.</p>
<p>تحمل كائنات <code>Deferred</code> زوجًا من سلاسل الاستدعاءات، واحدة للنجاح (<strong>callbacks</strong>) وأخرى للأخطاء (<strong>errbacks</strong>). وتبدأ كائنات <code>Deferred</code> بسلسلتين فارغتين. وتضيف كل واحدة منهما أزواجًا من الاستدعاءات ومعالجات الأخطاء للتعامل مع النجاحات والإخفاقات عند كل نقطة في معالجة الأحداث. وعندما تصل نتيجة غير متزامنة، يُطلَق الكائن <code>Deferred</code> (fired)، وتُستدعى الاستدعاءات أو معالجات الأخطاء المناسبة بالترتيب الذي أُضيفت به.</p>
<p>إليك نسخة من شبه كود جالب URL غير المتزامن تستعمل كائنات <code>Deferred</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> twisted.internet <span class="hljs-keyword">import</span> reactor
<span class="hljs-keyword">import</span> getPage

<span class="hljs-keyword">def</span> <span class="hljs-title function_">processPage</span>(<span class="hljs-params">page</span>):
    <span class="hljs-built_in">print</span> page

<span class="hljs-keyword">def</span> <span class="hljs-title function_">logError</span>(<span class="hljs-params">error</span>):
    <span class="hljs-built_in">print</span> error

<span class="hljs-keyword">def</span> <span class="hljs-title function_">finishProcessing</span>(<span class="hljs-params">value</span>):
    <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;Shutting down...&quot;</span>
    reactor.stop()

url = <span class="hljs-string">&quot;http://google.com&quot;</span>
deferred = getPage(url) <span class="hljs-comment"># getPage returns a Deferred</span>
deferred.addCallbacks(success, logError)
deferred.addBoth(stop)

reactor.run()
</code></pre>
<p>في هذه النسخة، تُستدعى معالجات الأحداث نفسها، لكنها جميعًا مسجّلة مع كائن <code>Deferred</code> واحد، بدلًا من انتشارها في الشيفرة وتمريرها وسائط إلى <code>getPage</code>.</p>
<p>يُنشَأ كائن <code>Deferred</code> بمرحلتين من الاستدعاءات. أولًا، تضيف <code>addCallbacks</code> الاستدعاءَ <code>processPage</code> ومعالجَ الأخطاء <code>logError</code> إلى المرحلة الأولى من سلسلتيهما. ثم تضيف <code>addBoth</code> الدالة <code>finishProcessing</code> إلى المرحلة الثانية من السلسلتين معًا. وعلى نحو بياني، تبدو سلاسل الاستدعاءات كما في <a href="#fig.twisted.callback">الشكل 21.2</a>.</p>
<p><img src="/arabic-cs-library/images/aosabook/v2-twisted-deferred.webp" alt="" id="fig.twisted.callback"> الشكل 21.2: سلاسل الاستدعاءات</p>
<p>لا يمكن إطلاق الكائن <code>Deferred</code> إلا مرة واحدة؛ ومحاولة إطلاقه مرّة أخرى تُطلق استثناء <code>Exception</code>. وهذا يمنح كائنات <code>Deferred</code> دلالة أقرب إلى دلالة كتل <code>try/except</code> في نظائرها المتزامنة، مما يجعل معالجة الأحداث غير المتزامنة أسهل في التتبّع المنطقي ويتفادى الأخطاء الدقيقة الناتجة عن استدعاء الاستدعاءات أكثر من مرة أو أقل من مرة لحدث واحد.</p>
<p>فهم كائنات <code>Deferred</code> جزء مهم من فهم تدفّق برامج Twisted. غير أنه عند استعمال التجريدات عالية المستوى التي يوفّرها Twisted لبروتوكولات الشبكات، فكثيرًا ما لا حاجة إلى استعمال كائنات <code>Deferred</code> مباشرةً على الإطلاق.</p>
<p>تجريد <code>Deferred</code> قوي، وقد اقتبسته منصّات مدفوعة بالأحداث كثيرة أخرى، منها jQuery وDojo وMochikit.</p>
<h3 id="transports-وسائط-النقل"><bdi>Transports </bdi>(وسائط النقل)</h3>
<p>تمثّل وسائط النقل الاتصال بين طرفين يتبادلان البيانات عبر شبكة. وهي مسؤولة عن وصف تفاصيل الاتصال، مثل كونه قائمًا على التدفّق (<strong>stream-oriented</strong>) أو على مخططات البيانات (<strong>datagram-oriented</strong>)، وعن التحكم في التدفّق (<strong>flow control</strong>)، وعن الموثوقية. وتُعدّ TCP وUDP ومقابس Unix أمثلة على وسائط النقل. وقد صُمّمت لتكون «وحدات وظيفية بأدنى حدّ ممكن وقابلة لإعادة الاستعمال إلى أقصى حدّ» (minimally functional units that are maximally reusable)، وهي مفصولة عن تطبيقات البروتوكولات، مما يتيح للعدّة من البروتوكولات أن تستعمل نوع وسيلة النقل نفسه. وتطبّق وسائط النقل واجهة <code>ITransport</code> التي تضمّ الدوالّ التالية:</p>
<table>
<thead>
<tr>
<th><code>write</code></th>
<th>كتابة بعض البيانات إلى الاتصال المادي، بالتسلسل، وبصورة غير حاجبة.</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>writeSequence</code></td>
<td>كتابة قائمة من النصوص إلى الاتصال المادي.</td>
</tr>
<tr>
<td><code>loseConnection</code></td>
<td>كتابة جميع البيانات المعلّقة ثم إغلاق الاتصال.</td>
</tr>
<tr>
<td><code>getPeer</code></td>
<td>الحصول على العنوان البعيد لهذا الاتصال.</td>
</tr>
<tr>
<td><code>getHost</code></td>
<td>الحصول على عنوان هذا الطرف من الاتصال.</td>
</tr>
</tbody>
</table>
<p>كما أن فصل وسائط النقل عن البروتوكولات يجعل اختبار الطبقتين أسهل. إذ يمكن لـ<strong>mock transport (وسيلة نقل وهمية)</strong> أن تكتب البيانات في سلسلة نصية لفحصها.</p>
<h3 id="protocols-البروتوكولات"><bdi>Protocols </bdi>(البروتوكولات)</h3>
<p>تصف البروتوكولات كيفية معالجة أحداث الشبكة بصورة غير متزامنة. وتُعدّ HTTP وDNS وIMAP أمثلة على بروتوكولات التطبيق. وتطبّق البروتوكولات واجهة <code>IProtocol</code> التي تضمّ الدوالّ التالية:</p>
<table>
<thead>
<tr>
<th><code>makeConnection</code></th>
<th>إنشاء اتصال مع وسيلة نقل ومع خادم.</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>connectionMade</code></td>
<td>تُستدعى عند إنشاء الاتصال.</td>
</tr>
<tr>
<td><code>dataReceived</code></td>
<td>تُستدعى كلّما وصلت بيانات.</td>
</tr>
<tr>
<td><code>connectionLost</code></td>
<td>تُستدعى عند إغلاق الاتصال.</td>
</tr>
</tbody>
</table>
<p>تُوضّح العلاقة بين المفاعل والبروتوكولات ووسائل النقل بأفضل شكل من خلال مثال. وإليك تنفيذين كاملين لخادم صدى وعميل صدى، أولًا الخادم:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> twisted.internet <span class="hljs-keyword">import</span> protocol, reactor

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Echo</span>(protocol.Protocol):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">dataReceived</span>(<span class="hljs-params">self, data</span>):
        <span class="hljs-comment"># As soon as any data is received, write it back</span>
        <span class="hljs-variable language_">self</span>.transport.write(data)

<span class="hljs-keyword">class</span> <span class="hljs-title class_">EchoFactory</span>(protocol.Factory):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">buildProtocol</span>(<span class="hljs-params">self, addr</span>):
        <span class="hljs-keyword">return</span> Echo()

reactor.listenTCP(<span class="hljs-number">8000</span>, EchoFactory())
reactor.run()
</code></pre>
<p>ثمّ العميل:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> twisted.internet <span class="hljs-keyword">import</span> reactor, protocol

<span class="hljs-keyword">class</span> <span class="hljs-title class_">EchoClient</span>(protocol.Protocol):
   <span class="hljs-keyword">def</span> <span class="hljs-title function_">connectionMade</span>(<span class="hljs-params">self</span>):
       <span class="hljs-variable language_">self</span>.transport.write(<span class="hljs-string">&quot;hello, world!&quot;</span>)

   <span class="hljs-keyword">def</span> <span class="hljs-title function_">dataReceived</span>(<span class="hljs-params">self, data</span>):
       <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;Server said:&quot;</span>, data
       <span class="hljs-variable language_">self</span>.transport.loseConnection()

   <span class="hljs-keyword">def</span> <span class="hljs-title function_">connectionLost</span>(<span class="hljs-params">self, reason</span>):
       <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;connection lost&quot;</span>

<span class="hljs-keyword">class</span> <span class="hljs-title class_">EchoFactory</span>(protocol.ClientFactory):
   <span class="hljs-keyword">def</span> <span class="hljs-title function_">buildProtocol</span>(<span class="hljs-params">self, addr</span>):
       <span class="hljs-keyword">return</span> EchoClient()

   <span class="hljs-keyword">def</span> <span class="hljs-title function_">clientConnectionFailed</span>(<span class="hljs-params">self, connector, reason</span>):
       <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;Connection failed - goodbye!&quot;</span>
       reactor.stop()

   <span class="hljs-keyword">def</span> <span class="hljs-title function_">clientConnectionLost</span>(<span class="hljs-params">self, connector, reason</span>):
       <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;Connection lost - goodbye!&quot;</span>
       reactor.stop()

reactor.connectTCP(<span class="hljs-string">&quot;localhost&quot;</span>, <span class="hljs-number">8000</span>, EchoFactory())
reactor.run()
</code></pre>
<p>تشغيل سكربت الخادم يبدأ خادم TCP يستمع إلى الاتصالات على المنفذ 8000. ويستخدم الخادم بروتوكول <code>Echo</code>، وتُكتب البيانات عبر وسيلة نقل من نوع TCP. وتشغيل العميل يُنشئ اتصال TCP بالخادم، ويعيد ردّ الخادم (<strong>echo</strong>)، ثم ينهي الاتصال ويوقف المفاعل. وتُستخدم الـ <strong>factories (المصانع)</strong> لإنتاج نسخ من البروتوكولات لطرفي الاتصال. والتواصل غير متزامن على كلا الطرفين؛ ويتكفّل <code>connectTCP</code> بتسجيل الاستدعاءات مع المفاعل ليُبلَّغ عند توفّر بيانات قابلة للقراءة من مقبس.</p>
<h3 id="applications-التطبيقات"><bdi>Applications </bdi>(التطبيقات)</h3>
<p>‏Twisted هو محرّك لإنتاج خوادم وعملاء شبكات قابلين للتوسّع وعابرين للمنصّات. وجعل نشر هذه التطبيقات بطريقة معيارية في بيئات الإنتاج جزء مهمّ من انتشار منصّة كهذه على نطاق واسع.</p>
<p>ولتحقيق ذلك، طوّر Twisted بنية تطبيقات Twisted (Twisted application infrastructure)، أي طريقة قابلة لإعادة الاستعمال والتهيئة لنشر تطبيق Twisted. وهي تتيح للمبرمج تفادي الـ <strong>boilerplate (الشيفرة المتكرّرة)</strong> عبر ربط التطبيق بأدوات قائمة لتخصيص طريقة تشغيله، بما في ذلك الـ <strong>daemonization (التحوّل إلى عملية خفية)</strong> والتسجيل في السجلّات، واستعمال مفاعل مخصّص، و<strong>profiling (تحليل الأداء)</strong>، وغيرها.</p>
<p>تتألف بنية التطبيقات من أربعة أجزاء رئيسية: الـ <strong>Services (الخدمات)</strong>، والـ <strong>Applications (التطبيقات)</strong>، وإدارة الإعدادات (عبر ملفات TAC والإضافات)، وأداة سطر الأوامر <code>twistd</code>. ولتوضيح هذه البنية، سنحوّل خادم الصدى من القسم السابق إلى <strong>Application (تطبيق)</strong>.</p>
<h4><bdi>Service </bdi>(الخدمة)</h4>
<p>الـ Service هي أي شيء يمكن تشغيله وإيقافه ويلتزم بواجهة <code>IService</code>. ويأتي Twisted مع تطبيقات خدمات لبروتوكولات TCP وFTP وHTTP وSSH وDNS وكثير غيرها. ويمكن للخدمات المتعدّدة أن تسجّل نفسها مع تطبيق واحد.</p>
<p>جوهر واجهة <code>IService</code> هو:</p>
<table>
<thead>
<tr>
<th><code>startService</code></th>
<th>تشغيل الخدمة. وقد يشمل ذلك تحميل بيانات الإعداد، أو إنشاء اتصالات بقاعدة البيانات، أو البدء في الاستماع على منفذ</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>stopService</code></td>
<td>إيقاف الخدمة. وقد يشمل ذلك حفظ الحالة على القرص، أو إغلاق اتصالات قاعدة البيانات، أو إيقاف الاستماع على منفذ</td>
</tr>
</tbody>
</table>
<p>تستخدم خدمتنا للصدى بروتوكول TCP، لذا يمكننا استعمال التطبيق الافتراضي <code>TCPServer</code> في Twisted لهذه الواجهة <code>IService</code>.</p>
<h4><bdi>Application </bdi>(التطبيق)</h4>
<p>الـ Application هو الخدمة العليا التي تمثّل تطبيق Twisted بأكمله. وتسجّل الخدمات نفسها مع التطبيق، وتبحث أداة النشر <code>twistd</code> الموصوفة أدناه عن التطبيقات فتُشغّلها.</p>
<p>سننشئ تطبيق صدى (<strong>echo Application</strong>) تسجّل معه خدمة الصدى نفسها.</p>
<h4><bdi>TAC Files </bdi>(ملفات TAC)</h4>
<p>عند إدارة تطبيقات Twisted في ملف Python عادي، يكون المبرمج مسؤولًا عن كتابة الشيفرة التي تشغّل المفاعل وتوقفه وتضبط التطبيق. أمّا ضمن بنية تطبيقات Twisted، فتوجد تطبيقات البروتوكولات في <strong>module (وحدة)</strong> منفصلة، وتُسجَّل الخدمات التي تستعمل تلك البروتوكولات في ملف إعداد تطبيق Twisted (TAC)، ويتولّى المفاعلَ والإعدادَ أداة خارجية.</p>
<p>لتحويل خادم الصدى إلى تطبيق صدى، يمكننا اتباع خوارزمية بسيطة:</p>
<ol>
<li>نقل أجزاء البروتوكول من خادم الصدى إلى وحدة خاصة بها.</li>
<li>داخل ملف TAC: إنشاء تطبيق صدى.</li>
<li>إنشاء نسخة من خدمة <code>TCPServer</code> ستستعمل <code>EchoFactory</code> الخاصة بنا، وتسجيلها مع التطبيق.</li>
</ol>
<p>ستتولّى <code>twistd</code>، التي سنناقشها أدناه، شيفرة إدارة المفاعل. وينتهي شيفرة التطبيق إلى الشكل التالي:</p>
<p>ملف <code>echo.py</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> twisted.internet <span class="hljs-keyword">import</span> protocol, reactor

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Echo</span>(protocol.Protocol):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">dataReceived</span>(<span class="hljs-params">self, data</span>):
        <span class="hljs-variable language_">self</span>.transport.write(data)

<span class="hljs-keyword">class</span> <span class="hljs-title class_">EchoFactory</span>(protocol.Factory):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">buildProtocol</span>(<span class="hljs-params">self, addr</span>):
    <span class="hljs-keyword">return</span> Echo()
</code></pre>
<p>ملف <code>echo_server.tac</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> twisted.application <span class="hljs-keyword">import</span> internet, service
<span class="hljs-keyword">from</span> echo <span class="hljs-keyword">import</span> EchoFactory

application = service.Application(<span class="hljs-string">&quot;echo&quot;</span>)
echoService = internet.TCPServer(<span class="hljs-number">8000</span>, EchoFactory())
echoService.setServiceParent(application)
</code></pre>
<h4>twistd</h4>
<p>‏<code>twistd</code> (تُنطق «توست-دي») أداة عابرة للمنصّات لنشر تطبيقات Twisted. فهي تشغّل ملفات TAC وتتكفّل بتشغيل التطبيق وإيقافه. وكجزء من مقاربة Twisted «الشاملة لكل ما تحتاجه» في برمجة الشبكات، تأتي <code>twistd</code> مع عدد من رايات الإعداد المفيدة، منها تحويل التطبيق إلى عملية خفية، وموقع ملفات السجلّ، والـ <strong>dropping (الإسقاط)</strong> للصلاحيات، والتشغيل داخل chroot، والتشغيل تحت مفاعل غير افتراضي، بل وتشغيل التطبيق تحت <strong>profiler (مُحلِّل أداء)</strong>.</p>
<p>يمكننا تشغيل تطبيق خادم الصدى الخاص بنا بما يلي:</p>
<pre><code class="language-bash">$ twistd -y echo_server.tac
</code></pre>
<p>في أبسط هذه الحالات، تُشغّل <code>twistd</code> نسخةً من التطبيق في وضع العملية الخفية (<strong>daemonized</strong>)، وهي تكتب في <code>twistd.log</code>. وبعد تشغيل التطبيق وإيقافه، يبدو السجلّ كالتالي:</p>
<pre><code>2011-11-19 22:23:07-0500 [-] Log opened.
2011-11-19 22:23:07-0500 [-] twistd 11.0.0 (/usr/bin/python 2.7.1) starting up.
2011-11-19 22:23:07-0500 [-] reactor class: twisted.internet.selectreactor.SelectReactor.
2011-11-19 22:23:07-0500 [-] echo.EchoFactory starting on 8000
2011-11-19 22:23:07-0500 [-] Starting factory &lt;echo.EchoFactory instance at 0x12d8670&gt;
2011-11-19 22:23:20-0500 [-] Received SIGTERM, shutting down.
2011-11-19 22:23:20-0500 [-] (TCP Port 8000 Closed)
2011-11-19 22:23:20-0500 [-] Stopping factory &lt;echo.EchoFactory instance at 0x12d8670&gt;
2011-11-19 22:23:20-0500 [-] Main loop terminated.
2011-11-19 22:23:20-0500 [-] Server Shut Down.
</code></pre>
<p>يسمح تشغيل خدمة باستخدام بنية تطبيقات Twisted للمطوّرين بتخطّي كتابة شيفرة متكرّرة (<strong>boilerplate</strong>) للوظائف الشائعة في الخدمات مثل السجلّات والتحوّل إلى عملية خفية. كما أنه يؤسّس واجهة سطر أوامر معيارية لنشر التطبيقات.</p>
<h4><bdi>Plugins </bdi>(الإضافات)</h4>
<p>البديل عن النظام القائم على ملفات TAC لتشغيل تطبيقات Twisted هو نظام الإضافات. فبينما يجعل نظام TAC من السهل تسجيل تدرّجات هرمية بسيطة من الخدمات المعرَّفة مسبقًا ضمن ملف إعداد التطبيق، يجعل نظام الإضافات من السهل تسجيل خدمات مخصّصة كأوامر فرعية لأداة <code>twistd</code>، وتوسيع واجهة سطر الأوامر الخاصة بالتطبيق.</p>
<p>باستعمال هذا النظام:</p>
<ol>
<li>كل ما يلزم أن يبقى مستقرًّا هو واجهة برمجية الإضافات (<strong>plugin API</strong>)، مما يجعل من السهل لمطوّري الأطراف الثالثة توسيع البرمجية.</li>
<li>قابلية اكتشاف الإضافات <strong>codified (مُرمَّزة)</strong>. إذ يمكن تحميل الإضافات وحفظها عند تشغيل البرنامج لأول مرة، أو إعادة اكتشافها في كل مرة يبدأ فيها البرنامج، أو استطلاعها بصورة متكرّرة أثناء التشغيل، مما يتيح اكتشاف إضافات جديدة مثبّتة بعد بدء البرنامج.</li>
</ol>
<p>لتوسيع برنامج باستعمال نظام إضافات Twisted، كل ما يلزم فعله هو إنشاء كائنات تطبّق واجهة <code>IPlugin</code> ووضعها في موقع معيّن يعرف نظام الإضافات أنّ يبحث فيه.</p>
<p>وبما أننا حوّلنا خادم الصدى بالفعل إلى تطبيق Twisted، فإن تحويله إلى إضافة Twisted أمر مباشر. إلى جانب وحدة <code>echo</code> السابقة، التي تضمّ تعريفَي البروتوكول <code>Echo</code> و<code>EchoFactory</code>، نضيف مجلدًا اسمه <code>twisted</code> يحتوي على مجلد فرعي اسمه <code>plugins</code> يحوي تعريف إضافة خادم الصدى. وستتيح لنا هذه الإضافة تشغيل خادم صدى وتحديد المنفذ المستعمل كوسائط لأداة <code>twistd</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> zope.interface <span class="hljs-keyword">import</span> implements

<span class="hljs-keyword">from</span> twisted.python <span class="hljs-keyword">import</span> usage
<span class="hljs-keyword">from</span> twisted.plugin <span class="hljs-keyword">import</span> IPlugin
<span class="hljs-keyword">from</span> twisted.application.service <span class="hljs-keyword">import</span> IServiceMaker
<span class="hljs-keyword">from</span> twisted.application <span class="hljs-keyword">import</span> internet

<span class="hljs-keyword">from</span> echo <span class="hljs-keyword">import</span> EchoFactory

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Options</span>(usage.Options):
    optParameters = [[<span class="hljs-string">&quot;port&quot;</span>, <span class="hljs-string">&quot;p&quot;</span>, <span class="hljs-number">8000</span>, <span class="hljs-string">&quot;The port number to listen on.&quot;</span>]]

<span class="hljs-keyword">class</span> <span class="hljs-title class_">EchoServiceMaker</span>(<span class="hljs-title class_ inherited__">object</span>):
    implements(IServiceMaker, IPlugin)
    tapname = <span class="hljs-string">&quot;echo&quot;</span>
    description = <span class="hljs-string">&quot;A TCP-based echo server.&quot;</span>
    options = Options

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">makeService</span>(<span class="hljs-params">self, options</span>):
        <span class="hljs-string">&quot;&quot;&quot;
        Construct a TCPServer from a factory defined in myproject.
        &quot;&quot;&quot;</span>
        <span class="hljs-keyword">return</span> internet.TCPServer(<span class="hljs-built_in">int</span>(options[<span class="hljs-string">&quot;port&quot;</span>]), EchoFactory())

serviceMaker = EchoServiceMaker()
</code></pre>
<p>سيظهر خادم الصدى الخاص بنا الآن بوصفه خيار خادم في مخرجات <code>twistd --help</code>، وتشغيل <code>twistd echo --port=1235</code> سيبدأ خادم صدى على المنفذ 1235.</p>
<p>يأتي Twisted مع نظام مصادقة قابل للتبديل للخوادم اسمه <code>twisted.cred</code>، ومن الاستعمالات الشائعة لنظام الإضافات إضافة نمط مصادقة إلى تطبيق. فيمكن استعمال <code>twisted.cred AuthOptionMixin</code> لإضافة دعم سطر الأوامر لمختلف أنواع المصادقة جاهزًا، أو لإضافة نوع جديد. فمثلًا يمكن إضافة مصادقة عبر قاعدة بيانات كلمات مرور محلية على Unix أو عبر خادم LDAP باستعمال نظام الإضافات.</p>
<p>تأتي <code>twistd</code> مع إضافات لكثير من بروتوكولات Twisted المدعومة، مما يحوّل تشغيل خادم إلى أمر واحد. وإليك بعض الأمثلة على خوادم <code>twistd</code> التي تأتي مع Twisted:</p>
<p>‏<code>twistd web --port 8080 --path .</code> تشغيل خادم HTTP على المنفذ 8080، يقدّم محتوى ثابتًا وديناميكيًا من مجلد العمل الحالي. ‏<code>twistd dns -p 5553 --hosts-file=hosts</code> تشغيل خادم DNS على المنفذ 5553، يحلّ النطاقات من ملف اسمه <code>hosts</code> بصيغة <code>/etc/hosts</code>. ‏<code>sudo twistd conch -p tcp:2222</code> تشغيل خادم ssh على المنفذ 2222. ويجب إعداد مفاتيح ssh بشكل منفصل. ‏<code>twistd mail -E -H localhost -d localhost=emails</code> تشغيل خادم ESMTP POP3 يقبل البريد الموجّه إلى localhost ويحفظه في المجلد <code>emails</code>.</p>
<p>يجعل <code>twistd</code> من السهل تشغيل خادم لاختبار العملاء، لكنه في الوقت نفسه شيفرة قابلة للتبديل وجاهزة للإنتاج.</p>
<p>وفي هذا الصدد نجحت آليات نشر تطبيقات Twisted عبر ملفات TAC والإضافات و<code>twistd</code>. غير أنه — وفق الروايات المتداولة — تنتهي معظم عمليات نشر Twisted الكبيرة إلى إعادة كتابة بعض أدوات الإدارة والمراقبة هذه؛ فالبنية لا توفّر لمديري الأنظمة ما يحتاجون إليه تمامًا. وهذا انعكاس لحقيقة أن Twisted لم تحظ تاريخيًا بمساهمة معمارية كبيرة من مديري الأنظمة—الأشخاص الذين هم خبراء في نشر التطبيقات وصيانتها.</p>
<p>ويكون من المفيد لـ Twisted أن تطلب بوتيرة أكبر ملاحظات المستخدمين المحترفين عند اتخاذ القرارات المعمارية المستقبلية في هذا المجال.</p>
<h2 id="213-retrospective-and-lessons-learned-نظرة-إلى-الوراء-والدروس-المستفادة"><bdi>21.3. Retrospective and Lessons Learned </bdi>(نظرة إلى الوراء والدروس المستفادة)</h2>
<p>احتفل Twisted مؤخرًا بعيده العاشر. ومنذ نشوئه، وبدافعه من مشهد الألعاب الشبكية في مطلع الألفية الثانية، بلغ في الغالبية العظمى من هدفه: أن يكون محرّك شبكات مدفوعًا بالأحداث وقابلًا للتوسّع وعابرًا للمنصّات. ويُستخدم Twisted في بيئات الإنتاج في شركات تراوح من Google وLucasfilm إلى Justin.TV ومنصة Launchpad للتعاون البرمجي. وتطبيقات الخوادم المبنية على Twisted هي جوهر تطبيقات مفتوحة المصدر كثيرة أخرى، منها BuildBot وBitTorrent وTahoe-LAFS.</p>
<p>لم يعرف Twisted تغييرات معمارية كبيرة منذ تطويره الأولي. كانت الإضافة الجوهرية الوحيدة هي <code>Deferred</code>، كما ناقشنا أعلاه، لإدارة النتائج المعلّقة وسلاسل الاستدعاءات الخاصة بها.</p>
<p>وكان هناك حذف مهمّ واحد، أثره يكاد يكون معدومًا في التنفيذ الحالي: Twisted Application Persistence.</p>
<h3 id="twisted-application-persistence-ثبات-تطبيقات-twisted"><bdi>Twisted Application Persistence </bdi>(ثبات تطبيقات Twisted)</h3>
<p>كان Twisted Application Persistence (TAP) طريقةً للاحتفاظ بإعداد التطبيق وحالته في ملف pickle. وكان تشغيل التطبيق باستعمال هذا المخطط عمليةً من خطوتين:</p>
<ol>
<li>إنشاء ملف pickle الذي يمثّل تطبيقًا، باستعمال أداة <code>mktap</code> التي لم تعد موجودة الآن.</li>
<li>استعمال <code>twistd</code> لـ<strong>unpickle (فكّ ترميز)</strong> التطبيق وتشغيله.</li>
</ol>
<p>استُلهِم هذا الإجراء من صور Smalltalk، ومن النفور من تكاثر لغات الإعداد الظاهرية ad hoc التي يصعب كتابة سكربتات لها، ومن الرغبة في التعبير عن تفاصيل الإعداد بلغة Python.</p>
<p>أدخلت ملفات TAP تعقيدًا غير مرغوب فيه على الفور. فكانت الأصناف تتغيّر في Twisted دون أن تتغيّر نسخ هذه الأصناف في ملف pickle. ومحاولة استعمال طرائق أو سمات الأصناف من نسخة أحدث من Twisted على الكائن المُرمَّز (<strong>pickled object</strong>) كانت تُسقط التطبيق. وقد أُدخل مفهوم «<strong>upgraders (مُحدِّثات الإصدار)</strong>» التي تُرقّي ملفات pickle إلى إصدارات واجهة برمجية جديدة، لكن اضطرّ حينها إلى صيانة مصفوفة من المحدِّثات وإصدارات pickle واختبارات وحدات تغطّي جميع مسارات الترقية الممكنة، وظلّ التعرّف الشامل على جميع تغييرات الواجهات صعبًا وعرضةً للأخطاء.</p>
<p>جرى التخلّي عن ملفات TAP وأدواتها المرتبطة، ثم حُذفت في النهاية من Twisted واستُبدلت بملفات TAC والإضافات. وأُعيد تفسير الاختصار TAP ليقصد Twisted Application Plugin، ولم يبقَ في Twisted اليوم سوى آثار ضئيلة لنظام pickle الفاشل.</p>
<p>كان الدرس المستفاد من انهيار ملفات TAP أن البيانات المحفوظة تحتاج، كي تبقى قابلة للصيانة بصورة معقولة، إلى <strong>schema (مخطّط)</strong> صريح. والأهمّ من ذلك، كان درسًا في إضافة التعقيد إلى مشروع: فعند التفكير في إدخال نظام جديد لحل مسألة ما، تأكّد من فهم تعقيد ذلك الحلّ واختباره جيدًا، ومن أن فوائده تستحقّ بوضوح التعقيد المضاف قبل أن تلتزم المشروع به.</p>
<h3 id="web2-درس-في-إعادة-الكتابة">web2: درسٌ في إعادة الكتابة</h3>
<p>رغم أنه لم يكن قرارًا معماريًا في المقام الأول، فإن قرار إدارة مشروع بإعادة كتابة تنفيذ Twisted Web كانت له نتائج بعيدة المدى على صورة Twisted وعلى قدرة المشرفين على إدخال تحسينات معمارية على أجزاء أخرى من قاعدة الشيفرة، ويستحقّ نقاشًا موجزًا.</p>
<p>في منتصف الألفية الثانية، قرّر مطوّرو Twisted إجراء إعادة كتابة كاملة لواجهات <code>twisted.web</code> بوصفها مشروعًا منفصلًا داخل قاعدة شيفرة Twisted باسم <code>web2</code>. وكان <code>web2</code> سيضمّ تحسينات عديدة على <code>twisted.web</code>، منها الدعم الكامل لـ HTTP 1.1 وواجهة برمجية لتدفّق البيانات.</p>
<p>وُسِم <code>web2</code> بأنه تجريبي، لكنه انتهى إلى أن استُعمل في مشاريع كبرى رغم ذلك، بل صدر عن غير قصد وحُزِّم من قِبل Debian. وواصل التطوير في <code>web</code> و<code>web2</code> بصورة متزامنة طوال سنوات، وظلّ المستخدمون الجدد محبطين على الدوام من وجود المشروعين جنبًا إلى جنب، ومن غياب رسالة واضحة عن المشروع الذي ينبغي استعماله. ولم يحدث أبدًا الانتقال إلى <code>web2</code>، وفي عام 2011 حُذف <code>web2</code> في النهاية من قاعدة الشيفرة والموقع. وبعض تحسينات <code>web2</code> يجري نقلها ببطء إلى <code>web</code>.</p>
<p>إلى حدٍّ ما بسبب <code>web2</code>، كسب Twisted سمعةً بأنه صعب التصفّح ومربك البنية أمام الـ <strong>newcomers (الوافدين الجدد)</strong>. وبعد سنوات، لا يزال مجتمع Twisted يعمل بجدّ لمقاومة هذه الصورة.</p>
<p>كان الدرس المستفاد من <code>web2</code> أن إعادة كتابة مشروع من الصفر فكرة سيّئة في أغلب الأحيان، لكن إن كان لا بدّ من ذلك فارحرص على أن يفهم مجتمّع المطوّرين الخطة بعيدة المدى، وأن يكون أمام مجتمّع المستخدمين خيار تنفيذي واحد واضح يستعملونه أثناء إعادة الكتابة.</p>
<p>لو استطاع Twisted أن يعود إلى الصفر وينفّذ <code>web2</code> مرّة أخرى، لفعل المطوّرون سلسلةً من التغييرات المتوافقة مع الإصدارات السابقة (<strong>backwards-compatible changes</strong>) وإجراءات الإهمال (<strong>deprecations</strong>) على <code>twisted.web</code> بدلًا من إعادة الكتابة.</p>
<h3 id="keeping-up-with-the-internet-مواكبة-الإنترنت"><bdi>Keeping Up with the Internet </bdi>(مواكبة الإنترنت)</h3>
<p>لا تزال طريقة استعمالنا للإنترنت تتطوّر باستمرار. والقرار بتنفيذ مجموعة من البروتوكولات في البرمجية الأساسية يكلّف Twisted الاحتفاظ بشيفرة لكل تلك البروتوكولات. وعلى التطبيقات أن تتطوّر مع تغيّر المعايير ومع تبنّي بروتوكولات جديدة، مع الحفاظ على سياسة صارمة للتوافق مع الإصدارات السابقة.</p>
<p>‏Twisted مشروع يقوده المتطوّعون متطوعًا في المقام الأول، والعامل المحدود للتطوير ليس حماس المجتمع بل وقت المتطوّعين. فمثلًا صدرت RFC 2616 التي تعرّف HTTP 1.1 عام 1999، وبدأ العمل على إضافة دعم HTTP 1.1 إلى تطبيقات بروتوكول HTTP في Twisted عام 2005، واكتمل العمل عام 2009. أمّا الدعم لـ IPv6، المعرَّف في RFC 2460 الصادرة عام 1998، فقد كان قيد التنفيذ وغير مدمج حتى عام 2011.</p>
<p>لا بدّ للتطبيقات أيضًا من أن تتطوّر تبعًا لتغيّر الواجهات التي توفّرها أنظمة التشغيل المدعومة. فمثلًا أُضيفت آلية إشعار الأحداث <code>epoll</code> إلى لينكس 2.5.44 عام 2002، ونما في Twisted مفاعل قائم على <code>epoll</code> للاستفادة من هذه الواجهة البرمجية الجديدة. وفي عام 2007، أصدرت Apple نظام OS 10.5 Leopard بتنفيذ لـ <code>poll</code> لا يدعم الأجهزة، وكان سلوكه معطوبًا إلى حدّ جعل Apple لا تكشف <code>select.poll</code> في نسختها من Python. وقد اضطرّ Twisted منذ ذلك الحين إلى <a href="http://twistedmatrix.com/trac/ticket/4173">التحايل على هذه المسألة</a> وتوثيقها للمستخدمين.</p>
<p>أحيانًا لا يواكب Twisted تطوّر مشهد الشبكات المتغيّر، فتُنقل التحسينات إلى مكتبات خارج البرمجية الأساسية. فمثلًا بقي <a href="https://github.com/ralphm/wokkel">مشروع Wokkel</a>، وهو مجموعة من التحسينات على دعم Jabber/XMPP في Twisted، مشروعًا مستقلًّا ينتظر الدمج سنوات دون مسؤول يقود عملية الدمج. وحاولوا إضافة WebSockets إلى Twisted عندما بدأت المتصفّحات تتبنّى دعم البروتوكول الجديد عام 2009، لكن التطوير انتقل إلى مشاريع خارجية بعد قرار عدم تضمين البروتوكول حتى ينتقل من مسوّدة IETF إلى معيار.</p>
<p>ومع ذلك كلّه، فإن تكاثر المكتبات والإضافات شهادةٌ على مرونة Twisted وقابليته للتوسّع. فسياسة الـ <strong>test-driven development (التطوير القائم على الاختبارات)</strong> المرافقة، ومعايير التوثيق والترميز، تساعد المشروع على تجنّب الـ <strong>regressions (الانحدارات)</strong> والحفاظ على التوافق مع الإصدارات السابقة، مع ضخامة البروتوكولات والمنصّات المدعومة. وهو مشروع ناضج ومستقرّ ما يزال يتمتّع بتطوّره وباعتماده النشيط.</p>
<p>يتطلّع Twisted إلى أن يكون محرّك إنترنتك لعشر سنوات أخرى.</p>
`,p={book:s,chapter:e,chapterTitle:n,slug:t,title:o,headings:a,html:c};export{s as book,e as chapter,n as chapterTitle,p as default,a as headings,c as html,t as slug,o as title};
