const e="ocaml-manual",o="ch20",n="المنقّح (ocamldebug)",d="index",t="20 The debugger (ocamldebug) (المنقّح (ocamldebug))",p=[{depth:2,id:"201-compiling-for-debugging-الترجمة-من-أجل-التنقيح",text:"20.1 Compiling for debugging (الترجمة من أجل التنقيح)"},{depth:2,id:"202-invocation-الاستدعاء",text:"20.2 Invocation (الاستدعاء)"},{depth:3,id:"2021-starting-the-debugger-تشغيل-المنقح",text:"20.2.1 Starting the debugger (تشغيل المنقّح)"},{depth:3,id:"2022-initialization-file-ملف-التهيئة",text:"20.2.2 Initialization file (ملف التهيئة)"},{depth:3,id:"2023-exiting-the-debugger-الخروج-من-المنقح",text:"20.2.3 Exiting the debugger (الخروج من المنقّح)"},{depth:2,id:"203-commands-الأوامر",text:"20.3 Commands (الأوامر)"},{depth:3,id:"2031-getting-help-الحصول-على-المساعدة",text:"20.3.1 Getting help (الحصول على المساعدة)"},{depth:3,id:"2032-accessing-the-debugger-state-الوصول-إلى-حالة-المنقح",text:"20.3.2 Accessing the debugger state (الوصول إلى حالة المنقّح)"},{depth:2,id:"204-executing-a-program-تنفيذ-برنامج",text:"20.4 Executing a program (تنفيذ برنامج)"},{depth:3,id:"2041-events-الأحداث",text:"20.4.1 Events (الأحداث)"},{depth:3,id:"2042-starting-the-debugged-program-بدء-البرنامج-المنقح",text:"20.4.2 Starting the debugged program (بدء البرنامج المنقَّح)"},{depth:3,id:"2043-running-the-program-تشغيل-البرنامج",text:"20.4.3 Running the program (تشغيل البرنامج)"},{depth:3,id:"2044-time-travel-السفر-في-الزمن",text:"20.4.4 Time travel (السفر في الزمن)"},{depth:3,id:"2045-killing-the-program-قتل-البرنامج",text:"20.4.5 Killing the program (قتل البرنامج)"},{depth:2,id:"205-breakpoints-نقاط-التوقف",text:"20.5 Breakpoints (نقاط التوقّف)"},{depth:2,id:"206-the-call-stack-مكدس-الاستدعاءات",text:"20.6 The call stack (مكدّس الاستدعاءات)"},{depth:2,id:"207-examining-variable-values-فحص-قيم-المتغيرات",text:"20.7 Examining variable values (فحص قيم المتغيّرات)"},{depth:2,id:"208-controlling-the-debugger-التحكم-في-المنقح",text:"20.8 Controlling the debugger (التحكّم في المنقّح)"},{depth:3,id:"2081-setting-the-program-name-and-arguments-ضبط-اسم-البرنامج-ووسائطه",text:"20.8.1 Setting the program name and arguments (ضبط اسم البرنامج ووسائطه)"},{depth:3,id:"2082-how-programs-are-loaded-كيف-تحمل-البرامج",text:"20.8.2 How programs are loaded (كيف تُحمَّل البرامج)"},{depth:3,id:"2083-search-path-for-files-مسار-البحث-عن-الملفات",text:"20.8.3 Search path for files (مسار البحث عن الملفات)"},{depth:3,id:"2084-working-directory-دليل-العمل",text:"20.8.4 Working directory (دليل العمل)"},{depth:3,id:"2085-turning-reverse-execution-on-and-off-تشغيل-التنفيذ-العكسي-وإيقافه",text:"20.8.5 Turning reverse execution on and off (تشغيل التنفيذ العكسي وإيقافه)"},{depth:3,id:"2086-behavior-of-the-debugger-with-respect-to-fork-سلوك-المنقح-إزاء-fork",text:"20.8.6 Behavior of the debugger with respect to fork (سلوك المنقّح إزاء fork)"},{depth:3,id:"2087-stopping-execution-when-new-code-is-loaded-إيقاف-التنفيذ-عند-تحميل-شيفرة-جديدة",text:"20.8.7 Stopping execution when new code is loaded (إيقاف التنفيذ عند تحميل شيفرة جديدة)"},{depth:3,id:"2088-communication-between-the-debugger-and-the-program-التواصل-بين-المنقح-والبرنامج",text:"20.8.8 Communication between the debugger and the program (التواصل بين المنقّح والبرنامج)"},{depth:3,id:"2089-fine-tuning-the-debugger-الضبط-الدقيق-للمنقح",text:"20.8.9 Fine-tuning the debugger (الضبط الدقيق للمنقّح)"},{depth:3,id:"20810-user-defined-printers-الطابعات-المعرفة-من-المستخدم",text:"20.8.10 User-defined printers (الطابعات المعرّفة من المستخدم)"},{depth:2,id:"209-miscellaneous-commands-أوامر-متفرقة",text:"20.9 Miscellaneous commands (أوامر متفرّقة)"},{depth:2,id:"2010-running-the-debugger-under-emacs-تشغيل-المنقح-تحت-emacs",text:"20.10 Running the debugger under Emacs (تشغيل المنقّح تحت Emacs)"}],c=`<h1><bdi>20 The debugger (ocamldebug) </bdi>(المنقّح)</h1>
<p>يصف هذا الفصل منقّح إعادة التشغيل على مستوى المصدر في OCaml، وهو <code>ocamldebug</code>.</p>
<p>المنقّح متاح على الأنظمة التي توفّر مقابس BSD، بما فيها Windows. أمّا في منافذ Windows الأصلية فلا تكون دوال <code>replay</code> مفعّلة.</p>
<h2 id="201-compiling-for-debugging-الترجمة-من-أجل-التنقيح"><bdi>20.1 Compiling for debugging </bdi>(الترجمة من أجل التنقيح)</h2>
<p>قبل استعمال المنقّح يجب ترجمة البرنامج وربطه بالخيار <code>-g</code>: ينبغي أن تكون كل ملفات <code>.cmo</code> و<code>.cma</code> التي يتألّف منها البرنامج قد أُنشئت بواسطة <code>ocamlc -g</code>، وأن تُربَط معًا بواسطة <code>ocamlc -g</code>.</p>
<p>ولا تترتّب على الترجمة بـ <code>-g</code> أي كلفة على زمن تشغيل البرامج: تصير ملفات الكائنات والملفات التنفيذية للشيفرة البايتية أكبر حجمًا وتستغرق وقتًا أطول في الإنتاج، لكن الملفات التنفيذية تعمل بالسرعة نفسها تمامًا كما لو كانت قد تُرجمت دون <code>-g</code>.</p>
<h2 id="202-invocation-الاستدعاء"><bdi>20.2 Invocation </bdi>(الاستدعاء)</h2>
<h3 id="2021-starting-the-debugger-تشغيل-المنقح"><bdi>20.2.1 Starting the debugger </bdi>(تشغيل المنقّح)</h3>
<p>يُستدعى منقّح OCaml بتشغيل البرنامج <code>ocamldebug</code> مع اسم الملف التنفيذي للشيفرة البايتية كوسيط أول:</p>
<pre><code class="language-text">        ocamldebug [options] program [arguments]
</code></pre>
<p>الوسائط التي تلي <em>program</em> اختيارية، وتُمرَّر كوسائط سطر أوامر إلى البرنامج الذي يجري تنقيحه. (انظر أيضًا الأمر <code>set arguments</code>.)</p>
<p>تُعرَف خيارات سطر الأوامر التالية:</p>
<p><strong><code>-c</code> <em>count</em></strong></p>
<p>حدِّد العدد الأقصى لنقاط التحقّق الحيّة في الوقت نفسه بالقيمة <em>count</em>.</p>
<p><strong><code>-cd</code> <em>dir</em></strong></p>
<p>شغِّل برنامج المنقّح من دليل العمل <em>dir</em> بدلًا من الدليل الحالي. (انظر أيضًا الأمر <code>cd</code>.)</p>
<p><strong><code>-emacs</code></strong></p>
<p>أبلِغ المنقّح بأنه يُنفَّذ تحت Emacs. (انظر القسم 20.10 للحصول على معلومات حول تشغيل المنقّح تحت Emacs.)</p>
<p><strong><code>-I</code> <em>directory</em></strong></p>
<p>أضِف <em>directory</em> إلى قائمة الأدلّة التي يُبحث فيها عن ملفات المصدر والملفات المترجمة. (انظر أيضًا الأمر <code>directory</code>.)</p>
<p><strong><code>-s</code> <em>socket</em></strong></p>
<p>استعمِل <em>socket</em> للتواصل مع البرنامج المنقَّح. انظر وصف الأمر <code>set socket</code> (القسم 20.8.8) للحصول على صيغة <em>socket</em>.</p>
<p><strong><code>-version</code></strong></p>
<p>اطبع سلسلة الإصدار ثم اخرج.</p>
<p><strong><code>-vnum</code></strong></p>
<p>اطبع رقم الإصدار القصير ثم اخرج.</p>
<p><strong><code>-help</code> أو <code>--help</code></strong></p>
<p>اعرض ملخّصًا قصيرًا لطريقة الاستعمال ثم اخرج.</p>
<h3 id="2022-initialization-file-ملف-التهيئة"><bdi>20.2.2 Initialization file </bdi>(ملف التهيئة)</h3>
<p>عند بدء التشغيل يقرأ المنقّح أوامر من ملف تهيئة قبل أن يسلّم السيطرة إلى المستخدم. الملف الافتراضي هو <code>.ocamldebug</code> في الدليل الحالي إن وُجد، وإلا فهو <code>.ocamldebug</code> في الدليل المنزلي للمستخدم.</p>
<h3 id="2023-exiting-the-debugger-الخروج-من-المنقح"><bdi>20.2.3 Exiting the debugger </bdi>(الخروج من المنقّح)</h3>
<p>الأمر <code>quit</code> يُخرج من المنقّح. ويمكنك أيضًا الخروج بكتابة محرف نهاية الملف (عادةً <code>ctrl-D</code>).</p>
<p>أمّا كتابة محرف المقاطعة (عادةً <code>ctrl-C</code>) فلا تُخرج من المنقّح، بل تُنهي عمل أي أمر منقّح جارٍ وتعيدك إلى مستوى أوامر المنقّح.</p>
<h2 id="203-commands-الأوامر"><bdi>20.3 Commands </bdi>(الأوامر)</h2>
<p>أمر المنقّح سطر إدخال واحد. يبدأ باسم أمر، تليه وسائط تعتمد على هذا الاسم. أمثلة:</p>
<pre><code class="language-text">        run
        goto 1000
        set arguments arg1 arg2
</code></pre>
<p>يمكن تقصير اسم الأمر ما دام لا يوجد التباس. فمثلًا يُفهَم <code>go 1000</code> على أنه <code>goto 1000</code>، لأنه لا توجد أوامر أخرى يبدأ اسمها بـ <code>go</code>. وفي الأوامر الأكثر استعمالًا تُسمح الاختصارات الملتبسة: فمثلًا <code>r</code> تعني <code>run</code> رغم وجود أوامر أخرى تبدأ بـ <code>r</code>. ويمكنك اختبار صحة اختصار ما باستعمال الأمر <code>help</code>.</p>
<p>وإذا نجح الأمر السابق، فإن سطرًا فارغًا (كتابة <code>RET</code> وحدها) يكرّره.</p>
<h3 id="2031-getting-help-الحصول-على-المساعدة"><bdi>20.3.1 Getting help </bdi>(الحصول على المساعدة)</h3>
<p>يمتلك منقّح OCaml نظام مساعدة بسيطًا على الخط، يعطي وصفًا موجزًا لكل أمر وكل متغيّر.</p>
<p><strong><code>help</code></strong></p>
<p>اطبع قائمة الأوامر.</p>
<p><strong><code>help</code> <em>command</em></strong></p>
<p>أعطِ مساعدة حول الأمر <em>command</em>.</p>
<p><strong><code>help set</code> <em>variable</em>، <code>help show</code> <em>variable</em></strong></p>
<p>أعطِ مساعدة حول المتغيّر <em>variable</em>. ويمكن الحصول على قائمة كل متغيّرات المنقّح بالأمر <code>help set</code>.</p>
<p><strong><code>help info</code> <em>topic</em></strong></p>
<p>أعطِ مساعدة حول <em>topic</em>. استعمِل <code>help info</code> للحصول على قائمة الموضوعات المعروفة.</p>
<h3 id="2032-accessing-the-debugger-state-الوصول-إلى-حالة-المنقح"><bdi>20.3.2 Accessing the debugger state </bdi>(الوصول إلى حالة المنقّح)</h3>
<p><strong><code>set</code> <em>variable</em> <em>value</em></strong></p>
<p>اضبط متغيّر المنقّح <em>variable</em> على القيمة <em>value</em>.</p>
<p><strong><code>show</code> <em>variable</em></strong></p>
<p>اطبع قيمة متغيّر المنقّح <em>variable</em>.</p>
<p><strong><code>info</code> <em>subject</em></strong></p>
<p>أعطِ معلومات حول الموضوع المعطى. فمثلًا يطبع <code>info breakpoints</code> قائمة كل نقاط التوقّف.</p>
<h2 id="204-executing-a-program-تنفيذ-برنامج"><bdi>20.4 Executing a program </bdi>(تنفيذ برنامج)</h2>
<h3 id="2041-events-الأحداث"><bdi>20.4.1 Events </bdi>(الأحداث)</h3>
<p>الأحداث مواقع «مهمّة» في الشيفرة المصدرية، تقابل بداية تقييم تعابير فرعية «مهمّة» أو نهايته. والأحداث هي وحدة التدرّج الأحادي (ينتقل التدرّج إلى الحدث التالي أو السابق الذي يُصادَف في تنفيذ البرنامج). كذلك لا يمكن ضبط نقاط التوقّف إلا عند الأحداث. وهكذا تلعب الأحداث دور أرقام الأسطر في منقّحات اللغات التقليدية.</p>
<p>أثناء تنفيذ البرنامج يُزاد عدّاد عند كل حدث يُصادَف. وتُسمّى قيمة هذا العدّاد <em>الزمن الحالي</em>. وبفضل التنفيذ العكسي يمكن القفز ذهابًا وإيابًا إلى أي زمن من زمن التنفيذ.</p>
<p>وهذه مواضع أحداث المنقّح (المكتوبة ⋈) في الشيفرة المصدرية:</p>
<ul>
<li>
<p>بعد تطبيق دالة: (f arg)⋈</p>
</li>
<li>
<p>عند الدخول إلى دالة: fun x y z -&gt; ⋈ ...</p>
</li>
<li>
<p>عند كل حالة من تعريف بمطابقة الأنماط (دالة، أو تركيب <code>match</code>…<code>with</code>، أو تركيب <code>try</code>…<code>with</code>): function pat1 -&gt; ⋈ expr1 | ... | patN -&gt; ⋈ exprN</p>
</li>
<li>
<p>بين التعابير الفرعية في متتالية: expr1; ⋈ expr2; ⋈ ...; ⋈ exprN</p>
</li>
<li>
<p>في فرعَي تعبير شرطي: if cond then ⋈ expr1 else ⋈ expr2</p>
</li>
<li>
<p>عند بداية كل تكرار في حلقة: while cond do ⋈ body done for i = a to b do ⋈ body done</p>
</li>
</ul>
<p>الاستثناءات: يستبدل المترجم تطبيق دالة يتبعه عود من دالة بقفزة (تحسين الاستدعاء الذَّيْلي). وفي هذه الحالة لا يُوضع حدث بعد تطبيق الدالة.</p>
<h3 id="2042-starting-the-debugged-program-بدء-البرنامج-المنقح"><bdi>20.4.2 Starting the debugged program </bdi>(بدء البرنامج المنقَّح)</h3>
<p>لا يبدأ المنقّح تنفيذ البرنامج المنقَّح إلا عند الحاجة. وهذا يتيح ضبط نقاط التوقّف أو إسناد متغيّرات المنقّح قبل بدء التنفيذ. وهناك عدّة طرق لبدء التنفيذ:</p>
<p><strong><code>run</code></strong></p>
<p>شغِّل البرنامج حتى تُصادَف نقطة توقّف أو ينتهي البرنامج.</p>
<p><strong><code>goto 0</code></strong></p>
<p>حمِّل البرنامج وتوقّف عند الحدث الأول.</p>
<p><strong><code>goto</code> <em>time</em></strong></p>
<p>حمِّل البرنامج ونفِّذه حتى الزمن المعطى. مفيد عندما تعرف مسبقًا الزمن التقريبي الذي تظهر فيه المشكلة. ومفيد أيضًا لضبط نقاط توقّف على قيم دوال لم تكن محسوبة عند الزمن 0 (انظر القسم 20.5).</p>
<p>يتأثّر تنفيذ البرنامج ببعض المعلومات التي يتلقّاها عند تشغيله، مثل وسائط سطر الأوامر التي تُمرَّر إلى البرنامج ودليل عمله. ويوفّر المنقّح أوامر لتحديد هذه المعلومات (<code>set arguments</code> و<code>cd</code>). ويجب استعمال هذه الأوامر قبل بدء تنفيذ البرنامج. فإذا حاولت تغيير الوسائط أو دليل العمل بعد بدء برنامجك، فإن المنقّح يقتل البرنامج (بعد طلب تأكيد).</p>
<h3 id="2043-running-the-program-تشغيل-البرنامج"><bdi>20.4.3 Running the program </bdi>(تشغيل البرنامج)</h3>
<p>تُنفّذ الأوامر التالية البرنامج إلى الأمام أو إلى الخلف انطلاقًا من الزمن الحالي. ويتوقّف التنفيذ إمّا عندما يحدّد ذلك الأمر، وإمّا عند مصادفة نقطة توقّف.</p>
<p><strong><code>run</code></strong></p>
<p>نفِّذ البرنامج إلى الأمام من الزمن الحالي. يتوقّف عند نقطة التوقّف التالية أو عند انتهاء البرنامج.</p>
<p><strong><code>reverse</code></strong></p>
<p>نفِّذ البرنامج إلى الخلف من الزمن الحالي. مفيد في الأغلب للذهاب إلى آخر نقطة توقّف صودفت قبل الزمن الحالي.</p>
<p><strong><code>step</code> [<em>count</em>]</strong></p>
<p>شغِّل البرنامج وتوقّف عند الحدث التالي. مع وسيط، افعل ذلك <em>count</em> مرات. وإذا كانت <em>count</em> مساوية 0، فشغِّل حتى ينتهي البرنامج أو تُصادَف نقطة توقّف.</p>
<p><strong><code>backstep</code> [<em>count</em>]</strong></p>
<p>شغِّل البرنامج إلى الخلف وتوقّف عند الحدث السابق. مع وسيط، افعل ذلك <em>count</em> مرات.</p>
<p><strong><code>next</code> [<em>count</em>]</strong></p>
<p>شغِّل البرنامج وتوقّف عند الحدث التالي، مع تجاوز استدعاءات الدوال. مع وسيط، افعل ذلك <em>count</em> مرات.</p>
<p><strong><code>previous</code> [<em>count</em>]</strong></p>
<p>شغِّل البرنامج إلى الخلف وتوقّف عند الحدث السابق، مع تجاوز استدعاءات الدوال. مع وسيط، افعل ذلك <em>count</em> مرات.</p>
<p><strong><code>finish</code></strong></p>
<p>شغِّل البرنامج حتى تعود الدالة الحالية.</p>
<p><strong><code>start</code></strong></p>
<p>شغِّل البرنامج إلى الخلف وتوقّف عند الحدث الأول قبل استدعاء الدالة الحالي.</p>
<h3 id="2044-time-travel-السفر-في-الزمن"><bdi>20.4.4 Time travel </bdi>(السفر في الزمن)</h3>
<p>يمكنك القفز مباشرة إلى زمن معيّن، دون التوقّف عند نقاط التوقّف، باستعمال الأمر <code>goto</code>.</p>
<p>وبينما تتنقّل في البرنامج يحتفظ المنقّح بتاريخ الأزمنة المتعاقبة التي توقّفت عندها. ويمكن استعمال الأمر <code>last</code> لزيارة هذه الأزمنة من جديد: فكل أمر <code>last</code> يتحرّك خطوة واحدة إلى الوراء في التاريخ. وهذا مفيد أساسًا للتراجع عن أوامر مثل <code>step</code> و<code>next</code>.</p>
<p><strong><code>goto</code> <em>time</em></strong></p>
<p>اقفز إلى الزمن المعطى.</p>
<p><strong><code>last</code> [<em>count</em>]</strong></p>
<p>عُد إلى آخر زمن مسجَّل في تاريخ التنفيذ. مع وسيط، افعل ذلك <em>count</em> مرات.</p>
<p><strong><code>set history</code> <em>size</em></strong></p>
<p>اضبط حجم تاريخ التنفيذ.</p>
<h3 id="2045-killing-the-program-قتل-البرنامج"><bdi>20.4.5 Killing the program </bdi>(قتل البرنامج)</h3>
<p><strong><code>kill</code></strong></p>
<p>اقتل البرنامج الجاري تنفيذه. هذا الأمر مفيد أساسًا إذا رغبت في إعادة ترجمة البرنامج دون مغادرة المنقّح.</p>
<h2 id="205-breakpoints-نقاط-التوقف"><bdi>20.5 Breakpoints </bdi>(نقاط التوقّف)</h2>
<p>توقِف نقطة التوقّف البرنامج كلّما بلغ نقطة معيّنة فيه. ويمكن ضبطها بعدّة طرق بالأمر <code>break</code>. وتُسند إلى نقاط التوقّف أرقام عند ضبطها للإحالة إليها لاحقًا. وأريح طريقة لضبط نقاط التوقّف هي عبر واجهة Emacs (انظر القسم 20.10).</p>
<p><strong><code>break</code></strong></p>
<p>اضبط نقطة توقّف عند الموضع الحالي في تنفيذ البرنامج. ويجب أن يكون الموضع الحالي عند حدث (أي لا في بداية البرنامج ولا في نهايته).</p>
<p><strong><code>break</code> <em>function</em></strong></p>
<p>اضبط نقطة توقّف عند بداية <em>function</em>. ولا يعمل هذا إلا عندما تكون القيمة الدالية للمعرّف <em>function</em> قد حُسبت وأُسندت إلى المعرّف. ومن ثمّ لا يمكن استعمال هذا الأمر في بداية تنفيذ البرنامج تمامًا، حين تكون كل المعرّفات ما تزال غير معرّفة؛ بل استعمل <code>goto</code> <em>time</em> لتقديم التنفيذ حتى تتوفّر القيمة الدالية.</p>
<p><strong><code>break @</code> [<em>module</em>] <em>line</em></strong></p>
<p>اضبط نقطة توقّف في الوحدة <em>module</em> (أو في الوحدة الحالية إن لم تُعطَ <em>module</em>)، عند الحدث الأول من السطر <em>line</em>.</p>
<p><strong><code>break @</code> [<em>module</em>] <em>line</em> <em>column</em></strong></p>
<p>اضبط نقطة توقّف في الوحدة <em>module</em> (أو في الوحدة الحالية إن لم تُعطَ <em>module</em>)، عند الحدث الأقرب إلى السطر <em>line</em>، العمود <em>column</em>.</p>
<p><strong><code>break @</code> [<em>module</em>] <code>#</code> <em>character</em></strong></p>
<p>اضبط نقطة توقّف في الوحدة <em>module</em> عند الحدث الأقرب إلى المحرف ذي الرقم <em>character</em>.</p>
<p><strong><code>break</code> <em>frag</em><code>:</code><em>pc</em>، <code>break</code> <em>pc</em></strong></p>
<p>اضبط نقطة توقّف عند عنوان الشيفرة <em>frag</em><code>:</code><em>pc</em>. العدد الصحيح <em>frag</em> هو معرّف شظية شيفرة، أي مجموعة وحدات حُمّلت دفعة واحدة، إمّا ابتداءً وإمّا بواسطة الوحدة <code>Dynlink</code>. والعدد الصحيح <em>pc</em> هو عدّاد التعليمات داخل شظية الشيفرة هذه. وإذا حُذف <em>frag</em> فقيمته الافتراضية 0، وهي شظية الشيفرة الخاصة بالبرنامج المحمّل ابتداءً.</p>
<p><strong><code>delete</code> [<em>breakpoint-numbers</em>]</strong></p>
<p>احذف نقاط التوقّف المعطاة. وبدون وسيط تُحذف كل نقاط التوقّف (بعد طلب تأكيد).</p>
<p><strong><code>info breakpoints</code></strong></p>
<p>اطبع قائمة كل نقاط التوقّف.</p>
<h2 id="206-the-call-stack-مكدس-الاستدعاءات"><bdi>20.6 The call stack </bdi>(مكدّس الاستدعاءات)</h2>
<p>كلّما نفّذ البرنامج تطبيق دالة، يحفظ موضع التطبيق (عنوان العودة) في كتلة بيانات تُسمّى إطار مكدّس. ويحتوي الإطار أيضًا على المتغيّرات المحلية للدالة المستدعية. وتُخصَّص كل الأطر في منطقة من الذاكرة تُسمّى مكدّس الاستدعاءات. ويعرض الأمر <code>backtrace</code> (أو <code>bt</code>) أجزاء من مكدّس الاستدعاءات.</p>
<p>في أي لحظة يكون أحد أطر المكدّس «مختارًا» من قبل المنقّح؛ وتشير عدّة أوامر من المنقّح ضمنًا إلى الإطار المختار. وعلى وجه الخصوص، كلّما طلبت من المنقّح قيمة متغيّر محلي، وُجدت القيمة في الإطار المختار. وتختار الأوامر <code>frame</code> و<code>up</code> و<code>down</code> الإطار الذي يهمّك.</p>
<p>وعندما يتوقّف البرنامج يختار المنقّح تلقائيًا الإطار الجاري تنفيذه ويصفه وصفًا موجزًا كما يفعل الأمر <code>frame</code>.</p>
<p><strong><code>frame</code></strong></p>
<p>صِف إطار المكدّس المختار حاليًا.</p>
<p><strong><code>frame</code> <em>frame-number</em></strong></p>
<p>اختر إطار مكدّس برقمه وصِفه. الإطار الجاري تنفيذه حين توقّف البرنامج رقمه 0؛ والإطار المستدعي له رقمه 1؛ وهكذا صعودًا في مكدّس الاستدعاءات.</p>
<p><strong><code>backtrace</code> [<em>count</em>]، <code>bt</code> [<em>count</em>]</strong></p>
<p>اطبع مكدّس الاستدعاءات. هذا مفيد لمعرفة متتالية استدعاءات الدوال التي أدّت إلى الإطار الجاري تنفيذه. مع وسيط موجب، اطبع الأطر الداخلية <em>count</em> فقط. ومع وسيط سالب، اطبع الأطر الخارجية -<em>count</em> فقط.</p>
<p><strong><code>up</code> [<em>count</em>]</strong></p>
<p>اختر واعرض إطار المكدّس الواقع «فوق» الإطار المختار مباشرةً، أي الإطار الذي استدعى الإطار المختار. ويقول الوسيط كم إطارًا تصعد.</p>
<p><strong><code>down</code> [<em>count</em>]</strong></p>
<p>اختر واعرض إطار المكدّس الواقع «تحت» الإطار المختار مباشرةً، أي الإطار الذي استدعاه الإطار المختار. ويقول الوسيط كم إطارًا تنزل.</p>
<h2 id="207-examining-variable-values-فحص-قيم-المتغيرات"><bdi>20.7 Examining variable values </bdi>(فحص قيم المتغيّرات)</h2>
<p>يستطيع المنقّح طباعة القيمة الحالية لتعابير بسيطة. ويمكن أن تتضمّن التعابير متغيّرات البرنامج: فكل المعرّفات التي تكون في نطاق الموضع المختار من البرنامج يمكن بلوغها.</p>
<p>التعابير التي يمكن طباعتها مجموعة جزئية من تعابير OCaml، كما تصفها القواعد النحوية التالية:</p>
<pre><code class="language-text">simple-expr::= lowercase-ident ∣ { capitalized-ident . } lowercase-ident ∣ * ∣ $ integer ∣ simple-expr . lowercase-ident ∣ simple-expr .( integer ) ∣ simple-expr .[ integer ] ∣ ! simple-expr ∣ ( simple-expr )
</code></pre>
<p>تسقط الحالتان الأوليان على معرّف قيمة، إمّا غير مؤهَّل وإمّا مؤهَّل بمسار البنية التي تعرّفه. ويشير <code>*</code> إلى النتيجة المحسوبة للتو (عادةً قيمة تطبيق دالة)، وهو صالح فقط إذا كان الحدث المختار حدث «بعد» (عادةً تطبيق دالة). أمّا
<code>$</code> <em>integer</em> فيشير إلى قيمة طُبعت سابقًا. وتختار الصور الأربع الباقية جزءًا من تعبير: حقل سجل، وعنصر مصفوفة، وعنصر سلسلة، والمحتوى الحالي لمرجع، على الترتيب.</p>
<p><strong><code>print</code> <em>variables</em></strong></p>
<p>اطبع قيم المتغيّرات المعطاة. ويمكن اختصار <code>print</code> بالحرف <code>p</code>.</p>
<p><strong><code>display</code> <em>variables</em></strong></p>
<p>مثل <code>print</code>، لكن مع تحديد عمق الطباعة بـ 1. مفيد لاستعراض بنى بيانات كبيرة دون طباعتها كاملة. ويمكن اختصار <code>display</code> بالحرف <code>d</code>.</p>
<p>عند طباعة تعبير مركّب يُسند تلقائيًا إلى قيمته اسم من الصورة <code>$</code><em>integer</em>.
وتُسند أسماء كهذه أيضًا إلى أجزاء من القيمة لا يمكن طباعتها لأن عمق الطباعة الأقصى قد تجاوزته.
ويمكن طباعة القيم المسمّاة لاحقًا بالأمر <code>p $</code><em>integer</em>
أو بالأمر <code>d $</code><em>integer</em>.
والقيم المسمّاة صالحة ما دام البرنامج متوقّفًا فقط، وتُنسى بمجرّد أن يستأنف البرنامج تنفيذه.
أو بالأمر <code>d $</code><em>integer</em>. والقيم المسمّاة صالحة ما دام البرنامج متوقّفًا فقط، وتُنسى بمجرّد أن يستأنف البرنامج تنفيذه.</p>
<p><strong><code>set print_depth</code> <em>d</em></strong></p>
<p>حدِّد طباعة القيم بعمق أقصى <em>d</em>.</p>
<p><strong><code>set print_length</code> <em>l</em></strong></p>
<p>حدِّد طباعة القيم بعدد أقصى <em>l</em> من العقد المطبوعة.</p>
<h2 id="208-controlling-the-debugger-التحكم-في-المنقح"><bdi>20.8 Controlling the debugger </bdi>(التحكّم في المنقّح)</h2>
<h3 id="2081-setting-the-program-name-and-arguments-ضبط-اسم-البرنامج-ووسائطه"><bdi>20.8.1 Setting the program name and arguments </bdi>(ضبط اسم البرنامج ووسائطه)</h3>
<p><strong><code>set program</code> <em>file</em></strong></p>
<p>اضبط اسم البرنامج على <em>file</em>.</p>
<p><strong><code>set arguments</code> <em>arguments</em></strong></p>
<p>أعطِ <em>arguments</em> كوسائط سطر أوامر للبرنامج.</p>
<p>يُستعمل صدفة لتمرير الوسائط إلى البرنامج المنقَّح. ومن ثمّ يمكنك استعمال محارف البدل ومتغيّرات الصدفة وإعادة توجيه الملفات داخل الوسائط. ولتنقيح برامج تقرأ من الدخل القياسي، يُنصح بإعادة توجيه دخلها من ملف (باستعمال <code>set arguments &lt; input-file</code>)، وإلا فإن الدخل إلى البرنامج والدخل إلى المنقّح لا ينفصلان على نحو سليم، ولا تُعاد مدخلات التشغيل على نحو سليم عند تشغيل البرنامج إلى الوراء.</p>
<h3 id="2082-how-programs-are-loaded-كيف-تحمل-البرامج"><bdi>20.8.2 How programs are loaded </bdi>(كيف تُحمَّل البرامج)</h3>
<p>يتحكّم المتغيّر <code>loadingmode</code> في طريقة تنفيذ البرنامج.</p>
<p><strong><code>set loadingmode direct</code></strong></p>
<p>يُشغَّل البرنامج مباشرةً من قبل المنقّح. وهذا هو النمط الافتراضي.</p>
<p><strong><code>set loadingmode runtime</code></strong></p>
<p>ينفّذ المنقّح زمن تشغيل OCaml، أي <code>ocamlrun</code>، على البرنامج. نادرًا ما يكون هذا مفيدًا؛ بل إنه يمنع تنقيح البرامج المترجمة في نمط «زمن التشغيل المخصّص».</p>
<p><strong><code>set loadingmode manual</code></strong></p>
<p>يبدأ المستخدم البرنامج يدويًا، عندما يطلب منه المنقّح ذلك. ويتيح هذا التنقيح عن بُعد (انظر القسم 20.8.8).</p>
<h3 id="2083-search-path-for-files-مسار-البحث-عن-الملفات"><bdi>20.8.3 Search path for files </bdi>(مسار البحث عن الملفات)</h3>
<p>يبحث المنقّح عن ملفات المصدر وملفات الواجهات المترجمة في قائمة أدلّة، هي مسار البحث. ويحتوي مسار البحث ابتداءً على الدليل الحالي <code>.</code> ودليل المكتبة القياسية. ويضيف الأمر <code>directory</code> أدلّة إلى المسار.</p>
<p>وكلّما عُدّل مسار البحث يمحو المنقّح أي معلومات قد يكون قد خزّنها عن الملفات.</p>
<p><strong><code>directory</code> <em>directorynames</em></strong></p>
<p>أضِف الأدلّة المعطاة إلى مسار البحث. وتُضاف هذه الأدلّة في المقدّمة، ومن ثمّ يُبحث فيها أولًا.</p>
<p><strong><code>directory</code> <em>directorynames</em> <code>for</code> <em>modulename</em></strong></p>
<p>مثل <code>directory</code> <em>directorynames</em>، لكن الأدلّة المعطاة لا يُبحث فيها إلا عند البحث عن الملف المصدري لوحدة ضُمّنت في <em>modulename</em>.</p>
<p><strong><code>directory</code></strong></p>
<p>أعِد ضبط مسار البحث. يتطلّب هذا تأكيدًا.</p>
<h3 id="2084-working-directory-دليل-العمل"><bdi>20.8.4 Working directory </bdi>(دليل العمل)</h3>
<p>كلّما بدأ برنامج في المنقّح ورث دليل عمله من دليل العمل الحالي للمنقّح. وهذا الدليل هو ابتداءً ما ورثه من عمليته الأمّ (عادةً الصدفة)، لكن يمكنك تحديد دليل عمل جديد في المنقّح بالأمر <code>cd</code> أو بخيار سطر الأوامر <code>-cd</code>.</p>
<p><strong><code>cd</code> <em>directory</em></strong></p>
<p>اضبط دليل عمل <code>ocamldebug</code> على <em>directory</em>.</p>
<p><strong><code>pwd</code></strong></p>
<p>اطبع دليل عمل <code>ocamldebug</code>.</p>
<h3 id="2085-turning-reverse-execution-on-and-off-تشغيل-التنفيذ-العكسي-وإيقافه"><bdi>20.8.5 Turning reverse execution on and off </bdi>(تشغيل التنفيذ العكسي وإيقافه)</h3>
<p>في بعض الحالات قد ترغب في إيقاف التنفيذ العكسي. فذلك يسرّع تنفيذ البرنامج، وهو مفيد أيضًا أحيانًا للبرامج التفاعلية.</p>
<p>في الحالة العادية يأخذ المنقّح نقاط تحقّق من حالة البرنامج من وقت إلى آخر؛ أي إنه يصنع نسخة من الحالة الحالية للبرنامج (باستعمال نداء النظام <code>fork</code> في Unix). وإذا ضُبط المتغيّر <em>checkpoints</em> على <code>off</code> فلن يأخذ المنقّح أي نقاط تحقّق.</p>
<p><strong><code>set checkpoints</code> <em>on/off</em></strong></p>
<p>اختر هل يأخذ المنقّح نقاط تحقّق أم لا.</p>
<h3 id="2086-behavior-of-the-debugger-with-respect-to-fork-سلوك-المنقح-إزاء-fork"><bdi>20.8.6 Behavior of the debugger with respect to fork </bdi>(سلوك المنقّح إزاء fork)</h3>
<p>عندما يطلق البرنامج نداءً إلى <code>fork</code>، يستطيع المنقّح أن يتبع الابن أو الأب. وبشكل افتراضي يتبع المنقّح العملية الأب. ويتحكّم المتغيّر <em>follow_fork_mode</em> في هذا السلوك:</p>
<p><strong><code>set follow_fork_mode</code> <em>child/parent</em></strong></p>
<p>اختر هل تتبع الابن أم الأب في حال نداء إلى <code>fork</code>.</p>
<h3 id="2087-stopping-execution-when-new-code-is-loaded-إيقاف-التنفيذ-عند-تحميل-شيفرة-جديدة"><bdi>20.8.7 Stopping execution when new code is loaded </bdi>(إيقاف التنفيذ عند تحميل شيفرة جديدة)</h3>
<p>المنقّح متوافق مع الوحدة <code>Dynlink</code>. غير أنه عندما لا تكون وحدة خارجية محمّلة بعد، يستحيل ضبط نقطة توقّف في شيفرتها. وتسهيلًا لضبط نقاط التوقّف في الشيفرة المحمّلة ديناميًا، يوقف المنقّح البرنامج كلّما حُمّلت وحدات جديدة. ويمكن تعطيل هذا السلوك بالمتغيّر <em>break_on_load</em>:</p>
<p><strong><code>set break_on_load</code> <em>on/off</em></strong></p>
<p>اختر هل يتوقّف المنقّح بعد تحميل شيفرة جديدة.</p>
<h3 id="2088-communication-between-the-debugger-and-the-program-التواصل-بين-المنقح-والبرنامج"><bdi>20.8.8 Communication between the debugger and the program </bdi>(التواصل بين المنقّح والبرنامج)</h3>
<p>يتواصل المنقّح مع البرنامج الجاري تنقيحه عبر مقبس Unix. وقد تحتاج إلى تغيير اسم المقبس، مثلًا إذا احتجت إلى تشغيل المنقّح على آلة وبرنامجك على آلة أخرى.</p>
<p><strong><code>set socket</code> <em>socket</em></strong></p>
<p>استعمِل <em>socket</em> للتواصل مع البرنامج. ويمكن أن يكون <em>socket</em> إمّا اسم ملف، وإمّا مواصفة منفذ إنترنت <em>host</em>:<em>port</em>، حيث <em>host</em> اسم مضيف أو عنوان إنترنت بالترميز النقطي، و<em>port</em> رقم منفذ على المضيف.</p>
<p>أمّا في جهة البرنامج المنقَّح، فيُمرَّر اسم المقبس عبر متغيّر البيئة <code>CAML_DEBUG_SOCKET</code>.</p>
<h3 id="2089-fine-tuning-the-debugger-الضبط-الدقيق-للمنقح"><bdi>20.8.9 Fine-tuning the debugger </bdi>(الضبط الدقيق للمنقّح)</h3>
<p>تتيح عدّة متغيّرات الضبط الدقيق للمنقّح. والقيم الافتراضية المعقولة متوفّرة، ولا ينبغي لك عادةً تغييرها.</p>
<p><strong><code>set processcount</code> <em>count</em></strong></p>
<p>اضبط العدد الأقصى لنقاط التحقّق على <em>count</em>. ونقاط التحقّق الأكثر تسهّل الرجوع بعيدًا في الزمن، لكنها تستهلك ذاكرة أكثر وتنشئ عمليات Unix أكثر.</p>
<p>ولأن أخذ نقاط التحقّق مكلف جدًا، فلا ينبغي أن يكون متكرّرًا أكثر من اللازم. وفي المقابل، يكون التنفيذ إلى الوراء أسرع كلّما أُخذت نقاط التحقّق بتكرار أكبر. وعلى وجه الخصوص، يكون التدرّج الأحادي إلى الوراء أسرع استجابةً عندما تكون نقاط تحقّق كثيرة قد أُخذت قبل الزمن الحالي بقليل. وللضبط الدقيق لاستراتيجية نقاط التحقّق، لا يأخذ المنقّح نقاط التحقّق بالوتيرة نفسها في الإزاحات الطويلة (مثل <code>run</code>) والقصيرة (مثل <code>step</code>). ويحتوي المتغيّران <code>bigstep</code> و<code>smallstep</code> على عدد الأحداث بين نقطتي تحقّق في كل حالة.</p>
<p><strong><code>set bigstep</code> <em>count</em></strong></p>
<p>اضبط عدد الأحداث بين نقطتي تحقّق للإزاحات الطويلة.</p>
<p><strong><code>set smallstep</code> <em>count</em></strong></p>
<p>اضبط عدد الأحداث بين نقطتي تحقّق للإزاحات القصيرة.</p>
<p>تعرض الأوامر التالية معلومات عن نقاط التحقّق والأحداث:</p>
<p><strong><code>info checkpoints</code></strong></p>
<p>اطبع قائمة بنقاط التحقّق.</p>
<p><strong><code>info events</code> [<em>module</em>]</strong></p>
<p>اطبع قائمة الأحداث في الوحدة المعطاة (الوحدة الحالية افتراضيًا).</p>
<h3 id="20810-user-defined-printers-الطابعات-المعرفة-من-المستخدم"><bdi>20.8.10 User-defined printers </bdi>(الطابعات المعرّفة من المستخدم)</h3>
<p>كما في النظام التفاعلي (القسم 14.2)، يستطيع المستخدم تسجيل دوال لطباعة قيم أنواع معيّنة. ولأسباب تقنية لا يستطيع المنقّح استدعاء دوال طباعة تقيم في البرنامج الجاري تنقيحه. ومن ثمّ يجب تحميل شيفرة دوال الطباعة صراحةً في المنقّح.</p>
<p><strong><code>load_printer &quot;</code><em>file-name</em><code>&quot;</code></strong></p>
<p>حمِّل في المنقّح ملف الكائنات <code>.cmo</code> أو <code>.cma</code> المشار إليه. ويُحمَّل الملف في بيئة تتألّف من المكتبة القياسية لـ OCaml وحدها مضافًا إليها التعريفات التي وفّرتها ملفات الكائنات المحمّلة سابقًا بواسطة <code>load_printer</code>. وإذا اعتمد هذا الملف على ملفات كائنات أخرى لم تُحمَّل بعد، حمّلها المنقّح تلقائيًا إن استطاع إيجادها في مسار البحث. ولا يملك الملف المحمّل وصولًا مباشرًا إلى وحدات البرنامج الجاري تنقيحه.</p>
<p><strong><code>install_printer</code> <em>printer-name</em></strong></p>
<p>سجِّل الدالة المسماة <em>printer-name</em> (وهي مسار قيمة) كطابعة للكائنات التي توافق أنواعها نوع وسيط الدالة. أي إن المنقّح يستدعي <em>printer-name</em> عندما يكون لديه كائن كهذا ليطبعه. ويجب أن تستعمل دالة الطباعة <em>printer-name</em> وحدة المكتبة <code>Format</code> لإنتاج خَرْجها، وإلا لن يقع خَرْجها في الموضع الصحيح ضمن القيم التي تطبعها حلقة النظام التفاعلي. ويجب أن يشير مسار القيمة <em>printer-name</em> إلى إحدى الدوال المعرّفة في ملفات الكائنات المحمّلة بواسطة <code>load_printer</code>، ولا يجوز أن يحيل إلى دوال البرنامج الجاري تنقيحه.</p>
<p><strong><code>remove_printer</code> <em>printer-name</em></strong></p>
<p>أزِل الدالة المسماة من جدول طابعات القيم.</p>
<h2 id="209-miscellaneous-commands-أوامر-متفرقة"><bdi>20.9 Miscellaneous commands </bdi>(أوامر متفرّقة)</h2>
<p><strong><code>list</code> [<em>module</em>] [<em>beginning</em>] [<em>end</em>]</strong></p>
<p>اسرد مصدر الوحدة <em>module</em>، من رقم السطر <em>beginning</em> إلى رقم السطر <em>end</em>. وبشكل افتراضي تُعرض 20 سطرًا من الوحدة الحالية، ابتداءً من عشرة أسطر قبل الموضع الحالي.</p>
<p><strong><code>source</code> <em>filename</em></strong></p>
<p>اقرأ أوامر المنقّح من السكربت <em>filename</em>.</p>
<h2 id="2010-running-the-debugger-under-emacs-تشغيل-المنقح-تحت-emacs"><bdi>20.10 Running the debugger under Emacs </bdi>(تشغيل المنقّح تحت Emacs)</h2>
<p>أكثر الطرق ملاءمةً للمستخدم في استعمال المنقّح هي تشغيله تحت Emacs بنمط OCaml المتوفّر عبر MELPA وأيضًا على <a href="https://github.com/ocaml/caml-mode"><code>https://github.com/ocaml/caml-mode</code></a>.</p>
<p>يُشغَّل منقّح OCaml تحت Emacs بالأمر <code>M-x camldebug</code>، مع اسم الملف التنفيذي <em>progname</em> المطلوب تنقيحه كوسيط. ويجري التواصل مع المنقّح في مخزن Emacs اسمه <code>*camldebug-</code><em>progname</em><code>*</code>. وتتوفّر إمكانات التحرير والتاريخ في نمط Shell للتفاعل مع المنقّح.</p>
<p>إضافةً إلى ذلك يعرض Emacs ملفات المصدر التي تحتوي الحدث الحالي (أي الموضع الحالي في تنفيذ البرنامج) ويبرز موضع الحدث. ويُحدَّث هذا العرض تزامنيًا مع فعل المنقّح.</p>
<p>وتتوفّر في مخزن <code>*camldebug-</code><em>progname</em><code>*</code> الارتباطات التالية لأكثر أوامر المنقّح شيوعًا:</p>
<p><strong><code>C-c C-s</code></strong></p>
<p>(الأمر <code>step</code>): نفِّذ البرنامج خطوة واحدة إلى الأمام.</p>
<p><strong><code>C-c C-k</code></strong></p>
<p>(الأمر <code>backstep</code>): نفِّذ البرنامج خطوة واحدة إلى الخلف.</p>
<p><strong><code>C-c C-n</code></strong></p>
<p>(الأمر <code>next</code>): نفِّذ البرنامج خطوة واحدة إلى الأمام، مع تجاوز استدعاءات الدوال.</p>
<p><strong>زر الفأرة الأوسط</strong></p>
<p>(الأمر <code>display</code>): اعرض القيمة المسمّاة <code>$</code><em>n</em> الواقعة تحت مؤشّر الفأرة (يدعم الاستعراض التدريجي لبنى البيانات الكبيرة).</p>
<p><strong><code>C-c C-p</code></strong></p>
<p>(الأمر <code>print</code>): اطبع قيمة المعرّف عند نقطة الإدراج.</p>
<p><strong><code>C-c C-d</code></strong></p>
<p>(الأمر <code>display</code>): اعرض قيمة المعرّف عند نقطة الإدراج.</p>
<p><strong><code>C-c C-r</code></strong></p>
<p>(الأمر <code>run</code>): نفِّذ البرنامج إلى الأمام حتى نقطة التوقّف التالية.</p>
<p><strong><code>C-c C-v</code></strong></p>
<p>(الأمر <code>reverse</code>): نفِّذ البرنامج إلى الخلف حتى آخر نقطة توقّف.</p>
<p><strong><code>C-c C-l</code></strong></p>
<p>(الأمر <code>last</code>): عُد خطوة واحدة في تاريخ الأوامر.</p>
<p><strong><code>C-c C-t</code></strong></p>
<p>(الأمر <code>backtrace</code>): اعرض الأثر العكسي لاستدعاءات الدوال.</p>
<p><strong><code>C-c C-f</code></strong></p>
<p>(الأمر <code>finish</code>): شغِّل إلى الأمام حتى تعود الدالة الحالية.</p>
<p><strong><code>C-c &lt;</code></strong></p>
<p>(الأمر <code>up</code>): اختر إطار المكدّس الواقع تحت الإطار الحالي.</p>
<p><strong><code>C-c &gt;</code></strong></p>
<p>(الأمر <code>down</code>): اختر إطار المكدّس الواقع فوق الإطار الحالي.</p>
<p>وفي كل المخازن في نمط تحرير OCaml تتوفّر أيضًا أوامر المنقّح التالية:</p>
<p><strong><code>C-x C-a C-b</code></strong></p>
<p>(الأمر <code>break</code>): اضبط نقطة توقّف عند الحدث الأقرب إلى نقطة الإدراج</p>
<p><strong><code>C-x C-a C-p</code></strong></p>
<p>(الأمر <code>print</code>): اطبع قيمة المعرّف عند نقطة الإدراج</p>
<p><strong><code>C-x C-a C-d</code></strong></p>
<p>(الأمر <code>display</code>): اعرض قيمة المعرّف عند نقطة الإدراج</p>
`,r={book:e,chapter:o,chapterTitle:n,slug:d,title:t,headings:p,html:c};export{e as book,o as chapter,n as chapterTitle,r as default,p as headings,c as html,d as slug,t as title};
