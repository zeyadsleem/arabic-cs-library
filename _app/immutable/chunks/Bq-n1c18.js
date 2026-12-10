const n="ostep",e="threads-monitors",o="المراقبات (مهجورة)",t="index",i="Monitors (Deprecated) (المراقبات، مهجورة)",p=[{depth:2,id:"d",text:"D"},{depth:2,id:"d1-why-bother-with-monitors-لماذا-نتكلف-عناء-المراقبات",text:"D.1 Why Bother with Monitors? (لماذا نتكلّف عناء المراقبات؟)"},{depth:2,id:"d2-do-we-get-more-than-automatic-locking-هل-نحصل-على-أكثر-من-القفل-التلقائي",text:"D.2 Do We Get More Than Automatic Locking? (هل نحصل على أكثر من القفل التلقائي؟)"},{depth:2,id:"d3-where-theory-meets-practice-حيث-تلتقي-النظرية-بالممارسة",text:"D.3 Where Theory Meets Practice (حيث تلتقي النظرية بالممارسة)"},{depth:2,id:"d4-oh-oh-a-race-أوه-ثمة-حالة-تسابق",text:"D.4 Oh Oh, A Race (أوه، ثمة حالة تسابق)"},{depth:2,id:"d5-peeking-under-the-hood-a-bit-نظرة-خاطفة-تحت-الغطاء-قليلا",text:"D.5 Peeking Under The Hood A Bit (نظرة خاطفة تحت الغطاء قليلًا)"},{depth:2,id:"d6-other-uses-of-monitors-استخدامات-أخرى-للمراقبات",text:"D.6 Other Uses Of Monitors (استخدامات أخرى للمراقبات)"},{depth:2,id:"d7-using-monitors-to-implement-semaphores-استخدام-المراقبات-لتنفيذ-السيمافورات",text:"D.7 Using Monitors To Implement Semaphores (استخدام المراقبات لتنفيذ السيمافورات)"},{depth:2,id:"d8-monitors-in-the-real-world-المراقبات-في-العالم-الواقعي",text:"D.8 Monitors in the Real World (المراقبات في العالم الواقعي)"},{depth:2,id:"a-c-monitor-of-sorts-مراقب-c-من-نوع-ما",text:"A C++ Monitor of Sorts (مراقب C++ من نوع ما)"},{depth:2,id:"a-java-monitor-مراقبة-في-java",text:"A Java Monitor (مراقبة في Java)"},{depth:2,id:"java-and-the-single-condition-variable-java-والمتغيرة-الشرطية-الواحدة",text:"Java and the Single Condition Variable (Java والمتغيّرة الشرطية الواحدة)"},{depth:2,id:"d9-summary-الخلاصة",text:"D.9 Summary (الخلاصة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h1><bdi>Monitors (Deprecated) </bdi>(المراقبات، مهجورة)</h1>
<h2 id="d">D</h2>
<p>في الوقت الذي كانت فيه الـ <strong>concurrent programming (البرمجة المتزامنة)</strong> تتحوّل إلى أمر ذي شأن، كانت الـ <strong>object-oriented programming (البرمجة كائنية التوجّه)</strong> أيضًا تكتسب أرضًا. ولم يكن مفاجئًا أن يبدأ الناس في التفكير في سُبل دمج الـ <strong>synchronization (المزامنة)</strong> في بيئة برمجة أكثر تنظيمًا.</p>
<p>ومن المقاربات التي برزت في هذا الشأن الـ <strong>monitor (المراقب)</strong>. وقد وصفه بير برنك هانسن [BH73] أول مرة، ثم هذّبه توني هور [H74] لاحقًا، والفكرة التي يقوم عليها المراقب بسيطة إلى حد بعيد. لننظر إلى المراقب التخيّلي التالي المكتوب بصيغة C++:</p>
<p>monitor class account { private:</p>
<p>int balance = 0;</p>
<p>public:</p>
<p>void deposit(int amount) { balance = balance + amount; } void withdraw(int amount) { balance = balance - amount; } };</p>
<p>الشكل D.1: صنف مراقب تخيّلي</p>
<p>ملاحظة: هذا صنف «تخيّلي» لأن C++ لا تدعم المراقبات، ومن ثمّ فالكلمة المفتاحية monitor غير موجودة فيها. غير أن Java تدعم المراقبات بما يُسمّى الطرائق المتزامنة (synchronized methods). وسنفحص أدناه كيف نصوغ شيئًا شبيهًا جدًا بالمراقب في C/C++، وكيف نستخدم الطرائق المتزامنة في Java.</p>
<p>في هذا المثال، قد تلاحظ أن لدينا صديقنا القديم account وبعض الروتينات لإيداع مبلغ في الرصيد وسحبه منه. وقد تلاحظ أيضًا أن هذه أقسام حرجة (critical sections)؛ فإن استدعتها عدة خيوط على نحو متزامن، وقعت حالة تسابق (race condition) واحتمل الحصول على نتيجة غير صحيحة.</p>
<p>غير أنك لا تقع في مشكلة داخل صنف المراقب، لأن المراقب يضمن ألّا يكون نشطًا داخله إلا خيط واحد في المرة الواحدة. ومن ثمّ فمثالنا أعلاه قطعة الـ <strong>code (الشيفرة)</strong> آمنة وسليمة تمامًا؛ فيمكن لعدة خيوط أن تستدعي deposit() أو withdraw() وهي تعلم أن الاستبعاد المتبادل (mutual exclusion) محفوظ.</p>
<p>فكيف يفعل المراقب ذلك؟ ببساطة: بقفل. فحين يحاول خيط استدعاء روتين من روتينات المراقب، فإنه يحاول ضمنًا الحصول على قفل المراقب. فإن نجح، أمكنه الدخول إلى الروتين وتنفيذ الـ code الطريقة. وإن لم ينجح، تعطّل إلى أن ينتهي الخيط الموجود داخل المراقب مما يفعله. ومن ثمّ، لو كتبنا صنفًا في C++ على النحو التالي، لأنجز الهدف نفسه بالضبط الذي ينجزه صنف المراقب أعلاه:</p>
<p>class account { private:</p>
<p>int balance = 0; pthread_mutex_t monitor;</p>
<p>public:</p>
<p>void deposit(int amount) { pthread_mutex_lock(&amp;monitor); balance = balance + amount; pthread_mutex_unlock(&amp;monitor); } void withdraw(int amount) { pthread_mutex_lock(&amp;monitor); balance = balance - amount; pthread_mutex_unlock(&amp;monitor); };</p>
<p>الشكل D.2: صنف C++ يتصرّف كمراقب</p>
<p>ومن ثمّ، كما ترى من هذا المثال، لا يفعل المراقب الكثير لك تلقائيًا. فهو في الأساس يحصل على قفل ويطلقه فحسب. وبذلك نحقّق ما يطلبه المراقب: ألّا يكون نشطًا داخل deposit() أو withdraw() إلا خيط واحد، على النحو المرغوب.</p>
<h2 id="d1-why-bother-with-monitors-لماذا-نتكلف-عناء-المراقبات"><bdi>D.1 Why Bother with Monitors? </bdi>(لماذا نتكلّف عناء المراقبات؟)</h2>
<p>قد تتساءل لماذا اختُرعت المراقبات أصلًا بدلًا من الاكتفاء بالأقفال الصريحة. في ذلك الوقت، كانت البرمجة كائنية التوجّه قد بدأت تنتشر للتو. ومن ثمّ كانت الفكرة هي مزج بعض المفاهيم الأساسية في البرمجة المتزامنة مع بعض المقاربات الأساسية للتوجّه الكائني مزجًا أنيقًا. لا أكثر من ذلك.</p>
<h2 id="d2-do-we-get-more-than-automatic-locking-هل-نحصل-على-أكثر-من-القفل-التلقائي"><bdi>D.2 Do We Get More Than Automatic Locking? </bdi>(هل نحصل على أكثر من القفل التلقائي؟)</h2>
<p>monitor class BoundedBuffer { private:</p>
<p>int buffer[MAX]; int fill, use; int fullEntries = 0; cond_t empty; cond_t full;</p>
<p>public:</p>
<p>void produce(int element) { if (fullEntries == MAX) // line P0 wait(&amp;empty); // line P1 buffer[fill] = element; // line P2 fill = (fill + 1) % MAX; // line P3 fullEntries++; // line P4 signal(&amp;full); // line P5 }</p>
<p>int consume() { if (fullEntries == 0) // line C0 wait(&amp;full); // line C1 int tmp = buffer[use]; // line C2 use = (use + 1) % MAX; // line C3 fullEntries--; // line C4 signal(&amp;empty); // line C5 return tmp; // line C6 } }</p>
<p>الشكل D.3: المنتج/المستهلك بالمراقبات ودلالات هور</p>
<p>نعود إلى صلب الموضوع. كما نعلم من مناقشتنا للسيمافورات، لا تكفي الأقفال وحدها تمامًا؛ فمثلًا، لتنفيذ حل المنتج/المستهلك، استخدمنا سابقًا سيمافورات لإنامة الخيوط عند انتظار تغيّر شرط ما (كمنتج ينتظر إفراغ مخزن مؤقت)، ولإيقاظ خيط عند تغيّر شرط معيّن (كمستهلك يشير إلى أنه أفرغ مخزنًا مؤقتًا فعلًا).</p>
<p>وتدعم المراقبات هذه الوظيفة عبر بناء صريح يُعرف بالـ <strong>condition variable (متغيّرات الشرط)</strong>. لننظر إلى حل المنتج/المستهلك، المكتوب هنا بالمراقبات والمتغيّرات الشرطية.</p>
<p>في صنف المراقب هذا روتينان، هما produce() وconsume(). فخيط المنتج يستدعي produce() مرارًا ليضع بيانات في المخزن المؤقت المحدود، بينما يستدعي المستهلك consume() مرارًا. والمثال إعادة صياغة حديثة لحل هور [H74].</p>
<p>ينبغي أن تلاحظ بعض أوجه الشبه بين هذه الـ code والحل القائم على السيمافورات في الملاحظة السابقة. وأحد الفروق الكبرى هو كيفية وجوب استخدام المتغيّرات الشرطية جنبًا إلى جنب مع متغيّرة حالة صريحة؛ في هذه الحالة، يحدّد العدد الصحيح fullEntries ما إذا كان على المنتج أو المستهلك أن ينتظر، بحسب حالته. أما السيمافورات، في المقابل، فلها قيمة عددية داخلية تؤدّي الغرض نفسه. ومن ثمّ يجب أن تُقرن المتغيّرات الشرطية بنوع من قيمة حالة خارجية لتحقيق الغاية نفسها.</p>
<p>غير أن أهم جانب في هذه الـ code هو استخدام المتغيّرتين الشرطيتين empty وfull، ونداءي wait() وsignal() اللذين يستخدمانهما. وهاتان العمليتان تفعلان بالضبط ما قد تتوقعه: wait() تعطّل الخيط المستدعي على شرط معيّن؛ وsignal() توقظ خيطًا واحدًا منتظرًا على ذلك الشرط.</p>
<p>غير أن في كيفية عمل هذين النداءين بعض الدقائق؛ وفهم دلالات هذه النداءات مهم إلى حدّ حاسم لفهم سبب عمل هذه الـ code. ففيما يسمّيه باحثو أنظمة التشغيل الـ <strong>Hoare semantics (دلالات هور)</strong> — وهو اسم مؤسف نوعًا ما، نعم — توقظ signal() فورًا خيطًا واحدًا منتظرًا وتشغّله؛ ومن ثمّ يُنقل قفل المراقب، الذي يحمله الخيط العامل ضمنًا، فورًا إلى الخيط الموقظ، الذي يعمل عندئذٍ إلى أن يتعطّل أو يخرج من المراقب. ولاحظ أنه قد يكون هناك أكثر من خيط منتظر؛ فـsignal() لا توقظ إلا خيطًا واحدًا وتشغّله، أما الآخرون فعليهم انتظار إشارة لاحقة.</p>
<p>يزيدنا مثال بسيط فهمًا لهذه الـ code. تخيّل وجود خيطين، أحدهما منتج والآخر مستهلك. يعمل المستهلك أولًا، ويستدعي consume()، ليجد أن fullEntries = 0 (C0)، إذ لا شيء في المخزن بعد. فيستدعي wait(&amp;full) (C1)، وينتظر امتلاء المخزن. ثم يعمل المنتج، فيجد أنه ليس عليه أن ينتظر (P0)، ويضع عنصرًا في المخزن (P2)، ويزيد الفهرس fill (P3) وعدّاد fullEntries (P4)، ويستدعي signal(&amp;full) (P5). وفي دلالات هور لا يواصل المنتج عمله بعد الإشارة؛ بل تنقل الإشارة السيطرة فورًا إلى المستهلك المنتظر، الذي يعود من wait() (C1) ويستهلك فورًا العنصر الذي أنتجه المنتج (C2) وهكذا. ولن يعمل المنتج مرة أخرى ويعود من روتين produce() إلا بعد أن يعود المستهلك.</p>
<h2 id="d3-where-theory-meets-practice-حيث-تلتقي-النظرية-بالممارسة"><bdi>D.3 Where Theory Meets Practice </bdi>(حيث تلتقي النظرية بالممارسة)</h2>
<p>كان توني هور، الذي كتب الحل أعلاه واستنبط الدلالات الدقيقة لـsignal() وwait()، رجل نظرية. ومن الواضح أنه ذكي أيضًا؛ فقد استنبط <strong>algorithm (الخوارزمية)</strong> الترتيب السريع (quicksort) في النهاية [H61]. غير أن دلالات الإشارة والانتظار، كما تبيّن، لم تكن مثالية لتنفيذ حقيقي. وكما يقول المثل القديم: من حيث النظرية لا فرق بين النظرية والممارسة، لكن من حيث الممارسة ثمة فرق.</p>
<p>«...الممارسة، لكن في الممارسة ثمة فرق». وبالطبع لا يخبرك بذلك إلا الممارسون؛ أما رجل النظرية فيستطيع بلا شك أن يبرهن على أنه غير صحيح.</p>
<blockquote>
<p><strong>Old Saying: Theory vs. Practice (مثل قديم: النظرية مقابل الممارسة)</strong></p>
<p>يقول المثل القديم: «من حيث النظرية، لا فرق بين النظرية و</p>
</blockquote>
<p>وبعد بضع سنوات، كان بتلر لامبسون وديفيد ريدل من Xerox PARC يبنون لغة متزامنة تُعرف باسم Mesa، فقرّرا استخدام المراقبات بدائيةً أساسية للـ <strong>concurrency (التزامن)</strong> [LR80]. وكانا باحثين معروفين في الأنظمة، وسرعان ما وجدا أن دلالات هور، مع أنها أكثر ملاءمة للبراهين، صعبة التحقيق في نظام حقيقي (ثمة أسباب كثيرة لذلك، وربما أكثر من أن نستعرضها هنا).</p>
<p>وتحديدًا، لبناء تنفيذ عامل للمراقبات، قرّر لامبسون وريدل تغيير معنى signal() تغييرًا دقيقًا لكنه حاسم. فصار روتين signal() يُعدّ مجرّد تلميح [L83]؛ فهو ينقل خيطًا منتظرًا واحدًا من حالة التعطيل إلى حالة القابلية للتشغيل، لكنه لا يشغّله فورًا. بل يحتفظ الخيط المشير بالسيطرة إلى أن يخرج من المراقب ويُزال من الـ <strong>scheduler (المجدول)</strong>.</p>
<h2 id="d4-oh-oh-a-race-أوه-ثمة-حالة-تسابق"><bdi>D.4 Oh Oh, A Race </bdi>(أوه، ثمة حالة تسابق)</h2>
<p>في ضوء الـ <strong>Mesa semantics (دلالات Mesa)</strong> الجديدة هذه، لنعد إلى فحص الـ code أعلاه. تخيّل مرة أخرى مستهلكًا (المستهلك 1) يدخل المراقب فيجد المخزن فارغًا، ومن ثمّ ينتظر (C1). الآن يأتي المنتج ويملأ المخزن ويشير إلى أن مخزنًا قد امتلأ، فينقل المستهلك المنتظر من حالة التعطيل على المتغيّرة الشرطية full إلى حالة الجاهزية. ويواصل المنتج عمله لبعض الوقت، ثم يتنازل عن الـ <strong>CPU (المعالج)</strong> في النهاية.</p>
<p>لكن يا هاوستن، لدينا مشكلة. هل تراها؟ تخيّل أن مستهلكًا آخر (المستهلك 2) يستدعي الآن روتين consume()؛ سيجد مخزنًا ممتلئًا، فيستهلكه ويعود، ضابطًا fullEntries على 0 في أثناء ذلك. هل ترى المشكلة بعد؟ حسنًا، ها هي ذي. صديقنا القديم المستهلك 1 يعمل أخيرًا الآن، ويعود من wait() وهو يتوقع أن المخزن ممتلئ (C1...)؛ لكن هذا لم يعد صحيحًا للأسف، فقد تسلّل المستهلك 2 واستهلك المخزن قبل أن تسنح للمستهلك 1 فرصة استهلاكه. ومن ثمّ لا تعمل الـ code، لأنه في الفترة بين signal() من المنتج والعودة من wait() لدى المستهلك 1 تغيّر الشرط. ويوضّح هذا الخط الزمني المشكلة:</p>
<p>Producer Consumer1 Consumer2 C0 (fullEnt=0)</p>
<p>C1 (Con1: blocked) P0 (fullEnt=0) P2 P3 P4 (fullEnt=1) P5 (Con1: ready)</p>
<p>C0 (fullEnt=1)</p>
<p>C2 C3 C4 (fullEnt=0)</p>
<p>C5 C6 C2 (using a buffer, fullEnt=0!)</p>
<p>الشكل D.4: لماذا لا تعمل الـ code مع دلالات هور</p>
<p>public:</p>
<p>void produce(int element) { while (fullEntries == MAX) // line P0 (CHANGED IF-&gt;WHILE)</p>
<p>wait(&amp;empty); // line P1 buffer[fill] = element; // line P2 fill = (fill + 1) % MAX; // line P3 fullEntries++; // line P4 signal(&amp;full); // line P5 }</p>
<p>int consume() { while (fullEntries == 0) // line C0 (CHANGED IF-&gt;WHILE)</p>
<p>wait(&amp;full); // line C1 int tmp = buffer[use]; // line C2 use = (use + 1) % MAX; // line C3 fullEntries--; // line C4 signal(&amp;empty); // line C5 return tmp; // line C6 } }</p>
<p>الشكل D.5: المنتج/المستهلك بالمراقبات ودلالات Mesa</p>
<p>لم يكن الأمر صعبًا في النهاية. وبسبب سهولة هذا التنفيذ، فكل نظام تقريبًا اليوم يستخدم متغيّرات شرطية مع الإشارة والانتظار يستخدم دلالات Mesa. ومن ثمّ، إن لم تتذكّر شيئًا آخر على الإطلاق من هذا الدرس، فتذكّر فقط: أعد دائمًا فحص الشرط بعد أن تُوقَظ! وبعبارة أبسط: استخدم حلقات while لا عبارات if عند فحص الشروط. ولاحظ أن هذا صحيح دائمًا، حتى لو كنت تجري على نظام بدلالات هور بطريقة ما؛ في</p>
<blockquote>
<p>t | Con1 Con2 Prod | Mon | Empty | Full | FE | Comment</p>
<hr>
</blockquote>
<p>الشكل D.6: تتبّع الـ <strong>queues (الطوابير)</strong> في أثناء تشغيل منتج/مستهلك</p>
<p>تلك الحالة، لن تفعل سوى إعادة اختبار الشرط مرة إضافية دون حاجة.</p>
<h2 id="d5-peeking-under-the-hood-a-bit-نظرة-خاطفة-تحت-الغطاء-قليلا"><bdi>D.5 Peeking Under The Hood A Bit </bdi>(نظرة خاطفة تحت الغطاء قليلًا)</h2>
<p>لفهم سبب سهولة تنفيذ دلالات Mesa على نحو أفضل قليلًا، لنفهم المزيد عن تنفيذ مراقبات Mesa. يصف لامبسون وريدل في عملهما [LR80] ثلاثة أنواع مختلفة من الـ queues التي يمكن أن يكون الخيط جزءًا من أحدها في وقت معيّن: <strong>queue (الطابور)</strong> الجاهزية، و queue قفل المراقب، و queue المتغيّرة الشرطية. ولاحظ أن الـ <strong>program (البرنامج)</strong> قد يحتوي عدة أصناف مراقبات وعدة نسخ من المتغيّرات الشرطية؛ فثمة queue لكل نسخة من تلك العناصر.</p>
<p>وبوجود مراقب واحد لمخزن مؤقت محدود، يصبح لدينا أربعة queues للنظر فيها: queue الجاهزية، و queue مراقب واحد، وطابورا متغيّرتين شرطيتين (واحد للشرط full وآخر للشرط empty). ولنفهم على نحو أفضل كيف تدير مكتبة خيوط هذه الـ queues، سنُظهر كيف ينتقل خيط عبر هذه الـ queues في مثال المنتج/المستهلك.</p>
<p>في هذا المثال، نمضي في حالة قد يُوقَظ فيها مستهلك لكنه يجد أنه لا يوجد ما يستهلكه. لننظر إلى الخط الزمني التالي. على اليسار مستهلكان (Con1 وCon2) ومنتج (Prod) والسطر من الـ code الذي ينفّذه كل منهم؛ وعلى اليمين حالة كل من الـ queues الأربعة التي نتتبّعها في هذا المثال: queue جاهزية الـ <strong>processes (العمليات)</strong> القابلة للتشغيل، و queue قفل المراقب المسمّى Monitor، وطابورا المتغيّرتين الشرطيتين empty وfull. ونتتبّع أيضًا الزمن (t)، والخيط العامل (بأقواس مربعة حول الخيط العامل في queue الجاهزية)، وقيمة fullEntries (FE).</p>
<p>كما ترى من الخط الزمني، يتسلّل المستهلك 2 (Con2) ويستهلك البيانات المتاحة (t=9..14) قبل المستهلك 1 (Con1)، الذي كان</p>
<p>monitor class allocator { int available; // how much memory is available?</p>
<p>cond_t c;</p>
<p>void *allocate(int size) { while (size &gt; available)</p>
<p>wait(&amp;c); available -= size; // and then do whatever the allocator should do // and return a chunk of memory }</p>
<p>void free(void *pointer, int size) { // free up some memory available += size; signal(&amp;c); } };</p>
<p>الشكل D.7: مخصّص الـ <strong>memory (الذاكرة)</strong> بسيط</p>
<p>منتظرًا على الشرط full حتى يُشار إليه (منذ t=1)، تسنح له فرصة ذلك. غير أن Con1 يُوقَظ فعلًا بإشارة المنتج (t=7)، فيعمل مرة أخرى مع أن المخزن فارغ بحلول ذلك الوقت. ولو لم يعد Con1 فحص متغيّرة الحالة fullEntries (t=16)، لكان حاول خطأً استهلاك بيانات حين لا توجد بيانات تُستهلك. ومن ثمّ، فهذا التنفيذ الطبيعي هو بالضبط ما يقودنا إلى دلالات Mesa (لا دلالات هور).</p>
<h2 id="d6-other-uses-of-monitors-استخدامات-أخرى-للمراقبات"><bdi>D.6 Other Uses Of Monitors </bdi>(استخدامات أخرى للمراقبات)</h2>
<p>يشير لامبسون وريدل أيضًا في ورقتهما عن Mesa إلى بضعة مواضع يُحتاج فيها إلى نوع مختلف من الإشارة. فمثلًا، لننظر إلى مخصّص الـ memory التالي (الشكل D.7).</p>
<p>تُرك كثير من التفاصيل خارج هذا المثال، لنركّز على شروط الإيقاظ والإشارة. وتبيّن أن الـ code signal/wait أعلاه لا تعمل تمامًا؛ هل ترى السبب؟</p>
<p>تخيّل أن خيطين يستدعيان allocate. يستدعي الأول allocate(20) ويستدعي الثاني allocate(10). لا توجد الـ memory متاحة، فيستدعي الخيطان wait() ويتعطّلان. وبعد مدة، يأتي خيط آخر ويستدعي free(p, 15)، فيحرّر بذلك 15 بايت من الـ memory. ثم يشير إلى أنه فعل ذلك. لكنه للأسف يوقظ الخيط المنتظر لـ20 بايت؛ فيعيد ذلك الخيط فحص الشرط، ويجد أن 15 بايت فقط متاحة، فيستدعي wait() مرة أخرى. أما الخيط الذي كان يمكن أن يستفيد من تحرير 15 بايت، أي الخيط الذي استدعى allocate(10)، فلا يُوقَظ.</p>
<p>يقترح لامبسون وريدل حلًا بسيطًا لهذه المشكلة. فبدلًا من signal() التي توقظ خيطًا منتظرًا واحدًا، يستعملان الـ <strong>broadcast() (البثّ)</strong> التي توقظ جميع الخيوط المنتظرة. ومن ثمّ تُوقَظ جميع الخيوط</p>
<p>monitor class Semaphore { int s; // value of the semaphore Semaphore(int value) { s = value; } void wait() { while (s &lt;= 0)</p>
<p>wait(); s--; } void post() { s++; signal(); } };</p>
<p>الشكل D.8: تنفيذ سيمافور بالمراقبات</p>
<p>وفي المثال أعلاه، سيجد الخيط المنتظر لـ10 بايت 15 بايت متاحة، وينجح في تخصيصه.</p>
<p>في دلالات Mesa، يكون استخدام broadcast() صحيحًا دائمًا، لأن على جميع الخيوط أن تعيد فحص الشرط المعني عند الإيقاظ على أي حال. غير أنه قد يمثّل مشكلة الـ <strong>performance (الأداء)</strong>، ومن ثمّ ينبغي ألّا يُستخدم إلا عند الحاجة. في هذا المثال، قد توقظ broadcast() مئات الخيوط المنتظرة، فلا ينجح في المواصلة إلا واحد، بينما يتعطّل الباقون فورًا من جديد؛ وهذه المشكلة، المعروفة أحيانًا بالـ <strong>thundering herd (القطيع الهادر)</strong>، مكلفة بسبب كل تبديلات السياق الإضافية التي تحدث.</p>
<h2 id="d7-using-monitors-to-implement-semaphores-استخدام-المراقبات-لتنفيذ-السيمافورات"><bdi>D.7 Using Monitors To Implement Semaphores </bdi>(استخدام المراقبات لتنفيذ السيمافورات)</h2>
<p>يمكنك على الأرجح أن ترى أوجه شبه كثيرة بين المراقبات والسيمافورات. وليس مفاجئًا أن تستطيع استخدام أحدهما لتنفيذ الآخر. وهنا نُظهر كيف يمكنك تنفيذ صنف سيمافور باستخدام مراقب (الشكل D.8).</p>
<p>كما ترى، تنتظر wait() ببساطة أن تصبح قيمة السيمافور أكبر من 0، ثم تنقص قيمته، بينما تزيد post() القيمة وتوقظ خيطًا منتظرًا واحدًا (إن وُجد). الأمر بهذه البساطة.</p>
<p>لاستخدام هذا الصنف سيمافورًا ثنائيًا (أي قفلًا)، ما عليك إلا تهيئة السيمافور على 1، ثم وضع أزواج wait()/post() حول الأقسام الحرجة. وبذلك نكون قد أظهرنا أن المراقبات يمكن استخدامها لتنفيذ السيمافورات.</p>
<h2 id="d8-monitors-in-the-real-world-المراقبات-في-العالم-الواقعي"><bdi>D.8 Monitors in the Real World </bdi>(المراقبات في العالم الواقعي)</h2>
<p>class BoundedBuffer { private: int buffer[MAX]; int fill, use; int fullEntries; pthread_mutex_t monitor; // monitor lock pthread_cond_t empty; pthread_cond_t full;</p>
<p>public: BoundedBuffer() { use = fill = fullEntries = 0; } void produce(int element) { pthread_mutex_lock(&amp;monitor); while (fullEntries == MAX)</p>
<p>pthread_cond_wait(&amp;empty, &amp;monitor); buffer[fill] = element; fill = (fill + 1) % MAX; fullEntries++; pthread_cond_signal(&amp;full); pthread_mutex_unlock(&amp;monitor); }</p>
<p>int consume() { pthread_mutex_lock(&amp;monitor); while (fullEntries == 0)</p>
<p>pthread_cond_wait(&amp;full, &amp;monitor); int tmp = buffer[use]; use = (use + 1) % MAX; fullEntries--; pthread_cond_signal(&amp;empty); pthread_mutex_unlock(&amp;monitor); return tmp; } }</p>
<p>الشكل D.9: منتج/مستهلك في C++ بـ«مراقب»</p>
<p>ذكرنا أعلاه أننا كنا نستخدم مراقبات «تخيّلية»؛ فـC++ لا تعرف هذا المفهوم. ونُظهر الآن كيف نصوغ صنفًا في C++ شبيهًا بالمراقب، وكيف تستخدم Java الطرائق المتزامنة لتحقيق غاية مشابهة.</p>
<h2 id="a-c-monitor-of-sorts-مراقب-c-من-نوع-ما"><bdi>A C++ Monitor of Sorts </bdi>(مراقب C++ من نوع ما)</h2>
<p>هذه الـ code المنتج/المستهلك مكتوبة بـC++ مع أقفال ومتغيّرات شرطية (الشكل D.9). وترى في مثال الـ code هذا أن الفرق قليل بين الـ code المراقب التخيّلي وصنف C++ العامل الذي لدينا أعلاه. وبالطبع، أحد الفروق الواضحة هو الاستخدام الصريح لقفل باسم monitor. وأدقّ من ذلك هو التحوّل إلى نداءي POSIX القياسيين pthread cond signal() وpthread cond wait(). وتحديدًا، لاحظ أن المرء يمرّر أيضًا عند استدعاء pthread cond wait() القفل المحمول وقت الانتظار. فالقفل مطلوب داخل pthread cond wait() لأنه يجب إطلاقه حين يُنام هذا الخيط وإعادة الحصول عليه قبل أن يعود إلى المستدعي (السلوك نفسه كما داخل المراقب، لكن مع أقفال صريحة هذه المرة).</p>
<h2 id="a-java-monitor-مراقبة-في-java"><bdi>A Java Monitor </bdi>(مراقبة في Java)</h2>
<p>ومن المثير للاهتمام أن مصمّمي Java قرّروا استخدام المراقبات لأنهم رأوها طريقة أنيقة لإضافة بدائيات الـ concurrency إلى لغة. ولاستخدامها، ما عليك إلا إضافة الكلمة المفتاحية synchronized إلى الطريقة أو مجموعة الطرائق التي تريد استخدامها كمراقب (هذا مثال من موقع توثيق Sun نفسه [S12a,S12b]):</p>
<p>تفعل هذه الـ code بالضبط ما تظن أنها ينبغي أن تفعله: توفّر عدّادًا آمنًا بالنسبة للخيوط. ولأنه لا يُسمح إلا لخيط واحد بدخول المراقب في المرة الواحدة، فلا يمكن إلا لخيط واحد تحديث قيمة c، ومن ثمّ يُتجنّب حدوث حالة تسابق.</p>
<h2 id="java-and-the-single-condition-variable-java-والمتغيرة-الشرطية-الواحدة"><bdi>Java and the Single Condition Variable </bdi>(Java والمتغيّرة الشرطية الواحدة)</h2>
<p>في النسخة الأصلية من Java، كانت تُرفَق متغيّرة شرطية بكل صنف متزامن أيضًا. ولاستخدامها، كنت تستدعي إما wait() أو notify() (يُستخدم المصطلح notify أحيانًا بدل signal، لكنهما يعنيان الشيء نفسه). ومن الغريب أنه في هذا التنفيذ الأصلي لم تكن هناك طريقة للحصول على متغيّرتين شرطيتين (أو أكثر). وقد تلاحظ في حل المنتج/المستهلك أننا نستخدم دائمًا اثنتين: واحدة للإشارة إلى أن مخزنًا قد أُفرغ، وأخرى للإشارة إلى أن مخزنًا قد مُلئ.</p>
<p>لفهم قيود توفير متغيّرة شرطية واحدة فقط، لنتخيّل حل المنتج/المستهلك بمتغيّرة شرطية واحدة فقط. تخيّل أن مستهلكين يعملان أولًا، وكلاهما يعلق منتظرًا. ثم يعمل منتج، ويملأ مخزنًا واحدًا، ويوقظ مستهلكًا واحدًا، ثم يحاول الملء مرة أخرى فيجد المخزن ممتلئًا (MAX=1). ومن ثمّ يصبح لدينا منتج ينتظر مخزنًا فارغًا، ومستهلك ينتظر مخزنًا ممتلئًا، ومستهلك كان منتظرًا وهو على وشك أن يعمل لأنه أُوقظ.</p>
<p>ثم يعمل المستهلك ويستهلك المخزن. غير أنه حين يستدعي notify()، يوقظ خيطًا واحدًا منتظرًا على الشرط. ولأن ثمة متغيّرة شرطية واحدة فقط، فقد يوقظ المستهلك المستهلكَ المنتظر بدلًا من المنتج المنتظر. ومن ثمّ لا يعمل الحل.</p>
<p>ولعلاج هذه المشكلة، يمكن المرء أن يستخدم حل البثّ مرة أخرى. ففي Java يستدعي المرء notifyAll() لإيقاظ جميع الخيوط المنتظرة. وفي هذه الحالة،</p>
<p>public class SynchronizedCounter { private int c = 0; public synchronized void increment() { c++; } public synchronized void decrement() { c--; } public synchronized int value() { return c; } }</p>
<p>الشكل D.10: صنف Java بسيط بطرائق متزامنة</p>
<p>سيوقظ المستهلك منتجًا ومستهلكًا، لكن المستهلك سيجد أن fullEntries تساوي 0 فيعود إلى النوم، بينما يواصل المنتج. وكما جرت العادة، قد يؤدّي إيقاظ جميع المنتظرين إلى مشكلة القطيع الهادر.</p>
<p>وبسبب هذا النقص، أضافت Java لاحقًا صنف Condition صريحًا، فأتاح بذلك حلًا أكثر كفاءة لهذه المشكلة وغيرها من مشكلات الـ concurrency المشابهة.</p>
<h2 id="d9-summary-الخلاصة"><bdi>D.9 Summary </bdi>(الخلاصة)</h2>
<p>رأينا تقديم المراقبات، وهو مفهوم بنيوي طوّره برنك هانسن ثم هور في أوائل السبعينيات. فحين يعمل خيط داخل المراقب، فإنه يحمل ضمنًا قفل مراقب، فيمنع بذلك الخيوط الأخرى من دخول المراقب، مما يتيح بناء الاستبعاد المتبادل بسهولة.</p>
<p>ورأينا أيضًا تقديم المتغيّرات الشرطية الصريحة، التي تتيح للخيوط أن تستدعي signal() وwait() على نحو شبيه بما رأيناه مع السيمافورات في الملاحظة السابقة. ودلالات signal() وwait() حاسمة؛ ولأن جميع الأنظمة الحديثة تنفّذ دلالات Mesa، فإن إعادة فحص الشرط الذي نام عليه الخيط مطلوبة للتنفيذ الصحيح. ومن ثمّ فـsignal() مجرّد تلميح إلى أن شيئًا قد تغيّر؛ والمسؤولية تقع على الخيط الموقظ ليتأكد من أن الشروط مناسبة لمواصلة تنفيذه.</p>
<p>وأخيرًا، لأن C++ لا تدعم المراقبات، رأينا كيف نحاكي المراقبات بأقفال pthread ومتغيّرات شرطية صريحة. ورأينا أيضًا كيف تدعم Java المراقبات بروتيناتها المتزامنة، وبعض قيود توفير متغيّرة شرطية واحدة فقط في بيئة كهذه.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<blockquote>
<p>[BH73] &quot;Operating System Principles&quot;</p>
</blockquote>
<blockquote>
<p>Per Brinch Hansen, Prentice-Hall, 1973</p>
</blockquote>
<blockquote>
<p>متاح على: http://portal.acm.org/citation.cfm?id=540365</p>
</blockquote>
<blockquote>
<p>من أوائل الكتب عن أنظمة التشغيل؛ وسابق لعصره بالتأكيد. قدّم المراقبات بدائيةً</p>
</blockquote>
<blockquote>
<p>للـ concurrency.</p>
</blockquote>
<blockquote>
<p>[H74] &quot;Monitors: An Operating System Structuring Concept&quot;</p>
</blockquote>
<blockquote>
<p>C.A.R. Hoare</p>
</blockquote>
<blockquote>
<p>CACM، المجلد 17:10، الصفحات 549—557، أكتوبر 1974</p>
</blockquote>
<blockquote>
<p>مرجع مبكّر إلى المراقبات؛ غير أن برنك هانسن هو المخترع الحقيقي على الأرجح.</p>
</blockquote>
<blockquote>
<p>[H61] &quot;Quicksort: Algorithm 64&quot;</p>
</blockquote>
<blockquote>
<p>C.A.R. Hoare</p>
</blockquote>
<blockquote>
<p>CACM، المجلد 4:7، يوليو 1961</p>
</blockquote>
<blockquote>
<p>algorithm الترتيب السريع الشهيرة.</p>
</blockquote>
<blockquote>
<p>[LR80] &quot;Experience with Processes and Monitors in Mesa&quot;</p>
</blockquote>
<blockquote>
<p>B.W. Lampson and D.R. Redell</p>
</blockquote>
<blockquote>
<p>CACM، المجلد 23:2، الصفحات 105—117، فبراير 1980</p>
</blockquote>
<blockquote>
<p>ورقة مبكّرة ومهمة تُبرز الفروق بين النظرية والممارسة.</p>
</blockquote>
<blockquote>
<p>[L83] &quot;Hints for Computer Systems Design&quot;</p>
</blockquote>
<blockquote>
<p>Butler Lampson</p>
</blockquote>
<blockquote>
<p>ACM Operating Systems Review، 15:5، أكتوبر 1983</p>
</blockquote>
<blockquote>
<p>كان لامبسون، وهو باحث مشهور في الأنظمة، يحب استخدام التلميحات في تصميم أنظمة الحاسوب. والتلميح شيء</p>
</blockquote>
<blockquote>
<p>يكون صحيحًا غالبًا لكنه قد يكون خاطئًا؛ وفي هذا الاستخدام، تقول signal() لخيط منتظر إنها</p>
</blockquote>
<blockquote>
<p>غيّرت الشرط الذي كان المنتظر ينتظره، لكن عليها ألّا تثق بأن الشرط سيكون في</p>
</blockquote>
<blockquote>
<p>الحالة المرغوبة حين يستيقظ الخيط المنتظر. وفي هذه الورقة عن تلميحات تصميم الأنظمة، أحد</p>
</blockquote>
<blockquote>
<p>تلميحات لامبسون العامة هو أنه ينبغي لك استخدام التلميحات. وهو ليس محيّرًا كما يبدو.</p>
</blockquote>
<blockquote>
<p>[S12a] &quot;Synchronized Methods&quot;</p>
</blockquote>
<blockquote>
<p>توثيق Sun</p>
</blockquote>
<blockquote>
<p>http://java.sun.com/docs/books/tutorial/essential/concurrency/syncmeth.html</p>
</blockquote>
<blockquote>
<p>[S12b] &quot;Condition Interface&quot;</p>
</blockquote>
<blockquote>
<p>توثيق Sun</p>
</blockquote>
<blockquote>
<p>http://java.sun.com/j2se/1.5.0/docs/api/java/util/concurrent/locks/Condition.html</p>
</blockquote>
`,a={book:n,chapter:e,chapterTitle:o,slug:t,title:i,headings:p,html:l};export{n as book,e as chapter,o as chapterTitle,a as default,p as headings,l as html,t as slug,i as title};
