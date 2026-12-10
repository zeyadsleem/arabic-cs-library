const s="mooc",n="part-10",a="الجزء 10: تراكيب الأصناف",e="4-application-development",l="تطوير تطبيق أكبر",p=[{depth:2,id:"managing-complexity-إدارة-التعقيد",text:"Managing complexity (إدارة التعقيد)"},{depth:2,id:"a-worked-example-phone-book-مثال-تطبيقي-دفتر-الهاتف",text:"A worked example: phone book (مثال تطبيقي: دفتر الهاتف)"},{depth:2,id:"step-1-an-outline-for-the-application-logic-الخطوة-1-مخطط-لمنطق-التطبيق",text:"Step 1: an outline for the application logic (الخطوة 1: مخطط لمنطق التطبيق)"},{depth:2,id:"step-2-an-outline-for-the-user-interface-الخطوة-2-مخطط-لواجهة-المستخدم",text:"Step 2: an outline for the user interface (الخطوة 2: مخطط لواجهة المستخدم)"},{depth:2,id:"step-3-importing-data-from-a-file-الخطوة-3-استيراد-البيانات-من-ملف",text:"Step 3: importing data from a file (الخطوة 3: استيراد البيانات من ملف)"},{depth:2,id:"step-4-export-data-to-a-file-الخطوة-4-تصدير-البيانات-إلى-ملف",text:"Step 4: export data to a file (الخطوة 4: تصدير البيانات إلى ملف)"},{depth:2,id:"objects-in-a-dictionary-كائنات-داخل-قاموس",text:"Objects in a dictionary (كائنات داخل قاموس)"},{depth:2,id:"a-separate-class-for-a-persons-data-صنف-منفصل-لبيانات-الشخص",text:"A separate class for a person's data (صنف منفصل لبيانات الشخص)"},{depth:2,id:"phonebook-uses-the-class-person-يستخدم-phonebook-الصنف-person",text:"PhoneBook uses the class Person (يستخدم PhoneBook الصنف Person)"},{depth:2,id:"adding-an-address-إضافة-عنوان",text:"Adding an address (إضافة عنوان)"},{depth:2,id:"some-concluding-remarks-بعض-الملاحظات-الختامية",text:"Some concluding remarks (بعض الملاحظات الختامية)"},{depth:2,id:"epilogue-خاتمة",text:"Epilogue (خاتمة)"}],o=`<blockquote>
<p><strong>أهداف التعلّم</strong></p>
<p>بعد إتمام هذا القسم</p>
<ul>
<li>ستكون على دراية ببعض المبادئ الأساسية لتطوير التطبيقات</li>
<li>ستتمكّن من التمييز بين أجزاء التطبيق المختلفة (واجهة المستخدم، ومنطق البرنامج، ومعالجة الملفات)</li>
<li>ستكون قد تمرّنت على كتابة تطبيق أكبر قليلًا بخطك الخاص</li>
</ul>
</blockquote>
<p>حتى الآن في هذه المادة التعليمية غطّينا عددًا كبيرًا من ميزات Python.</p>
<p>قدّمت دورة مقدمة في البرمجة أنماط التحكّم، مثل while وfor، والدوال، وهياكل البيانات الأساسية، مثل <strong>lists (القوائم)</strong> و<strong>tuples (الصفوف)</strong> و<strong>dictionaries (القواميس)</strong>. ومن حيث المبدأ، فإن تلك الأدوات هي كل ما يلزم للتعبير عن أي شيء قد يرغب المبرمج في التعبير عنه باستخدام Python.</p>
<p>في هذه الدورة المتقدمة في البرمجة، بدءًا من الجزء 8 من المادة، تعرّفتَ على <strong>classes (الأصناف)</strong> و<strong>objects (الكائنات)</strong>. فلنتوقّف لحظة للتفكير في متى تكون هذه الأصناف والكائنات ضرورية ولماذا، إذا كان المفروض أن تكفي تلك الأدوات الأساسية من الأجزاء 1 إلى 7.</p>
<h2 id="managing-complexity-إدارة-التعقيد"><bdi>Managing complexity </bdi>(إدارة التعقيد)</h2>
<p>ليست الكائنات والأصناف ضرورية بأي حال في كل سياق برمجي. فمثلًا، إذا كنت تبرمج سكربتًا صغيرًا لاستخدام مرة واحدة، فإن الكائنات تكون عادةً زائدة عن الحاجة. غير أن الكائنات تصبح مفيدة جدًّا عندما تبرمج شيئًا أكبر وأكثر تعقيدًا.</p>
<p>عندما يزداد تعقيد البرامج، يصبح حجم التفاصيل خارجًا عن السيطرة سريعًا، ما لم يكن البرنامج منظَّمًا بطريقة منهجية ما. بل إن بعض التمارين الأكثر تعقيدًا في هذه الدورة حتى الآن كانت ستستفيد من الأمثلة المقدَّمة في هذا الجزء من المادة.</p>
<p>منذ عقود كان مفهوم <a href="https://en.wikipedia.org/wiki/Separation_of_concerns"><strong>separation of concerns (فصل المخاوف)</strong></a> أحد المبادئ المركزية في البرمجة، وفي مجال علوم الحاسوب الأوسع. ونقتبس من ويكيبيديا:</p>
<p><em>يُعدّ فصل المخاوف مبدأً تصميميًّا لتقسيم برنامج حاسوب إلى أقسام متميّزة بحيث يعالج كل قسم مخوفًا منفصلًا. والمخوف مجموعة من المعلومات التي تؤثّر في شيفرة برنامج الحاسوب.</em></p>
<p>إن تقسيم البرنامج إلى أقسام، بحيث يتولّى كل قسم مخوفه الخاص، يساعد في إدارة التعقيد الحتمي لبرنامج الحاسوب.</p>
<p>تُعدّ <strong>functions (الدوال)</strong> إحدى طرق تنظيم البرنامج إلى كُلّيات متميّزة يمكن إدارتها. فبدلًا من كتابة سكربت واحد، تكمن الفكرة في صياغة دوال صغيرة قابلة للتحقّق منها على حدة، يحلّ كل منها جزءًا من المشكلة الأكبر.</p>
<p>وثمة نهج شائع آخر لإدارة البرامج الأكبر هو الكائنات، من خلال مبادئ <strong>object oriented programming (البرمجة الكائنية)</strong>. ولكل من النهجين مزايا وعيوب، ولكل مبرمج ما يفضّله. وكما رأينا حتى الآن، تتيح لنا الكائنات والأصناف أن نجمع كل البيانات <em>و</em> الشيفرة التي تعالج تلك البيانات داخل وحدة واحدة، في خصائص الكائن وتوابعه <strong>methods (التوابع)</strong>. علاوة على ذلك، توفّر الكائنات طريقة لتغليف البيانات التي تتحكّم فيها، بحيث لا تحتاج أجزاء البرنامج الأخرى إلى الانشغال بالتفاصيل الداخلية للكائن.</p>
<h2 id="a-worked-example-phone-book-مثال-تطبيقي-دفتر-الهاتف"><bdi>A worked example: phone book </bdi>(مثال تطبيقي: دفتر الهاتف)</h2>
<p>كيف ينبغي تقسيم البرنامج إلى أصناف وكائنات؟ هذا ليس سؤالًا سهلًا له جواب واحد مقبول بأي حال، لذا سنمضي في مثال. في الجزء الخامس أتممتَ <a href="/arabic-cs-library/book/mooc/part-5/3-dictionary#programming-exercise-phone-book-version-2">تطبيق دفتر هاتف</a>، والآن سننفّذ شيئًا مشابهًا باستخدام مبادئ البرمجة الكائنية.</p>
<p>اتباعًا لمبدأ فصل المخاوف، ينبغي تقسيم البرنامج إلى أقسام يتولّى كل منها مخوفه الخاص. وفي البرمجة الكائنية يُترجَم هذا إلى <a href="https://en.wikipedia.org/wiki/Single-responsibility_principle"><strong>single-responsibility principle (مبدأ المسؤولية الواحدة)</strong></a>. ودون الدخول في التفاصيل الدقيقة، فغايته الجوهرية واضحة من الاسم: <em>ينبغي أن يكون للصنف الواحد وللكائنات المنشأة بناءً عليه مسؤولية واحدة داخل البرنامج</em>.</p>
<p>كثيرًا ما تُستخدم البرمجة الكائنية طريقةً لنمذجة كائنات وظواهر العالم الحقيقي. فكل كائن في العالم الحقيقي يُنمذَج بصنف واحد في شيفرة البرنامج. وفي حالة دفتر الهاتف قد تكون هذه الكائنات</p>
<ul>
<li>شخصًا</li>
<li>اسمًا</li>
<li>رقم هاتف</li>
</ul>
<p>يمكن النظر إلى الاسم ورقم الهاتف على أنهما مجرد قطع من البيانات لا تستحقّ صنفين خاصين بهما، لكن <em>الشخص</em> كيان مادّي متميّز في العالم الحقيقي، وفي عالم البرمجة يمكن أن يُنفَّذ كصنف. وسيكون كائن Person مسؤولًا عن الربط بين الاسم وأرقام الهاتف المرتبطة به.</p>
<p>و_دفتر الهاتف_ نفسه قد يكون مرشّحًا جيّدًا ليكون صنفًا. وستكون مسؤوليته إدارة كائنات الأشخاص المختلفة والبيانات التي تحتويها.</p>
<p>الآن رسمنا جوهر تطبيقنا: يشكّل <em>دفتر الهاتف</em> و_الشخص_ منطق برنامجنا، أو <em>منطق التطبيق</em> باختصار. وسيحتاج تطبيقنا إلى أصناف أخرى أيضًا.</p>
<p>من الجيّد عادةً إبقاء أي تفاعل مع المستخدم فصلًا عن منطق التطبيق. فهذه مسؤولية قائمة بذاتها في نهاية المطاف. ولذلك، إضافةً إلى منطق التطبيق الأساسي، ينبغي أن يحتوي برنامجنا على صنف يتولّى واجهة المستخدم.</p>
<p>علاوة على ذلك، ينبغي أن يوفّر دفتر هاتفنا وسيلة ما للتخزين الدائم بين عمليات التنفيذ. و<strong>file handling (معالجة الملفات)</strong> هي أيضًا مسؤولية منفصلة بوضوح، لذا تستحقّ صنفًا خاصًا بها.</p>
<p>والآن بعد أن صار لدينا مخطط للمكوّنات الأساسية لبرنامجنا، يبرز السؤال: من أين ينبغي أن نبدأ البرمجة؟ ومرة أخرى، لا يوجد جواب صحيح أو خاطئ، لكن من الجيّد غالبًا البدء بجزء من منطق التطبيق.</p>
<h2 id="step-1-an-outline-for-the-application-logic-الخطوة-1-مخطط-لمنطق-التطبيق"><bdi>Step 1: an outline for the application logic </bdi>(الخطوة 1: مخطط لمنطق التطبيق)</h2>
<p>لنبدأ بالصنف <em>PhoneBook</em>. وقد يبدو التنفيذ الهيكلي هكذا:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBook</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__persons = []

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">add_number</span>(<span class="hljs-params">self, name: <span class="hljs-built_in">str</span>, number: <span class="hljs-built_in">str</span></span>):
        <span class="hljs-keyword">pass</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_numbers</span>(<span class="hljs-params">self, name: <span class="hljs-built_in">str</span></span>):
        <span class="hljs-keyword">pass</span>

</code></pre>
<p>يتكوّن هذا الصنف من قائمة أشخاص إلى جانب توابع لإضافة البيانات واسترجاعها معًا.</p>
<p>قد يكون كل شخص مرتبطًا بعدة أرقام، لذا لننفّذ البنية الداخلية للخاصية <code>persons</code> بقاموس. يتيح لنا القاموس البحث عن المفاتيح بالاسم، ويمكن أن تكون القيمة المرتبطة بمفتاح القاموس قائمة. وحتى الآن يبدو أننا لا نحتاج فعلًا إلى صنف منفصل لتمثيل الشخص - فمدخلة في قاموس تكفي.</p>
<p>لننفّذ التوابع المذكورة أعلاه، ونختبر دفتر هاتفنا:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBook</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__persons = {}

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">add_number</span>(<span class="hljs-params">self, name: <span class="hljs-built_in">str</span>, number: <span class="hljs-built_in">str</span></span>):
        <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> name <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.__persons:
            <span class="hljs-comment"># add a new dictionary entry with an empty list for the numbers</span>
            <span class="hljs-variable language_">self</span>.__persons[name] = []

        <span class="hljs-variable language_">self</span>.__persons[name].append(number)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_numbers</span>(<span class="hljs-params">self, name: <span class="hljs-built_in">str</span></span>):
        <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> name <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.__persons:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">None</span>

        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.__persons[name]

<span class="hljs-comment"># code for testing</span>
phonebook = PhoneBook()
phonebook.add_number(<span class="hljs-string">&quot;Eric&quot;</span>, <span class="hljs-string">&quot;02-123456&quot;</span>)
<span class="hljs-built_in">print</span>(phonebook.get_numbers(<span class="hljs-string">&quot;Eric&quot;</span>))
<span class="hljs-built_in">print</span>(phonebook.get_numbers(<span class="hljs-string">&quot;Emily&quot;</span>))
</code></pre>
<p>ينبغي أن يطبع هذا ما يلي:</p>
<pre><code>['02-123456']
None
</code></pre>
<p>تعيد الدالة <code>get_numbers</code> القيمة <code>None</code> إذا لم يكن الاسم مضمَّنًا في دفتر الهاتف. وإذا وُجد الاسم، فإنها تعيد قائمة الأرقام المرتبطة به.</p>
<p>كلما أجريتَ تغييرات على برنامج، كان من المفيد <em>دائمًا</em> اختبار أن الشيفرة تعمل كما هو متوقّع، قبل الانتقال إلى أي تغييرات أخرى. والشيفرة المستخدمة للاختبار عادةً ما تُحذف بعد قليل، وبناءً على ذلك قد تظنّ أنه لا يستحقّ العناء كتابة أي اختبارات من البداية. وفي معظم الحالات ليس هذا صحيحًا. فالاختبار ضروري للوصول إلى نتائج برمجية جيّدة.</p>
<p>ينبغي التقاط أي علّة في البرنامج وإصلاحها في أسرع وقت ممكن. وإذا اعتدتَ التحقق من وظيفة كل سطر شيفرة جديد تقريبًا، فستجد أن العلل يسهل عادةً تحديد موقعها وإصلاحها، إذ يمكنك أن تكون متيقّنًا تمامًا أن العلّة نشأت عن أحدث تغيير. أما إذا اختبرتَ البرنامج فقط بعد إضافة عشرات الأسطر من الشيفرة، فإن المصادر المحتملة للعلل تزداد بدورها عشرات المرات.</p>
<h2 id="step-2-an-outline-for-the-user-interface-الخطوة-2-مخطط-لواجهة-المستخدم"><bdi>Step 2: an outline for the user interface </bdi>(الخطوة 2: مخطط لواجهة المستخدم)</h2>
<p>وبعد أن فرغنا من منطق التطبيق الأساسي، حان وقت تنفيذ واجهة مستخدم نصية. وسنحتاج إلى صنف جديد هو <code>PhoneBookApplication</code>، يقدّم الوظائف الأولية التالية:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__phonebook = PhoneBook()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">help</span>(<span class="hljs-params">self</span>):
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;commands: &quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;0 exit&quot;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">execute</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.<span class="hljs-built_in">help</span>()
        <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;&quot;</span>)
            command = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;command: &quot;</span>)
            <span class="hljs-keyword">if</span> command == <span class="hljs-string">&quot;0&quot;</span>:
                <span class="hljs-keyword">break</span>

application = PhoneBookApplication()
application.execute()
</code></pre>
<p>لا يفعل هذا البرنامج الكثير بعد، لكن لنستعرض محتوياته. تنشئ دالة <strong>constructor (البانية)</strong> كائنًا جديدًا من PhoneBook، يُخزَّن في خاصية خاصة. وتبدأ الدالة <code>execute(self)</code> واجهة المستخدم النصية للبرنامج، وجوهرها حلقة <code>while</code> التي تظلّ تسأل المستخدم عن الأوامر حتى يكتب أمر الخروج. وهناك أيضًا دالة للتعليمات هي <code>help(self)</code>، تُستدعى قبل الدخول في الحلقة حتى تُطبع التعليمات.</p>
<p>والآن لنضف بعض الوظائف الفعلية. أولًا ننفّذ إضافة بيانات جديدة إلى دفتر الهاتف:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__phonebook = PhoneBook()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">help</span>(<span class="hljs-params">self</span>):
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;commands: &quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;0 exit&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;1 add entry&quot;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">execute</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.<span class="hljs-built_in">help</span>()
        <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;&quot;</span>)
            command = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;command: &quot;</span>)
            <span class="hljs-keyword">if</span> command == <span class="hljs-string">&quot;0&quot;</span>:
                <span class="hljs-keyword">break</span>
            <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;1&quot;</span>:
                name = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;name: &quot;</span>)
                number = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;number: &quot;</span>)
                <span class="hljs-variable language_">self</span>.__phonebook.add_number(name, number)

application = PhoneBookApplication()
application.execute()
</code></pre>
<p>إذا كتب المستخدم <em>1</em> لإضافة رقم جديد، فإن واجهة المستخدم تطلب اسمًا ورقمًا، وتضيفهما إلى كائن PhoneBook باستخدام الدالة المناسبة المعرّفة في الصنف.</p>
<p>المسؤولية الوحيدة لواجهة المستخدم هي التواصل مع المستخدم. وأما أي وظيفة أخرى، مثل تخزين زوج جديد من الاسم والرقم، فهي مسؤولية كائن PhoneBook.</p>
<p>هناك مجال للتحسين في بنية صنف واجهة المستخدم لدينا. لننشئ دالة <code>add_entry(self)</code> تتولّى أمر إضافة مدخلة جديدة:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__phonebook = PhoneBook()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">help</span>(<span class="hljs-params">self</span>):
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;commands: &quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;0 exit&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;1 add entry&quot;</span>)

    <span class="hljs-comment"># separation of concerns in action: a new method for adding an entry</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">add_entry</span>(<span class="hljs-params">self</span>):
        name = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;name: &quot;</span>)
        number = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;number: &quot;</span>)
        <span class="hljs-variable language_">self</span>.__phonebook.add_number(name, number)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">execute</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.<span class="hljs-built_in">help</span>()
        <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;&quot;</span>)
            command = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;command: &quot;</span>)
            <span class="hljs-keyword">if</span> command == <span class="hljs-string">&quot;0&quot;</span>:
                <span class="hljs-keyword">break</span>
            <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;1&quot;</span>:
                <span class="hljs-variable language_">self</span>.add_entry()

application = PhoneBookApplication()
application.execute()
</code></pre>
<p>يمتدّ مبدأ <em>فصل المخاوف</em> إلى مستوى التوابع أيضًا. كان يمكن أن نضع كل وظائف واجهة المستخدم في حلقة <code>while</code> واحدة معقّدة، لكن من الأفضل فصل كل وظيفة في دالتها الخاصة. فمسؤولية الدالة <code>execute()</code> هي مجرد تفويض الأوامر التي يكتبها المستخدم إلى التوابع ذات الصلة. وهذا يساعد في إدارة التعقيد المتزايد لبرنامجنا. فمثلًا، إذا أردنا لاحقًا تغيير طريقة عمل إضافة المدخلات، فمن الواضح فورًا أن علينا بعد ذلك أن نركّز جهودنا على الدالة <code>add_entry()</code>.</p>
<p>لنضمّ إلى واجهة المستخدم لدينا وظيفة البحث عن مدخلات. وينبغي أن يكون لها دالتها الخاصة أيضًا:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__phonebook = PhoneBook()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">help</span>(<span class="hljs-params">self</span>):
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;commands: &quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;0 exit&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;1 add entry&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;2 search&quot;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">add_entry</span>(<span class="hljs-params">self</span>):
        name = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;name: &quot;</span>)
        number = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;number: &quot;</span>)
        <span class="hljs-variable language_">self</span>.__phonebook.add_number(name, number)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">search</span>(<span class="hljs-params">self</span>):
        name = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;name: &quot;</span>)
        numbers = <span class="hljs-variable language_">self</span>.__phonebook.get_numbers(name)
        <span class="hljs-keyword">if</span> numbers == <span class="hljs-literal">None</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;number unknown&quot;</span>)
            <span class="hljs-keyword">return</span>
        <span class="hljs-keyword">for</span> number <span class="hljs-keyword">in</span> numbers:
            <span class="hljs-built_in">print</span>(number)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">execute</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.<span class="hljs-built_in">help</span>()
        <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;&quot;</span>)
            command = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;command: &quot;</span>)
            <span class="hljs-keyword">if</span> command == <span class="hljs-string">&quot;0&quot;</span>:
                <span class="hljs-keyword">break</span>
            <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;1&quot;</span>:
                <span class="hljs-variable language_">self</span>.add_entry()
            <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;2&quot;</span>:
                <span class="hljs-variable language_">self</span>.search()
            <span class="hljs-keyword">else</span>:
                <span class="hljs-variable language_">self</span>.<span class="hljs-built_in">help</span>()

application = PhoneBookApplication()
application.execute()
</code></pre>
<p>أصبح لدينا الآن تطبيق دفتر هاتف بسيط يعمل وجاهز للاختبار. وفيما يلي مثال على تشغيل:</p>
<pre><code>commands:
0 exit
1 add entry
2 search

command: **1**
name: **Eric**
number: **02-123456**

command: **1**
name: **Eric**
number: **045-4356713**

command: **2**
name: **Eric**
02-123456
045-4356713

command: **2**
name: Emily
number unknown

command: **0**
</code></pre>
<p>لتطبيق بهذه البساطة كتبنا قدرًا كبيرًا من الشيفرة. ولو كتبناها كلها داخل حلقة <code>while</code> الواحدة لكان يمكننا على الأرجح أن نكتفي بقدر أقل كثيرًا من الشيفرة. غير أن قراءة الشيفرة سهلة تمامًا، والبنية واضحة، ولن نواجه عناء في إضافة ميزات جديدة.</p>
<h2 id="step-3-importing-data-from-a-file-الخطوة-3-استيراد-البيانات-من-ملف"><bdi>Step 3: importing data from a file </bdi>(الخطوة 3: استيراد البيانات من ملف)</h2>
<p>لنفترض أن لدينا بالفعل بعض أرقام الهاتف مخزّنة في ملف، ونريد قراءة هذا الملف عند بدء تشغيل البرنامج. وملف البيانات بالتنسيق CSV التالي:</p>
<pre><code class="language-csv">Eric;02-1234567;045-4356713
Emily;040-324344
</code></pre>
<p>معالجة الملفات مجال مسؤولية مستقل بوضوح، لذا تستحقّ صنفًا خاصًا بها:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">FileHandler</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, filename</span>):
        <span class="hljs-variable language_">self</span>.__filename = filename

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">load_file</span>(<span class="hljs-params">self</span>):
        names = {}
        <span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-variable language_">self</span>.__filename) <span class="hljs-keyword">as</span> f:
            <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> f:
                parts = line.strip().split(<span class="hljs-string">&#x27;;&#x27;</span>)
                name, *numbers = parts
                names[name] = numbers

        <span class="hljs-keyword">return</span> names
</code></pre>
<p>تأخذ دالة البانية اسم الملف وسيطًا لها. وتقرأ الدالة <code>load_file(self)</code> محتوى الملف. وهي تقسم كل سطر إلى جزأين: اسم وقائمة أرقام. ثم تضيف هذه إلى قاموس، مستخدمةً الاسم مفتاحًا والقائمة قيمة.</p>
<p>وتستعمل الدالة ميزة بارعة في Python: إذ يمكن أولًا اختيار بعض العناصر من قائمة على حدة، ثم أخذ بقية العناصر في قائمة جديدة. ويمكنك رؤية مثال على ذلك أدناه. وقد تتذكّر من <a href="/arabic-cs-library/book/mooc/part-6/1-reading-files#reading-csv-files">الجزء 6</a> أن دالة السلسلة النصية <code>split</code> تعيد قائمة.</p>
<pre><code class="language-python">my_list = [<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>]
first, second, *rest = my_list
<span class="hljs-built_in">print</span>(first)
<span class="hljs-built_in">print</span>(second)
<span class="hljs-built_in">print</span>(rest)
</code></pre>
<pre><code>1
2
[3, 4, 5]
</code></pre>
<p>يعني الرمز <code>*</code> أمام اسم المتغيّر <code>rest</code> في جملة الإسناد أن هذا المتغيّر الأخير ينبغي أن يحتوي على كل العناصر المتبقية في القائمة، ابتداءً من العنصر الثالث فصاعدًا.</p>
<p>ينبغي أن نختبر معالج الملفات منفصلًا قبل إدراجه في تطبيقنا:</p>
<pre><code class="language-python">t = FileHandler(<span class="hljs-string">&quot;phonebook.txt&quot;</span>)
<span class="hljs-built_in">print</span>(t.load_file())
</code></pre>
<pre><code>{'Eric': ['02-1234567', '045-4356713'], 'Emily': ['040-324344']}
</code></pre>
<p>وبما أن معالج الملفات يبدو يعمل بشكل جيّد، يمكننا إضافته إلى تطبيقنا. لنفترض أننا نريد قراءة الملف أول شيء في كل مرة يُشغَّل فيها البرنامج. والمكان المنطقي لقراءة الملف هو بانية الصنف <code>PhoneBookApplication</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__phonebook = PhoneBook()
        <span class="hljs-variable language_">self</span>.__filehandler = FileHandler(<span class="hljs-string">&quot;phonebook.txt&quot;</span>)

        <span class="hljs-comment"># add the names and numbers from the file to the phone book</span>
        <span class="hljs-keyword">for</span> name, numbers <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.__filehandler.load_file().items():
            <span class="hljs-keyword">for</span> number <span class="hljs-keyword">in</span> numbers:
                <span class="hljs-variable language_">self</span>.__phonebook.add_number(name, number)

    <span class="hljs-comment"># the rest of the program</span>
</code></pre>
<p>ينبغي اختبار هذه الوظيفة أيضًا. وبمجرّد أن نتأكّد من إمكانية الوصول إلى محتويات الملف عبر واجهة مستخدم تطبيقنا، يمكننا الانتقال إلى المرحلة التالية.</p>
<h2 id="step-4-export-data-to-a-file-الخطوة-4-تصدير-البيانات-إلى-ملف"><bdi>Step 4: export data to a file </bdi>(الخطوة 4: تصدير البيانات إلى ملف)</h2>
<p>الميزة الأخيرة في نسختنا الأساسية من التطبيق هي حفظ محتويات دفتر الهاتف في الملف نفسه الذي قُرئت منه البيانات.</p>
<p>ويتضمّن هذا تغييرًا في الصنف <code>PhoneBook</code>. نحتاج إلى القدرة على تصدير محتويات دفتر الهاتف:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBook</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__persons = {}

    <span class="hljs-comment"># ...</span>

    <span class="hljs-comment"># return all entries (in dictionary format)</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">all_entries</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.__persons
</code></pre>
<p>ينبغي أن يتولّى الصنف <code>FileHandler</code> الحفظ الفعلي في الملف. لنضف الدالة <code>save_file</code> التي تأخذ تمثيل دفتر الهاتف على هيئة قاموس وسيطًا لها:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">FileHandler</span>():
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, filename</span>):
        <span class="hljs-variable language_">self</span>.__filename = filename

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">load_file</span>(<span class="hljs-params">self</span>):
        <span class="hljs-comment"># ...</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">save_file</span>(<span class="hljs-params">self, phonebook: <span class="hljs-built_in">dict</span></span>):
        <span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-variable language_">self</span>.__filename, <span class="hljs-string">&quot;w&quot;</span>) <span class="hljs-keyword">as</span> f:
            <span class="hljs-keyword">for</span> name, numbers <span class="hljs-keyword">in</span> phonebook.items():
                line = [name] + numbers
                f.write(<span class="hljs-string">&quot;;&quot;</span>.join(line) + <span class="hljs-string">&quot;\\n&quot;</span>)
</code></pre>
<p>ينبغي أن يحدث الحفظ عند خروج البرنامج. لنضف دالة لهذا الغرض إلى واجهة المستخدم، ونستدعيها قبل الخروج من حلقة <code>while</code>:</p>
<pre><code class="language-python">
<span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-comment"># the rest of the code for the user interface</span>

    <span class="hljs-comment"># a method which gets executed as the program exits</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">exit</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__filehandler.save_file(<span class="hljs-variable language_">self</span>.__phonebook.all_entries())

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">execute</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.<span class="hljs-built_in">help</span>()
        <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;&quot;</span>)
            command = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;command: &quot;</span>)
            <span class="hljs-keyword">if</span> command == <span class="hljs-string">&quot;0&quot;</span>:

                <span class="hljs-variable language_">self</span>.exit()
                <span class="hljs-keyword">break</span>
            <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;1&quot;</span>:
                <span class="hljs-variable language_">self</span>.add_entry()
            <span class="hljs-keyword">elif</span> command == <span class="hljs-string">&quot;2&quot;</span>:
                <span class="hljs-variable language_">self</span>.search()
            <span class="hljs-keyword">else</span>:
                <span class="hljs-variable language_">self</span>.<span class="hljs-built_in">help</span>()
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: توسعة دفتر الهاتف، الإصدار 1</strong></p>
<p>في هذا التمرين ستنشئ توسيعًا صغيرًا لتطبيق دفتر الهاتف. وشيفرة المثال أعلاه موجودة في قالب التمرين. يُرجى إضافة أمر يتيح للمستخدم البحث في دفتر الهاتف بالرقم. وينبغي أن يعمل التطبيق بعد الإضافة كما يلي:</p>
</blockquote>
<pre><code>commands:
0 exit
1 add entry
2 search
3 search by number

command: **1**
name: **Eric**
number: **02-123456**

command: **1**
name: **Eric**
number: **045-4356713**

command: **3**
number: **02-123456**
Eric

command: **3**
number: **0100100**
unknown number

command: **0**
</code></pre>
<p>يُرجى تنفيذ هذه الإضافة مع مراعاة البنية الحالية للبرنامج. وهذا يعني أنه في الصنف <code>PhoneBookApplication</code> ينبغي أن تضيف دالة مساعدة مناسبة لتمكين الوظيفة الجديدة، وكذلك إضافة فرع جديد إلى حلقة <code>while</code>. وفي الصنف <code>PhoneBook</code> ينبغي أن تضيف دالة تتيح البحث بالرقم.</p>
<p><strong>ملاحظة:</strong> عندما تختبر برنامجك وتنتهي بك الحال إلى تخزين أعداد كثيرة مختلفة من الأرقام في ملف <code>phonebook.txt</code>، فمن المحتمل ألّا تجتاز الاختبارات المحلية إذا قُرئت بيانات متعارضة من الملف عند بدء تشغيل التطبيق. ويمكنك أن تحاول إفراغ محتوى أي ملفات <code>phonebook.txt</code> تجدها في دليل التمرين <em>قبل</em> تشغيل الاختبارات المحلية. وقد يعتمد أيّ هذه الملفات يستخدمه برنامجك على إعدادات Visual Studio Code لديك. يُرجى الاطّلاع على التفسير في <a href="/arabic-cs-library/book/mooc/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file">الجزء 6</a>. وإذا كان حلك صحيحًا، فينبغي أن تجتاز اختبارات الخادم بشكل طبيعي على أي حال.</p>
<h2 id="objects-in-a-dictionary-كائنات-داخل-قاموس"><bdi>Objects in a dictionary </bdi>(كائنات داخل قاموس)</h2>
<p>في التمرين التالي يُطلب منك تغيير دفتر هاتفك بحيث تكون القيم في القاموس <em>كائنات</em> لا قوائم.</p>
<p>لا شيء غريب جوهريًّا في هذا، لكنها أول مرة في هذه الدورة يُقترح فيها شيء من هذا القبيل، لذا لنستعرض مثالًا أبسط قبل الغوص في التمرين.</p>
<p>لدينا هنا تطبيق يتتبّع عدد التمارين التي أنجزها الطلاب في مساق. ويُخزَّن عدّاد تمارين كل طالب في كائن بسيط:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">ExerciseCounter</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__exercises = <span class="hljs-number">0</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">done</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__exercises += <span class="hljs-number">1</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">how_many</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.__exercises
</code></pre>
<p>وتستخدم الدالة الرئيسية التالية الصنف أعلاه:</p>
<pre><code class="language-python">students = {}

<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;let&#x27;s do some exercises&quot;</span>)
<span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
    name = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;student: &quot;</span>)
    <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(name) == <span class="hljs-number">0</span>:
        <span class="hljs-keyword">break</span>

    <span class="hljs-comment"># create a new object if it doesn&#x27;t exist yet</span>
    <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> name <span class="hljs-keyword">in</span> students:
        students[name] = ExerciseCounter()

    <span class="hljs-comment"># add a new done exercise to the counter</span>
    students[name].done()

<span class="hljs-built_in">print</span>()
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;exercises completed:&quot;</span>)

<span class="hljs-keyword">for</span> student, exercises <span class="hljs-keyword">in</span> students.items():
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{student}</span>&#x27;s exercises: <span class="hljs-subst">{exercises.how_many()}</span>&quot;</span>)
</code></pre>
<p>ومثال تشغيل ما سبق قد يبدو هكذا:</p>
<pre><code>let's do some exercises
student: **peter**
student: **sarah**
student: **andy**
student: **sarah**
student: **charlotte**
student: **charlotte**
student: **andy**
student: **sarah**
student:

exercises completed:
peter's exercises: 1
andy's exercises: 2
sarah's exercises: 3
charlotte's exercises: 2
</code></pre>
<p>هناك أمران ينبغي مراعاتهما في المثال أعلاه. عندما يُدخِل المستخدم اسمًا، يتحقّق البرنامج أولًا مما إذا كان الاسم مفتاحًا في القاموس بالفعل. وإذا لم يكن الاسم موجودًا، يُنشأ كائن جديد ويُضاف كمدخلة في القاموس:</p>
<pre><code class="language-python"><span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> name <span class="hljs-keyword">in</span> students:
    students[name] = ExerciseCounter()
</code></pre>
<p>وبعد ذلك يمكننا أن نكون <em>متيقّنين</em> من أن الكائن موجود، مرتبطًا باسم الطالب المستخدم مفتاحًا. فإما أنه أُنشئ للتو، وإما أنه كان موجودًا من تكرار سابق للحلقة. وفي كلتا الحالتين، يمكننا الآن استرجاع الكائن بالمفتاح واستدعاء الدالة <code>done</code>:</p>
<pre><code class="language-python">students[name].done()
</code></pre>
<p>يحتوي السطر أعلاه في الواقع على حدثين منفصلين. وكان يمكننا بالمثل استخدام متغيّر مساعد وكتابته في سطري شيفرة منفصلين:</p>
<pre><code class="language-python">students_counter = students[name]
students_counter.done()
</code></pre>
<p>ملاحظة: مع أن الكائن مُسنَد هنا إلى متغيّر مساعد، فإن الكائن لا يزال موجودًا في القاموس تمامًا كما كان. ويحوي المتغيّر المساعد <em>مرجعًا</em> إلى الكائن الموجود في القاموس.</p>
<p>إذا لم تكن متأكّدًا تمامًا مما يحدث فعليًا في الشيفرة أعلاه، فيُرجى تجربتها باستخدام <a href="http://www.pythontutor.com/visualize.html#mode=edit"><strong>visualisation tool (أداة التصوير المرئي)</strong></a>.</p>
<blockquote>
<p><strong>تمرين برمجي: توسعة دفتر الهاتف، الإصدار 2</strong></p>
<p>في هذا التمرين ستنشئ نسخة أخرى من <code>PhoneBookApplication</code>. وستضيف عناوين إلى البيانات يمكن ربطها بالاسم. ولتبسيط الأمر أُزيلت وظيفة الحفظ في ملف، وأُعيدت تسمية بعض التوابع الأخرى لتلائم التغيير على نحو أفضل.</p>
</blockquote>
<h2 id="a-separate-class-for-a-persons-data-صنف-منفصل-لبيانات-الشخص"><bdi>A separate class for a person's data </bdi>(صنف منفصل لبيانات الشخص)</h2>
<p>يُرجى تغيير طريقة معالجة بيانات الشخص. نفّذ صنفًا اسمه <code>Person</code> يتولّى أرقام هاتف الأشخاص وعناوينهم. وينبغي أن يعمل الصنف كما يلي:</p>
<pre><code class="language-python">person = Person(<span class="hljs-string">&quot;Eric&quot;</span>)
<span class="hljs-built_in">print</span>(person.name())
<span class="hljs-built_in">print</span>(person.numbers())
<span class="hljs-built_in">print</span>(person.address())
person.add_number(<span class="hljs-string">&quot;040-123456&quot;</span>)
person.add_address(<span class="hljs-string">&quot;Mannerheimintie 10 Helsinki&quot;</span>)
<span class="hljs-built_in">print</span>(person.numbers())
<span class="hljs-built_in">print</span>(person.address())
</code></pre>
<pre><code>Eric
[]
None
['040-123456']
Mannerheimintie 10 Helsinki
</code></pre>
<h2 id="phonebook-uses-the-class-person-يستخدم-phonebook-الصنف-person"><bdi>PhoneBook uses the class Person </bdi>(يستخدم PhoneBook الصنف Person)</h2>
<p>يُرجى تغيير التنفيذ الداخلي لتطبيقك بحيث يستخدم صنفك <code>PhoneBook</code> كائنات من الصنف <code>Person</code> لتخزين البيانات في دفتر الهاتف. أي ينبغي أن تظلّ الخاصية <code>__persons</code> تحتوي على قاموس، لكن ينبغي أن تكون القيم كائنات Person لا قوائم. ولا ينبغي أن يلاحظ مستخدم تطبيقك أي فرق؛ إذ يجب ألّا تؤثّر التغييرات في واجهة المستخدم.</p>
<p><strong>تحذير:</strong> كلما أجريتَ تغييرات بنيوية في شيفرتك، كما هو موصوف في هذا التمرين، فخُذ خطوات صغيرة دائمًا واختبر في كل مرحلة ممكنة. ولا تحاول إجراء كل التغييرات دفعة واحدة. فذلك سبيل أكيد <strong>للوقوع في مشكلات خطيرة في شيفرتك</strong>.</p>
<p>قد تكون الخطوة الأولى المناسبة كتابة بعض الشيفرة للتحقّق من وظيفة الصنف <code>PhoneBook</code> مباشرة. فمثلًا، ينبغي ألّا يسبّب ما يلي أي أخطاء على الأقل:</p>
<pre><code class="language-python">phonebook = PhoneBook()
phonebook.add_number(<span class="hljs-string">&quot;Eric&quot;</span>, <span class="hljs-string">&quot;02-123456&quot;</span>)
<span class="hljs-built_in">print</span>(phonebook.get_entry(<span class="hljs-string">&quot;Eric&quot;</span>))
<span class="hljs-built_in">print</span>(phonebook.get_entry(<span class="hljs-string">&quot;Emily&quot;</span>))
</code></pre>
<p>لاحظ الاسم الجديد لدالة استرجاع مدخلة من دفتر الهاتف. لا تتحقّق الاختبارات الآلية مما تطبعه دالتك <code>get_entry</code>، لكن تأكّد من ألّا تُثير الشيفرة أعلاه أي أخطاء، ومن أن النتيجة منطقية ضمن تنفيذك.</p>
<p>بعد أن تُجري التغييرات اللازمة في برنامجك وتتحقّق تحقّقًا تامًّا من وظيفة الصنف <code>PhoneBook</code>، يمكنك الانتقال إلى واجهة المستخدم ومعرفة ما إذا كان كل شيء لا يزال يعمل كما هو متوقّع.</p>
<h2 id="adding-an-address-إضافة-عنوان"><bdi>Adding an address </bdi>(إضافة عنوان)</h2>
<p>يُرجى تنفيذ وظيفة إضافة عنوان إلى مدخلة في دفتر هاتفك. وينبغي أن يعمل البرنامج كما يلي:</p>
<pre><code>commands:
0 exit
1 add number
2 search
3 add address

command: **1**
name: **Eric**
number: **02-123456**

command: **3**
name: **Emily**
address: **Viherlaaksontie 7, Espoo**

command: **2**
name: **Eric**
02-123456
address unknown

command: **2**
name: **Emily**
number unknown
Viherlaaksontie 7, Espoo

command: **3**
name: **Eric**
address: **Linnankatu 75, Turku**

command: 2
name: **Eric**
02-123456
Linnankatu 75, Turku

command: **2**
name: **Wilhelm**
address unknown
number unknown

command: **0**
</code></pre>
<p><strong>تحذير وتلميح:</strong> كما ورد أعلاه في التمرين السابق، لا تحاول إجراء كل التغييرات دفعة واحدة. فذلك سبيل أكيد <strong>للوقوع في مشكلات خطيرة في شيفرتك</strong>.</p>
<p>تأكّد أولًا من أنك تستطيع إضافة العناوين بشكل موثوق باستخدام الصنف <code>PhoneBook</code> مباشرة. وبمجرّد أن تتحقّق من ذلك، يمكنك الانتقال إلى التغييرات اللازمة في واجهة المستخدم.</p>
<h2 id="some-concluding-remarks-بعض-الملاحظات-الختامية"><bdi>Some concluding remarks </bdi>(بعض الملاحظات الختامية)</h2>
<p>يتبع بناء مثال PhoneBook أعلاه المبادئ الجوهرية للبرمجة الكائنية على نحو جيّد إلى حدّ ما. والفكرة المركزية هي تحديد المسؤوليات المختلفة في البرنامج وتقسيمها منطقيًّا بين الأصناف والتوابع المختلفة. وأحد الدوافع الرئيسية لهذا التقسيم هو إدارة التعقيد. وثمة دافع مهم آخر هو أن التقسيم المنطقي للمسؤوليات - أي الوحدوية (modularity) بالمصطلح المهني - يجعل الشيفرة أسهل في الصيانة والتوسّع غالبًا.</p>
<p>وفي حزم البرمجيات التي تُطوَّر وتُستخدم في العالم الأوسع، فإن الجانب الأغلى تكلفةً في التطوير بفارق ساحق هو الصيانة والتوسّع، أي تصحيح أخطاء البرمجيات القائمة وتنفيذ ميزات جديدة. والوحدوية المنفَّذة تنفيذًا صحيحًا ميزة شديدة الأهمية ماليًّا في تطوير البرمجيات.</p>
<p>وثمة مبادئ أخرى في البرمجة الكائنية جديرة بالإبراز هنا. يُعدّ PhoneBook مثالًا جيّدًا على كيفية فصل منطق التطبيق الأساسي (وينبغي فصله) عن واجهة المستخدم <em>وعن</em> أي وسائل لتخزين البيانات <em>معًا</em>. وهذا مهم لسببين مختلفين. أولًا، يتيح هذا الفصل اختبار الشيفرة في وحدات أصغر، صنفًا وتابعًا في كل مرة. وثانيًا، وبما أن المنطق الأساسي أصبح الآن مستقلًّا عن الواجهات المفضية إلى العالم الخارجي، فمن الممكن تغيير تنفيذ المنطق الأساسي أو الواجهات إلى حدّ ما دون كسر التطبيق بأكمله.</p>
<p>تسير عملية معالجة الملفات في تطبيق PhoneBook كما يلي: يقرأ البرنامج الملف مرة واحدة فقط عند بدء تشغيله. وبعد ذلك تُخزَّن كل البيانات في متغيّرات داخل البرنامج. وعند خروج البرنامج يخزّن كل البيانات مجددًا، وهو ما يعني عمليًّا الكتابة فوق الملف. وفي معظم الحالات هذه هي الطريقة الموصى بها للتعامل مع الملفات الخارجية، لأن تعديل البيانات في موضعها يكون غالبًا أكثر تعقيدًا بكثير.</p>
<p>هناك كتب إرشادية جيّدة كثيرة للتعلّم عن ممارسات البرمجة الجيّدة. ومنها <a href="https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882">Clean Code</a> لروبرت مارتن. غير أن أمثلة الشيفرة في الكتاب مُنفَّذة بلغة Java، لذا فإن العمل على الأمثلة قد يكون شاقًّا إلى حدّ ما في هذه المرحلة من مسارك البرمجي، وإن كان فريق الدورة يوصي بالكتاب نفسه بشدّة. وستُستكشف موضوعات الشيفرة الجيّدة سهلة الصيانة والقابلة للتوسّع بمزيد من التفصيل في مقرّري
<a href="https://studies.helsinki.fi/courses/cu/hy-CU-118024742-2020-08-01">Software Development Methods</a> و<a href="https://studies.helsinki.fi/courses/cu/hy-CU-118024909-2020-08-01">Software Engineering</a>.</p>
<p>تأتي كتابة الشيفرة وفقًا لمبادئ البرمجة الكائنية الراسخة بثمن. فمن المرجّح أن تنتهي بك الحال إلى كتابة شيفرة أكثر مما كنت ستكتبه لو نفّذت برنامجك في نوبة واحدة متواصلة من الشيفرة المتشابكة (spaghetti code). وإحدى المهارات الأساسية للمبرمج هي تحديد النهج الأفضل لكل موقف. ففي بعض الأحيان يلزم أن تُجمّع شيئًا ما بسرعة لاستخدام فوري. ومن ناحية أخرى، إذا كان من المتوقّع في المستقبل المنظور أن تُعاد استخدام الشيفرة أو تُصان أو تُطوَّر أكثر، سواء من قبلك أو - وهو الأهم - من شخص آخر تمامًا، فإن قابلية قراءة شيفرة البرنامج ووحدويتها المنطقية تصبحان ضروريّة. وفي أغلب الأحيان، إذا كان الأمر يستحقّ الفعل، فإنه يستحقّ أن يُؤدّى بإتقان، حتى في أشد مراحل التطوير تبكيرًا.</p>
<p>ولإنهاء هذا الجزء من المادة ستنفّذ تطبيقًا أكبر واحدًا آخر.</p>
<blockquote>
<p><strong>تمرين برمجي: CourseRecords</strong></p>
<p>يُرجى كتابة تطبيق تفاعلي لتتبّع دراستك. والبنية الداخلية متروكة لك، لكن هذه فرصة جيّدة للتمرين على إنشاء بنية مشابهة لتلك في مثال PhoneBook أعلاه.</p>
</blockquote>
<p>وينبغي أن يعمل برنامجك كما يلي:</p>
<pre><code>1 add course
2 get course data
3 statistics
0 exit

command: **1**
course: **ItP**
grade: **3**
credits: **5**

command: **2**
course: **ItP**
ItP (5 cr) grade 3

command: **1**
course: **ItP**
grade: **5**
credits: **5**

command: **2**
course: **ItP**
ItP (5 cr) grade 5

command: **1**
course: **ItP**
grade: **1**
credits: **5**

command: **2**
course: **ItP**
ItP (5 cr) grade 5

command: **2**
course: **Introduction to Java**
no entry for this course

command: **1**
course: **ACiP**
grade: **1**
credits: **10**

command: **1**
course: **ItAI**
grade: **2**
credits: **5**

command: **1**
course: **Algo101**
grade: **4**
credits: **1**

command: **1**
course: **CompModels**
grade: **5**
credits: **8**

command: **3**
5 completed courses, a total of 29 credits
mean 3.4
grade distribution
5: xx
4: x
3:
2: x
1: x

command: **0**
</code></pre>
<p>ينبغي أن يؤدي كل اسم مساق إلى مدخلة واحدة في السجلات. ويمكن رفع الدرجة بإعادة إدخال تفاصيل المساق، لكن ينبغي ألّا تُخفَض الدرجة أبدًا.</p>
<p>هذا التمرين يساوي نقطتي تمرين. وتُمنح الأولى بعد أن تعمل الأوامر 1 و2 و0 بشكل صحيح في برنامجك. وتُمنح الثانية إذا عمل الأمر 3 أيضًا كما هو متوقّع.</p>
<h2 id="epilogue-خاتمة"><bdi>Epilogue </bdi>(خاتمة)</h2>
<p>لإنهاء هذا الجزء من المادة، لنعد لحظة إلى واجهة مستخدم مثال دفتر الهاتف.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.__phonebook = PhoneBook()
        <span class="hljs-variable language_">self</span>.__filehandler = FileHandler(<span class="hljs-string">&quot;phonebook.txt&quot;</span>)

    <span class="hljs-comment"># the rest of the program</span>

application = PhoneBookApplication()
application.execute()
</code></pre>
<p>يحتوي كائن <code>PhoneBookApplication</code> على كائن <code>PhoneBook</code> وكائن <code>FileHandler</code> معًا. واسم الملف المُمرَّر إلى FileHandler مضبوط في الوقت الحالي <strong>hard-coded (ترميزًا ثابتًا)</strong> داخل الصنف <code>PhoneBookApplication</code>. وهذا تفصيل لا صلة له إطلاقًا بـ_واجهة المستخدم_ الخاصة بالتطبيق. بل إنه يخرق مبدأ <em>فصل المخاوف</em>: فمن المفترض ألّا يكون موضع حفظ كائن <code>PhoneBook</code> لمحتوياته موضع اهتمام لـ <code>PhoneBookApplication</code>، ومع ذلك لو أردنا تغيير الموقع لاضطررنا إلى تغيير شيفرة <code>PhoneBookApplication</code>.</p>
<p>وستكون الفكرة أفضل لو أنشأنا كائن FileHandler في مكان ما <em>خارج</em> الصنف <code>PhoneBookApplication</code> ومرّرناه وسيطًا إلى التطبيق:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, storage_service</span>):
        <span class="hljs-variable language_">self</span>.__phonebook = PhoneBook()
        <span class="hljs-variable language_">self</span>.__storage_service = storage_service

    <span class="hljs-comment"># the rest of the user interface</span>

<span class="hljs-comment"># create a FileHandler</span>
storage_service = FileHandler(<span class="hljs-string">&quot;phonebook.txt&quot;</span>)
<span class="hljs-comment"># pass it as an argument to PhoneBookApplication&#x27;s constructor</span>
application = PhoneBookApplication(storage_service)
application.execute()
</code></pre>
<p>يزيل هذا <em>تبعية غير ضرورية</em> من الصنف <code>PhoneBookApplication</code>. فإذا تغيّر اسم الملف، لم تعد واجهة المستخدم بحاجة إلى تغيير. وكل ما نحتاج إليه هو تمرير وسيط مختلف إلى البانية:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">PhoneBookApplication</span>:
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, filename</span>):
        <span class="hljs-variable language_">self</span>.__phonebook = PhoneBook()
        <span class="hljs-variable language_">self</span>.__filename = filename

    <span class="hljs-comment"># the rest of the user interface</span>

<span class="hljs-comment"># use a different filename</span>
storage_service = FileHandler(<span class="hljs-string">&quot;new_phonebook.txt&quot;</span>)
application = PhoneBookApplication(storage_service)
application.execute()
</code></pre>
<p>يتيح لنا هذا التغيير أيضًا التفكير في مواضع تخزين أكثر غرابة، مثل خدمة سحابية على الإنترنت. وكل ما نحتاج إليه هو تنفيذ صنف يستخدم الخدمة السحابية، ويوفّر لـ <code>PhoneBookApplication</code> التوابع نفسها تمامًا التي يوفّرها <code>FileHandler</code>.</p>
<p>ويمكن تمرير نسخة من صنف &quot;معالج السحابة&quot; الجديد هذا وسيطًا إلى البانية، دون أن يلزم تغيير سطر واحد من الشيفرة في واجهة المستخدم:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">CloudHandler</span>:
    <span class="hljs-comment"># code for saving the contents of the phone book</span>
    <span class="hljs-comment"># in a cloud service on the internet</span>

storage_service = CloudHandler(<span class="hljs-string">&quot;amazon-cloud&quot;</span>, <span class="hljs-string">&quot;username&quot;</span>, <span class="hljs-string">&quot;passwrd&quot;</span>)
application = PhoneBookApplication(storage_service)
application.execute()
</code></pre>
<p>كما رأيتَ سابقًا، فإن استخدام تقنيات كهذه يحمل ثمنًا، إذ إن هناك شيفرة أكثر لكتابتها، لذا يحتاج المبرمج إلى التفكير فيما إذا كان ذلك مقايضة مقبولة.</p>
<p>تُسمّى التقنية الموضّحة أعلاه <strong>dependency injection (حقن التبعيات)</strong>. وكما يوحي الاسم، تكمن الفكرة في توفير أي تبعية يحتاجها الكائن من <em>خارج</em> الكائن. وهي أداة مفيدة جدًّا في صندوق أدوات المبرمج، إذ تسهّل تنفيذ ميزات جديدة في البرامج وتيسّر الاختبار الآلي. وستُستكشف هذه الموضوعة بمزيد من التفصيل في المقرّرين المذكورين أعلاه <a href="https://studies.helsinki.fi/courses/cu/hy-CU-118024742-2020-08-01">Software Development Methods</a> و<a href="https://studies.helsinki.fi/courses/cu/hy-CU-118024909-2020-08-01">Software Engineering</a>.</p>
<p>يُرجى الإجابة على استبيان سريع حول هذا الجزء من الدورة.</p>
<blockquote>
<p><strong>اختبار:</strong> (مكون تفاعلي غير متاح في النسخة الثابتة - ID: 0341ead5-6a31-5ce5-92e8-215b8c990c32)</p>
</blockquote>
`,t={book:s,chapter:n,chapterTitle:a,slug:e,title:l,headings:p,html:o};export{s as book,n as chapter,a as chapterTitle,t as default,p as headings,o as html,e as slug,l as title};
