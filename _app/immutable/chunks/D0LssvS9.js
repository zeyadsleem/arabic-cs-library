const s="500-lines",o="ci",n="نظام تكامل مستمر",a="index",e="What is a Continuous Integration System? (نظام تكامل مستمر)",t=[{depth:2,id:"what-is-a-continuous-integration-system-ما-هو-نظام-التكامل-المستمر",text:"What is a Continuous Integration System? (ما هو نظام التكامل المستمر؟)"},{depth:2,id:"project-limitations-and-notes-قيود-المشروع-وملاحظاته",text:"Project Limitations and Notes (قيود المشروع وملاحظاته)"},{depth:2,id:"introduction-مقدمة",text:"Introduction (مقدّمة)"},{depth:3,id:"files-in-this-project-ملفات-هذا-المشروع",text:"Files in this Project (ملفات هذا المشروع)"},{depth:3,id:"initial-setup-التهيئة-الأولية",text:"Initial Setup (التهيئة الأولية)"},{depth:2,id:"the-components-المكونات",text:"The Components (المكوّنات)"},{depth:3,id:"the-repository-observer-repoobserverpy-مراقب-المستودع",text:"The Repository Observer (repo_observer.py) (مراقب المستودع)"},{depth:3,id:"the-dispatcher-dispatcherpy-المرسل",text:"The Dispatcher (dispatcher.py) (المرسِل)"},{depth:3,id:"the-test-runner-testrunnerpy-مشغل-الاختبارات",text:"The Test Runner (test_runner.py) (مشغّل الاختبارات)"},{depth:3,id:"control-flow-diagram-مخطط-تدفق-التحكم",text:"Control Flow Diagram (مخطّط تدفّق التحكّم)"},{depth:3,id:"running-the-code-تشغيل-الشيفرة",text:"Running the Code (تشغيل الشيفرة)"},{depth:2,id:"error-handling-معالجة-الأخطاء",text:"Error Handling (معالجة الأخطاء)"},{depth:2,id:"conclusion-الخلاصة",text:"Conclusion (الخلاصة)"},{depth:3,id:"per-commit-test-runs-تشغيل-الاختبارات-لكل-commit",text:"Per-Commit Test Runs (تشغيل الاختبارات لكل commit)"},{depth:3,id:"smarter-test-runners-مشغلو-اختبارات-أذكى",text:"Smarter Test Runners (مشغّلو اختبارات أذكى)"},{depth:3,id:"real-reporting-تقارير-حقيقية",text:"Real Reporting (تقارير حقيقية)"},{depth:3,id:"test-runner-manager-مدير-مشغلي-الاختبارات",text:"Test Runner Manager (مدير مشغّلي الاختبارات)"}],p=`<p><em>ماليني داس مهندسة برمجيات شغوفة بالتطوير السريع (لكن بأمان!) وبحلّ المسائل العابرة للتخصصات. عملت في موزيلا كمهندسة أدوات، وهي الآن تصقل مهاراتها في تويتش. تابعِ ماليني على <a href="https://twitter.com/malinidas">تويتر</a> أو على <a href="http://malinidas.com/">مدونتها</a>.</em></p>
<h2 id="what-is-a-continuous-integration-system-ما-هو-نظام-التكامل-المستمر"><bdi>What is a Continuous Integration System? </bdi>(ما هو نظام التكامل المستمر؟)</h2>
<p>عند تطوير البرمجيات، نريد أن نتمكّن من التحقّق من أن ميزاتنا الجديدة أو إصلاحاتنا للأخطاء آمنة وتعمل كما هو متوقّع. ونفعل ذلك بتشغيل اختبارات ضد شيفرتنا. وأحياناً ما يقوم المطوّرون بتشغيل الاختبارات محلياً للتحقّق من أن تغييراتهم آمنة، لكن قد لا يملك المطوّرون الوقت لاختبار شيفرتهم على كل نظام تعمل عليه برمجياتهم. وإضافةً إلى ذلك، ومع إضافة المزيد والمزيد من الاختبارات، يصبح الوقت اللازم لتشغيلها - حتى محلياً فحسب - أقلّ قابلية للاستمرار. ولهذا وُجدت أنظمة التكامل المستمر.</p>
<p>أنظمة التكامل المستمر (CI) هي أنظمة مخصَّصة لاختبار الشيفرة الجديدة. وعند إجراء commit على مستودع الشيفرة، يكون من مسؤولية نظام التكامل المستمر التحقّق من أن هذا الـ commit لن يكسر أي اختبارات. وللقيام بذلك، يجب أن يكون النظام قادراً على جلب التغييرات الجديدة، وتشغيل الاختبارات، والإبلاغ عن نتائجه. وكأي نظام آخر، ينبغي أن يكون مقاوماً الأعطال. وهذا يعني أن إذا أخفق أي جزء من النظام، فيجب أن يتمكّن من التعافي والمتابعة من تلك النقطة.</p>
<p>ينبغي أيضاً أن يتعامل نظام الاختبارات هذا مع الحمل (load) جيداً، حتى نتمكّن من الحصول على نتائج الاختبارات في وقت معقول في حال أُجري الـ commits أسرع مما يمكن تشغيل الاختبارات فيه. يمكننا تحقيق ذلك بتوزيع جهد الاختبار وتوازيه. وسيُظهر هذا المشروع نظام تكامل مستمر موزّعاً صغيراً وأساسياً، مصمَّماً بحيث يسهل توسيعه.</p>
<h2 id="project-limitations-and-notes-قيود-المشروع-وملاحظاته"><bdi>Project Limitations and Notes </bdi>(قيود المشروع وملاحظاته)</h2>
<p>يستخدم هذا المشروع Git بوصفه مستودعاً للشيفرة التي يلزم اختبارها. ولن تُستخدم سوى استدعاءات إدارة شيفرة المصدر القياسية، فإن كنت غير مألوف بـ Git لكنك مألوف بأنظمة إدارة إصدارات أخرى (VCS) مثل svn أو Mercurial، فما زال بإمكانك المتابعة.</p>
<p>نظراً لقيود طول الشيفرة وقيود unittest، بسّطتُ اكتشاف الاختبارات. سنشغّل <em>فقط</em> الاختبارات الموجودة في مجلد باسم <code>tests</code> داخل المستودع.</p>
<p>تراقب أنظمة التكامل المستمر مستودعاً رئيسياً (master) يكون مستضافاً عادةً على خادم ويب، لا محلياً على أنظمة ملفات التكامل المستمر. وفي حالة مثالنا، سنستخدم مستودعاً محلياً بدلاً من مستودع بعيد.</p>
<p>لا يلزم أن تعمل أنظمة التكامل المستمر وفق جدول زمني ثابت ومنتظم. ويمكنك أيضاً أن تجعلها تعمل كل بضع commits أو لكل commit. وفي حالة مثالنا، سيعمل نظام التكامل المستمر دورياً. وهذا يعني أنه إذا كان معدّاً للتحقّق من التغييرات كل خمس ثوانٍ، فسيشغّل الاختبارات ضد أحدث commit أُجري بعد انقضاء الخمس ثوانٍ. ولن يختبر كل commit أُجري خلال تلك الفترة، بل أحدث واحد فقط.</p>
<p>صُمِّم نظام التكامل المستمر هذا للتحقّق دورياً من التغييرات في مستودع. وفي أنظمة التكامل المستمر الواقعية، يمكنك أيضاً أن يتلقّى مراقب المستودع إشعاراً من مستودع مستضاف. فمثلاً تقدّم Github «خطّافات ما بعد الـ commit» (post-commit hooks) التي ترسل إشعارات إلى عنوان. وبهذا النموذج، يُستدعى مراقب المستودع من خادم الويب المستضاف على ذلك العنوان للاستجابة لذلك الإشعار. ولأن نمذجة هذا محلياً أمر معقّد، فإننا نستخدم نموذج المراقب، حيث يتحقّق مراقب المستودع من التغييرات بدلاً من أن يُبلَّغ بها.</p>
<p>ولأنظمة التكامل المستمر أيضاً جانب للإبلاغ، حيث يبلّغ مشغّل الاختبارات (test runner) عن نتائجه إلى مكوّن يتيحها للناس ليروها، ربما في صفحة ويب. ولتبسيط الأمر، يجمع هذا المشروع نتائج الاختبارات ويخزّنها في ملفات في نظام الملفات المحلي لعملية المرسِل (dispatcher).</p>
<p>لاحظ أن البنية التي يستخدمها نظام التكامل المستمر هذا ليست سوى احتمال من بين احتمالات كثيرة. وقد اختير هذا النهج لتبسيط دراسة الحالة هذه إلى ثلاثة مكوّنات رئيسية.</p>
<h2 id="introduction-مقدمة"><bdi>Introduction </bdi>(مقدّمة)</h2>
<p>يتكوّن الهيكل الأساسي لنظام تكامل مستمر من ثلاثة مكوّنات: مراقب، ومرسِل لمهام الاختبار، ومشغّل اختبارات. يراقب المراقب المستودع. وحين يلاحظ أن commit قد أُجري، يُشعر المرسِل. يبحث المرسِل بعدئذٍ عن مشغّل اختبارات ويعطيه رقم الـ commit ليختبره.</p>
<p>هناك طرق كثيرة لهندسة نظام تكامل مستمر. يمكننا أن يكون المراقب والمرسِل والمشغّل العملية نفسها على آلة واحدة. وهذا النمط محدود جداً إذ لا توجد معالجة للحمل، فإذا أُضيف إلى المستودع تغييرات أكثر مما يستطيع نظام التكامل المستمر استيعابه، فسيتراكم متأخر كبير. كما أن هذا النمط غير متسامح مع الأعطال على الإطلاق؛ فإذا تعطّلت الحاسوب الذي يعمل عليه أو حدث انقطاع في التيار الكهربائي، فلا توجد أنظمة احتياطية، ولن تعمل أي اختبارات. والنظام المثالي هو الذي يستطيع التعامل مع أكبر عدد من مهام الاختبار المطلوبة، وسيبذل قصارى جهده للتعويض عند تعطّل الآلات.</p>
<p>لبناء نظام تكامل مستمر متسامح مع الأعطال وقادر على تحمّل الحمل، في هذا المشروع، يصبح كل واحد من هذه المكوّنات عملية مستقلة به. وهذا يتيح لكل عملية أن تكون مستقلة عن غيرها، ويتيح لنا تشغيل نسخ متعددة من كل عملية. وهذا مفيد حين يكون لديك أكثر من مهمة اختبار يجب تشغيلها في الوقت نفسه. يمكننا عندئذٍ أن نشغّل عدة مشغّلات اختبار على التوازي، مما يتيح لنا تشغيل أكبر عدد من المهام حسب الحاجة، ويمنعنا من تراكم متأخر من الاختبارات في طابور الانتظار.</p>
<p>في هذا المشروع، لا تعمل هذه المكوّنات كعمليات منفصلة فحسب، بل إنها تتواصل أيضاً عبر المقابس (sockets)، مما يتيح لنا تشغيل كل عملية على آلة شبكية منفصلة. ويُسنَد عنوان مضيف/منفذ فريد لكل مكوّن، ويمكن لكل عملية أن تتواصل مع غيرها عبر إرسال رسائل على العناوين المسندة.</p>
<p>سيسمح هذا التصميم لنا بالتعامل مع أعطال الأجهزة أثناء حدوثها، عبر تفعيل بنية موزّعة. يمكننا أن يعمل المراقب على آلة، ومرسِل مهام الاختبار على أخرى، ومشغّلو الاختبارات على ثالثة، وكلها يتواصل بعضها مع بعض عبر الشبكة. وإذا تعطّلت أيّ من هذه الآلات، يمكننا جدولة آلة جديدة لتعمل على الشبكة، فيصبح النظام آمناً من الأعطال (fail-safe).</p>
<p>لا يشمل هذا المشروع شيفرة الاستعادة التلقائية، لأن ذلك يعتمد على بنية نظامك الموزّع، لكن في العالم الواقعي تُشغَّل أنظمة التكامل المستمر في بيئة موزّعة من هذا النوع حتى تتيّح لها ازدواجية في التحوّل (failover redundancy)، أي يمكننا التراجع إلى آلة احتياطية إذا أصبحت إحدى الآلات التي كانت تعمل عليها عملية معطّلة.</p>
<p>ولأغراض هذا المشروع، ستُشغَّل كل واحدة من هذه العمليات محلياً ويدوياً على منافذ محلية متمايزة.</p>
<h3 id="files-in-this-project-ملفات-هذا-المشروع"><bdi>Files in this Project </bdi>(ملفات هذا المشروع)</h3>
<p>يحتوي هذا المشروع على ملفات Python لكل واحد من هذه المكوّنات: مراقب المستودع \\newline (<code>repo_observer.py</code>)، ومرسِل مهام الاختبار (<code>dispatcher.py</code>)، ومشغّل الاختبارات \\newline (<code>test_runner.py</code>). وتتواصل هذه العمليات الثلاث مع بعضها باستخدام المقابس، ولأن شيفرة نقل المعلومات مشتركة بين جميعها، فهناك ملف <code>helpers.py</code> يحتوي عليها، فتستورد كل عملية دالة <code>communicate</code> من هناك بدلاً من تكرارها في الملف.</p>
<p>وهناك أيضاً ملفات سكربتات bash تستخدمها هذه العمليات. وتُستخدم هذه الملفات لتنفيذ أوامر bash وgit بطريقة أسهل من استخدام وحدات نظام التشغيل في Python باستمرار مثل <code>os</code> و<code>subprocess</code>.</p>
<p>وأخيراً، هناك مجلد <code>tests</code> يحتوي على اختبارَين نموذجيَين سيشغّلهما نظام التكامل المستمر. سيجح أحد الاختبارين ويفشل الآخر.</p>
<h3 id="initial-setup-التهيئة-الأولية"><bdi>Initial Setup </bdi>(التهيئة الأولية)</h3>
<p>بينما هذا نظام التكامل المستمر جاهز للعمل في نظام موزّع، فلنبدأ بتشغيل كل شيء محلياً على حاسوب واحد حتى نفهم كيف يعمل نظام التكامل المستمر من دون أن نضيف مخاطر مواجهة مشكلات متعلّقة بالشبكة. وإن رغبت في تشغيله في بيئة موزّعة، فيمكنك تشغيل كل مكوّن على آلة مستقلة.</p>
<p>تعمل أنظمة التكامل المستمر بتشغيل الاختبارات عبر كشف التغييرات في مستودع شيفرة، ولذلك، حتى نبدأ، سنحتاج إلى تهيئة المستودع الذي سيراقبه نظام التكامل المستمر.</p>
<p>لنسمِّه <code>test_repo</code>:</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">mkdir</span> test_repo 
$ <span class="hljs-built_in">cd</span> test_repo 
$ git init
</code></pre>
<p>سيكون هذا مستودعنا الرئيسي. هنا يودع المطورون شيفرتهم، لذا ينبغي أن يسحب نظام التكامل المستمر هذا المستودع ويفحص وجود commits، ثم يشغّل الاختبارات. والأمر الذي يفحص وجود commits جديدة هو مراقب المستودع.</p>
<p>يعمل مراقب المستودع عبر فحص الـ commits، ولذلك نحتاج إلى commit واحد على الأقل في المستودع الرئيسي. لنُنفّذ commit لاختباراتنا النموذجية حتى يتوفّر لدينا اختبارات نشغّلها.</p>
<p>انسخ مجلد <code>tests</code> من قاعدة الشيفرة هذه إلى <code>test_repo</code> ونفّذ له commit:</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">cp</span> -r /this/directory/tests /path/to/test_repo/ 
$ <span class="hljs-built_in">cd</span> /path/to/test\\_repo 
$ git add tests/ 
$ git commit -m ”add tests”
</code></pre>
<p>الآن لديك commit في المستودع الرئيسي.</p>
<p>سيحتاج مكوّن مراقب المستودع إلى نسخته الخاصة من الشيفرة، حتى يتمكّن من كشف متى أُجري commit جديد. لننشئ نسخة من مستودعنا الرئيسي ونسمّيها <code>test_repo_clone_obs</code>:</p>
<pre><code class="language-bash">$ git <span class="hljs-built_in">clone</span> /path/to/test_repo test_repo_clone_obs
</code></pre>
<p>وسيحتاج مشغّل الاختبارات أيضاً إلى نسخته الخاصة من الشيفرة، حتى يتمكّن من إجراء checkout للمستودع عند commit معيّن وتشغيل الاختبارات. لننشئ نسخة أخرى من مستودعنا الرئيسي ونسمّيها <code>test_repo_clone_runner</code>:</p>
<pre><code class="language-bash">$ git <span class="hljs-built_in">clone</span> /path/to/test_repo test_repo_clone_runner
</code></pre>
<h2 id="the-components-المكونات"><bdi>The Components </bdi>(المكوّنات)</h2>
<h3 id="the-repository-observer-repoobserverpy-مراقب-المستودع"><bdi>The Repository Observer (<code>repo_observer.py</code>) </bdi>(مراقب المستودع)</h3>
<p>يراقب مراقب المستودع مستودعاً ويشعر المرسِل عند رؤية commit جديد. ولكي يعمل مع جميع أنظمة إدارة الإصدارات (إذ ليس في كل أنظمة إدارة الإصدارات أنظمة إشعار مدمجة)، كُتب مراقب المستودع هذا بحيث يفحص المستودع دورياً بحثاً عن commits جديدة بدلاً من الاعتماد على نظام إدارة الإصدارات ليُشعره بأن تغييرات قد جرت.</p>
<p>سيستطلع المراقب المستودع دورياً، وحين يرى تغييراً سيخبر المرسِل بأحدث معرّف commit ليجري عليه الاختبارات. ويبحث المراقب عن commits جديدة عبر إيجاد معرّف الـ commit الحالي في مستودعه، ثم تحديث المستودع، وأخيراً إيجاد أحدث معرّف commit والمقارنة بينهما. ولأغراض هذا المثال، لن يوجّه المراقب إلا الاختبارات ضد أحدث commit. وهذا يعني أنه إذا أُجري commitان بين فحصين دوريين، فسيلتزم المراقب بتشغيل الاختبارات ضد أحدث commit فقط. عادةً ما يكتشف نظام التكامل المستمر كل الـ commits منذ آخر commit اختُبر، ويوجّه مشغّلو اختبارات لكل commit جديد، لكنني عدّلت هذا الافتراض من أجل البساطة.</p>
<p>يجب أن يعرف المراقب أي مستودع يراقبه. وقد أنشأنا سابقاً نسخة من مستودعنا في <code>/path/to/test_repo_clone_obs</code>. وسيستخدم المراقب هذه النسخة لكشف التغييرات. ولكي يتمكّن مراقب المستودع من استخدام هذه النسخة، نمرّر له المسار عند استدعاء ملف <code>repo_observer.py</code>. وسيستخدم مراقب المستودع هذه النسخة للسحب من المستودع الرئيسي.</p>
<p>يجب أن نمرّر للمراقب أيضاً عنوان المرسِل، ليتمكّن المراقب من إرسال الرسائل إليه. حين تبدأ مراقب المستودع، يمكنك تمرير عنوان خادم المرسِل باستخدام وسطر الأمر <code>--dispatcher-server</code>. وإن لم تمرّره، فسيفترض العنوان الافتراضي <code>localhost:8888</code>.</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">poll</span>():
    parser = argparse.ArgumentParser()
    parser.add_argument(<span class="hljs-string">&quot;--dispatcher-server&quot;</span>,
                        <span class="hljs-built_in">help</span>=<span class="hljs-string">&quot;dispatcher host:port, &quot;</span> \\
                        <span class="hljs-string">&quot;by default it uses localhost:8888&quot;</span>,
                        default=<span class="hljs-string">&quot;localhost:8888&quot;</span>,
                        action=<span class="hljs-string">&quot;store&quot;</span>)
    parser.add_argument(<span class="hljs-string">&quot;repo&quot;</span>, metavar=<span class="hljs-string">&quot;REPO&quot;</span>, <span class="hljs-built_in">type</span>=<span class="hljs-built_in">str</span>,
                        <span class="hljs-built_in">help</span>=<span class="hljs-string">&quot;path to the repository this will observe&quot;</span>)
    args = parser.parse_args()
    dispatcher_host, dispatcher_port = args.dispatcher_server.split(<span class="hljs-string">&quot;:&quot;</span>)
</code></pre>
<p>وبعد استدعاء ملف مراقب المستودع، يبدأ الدالة <code>poll()</code>. وهذه الدالة تحلّل وسائط سطر الأمر، ثم تشغّل حلقة <code>while</code> لا نهائية. وتُستخدم حلقة <code>while</code> لفحص المستودع دورياً بحثاً عن تغييرات. وأول ما تفعله هو استدعاء سكربت Bash المسمّى <code>update_repo.sh</code> <sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>.</p>
<pre><code class="language-python">    <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
        <span class="hljs-keyword">try</span>:
            <span class="hljs-comment"># call the bash script that will update the repo and check</span>
            <span class="hljs-comment"># for changes. If there&#x27;s a change, it will drop a .commit_id file</span>
            <span class="hljs-comment"># with the latest commit in the current working directory</span>
            subprocess.check_output([<span class="hljs-string">&quot;./update_repo.sh&quot;</span>, args.repo])
        <span class="hljs-keyword">except</span> subprocess.CalledProcessError <span class="hljs-keyword">as</span> e:
            <span class="hljs-keyword">raise</span> Exception(<span class="hljs-string">&quot;Could not update and check repository. &quot;</span> +
                            <span class="hljs-string">&quot;Reason: %s&quot;</span> % e.output)
</code></pre>
<p>يُستخدم ملف <code>update_repo.sh</code> لتحديد أي commits جديدة وإعلام مراقب المستودع بها. وهو يفعل ذلك بتسجيل معرّف الـ commit الذي نعلمه حالياً، ثم سحب المستودع، ثم فحص أحدث معرّف commit. فإن تطابقا، فلا تغييرات قد جرت، فلا يحتاج مراقب المستودع إلى فعل شيء، أما إذا اختلف معرّف الـ commit، فنعلم أن commit جديداً قد أُجري. وفي هذه الحالة، سينشئ <code>update_repo.sh</code> ملفاً اسمه <code>.commit_id</code> يُخزَّن فيه أحدث معرّف commit.</p>
<p>إليك تفصيل <code>update_repo.sh</code> خطوةً بخطوة. أولاً، يسحب السكربت ملف <code>run_or_fail.sh</code>، الذي يوفّر دالة المساعدة <code>run_or_fail</code> المستخدَمة في جميع سكربتات الصدفة لدينا. وتُستخدم هذه الدالة لتشغيل الأمر المُعطى، أو الفشل برسالة الخطأ المُعطاة.</p>
<pre><code class="language-bash"><span class="hljs-meta">#!/bin/bash</span>

<span class="hljs-built_in">source</span> run_or_fail.sh 
</code></pre>
<p>بعد ذلك، يحاول السكربت إزالة ملف باسم <code>.commit_id</code>. وبما أن <code>updaterepo.sh</code> يُستدعى إلى ما لا نهاية من ملف <code>repo_observer.py</code>، فإن كنا كنا نعرف مسبقاً بوجود commit جديد سابقاً، فقد أُنشئ <code>.commit_id</code>، لكنه يحمل commit سبق أن اختبرناه. لذلك نريد إزالة ذلك الملف وإنشاء ملف جديد فقط عند العثور على commit جديد.</p>
<pre><code class="language-bash">bash <span class="hljs-built_in">rm</span> -f .commit_id 
</code></pre>
<p>وبعد إزالة الملف (إن كان موجوداً)، يتحقّق من أن المستودع الذي نراقبه موجود، ثم يعيد ضبطه إلى أحدث commit، تحسّباً لأي شيء جعله خارج التزامن.</p>
<pre><code class="language-bash">run_or_fail <span class="hljs-string">&quot;Repository folder not found!&quot;</span> <span class="hljs-built_in">pushd</span> <span class="hljs-variable">$1</span> 1&gt; /dev/null
run_or_fail <span class="hljs-string">&quot;Could not reset git&quot;</span> git reset --hard HEAD
</code></pre>
<p>ثم يستدعي <code>git log</code> ويحلّل المخرجات، بحثاً عن أحدث معرّف commit.</p>
<pre><code class="language-bash">COMMIT=$(run_or_fail <span class="hljs-string">&quot;Could not call &#x27;git log&#x27; on repository&quot;</span> git <span class="hljs-built_in">log</span> -n1)
<span class="hljs-keyword">if</span> [ $? != 0 ]; <span class="hljs-keyword">then</span>
  <span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;Could not call &#x27;git log&#x27; on repository&quot;</span>
  <span class="hljs-built_in">exit</span> 1
<span class="hljs-keyword">fi</span>
COMMIT_ID=\`<span class="hljs-built_in">echo</span> <span class="hljs-variable">$COMMIT</span> | awk <span class="hljs-string">&#x27;{ print $2 }&#x27;</span>\`
</code></pre>
<p>ثم يسحب المستودع، فيحصل على أي تغييرات حديثة، ثم يأخذ أحدث معرّف commit.</p>
<pre><code class="language-bash">run_or_fail <span class="hljs-string">&quot;Could not pull from repository&quot;</span> git pull
COMMIT=$(run_or_fail <span class="hljs-string">&quot;Could not call &#x27;git log&#x27; on repository&quot;</span> git <span class="hljs-built_in">log</span> -n1)
<span class="hljs-keyword">if</span> [ $? != 0 ]; <span class="hljs-keyword">then</span>
  <span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;Could not call &#x27;git log&#x27; on repository&quot;</span>
  <span class="hljs-built_in">exit</span> 1
<span class="hljs-keyword">fi</span>
NEW_COMMIT_ID=\`<span class="hljs-built_in">echo</span> <span class="hljs-variable">$COMMIT</span> | awk <span class="hljs-string">&#x27;{ print $2 }&#x27;</span>\`
</code></pre>
<p>وأخيراً، إذا لم يطابق معرّف الـ commit المعرّف السابق، فنعرف لدينا commits جديدة ought to نتحقّق منها، ولذلك يخزّن السكربت أحدث معرّف commit في ملف <code>.commit_id</code>.</p>
<pre><code class="language-bash"><span class="hljs-comment"># if the id changed, then write it to a file</span>
<span class="hljs-keyword">if</span> [ <span class="hljs-variable">$NEW_COMMIT_ID</span> != <span class="hljs-variable">$COMMIT_ID</span> ]; <span class="hljs-keyword">then</span>
  <span class="hljs-built_in">popd</span> 1&gt; /dev/null
  <span class="hljs-built_in">echo</span> <span class="hljs-variable">$NEW_COMMIT_ID</span> &gt; .commit_id
<span class="hljs-keyword">fi</span>
</code></pre>
<p>وحين ينتهي <code>update_repo.sh</code> من العمل في <code>repo_observer.py</code>، يفحص مراقب المستودع وجود ملف <code>.commit_id</code>. فإن كان الملف موجوداً، فنعرف لدينا commit جديد، وعلينا إبلاغ المرسِل كي يبدأ الاختبارات. وسيتحقّق مراقب المستودع من حالة خادم المرسِل عبر الاتصال به وإرسال طلب <code>status</code>، للتأكّد من عدم وجود مشاكل معه، ومن أنه جاهز لاستقبال التعليمات.</p>
<pre><code class="language-python">        <span class="hljs-keyword">if</span> os.path.isfile(<span class="hljs-string">&quot;.commit_id&quot;</span>):
            <span class="hljs-keyword">try</span>:
                response = helpers.communicate(dispatcher_host,
                                               <span class="hljs-built_in">int</span>(dispatcher_port),
                                               <span class="hljs-string">&quot;status&quot;</span>)
            <span class="hljs-keyword">except</span> socket.error <span class="hljs-keyword">as</span> e:
                <span class="hljs-keyword">raise</span> Exception(<span class="hljs-string">&quot;Could not communicate with dispatcher server: %s&quot;</span> % e)
</code></pre>
<p>فإن استجاب بـ <code>OK</code>، فإن مراقب المستودع يفتح ملف <code>.commit_id</code>، ويقرأ أحدث معرّف commit ويرسل ذلك المعرّف إلى المرسِل، باستخدام طلب <code>dispatch:&lt;commit ID&gt;</code>. ثم ينام خمس ثوانٍ ويعيد العملية. وسنحاول مرة أخرى بعد خمس ثوانٍ أيضاً إن حدث خطأ ما في الطريق.</p>
<pre><code class="language-python">            <span class="hljs-keyword">if</span> response == <span class="hljs-string">&quot;OK&quot;</span>:
                commit = <span class="hljs-string">&quot;&quot;</span>
                <span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;.commit_id&quot;</span>, <span class="hljs-string">&quot;r&quot;</span>) <span class="hljs-keyword">as</span> f:
                    commit = f.readline()
                response = helpers.communicate(dispatcher_host,
                                               <span class="hljs-built_in">int</span>(dispatcher_port),
                                               <span class="hljs-string">&quot;dispatch:%s&quot;</span> % commit)
                <span class="hljs-keyword">if</span> response != <span class="hljs-string">&quot;OK&quot;</span>:
                    <span class="hljs-keyword">raise</span> Exception(<span class="hljs-string">&quot;Could not dispatch the test: %s&quot;</span> %
                    response)
                <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;dispatched!&quot;</span>
            <span class="hljs-keyword">else</span>:
                <span class="hljs-keyword">raise</span> Exception(<span class="hljs-string">&quot;Could not dispatch the test: %s&quot;</span> %
                response)
        time.sleep(<span class="hljs-number">5</span>)
</code></pre>
<p>وسيكرر مراقب المستودع هذه العملية إلى الأبد، حتى تقتل العملية عبر \\newline <code>KeyboardInterrupt</code> (Ctrl+c)، أو عبر إرسال إشارة قتل إليها.</p>
<h3 id="the-dispatcher-dispatcherpy-المرسل"><bdi>The Dispatcher (<code>dispatcher.py</code>) </bdi>(المرسِل)</h3>
<p>المرسِل خدمة منفصلة تُستخدم لتفويض مهام الاختبار. يستمع على منفذ للطلبات الواردة من مشغّلي الاختبارات ومن مراقب المستودع. وهو يتيح لمشغّلي الاختبارات أن يسجّلوا أنفسهم، وحين يُعطى معرّف commit من مراقب المستودع، يوجّه مشغّل اختبار ضد الـ commit الجديد. كما أنه يتعامل بسلاسة مع أي مشاكل في مشغّلي الاختبارات، ويعيد توزيع معرّف الـ commit على مشغّل اختبارات جديد إذا حدث خطأ ما.</p>
<p>حين يُنفَّذ <code>dispatch.py</code>، تُستدعى الدالة <code>serve</code>. وهي أولاً تحلّل الوسائط التي تتيح لك تحديد مضيف المرسِل ومنفذه:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">serve</span>():
    parser = argparse.ArgumentParser()
    parser.add_argument(<span class="hljs-string">&quot;--host&quot;</span>,
                        <span class="hljs-built_in">help</span>=<span class="hljs-string">&quot;dispatcher&#x27;s host, by default it uses localhost&quot;</span>,
                        default=<span class="hljs-string">&quot;localhost&quot;</span>,
                        action=<span class="hljs-string">&quot;store&quot;</span>)
    parser.add_argument(<span class="hljs-string">&quot;--port&quot;</span>,
                        <span class="hljs-built_in">help</span>=<span class="hljs-string">&quot;dispatcher&#x27;s port, by default it uses 8888&quot;</span>,
                        default=<span class="hljs-number">8888</span>,
                        action=<span class="hljs-string">&quot;store&quot;</span>)
    args = parser.parse_args()
</code></pre>
<p>وهذا يشغّل خادم المرسِل، وخيطين آخرين. يشغّل أحد الخيطين الدالة <code>runner_checker</code>، ويشغّل الآخر الدالة <code>redistribute</code>.</p>
<pre><code class="language-python">    server = ThreadingTCPServer((args.host, <span class="hljs-built_in">int</span>(args.port)), DispatcherHandler)
    <span class="hljs-built_in">print</span> \`serving on %s:%s\` % (args.host, <span class="hljs-built_in">int</span>(args.port))

    ...

    runner_heartbeat = threading.Thread(target=runner_checker, args=(server,))
    redistributor = threading.Thread(target=redistribute, args=(server,))
    <span class="hljs-keyword">try</span>:
        runner_heartbeat.start()
        redistributor.start()
        <span class="hljs-comment"># Activate the server; this will keep running until you</span>
        <span class="hljs-comment"># interrupt the program with Ctrl+C or Cmd+C</span>
        server.serve_forever()
    <span class="hljs-keyword">except</span> (KeyboardInterrupt, Exception):
        <span class="hljs-comment"># if any exception occurs, kill the thread</span>
        server.dead = <span class="hljs-literal">True</span>
        runner_heartbeat.join()
        redistributor.join()

</code></pre>
<p>تستطلع الدالة <code>runner_checker</code> كل مشغّل اختبار مسجَّل دورياً للتأكّد من أنه ما زال يستجيب. فإن أصبح أحدها غير مستجيب، فسيُزال ذلك المشغّل من المجموعة (pool) وسيُوجَّه معرّف الـ commit الخاص به إلى المشغّل المتاح التالي. وستسجّل الدالة معرّف الـ commit في المتغيّر <code>pending_commits</code>.</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">runner_checker</span>(<span class="hljs-params">server</span>):
        <span class="hljs-keyword">def</span> <span class="hljs-title function_">manage_commit_lists</span>(<span class="hljs-params">runner</span>):
            <span class="hljs-keyword">for</span> commit, assigned_runner <span class="hljs-keyword">in</span> server.dispatched_commits.iteritems():
                <span class="hljs-keyword">if</span> assigned_runner == runner:
                    <span class="hljs-keyword">del</span> server.dispatched_commits[commit]
                    server.pending_commits.append(commit)
                    <span class="hljs-keyword">break</span>
            server.runners.remove(runner)
        <span class="hljs-keyword">while</span> <span class="hljs-keyword">not</span> server.dead:
            time.sleep(<span class="hljs-number">1</span>)
            <span class="hljs-keyword">for</span> runner <span class="hljs-keyword">in</span> server.runners:
                s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
                <span class="hljs-keyword">try</span>:
                    response = helpers.communicate(runner[<span class="hljs-string">&quot;host&quot;</span>],
                                                   <span class="hljs-built_in">int</span>(runner[<span class="hljs-string">&quot;port&quot;</span>]),
                                                   <span class="hljs-string">&quot;ping&quot;</span>)
                    <span class="hljs-keyword">if</span> response != <span class="hljs-string">&quot;pong&quot;</span>:
                        <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;removing runner %s&quot;</span> % runner
                        manage_commit_lists(runner)
                <span class="hljs-keyword">except</span> socket.error <span class="hljs-keyword">as</span> e:
                    manage_commit_lists(runner)
</code></pre>
<p>تُستخدم الدالة <code>redistribute</code> لتوجيه معرّفات الـ commits المسجَّلة في <code>pending_commits</code>. وحين تعمل <code>redistribute</code>، فإنها تفحص ما إذا كانت هناك معرّفات commits في <code>pending_commits</code>. فإن وُجدت، تستدعي الدالة <code>dispatch_tests</code> بمعرّف الـ commit.</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">redistribute</span>(<span class="hljs-params">server</span>):
        <span class="hljs-keyword">while</span> <span class="hljs-keyword">not</span> server.dead:
            <span class="hljs-keyword">for</span> commit <span class="hljs-keyword">in</span> server.pending_commits:
                <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;running redistribute&quot;</span>
                <span class="hljs-built_in">print</span> server.pending_commits
                dispatch_tests(server, commit)
                time.sleep(<span class="hljs-number">5</span>)
</code></pre>
<p>تُستخدم الدالة <code>dispatch_tests</code> للعثور على مشغّل اختبار متاح من مجموعة المشغّلين المسجّلين. فإن وُجد أحدهم، فسيرسل إليه رسالة <code>runtest</code> تحمل معرّف الـ commit. وإن لم يكن أي منهم متاحاً حالياً، فستنتظر ثانيتين وتعيد هذه العملية. وبعد التوجيه، تسجّل أي معرّف commit يجري اختباره بواسطة أي مشغّل اختبار في المتغيّر <code>dispatched_commits</code>. وإذا كان معرّف الـ commit موجوداً في المتغيّر <code>pending_commits</code>، فإن <code>dispatch_tests</code> ستزيله لأنه أُعيد توجيهه بنجاح.</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">dispatch_tests</span>(<span class="hljs-params">server, commit_id</span>):
    <span class="hljs-comment"># <span class="hljs-doctag">NOTE:</span> usually we don&#x27;t run this forever</span>
    <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
        <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;trying to dispatch to runners&quot;</span>
        <span class="hljs-keyword">for</span> runner <span class="hljs-keyword">in</span> server.runners:
            response = helpers.communicate(runner[<span class="hljs-string">&quot;host&quot;</span>],
                                           <span class="hljs-built_in">int</span>(runner[<span class="hljs-string">&quot;port&quot;</span>]),
                                           <span class="hljs-string">&quot;runtest:%s&quot;</span> % commit_id)
            <span class="hljs-keyword">if</span> response == <span class="hljs-string">&quot;OK&quot;</span>:
                <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;adding id %s&quot;</span> % commit_id
                server.dispatched_commits[commit_id] = runner
                <span class="hljs-keyword">if</span> commit_id <span class="hljs-keyword">in</span> server.pending_commits:
                    server.pending_commits.remove(commit_id)
                <span class="hljs-keyword">return</span>
        time.sleep(<span class="hljs-number">2</span>)
</code></pre>
<p>يستخدم خادم المرسِل وحدة <code>SocketServer</code>، وهي خادم بسيط جداً جزء من المكتبة القياسية. وهناك أربعة أنواع أساسية من الخوادم في وحدة <code>SocketServer</code>: <code>TCP</code> و<code>UDP</code> و<code>UnixStreamServer</code> و<code>UnixDatagramServer</code>. وسنستخدم خادم مقابس مبني على TCP حتى نتمكّن من ضمان تدفّقات بيانات متّصلة ومرتّبة بين الخوادم، إذ لا يضمن UDP ذلك.</p>
<p>لا يستطيع خادم <code>TCPServer</code> الافتراضي الذي توفّره <code>SocketServer</code> التعامل مع أكثر من طلب في الوقت نفسه، لذلك لا يستطيع التعامل مع الحالة التي يكون فيها المرسِل يتحدث إلى اتصال ما، لنقل من مشغّل اختبار، ثم يأتي اتصال جديد، لنقل من مراقب المستودع. وإذا حدث ذلك، لاضطر مراقب المستودع إلى انتظار انتهاء الاتصال الأول وانفصاله قبل أن يُخدَم. وهذا ليس مثالياً لحالتنا، إذ يجب أن يكون خادم المرسِل قادراً على التواصل مباشرةً وسريعاً مع جميع مشغّلي الاختبارات ومراقب المستودع.</p>
<p>كي يتعامل خادم المرسِل مع الاتصالات المتزامنة، فهو يستخدم الصنف المخصّص <code>ThreadingTCPServer</code> \\newline، الذي يضيف قدرة الخيوط (threading) إلى <code>SocketServer</code> الافتراضي. وهذا يعني أن في كل مرة يستقبل فيها المرسِل طلب اتصال، فإنه يشغّل عملية جديدة خصيصاً لذلك الاتصال. ويتيح ذلك للمرسِل التعامل مع طلبات متعددة في الوقت نفسه.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">ThreadingTCPServer</span>(SocketServer.ThreadingMixIn, SocketServer.TCPServer):
    runners = [] <span class="hljs-comment"># Keeps track of test runner pool</span>
    dead = <span class="hljs-literal">False</span> <span class="hljs-comment"># Indicate to other threads that we are no longer running</span>
    dispatched_commits = {} <span class="hljs-comment"># Keeps track of commits we dispatched</span>
    pending_commits = [] <span class="hljs-comment"># Keeps track of commits we have yet to dispatch</span>
</code></pre>
<p>يعمل خادم المرسِل عبر تعريف معالِجات لكل طلب. وقد عُرِّف هذا بالصنف <code>DispatcherHandler</code> الذي يرث من <code>BaseRequestHandler</code> في <code>SocketServer</code>. ولا يحتاج هذا الصنف الأساسي إلّا أن نعرّف دالة <code>handle</code>، التي ستُستدعى كلما طُلب اتصال. ودالة <code>handle</code> المعرَّفة في <code>DispatcherHandler</code> هي معالِجنا المخصّص، وسيتم استدعاؤها عند كل اتصال. فهي تنظر في طلب الاتصال الوارد (حيث <code>self.request</code> يحمل معلومات الطلب)، وتستخرج الأمر المطلوب منها.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">DispatcherHandler</span>(SocketServer.BaseRequestHandler):
    <span class="hljs-string">&quot;&quot;&quot;
    The RequestHandler class for our dispatcher.
    This will dispatch test runners against the incoming commit
    and handle their requests and test results
    &quot;&quot;&quot;</span>
    command_re = re.<span class="hljs-built_in">compile</span>(<span class="hljs-string">r&quot;(\\w+)(:.+)*&quot;</span>)
    BUF_SIZE = <span class="hljs-number">1024</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">handle</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.data = <span class="hljs-variable language_">self</span>.request.recv(<span class="hljs-variable language_">self</span>.BUF_SIZE).strip()
        command_groups = <span class="hljs-variable language_">self</span>.command_re.<span class="hljs-keyword">match</span>(<span class="hljs-variable language_">self</span>.data)
        <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> command_groups:
            <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;Invalid command&quot;</span>)
            <span class="hljs-keyword">return</span>
        command = command_groups.group(<span class="hljs-number">1</span>)
</code></pre>
<p>وهو يتعامل مع أربعة أوامر: <code>status</code> و<code>register</code> و<code>dispatch</code> و<code>results</code>. ويُستخدم <code>status</code> للتحقّق مما إذا كان خادم المرسِل يعمل.</p>
<pre><code class="language-python">        <span class="hljs-keyword">if</span> command == <span class="hljs-string">&quot;status&quot;</span>:
            <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;in status&quot;</span>
            <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;OK&quot;</span>)
</code></pre>
<p>وحتى يفعل المرسِل شيئاً مفيداً، يلزمه أن يكون لديه مشغّل اختبار واحد مسجَّل على الأقل. فعند استدعاء الأمر register على زوج مضيف:منفذ، فإنه يخزّن معلومات المشغّل في قائمة (الكائن runners المرتبط بكائن <code>ThreadingTCPServer</code>) ليتمكّن من التواصل مع المشغّل لاحقاً، حين يحتاج إلى إعطائه معرّف commit ليجري عليه الاختبارات.</p>
<pre><code class="language-python">        <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;register&quot;</span>:
            <span class="hljs-comment"># Add this test runner to our pool</span>
            <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;register&quot;</span>
            address = command_groups.group(<span class="hljs-number">2</span>)
            host, port = re.findall(<span class="hljs-string">r&quot;:(\\w*)&quot;</span>, address)
            runner = {<span class="hljs-string">&quot;host&quot;</span>: host, <span class="hljs-string">&quot;port&quot;</span>:port}
            <span class="hljs-variable language_">self</span>.server.runners.append(runner)
            <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;OK&quot;</span>)
</code></pre>
<p>ويستخدم مراقب المستودع الأمر <code>dispatch</code> لتوجيه مشغّل اختبار ضد commit. وصيغة هذا الأمر هي <code>dispatch:&lt;commit ID&gt;</code>. ويستخرج المرسِل معرّف الـ commit من هذه الرسالة ويرسله إلى مشغّل الاختبار.</p>
<pre><code class="language-python">        <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;dispatch&quot;</span>:
            <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;going to dispatch&quot;</span>
            commit_id = command_groups.group(<span class="hljs-number">2</span>)[<span class="hljs-number">1</span>:]
            <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> <span class="hljs-variable language_">self</span>.server.runners:
                <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;No runners are registered&quot;</span>)
            <span class="hljs-keyword">else</span>:
                <span class="hljs-comment"># The coordinator can trust us to dispatch the test</span>
                <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;OK&quot;</span>)
                dispatch_tests(<span class="hljs-variable language_">self</span>.server, commit_id)
</code></pre>
<p>ويستخدم مشغّل الاختبار الأمر <code>results</code> للإبلاغ عن نتائج جولة اختبار منتهية. وصيغة هذا الأمر هي <code>results:&lt;commit ID&gt;:&lt;length of results data in bytes&gt;:&lt;results&gt;</code>. ويُستخدم <code>&lt;commit ID&gt;</code> لتحديد معرّف الـ commit الذي جُرّيت عليه الاختبارات. ويُستخدم <code>&lt;length of results data in bytes&gt;</code> لمعرفة حجم المخزن المؤقت (buffer) اللازم لبيانات النتائج. وأخيراً، يحمل <code>&lt;results&gt;</code> مخرجات النتائج الفعلية.</p>
<pre><code class="language-python">        <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;results&quot;</span>:
            <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;got test results&quot;</span>
            results = command_groups.group(<span class="hljs-number">2</span>)[<span class="hljs-number">1</span>:]
            results = results.split(<span class="hljs-string">&quot;:&quot;</span>)
            commit_id = results[<span class="hljs-number">0</span>]
            length_msg = <span class="hljs-built_in">int</span>(results[<span class="hljs-number">1</span>])
            <span class="hljs-comment"># 3 is the number of &quot;:&quot; in the sent command</span>
            remaining_buffer = <span class="hljs-variable language_">self</span>.BUF_SIZE - \\
                (<span class="hljs-built_in">len</span>(command) + <span class="hljs-built_in">len</span>(commit_id) + <span class="hljs-built_in">len</span>(results[<span class="hljs-number">1</span>]) + <span class="hljs-number">3</span>)
            <span class="hljs-keyword">if</span> length_msg &gt; remaining_buffer:
                <span class="hljs-variable language_">self</span>.data += <span class="hljs-variable language_">self</span>.request.recv(length_msg - remaining_buffer).strip()
            <span class="hljs-keyword">del</span> <span class="hljs-variable language_">self</span>.server.dispatched_commits[commit_id]
            <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> os.path.exists(<span class="hljs-string">&quot;test_results&quot;</span>):
                os.makedirs(<span class="hljs-string">&quot;test_results&quot;</span>)
            <span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;test_results/%s&quot;</span> % commit_id, <span class="hljs-string">&quot;w&quot;</span>) <span class="hljs-keyword">as</span> f:
                data = <span class="hljs-variable language_">self</span>.data.split(<span class="hljs-string">&quot;:&quot;</span>)[<span class="hljs-number">3</span>:]
                data = <span class="hljs-string">&quot;\\n&quot;</span>.join(data)
                f.write(data)
            <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;OK&quot;</span>)
</code></pre>
<h3 id="the-test-runner-testrunnerpy-مشغل-الاختبارات"><bdi>The Test Runner (<code>test_runner.py</code>) </bdi>(مشغّل الاختبارات)</h3>
<p>مشغّل الاختبارات مسؤول عن تشغيل الاختبارات ضد معرّف commit معيّن والإبلاغ عن النتائج. وهو يتواصل فقط مع خادم المرسِل، المسؤول عن إعطائه معرّفات الـ commits التي يجري عليها الاختبارات، والمسؤول عن تلقّي نتائج الاختبارات.</p>
<p>حين يُستدعى ملف <code>test_runner.py</code>، فإنه يستدعي الدالة <code>serve</code> التي تشغّل خادم مشغّل الاختبارات، وتبدأ أيضاً خيطاً لتشغيل الدالة <code>dispatcher_checker</code>. ولأن عملية بدء التشغيل هذه مشابهة جداً لتلك الموصوفة في <code>repo_observer.py</code> و<code>dispatcher.py</code>، فإننا نتخطّى الوصف هنا.</p>
<p>تستطلع الدالة <code>dispatcher_checker</code> خادم المرسِل كل خمس ثوانٍ للتأكّد من أنه ما زال يعمل. وهذا مهم لإدارة الموارد. فإذا تعطّل المرسِل، فإن مشغّل الاختبارات سيتوقّف عن العمل، إذ لن يكون قادراً على إنجاز أي عمل ذي معنى في غياب مرسِل يعطيه عملاً أو يبلّغه بالنتائج.</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">dispatcher_checker</span>(<span class="hljs-params">server</span>):
        <span class="hljs-keyword">while</span> <span class="hljs-keyword">not</span> server.dead:
            time.sleep(<span class="hljs-number">5</span>)
            <span class="hljs-keyword">if</span> (time.time() - server.last_communication) &gt; <span class="hljs-number">10</span>:
                <span class="hljs-keyword">try</span>:
                    response = helpers.communicate(
                                       server.dispatcher_server[<span class="hljs-string">&quot;host&quot;</span>],
                                       <span class="hljs-built_in">int</span>(server.dispatcher_server[<span class="hljs-string">&quot;port&quot;</span>]),
                                       <span class="hljs-string">&quot;status&quot;</span>)
                    <span class="hljs-keyword">if</span> response != <span class="hljs-string">&quot;OK&quot;</span>:
                        <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;Dispatcher is no longer functional&quot;</span>
                        server.shutdown()
                        <span class="hljs-keyword">return</span>
                <span class="hljs-keyword">except</span> socket.error <span class="hljs-keyword">as</span> e:
                    <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;Can&#x27;t communicate with dispatcher: %s&quot;</span> % e
                    server.shutdown()
                    <span class="hljs-keyword">return</span>
</code></pre>
<p>مشغّل الاختبارات هو <code>ThreadingTCPServer</code>، مثل خادم المرسِل. وهو يحتاج إلى الخيوط (threading) لأن المرسِل ليس سيعطيه معرّف commit ليشغّله فحسب، بل سيستطلعه دورياً للتحقّق من أنه ما زال يعمل أثناء تشغيله للاختبارات.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">ThreadingTCPServer</span>(SocketServer.ThreadingMixIn, SocketServer.TCPServer):
    dispatcher_server = <span class="hljs-literal">None</span> <span class="hljs-comment"># Holds the dispatcher server host/port information</span>
    last_communication = <span class="hljs-literal">None</span> <span class="hljs-comment"># Keeps track of last communication from dispatcher</span>
    busy = <span class="hljs-literal">False</span> <span class="hljs-comment"># Status flag</span>
    dead = <span class="hljs-literal">False</span> <span class="hljs-comment"># Status flag</span>
</code></pre>
<p>يبدأ تدفّق التواصل بطلب المرسِل من المشغّل أن يقبل معرّف commit ليشغّله. فإن كان مشغّل الاختبارات مستعداً لتشغيل المهمة، فإنه يستجيب بإيصال إلى خادم المرسِل، الذي يغلق عندئذٍ الاتصال. وكي يتمكّن خادم مشغّل الاختبارات من تشغيل الاختبارات وقبول المزيد من الطلبات من المرسِل معاً، فإنه يبدأ مهمة الاختبار المطلوبة في خيط جديد.</p>
<p>وهذا يعني أنه حين يقدّم خادم المرسِل طلباً (وهو هنا ping) ويتوقّع استجابة، فإن ذلك سيجري في خيط منفصل، بينما يكون مشغّل الاختبارات مشغولاً بتشغيل الاختبارات في خيطه الخاص. ويتيح هذا لخادم مشغّل الاختبارات التعامل مع مهام متعددة في الوقت نفسه. وبدلاً من هذا التصميم الخيطي، من الممكن أن يحتفظ خادم المرسِل باتصال مع كل مشغّل اختبار، لكن ذلك سيزيد احتياجات خادم المرسِل من الذاكرة، ويعرّضه لمشاكل الشبكة، مثل الاتصالات المنقطعة عن قصد.</p>
<p>يستجيب خادم مشغّل الاختبارات لرسالتين من المرسِل. الأولى هي <code>ping</code>، التي يستخدمها خادم المرسِل للتحقّق من أن المشغّل ما زال نشطاً.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">TestHandler</span>(SocketServer.BaseRequestHandler):
    ...

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">handle</span>(<span class="hljs-params">self</span>):
        ....
        <span class="hljs-keyword">if</span> command == <span class="hljs-string">&quot;ping&quot;</span>:
            <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;pinged&quot;</span>
            <span class="hljs-variable language_">self</span>.server.last_communication = time.time()
            <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;pong&quot;</span>)
</code></pre>
<p>والثانية هي <code>runtest</code>، التي تقبل رسائل من الشكل <code>runtest:&lt;commit ID&gt;</code>، وتُستخدم لبدء الاختبارات على الـ commit المعطى. وحين تُستدعى <code>runtest</code>، سيفحص مشغّل الاختبارات ما إذا كان يشغّل اختباراً بالفعل، فإن كان كذلك فسيعيد استجابة <code>BUSY</code> إلى المرسِل. وإن كان متاحاً، فسيستجيب للخادم برسالة <code>OK</code>، ويضبط حالته على «مشغول» ويشغّل دالته <code>run_tests</code>.</p>
<pre><code class="language-python">        <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;runtest&quot;</span>:
            <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;got runtest command: am I busy? %s&quot;</span> % <span class="hljs-variable language_">self</span>.server.busy
            <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.server.busy:
                <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;BUSY&quot;</span>)
            <span class="hljs-keyword">else</span>:
                <span class="hljs-variable language_">self</span>.request.sendall(<span class="hljs-string">&quot;OK&quot;</span>)
                <span class="hljs-built_in">print</span> <span class="hljs-string">&quot;running&quot;</span>
                commit_id = command_groups.group(<span class="hljs-number">2</span>)[<span class="hljs-number">1</span>:]
                <span class="hljs-variable language_">self</span>.server.busy = <span class="hljs-literal">True</span>
                <span class="hljs-variable language_">self</span>.run_tests(commit_id,
                               <span class="hljs-variable language_">self</span>.server.repo_folder)
                <span class="hljs-variable language_">self</span>.server.busy = <span class="hljs-literal">False</span>

</code></pre>
<p>تستدعي هذه الدالة سكربت الصدفة <code>test_runner_script.sh</code>، الذي يحدّث المستودع إلى معرّف الـ commit المعطى. وبمجرد عودة السكربت، إن كان قد نجح في تحديث المستودع، نشغّل الاختبارات باستخدام unittest ونجمع النتائج في ملف. وحين تنتهي الاختبارات من التشغيل، يقرأ مشغّل الاختبارات ملف النتائج ويرسله في رسالة نتائج إلى المرسِل.</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">run_tests</span>(<span class="hljs-params">self, commit_id, repo_folder</span>):
        <span class="hljs-comment"># update repo</span>
        output = subprocess.check_output([<span class="hljs-string">&quot;./test_runner_script.sh&quot;</span>,
                                        repo_folder, commit_id])
        <span class="hljs-built_in">print</span> output
        <span class="hljs-comment"># run the tests</span>
        test_folder = os.path.join(repo_folder, <span class="hljs-string">&quot;tests&quot;</span>)
        suite = unittest.TestLoader().discover(test_folder)
        result_file = <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;results&quot;</span>, <span class="hljs-string">&quot;w&quot;</span>)
        unittest.TextTestRunner(result_file).run(suite)
        result_file.close()
        result_file = <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;results&quot;</span>, <span class="hljs-string">&quot;r&quot;</span>)
        <span class="hljs-comment"># give the dispatcher the results</span>
        output = result_file.read()
        helpers.communicate(<span class="hljs-variable language_">self</span>.server.dispatcher_server[<span class="hljs-string">&quot;host&quot;</span>],
                            <span class="hljs-built_in">int</span>(<span class="hljs-variable language_">self</span>.server.dispatcher_server[<span class="hljs-string">&quot;port&quot;</span>]),
                            <span class="hljs-string">&quot;results:%s:%s:%s&quot;</span> % (commit_id, <span class="hljs-built_in">len</span>(output), output))
</code></pre>
<p>وها هو <code>test_runner_script.sh</code>:</p>
<pre><code class="language-bash"><span class="hljs-meta">#!/bin/bash</span>
REPO=<span class="hljs-variable">$1</span>
COMMIT=<span class="hljs-variable">$2</span>
<span class="hljs-built_in">source</span> run_or_fail.sh
run_or_fail <span class="hljs-string">&quot;Repository folder not found&quot;</span> <span class="hljs-built_in">pushd</span> <span class="hljs-string">&quot;<span class="hljs-variable">$REPO</span>&quot;</span> 1&gt; /dev/null
run_or_fail <span class="hljs-string">&quot;Could not clean repository&quot;</span> git clean -d -f -x
run_or_fail <span class="hljs-string">&quot;Could not call git pull&quot;</span> git pull
run_or_fail <span class="hljs-string">&quot;Could not update to given commit hash&quot;</span> git reset --hard <span class="hljs-string">&quot;<span class="hljs-variable">$COMMIT</span>&quot;</span>
</code></pre>
<p>كي تشغّل <code>test_runner.py</code>، عليك توجيهه إلى نسخة من المستودع ليجري الاختبارات عليها. وفي هذه الحالة، يمكنك استخدام النسخة <code>/path/to/test_repo test_repo_clone_runner</code> التي أنشأناها سابقاً كوسيط. وافتراضياً، سيشغّل <code>test_runner.py</code> خادمه الخاص على localhost باستخدام منفذ في النطاق 8900-9000، وسيحاول الاتصال بخادم المرسِل على <code>localhost:8888</code>. ويمكنك تمرير وسائط اختيارية لتغيير هذه القيم. تُستخدم الوسائط <code>--host</code> و<code>--port</code> لتحديد عنوان معيّن ليشتغل عليه خادم مشغّل الاختبارات، وتحدد الوسيط <code>--dispatcher-server</code> عنوان المرسِل.</p>
<h3 id="control-flow-diagram-مخطط-تدفق-التحكم"><bdi>Control Flow Diagram </bdi>(مخطّط تدفّق التحكّم)</h3>
<p>يشكل controlflow مخطّطاً عاماً لهذا النظام. يفترض هذا المخطّط أن الملفات الثلاثة \\newline (<code>repo_observer.py</code> و<code>dispatcher.py</code> و<code>test_runner.py</code>) تعمل بالفعل، ويصف الإجراءات التي تتّخذها كل عملية عند إجراء commit جديد.</p>
<p><img src="/arabic-cs-library/images/500-lines/ci-0-diagram.webp" alt="تدفّق التحكّم"></p>
<h3 id="running-the-code-تشغيل-الشيفرة"><bdi>Running the Code </bdi>(تشغيل الشيفرة)</h3>
<p>يمكننا تشغيل نظام التكامل المستمر البسيط هذا محلياً، باستخدام ثلاث أصداف طرفية مختلفة لكل عملية. نبدأ بالمرسِل أولاً، وهو يعمل على المنفذ 8888:</p>
<pre><code class="language-bash">$ python dispatcher.py
</code></pre>
<p>وفي صدفة جديدة، نشغّل مشغّل الاختبارات (حتى يسجّل نفسه لدى المرسِل):</p>
<pre><code class="language-bash">$ python test_runner.py &lt;path/to/test_repo_clone_runner&gt;
</code></pre>
<p>سينسّب مشغّل الاختبارات لنفسه منفذاً خاصاً به، في النطاق 8900-9000. ويمكنك تشغيل أكبر عدد من مشغّلي الاختبارات تشاء.</p>
<p>وأخيراً، في صدفة جديدة أخرى، لنشغّل مراقب المستودع:</p>
<pre><code class="language-bash">$ python repo_observer.py --dispatcher-server=localhost:8888 &lt;path/to/repo_clone_obs&gt;
</code></pre>
<p>والآن بعد أن جهّزنا كل شيء، لنُطلق بعض الاختبارات! وللقيام بذلك، سنحتاج إلى إجراء commit جديد. انتقل إلى مستودعك الرئيسي وأحدث تغييراً عشوائياً:</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">cd</span> /path/to/test_repo
$ <span class="hljs-built_in">touch</span> new_file
$ git add new_file
$ git commit -m<span class="hljs-string">&quot;new file&quot;</span> new_file
</code></pre>
<p>عندئذٍ سيدرك <code>repo_observer.py</code> أن هناك commit جديداً وسيُشعر المرسِل. ويمكنك رؤية المخرجات في أصدفتيهما Respectively، فيتمكّن من مراقبتهما. ومتى تلقّى المرسِل نتائج الاختبارات، خزّنها في مجلد <code>test_results/</code> في قاعدة الشيفرة هذه، باستخدام معرّف الـ commit كاسم للملف.</p>
<h2 id="error-handling-معالجة-الأخطاء"><bdi>Error Handling </bdi>(معالجة الأخطاء)</h2>
<p>يتضمّن نظام التكامل المستمر هذا بعض المعالجة البسيطة للأخطاء.</p>
<p>إذا قتلت عملية <code>test_runner.py</code>، فسيكتشف <code>dispatcher.py</code> أن المشغّل لم يعد متاحاً وسيزيله من المجموعة.</p>
<p>يمكنك أيضاً قتل مشغّل الاختبارات، لتحاكي تعطّل آلة أو فشل شبكة. وإن فعلت ذلك، سيدرك المرسِل أن المشغّل تعطّل، وسيعطي المهمة إلى مشغّل اختبار آخر إن كان أحدها متاحاً في المجموعة، أو سينتظر مشغّل اختبارات جديداً ليسجّل نفسه في المجموعة.</p>
<p>إذا قتلت المرسِل، فسيدرك مراقب المستودع أنه تعطّل ويرفع استثناء. وسيلاحظ مشغّلو الاختبارات ذلك أيضاً وسيتوقّفون.</p>
<h2 id="conclusion-الخلاصة"><bdi>Conclusion </bdi>(الخلاصة)</h2>
<p>بن فصل المسؤوليات إلى عمليات مستقلة، تمكّنّا من بناء الأساسيات لنظام تكامل مستمر موزّع. ومع تواصل العمليات بعضها مع بعض عبر طلبات المقابس، تمكّنّا من توزيع النظام على عدة آلات، مما يساعد على جعل نظامنا أكثر موثوقية وقابلية للتوسّع.</p>
<p>ولأن نظام التكامل المستمر بسيط الآن، يمكنك توسيعه بنفسك ليصبح أكثر وظيفة بكثير. وإليك بعض الاقتراحات للتحسينات:</p>
<h3 id="per-commit-test-runs-تشغيل-الاختبارات-لكل-commit"><bdi>Per-Commit Test Runs </bdi>(تشغيل الاختبارات لكل commit)</h3>
<p>يفحص النظام الحالي دورياً ما إذا كانت هناك commits جديدة، وسيشغّل أحدث commit. ينبغي تحسين هذا لاختبار كل commit. وللقيام بذلك، يمكنك تعديل الفاحص الدوري ليوجّه جولات اختبار لكل commit في السجل بين آخر commit اختُبر وأحدث commit.</p>
<h3 id="smarter-test-runners-مشغلو-اختبارات-أذكى"><bdi>Smarter Test Runners </bdi>(مشغّلو اختبارات أذكى)</h3>
<p>إذا اكتشف مشغّل الاختبارات أن المرسِل لا يستجيب، فإن يتوقّف عن التشغيل. ويحدث هذا حتى عندما يكون مشغّل الاختبارات في منتصف تشغيل الاختبارات! سيكون أفضل لو انتظر مشغّل الاختباراتلمدة من زمن (أو إلى الأبد، إن لم تكن تهتم بإدارة الموارد) كي يعود المرسِل إلى العمل. وفي هذه الحالة، إذا تعطّل المرسِل بينما يكون مشغّل الاختبارات يشغّل اختباراً بنشاط، فبدلاً من التوقّف سيُكمل الاختبار وينتظر عودة المرسِل إلى العمل، ثم يبلّغه بالنتائج. وسيؤدي هذا إلى ضمان أننا لا نُهدر أي جهد بذله مشغّل الاختبارات، وأننا لن نشغّل الاختبارات إلا مرة واحدة لكل commit.</p>
<h3 id="real-reporting-تقارير-حقيقية"><bdi>Real Reporting </bdi>(تقارير حقيقية)</h3>
<p>في نظام تكامل مستمر حقيقي، تُبلَّغ نتائج الاختبارات إلى خدمة إبلاغ تجمع النتائج، وتنشرها في مكان ما ليتبناها الناس، وتُشعر قائمة بالأطراف المهتمة عند حدوث فشل أو حدث بارز آخر. ويمكنك توسيع نظام التكامل المستمر البسيط لدينا بإنشاء عملية جديدة تتلقّى النتائج المُبلَّغ عنها، بدلاً من أن يجمعها المرسِل. ويمكن أن تكون هذه العملية الجديدة خادم ويب (أو يمكنها الاتصال بخادم ويب) ينشر النتائج على الإنترنت، وقد يستخدم خادم بريد لتنبيه المشتركين بأي فشل في الاختبارات.</p>
<h3 id="test-runner-manager-مدير-مشغلي-الاختبارات"><bdi>Test Runner Manager </bdi>(مدير مشغّلي الاختبارات)</h3>
<p>حالياً، عليك تشغيل ملف <code>test_runner.py</code> يدوياً لبدء مشغّل اختبارات. وبدلاً من ذلك، يمكنك إنشاء عملية مدير لمشغّلي الاختبارات تقيّم الحمل الحالي لطلبات الاختبار من المرسِل وتوسّع عدد مشغّلي الاختبارات النشطين تبعاً لذلك. وستتلقّى هذه العملية رسائل <code>runtest</code> وتبدأ عملية مشغّل اختبارات لكل طلب، وتقتل العمليات غير المستخدمة حين ينخفض الحمل.</p>
<p>وباستخدام هذه الاقتراحات، يمكنك جعل نظام التكامل المستمر البسيط هذا أكثر متانة وتسامحاً مع الأعطال، ويمكنك دمجه مع أنظمة أخرى، مثل مُبلِّغ اختبارات مستند إلى الويب.</p>
<p>وإن رغبت في رؤية المستوى من المرونة الذي يمكن أن تبلغه أنظمة التكامل المستمر، فإنني أنصح بالنظر في <a href="https://github.com/aosabook/500lines/blob/master/%3Chttp://jenkins-ci.org/%3E">Jenkins</a>، وهو نظام تكامل مستمر مفتوح المصدر شديد المتانة مكتوب في Java. فهو يوفّر لك نظام تكامل مستمر أساسياً يمكنك توسيعه باستخدام الإضافات. ويمكنك أيضاً الوصول إلى شيفرته المصدريّة <a href="https://github.com/aosabook/500lines/blob/master/%3Chttps://github.com/jenkinsci/jenkins/%3E">عبر GitHub</a>. ومشروع آخر مُوصى به هو <a href="https://github.com/aosabook/500lines/blob/master/%3Chttps://travis-ci.org/%3E">Travis CI</a>، وهو مكتوب في Ruby وشيفرته المصدريّة متاحة أيضاً <a href="https://github.com/aosabook/500lines/blob/master/%3Chttps://github.com/travis-ci/travis-ci%3E">عبر GitHub</a>.</p>
<p>كان هذا تمريناً على فهم كيفية عمل أنظمة التكامل المستمر، وكيف تبني واحدة بنفسك. وينبغي أن يكون لديك الآن فهم أكثر رسوخاً لما يلزم لجعل نظام موزّع موثوق، ويمكنك الآن استخدام هذه المعرفة لتطوير حلول أكثر تعقيداً.</p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>استُخدم Bash لأننا بحاجة إلى التحقّق من وجود الملفات، وإنشاء الملفات، واستخدام Git، وسكربت الصدفة هو أنسب طريقة وأبسطها لتحقيق ذلك. وبدلاً من ذلك، تتوفّر حزم Python عابرة للمنصات يمكنك استخدامها؛ فمثلاً يمكن استخدام الوحدة المدمجة <code>os</code> في Python للوصول إلى نظام الملفات، ويمكن استخدام GitPython للوصول إلى Git، لكنهما ينفّذان الأفعال بطريقة أكثر استدارة. <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,l={book:s,chapter:"ci",chapterTitle:n,slug:a,title:e,headings:t,html:p};export{s as book,o as chapter,n as chapterTitle,l as default,t as headings,p as html,a as slug,e as title};
