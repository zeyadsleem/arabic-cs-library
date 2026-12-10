const s="500-lines",a="interpreter",n="مُفسِّر Python مكتوب بـ Python",l="index",e="Introduction (مفسّر بايثون مكتوب بلغة بايثون)",p=[{depth:2,id:"introduction-مقدمة",text:"Introduction (مقدّمة)"},{depth:3,id:"a-python-interpreter-مفسر-بايثون",text:"A Python Interpreter (مفسّر بايثون)"},{depth:3,id:"a-python-python-interpreter-مفسر-بايثون-مكتوب-بلغة-بايثون",text:"A Python Python Interpreter (مفسّر بايثون مكتوب بلغة بايثون)"},{depth:2,id:"building-an-interpreter-بناء-مفسر",text:"Building an Interpreter (بناء مفسّر)"},{depth:3,id:"a-tiny-interpreter-مفسر-صغير-جدا",text:"A Tiny Interpreter (مفسّر صغير جدًا)"},{depth:2,id:"real-python-bytecode-شيفرة-بايت-بايثون-الحقيقية",text:"Real Python Bytecode (شيفرة بايت بايثون الحقيقية)"},{depth:3,id:"conditionals-and-loops-الجمل-الشرطية-والحلقات",text:"Conditionals and Loops (الجمل الشرطية والحلقات)"},{depth:3,id:"explore-bytecode-استكشاف-شيفرة-البايت",text:"Explore Bytecode (استكشاف شيفرة البايت)"},{depth:2,id:"frames-الإطارات",text:"Frames (الإطارات)"},{depth:2,id:"byterun",text:"Byterun"},{depth:3,id:"the-virtualmachine-class-صنف-virtualmachine",text:"The VirtualMachine Class (صنف VirtualMachine)"},{depth:3,id:"the-frame-class-صنف-frame",text:"The Frame Class (صنف Frame)"},{depth:3,id:"the-function-class-صنف-function",text:"The Function Class (صنف Function)"},{depth:3,id:"the-block-class-صنف-block",text:"The Block Class (صنف Block)"},{depth:2,id:"the-instructions-التعليمات",text:"The Instructions (التعليمات)"},{depth:2,id:"dynamic-typing-what-the-compiler-doesnt-know-الأنواع-الديناميكية-ما-لا-يعرفه-المصرف",text:"Dynamic Typing: What the Compiler Doesn't Know (الأنواع الديناميكية: ما لا يعرفه المصرّف)"},{depth:2,id:"conclusion-الخلاصة",text:"Conclusion (الخلاصة)"},{depth:2,id:"acknowledgements-شكر-وتقدير",text:"Acknowledgements (شكر وتقدير)"}],c=`<p><em>أليسون مهندسة في Dropbox، حيث تساعد على صيانة إحدى أكبر شبكات عملاء بايثون في العالم. وقبل Dropbox كانت مُيسّرة في مركز Recurse Center، وهو ملتقى للمبرمجين من كتّاب في نيويورك. تحدّثت في PyCon أمريكا الشمالية عن تفاصيل بايثون الداخلية وتحبّ الأخطاء الغريبة. تكتب في مدونتها على <a href="http://akaptur.com">akaptur.com</a>.</em></p>
<p><em>(هذا الفصل متاح أيضًا بـ<a href="http://qingyunha.github.io/taotao/">الصينية المبسّطة</a>)</em>.</p>
<h2 id="introduction-مقدمة"><bdi>Introduction </bdi>(مقدّمة)</h2>
<p>Byterun هو مفسّر (interpreter) لبايثون مُنفَّذ بلغة بايثون. ومن خلال عملي على Byterun، فوجئت وسُررت بأن البنية الأساسية لمفسّر بايثون تتّسع بسهولة ضمن حدّ خمسمئة سطر. سيقود هذا الفصل عبر بنية المفسّر ويمنحك سياقًا كافيًا لتستكشفه أكثر. الهدف ليس شرح كل ما يُعرف عن المفسّرات—فمثل كثير من مجالات البرمجة وعلوم الحاسوب المثيرة للاهتمام، يمكنك تكريس سنوات لبناء فهم عميق لهذا الموضوع.</p>
<p>كتب Byterun نيد باتشيلدر وأنا، انطلاقًا من أعمال بول سوارتز. بنيته مشابهة للتنفيذ الأساسي لبايثون، وهو CPython، لذا فإن فهم Byterun سيساعدك على فهم المفسّرات على العموم وعلى مفسّر CPython على الخصوص. (وإن كنت لا تعرف أي نسخة من بايثون تستخدمها، فالأرجح أنها CPython.) ورغم قصر طوله، فإن Byterun قادر على تشغيل معظم برامج بايثون البسيطة<sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>.</p>
<h3 id="a-python-interpreter-مفسر-بايثون"><bdi>A Python Interpreter </bdi>(مفسّر بايثون)</h3>
<p>قبل أن نبدأ، لنضبط ما نعنيه بعبارة «مفسّر بايثون». يمكن أن تُستخدم كلمة «مفسّر» («interpreter») بطرق مختلفة عند الحديث عن بايثون. فحينًا ما تشير «interpreter» إلى واجهة بايثون التفاعلية (REPL)، أي المطوّر التفاعلي الذي تحصل عليه بكتابة <code>python</code> في سطر الأوامر. وأحيانًا يستخدم الناس «مفسّر بايثون» و«بايثون» بشكل شبه متكافئ للإشارة إلى تنفيذ شيفرة بايثون من البداية إلى النهاية. أما في هذا الفصل، فللكلمة «مفسّر» معنى أضيق: إنه الخطوة الأخيرة في عملية تنفيذ برنامج بايثون.</p>
<p>قبل أن يتسلّم المفسّر زمام الأمر، تنفّذ بايثون ثلاث خطوات أخرى: التحليل المعجمي، والتحليل النحوي، والترجمة (compiling).وتحوّل هذه الخطوات مجتمعةً شيفرة المصدر التي كتبها المبرمج من أسطر نصية إلى كائنات شيفرة (code objects) ذات بنية منظَّمة تحتوي على تعليمات يستطيع المفسّر فهمها. ومهمة المفسّر هي أخذ كائنات الشيفرة هذه واتباع التعليمات.</p>
<p>قد تُفاجأ إذا سمعت أن الترجمة (compiling) كانت خطوة ضمن خطوات تنفيذ شيفرة بايثون أصلًا. فبايثون تُسمّى كثيرًا لغة «مفسَّرة» (interpreted) مثل روبي أو بيرل، في مقابل لغة «مصرَّفة» (compiled) مثل C أو Rust. غير أن هذه المصطلحات ليست دقيقة بالقدر الذي قد يبدو عليه. لمعظم اللغات المفسَّرة، ومنها بايثون، تتضمّن فعلًا خطوة ترجمة. والسبب في تسمية بايثون «مفسَّرة» هو أن خطوة الترجمة تؤدي قدرًا أقل نسبيًا من العمل (ويؤدي المفسّر قدرًا أكبر نسبيًا) مقارنةً بلغة مصرَّفة. وكما سنرى لاحقًا في هذا الفصل، فإن مصرّف بايثون لديه معلومات أقل بكثير عن سلوك البرنامج مما لدى مصرّف C.</p>
<h3 id="a-python-python-interpreter-مفسر-بايثون-مكتوب-بلغة-بايثون"><bdi>A Python Python Interpreter </bdi>(مفسّر بايثون مكتوب بلغة بايثون)</h3>
<p>Byterun هو مفسّر بايثون مكتوب بلغة بايثون. قد يبدو هذا غريبًا لك، لكنه ليس أغرب من كتابة مصرّف C بلغة C. (وفي الواقع، فإن مصرّف C واسع الانتشار gcc مكتوب بلغة C.) ويمكنك كتابة مفسّر بايثون بأي لغة تقريبًا.</p>
<p>ولكتابة مفسّر بايثون بلغة بايثون مزايا وعيوب معًا. أكبر العيوب هو السرعة: فتنفّذ الشيفرة عبر Byterun أبطأ بكثير من تنفيذها في CPython حيث المفسّر مكتوب بلغة C ومُحسَّن بعناية. لكن Byterun صُمِّم في الأصل ليكون تمرينًا تعليميًا، لذا فالسرعة ليست مهمّة بالنسبة إلينا. وأكبر مزايا استخدام بايثون هو أننا نستطيع أن ننفّذ <em>المفسّر فحسب</em> بسهولة أكبر، دون بقية زمن تشغيل بايثون، وبخاصة نظام الكائنات. فمثلًا يستطيع Byterun أن يعود إلى بايثون «الحقيقية» حين يحتاج إلى إنشاء صنف. ومن المزايا الأخرى أن Byterun سهل الفهم، وذلك جزئيًا لأنه مكتوب بلغة عالية المستوى (بايثون!) يجدها كثيرون سهلة القراءة. (كما أننا نستثني تحسينات المفسّر في Byterun—مؤكّدين مرة أخرى وضوح الواجهة والبساطة على السرعة.)</p>
<h2 id="building-an-interpreter-بناء-مفسر"><bdi>Building an Interpreter </bdi>(بناء مفسّر)</h2>
<p>قبل أن نبدأ في النظر في شيفرة Byterun، نحتاج إلى بعض السياق الأعلى مستوى حول بنية المفسّر. كيف يعمل مفسّر بايثون؟</p>
<p>مفسّر بايثون هو <em>آلة افتراضية</em> (virtual machine)، أي أنه برمجيات تحاكي حاسوبًا ماديًا. وهذه الآلة الافتراضية تحديدًا هي آلة مكدّس (stack machine): فهي تتلاعب بعدة مكدّسات لإداء عملياتها (بخلاف آلة السجلات، التي تكتب إلى مواقع ذاكرة معيّنة وتقرأ منها).</p>
<p>مفسّر بايثون هو <em>مفسّر شيفرة بايت</em> (bytecode interpreter): ومدخله هو مجموعات تعليمات (instruction sets) تُدعى <em>شيفرة بايت</em>. حين تكتب بايثون، ينتج المُحلِّل المعجمي (lexer) والمحلّل النحوي (parser) والمصرّف كائنات شيفرة ليعمل عليها المفسّر. يحتوي كل كائن شيفرة على مجموعة تعليمات تُنفَّذ—وهي شيفرة البايت—بالإضافة إلى معلومات أخرى سيحتاجها المفسّر. وشيفرة البايت هي <em>تمثيل وسيط</em> (intermediate representation) لشيفرة بايثون: فهي تعبّر عن شيفرة المصدر التي كتبتها بطريقة يفهمها المفسّر. تمامًا كما أن لغة التجميع تخدم دور تمثيل وسيط بين شيفرة C وقطعة من العتاد.</p>
<h3 id="a-tiny-interpreter-مفسر-صغير-جدا"><bdi>A Tiny Interpreter </bdi>(مفسّر صغير جدًا)</h3>
<p>لنجعل هذا ملموسًا، لنبدأ بمفسّر صغير للغاية. لا يستطيع هذا المفسّر سوى جمع الأعداد، وهو يفهم ثلاث تعليمات فقط. وكل شيفرة يستطيع تنفيذها تتألف من هذه التعليمات الثلاث في تركيبات مختلفة. وتعليماتُه الثلاث هي:</p>
<ul>
<li><code>LOAD_VALUE</code></li>
<li><code>ADD_TWO_VALUES</code></li>
<li><code>PRINT_ANSWER</code></li>
</ul>
<p>ولأننا لا نتناول في هذا الفصل المُحلِّل المعجمي ولا المحلل النحوي ولا المصرّف، فإن كيفية إنتاج مجموعات التعليمات لا تهمّنا. يمكنك أن تتخيّل أن تكتب <code>7 + 5</code> فيولّد مصرّف تركيبة من هذه التعليمات الثلاث. أو، إن كان لديك المصرّف المناسب، يمكنك كتابة صيغة Lisp تُحوَّل إلى التركيبة نفسها من التعليمات. والمفسّر لا يهمّه الأمر. المهم الوحيد هو أن يُعطى مفسّرنا ترتيبًا صحيحًا للتعليمات.</p>
<p>لنفترض أن</p>
<pre><code class="language-python"><span class="hljs-number">7</span> + <span class="hljs-number">5</span>
</code></pre>
<p>ينتج مجموعة التعليمات التالية:</p>
<pre><code class="language-python">what_to_execute = {
    <span class="hljs-string">&quot;instructions&quot;</span>: [(<span class="hljs-string">&quot;LOAD_VALUE&quot;</span>, <span class="hljs-number">0</span>),  <span class="hljs-comment"># the first number</span>
                     (<span class="hljs-string">&quot;LOAD_VALUE&quot;</span>, <span class="hljs-number">1</span>),  <span class="hljs-comment"># the second number</span>
                     (<span class="hljs-string">&quot;ADD_TWO_VALUES&quot;</span>, <span class="hljs-literal">None</span>),
                     (<span class="hljs-string">&quot;PRINT_ANSWER&quot;</span>, <span class="hljs-literal">None</span>)],
    <span class="hljs-string">&quot;numbers&quot;</span>: [<span class="hljs-number">7</span>, <span class="hljs-number">5</span>] }
</code></pre>
<p>مفسّر بايثون هو <em>آلة مكدّس</em> (stack machine)، لذا عليه أن يتلاعب بالمكدّسات ليجمع عددين (stackmachine.) سيبدأ المفسّر بتنفيذ التعليم الأول، <code>LOAD_VALUE</code>، ويدفع العدد الأول على المكدّس. ثم سيدفع العدد الثاني على المكدّس. أما التعليم الثالث، <code>ADD_TWO_VALUES</code>، فسيُسقط العددين من المكدّس، ويجمعهما معًا، ويدفع الناتج على المكدّس. وأخيرًا، سيُسقط الإجابة من المكدّس ويطبعها.</p>
<p><img src="/arabic-cs-library/images/500-lines/interpreter-0-interpreter_stack.webp" alt="آلة مكدّس"></p>
<p>يُخبر التعليم <code>LOAD_VALUE</code> المفسّر بأن يدفع عددًا على المكدّس، لكن التعليم وحده لا يحدّد أيّ عدد. فكل تعليم يحتاج إلى قطعة معلومات إضافية تخبر المفسّر أين يجد العدد الذي سيحمّله. إذًا لمجموعة التعليمات لدينا جزآن: التعليمات نفسها، إضافة إلى قائمة بالثوابت التي ستحتاجها التعليمات. (في بايثون، ما نسمّيه «التعليمات» هو شيفرة البايت، وكائن «ما الذي يُنفَّذ» أدناه هو <em>كائن الشيفرة</em>.)</p>
<p>ولماذا لا نضع الأعداد مباشرةً داخل التعليمات؟ تخيّل أننا كنّا نجمع نصوصًا (strings) بدل الأعداد. فلن نرغب في أن تكون النصوص محشورةً مع التعليمات، لأنها قد تكون ضخمة بأي حجم. كما أن هذا التصميم يعني أننا نستطيع أن نحتفظ بنسخة واحدة فقط من كل كائن نحتاجه، فمثلًا لإضافة <code>7 + 7</code> يمكن أن تكون <code>&quot;numbers&quot;</code> هي فقط <code>[7]</code>.</p>
<p>قد تتساءل لماذا كانت هناك حاجة إلى تعليمات أخرى غير <code>ADD_TWO_VALUES</code> أصلًا. وبالفعل، في الحالة البسيطة الخاصة بجمع عددين، يبدو المثال مصطنعًا بعض الشيء. لكن هذا التعليم يُعدّ لبنة أساسية لبرامج أعقد. فمثلًا، بالتعليمات التي عرّفناها حتى الآن فقط، يمكننا بالفعل أن نجمع ثلاث قيم—أو أي عدد من القيم—معطَاةً مجموعة التعليمات المناسبة. ويوفّر المكدّس وسيلة نظيفة لتتبّع حالة المفسّر، وسيُتيح لنا دعم درجات أعقد من التعقيد مع تقدّمنا.</p>
<p>لنبدأ الآن في كتابة المفسّر نفسه. لدى كائن المفسّر مكدّس سنمثّله بقائمة. ويملك الكائن أيضًا دالة تصف كيفية تنفيذ كل تعليم. فمثلًا،بالنسبة إلى <code>LOAD_VALUE</code>، يدفع المفسّر القيمة على المكدّس.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Interpreter</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.stack = []

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">LOAD_VALUE</span>(<span class="hljs-params">self, number</span>):
        <span class="hljs-variable language_">self</span>.stack.append(number)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">PRINT_ANSWER</span>(<span class="hljs-params">self</span>):
        answer = <span class="hljs-variable language_">self</span>.stack.pop()
        <span class="hljs-built_in">print</span>(answer)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">ADD_TWO_VALUES</span>(<span class="hljs-params">self</span>):
        first_num = <span class="hljs-variable language_">self</span>.stack.pop()
        second_num = <span class="hljs-variable language_">self</span>.stack.pop()
        total = first_num + second_num
        <span class="hljs-variable language_">self</span>.stack.append(total)
</code></pre>
<p>تطبّق هذه الدوال الثلاث التعليمات الثلاث التي يفهمها مفسّرنا. ويحتاج المفسّر إلى قطعة أخرى: وسيلة تربط كل شيء معًا وتنفّذه فعليًا. وتُدعى هذه الدالة <code>run_code</code>، وهي تأخذ قاموس <code>what_to_execute</code> المعرَّف أعلاه كوسيط. فهي تكرّر على كل تعليمة، وتعالج وسائط تلك التعليم إن وُجدت، ثم تستدعي الدالة المقابلة على كائن المفسّر.</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">run_code</span>(<span class="hljs-params">self, what_to_execute</span>):
        instructions = what_to_execute[<span class="hljs-string">&quot;instructions&quot;</span>]
        numbers = what_to_execute[<span class="hljs-string">&quot;numbers&quot;</span>]
        <span class="hljs-keyword">for</span> each_step <span class="hljs-keyword">in</span> instructions:
            instruction, argument = each_step
            <span class="hljs-keyword">if</span> instruction == <span class="hljs-string">&quot;LOAD_VALUE&quot;</span>:
                number = numbers[argument]
                <span class="hljs-variable language_">self</span>.LOAD_VALUE(number)
            <span class="hljs-keyword">elif</span> instruction == <span class="hljs-string">&quot;ADD_TWO_VALUES&quot;</span>:
                <span class="hljs-variable language_">self</span>.ADD_TWO_VALUES()
            <span class="hljs-keyword">elif</span> instruction == <span class="hljs-string">&quot;PRINT_ANSWER&quot;</span>:
                <span class="hljs-variable language_">self</span>.PRINT_ANSWER()
</code></pre>
<p>لاختباره، يمكننا إنشاء نسخة من الكائن ثم استدعاء الدالة <code>run_code</code> بمجموعة تعليمات جمع 7 + 5 المعرَّفة أعلاه.</p>
<pre><code class="language-python">    interpreter = Interpreter()
    interpreter.run_code(what_to_execute)
</code></pre>
<p>وفعلًا، فإنها تطبع الإجابة: 12.</p>
<p>ورغم أن هذا المفسّر محدود إلى حد بعيد، فإن هذه العملية تكاد تكون مطابقة تمامًا لكيفية إضافة مفسّر بايثون الحقيقي للأعداد. وهناك أمران ينبغي ملاحظتهما حتى في هذا المثال الصغير.</p>
<p>أولًا، بعض التعليمات تحتاج إلى وسائط. وفي شيفرة بايت بايثون الحقيقية، نحو نصف التعليمات لها وسائط. وتُحزَّم الوسائط مع التعليمات، تمامًا كما في مثالنا. ولاحظ أن وسائط <em>التعليمات</em> تختلف عن وسائط الدوال التي تُستدعى.</p>
<p>ثانيًا، لاحظ أن تعليم <code>ADD_TWO_VALUES</code> لم يحتج إلى أي وسائط. بل إن القيم التي ستُجمع سُحبت من مكدّس المفسّر. وهذه هي الخاصية المميِّزة للمفسّر المبني على مكدّس.</p>
<p>تذكّر أننا، إذا توفّرت لدينا مجموعات تعليمات صالحة، نستطيع جمع أكثر من عددين في المرة الواحدة دون أي تغيير على مفسّرنا. فكّر في مجموعة التعليمات أدناه. ماذا تتوقّع أن يحدث؟ ولو كان لديك مصرّف ودود، فما الشيفرة التي يمكنك كتابتها لتوليد مجموعة التعليمات هذه؟</p>
<pre><code class="language-python">    what_to_execute = {
        <span class="hljs-string">&quot;instructions&quot;</span>: [(<span class="hljs-string">&quot;LOAD_VALUE&quot;</span>, <span class="hljs-number">0</span>),
                         (<span class="hljs-string">&quot;LOAD_VALUE&quot;</span>, <span class="hljs-number">1</span>),
                         (<span class="hljs-string">&quot;ADD_TWO_VALUES&quot;</span>, <span class="hljs-literal">None</span>),
                         (<span class="hljs-string">&quot;LOAD_VALUE&quot;</span>, <span class="hljs-number">2</span>),
                         (<span class="hljs-string">&quot;ADD_TWO_VALUES&quot;</span>, <span class="hljs-literal">None</span>),
                         (<span class="hljs-string">&quot;PRINT_ANSWER&quot;</span>, <span class="hljs-literal">None</span>)],
        <span class="hljs-string">&quot;numbers&quot;</span>: [<span class="hljs-number">7</span>, <span class="hljs-number">5</span>, <span class="hljs-number">8</span>] }
</code></pre>
<p>في هذه المرحلة، يمكننا أن نبدأ في رؤية كيف أن هذه البنية قابلة للتوسيع: يمكننا أن نضيف دوال على كائن المفسّر تصف عمليات كثيرة أخرى (ما دام لدينا مصرّف يسلّمنا مجموعات تعليمات صحيحة البنية).</p>
<h4><bdi>Variables </bdi>(المتغيّرات)</h4>
<p>لنضف المتغيّرات الآن إلى مفسّرنا. تحتاج المتغيّرات إلى تعليم لتخزين قيمة متغيّر، وهو <code>STORE_NAME</code>؛ وإلى تعليم لاسترجاعها، وهو <code>LOAD_NAME</code>؛ وإلى ربط من أسماء المتغيّرات إلى قيمها. وسنتجاهل الأسماء والنطاقات (scopes) في الوقت الحالي، حتى نتمكن من تخزين هذا الربط على كائن المفسّر نفسه. وأخيرًا، علينا التأكّد من أن <code>what_to_execute</code> يحتوي على قائمة بأسماء المتغيّرات، إضافة إلى قائمته بالثوابت.</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">def</span> <span class="hljs-title function_">s</span>():
<span class="hljs-meta">... </span>    a = <span class="hljs-number">1</span>
<span class="hljs-meta">... </span>    b = <span class="hljs-number">2</span>
<span class="hljs-meta">... </span>    <span class="hljs-built_in">print</span>(a + b)
<span class="hljs-comment"># a friendly compiler transforms \`s\` into:</span>
    what_to_execute = {
        <span class="hljs-string">&quot;instructions&quot;</span>: [(<span class="hljs-string">&quot;LOAD_VALUE&quot;</span>, <span class="hljs-number">0</span>),
                         (<span class="hljs-string">&quot;STORE_NAME&quot;</span>, <span class="hljs-number">0</span>),
                         (<span class="hljs-string">&quot;LOAD_VALUE&quot;</span>, <span class="hljs-number">1</span>),
                         (<span class="hljs-string">&quot;STORE_NAME&quot;</span>, <span class="hljs-number">1</span>),
                         (<span class="hljs-string">&quot;LOAD_NAME&quot;</span>, <span class="hljs-number">0</span>),
                         (<span class="hljs-string">&quot;LOAD_NAME&quot;</span>, <span class="hljs-number">1</span>),
                         (<span class="hljs-string">&quot;ADD_TWO_VALUES&quot;</span>, <span class="hljs-literal">None</span>),
                         (<span class="hljs-string">&quot;PRINT_ANSWER&quot;</span>, <span class="hljs-literal">None</span>)],
        <span class="hljs-string">&quot;numbers&quot;</span>: [<span class="hljs-number">1</span>, <span class="hljs-number">2</span>],
        <span class="hljs-string">&quot;names&quot;</span>:   [<span class="hljs-string">&quot;a&quot;</span>, <span class="hljs-string">&quot;b&quot;</span>] }
</code></pre>
<p>تنفيذنا الجديد موجود أدناه. ولتتتبّع ما رُبط بكل اسم من قيم، سنضيف قاموس <code>environment</code> (بيئة) إلى الدالة <code>__init__</code>. وسنضيف أيضًا <code>STORE_NAME</code> و<code>LOAD_NAME</code>. تبحث هاتان الدالتان أولًا عن اسم المتغيّر المطلوب ثم تستخدمان القاموس لتخزين قيمته أو استرجاعها.</p>
<p>لم تعد وسائط التعليم تعني شيئًا واحدًا فقط: فهي قد تكون إمّا فهرسًا في قائمة <code>&quot;numbers&quot;</code>، وإمّا فهرسًا في قائمة <code>&quot;names&quot;</code>. والمفسّر يعرف أيّهما ينبغي أن يكون عبر التحقّق من التعليم الذي ينفّذه. وسنُخرج هذا المنطق—وكذلك ربط التعليمات بمعنى وسائطها—إلى دالة منفصلة.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Interpreter</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.stack = []
        <span class="hljs-variable language_">self</span>.environment = {}

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">STORE_NAME</span>(<span class="hljs-params">self, name</span>):
        val = <span class="hljs-variable language_">self</span>.stack.pop()
        <span class="hljs-variable language_">self</span>.environment[name] = val

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">LOAD_NAME</span>(<span class="hljs-params">self, name</span>):
        val = <span class="hljs-variable language_">self</span>.environment[name]
        <span class="hljs-variable language_">self</span>.stack.append(val)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">parse_argument</span>(<span class="hljs-params">self, instruction, argument, what_to_execute</span>):
        <span class="hljs-string">&quot;&quot;&quot; Understand what the argument to each instruction means.&quot;&quot;&quot;</span>
        numbers = [<span class="hljs-string">&quot;LOAD_VALUE&quot;</span>]
        names = [<span class="hljs-string">&quot;LOAD_NAME&quot;</span>, <span class="hljs-string">&quot;STORE_NAME&quot;</span>]

        <span class="hljs-keyword">if</span> instruction <span class="hljs-keyword">in</span> numbers:
            argument = what_to_execute[<span class="hljs-string">&quot;numbers&quot;</span>][argument]
        <span class="hljs-keyword">elif</span> instruction <span class="hljs-keyword">in</span> names:
            argument = what_to_execute[<span class="hljs-string">&quot;names&quot;</span>][argument]

        <span class="hljs-keyword">return</span> argument

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">run_code</span>(<span class="hljs-params">self, what_to_execute</span>):
        instructions = what_to_execute[<span class="hljs-string">&quot;instructions&quot;</span>]
        <span class="hljs-keyword">for</span> each_step <span class="hljs-keyword">in</span> instructions:
            instruction, argument = each_step
            argument = <span class="hljs-variable language_">self</span>.parse_argument(instruction, argument, what_to_execute)

            <span class="hljs-keyword">if</span> instruction == <span class="hljs-string">&quot;LOAD_VALUE&quot;</span>:
                <span class="hljs-variable language_">self</span>.LOAD_VALUE(argument)
            <span class="hljs-keyword">elif</span> instruction == <span class="hljs-string">&quot;ADD_TWO_VALUES&quot;</span>:
                <span class="hljs-variable language_">self</span>.ADD_TWO_VALUES()
            <span class="hljs-keyword">elif</span> instruction == <span class="hljs-string">&quot;PRINT_ANSWER&quot;</span>:
                <span class="hljs-variable language_">self</span>.PRINT_ANSWER()
            <span class="hljs-keyword">elif</span> instruction == <span class="hljs-string">&quot;STORE_NAME&quot;</span>:
                <span class="hljs-variable language_">self</span>.STORE_NAME(argument)
            <span class="hljs-keyword">elif</span> instruction == <span class="hljs-string">&quot;LOAD_NAME&quot;</span>:
                <span class="hljs-variable language_">self</span>.LOAD_NAME(argument)
</code></pre>
<p>حتى مع خمس تعليمات فقط، بدأت الدالة <code>run_code</code> تصبح مُرهقة. فلو أبقينا على هذه البنية، لما احتيجنا إلى فرع واحد من جملة <code>if</code> لكل تعليمة. وهنا يمكننا أن نستفيد من البحث الديناميكي عن الدوال في بايثون. فنحن نعرّف دائمًا دالة اسمها <code>FOO</code> لتنفيذ التعليم المسمّى <code>FOO</code>، وبذلك يمكننا استخدام دالة <code>getattr</code> في بايثون للبحث عن الدالة في الحال بدلًا من جملة <code>if</code> الكبيرة. عندئذٍ تبدو الدالة <code>run_code</code> كالتالي:</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">execute</span>(<span class="hljs-params">self, what_to_execute</span>):
        instructions = what_to_execute[<span class="hljs-string">&quot;instructions&quot;</span>]
        <span class="hljs-keyword">for</span> each_step <span class="hljs-keyword">in</span> instructions:
            instruction, argument = each_step
            argument = <span class="hljs-variable language_">self</span>.parse_argument(instruction, argument, what_to_execute)
            bytecode_method = <span class="hljs-built_in">getattr</span>(<span class="hljs-variable language_">self</span>, instruction)
            <span class="hljs-keyword">if</span> argument <span class="hljs-keyword">is</span> <span class="hljs-literal">None</span>:
                bytecode_method()
            <span class="hljs-keyword">else</span>:
                bytecode_method(argument)
</code></pre>
<h2 id="real-python-bytecode-شيفرة-بايت-بايثون-الحقيقية"><bdi>Real Python Bytecode </bdi>(شيفرة بايت بايثون الحقيقية)</h2>
<p>في هذه المرحلة، سنتخلّى عن مجموعات التعليمات اللعبية التي بنيناها وننتقل إلى شيفرة بايت بايثون الحقيقية. وبنية شيفرة البايت مشابهة لمجموعات التعليمات المطوّلة في مفسّرنا اللعبي، باستثناء أنها تستخدم بايتًا واحدًا بدل اسم طويل لتحديد كل تعليمة. ولفهم هذه البنية، سنمرّ عبر شيفرة بايت دالة قصيرة. فكّر في المثال أدناه:</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">def</span> <span class="hljs-title function_">cond</span>():
<span class="hljs-meta">... </span>    x = <span class="hljs-number">3</span>
<span class="hljs-meta">... </span>    <span class="hljs-keyword">if</span> x &lt; <span class="hljs-number">5</span>:
<span class="hljs-meta">... </span>        <span class="hljs-keyword">return</span> <span class="hljs-string">&#x27;yes&#x27;</span>
<span class="hljs-meta">... </span>    <span class="hljs-keyword">else</span>:
<span class="hljs-meta">... </span>        <span class="hljs-keyword">return</span> <span class="hljs-string">&#x27;no&#x27;</span>
...
</code></pre>
<p>يكشف بايثون عن كمّ هائل من تفاصيله الداخلية في زمن التشغيل، ويمكننا الوصول إليها مباشرةً من الواجهة التفاعلية. بالنسبة إلى كائن الدالة <code>cond</code>، فإن <code>cond.__code__</code> هو كائن الشيفرة المرتبط بها، و<code>cond.__code__.co_code</code> هو شيفرة البايت. ونادرًا ما يوجد سبب وجيه لاستخدام هاتين الخاصيتين مباشرةً حين تكتب شيفرة بايثون، لكنهما تتيحان لنا أن نقوم بكل أنواع العبث، وأن ننظر في التفاصيل الداخلية لفهمها.</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span>cond.__code__.co_code  <span class="hljs-comment"># the bytecode as raw bytes</span>
<span class="hljs-string">b&#x27;d\\x01\\x00}\\x00\\x00|\\x00\\x00d\\x02\\x00k\\x00\\x00r\\x16\\x00d\\x03\\x00Sd\\x04\\x00Sd\\x00
   \\x00S&#x27;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">list</span>(cond.__code__.co_code)  <span class="hljs-comment"># the bytecode as numbers</span>
[<span class="hljs-number">100</span>, <span class="hljs-number">1</span>, <span class="hljs-number">0</span>, <span class="hljs-number">125</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">124</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">100</span>, <span class="hljs-number">2</span>, <span class="hljs-number">0</span>, <span class="hljs-number">107</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">114</span>, <span class="hljs-number">22</span>, <span class="hljs-number">0</span>, <span class="hljs-number">100</span>, <span class="hljs-number">3</span>, <span class="hljs-number">0</span>, <span class="hljs-number">83</span>, 
 <span class="hljs-number">100</span>, <span class="hljs-number">4</span>, <span class="hljs-number">0</span>, <span class="hljs-number">83</span>, <span class="hljs-number">100</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">83</span>]
</code></pre>
<p>حين نطبع شيفرة البايت فحسب، تبدو غير مفهومة—كل ما نستطيع قوله إنها سلسلة من البايتات. ولحسن الحظ، لدينا أداة قوية يمكننا استخدامها لفهمها: وهي الوحدة <code>dis</code> في مكتبة بايثون القياسية.</p>
<p><code>dis</code> هي مفكّك شيفرة بايت (bytecode disassembler). ويفكّك المفكّك شيفرة منخفضة المستوى كُتبت للآلات، مثل لغة التجميع أو شيفرة البايت، ويطبعها بطريقة يقرأها الإنسان. وحين ننفّذ <code>dis.dis</code>، فإنها تُخرج شرحًا لشيفرة البايت التي مرّرناها إليها.</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span>dis.dis(cond)
  <span class="hljs-number">2</span>           <span class="hljs-number">0</span> LOAD_CONST               <span class="hljs-number">1</span> (<span class="hljs-number">3</span>)
              <span class="hljs-number">3</span> STORE_FAST               <span class="hljs-number">0</span> (x)

  <span class="hljs-number">3</span>           <span class="hljs-number">6</span> LOAD_FAST                <span class="hljs-number">0</span> (x)
              <span class="hljs-number">9</span> LOAD_CONST               <span class="hljs-number">2</span> (<span class="hljs-number">5</span>)
             <span class="hljs-number">12</span> COMPARE_OP               <span class="hljs-number">0</span> (&lt;)
             <span class="hljs-number">15</span> POP_JUMP_IF_FALSE       <span class="hljs-number">22</span>

  <span class="hljs-number">4</span>          <span class="hljs-number">18</span> LOAD_CONST               <span class="hljs-number">3</span> (<span class="hljs-string">&#x27;yes&#x27;</span>)
             <span class="hljs-number">21</span> RETURN_VALUE

  <span class="hljs-number">6</span>     &gt;&gt;   <span class="hljs-number">22</span> LOAD_CONST               <span class="hljs-number">4</span> (<span class="hljs-string">&#x27;no&#x27;</span>)
             <span class="hljs-number">25</span> RETURN_VALUE
             <span class="hljs-number">26</span> LOAD_CONST               <span class="hljs-number">0</span> (<span class="hljs-literal">None</span>)
             <span class="hljs-number">29</span> RETURN_VALUE
</code></pre>
<p>ماذا يعني كل هذا؟ لننظر إلى التعليم الأول <code>LOAD_CONST</code> كمثال. الرقم في العمود الأول (<code>2</code>) يعرض رقم السطر في شيفرة بايثون المصدرية لدينا. أما العمود الثاني فهو فهرس داخل شيفرة البايت، يخبرنا بأن تعليم <code>LOAD_CONST</code> يظهر عند الموضع صفر. والعمود الثالث هو التعليم نفسه، مربوطًا باسمه المقروء. أما العمود الرابع، حين يكون موجودًا، فهو وسيط ذلك التعليم. والعمود الخامس، حين يكون موجودًا، فهو تلميح إلى معنى الوسيط.</p>
<p>فكّر في أول بايتات قليلة من هذه الشيفرة: [100, 1, 0, 125, 0, 0]. فهذه البايتات الستة تمثّل تعليمين مع وسائطيهما. يمكننا استخدام <code>dis.opname</code>، وهو ربط من البايتات إلى نصوص مفهومة، لمعرفة ما يقابله التعليمان 100 و125:</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span>dis.opname[<span class="hljs-number">100</span>]
<span class="hljs-string">&#x27;LOAD_CONST&#x27;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span>dis.opname[<span class="hljs-number">125</span>]
<span class="hljs-string">&#x27;STORE_FAST&#x27;</span>
</code></pre>
<p>البايت الثاني والثالث—أي 1، 0—هما وسائط <code>LOAD_CONST</code>، بينما البايت الخامس والسادس—أي 0، 0—هما وسائط <code>STORE_FAST</code>. تمامًا كما في مثالنا اللعبي، يحتاج <code>LOAD_CONST</code> إلى معرفة أين يجد ثابته ليحمّله، ويحتاج <code>STORE_FAST</code> إلى معرفة الاسم ليخزّنه. (<code>LOAD_CONST</code> في بايثون هو نفسه <code>LOAD_VALUE</code> في مفسّرنا اللعبي، و<code>LOAD_FAST</code> هو نفسه <code>LOAD_NAME</code>.) إذًا تمثّل هذه البايتات الستة أول سطر من الشيفرة، وهو <code>x = 3</code>. (ولماذا نستخدم بايتين لكل وسيط؟ لو استخدم بايثون بايتًا واحدًا فقط لتحديد الثوابت والأسماء بدل بايتين، لما استطاع أن يمتلك إلا 256 اسمًا/ثابتًا مرتبطة بكائن شيفرة واحد. وبعدون بايتين يمكنك أن تملك ما يصل إلى 256 تربيعًا، أي 65,536.)</p>
<h3 id="conditionals-and-loops-الجمل-الشرطية-والحلقات"><bdi>Conditionals and Loops </bdi>(الجمل الشرطية والحلقات)</h3>
<p>حتى الآن، نفّذ المفسّر الشيفرة ببساطة عبر المرور على التعليمات واحدًا تلو الآخر. وهذه مشكلة؛ فنحن كثيرًا ما نرغب في تنفيذ تعليمات معيّنة مرات عديدة، أو في تخطّيها في ظروف معيّنة. ولأن نسمح لأنفسنا بكتابة الحلقات وجمل <code>if</code> في شيفرتنا، يجب أن يكون المفسّر قادرًا على القفز هنا وهناك في مجموعة التعليمات. بمعنى من المعاني، تتعامل بايثون مع الحلقات والجمل الشرطية بعبارات <code>GOTO</code> في شيفرة البايت! انظر إلى تفكيك شيفرة الدالة <code>cond</code> مرة أخرى:</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span>dis.dis(cond)
  <span class="hljs-number">2</span>           <span class="hljs-number">0</span> LOAD_CONST               <span class="hljs-number">1</span> (<span class="hljs-number">3</span>)
              <span class="hljs-number">3</span> STORE_FAST               <span class="hljs-number">0</span> (x)

  <span class="hljs-number">3</span>           <span class="hljs-number">6</span> LOAD_FAST                <span class="hljs-number">0</span> (x)
              <span class="hljs-number">9</span> LOAD_CONST               <span class="hljs-number">2</span> (<span class="hljs-number">5</span>)
             <span class="hljs-number">12</span> COMPARE_OP               <span class="hljs-number">0</span> (&lt;)
             <span class="hljs-number">15</span> POP_JUMP_IF_FALSE       <span class="hljs-number">22</span>

  <span class="hljs-number">4</span>          <span class="hljs-number">18</span> LOAD_CONST               <span class="hljs-number">3</span> (<span class="hljs-string">&#x27;yes&#x27;</span>)
             <span class="hljs-number">21</span> RETURN_VALUE

  <span class="hljs-number">6</span>     &gt;&gt;   <span class="hljs-number">22</span> LOAD_CONST               <span class="hljs-number">4</span> (<span class="hljs-string">&#x27;no&#x27;</span>)
             <span class="hljs-number">25</span> RETURN_VALUE
             <span class="hljs-number">26</span> LOAD_CONST               <span class="hljs-number">0</span> (<span class="hljs-literal">None</span>)
             <span class="hljs-number">29</span> RETURN_VALUE
</code></pre>
<p>تُصرَّف الجملة الشرطية <code>if x &lt; 5</code> في السطر 3 من الشيفرة إلى أربعة تعليمات: <code>LOAD_FAST</code> و<code>LOAD_CONST</code> و<code>COMPARE_OP</code> و<code>POP_JUMP_IF_FALSE</code>. وتولّد <code>x &lt; 5</code> شيفرة تحمّل <code>x</code> وتحمّل 5 وتقارن القيمتين. والتعليم <code>POP_JUMP_IF_FALSE</code> هو المسؤول عن تنفيذ <code>if</code>. وسيُسقط هذا التعليم القيمةَّ العليا من مكدّس المفسّر. فإذا كانت القيمة صادقة، فلا يحدث شيء. (وللقيمة أن تكون «صادقة»—فلا يلزم أن تكون الكائن <code>True</code> نفسه.) وإذا كانت القيمة خاطئة، فإن المفسّر سينتقل إلى تعليمة أخرى.</p>
<p>يُسمّى التعليم الذي سننتهي عنده هدف القفز (jump target)، ويُقدَّم كوسيط لتعليمة <code>POP_JUMP</code>. وهنا هدف القفز هو 22. والتعليم عند الفهرس 22 هو <code>LOAD_CONST</code> في السطر 6. (وتضع <code>dis</code> علامة على أهداف القفز بالرمز <code>&gt;&gt;</code>.) فإذا كانت نتيجة <code>x &lt; 5</code> هي False، فإن المفسّر سينتقل مباشرةً إلى السطر 6 (<code>return &quot;no&quot;</code>)، متخطّيًا السطر 4 (<code>return &quot;yes&quot;</code>). وهكذا يستخدم المفسّر تعليمات القفز لتخطّي أجزاء بعينها من مجموعة التعليمات.</p>
<p>تعتمد حلقات بايثون على القفز أيضًا. في شيفرة البايت أدناه، لاحظ أن السطر <code>while x &lt; 5</code> يولّد شيفرة بايت تكاد تكون مطابقة لتلك المولَّدة عن <code>if x &lt; 10</code>. ففي الحالتين تُحسب المقارنة ثم تتحكّم <code>POP_JUMP_IF_FALSE</code> في أيّ التعليمات تُنفَّذ تاليًا. وفي نهاية السطر 4—أي نهاية جسم الحلقة—يعيد التعليم <code>JUMP_ABSOLUTE</code> المفسّر دائمًا إلى التعليم 9 في أعلى الحلقة. وعندما تصبح x &lt; 5 خاطئة، فإن <code>POP_JUMP_IF_FALSE</code> تقفز بالمفسّر بعد نهاية الحلقة، إلى التعليم 34.</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">def</span> <span class="hljs-title function_">loop</span>():
<span class="hljs-meta">... </span>     x = <span class="hljs-number">1</span>
<span class="hljs-meta">... </span>     <span class="hljs-keyword">while</span> x &lt; <span class="hljs-number">5</span>:
<span class="hljs-meta">... </span>         x = x + <span class="hljs-number">1</span>
<span class="hljs-meta">... </span>     <span class="hljs-keyword">return</span> x
...
<span class="hljs-meta">&gt;&gt;&gt; </span>dis.dis(loop)
  <span class="hljs-number">2</span>           <span class="hljs-number">0</span> LOAD_CONST               <span class="hljs-number">1</span> (<span class="hljs-number">1</span>)
              <span class="hljs-number">3</span> STORE_FAST               <span class="hljs-number">0</span> (x)

  <span class="hljs-number">3</span>           <span class="hljs-number">6</span> SETUP_LOOP              <span class="hljs-number">26</span> (to <span class="hljs-number">35</span>)
        &gt;&gt;    <span class="hljs-number">9</span> LOAD_FAST                <span class="hljs-number">0</span> (x)
             <span class="hljs-number">12</span> LOAD_CONST               <span class="hljs-number">2</span> (<span class="hljs-number">5</span>)
             <span class="hljs-number">15</span> COMPARE_OP               <span class="hljs-number">0</span> (&lt;)
             <span class="hljs-number">18</span> POP_JUMP_IF_FALSE       <span class="hljs-number">34</span>

  <span class="hljs-number">4</span>          <span class="hljs-number">21</span> LOAD_FAST                <span class="hljs-number">0</span> (x)
             <span class="hljs-number">24</span> LOAD_CONST               <span class="hljs-number">1</span> (<span class="hljs-number">1</span>)
             <span class="hljs-number">27</span> BINARY_ADD
             <span class="hljs-number">28</span> STORE_FAST               <span class="hljs-number">0</span> (x)
             <span class="hljs-number">31</span> JUMP_ABSOLUTE            <span class="hljs-number">9</span>
        &gt;&gt;   <span class="hljs-number">34</span> POP_BLOCK

  <span class="hljs-number">5</span>     &gt;&gt;   <span class="hljs-number">35</span> LOAD_FAST                <span class="hljs-number">0</span> (x)
             <span class="hljs-number">38</span> RETURN_VALUE
</code></pre>
<h3 id="explore-bytecode-استكشاف-شيفرة-البايت"><bdi>Explore Bytecode </bdi>(استكشاف شيفرة البايت)</h3>
<p>أشجّعك على أن تجرّب تشغيل <code>dis.dis</code> على الدوال التي تكتبها. وهذه بعض الأسئلة التي تستحق الاستكشاف:</p>
<ul>
<li>ما الفرق بين حلقة <code>for</code> وحلقة <code>while</code> من وجهة نظر مفسّر بايثون؟</li>
<li>كيف يمكنك كتابة دوال مختلفة تولّد شيفرة بايت متطابقة؟</li>
<li>كيف يعمل <code>elif</code>؟ وماذا عن فهم القوائم (list comprehensions)؟</li>
</ul>
<h2 id="frames-الإطارات"><bdi>Frames </bdi>(الإطارات)</h2>
<p>حتى الآن، تعلّمنا أن الآلة الافتراضية لبايثون آلة مكدّس. فهي تمرّ على التعليمات وتقفز بينها، وتدفع القيم على المكدّس وتُسقطها منه. لكن ما زال في نموذجنا الذهني بعض الثغرات. ففي الأمثلة أعلاه، التعليم الأخير هو <code>RETURN_VALUE</code>، وهو يقابل جملة <code>return</code> في الشيفرة. لكن إلى أين يعود هذا التعليم؟</p>
<p>للإجابة عن هذا السؤال، علينا أن نضيف طبقة من التعقيد: الإطار (frame). والإطار مجموعة من المعلومات والسياق الخاص بجزء من الشيفرة. وتُنشأ الإطارات وتُدمَّر في الحال مع تنفيذ شيفرة بايثون الخاصة بك. ويقابل كل <em>استدعاء</em> لدالة إطار واحد—فبينما لكل إطار كائن شيفرة واحد مرتبط به، يمكن أن يكون لكائن الشيفرة الواحد عدّة إطارات كثيرة. فلو كانت لديك دالة تستدعي نفسها تعاوديًا عشر مرات، لكان لديك أحد عشر إطارًا—واحد لكل مستوى من مستويات التعاود وواحد للوحدة (module) التي بدأت منها. وبوجه عام، يوجد إطار واحد لكل نطاق (scope) في برنامج بايثون. فمثلًا، لكل وحدة، ولكل استدعاء دالة، ولكل تعريف صنف، إطار.</p>
<p>تعيش الإطارات على <em>مكدّس الاستدعاءات</em> (call stack)، وهو مكدّس مختلف تمامًا عن المكدّس الذي ناقشناه حتى الآن. (مكدّس الاستدعاءات هو المكدّس الذي أنت أكثر ما تعرفه أصلًا—لقد رأيتَه مطبوعًا في تتبّعات الاستثناءات (tracebacks). فكل سطر في تتبّع استثناء يبدأ بـ&quot;File 'program.py', line 10&quot; يقابل إطارًا واحدًا على مكدّس الاستدعاءات.) أما المكدّس الذي كنّا نفحصه—الذي يتلاعب به المفسّر أثناء تنفيذه لشيفرة البايت—فسنسميه <em>مكدّس البيانات</em>. وهناك أيضًا مكدّس ثالث، يُسمّى <em>مكدّس الكتل</em>. تُستخدم الكتل لأنواع معيّنة من التحكم في التسلسل، وبخاصة الحلقات ومعالجة الاستثناءات. ولكل إطار على مكدّس الاستدعاءات مكدّس بيانات خاص به ومكدّس كتل خاص به.</p>
<p>لنجعل هذا ملموسًا بمثال. نفترض أن مفسّر بايثون ينفّذ حاليًا السطر الموسوم بـ3 أدناه. فالمفسّر في منتصف استدعاء لـ<code>foo</code>، وبدوره يستدعي <code>bar</code>. ويعرض الرسم مخططًا لمكدّس استدعاءات الإطارات، ولمكدّسات الكتل، ولمكدّسات البيانات. (هذه الشيفرة مكتوبة بجلسة واجهة تفاعلية، لذلك عرّفنا أولًا الدوال المطلوبة.) في اللحظة التي تهمّنا، يكون المفسّر منفّذًا <code>foo()</code> في القاع، ثم يدخل إلى جسم <code>foo</code> ثم صعودًا إلى <code>bar</code>.</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">def</span> <span class="hljs-title function_">bar</span>(<span class="hljs-params">y</span>):
<span class="hljs-meta">... </span>    z = y + <span class="hljs-number">3</span>     <span class="hljs-comment"># &lt;--- (3) ... and the interpreter is here.</span>
<span class="hljs-meta">... </span>    <span class="hljs-keyword">return</span> z
...
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">def</span> <span class="hljs-title function_">foo</span>():
<span class="hljs-meta">... </span>    a = <span class="hljs-number">1</span>
<span class="hljs-meta">... </span>    b = <span class="hljs-number">2</span>
<span class="hljs-meta">... </span>    <span class="hljs-keyword">return</span> a + bar(b) <span class="hljs-comment"># &lt;--- (2) ... which is returning a call to bar ...</span>
...
<span class="hljs-meta">&gt;&gt;&gt; </span>foo()             <span class="hljs-comment"># &lt;--- (1) We&#x27;re in the middle of a call to foo ...</span>
<span class="hljs-number">3</span>
</code></pre>
<p><img src="/arabic-cs-library/images/500-lines/interpreter-1-interpreter_callstack.webp" alt="مكدّس الاستدعاءات"></p>
<p>في هذه اللحظة، يكون المفسّر في منتصف الاستدعاء والدالة <code>bar</code>. وهناك ثلاثة إطارات على مكدّس الاستدعاءات: واحد لمستوى الوحدة، وواحد للدالة <code>foo</code>، وواحد لـ<code>bar</code> (callstack.) ولمّا تعود <code>bar</code>، يُسقط الإطار المرتبط بها من مكدّس الاستدعاءات ويُطرح بعيدًا.</p>
<p>يُخبر تعليم شيفرة البايت <code>RETURN_VALUE</code> المفسّر بأن يمرّر قيمة بين الإطارات. وهو أولًا يُسقط القيمة العليا من مكدّس البيانات الخاص بالإطار الأعلى على مكدّس الاستدعاءات. ثم يُسقط الإطار بأكمله من مكدّس الاستدعاءات ويتخلّص منه. وأخيرًا تُدفع القيمة على مكدّس البيانات الخاص بالإطار الذي يليه.</p>
<p>حين كان نيد باتشيلدر وأنا نعمل على Byterun، كان لدينا خطأ جسيم في تنقيذنا لفترة طويلة. وبدلًا من وجود مكدّس بيانات واحد في كل إطار، كان لدينا مكدّس بيانات واحد فقط على الآلة الافتراضية بأكملها. وكنا لدينا عشرات الاختبارات المؤلَّفة من قصاصات صغيرة من شيفرة بايثون، كنّا ننفّذها عبر Byterun وعبر مفسّر بايثون الحقيقي لنتأكّد من حدوث الشيء نفسه في المفسّرين. وكان كل هذه الاختبارات ينجح تقريبًا. ولم يكن الشيء الوحيد الذي تعذّر تشغيله هو المولّدات (generators). وأخيرًا، وبعد قراءة شيفرة CPython بعناية أكبر، أدركنا الخطأ<sup class="footnote-ref"><a href="#fn2" id="fnref2">[2]</a></sup>. وكانت نقل مكدّس بيانات إلى كل إطار هي ما حلّ المشكلة.</p>
<p>وعند مراجعة هذا الخطأ، أدهشني قِدر ما كان قليلًا من بايثون يعتمد على وجود مكدّس بيانات مختلف لكل إطار. فمعظم عمليات مفسّر بايثون تنظّف مكدّس البيانات بعناية، لذا فإن كون الإطارات تتشارك المكدّس نفسه لم يكن مهمًّا. وفي المثال أعلاه، حين ينتهي <code>bar</code> من التنفيذ، سيترك مكدّس بياناته فارغًا. وحتى لو كان <code>foo</code> يتشارك المكدّس نفسه، لكانت القيم في موضع أخفض. لكن مع المولّدات، تكمن خاصية أساسية في القدرة على إيقاف إطار مؤقتًا، والعودة إلى إطار آخر، ثم العودة لاحقًا إلى إطار المولّد لتجده في الحالة نفسها تمامًا التي تركته فيها.</p>
<h2 id="byterun">Byterun</h2>
<p>لدينا الآن سياق كافٍ عن مفسّر بايثون لنبدأ في فحص Byterun.</p>
<p>هناك أربعة أنواع من الكائنات في Byterun:</p>
<ul>
<li>صنف <code>VirtualMachine</code>، الذي يدير البنية في أعلى المستويات، وبخاصة مكدّس استدعاءات الإطارات، ويحتوي على ربط من التعليمات إلى العمليات. وهذه نسخة أعقد من كائن <code>Intepreter</code> أعلاه.</li>
<li>صنف <code>Frame</code>. ولكل نسخة من <code>Frame</code> كائن شيفرة واحد، وهي تدير قطعًا أخرى ضرورية من الحالة، وبخاصة نطاقَي الأسماء العالمي والمحلي، ومرجعًا إلى إطار الاستدعاء، وآخر تعليمة شيفرة بايت نُفِّذت.</li>
<li>صنف <code>Function</code>، الذي سيُستخدم بدلاً من دوال بايثون الحقيقية. وتذكّر أن استدعاء دالة ينشئ إطارًا جديدًا في المفسّر. وننفّذ هذا الصنف حتى نتحكّم في إنشاء إطارات جديدة.</li>
<li>صنف <code>Block</code>، وهو يغلّف الخصائص الثلاثة للكتل فحسب. (تفاصيل الكتل ليست جوهرية لفهم مفسّر بايثون، لذا لن ننفق عليها وقتًا طويلًا، لكنها مُدرجة هنا كي يتمكّن Byterun من تشغيل شيفرة بايثون حقيقية.)</li>
</ul>
<h3 id="the-virtualmachine-class-صنف-virtualmachine"><bdi>The <code>VirtualMachine</code> Class </bdi>(صنف <code>VirtualMachine</code>)</h3>
<p>لن يُنشأ سوى نسخة واحدة من <code>VirtualMachine</code> في كل مرة يُشغَّل فيها البرنامج، لأن لدينا مفسّر بايثون واحدًا فقط. ويخزّن <code>VirtualMachine</code> مكدّس الاستدعاءات، وحالة الاستثناء، وقيم الإرجاع في أثناء تمريرها بين الإطارات. ونقطة الدخول لتنفيذ الشيفرة هي الدالة <code>run_code</code>، وهي تأخذ كائن شيفرة مصرَّفًا كوسيط. وتبدأ بإعداد إطار وتشغيله. وقد ينشئ هذا الإطار إطارات أخرى؛ وسيكبر مكدّس الاستدعاءات ويصغر مع تنفيذ البرنامج. وحين يعود الإطار الأول في النهاية، يكون التنفيذ قد انتهى.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">VirtualMachineError</span>(<span class="hljs-title class_ inherited__">Exception</span>):
    <span class="hljs-keyword">pass</span>

<span class="hljs-keyword">class</span> <span class="hljs-title class_">VirtualMachine</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.frames = []   <span class="hljs-comment"># The call stack of frames.</span>
        <span class="hljs-variable language_">self</span>.frame = <span class="hljs-literal">None</span>  <span class="hljs-comment"># The current frame.</span>
        <span class="hljs-variable language_">self</span>.return_value = <span class="hljs-literal">None</span>
        <span class="hljs-variable language_">self</span>.last_exception = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">run_code</span>(<span class="hljs-params">self, code, global_names=<span class="hljs-literal">None</span>, local_names=<span class="hljs-literal">None</span></span>):
        <span class="hljs-string">&quot;&quot;&quot; An entry point to execute code using the virtual machine.&quot;&quot;&quot;</span>
        frame = <span class="hljs-variable language_">self</span>.make_frame(code, global_names=global_names, 
                                local_names=local_names)
        <span class="hljs-variable language_">self</span>.run_frame(frame)

</code></pre>
<h3 id="the-frame-class-صنف-frame"><bdi>The <code>Frame</code> Class </bdi>(صنف <code>Frame</code>)</h3>
<p>الآن سنكتب كائن <code>Frame</code>. والإطار مجموعة من الخصائص بلا أي دوال. وكما ذُكر أعلاه، تشمل هذه الخصائص كائن الشيفرة الذي أنشأه المصرّف؛ ونطاقَي الأسماء المحلي والعالمي والمدمج؛ ومرجعًا إلى الإطار السابق؛ ومكدّس بيانات؛ ومكدّس كتل؛ وآخر تعليمة نُفِّذت. (علينا أن نعمل عملًا إضافيًا قليلًا للوصول إلى نطاق الأسماء المدمجة، لأن بايثون يتعامل مع هذا النطاق بصور مختلفة في الوحدات (modules) المختلفة؛ وهذا التفصيل لا يهمّ الآلة الافتراضية.)</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Frame</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, code_obj, global_names, local_names, prev_frame</span>):
        <span class="hljs-variable language_">self</span>.code_obj = code_obj
        <span class="hljs-variable language_">self</span>.global_names = global_names
        <span class="hljs-variable language_">self</span>.local_names = local_names
        <span class="hljs-variable language_">self</span>.prev_frame = prev_frame
        <span class="hljs-variable language_">self</span>.stack = []
        <span class="hljs-keyword">if</span> prev_frame:
            <span class="hljs-variable language_">self</span>.builtin_names = prev_frame.builtin_names
        <span class="hljs-keyword">else</span>:
            <span class="hljs-variable language_">self</span>.builtin_names = local_names[<span class="hljs-string">&#x27;__builtins__&#x27;</span>]
            <span class="hljs-keyword">if</span> <span class="hljs-built_in">hasattr</span>(<span class="hljs-variable language_">self</span>.builtin_names, <span class="hljs-string">&#x27;__dict__&#x27;</span>):
                <span class="hljs-variable language_">self</span>.builtin_names = <span class="hljs-variable language_">self</span>.builtin_names.__dict__

        <span class="hljs-variable language_">self</span>.last_instruction = <span class="hljs-number">0</span>
        <span class="hljs-variable language_">self</span>.block_stack = []
</code></pre>
<p>الآن سنضيف معالجة الإطارات إلى الآلة الافتراضية. وهناك ثلاث دوال مساعدة للإطارات: واحدة لإنشاء إطارات جديدة (وهي المسؤولة عن ترتيب نطاقَي الأسماء للإطار الجديد)، وواحدة للدفع بالإطارات على مكدّس الإطارات، وواحدة لسحبها منه. وهناك دالة رابعة، هي <code>run_frame</code>، تقوم بالعمل الأساسي في تنفيذ الإطار. وسنعود إلى هذا قريبًا.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">VirtualMachine</span>(<span class="hljs-title class_ inherited__">object</span>):
    [... snip ...]

    <span class="hljs-comment"># Frame manipulation</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">make_frame</span>(<span class="hljs-params">self, code, callargs={}, global_names=<span class="hljs-literal">None</span>, local_names=<span class="hljs-literal">None</span></span>):
        <span class="hljs-keyword">if</span> global_names <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">None</span> <span class="hljs-keyword">and</span> local_names <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">None</span>:
            local_names = global_names
        <span class="hljs-keyword">elif</span> <span class="hljs-variable language_">self</span>.frames:
            global_names = <span class="hljs-variable language_">self</span>.frame.global_names
            local_names = {}
        <span class="hljs-keyword">else</span>:
            global_names = local_names = {
                <span class="hljs-string">&#x27;__builtins__&#x27;</span>: __builtins__,
                <span class="hljs-string">&#x27;__name__&#x27;</span>: <span class="hljs-string">&#x27;__main__&#x27;</span>,
                <span class="hljs-string">&#x27;__doc__&#x27;</span>: <span class="hljs-literal">None</span>,
                <span class="hljs-string">&#x27;__package__&#x27;</span>: <span class="hljs-literal">None</span>,
            }
        local_names.update(callargs)
        frame = Frame(code, global_names, local_names, <span class="hljs-variable language_">self</span>.frame)
        <span class="hljs-keyword">return</span> frame

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">push_frame</span>(<span class="hljs-params">self, frame</span>):
        <span class="hljs-variable language_">self</span>.frames.append(frame)
        <span class="hljs-variable language_">self</span>.frame = frame

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">pop_frame</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.frames.pop()
        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.frames:
            <span class="hljs-variable language_">self</span>.frame = <span class="hljs-variable language_">self</span>.frames[-<span class="hljs-number">1</span>]
        <span class="hljs-keyword">else</span>:
            <span class="hljs-variable language_">self</span>.frame = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">run_frame</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">pass</span>
        <span class="hljs-comment"># we&#x27;ll come back to this shortly</span>
</code></pre>
<h3 id="the-function-class-صنف-function"><bdi>The <code>Function</code> Class </bdi>(صنف <code>Function</code>)</h3>
<p>تنفيذ كائن <code>Function</code> ملتبس بعض الشيء، وأغلب تفاصيله ليست حرجة لفهم المفسّر. والأمر المهم الذي ينبغي ملاحظته هو أن استدعاء دالة—أي استدعاء الدالة <code>__call__</code>—ينشئ كائن <code>Frame</code> جديدًا ويبدأ تشغيله.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Function</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&quot;&quot;&quot;
    Create a realistic function object, defining the things the interpreter expects.
    &quot;&quot;&quot;</span>
    __slots__ = [
        <span class="hljs-string">&#x27;func_code&#x27;</span>, <span class="hljs-string">&#x27;func_name&#x27;</span>, <span class="hljs-string">&#x27;func_defaults&#x27;</span>, <span class="hljs-string">&#x27;func_globals&#x27;</span>,
        <span class="hljs-string">&#x27;func_locals&#x27;</span>, <span class="hljs-string">&#x27;func_dict&#x27;</span>, <span class="hljs-string">&#x27;func_closure&#x27;</span>,
        <span class="hljs-string">&#x27;__name__&#x27;</span>, <span class="hljs-string">&#x27;__dict__&#x27;</span>, <span class="hljs-string">&#x27;__doc__&#x27;</span>,
        <span class="hljs-string">&#x27;_vm&#x27;</span>, <span class="hljs-string">&#x27;_func&#x27;</span>,
    ]

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, name, code, globs, defaults, closure, vm</span>):
        <span class="hljs-string">&quot;&quot;&quot;You don&#x27;t need to follow this closely to understand the interpreter.&quot;&quot;&quot;</span>
        <span class="hljs-variable language_">self</span>._vm = vm
        <span class="hljs-variable language_">self</span>.func_code = code
        <span class="hljs-variable language_">self</span>.func_name = <span class="hljs-variable language_">self</span>.__name__ = name <span class="hljs-keyword">or</span> code.co_name
        <span class="hljs-variable language_">self</span>.func_defaults = <span class="hljs-built_in">tuple</span>(defaults)
        <span class="hljs-variable language_">self</span>.func_globals = globs
        <span class="hljs-variable language_">self</span>.func_locals = <span class="hljs-variable language_">self</span>._vm.frame.f_locals
        <span class="hljs-variable language_">self</span>.__dict__ = {}
        <span class="hljs-variable language_">self</span>.func_closure = closure
        <span class="hljs-variable language_">self</span>.__doc__ = code.co_consts[<span class="hljs-number">0</span>] <span class="hljs-keyword">if</span> code.co_consts <span class="hljs-keyword">else</span> <span class="hljs-literal">None</span>

        <span class="hljs-comment"># Sometimes, we need a real Python function.  This is for that.</span>
        kw = {
            <span class="hljs-string">&#x27;argdefs&#x27;</span>: <span class="hljs-variable language_">self</span>.func_defaults,
        }
        <span class="hljs-keyword">if</span> closure:
            kw[<span class="hljs-string">&#x27;closure&#x27;</span>] = <span class="hljs-built_in">tuple</span>(make_cell(<span class="hljs-number">0</span>) <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> closure)
        <span class="hljs-variable language_">self</span>._func = types.FunctionType(code, globs, **kw)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__call__</span>(<span class="hljs-params">self, *args, **kwargs</span>):
        <span class="hljs-string">&quot;&quot;&quot;When calling a Function, make a new frame and run it.&quot;&quot;&quot;</span>
        callargs = inspect.getcallargs(<span class="hljs-variable language_">self</span>._func, *args, **kwargs)
        <span class="hljs-comment"># Use callargs to provide a mapping of arguments: values to pass into the new </span>
        <span class="hljs-comment"># frame.</span>
        frame = <span class="hljs-variable language_">self</span>._vm.make_frame(
            <span class="hljs-variable language_">self</span>.func_code, callargs, <span class="hljs-variable language_">self</span>.func_globals, {}
        )
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>._vm.run_frame(frame)

<span class="hljs-keyword">def</span> <span class="hljs-title function_">make_cell</span>(<span class="hljs-params">value</span>):
    <span class="hljs-string">&quot;&quot;&quot;Create a real Python closure and grab a cell.&quot;&quot;&quot;</span>
    <span class="hljs-comment"># Thanks to Alex Gaynor for help with this bit of twistiness.</span>
    fn = (<span class="hljs-keyword">lambda</span> x: <span class="hljs-keyword">lambda</span>: x)(value)
    <span class="hljs-keyword">return</span> fn.__closure__[<span class="hljs-number">0</span>]
</code></pre>
<p>والآن، على كائن <code>VirtualMachine</code> مجددًا، سنضيف بعض الدوال المساعدة للتعامل مع مكدّس البيانات. فشيفرة البايت التي تتلاعب بالمكدّس تعمل دائمًا على مكدّس بيانات الإطار الحالي. وسيجعل هذا تنفيذنا لدوال <code>POP_TOP</code> و<code>LOAD_FAST</code> وكل التعليمات الأخرى التي تمسّ المكدّس أكثر قابلية للقراءة.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">VirtualMachine</span>(<span class="hljs-title class_ inherited__">object</span>):
    [... snip ...]

    <span class="hljs-comment"># Data stack manipulation</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">top</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.frame.stack[-<span class="hljs-number">1</span>]

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">pop</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.frame.stack.pop()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">push</span>(<span class="hljs-params">self, *vals</span>):
        <span class="hljs-variable language_">self</span>.frame.stack.extend(vals)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">popn</span>(<span class="hljs-params">self, n</span>):
        <span class="hljs-string">&quot;&quot;&quot;Pop a number of values from the value stack.
        A list of \`n\` values is returned, the deepest value first.
        &quot;&quot;&quot;</span>
        <span class="hljs-keyword">if</span> n:
            ret = <span class="hljs-variable language_">self</span>.frame.stack[-n:]
            <span class="hljs-variable language_">self</span>.frame.stack[-n:] = []
            <span class="hljs-keyword">return</span> ret
        <span class="hljs-keyword">else</span>:
            <span class="hljs-keyword">return</span> []
</code></pre>
<p>قبل أن نصل إلى تشغيل إطار، نحتاج إلى دالتين إضافيتين.</p>
<p>الأولى، وهي <code>parse_byte_and_args</code>، تأخذ بايتًا من شيفرة البايت، وتتحقّق مما إذا كان له وسائط، وتحلّل الوسائط إن وُجدت. كما أن هذه الدالة تُحدّث خاصية الإطار <code>last_instruction</code>، وهي مرجع إلى آخر تعليمة نُفِّذت. وتعليمة واحدة طولها بايت واحد إن لم يكن لها وسيط، وثلاثة بايتات إن كان لها وسيط؛ وآخر بايتين هما الوسيط. ويعتمد معنى الوسيط لكل تعليمة على أيّ تعليمة هي. فمثلًا، كما ذُكر أعلاه، بالنسبة إلى <code>POP_JUMP_IF_FALSE</code>، يكون وسيط التعليم هو هدف القفز. أما <code>BUILD_LIST</code>، فهو عدد العناصر في القائمة. و<code>LOAD_CONST</code>، فهو فهرس في قائمة الثوابت.</p>
<p>تستخدم بعض التعليمات أرقامًا بسيطة كوسائط. أما التعليمات الأخرى، فعلينا أن تعمل الآلة الافتراضية عملًا قليلًا لتكتشف ما تعنيه الوسائط. وتكشف الوحدة <code>dis</code> في المكتبة القياسية ورقة مرجعية تشرح أيّ الوسائط تعني ماذا، مما يجعل شيفرتنا أكثر اختصارًا. فمثلًا، تخبرنا القائمة <code>dis.hasname</code> بأن وسائط <code>LOAD_NAME</code> و<code>IMPORT_NAME</code> و<code>LOAD_GLOBAL</code> وتسع تعليمات أخرى لها المعنى نفسه: فبالنسبة إلى هذه التعليمات، يمثّل الوسيط فهرسًا في قائمة الأسماء الموجودة على كائن الشيفرة.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">VirtualMachine</span>(<span class="hljs-title class_ inherited__">object</span>):
    [... snip ...]

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">parse_byte_and_args</span>(<span class="hljs-params">self</span>):
        f = <span class="hljs-variable language_">self</span>.frame
        opoffset = f.last_instruction
        byteCode = f.code_obj.co_code[opoffset]
        f.last_instruction += <span class="hljs-number">1</span>
        byte_name = dis.opname[byteCode]
        <span class="hljs-keyword">if</span> byteCode &gt;= dis.HAVE_ARGUMENT:
            <span class="hljs-comment"># index into the bytecode</span>
            arg = f.code_obj.co_code[f.last_instruction:f.last_instruction+<span class="hljs-number">2</span>]  
            f.last_instruction += <span class="hljs-number">2</span>   <span class="hljs-comment"># advance the instruction pointer</span>
            arg_val = arg[<span class="hljs-number">0</span>] + (arg[<span class="hljs-number">1</span>] * <span class="hljs-number">256</span>)
            <span class="hljs-keyword">if</span> byteCode <span class="hljs-keyword">in</span> dis.hasconst:   <span class="hljs-comment"># Look up a constant</span>
                arg = f.code_obj.co_consts[arg_val]
            <span class="hljs-keyword">elif</span> byteCode <span class="hljs-keyword">in</span> dis.hasname:  <span class="hljs-comment"># Look up a name</span>
                arg = f.code_obj.co_names[arg_val]
            <span class="hljs-keyword">elif</span> byteCode <span class="hljs-keyword">in</span> dis.haslocal: <span class="hljs-comment"># Look up a local name</span>
                arg = f.code_obj.co_varnames[arg_val]
            <span class="hljs-keyword">elif</span> byteCode <span class="hljs-keyword">in</span> dis.hasjrel:  <span class="hljs-comment"># Calculate a relative jump</span>
                arg = f.last_instruction + arg_val
            <span class="hljs-keyword">else</span>:
                arg = arg_val
            argument = [arg]
        <span class="hljs-keyword">else</span>:
            argument = []

        <span class="hljs-keyword">return</span> byte_name, argument
</code></pre>
<p>الدالة التالية هي <code>dispatch</code>، وهي تبحث عن العمليات الخاصة بتعليم معيّن وتنفّذها. وفي مفسّر CPython، يتم هذا التوزيع (dispatch) بجملة تحويل (switch) ضخمة تمتد على 1500 سطر! ولحسن الحظ، بما أننا نكتب بلغة بايثون، يمكننا أن نكون أكثر اختصارًا. وسنعرّف دالةً لكل اسم بايت ثم نستخدم <code>getattr</code> للبحث عنها. تمامًا كما في المفسّر اللعبي أعلاه، إذا كان اسم تعليمتنا هو <code>FOO_BAR</code> فإن الدالة المقابلة ستكون باسم <code>byte_FOO_BAR</code>. أما في الوقت الحالي، فسنُترك محتويات هذه الدوال صندوقًا أسود (black box). وستعيد كل دالة من دوال شيفرة البايت إمّا <code>None</code> وإمّا سلسلة نصية تُسمّى <code>why</code>، وهي قطعة حالة إضافية يحتاجها المفسّر في بعض الحالات. ولا تُستخدم قيم الإرجاع هذه من دوال التعليمات المنفردة إلا كمؤشّرات داخلية لحالة المفسّر—فلا تخلطها بقيم الإرجاع الناتجة عن تنفيذ الإطارات.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">VirtualMachine</span>(<span class="hljs-title class_ inherited__">object</span>):
    [... snip ...]

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">dispatch</span>(<span class="hljs-params">self, byte_name, argument</span>):
        <span class="hljs-string">&quot;&quot;&quot; Dispatch by bytename to the corresponding methods.
        Exceptions are caught and set on the virtual machine.&quot;&quot;&quot;</span>

        <span class="hljs-comment"># When later unwinding the block stack,</span>
        <span class="hljs-comment"># we need to keep track of why we are doing it.</span>
        why = <span class="hljs-literal">None</span>
        <span class="hljs-keyword">try</span>:
            bytecode_fn = <span class="hljs-built_in">getattr</span>(<span class="hljs-variable language_">self</span>, <span class="hljs-string">&#x27;byte_%s&#x27;</span> % byte_name, <span class="hljs-literal">None</span>)
            <span class="hljs-keyword">if</span> bytecode_fn <span class="hljs-keyword">is</span> <span class="hljs-literal">None</span>:
                <span class="hljs-keyword">if</span> byte_name.startswith(<span class="hljs-string">&#x27;UNARY_&#x27;</span>):
                    <span class="hljs-variable language_">self</span>.unaryOperator(byte_name[<span class="hljs-number">6</span>:])
                <span class="hljs-keyword">elif</span> byte_name.startswith(<span class="hljs-string">&#x27;BINARY_&#x27;</span>):
                    <span class="hljs-variable language_">self</span>.binaryOperator(byte_name[<span class="hljs-number">7</span>:])
                <span class="hljs-keyword">else</span>:
                    <span class="hljs-keyword">raise</span> VirtualMachineError(
                        <span class="hljs-string">&quot;unsupported bytecode type: %s&quot;</span> % byte_name
                    )
            <span class="hljs-keyword">else</span>:
                why = bytecode_fn(*argument)
        <span class="hljs-keyword">except</span>:
            <span class="hljs-comment"># deal with exceptions encountered while executing the op.</span>
            <span class="hljs-variable language_">self</span>.last_exception = sys.exc_info()[:<span class="hljs-number">2</span>] + (<span class="hljs-literal">None</span>,)
            why = <span class="hljs-string">&#x27;exception&#x27;</span>

        <span class="hljs-keyword">return</span> why

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">run_frame</span>(<span class="hljs-params">self, frame</span>):
        <span class="hljs-string">&quot;&quot;&quot;Run a frame until it returns (somehow).
        Exceptions are raised, the return value is returned.
        &quot;&quot;&quot;</span>
        <span class="hljs-variable language_">self</span>.push_frame(frame)
        <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
            byte_name, arguments = <span class="hljs-variable language_">self</span>.parse_byte_and_args()

            why = <span class="hljs-variable language_">self</span>.dispatch(byte_name, arguments)

            <span class="hljs-comment"># Deal with any block management we need to do</span>
            <span class="hljs-keyword">while</span> why <span class="hljs-keyword">and</span> frame.block_stack:
                why = <span class="hljs-variable language_">self</span>.manage_block_stack(why)

            <span class="hljs-keyword">if</span> why:
                <span class="hljs-keyword">break</span>

        <span class="hljs-variable language_">self</span>.pop_frame()

        <span class="hljs-keyword">if</span> why == <span class="hljs-string">&#x27;exception&#x27;</span>:
            exc, val, tb = <span class="hljs-variable language_">self</span>.last_exception
            e = exc(val)
            e.__traceback__ = tb
            <span class="hljs-keyword">raise</span> e

        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.return_value
</code></pre>
<h3 id="the-block-class-صنف-block"><bdi>The <code>Block</code> Class </bdi>(صنف <code>Block</code>)</h3>
<p>قبل أن ننفّذ دوال كل تعليمة من تعليمات شيفرة البايت، سنناقش الكتل بإيجاز. وتُستخدم الكتلة لأنواع معيّنة من التحكم في التسلسل، وتحديدًا معالجة الاستثناءات والحلقات. والكتلة مسؤولة عن التأكّد من أن مكدّس البيانات في الحالة المناسبة حين تنتهي العملية. فمثلًا، في الحلقة، يبقى كائن مُتَشِف خاص على المكدّس ما دامت الحلقة قيد التنفيذ، لكنه يُسقط عند انتهائها. ويجب أن يتتبّع المفسّر ما إذا كانت الحلقة ما زالت مستمرة أم انتهت.</p>
<p>ولتتبّع هذه قطعة المعلومات الإضافية، يضبط المفسّر علمًا يشير إلى حالته. وننفّذ هذا العلم كمتغيّر اسمه <code>why</code>، ويمكن أن يكون <code>None</code> أو إحدى السلاسل النصية <code>&quot;continue&quot;</code> أو <code>&quot;break&quot;</code> أو <code>&quot;exception&quot;</code> أو <code>&quot;return&quot;</code>. وهذا يوضّح أيّ نوع من التلاعب بمكدّس الكتل ومكدّس البيانات ينبغي أن يحدث. ولنسعد إلى مثال كائن التشيف، إذا كان قمة مكدّس الكتل كتلة <code>loop</code> وكان شيفرة <code>why</code> هي <code>continue</code>، فينبغي لكائن التشيف أن يبقى على مكدّس البيانات، أما إذا كانت شيفرة <code>why</code> هي <code>break</code> فينبغي أن يُسقط منه.</p>
<p>تفاصيل التلاعب بالكتل دقيقة ومربكة، ولن ننفق وقتًا أطول على هذا، لكن القرّاء المهتمّين مدعوّون للنظر فيه بعناية.</p>
<pre><code class="language-python">Block = collections.namedtuple(<span class="hljs-string">&quot;Block&quot;</span>, <span class="hljs-string">&quot;type, handler, stack_height&quot;</span>)

<span class="hljs-keyword">class</span> <span class="hljs-title class_">VirtualMachine</span>(<span class="hljs-title class_ inherited__">object</span>):
    [... snip ...]

    <span class="hljs-comment"># Block stack manipulation</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">push_block</span>(<span class="hljs-params">self, b_type, handler=<span class="hljs-literal">None</span></span>):
        stack_height = <span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.frame.stack)
        <span class="hljs-variable language_">self</span>.frame.block_stack.append(Block(b_type, handler, stack_height))

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">pop_block</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.frame.block_stack.pop()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">unwind_block</span>(<span class="hljs-params">self, block</span>):
        <span class="hljs-string">&quot;&quot;&quot;Unwind the values on the data stack corresponding to a given block.&quot;&quot;&quot;</span>
        <span class="hljs-keyword">if</span> block.<span class="hljs-built_in">type</span> == <span class="hljs-string">&#x27;except-handler&#x27;</span>:
            <span class="hljs-comment"># The exception itself is on the stack as type, value, and traceback.</span>
            offset = <span class="hljs-number">3</span>  
        <span class="hljs-keyword">else</span>:
            offset = <span class="hljs-number">0</span>

        <span class="hljs-keyword">while</span> <span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.frame.stack) &gt; block.level + offset:
            <span class="hljs-variable language_">self</span>.pop()

        <span class="hljs-keyword">if</span> block.<span class="hljs-built_in">type</span> == <span class="hljs-string">&#x27;except-handler&#x27;</span>:
            traceback, value, exctype = <span class="hljs-variable language_">self</span>.popn(<span class="hljs-number">3</span>)
            <span class="hljs-variable language_">self</span>.last_exception = exctype, value, traceback

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">manage_block_stack</span>(<span class="hljs-params">self, why</span>):
        <span class="hljs-string">&quot;&quot;&quot; &quot;&quot;&quot;</span>
        frame = <span class="hljs-variable language_">self</span>.frame
        block = frame.block_stack[-<span class="hljs-number">1</span>]
        <span class="hljs-keyword">if</span> block.<span class="hljs-built_in">type</span> == <span class="hljs-string">&#x27;loop&#x27;</span> <span class="hljs-keyword">and</span> why == <span class="hljs-string">&#x27;continue&#x27;</span>:
            <span class="hljs-variable language_">self</span>.jump(<span class="hljs-variable language_">self</span>.return_value)
            why = <span class="hljs-literal">None</span>
            <span class="hljs-keyword">return</span> why

        <span class="hljs-variable language_">self</span>.pop_block()
        <span class="hljs-variable language_">self</span>.unwind_block(block)

        <span class="hljs-keyword">if</span> block.<span class="hljs-built_in">type</span> == <span class="hljs-string">&#x27;loop&#x27;</span> <span class="hljs-keyword">and</span> why == <span class="hljs-string">&#x27;break&#x27;</span>:
            why = <span class="hljs-literal">None</span>
            <span class="hljs-variable language_">self</span>.jump(block.handler)
            <span class="hljs-keyword">return</span> why

        <span class="hljs-keyword">if</span> (block.<span class="hljs-built_in">type</span> <span class="hljs-keyword">in</span> [<span class="hljs-string">&#x27;setup-except&#x27;</span>, <span class="hljs-string">&#x27;finally&#x27;</span>] <span class="hljs-keyword">and</span> why == <span class="hljs-string">&#x27;exception&#x27;</span>):
            <span class="hljs-variable language_">self</span>.push_block(<span class="hljs-string">&#x27;except-handler&#x27;</span>)
            exctype, value, tb = <span class="hljs-variable language_">self</span>.last_exception
            <span class="hljs-variable language_">self</span>.push(tb, value, exctype)
            <span class="hljs-variable language_">self</span>.push(tb, value, exctype) <span class="hljs-comment"># yes, twice</span>
            why = <span class="hljs-literal">None</span>
            <span class="hljs-variable language_">self</span>.jump(block.handler)
            <span class="hljs-keyword">return</span> why

        <span class="hljs-keyword">elif</span> block.<span class="hljs-built_in">type</span> == <span class="hljs-string">&#x27;finally&#x27;</span>:
            <span class="hljs-keyword">if</span> why <span class="hljs-keyword">in</span> (<span class="hljs-string">&#x27;return&#x27;</span>, <span class="hljs-string">&#x27;continue&#x27;</span>):
                <span class="hljs-variable language_">self</span>.push(<span class="hljs-variable language_">self</span>.return_value)

            <span class="hljs-variable language_">self</span>.push(why)

            why = <span class="hljs-literal">None</span>
            <span class="hljs-variable language_">self</span>.jump(block.handler)
            <span class="hljs-keyword">return</span> why
        <span class="hljs-keyword">return</span> why
</code></pre>
<h2 id="the-instructions-التعليمات"><bdi>The Instructions </bdi>(التعليمات)</h2>
<p>لم يبقَ سوى تنفيذ عشرات الدوال الخاصة بالتعليمات. فالتعليمات الفعلية هي أقل أجزاء المفسّر إثارةً للاهتمام، لذا نعرض هنا عددًا قليلًا منها فحسب، لكن التنفيذ الكامل <a href="https://github.com/nedbat/byterun">متاح على GitHub</a>. (وقد أدرج هنا ما يكفي من التعليمات لتنفيذ جميع أمثلة الشيفرة التي فكّكناها أعلاه.)</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">VirtualMachine</span>(<span class="hljs-title class_ inherited__">object</span>):
    [... snip ...]

    <span class="hljs-comment">## Stack manipulation</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_LOAD_CONST</span>(<span class="hljs-params">self, const</span>):
        <span class="hljs-variable language_">self</span>.push(const)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_POP_TOP</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.pop()

    <span class="hljs-comment">## Names</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_LOAD_NAME</span>(<span class="hljs-params">self, name</span>):
        frame = <span class="hljs-variable language_">self</span>.frame
        <span class="hljs-keyword">if</span> name <span class="hljs-keyword">in</span> frame.f_locals:
            val = frame.f_locals[name]
        <span class="hljs-keyword">elif</span> name <span class="hljs-keyword">in</span> frame.f_globals:
            val = frame.f_globals[name]
        <span class="hljs-keyword">elif</span> name <span class="hljs-keyword">in</span> frame.f_builtins:
            val = frame.f_builtins[name]
        <span class="hljs-keyword">else</span>:
            <span class="hljs-keyword">raise</span> NameError(<span class="hljs-string">&quot;name &#x27;%s&#x27; is not defined&quot;</span> % name)
        <span class="hljs-variable language_">self</span>.push(val)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_STORE_NAME</span>(<span class="hljs-params">self, name</span>):
        <span class="hljs-variable language_">self</span>.frame.f_locals[name] = <span class="hljs-variable language_">self</span>.pop()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_LOAD_FAST</span>(<span class="hljs-params">self, name</span>):
        <span class="hljs-keyword">if</span> name <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.frame.f_locals:
            val = <span class="hljs-variable language_">self</span>.frame.f_locals[name]
        <span class="hljs-keyword">else</span>:
            <span class="hljs-keyword">raise</span> UnboundLocalError(
                <span class="hljs-string">&quot;local variable &#x27;%s&#x27; referenced before assignment&quot;</span> % name
            )
        <span class="hljs-variable language_">self</span>.push(val)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_STORE_FAST</span>(<span class="hljs-params">self, name</span>):
        <span class="hljs-variable language_">self</span>.frame.f_locals[name] = <span class="hljs-variable language_">self</span>.pop()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_LOAD_GLOBAL</span>(<span class="hljs-params">self, name</span>):
        f = <span class="hljs-variable language_">self</span>.frame
        <span class="hljs-keyword">if</span> name <span class="hljs-keyword">in</span> f.f_globals:
            val = f.f_globals[name]
        <span class="hljs-keyword">elif</span> name <span class="hljs-keyword">in</span> f.f_builtins:
            val = f.f_builtins[name]
        <span class="hljs-keyword">else</span>:
            <span class="hljs-keyword">raise</span> NameError(<span class="hljs-string">&quot;global name &#x27;%s&#x27; is not defined&quot;</span> % name)
        <span class="hljs-variable language_">self</span>.push(val)

    <span class="hljs-comment">## Operators</span>

    BINARY_OPERATORS = {
        <span class="hljs-string">&#x27;POWER&#x27;</span>:    <span class="hljs-built_in">pow</span>,
        <span class="hljs-string">&#x27;MULTIPLY&#x27;</span>: operator.mul,
        <span class="hljs-string">&#x27;FLOOR_DIVIDE&#x27;</span>: operator.floordiv,
        <span class="hljs-string">&#x27;TRUE_DIVIDE&#x27;</span>:  operator.truediv,
        <span class="hljs-string">&#x27;MODULO&#x27;</span>:   operator.mod,
        <span class="hljs-string">&#x27;ADD&#x27;</span>:      operator.add,
        <span class="hljs-string">&#x27;SUBTRACT&#x27;</span>: operator.sub,
        <span class="hljs-string">&#x27;SUBSCR&#x27;</span>:   operator.getitem,
        <span class="hljs-string">&#x27;LSHIFT&#x27;</span>:   operator.lshift,
        <span class="hljs-string">&#x27;RSHIFT&#x27;</span>:   operator.rshift,
        <span class="hljs-string">&#x27;AND&#x27;</span>:      operator.and_,
        <span class="hljs-string">&#x27;XOR&#x27;</span>:      operator.xor,
        <span class="hljs-string">&#x27;OR&#x27;</span>:       operator.or_,
    }

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">binaryOperator</span>(<span class="hljs-params">self, op</span>):
        x, y = <span class="hljs-variable language_">self</span>.popn(<span class="hljs-number">2</span>)
        <span class="hljs-variable language_">self</span>.push(<span class="hljs-variable language_">self</span>.BINARY_OPERATORS[op](https://github.com/aosabook/<span class="hljs-number">500l</span>ines/blob/master/x, y))

    COMPARE_OPERATORS = [
        operator.lt,
        operator.le,
        operator.eq,
        operator.ne,
        operator.gt,
        operator.ge,
        <span class="hljs-keyword">lambda</span> x, y: x <span class="hljs-keyword">in</span> y,
        <span class="hljs-keyword">lambda</span> x, y: x <span class="hljs-keyword">not</span> <span class="hljs-keyword">in</span> y,
        <span class="hljs-keyword">lambda</span> x, y: x <span class="hljs-keyword">is</span> y,
        <span class="hljs-keyword">lambda</span> x, y: x <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> y,
        <span class="hljs-keyword">lambda</span> x, y: <span class="hljs-built_in">issubclass</span>(x, Exception) <span class="hljs-keyword">and</span> <span class="hljs-built_in">issubclass</span>(x, y),
    ]

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_COMPARE_OP</span>(<span class="hljs-params">self, opnum</span>):
        x, y = <span class="hljs-variable language_">self</span>.popn(<span class="hljs-number">2</span>)
        <span class="hljs-variable language_">self</span>.push(<span class="hljs-variable language_">self</span>.COMPARE_OPERATORS[opnum](https://github.com/aosabook/<span class="hljs-number">500l</span>ines/blob/master/x, y))

    <span class="hljs-comment">## Attributes and indexing</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_LOAD_ATTR</span>(<span class="hljs-params">self, attr</span>):
        obj = <span class="hljs-variable language_">self</span>.pop()
        val = <span class="hljs-built_in">getattr</span>(obj, attr)
        <span class="hljs-variable language_">self</span>.push(val)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_STORE_ATTR</span>(<span class="hljs-params">self, name</span>):
        val, obj = <span class="hljs-variable language_">self</span>.popn(<span class="hljs-number">2</span>)
        <span class="hljs-built_in">setattr</span>(obj, name, val)

    <span class="hljs-comment">## Building</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_BUILD_LIST</span>(<span class="hljs-params">self, count</span>):
        elts = <span class="hljs-variable language_">self</span>.popn(count)
        <span class="hljs-variable language_">self</span>.push(elts)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_BUILD_MAP</span>(<span class="hljs-params">self, size</span>):
        <span class="hljs-variable language_">self</span>.push({})

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_STORE_MAP</span>(<span class="hljs-params">self</span>):
        the_map, val, key = <span class="hljs-variable language_">self</span>.popn(<span class="hljs-number">3</span>)
        the_map[key] = val
        <span class="hljs-variable language_">self</span>.push(the_map)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_LIST_APPEND</span>(<span class="hljs-params">self, count</span>):
        val = <span class="hljs-variable language_">self</span>.pop()
        the_list = <span class="hljs-variable language_">self</span>.frame.stack[-count] <span class="hljs-comment"># peek</span>
        the_list.append(val)

    <span class="hljs-comment">## Jumps</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_JUMP_FORWARD</span>(<span class="hljs-params">self, jump</span>):
        <span class="hljs-variable language_">self</span>.jump(jump)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_JUMP_ABSOLUTE</span>(<span class="hljs-params">self, jump</span>):
        <span class="hljs-variable language_">self</span>.jump(jump)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_POP_JUMP_IF_TRUE</span>(<span class="hljs-params">self, jump</span>):
        val = <span class="hljs-variable language_">self</span>.pop()
        <span class="hljs-keyword">if</span> val:
            <span class="hljs-variable language_">self</span>.jump(jump)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_POP_JUMP_IF_FALSE</span>(<span class="hljs-params">self, jump</span>):
        val = <span class="hljs-variable language_">self</span>.pop()
        <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> val:
            <span class="hljs-variable language_">self</span>.jump(jump)

    <span class="hljs-comment">## Blocks</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_SETUP_LOOP</span>(<span class="hljs-params">self, dest</span>):
        <span class="hljs-variable language_">self</span>.push_block(<span class="hljs-string">&#x27;loop&#x27;</span>, dest)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_GET_ITER</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.push(<span class="hljs-built_in">iter</span>(<span class="hljs-variable language_">self</span>.pop()))

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_FOR_ITER</span>(<span class="hljs-params">self, jump</span>):
        iterobj = <span class="hljs-variable language_">self</span>.top()
        <span class="hljs-keyword">try</span>:
            v = <span class="hljs-built_in">next</span>(iterobj)
            <span class="hljs-variable language_">self</span>.push(v)
        <span class="hljs-keyword">except</span> StopIteration:
            <span class="hljs-variable language_">self</span>.pop()
            <span class="hljs-variable language_">self</span>.jump(jump)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_BREAK_LOOP</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&#x27;break&#x27;</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_POP_BLOCK</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.pop_block()

    <span class="hljs-comment">## Functions</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_MAKE_FUNCTION</span>(<span class="hljs-params">self, argc</span>):
        name = <span class="hljs-variable language_">self</span>.pop()
        code = <span class="hljs-variable language_">self</span>.pop()
        defaults = <span class="hljs-variable language_">self</span>.popn(argc)
        globs = <span class="hljs-variable language_">self</span>.frame.f_globals
        fn = Function(name, code, globs, defaults, <span class="hljs-literal">None</span>, <span class="hljs-variable language_">self</span>)
        <span class="hljs-variable language_">self</span>.push(fn)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_CALL_FUNCTION</span>(<span class="hljs-params">self, arg</span>):
        lenKw, lenPos = <span class="hljs-built_in">divmod</span>(arg, <span class="hljs-number">256</span>) <span class="hljs-comment"># KWargs not supported here</span>
        posargs = <span class="hljs-variable language_">self</span>.popn(lenPos)

        func = <span class="hljs-variable language_">self</span>.pop()
        frame = <span class="hljs-variable language_">self</span>.frame
        retval = func(*posargs)
        <span class="hljs-variable language_">self</span>.push(retval)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">byte_RETURN_VALUE</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.return_value = <span class="hljs-variable language_">self</span>.pop()
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;return&quot;</span>
</code></pre>
<h2 id="dynamic-typing-what-the-compiler-doesnt-know-الأنواع-الديناميكية-ما-لا-يعرفه-المصرف"><bdi>Dynamic Typing: What the Compiler Doesn't Know </bdi>(الأنواع الديناميكية: ما لا يعرفه المصرّف)</h2>
<p>من الأشياء التي قد سمعت بها أن بايثون لغة «ديناميكية»—وبخاصة أنها «مكتوبة بأنواع ديناميكية». والعمل الذي أنجزناه حتى هذه النقطة يلقي بعض الضوء على هذا الوصف.</p>
<p>أحد معاني «ديناميكية» في هذا السياق هو أن قدرًا كبيرًا من العمل يتم في زمن التشغيل. فقد رأينا في وقت سابق أن مصرّف بايثون لا يملك معلومات كثيرة عمّا تفعله الشيفرة فعلًا. فمثلًا، فكّر في الدالة القصيرة <code>mod</code> أدناه. تأخذ <code>mod</code> وسيطين وتُعيد الأول على الثاني (باقي القسمة). وفي شيفرة البايت، نرى أن المتغيّرين <code>a</code> و<code>b</code> يُحمَّلان، ثم تُجري شيفرة البايت <code>BINARY_MODULO</code> عملية الباقي على النفس بنفسها.</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">def</span> <span class="hljs-title function_">mod</span>(<span class="hljs-params">a, b</span>):
<span class="hljs-meta">... </span>   <span class="hljs-keyword">return</span> a % b
<span class="hljs-meta">&gt;&gt;&gt; </span>dis.dis(mod)
  <span class="hljs-number">2</span>           <span class="hljs-number">0</span> LOAD_FAST                <span class="hljs-number">0</span> (a)
              <span class="hljs-number">3</span> LOAD_FAST                <span class="hljs-number">1</span> (b)
              <span class="hljs-number">6</span> BINARY_MODULO
              <span class="hljs-number">7</span> RETURN_VALUE
<span class="hljs-meta">&gt;&gt;&gt; </span>mod(<span class="hljs-number">19</span>, <span class="hljs-number">5</span>)
<span class="hljs-number">4</span>
</code></pre>
<p>حساب 19 <code>%</code> 5 يعطي 4—ولا مفاجأة هنا. فماذا يحدث إن استدعيناها بوسائط مختلفة؟</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span>mod(<span class="hljs-string">&quot;by%sde&quot;</span>, <span class="hljs-string">&quot;teco&quot;</span>)
<span class="hljs-string">&#x27;bytecode&#x27;</span>
</code></pre>
<p>وماذا حدث للتوّ؟ لقد رأيتَ هذه الصياغة على الأرجح من قبل، لكن في سياق مختلف:</p>
<pre><code>&gt;&gt;&gt; print(&quot;by%sde&quot; % &quot;teco&quot;)
bytecode
</code></pre>
<p>استخدام الرمز <code>%</code> لصياغة نص للطباعة يعني استدعاء التعليمة <code>BINARY_MODULO</code>. وهذه التعليمة تأخذ الباقي بين أعلى قيمتين على المكدّس لحظة تنفيذ التعليمة—سواء كانتا نصين أو عددين صحيحين أو نسخًا من صنف عرّفته بنفسك. وقد وُلِّدت شيفرة البايت حين صُرِّفت الدالة (وبالمناسبة، حين عُرِّفت)، وتُستخدم شيفرة البايت نفسها مع أنواع مختلفة من الوسائط.</p>
<p>يعرف مصرّف بايثون القليل نسبيًا عن الأثر الذي سيُحدثته شيفرة البايت. فعلى المفسّر أن يحدّد نوع الكائن الذي تعمل عليه <code>BINARY_MODULO</code> ويقوم بالشيء الصحيح لذلك النوع. ولهذا يُوصف بايثون بأنه <em>مكتوب بأنواع ديناميكية</em>: فأنت لا تعرف أنواع وسائط هذه الدالة حتى تشغّلها فعلًا. وبالمقابل، في لغة مكتوبة بأنواع ساكنة (statically typed)، يخبر المبرمج المصرّف مسبقًا بما ستكون عليه أنواع الوسائط (أو يستنتجها المصرّف وحده).</p>
<p>جهل المصرّف هو أحد التحديات التي تواجه تحسين بايثون أو تحليلها تحليلًا ساكنًا—فمجرد النظر إلى شيفرة البايت، من دون تشغيل الشيفرة فعلًا، لا تعرف ما سيفعله كل تعليمة! وفي الواقع، يمكنك أن تُعرّف صنفًا ينفّذ الدالة <code>__mod__</code>، وسيستدعي بايثون تلك الدالة إذا استخدمت <code>%</code> على كائناتك. إذًا يمكن لـ<code>BINARY_MODULO</code> أن ينفّذ أي شيفرة على الإطلاق!</p>
<p>مجرّد النظر إلى الشيفرة التالية، تبدو أول عملية حساب لـ<code>a % b</code> مهدورةً للوقت.</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">mod</span>(<span class="hljs-params">a,b</span>):
    a % b
    <span class="hljs-keyword">return</span> a %b
</code></pre>
<p>للأسف، لا يستطيع التحليل الساكن لهذه الشيفرة—من النوع الذي يمكنك إجراؤه من دون تشغيلها—أن يتأكّد من أن <code>a % b</code> الأولى لا تفعل شيئًا حقًا. فاستدعاء <code>__mod__</code> عبر <code>%</code> قد يكتب إلى ملف، أو يتفاعل مع جزء آخر من برنامجك، أو يفعل حرفيًا أي شيء آخر ممكن في بايثون. ومن الصعب تحسين دالة حين لا تعرف ما تفعله! ففي الورقة الرائعة لسَيَرِل باور وأليكس روبينستاين &quot;إلى أي حدّ يمكننا أن نجعل بايثون المفسَّرة سريعة؟&quot; يذكران: &quot;في غياب معلومات الأنواع على نحو عام، يجب التعامل مع كل تعليمة على أنها <code>INVOKE_ARBITRARY_METHOD</code>.&quot;</p>
<h2 id="conclusion-الخلاصة"><bdi>Conclusion </bdi>(الخلاصة)</h2>
<p>Byterun هو مفسّر بايثون مُدمج يسهل فهمه أكثر من CPython. ويُحاكي Byterun التفاصيل البنيوية الأساسية لـCPython: مفسّرًا قائمًا على مكدّس يعمل على مجموعات تعليمات تُدعى شيفرة بايت. فهو يمرّ على هذه التعليمات أو يقفز بينها، مدفوعًا إلى مكدّس بيانات ومُسقطًا منه. ويُنشئ المفسّر الإطارات ويهدمها ويقفز بينها مع استدعائه الدوال والمولّدات وعودته منها. ويشارك Byterun المفسّر الحقيقي قيوده أيضًا: فبما أن بايثون تستخدم أنواعًا ديناميكية، يجب على المفسّر أن يبذل جهدًا كبيرًا في زمن التشغيل لتحديد السلوك الصحيح للبرنامج.</p>
<p>أشجّعك على تفكيك برامجك وتشغيلها باستخدام Byterun. فستصطدم سريعًا بتعليمات لا ينفّذها هذا الإصدار الأقصر من Byterun. ويمكن العثور على التنفيذ الكامل في https://github.com/nedbat/byterun—أو، بقراءة شيفرة <code>ceval.c</code> الخاصة بمفسّر CPython الحقيقي قراءةً متأنّية، يمكنك أن تنفّذه بنفسك!</p>
<h2 id="acknowledgements-شكر-وتقدير"><bdi>Acknowledgements </bdi>(شكر وتقدير)</h2>
<p>أشكر نيد باتشيلدر على إطلاق هذا المشروع وتوجيه مساهماتي، وMichael Arntzenius على مساعدته في تنقيح الشيفرة وتحرير النثر، وليتا مونتوبولي على تعديلاتها، وعلى مجتمع مركز Recurse Center بأكمله على دعمه واهتمامه. وأي أخطاء هي أخطائي أنا.</p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>يستند هذا الفصل إلى شيفرة بايت (bytecode) أنتجتها Python 3.5 أو
ما قبلها، إذ طرأت بعض التغييرات على مواصفة شيفرة البايت في Python
3.6. <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn2" class="footnote-item"><p>أشكر Michael Arntzenius على رؤيته الثاقبة بخصوص هذا الخطأ. <a href="#fnref2" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,t={book:s,chapter:a,chapterTitle:n,slug:l,title:e,headings:p,html:c};export{s as book,a as chapter,n as chapterTitle,t as default,p as headings,c as html,l as slug,e as title};
