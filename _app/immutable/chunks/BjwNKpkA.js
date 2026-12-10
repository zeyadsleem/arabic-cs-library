const s="dive-into-systems",n="c6-asm-intro",e="6. تحت C: الغوص في لغة التجميع",a="index",t="6. تحت السطح: الغوص في لغة التجميع",o=[{depth:3,id:"the-benefits-of-learning-assembly-فوائد-تعلم-لغة-التجميع",text:"The benefits of learning assembly (فوائد تعلّم لغة التجميع)"},{depth:3,id:"what-you-will-learn-in-the-coming-chapters-ما-ستتعلمه-في-الفصول-القادمة",text:"What you will learn in the coming chapters (ما ستتعلمه في الفصول القادمة)"}],i=`<p><em>تحت السطح، تحت السطح</em></p>
<p><em>ألا تعلم أنه خير</em></p>
<p><em>من التعامل مع السجلات</em></p>
<p><em>ولغة التجميع؟</em></p>
<p>-سيباستيان، على الأرجح</p>
<p>قبل اختراع <strong>compiler (المترجم)</strong> في الأيام الأولى للحوسبة، كان كثير من المبرمجين يكتبون برامجهم بلغة <strong>assembly language (التجميع)</strong>، التي تحدّد مباشرة مجموعة الـ <strong>instructions (التعليمات)</strong> التي يتبعها الحاسوب أثناء التنفيذ. والـ assembly language هي أقرب ما يصل إليه المبرمج إلى البرمجة على مستوى الآلة من دون كتابة الشيفرة مباشرة بالآحاد والأصفار، وهي صورة مقروءة من <strong>machine code (شيفرة الآلة)</strong>. ولكتابة شيفرة assembly فعّالة، يجب على المبرمجين أن يفهموا فهمًا دقيقًا طريقة عمل معمارية الآلة الأساسية.</p>
<p>غيّر اختراع الـ compiler جذريًا الطريقة التي يكتب بها المبرمجون الشيفرة. فالـ compiler يترجم لغة برمجة مقروءة بشريًا (تُكتب عادةً باستخدام كلمات إنجليزية) إلى لغة يفهمها الحاسوب (أي الـ machine code). ويترجم الـ compilers الشيفرة المقروءة بشريًا إلى الـ machine code بالاستناد إلى قواعد لغة البرمجة ومواصفات نظام التشغيل ومجموعة تعليمات الآلة، ويوفّرون قدرًا من اكتشاف الأخطاء وفحص الأنواع أثناء ذلك. وتنتج معظم الـ compilers الحديثة شيفرة assembly لا تقل كفاءة عن شيفرة الـ assembly المكتوبة يدويًا في الأزمنة الغابرة.</p>
<h3 id="the-benefits-of-learning-assembly-فوائد-تعلم-لغة-التجميع"><bdi>The benefits of learning assembly </bdi>(فوائد تعلّم لغة التجميع)</h3>
<p>بالنظر إلى كل فوائد الـ compilers، قد لا يكون واضحًا سبب فائدة تعلّم الـ assembly. غير أن هناك عدة أسباب مقنعة لتعلّم شيفرة الـ assembly وفهمها. إليك بعض الأمثلة.</p>
<h4><bdi>1. Higher-level abstraction hides valuable program details </bdi>(التجريد عالي المستوى يخفي تفاصيل قيّمة عن البرنامج)</h4>
<p>يُعدّ التجريد الذي توفّره لغات البرمجة عالية المستوى نعمة لتقليل تعقيد البرمجة. وفي الوقت نفسه، يسهّل هذا التبسيط على المبرمجين اتخاذ قرارات تصميمية من دون فهم كامل لتبعات خياراتهم على مستوى الآلة. وغالبًا ما يمنع الجهل بالـ assembly المبرمجَ من فهم معلومات قيّمة حول طريقة عمل البرنامج، ويحدّ من قدرته على فهم ما تفعله شيفرته فعليًا.</p>
<p>على سبيل المثال، ألقِ نظرة على البرنامج التالي:</p>
<pre><code class="language-c"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;stdio.h&gt;</span></span>

<span class="hljs-type">int</span> <span class="hljs-title function_">adder</span><span class="hljs-params">()</span> {
    <span class="hljs-type">int</span> a;
    <span class="hljs-keyword">return</span> a + <span class="hljs-number">2</span>;
}

<span class="hljs-type">int</span> <span class="hljs-title function_">assign</span><span class="hljs-params">()</span> {
    <span class="hljs-type">int</span> y = <span class="hljs-number">40</span>;
    <span class="hljs-keyword">return</span> y;
}

<span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">void</span>)</span> {
    <span class="hljs-type">int</span> x;
    assign();
    x = adder();
    <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;x is: %d\\n&quot;</span>, x);
    <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
}
</code></pre>
<p>ما مخرجات البرنامج؟ للوهلة الأولى، تبدو الـ <strong>function (الدالة)</strong> <code>assign</code> بلا أثر، إذ لا يخزّن أي <strong>variable (متغير)</strong> في <code>main</code> قيمة إرجاعها. وتعيد الـ function <code>adder</code> قيمة <code>a + 2</code>، مع أن الـ variable <code>a</code> غير مهيأ (وإن كان الـ compiler ستهيئه إلى 0 على بعض الأجهزة). ومن المتوقع أن تؤدي طباعة <code>x</code> إلى قيمة غير معرّفة. غير أن ترجمة البرنامج وتشغيله على معظم الأجهزة ذات المعالجات 64-بت ينتج باستمرار الإجابة <code>42</code>:</p>
<pre><code class="language-bash">$ gcc -o example example.c
$ ./example
x is: 42
</code></pre>
<p>تبدو مخرجات هذا البرنامج غير منطقية للوهلة الأولى، إذ يبدو أن الـ functions <code>adder</code> و<code>assign</code> غير مترابطتين. وسيساعدك فهم <strong>stack frames (إطارات المكدّس)</strong> وكيفية تنفيذ الـ functions في العمق على إدراك سبب أن الإجابة هي <code>42</code>. وسنعود إلى هذا المثال في الفصول القادمة.</p>
<h4><bdi>2. Some computing systems are too resource-constrained for compilers </bdi>(بعض الأنظمة الحاسوبية محدودة الموارد أكثر من أن تناسب المترجمات)</h4>
<p>أكثر أنواع &quot;الحواسيب&quot; شيوعًا هي تلك التي لا نتبيّن بسهولة أنها حواسيب. فهذه الأجهزة موجودة في كل مكان، من السيارات وآلات صنع القهوة إلى الغسالات والساعات الذكية. وتؤدي الـ <strong>sensors (المستشعرات)</strong> والـ <strong>microcontrollers (المتحكمات الدقيقة)</strong> وغيرها من المعالجات المدمجة دورًا متزايد الهيمنة في حياتنا، وكلها تحتاج إلى برمجيات لتعمل. غير أن المعالجات الموجودة في مثل هذه الأجهزة غالبًا ما تكون صغيرة جدًا إلى حد لا يمكّنها من تنفيذ الشيفرة المترجمة المكتوبة بلغات برمجة عالية المستوى. وفي كثير من الحالات، تحتاج هذه الأجهزة إلى برامج assembly مستقلة لا تعتمد على مكتبات التشغيل التي تتطلبها لغات البرمجة الشائعة.</p>
<h4><bdi>3. Vulnerability analysis </bdi>(تحليل الثغرات)</h4>
<p>تقضي فئة من المتخصصين في الأمن السيبراني أيامهم في محاولة اكتشاف الـ <strong>vulnerabilities (الثغرات)</strong> في مختلف أنواع الأنظمة الحاسوبية. وتتعلق سبل كثيرة لاستغلال البرامج بالطريقة التي يخزّن بها البرنامج معلوماته أثناء التنفيذ. ويمكّن تعلّم الـ assembly هؤلاء المتخصصين من فهم كيف تنشأ الـ vulnerabilities وكيف يمكن استغلالها.</p>
<p>ويقضي متخصصون آخرون في الأمن وقتهم في <strong>reverse engineering (الهندسة العكسية)</strong> للشيفرة الخبيثة في البرمجيات الضارة وغيرها. والمعرفة العملية بالـ assembly ضرورية لتمكين هؤلاء المهندسين من تطوير تدابير مضادة بسرعة لحماية الأنظمة من الهجمات. وأخيرًا، قد ينتهي المطاف بالمطورين الذين يفتقرون إلى فهم كيفية ترجمة شيفرتهم إلى الـ assembly إلى كتابة شيفرة قابلة للاستغلال من دون قصد.</p>
<h4><bdi>4. Critical code sequences in system-level software </bdi>(تسلسلات الشيفرة الحرجة في برمجيات مستوى النظام)</h4>
<p>وأخيرًا، توجد بعض مكونات النظام الحاسوبي التي لا تستطيع الـ compilers تحسينها تحسينًا كافيًا، وتتطلب شيفرة assembly مكتوبة يدويًا. فبعض مستويات النظام تحتوي شيفرة assembly مكتوبة يدويًا في مجالات تكون فيها التحسينات الدقيقة الخاصة بالآلة حاسمة للأداء. فعلى سبيل المثال، تُكتب الـ <strong>boot sequence (تسلسلات الإقلاع)</strong> في جميع الحواسيب بالـ assembly. وتحتوي أنظمة التشغيل غالبًا على شيفرة assembly مكتوبة يدويًا لتبديل سياق الخيوط أو العمليات. وكثيرًا ما يستطيع البشر إنتاج شيفرة assembly أفضل تحسينًا من الـ compilers في هذه التسلسلات القصيرة الحاسمة للأداء.</p>
<h3 id="what-you-will-learn-in-the-coming-chapters-ما-ستتعلمه-في-الفصول-القادمة"><bdi>What you will learn in the coming chapters </bdi>(ما ستتعلمه في الفصول القادمة)</h3>
<p>تغطي الفصول الثلاثة التالية ثلاث صور مختلفة من الـ assembly. يغطي <a href="https://diveintosystems.org/book/C7-x86_64/index.html#_x64_assembly_chapter">الفصل 7</a> و<a href="https://diveintosystems.org/book/C8-IA32/index.html#_IA32_assembly_chapter">الفصل 8</a> معماريتي x86_64 وصورتها الأقدم IA32. ويغطي <a href="https://diveintosystems.org/book/C9-ARM64/index.html#_a64_assembly_chapter">الفصل 9</a> الـ ARMv8-A assembly، وهي <strong>ISA (بنية مجموعة التعليمات)</strong> الموجودة في معظم أجهزة ARM الحديثة، بما فيها الحواسيب أحادية اللوحة مثل Raspberry Pi. ويحتوي <a href="https://diveintosystems.org/book/C10-asm_takeaways/index.html#_assembly_summary">الفصل 10</a> على ملخص وبعض الخلاصات الأساسية لتعلّم الـ assembly.</p>
<p>وكل صورة من صور الـ assembly هذه تنفّذ instruction set architecture (ISA) مختلفة. وتذكّر أن <a href="https://diveintosystems.org/book/C5-Arch/index.html#_what_von_neumann_knew_computer_architecture">ISA</a> تحدّد مجموعة الـ instructions وترميزها الثنائي، ومجموعة <strong>CPU registers (سجلات وحدة المعالجة المركزية)</strong>، وآثار تنفيذ التعليمات على حالة المعالج والذاكرة.</p>
<p>وسترى في الفصول الثلاثة التالية أوجه شبه عامة بين جميع الـ ISAs، منها أن الـ CPU registers تُستخدم <strong>operands (معاملات)</strong> لكثير من الـ instructions، وأن كل ISA توفّر أنواعًا متشابهة من الـ instructions:</p>
<ol>
<li>الـ instructions لحساب العمليات الحسابية والمنطقية، مثل الجمع أو عملية AND على مستوى البتات</li>
<li>الـ instructions للتحكم في مسار التنفيذ تُستخدم لتنفيذ التفريعات مثل if-else والـ <strong>loops (الحلقات)</strong> واستدعاء الـ functions والعودة منها</li>
<li>الـ instructions لنقل البيانات تُحمّل القيم وتخزّنها بين سجلات وحدة المعالجة المركزية والذاكرة</li>
<li>الـ instructions لدفع القيم إلى الـ <strong>stack (المكدّس)</strong> وسحبها منه. تُستخدم هذه الـ instructions لتنفيذ <strong>call stack (مكدّس الاستدعاء)</strong>، حيث يُضاف إطار جديد من ذاكرة الـ stack (يخزّن الـ local variables والـ parameters لدالة قيد التنفيذ) إلى قمة الـ stack عند استدعاء دالة، ويُزال إطار من قمة الـ stack عند العودة من دالة.</li>
</ol>
<p>يترجم الـ C compiler الشيفرة المصدرية إلى مجموعة instructions ISA محددة. ويترجم الـ compiler عبارات C، بما فيها الـ loops و<code>if</code>-<code>else</code> واستدعاءات الـ functions والوصول إلى الـ variables، إلى مجموعة محددة من الـ instructions تعرّفها الـ ISA وتنفّذها وحدة معالجة مصممة لتنفيذ تعليمات هذه البنية. فمثلًا، يترجم الـ compiler C إلى تعليمات x86 لتُنفَّذ على معالج Intel x86، أو يترجم C إلى تعليمات ARM لتُنفَّذ على معالج ARM.</p>
<p>أثناء قراءتك فصول قسم الـ assembly في الكتاب، قد تلاحظ إعادة تعريف بعض المصطلحات الأساسية وإعادة إنتاج بعض الأشكال. وقد صمّمنا كل فصل ليُستخدم باستقلالية في كليات وجامعات معينة، إسهامًا منا في خدمة معلمي علوم الحاسوب الآخرين على أفضل وجه. ورغم أن معظم المادة في كل فصل فريدة، نأمل أن تساعد أوجه الشبه بين الفصول على ترسيخ التشابهات بين صور الـ assembly المختلفة في أذهان القراء.</p>
<p>هل أنت مستعد لتعلّم الـ assembly؟ لنغُص مباشرة إذن! اتبع الروابط أدناه لزيارة الفصول التي تهمك:</p>
<ul>
<li><a href="https://diveintosystems.org/book/C7-x86_64/index.html#_x64_assembly_chapter">تجميع x86-64</a></li>
<li><a href="https://diveintosystems.org/book/C8-IA32/index.html#_IA32_assembly_chapter">تجميع IA32</a></li>
<li><a href="https://diveintosystems.org/book/C9-ARM64/index.html#_a64_assembly_chapter">تجميع ARMv8-A</a></li>
</ul>
`,l={book:s,chapter:n,chapterTitle:e,slug:a,title:t,headings:o,html:i};export{s as book,n as chapter,e as chapterTitle,l as default,o as headings,i as html,a as slug,t as title};
