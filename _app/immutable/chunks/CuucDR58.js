const s="mooc",n="part-6",a="الجزء 6: الملفات والأخطاء",e="1-reading-files",p="قراءة الملفات",t=[{depth:2,id:"reading-data-from-a-file-قراءة-البيانات-من-ملف",text:"Reading data from a file (قراءة البيانات من ملف)"},{depth:2,id:"going-through-the-contents-of-a-file-المرور-على-محتويات-الملف",text:"Going through the contents of a file (المرور على محتويات الملف)"},{depth:2,id:"what-if-visual-studio-code-cannot-find-my-file-ماذا-أفعل-إذا-لم-تستطع-visual-studio-code-العثور-على-ملفي",text:"What if Visual Studio Code cannot find my file? (ماذا أفعل إذا لم تستطع Visual Studio Code العثور على ملفي؟)"},{depth:2,id:"debugging-code-which-handles-files-تنقيح-شيفرة-تتعامل-مع-الملفات",text:"Debugging code which handles files (تنقيح شيفرة تتعامل مع الملفات)"},{depth:2,id:"reading-csv-files-قراءة-ملفات-csv",text:"Reading CSV files (قراءة ملفات CSV)"},{depth:2,id:"reading-the-same-file-multiple-times-قراءة-نفس-الملف-عدة-مرات",text:"Reading the same file multiple times (قراءة نفس الملف عدة مرات)"},{depth:2,id:"more-csv-file-processing-المزيد-من-معالجة-ملفات-csv",text:"More CSV file processing (المزيد من معالجة ملفات CSV)"},{depth:2,id:"removing-unnecessary-lines-spaces-and-line-breaks-إزالة-الأسطر-والمسافات-وفواصل-الأسطر-غير-الضرورية",text:"Removing unnecessary lines, spaces and line breaks (إزالة الأسطر والمسافات وفواصل الأسطر غير الضرورية)"},{depth:2,id:"combining-data-from-different-files-دمج-البيانات-من-ملفات-مختلفة",text:"Combining data from different files (دمج البيانات من ملفات مختلفة)"}],l=`<blockquote>
<p><strong>أهداف التعلّم</strong></p>
<p>بعد إتمام هذا القسم</p>
<ul>
<li>ستعرف كيف تقرأ محتويات الملفات باستخدام Python</li>
<li>ستعرف ما المقصود بملف نصي وملف CSV</li>
<li>ستتمكن من معالجة محتويات ملف CSV في برامجك</li>
</ul>
</blockquote>
<!--النص نفسه وارد في الأقسام 3-1 و5-1 و6-1، فتحقّق منها جميعًا إن عدّلته-->
<blockquote>
<p><strong>عن تمارين هذه الدورة</strong></p>
<p>يتطلب أن تصير مبرمجًا ماهرًا الكثير من التدريب، بل أحيانًا تدريبًا ميكانيكيًّا في جوهره. كما أنه ينطوي على تنمية مهارات حلّ المشكلات وتطبيق الحدس. ولهذا تحتوي هذه الدورة على الكثير من التمارين بأنواع مختلفة. فبعضها يطلب منك تطبيق ما تعلّمته في المادة تطبيقًا مباشرًا إلى حدٍّ كبير، لكن بعضها الآخر متعمَّد أكثر ويتّسم بأنه مفتوح النهاية.</p>
<p>قد يبدو بعض التمارين مربكًا في البداية، لكن لا داعي للقلق. فليس أيٌّ من التمارين إلزاميًّا بشكل قاطع، وفي الحقيقة <em>لا تحتاج سوى إلى 25 % من نقاط كل جزء لاجتياز الدورة.</em> ويمكنك العثور على مزيد من التفاصيل حول اجتياز الدورة في <a href="/arabic-cs-library/book/mooc/auxiliary/grading-and-exams">صفحة الدرجات</a>.</p>
<p><strong>التمارين ليست مرتّبة بأي ترتيب معيّن من حيث الصعوبة.</strong> فكل قسم يقدّم عادةً بعض المفاهيم الجديدة في البرمجة، ثم تُمارَس هذه المفاهيم بتمارين أبسط وآخر أعقد. <strong>وإذا صادفتك تمرين يبدو صعبًا أكثر من اللازم، فانتقل إلى التمرين التالي.</strong> ويمكنك دائمًا العودة إلى التمارين الأصعب لاحقًا إن كان لديك الوقت.</p>
<p>وحين يصبح الأمر صعبًا حتمًا، فعليك بكلمة عزاء: فالمهمة التي تبدو صعبة إلى حدٍّ مستحيل هذا الأسبوع من المرجح أن تبدو سهلة إلى حدٍّ كبير بعد نحو أربعة أسابيع.</p>
</blockquote>
<p>من الاستخدامات الشائعة جدًا في البرمجة التعامل مع البيانات المخزّنة في الملفات. فتستطيع البرامج قراءة البيانات من الملفات وكتابة النتائج المحسوبة في الملفات. وحتى كميات البيانات الكبيرة تصبح سهلة المعالجة تلقائيًّا عند استخدام الملفات.</p>
<p>في هذه الدورة نتعامل فقط مع <em>الملفات النصية</em>. فجميع الملفات المستخدَمة تتكوّن من أسطر نصية. ومثالًا على ذلك، محرّر Visual Studio Code الذي نستخدمه في هذه الدورة يعمل مع الملفات النصية. ملاحظة: رغم أن معالجات النصوص مثل Microsoft Word تُستخدم عادةً مع ملفات تحتوي على نص، فإن مستندات Word في ذاتها ليست ملفات نصية، إذ تحتوي أيضًا على معلومات التنسيق، وتُرمَّز بطريقة تجعل التعامل معها داخل برنامج أكثر تعقيدًا.</p>
<h2 id="reading-data-from-a-file-قراءة-البيانات-من-ملف"><bdi>Reading data from a file </bdi>(قراءة البيانات من ملف)</h2>
<p>لنعمل أولًا مع ملف اسمه <code>example.txt</code>، ذي المحتوى التالي:</p>
<pre><code>Hello there!
This example file contains three lines of text.
This is the last line.
</code></pre>
<p>طريقة بسيطة لتضمين الملفات في برنامج Python هي استخدام جملة <code>with</code>. فسطر الترويسة يفتح الملف، ثم تأتي الكتلة التي يمكن الوصول إلى الملف من خلالها. وبعد الكتلة يُغلق الملف تلقائيًّا، ولا يمكن الوصول إليه بعد ذلك.</p>
<p>إذًا، تفتح الشيفرة التالية الملف، وتقرأ محتوياته، وتطبعه، ثم تغلق الملف:</p>
<pre><code class="language-python"><span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;example.txt&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    contents = new_file.read()
    <span class="hljs-built_in">print</span>(contents)
</code></pre>
<pre><code>Hello there!
This example file contains three lines of text.
This is the last line.
</code></pre>
<p>المتغيّر <code>new_file</code> أعلاه هو <strong>file handle (مقبض الملف)</strong>. ومن خلاله يمكن الوصول إلى الملف وهو ما زال مفتوحًا. هنا استخدمنا التابع <code>read</code>، الذي يعيد محتويات الملف كسلسلة نصية واحدة. إذًا، في هذه الحالة تكون السلسلة النصية التي تعيدها <code>read</code>:</p>
<pre><code>&quot;Hello there!\\nThis example file contains three lines of text.\\nThis is the last line.&quot;
</code></pre>
<h2 id="going-through-the-contents-of-a-file-المرور-على-محتويات-الملف"><bdi>Going through the contents of a file </bdi>(المرور على محتويات الملف)</h2>
<p>التابع <code>read</code> مفيد لطباعة محتويات الملف بأكمله، لكننا في الغالب نريد المرور على الملف سطرًا بسطر.</p>
<p>يمكن التفكير في الملفات النصية كقوائم من السلاسل النصية، تمثّل كل سلسلة نصية سطرًا واحدًا في الملف. ويمكننا المرور على القائمة بحلقة <code>for</code>.</p>
<p>المثال التالي يقرأ ملف المثال استخدامًا بحلقة <code>for</code>، ويزيل فواصل الأسطر من نهاية كل سطر، ويعدّ عدد الأسطر، ويطبع كل سطر مع رقم سطره. كما يتتبّع طول الأسطر:</p>
<pre><code class="language-python"><span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;example.txt&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    count = <span class="hljs-number">0</span>
    total_length = <span class="hljs-number">0</span>

    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        line = line.replace(<span class="hljs-string">&quot;\\n&quot;</span>, <span class="hljs-string">&quot;&quot;</span>)
        count += <span class="hljs-number">1</span>
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Line&quot;</span>, count, line)
        length = <span class="hljs-built_in">len</span>(line)
        total_length += length

<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Total length of lines:&quot;</span>, total_length)
</code></pre>
<pre><code>Line 1 Hello there!
Line 2 This example file contains three lines of text.
Line 3 This is the last line.
Total length of lines: 81
</code></pre>
<p>يوجد فاصل سطر <code>\\n</code> في نهاية كل سطر في الملف، لكن الدالة <code>print</code> تضيف هي أيضًا فاصل سطر افتراضيًّا. ولا توجد فواصل أسطر زائدة في المخرجات أعلاه، لأن فواصل الأطراف في نهايات الأسطر تُزال بالتابع <code>replace</code>، الذي يستبدل كل محرف فاصل سطر بسلسلة نصية فارغة. وبهذه الطريقة تُحسب أطوال الأسطر أيضًا بشكل صحيح.</p>
<blockquote>
<p><strong>تمرين برمجي: أكبر عدد</strong></p>
<p>الملف <code>numbers.txt</code> يحوي أعدادًا صحيحة، عدد واحد في كل سطر. وقد يبدو المحتوى هكذا:</p>
</blockquote>
<pre><code class="language-sh">2
45
108
3
-10
1100
...etc...
</code></pre>
<p>يُرجى كتابة دالة اسمها <code>largest</code>، تقرأ الملف وتعيد أكبر عدد فيه.</p>
<p>لاحظ أن الدالة لا تأخذ أي وسيط. فالملف الذي تعمل عليه اسمه دائمًا <code>numbers.txt</code>.</p>
<p><strong>ملاحظة:</strong> إذا لم تستطع Visual Studio Code العثور على الملف وقد تأكّدت من عدم وجود أخطاء إملائية، فاطّلع على التعليمات الواردة بعد هذا التمرين.</p>
<h2 id="what-if-visual-studio-code-cannot-find-my-file-ماذا-أفعل-إذا-لم-تستطع-visual-studio-code-العثور-على-ملفي"><bdi>What if Visual Studio Code cannot find my file? </bdi>(ماذا أفعل إذا لم تستطع Visual Studio Code العثور على ملفي؟) <span class="content-anchor" id="what-if-visual-studio-code-cannot-find-my-file"></span></h2>
<p>عند تنفيذ شيفرتك، قد تشتكي Visual Studio Code من تعذّر العثور على الملف، رغم أنك قد تحقّقت وتأكّدت مرّتين من أن اسم الملف مكتوب بشكل صحيح وأن الملف موجود. فقد يعالج تغيير الإعداد التالي المشكلة:</p>
<ul>
<li>افتح الإعدادات من شريط القوائم: <em>File</em> -&gt; <em>Preferences</em> -&gt; <em>Settings</em></li>
<li>ابحث عن الإعداد المعني باستخدام مصطلح البحث &quot;executeinfile&quot;</li>
<li>اختر تبويب <em>Workspace</em></li>
<li>اختر الخيار أسفل <em>Python</em> -&gt; <em>Terminal</em> -&gt; <em>Execute In File Dir</em></li>
</ul>
<p>يجب أن يبدو نافذة الإعدادات لديك الآن بهذا الشكل تقريبًا:</p>
<p><img src="/arabic-cs-library/images/mooc/part-6/6_1_1.png" alt="6_1_1.png"></p>
<p>إذا لم يفد ذلك، فيمكنك نسخ الملف الموجود في دليل <em>src</em></p>
<p><img src="/arabic-cs-library/images/mooc/part-6/6_1_2.png" alt="6_1_2.png"></p>
<p>مباشرة إلى جذر دليل التمرين</p>
<p><img src="/arabic-cs-library/images/mooc/part-6/6_1_3.png" alt="6_1_3.png"></p>
<h2 id="debugging-code-which-handles-files-تنقيح-شيفرة-تتعامل-مع-الملفات"><bdi>Debugging code which handles files </bdi>(تنقيح شيفرة تتعامل مع الملفات) <span class="content-anchor" id="debugging-code-which-handles-files"></span></h2>
<p>يؤدي استخدام <a href="/arabic-cs-library/book/mooc/part-4/1-vscode#the-built-in-debugger">المنقّح</a> المرئي في Visual Studio Code مع البرامج التي تتعامل مع الملفات غالبًا إلى رسالة خطأ قبيحة المظهر:</p>
<p><img src="/arabic-cs-library/images/mooc/part-6/6_1_4.png" alt="6_1_4.png"></p>
<p>السبب أن المنقّح سيبحث دائمًا عن الملفات في جذر دليل التمرين. وإعداد <em>Execute In File Dir</em> المذكور أعلاه لن يكون له أي أثر في ذلك. وأسهل حل هو نسخ الملف إلى جذر الدليل ببساطة.</p>
<p>قد تحتاج إلى إعادة تشغيل Visual Studio Code بعد نسخ جميع الملفات الضرورية.</p>
<h2 id="reading-csv-files-قراءة-ملفات-csv"><bdi>Reading CSV files </bdi>(قراءة ملفات CSV) <span class="content-anchor" id="reading-csv-files"></span></h2>
<p>ملف CSV، وهو اختصار لـ_قيم مفصولة بفواصل_ (<em>comma-separated Values</em>)، هو ملف نصي يحوي بيانات مفصولة بمحرف محدَّد مسبقًا. والمحارف الأكثر استخدامًا لهذا الغرض هي الفاصلة <code>,</code> والفاصلة المنقوطة <code>;</code>، لكن أي محرف ممكن على سبيل المبدأ.</p>
<p>تُستخدم ملفات CSV عادةً لتخزين سجلات من أنواع مختلفة. فكثير من برامج قواعد البيانات وجداول البيانات، مثل Excel، يمكنها استيراد البيانات وتصديرها بصيغة CSV، ما يجعل تبادل البيانات بين الأنظمة المختلفة سهلًا.</p>
<p>تعلّمنا بالفعل أنه يمكننا المرور على أسطر الملف بحلقة <code>for</code>، لكن كيف نفصل الحقول المختلفة في سطر واحد؟ تحتوي Python على تابع نصي <code>split</code> لهذا الغرض تحديدًا. يأخذ التابع محارف الفصل كوسيط نصي، ويعيد محتويات السلسلة النصية المستهدفة كقائمة من السلاسل النصية، مفصولة عند محارف الفصل.</p>
<p>مثال على عمل التابع:</p>
<pre><code class="language-python">text = <span class="hljs-string">&quot;monkey,banana,harpsichord&quot;</span>
words = text.split(<span class="hljs-string">&quot;,&quot;</span>)
<span class="hljs-keyword">for</span> word <span class="hljs-keyword">in</span> words:
    <span class="hljs-built_in">print</span>(word)
</code></pre>
<pre><code>monkey
banana
harpsichord
</code></pre>
<p>لنفترض أن لدينا ملف <code>grades.csv</code> يحوي أسماء طلاب والدرجات التي حصلوا عليها في بعض المقررات. فكل سطر يحوي بيانات طالب واحد، والبيانات مفصولة بفاصلة منقوطة.</p>
<pre><code>Paul;5;4;5;3;4;5;5;4;2;4
Beth;3;4;2;4;4;2;3;1;3;3
Ruth;4;5;5;4;5;5;4;5;4;4
</code></pre>
<p>البرنامج التالي يمرّ على الملف سطرًا بسطر، ويقسم كل سطر إلى أجزائه المنفصلة، ويطبع اسم كل طالب ودرجاته.</p>
<pre><code class="language-python"><span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;grades.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        line = line.replace(<span class="hljs-string">&quot;\\n&quot;</span>, <span class="hljs-string">&quot;&quot;</span>)
        parts = line.split(<span class="hljs-string">&quot;;&quot;</span>)
        name = parts[<span class="hljs-number">0</span>]
        grades = parts[<span class="hljs-number">1</span>:]
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Name:&quot;</span>, name)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Grades:&quot;</span>, grades)
</code></pre>
<pre><code>Name: Paul
Grades: ['5', '4', '5', '3', '4', '5', '5', '4', '2', '4']
Name: Beth
Grades: ['3', '4', '2', '4', '4', '2', '3', '1', '3', '3']
Name: Ruth
Grades: ['4', '5', '5', '4', '5', '5', '4', '5', '4', '4']
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: سوق الفواكه</strong></p>
<p>الملف <code>fruits.csv</code> يحوي أسماء فواكه وأسعارها، بالصيغة المحدَّدة في هذا المثال:</p>
</blockquote>
<pre><code class="language-sh">banana;6.50
apple;4.95
orange;8.0
...etc...
</code></pre>
<p>يُرجى كتابة دالة اسمها <code>read_fruits</code>، تقرأ الملف وتعيد قاموسًا مبنيًّا على محتوياته. وفي القاموس ينبغي أن يكون اسم الفاكهة هو المفتاح، وأن تكون القيمة هي سعرها. ويجب أن تكون الأسعار من النوع <code>float</code>.</p>
<p>ملاحظة: الدالة لا تأخذ أي وسيط. فالملف الذي تعمل عليه اسمه دائمًا <code>fruits.csv</code>.</p>
<blockquote>
<p><strong>تمرين برمجي: المصفوفة</strong></p>
<p>الملف <code>matrix.txt</code> يحوي مصفوفة بالصيغة المحدَّدة في المثال أدناه:</p>
</blockquote>
<pre><code class="language-sh">1,0,2,8,2,1,3,2,5,2,2,2
9,2,4,5,2,4,2,4,1,10,4,2
...etc...
</code></pre>
<p>يُرجى كتابة دالتين، اسمهما <code>matrix_sum</code> و<code>matrix_max</code>. فكلاهما يمرّ على المصفوفة في الملف، ثم يعيد مجموع عناصرها أو العنصر ذا القيمة الأكبر، كما يوحي اسم الدالتين.</p>
<p>يُرجى أيضًا كتابة الدالة <code>row_sums</code>، التي تعيد قائمة تحتوي على مجموع كل صف في المصفوفة. فمثلًا، عند استدعاء <code>row_sums</code> عندما تكون المصفوفة في الملف معرَّفة هكذا</p>
<pre><code class="language-sh">1,2,3
2,3,4
</code></pre>
<p>ينبغي أن تعيد الدالة القائمة <code>[6, 9]</code>.</p>
<p>تلميح: يمكنك أيضًا تضمين دوال مساعدة أخرى في برنامجك. ومن المفيد جدًا أن تخصّص لحظة للتفكير في الوظائف الثلاث التي تشترك فيها الدوال الثلاثة المطلوب منك كتابتها. لاحظ أن الدوال الثلاث المذكورة أعلاه لا تأخذ أي وسيط، لكن أي دوال مساعدة تكتبها قد تأخذ وسائط. والملف الذي تعمل عليه اسمه دائمًا <code>matrix.txt</code>.</p>
<p><strong>ملاحظة:</strong> إذا لم تستطع Visual Studio Code العثور على الملف وقد تأكّدت من عدم وجود أخطاء إملائية، فاطّلع على التعليمات الواردة قبل هذا التمرين.</p>
<h2 id="reading-the-same-file-multiple-times-قراءة-نفس-الملف-عدة-مرات"><bdi>Reading the same file multiple times </bdi>(قراءة نفس الملف عدة مرات)</h2>
<p>أحيانًا ما يكون من الضروري معالجة محتويات الملف أكثر من مرة في برنامج واحد. لننظر إلى برنامج يعمل مع بعض البيانات الشخصية المخزّنة في ملف CSV:</p>
<pre><code>Peter;40;Helsinki
Emily;34;Espoo
Eric;42;London
Adam;100;Amsterdam
Alice;58;Paris
</code></pre>
<pre><code class="language-python"><span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;people.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-comment"># print out the names</span>
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&quot;;&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Name:&quot;</span>, parts[<span class="hljs-number">0</span>])

    <span class="hljs-comment"># find the oldest</span>
    age_of_oldest = -<span class="hljs-number">1</span>
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&quot;;&quot;</span>)
        name = parts[<span class="hljs-number">0</span>]
        age = <span class="hljs-built_in">int</span>(parts[<span class="hljs-number">1</span>])
        <span class="hljs-keyword">if</span> age &gt; age_of_oldest:
            age_of_oldest = age
            oldest = name
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;the oldest is&quot;</span>, oldest)
</code></pre>
<p>سيؤدي تشغيل هذا إلى رسالة خطأ غامضة بعض الشيء:</p>
<pre><code class="language-python">Traceback (most recent call last):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;the oldest is&quot;</span>; oldest)
UnboundLocalError: local variable <span class="hljs-string">&#x27;oldest&#x27;</span> referenced before assignment
</code></pre>
<p>السبب في حدوث ذلك أن حلقة <code>for</code> الثانية لا تُنفَّذ إطلاقًا، لأن الملف لا يمكن معالجته إلا مرة واحدة. فبمجرد قراءة السطر الأخير يستقرّ مقبض الملف في نهاية الملف، ولا يمكن الوصول إلى البيانات الموجودة فيه بعد ذلك.</p>
<p>إذا أردنا الوصول إلى المحتويات في حلقة <code>for</code> الثانية، فسيتعيّن علينا فتح الملف مرة ثانية باستخدام <code>open</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;people.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-comment"># print out the names</span>
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&quot;;&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Name:&quot;</span>, parts[<span class="hljs-number">0</span>])

<span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;people.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-comment"># find the oldest</span>
    age_of_oldest = -<span class="hljs-number">1</span>
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&quot;;&quot;</span>)
        name = parts[<span class="hljs-number">0</span>]
        age = <span class="hljs-built_in">int</span>(parts[<span class="hljs-number">1</span>])
        <span class="hljs-keyword">if</span> age &gt; age_of_oldest:
            age_of_oldest = age
            oldest = name
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;the oldest is&quot;</span>, oldest)
</code></pre>
<p>مع أن الشيفرة أعلاه ستعمل، فإنها تتضمن تكرارًا غير ضروري. فمن الأفضل عادةً قراءة الملف مرة واحدة فقط، وتخزين محتوياته في صيغة مناسبة للمعالجة اللاحقة:</p>
<pre><code class="language-python">people = []
<span class="hljs-comment"># read the contents of the file and store it in a list</span>
<span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;people.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&quot;;&quot;</span>)
        people.append((parts[<span class="hljs-number">0</span>], <span class="hljs-built_in">int</span>(parts[<span class="hljs-number">1</span>]), parts[<span class="hljs-number">2</span>]))

<span class="hljs-comment"># print out the names</span>
<span class="hljs-keyword">for</span> person <span class="hljs-keyword">in</span> people:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Name:&quot;</span>, person[<span class="hljs-number">0</span>])

<span class="hljs-comment"># find the oldest</span>
age_of_oldest = -<span class="hljs-number">1</span>
<span class="hljs-keyword">for</span> person <span class="hljs-keyword">in</span> people:
    name = person[<span class="hljs-number">0</span>]
    age = person[<span class="hljs-number">1</span>]
    <span class="hljs-keyword">if</span> age &gt; age_of_oldest:
        age_of_oldest = age
        oldest = name
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;the oldest is&quot;</span>, oldest)
</code></pre>
<h2 id="more-csv-file-processing-المزيد-من-معالجة-ملفات-csv"><bdi>More CSV file processing </bdi>(المزيد من معالجة ملفات CSV)</h2>
<p>لنواصل مع الملف <code>grades.csv</code>، ذي المحتوى التالي:</p>
<pre><code>Paul;5;4;5;3;4;5;5;4;2;4
Beth;3;4;2;4;4;2;3;1;3;3
Ruth;4;5;5;4;5;5;4;5;4;4
</code></pre>
<p>ينشئ البرنامج التالي قاموسًا اسمه <code>grades</code> مبنيًّا على محتوى الملف. فالمفاتيح هي أسماء الطلاب، والقيمة المرتبطة بكل مفتاح هي قائمة الدرجات التي حصل عليها الطالب. ويحوّل البرنامج الدرجات إلى قيم صحيحة لتسهيل معالجتها.</p>
<pre><code class="language-python">grades = {}
<span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;grades.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        line = line.replace(<span class="hljs-string">&quot;\\n&quot;</span>, <span class="hljs-string">&quot;&quot;</span>)
        parts = line.split(<span class="hljs-string">&quot;;&quot;</span>)
        name = parts[<span class="hljs-number">0</span>]
        grades[name] = []
        <span class="hljs-keyword">for</span> grade <span class="hljs-keyword">in</span> parts[<span class="hljs-number">1</span>:]:
            grades[name].append(<span class="hljs-built_in">int</span>(grade))

<span class="hljs-built_in">print</span>(grades)
</code></pre>
<pre><code>{'Paul': [5, 4, 5, 3, 4, 5, 5, 4, 2, 4], 'Beth': [3, 4, 2, 4, 4, 2, 3, 1, 3, 3], 'Ruth': [4, 5, 5, 4, 5, 5, 4, 5, 4, 4]}
</code></pre>
<p>الآن يمكننا طباعة بعض الإحصاءات عن كل طالب بناءً على محتويات القاموس <code>grades</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">for</span> name, grade_list <span class="hljs-keyword">in</span> grades.items():
    best = <span class="hljs-built_in">max</span>(grade_list)
    average = <span class="hljs-built_in">sum</span>(grade_list) / <span class="hljs-built_in">len</span>(grade_list)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{name}</span>: best grade <span class="hljs-subst">{best}</span>, average <span class="hljs-subst">{average:<span class="hljs-number">.2</span>f}</span>&quot;</span>)
</code></pre>
<pre><code>Paul: best grade 5, average 4.10
Beth: best grade 4, average 2.90
Ruth: best grade 5, average 4.50
</code></pre>
<p>يُرجى الاطلاع الدقيق على البرنامج في المثال أعلاه. فقد يبدو معقّدًا بعض الشيء في البداية، لكن يمكن استخدام هذه الطريقة مع ملفات تحوي أنواعًا مختلفة كثيرة من البيانات.</p>
<h2 id="removing-unnecessary-lines-spaces-and-line-breaks-إزالة-الأسطر-والمسافات-وفواصل-الأسطر-غير-الضرورية"><bdi>Removing unnecessary lines, spaces and line breaks </bdi>(إزالة الأسطر والمسافات وفواصل الأسطر غير الضرورية)</h2>
<p>لنفترض أن لدينا ملف CSV يحوي بعض الأسماء، قد صُدِّر من Excel:</p>
<pre><code class="language-sh">first; last
Paul; Python
Jean; Java
Harry; Haskell
</code></pre>
<p>اشتهر Excel بإضافة مسافات بيضاء زائدة. فهنا يوجد محرف مسافة زائد بين العناصر، بعد كل فاصلة منقوطة.</p>
<p>نودّ طباعة أسماء العائلة لكل شخص في القائمة. يحتوي السطر الأول على ترويسات البيانات، ويمكن تجاهله بأمان:</p>
<pre><code class="language-python">last_names = []
<span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;people.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&quot;;&quot;</span>)
        <span class="hljs-comment"># ignore the header line</span>
        <span class="hljs-keyword">if</span> parts[<span class="hljs-number">0</span>] == <span class="hljs-string">&quot;first&quot;</span>:
            <span class="hljs-keyword">continue</span>
        last_names.append(parts[<span class="hljs-number">1</span>])

<span class="hljs-built_in">print</span>(last_names)
</code></pre>
<p>سيؤدي تنفيذ هذا إلى طباعة</p>
<pre><code>[' Python\\n', ' Java\\n', ' Haskell']
</code></pre>
<p>العنصران الأولان يحملان محرف فاصل سطر في نهايتهما، والثلاثة جميعًا تحوي محرف مسافة زائدًا في بدايتها.</p>
<p>لقد استخدمنا بالفعل التابع <code>replace</code> لإزالة المسافات البيضاء الزائدة، لكن الحل الأكثر كفاءة هو استخدام التابع النصي <code>strip</code> في Python، الذي يزيل المسافات البيضاء من بداية السلسلة النصية ونهايتها. فهو يزيل جميع المسافات وفواصل الأسطر وأحرف الجدولة وغيرها من المحارف التي لا تُطبع عادةً.</p>
<p>يمكنك تجربته في مفسّر Python:</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-string">&quot; tryout &quot;</span>.strip()
<span class="hljs-string">&#x27;tryout&#x27;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-string">&quot;\\n\\ntest\\n&quot;</span>.strip()
<span class="hljs-string">&#x27;test&#x27;</span>
&gt;&gt;&gt;
</code></pre>
<p>إنزال المسافة البيضاء عن السلسلة النصية يتطلب تغييرًا بسيطًا فقط في البرنامج:</p>
<pre><code class="language-python">last_names = []
<span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;people.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&#x27;;&#x27;</span>)
        <span class="hljs-keyword">if</span> parts[<span class="hljs-number">0</span>] == <span class="hljs-string">&quot;first&quot;</span>:
            <span class="hljs-keyword">continue</span> <span class="hljs-comment"># this was the header line, so it is ignored</span>
        last_names.append(parts[<span class="hljs-number">1</span>].strip())
<span class="hljs-built_in">print</span>(last_names)
</code></pre>
<p>الآن حصلنا على المخرج المرغوب المرتب:</p>
<pre><code>['Python', 'Java', 'Haskell']
</code></pre>
<p>هناك أيضًا التابعان المتماثلان <code>lstrip</code> و<code>rstrip</code>. فيزيلان المحارف غير القابلة للطباعة من البداية أو النهاية فقط، حيث تعني الحرف l الحافة اليسرى للسلسلة النصية ويعني الحرف r الحافة اليمنى:</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-string">&quot; teststring  &quot;</span>.rstrip()
<span class="hljs-string">&#x27; teststring&#x27;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-string">&quot; teststring  &quot;</span>.lstrip()
<span class="hljs-string">&#x27;teststring  &#x27;</span>
</code></pre>
<h2 id="combining-data-from-different-files-دمج-البيانات-من-ملفات-مختلفة"><bdi>Combining data from different files </bdi>(دمج البيانات من ملفات مختلفة)</h2>
<p>من الشائع جدًا أن تكون البيانات التي يعالجها برنامج متفرّقة في ملفات متعددة. لننظر إلى حالة تُخزَّن فيها تفاصيل موظفي شركة شخصية في ملف اسمه <code>employees.csv</code>:</p>
<pre><code class="language-csv">pic;name;address;city
080488-123X;Pekka Mikkola;Vilppulantie 7;00700 Helsinki
290274-044S;Liisa Marttinen;Mannerheimintie 100 A 10;00100 Helsinki
010479-007Z;Arto Vihavainen;Pihapolku 4;01010 Kerava
010499-345K;Leevi Hellas;Tapiolantie 11 B;02000 Espoo
</code></pre>
<p>تُخزَّن الرواتب في ملف منفصل اسمه <code>salaries.csv</code>:</p>
<pre><code class="language-csv">pic;salary;bonus
080488-123X;3300;0
290274-044S;4150;200
010479-007Z;1300;1200
</code></pre>
<p>يحتوي كل سطر بيانات في الملفين على <strong>personal identity code (رمز الهوية الشخصي)</strong>، الذي يحدّد لمن تعود البيانات التي نتعامل معها. وباستخدام رمز الهوية الشخصي كعامل مشترك، يسهل ربط اسم كل موظف براتبه. فمثلًا، يمكننا طباعة القائمة التالية للدخل الشهري:</p>
<pre><code>incomes:
Pekka Mikkola    3300 euros
Liisa Marttinen  4350 euros
Arto Vihavainen  2500 euros
</code></pre>
<p>يستخدم هذا البرنامج قاموسين كهيكل بيانات مساعد: <code>names</code> و<code>salaries</code>. ويستخدم كلاهما رمز الهوية الشخصي مفتاحًا:</p>
<pre><code class="language-python">names = {}

<span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;employees.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&#x27;;&#x27;</span>)
        <span class="hljs-keyword">if</span> parts[<span class="hljs-number">0</span>] == <span class="hljs-string">&quot;pic&quot;</span>:
            <span class="hljs-keyword">continue</span>
        names[parts[<span class="hljs-number">0</span>]] = parts[<span class="hljs-number">1</span>]

salaries = {}

<span class="hljs-keyword">with</span> <span class="hljs-built_in">open</span>(<span class="hljs-string">&quot;salaries.csv&quot;</span>) <span class="hljs-keyword">as</span> new_file:
    <span class="hljs-keyword">for</span> line <span class="hljs-keyword">in</span> new_file:
        parts = line.split(<span class="hljs-string">&#x27;;&#x27;</span>)
        <span class="hljs-keyword">if</span> parts[<span class="hljs-number">0</span>] == <span class="hljs-string">&quot;pic&quot;</span>:
            <span class="hljs-keyword">continue</span>
        salaries[parts[<span class="hljs-number">0</span>]] = <span class="hljs-built_in">int</span>(parts[<span class="hljs-number">1</span>]) +<span class="hljs-built_in">int</span>(parts[<span class="hljs-number">2</span>])

<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;incomes:&quot;</span>)

<span class="hljs-keyword">for</span> pic, name <span class="hljs-keyword">in</span> names.items():
    <span class="hljs-keyword">if</span> pic <span class="hljs-keyword">in</span> salaries:
        salary = salaries[pic]
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{name:<span class="hljs-number">16</span>}</span> <span class="hljs-subst">{salary}</span> euros&quot;</span>)
    <span class="hljs-keyword">else</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{name:<span class="hljs-number">16</span>}</span> 0 euros&quot;</span>)
</code></pre>
<p>ينشئ البرنامج أولًا القاموسين <code>names</code> و<code>salaries</code>، وهما ذا المحتوى التالي:</p>
<pre><code class="language-sh">{
    <span class="hljs-string">&#x27;080488-123X&#x27;</span>: <span class="hljs-string">&#x27;Pekka Mikkola&#x27;</span>,
    <span class="hljs-string">&#x27;290274-044S&#x27;</span>: <span class="hljs-string">&#x27;Liisa Marttinen&#x27;</span>,
    <span class="hljs-string">&#x27;010479-007Z&#x27;</span>: <span class="hljs-string">&#x27;Arto Vihavainen&#x27;</span>,
    <span class="hljs-string">&#x27;010499-345K&#x27;</span>: <span class="hljs-string">&#x27;Leevi Hellas&#x27;</span>
}

{
    <span class="hljs-string">&#x27;080488-123X&#x27;</span>: 3300,
    <span class="hljs-string">&#x27;290274-044S&#x27;</span>: 4350,
    <span class="hljs-string">&#x27;010479-007Z&#x27;</span>: 2500
}
</code></pre>
<p>تمرّ حلقة <code>for</code> في نهاية البرنامج على أسماء الموظفين لدمجها مع رواتبهم المقابلة.</p>
<p>كما يعالج البرنامج الحالات التي لا يوجد فيها رمز الهوية الشخصي للموظف في ملف الرواتب.</p>
<p>تذكّر أن ترتيب تخزين العناصر في القاموس لا يهمّ، لأن المعالجة تتم على المفاتيح استنادًا إلى قيم التجزئة.</p>
<blockquote>
<p><strong>تمرين برمجي: تقييم الدورة، الجزء 1</strong></p>
<p>هذا البرنامج يعمل مع ملفي CSV. أحدهما يحوي معلومات عن بعض الطلاب في الدورة:</p>
</blockquote>
<pre><code class="language-csv">id;first;last
12345678;peter;pythons
12345687;jean;javanese
12345699;alice;adder
</code></pre>
<p>والآخر يحوي عدد التمارين التي أكملها كل طالب في كل أسبوع:</p>
<pre><code class="language-csv">id;e1;e2;e3;e4;e5;e6;e7
12345678;4;1;1;4;5;2;4
12345687;3;5;3;1;5;4;6
12345699;10;2;2;7;10;2;2
</code></pre>
<p>كما ترى أعلاه، يحتوي ملفا CSV أيضًا على سطر ترويسة يخبرك بما يحويه كل عمود.</p>
<p>يُرجى كتابة برنامج يطلب من المستخدم اسمي هذين الملفين، ثم يقرأ الملفين، ثم يطبع إجمالي عدد التمارين التي أكملها كل طالب. وإذا كان الملفان يحويان المحتوى الوارد في الأمثلة أعلاه، فينبغي أن يطبع البرنامج ما يلي:</p>
<pre><code>Student information: **students1.csv**
Exercises completed: **exercises1.csv**
pekka peloton 21
jaana javanainen 27
liisa virtanen 35
</code></pre>
<p>تلميح: أثناء اختبار برنامجك، قد تنفد صبرك بسرعة إن كان عليك دائمًا كتابة أسماء الملفات عند المطالبة بالمُدخَل. قد تفضّل تثبيت مُدخَل المستخدم في الشيفرة هكذا:</p>
<pre><code class="language-python"><span class="hljs-keyword">if</span> <span class="hljs-literal">False</span>:
    <span class="hljs-comment"># this is never executed</span>
    student_info = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Student information: &quot;</span>)
    exercise_data = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Exercises completed: &quot;</span>)
<span class="hljs-keyword">else</span>:
    <span class="hljs-comment"># hard-coded input</span>
    student_info = <span class="hljs-string">&quot;students1.csv&quot;</span>
    exercise_data = <span class="hljs-string">&quot;exercises1.csv&quot;</span>
</code></pre>
<p>الوظيفة الفعلية للبرنامج أصبحت الآن «مخفيّة» في فرع <code>False</code> من جملة <code>if</code>. ولن تُنفَّذ أبدًا.</p>
<p>والآن، إذا أردت التحقق سريعًا من أن البرنامج يعمل بشكل صحيح مع مُدخَل المستخدم أيضًا، فيمكنك ببساطة استبدال <code>False</code> بـ<code>True</code>:</p>
<pre><code class="language-python">
<span class="hljs-keyword">if</span> <span class="hljs-literal">True</span>:
    student_info = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Student information: &quot;</span>)
    exercise_data = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Exercises completed: &quot;</span>)
<span class="hljs-keyword">else</span>:
    <span class="hljs-comment"># now this is the False branch, and is never executed</span>
    student_info = <span class="hljs-string">&quot;students1.csv&quot;</span>
    exercise_data = <span class="hljs-string">&quot;exercises1.csv&quot;</span>
</code></pre>
<p>وبعد التحقق من أن برنامجك يعمل بشكل صحيح، يمكنك إزالة بنية <code>if</code> مع الإبقاء على أوامر طلب المُدخَل.</p>
<p><strong>ملاحظة:</strong> لا يطلب منك هذا التمرين كتابة أي دوال، لذا يجب أن <strong>لا</strong> تضع أي شيفرة داخل كتلة <code>if __name__ == &quot;__main__&quot;</code>.</p>
<p><strong>ملاحظة 2:</strong> إذا لم تستطع Visual Studio العثور على الملف وقد تأكّدت من عدم وجود أخطاء إملائية، فاطّلع على <a href="/arabic-cs-library/book/mooc/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file">هذه التعليمات</a>.</p>
<blockquote>
<p><strong>تمرين برمجي: تقييم الدورة، الجزء 2</strong></p>
<p>لنوسِع البرنامج الذي أنشأناه في التمرين السابق. فصارت الآن نقاط الامتحان الممنوحة لكل طالب محفوظة هي أيضًا في ملف CSV. ويحوي الملف المحتوى بالصيغة التالية:</p>
</blockquote>
<pre><code class="language-csv">id;e1;e2;e3
12345678;4;1;4
12345687;3;5;3
12345699;10;2;2
</code></pre>
<p>في المثال أعلاه، حصل الطالب ذو الرقم الجامعي 12345678 على 4+1+4 نقاط في الامتحان، ما يعادل 9 نقاط إجمالًا.</p>
<p>ينبغي من جديد أن يطلب البرنامج من المستخدم أسماء الملفات. ثم يعالج البرنامج الملفين ويطبع درجة لكل طالب.</p>
<pre><code>Student information: **students1.csv**
Exercises completed: **exercises1.csv**
Exam points: **exam_points1.csv**
pekka peloton 0
jaana javanainen 1
liisa virtanen 3
</code></pre>
<p>يُحتسب كل تمرين مكتمل ضمن <em>نقاط التمارين</em>، بحيث إن إكمال 10 % على الأقل من إجمالي التمارين يمنح نقطة واحدة، وإن إكمال 20 % على الأقل يمنح نقطتين، وهكذا. وإكمال التمارين الأربعين كلها يمنح 10 نقاط. وعدد النقاط الممنوحة دائمًا عدد صحيح.</p>
<p>تُحدَّد الدرجة النهائية للدورة بناءً على مجموع نقاط الامتحان ونقاط التمارين وفقًا للجدول التالي:</p>
<table>
<thead>
<tr>
<th style="text-align:center">نقاط الامتحان + نقاط التمارين</th>
<th style="text-align:center">الدرجة</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:center">0-14</td>
<td style="text-align:center">0 (راسب)</td>
</tr>
<tr>
<td style="text-align:center">15-17</td>
<td style="text-align:center">1</td>
</tr>
<tr>
<td style="text-align:center">18-20</td>
<td style="text-align:center">2</td>
</tr>
<tr>
<td style="text-align:center">21-23</td>
<td style="text-align:center">3</td>
</tr>
<tr>
<td style="text-align:center">24-27</td>
<td style="text-align:center">4</td>
</tr>
<tr>
<td style="text-align:center">28-</td>
<td style="text-align:center">5</td>
</tr>
</tbody>
</table>
<p><strong>ملاحظة:</strong> لا يطلب منك هذا التمرين كتابة أي دوال، لذا يجب أن <strong>لا</strong> تضع أي شيفرة داخل كتلة <code>if __name__ == &quot;__main__&quot;</code>.</p>
<blockquote>
<p><strong>تمرين برمجي: تقييم الدورة، الجزء 3</strong> <span class="content-anchor" id="programming-exercise-course-grading-part-3"></span></p>
<p>يستمر هذا التمرين من التمرين السابق. فسنطبع الآن بعض الإحصاءات بناءً على ملفات CSV.</p>
</blockquote>
<pre><code>name                          exec_nbr  exec_pts. exm_pts.  tot_pts.  grade
pekka peloton                 21        5         9         14        0
jaana javanainen              27        6         11        17        1
liisa virtanen                35        8         14        22        3
</code></pre>
<p>يحوي كل صف معلومات طالب واحد. فعدد التمارين المكتملة، وعدد نقاط التمارين الممنوحة، وعدد نقاط الامتحان الممنوحة، وعدد النقاط الممنوحة إجمالًا، والدرجة — كلها معروضة في أعمدة مرتبة. ويجب أن يكون عرض عمود الاسم 30 محرفًا، بينما يجب أن تكون عرض الأعمدة الأخرى 10 محارف.</p>
<p>قد تجد السلاسل النصية ذات البادئة f المشروحة في <a href="/arabic-cs-library/book/mooc/part-4/5-print-statement-formatting">الجزء 4</a> مفيدة هنا.</p>
<p>تميّز السلاسل النصية ذات البادئة f بين السلاسل النصية والأعداد عندما يتعلق الأمر بمحاذاة الأعمدة:</p>
<pre><code class="language-python">word = <span class="hljs-string">&quot;python&quot;</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{word:<span class="hljs-number">10</span>}</span>continues&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{word:&gt;<span class="hljs-number">10</span>}</span>continues&quot;</span>)
</code></pre>
<pre><code>python    continues
    pythoncontinues
</code></pre>
<p>كما ترى أعلاه، تُحاذي السلاسل النصية افتراضيًّا إلى الحافة <em>اليسرى</em> للمنطقة المخصّصة لها. ويمكن استخدام الرمز <code>&gt;</code> للمحاذاة إلى الحافة اليمنى.</p>
<p>أما مع قيم الأعداد فالتقنية معكوسة:</p>
<pre><code class="language-python">number = <span class="hljs-number">42</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{number:<span class="hljs-number">10</span>}</span>continues&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{number:&lt;<span class="hljs-number">10</span>}</span>continues&quot;</span>)
</code></pre>
<pre><code>42continues
42        continues
</code></pre>
<p>أما مع الأعداد فالسلوك الافتراضي هو المحاذاة إلى الحافة <em>اليمنى</em>. ويمكن استخدام الرمز <code>&lt;</code> للمحاذاة إلى الحافة اليسرى.</p>
<p><strong>ملاحظة:</strong> لا يطلب منك هذا التمرين كتابة أي دوال، لذا يجب أن <strong>لا</strong> تضع أي شيفرة داخل كتلة <code>if __name__ == &quot;__main__&quot;</code>.</p>
<blockquote>
<p><strong>تمرين برمجي: المدقّق الإملائي</strong></p>
<p>يُرجى كتابة برنامج يطلب من المستخدم كتابة بعض النصوص. ثم يجري برنامجك فحصًا إملائيًّا، ويطبع للمستخدم ملاحظات تُحيط نجومًا بكل كلمة مكتوبة خطأً. يُرجى الاطلاع على المثالين أدناه:</p>
</blockquote>
<pre><code>We use *ptython* to make a spell checker
</code></pre>
<pre><code>This is *acually* good and *usefull* program
</code></pre>
<p>لا ينبغي أن يؤثّر حالة المحارف في عمل برنامجك.</p>
<p>يضمّ قالب التمرين الملف <code>wordlist.txt</code>، الذي يحوي جميع الكلمات التي ينبغي أن يقبلها فحص الإملاء على أنها صحيحة.</p>
<p><strong>ملاحظة:</strong> لا يطلب منك هذا التمرين كتابة أي دوال، لذا يجب أن <strong>لا</strong> تضع أي شيفرة داخل كتلة <code>if __name__ == &quot;__main__&quot;</code>.</p>
<p><strong>ملاحظة 2</strong> إذا لم تستطع Visual Studio العثور على الملف وقد تأكّدت من عدم وجود أخطاء إملائية، فاطّلع على <a href="/arabic-cs-library/book/mooc/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file">هذه التعليمات</a>.</p>
<blockquote>
<p><strong>تمرين برمجي: البحث عن الوصفات</strong></p>
<p>يتناول هذا التمرين إنشاء برنامج يتيح للمستخدم البحث عن الوصفات حسب أسمائها أو أوقات تحضيرها أو المكوّنات المستخدَمة. وينبغي أن يقرأ البرنامج الوصفات من ملف يقدّمه المستخدم.</p>
</blockquote>
<p>تتكوّن كل وصفة من ثلاثة أسطر أو أكثر. فالسطر الأول يحوي اسم الوصفة، والسطر الثاني يحوي عددًا صحيحًا يمثّل وقت التحضير بالدقائق، والأسطر المتبقية تحوي المكوّنات المستخدَمة، مكوّن واحد في كل سطر. وتنتهي الوصفة بسطر فارغ، باستثناء الوصفة الأخيرة في الملف التي تنتهي عند نهاية الملف فحسب. إذ يمكن أن يحوي الملف الواحد أكثر من وصفة، كما في المثال أدناه.</p>
<pre><code class="language-sh">Pancakes
15
milk
eggs
flour
sugar
salt
butter

Meatballs
45
mince
eggs
breadcrumbs

Tofu rolls
30
tofu
rice
water
carrot
cucumber
avocado
wasabi

Cake pops
60
milk
bicarbonate
eggs
salt
sugar
cardamom
butter
</code></pre>
<p><strong>تلميح:</strong> قد يكون الأفضل أولًا قراءة جميع أسطر الملف ووضعها في قائمة، إذ يسهل بعدها التعامل معها بالطريقة المشروحة في التمرين.</p>
<h4><bdi>Search for recipes based on the name of the recipe </bdi>(البحث عن الوصفات حسب اسم الوصفة)</h4>
<p>يُرجى كتابة دالة اسمها <code>search_by_name(filename: str, word: str)</code>، تأخذ اسم ملف وسلسلة بحث كوسيطين لها. وينبغي للدالة أن تمرّ على الملف وتختار جميع الوصفات التي يحوي <em>اسمها</em> سلسلة البحث المعطاة. ثم تُعاد أسماء هذه الوصفات في قائمة.</p>
<p>مثال على الدالة أثناء عملها:</p>
<pre><code class="language-python">found_recipes = search_by_name(<span class="hljs-string">&quot;recipes1.txt&quot;</span>, <span class="hljs-string">&quot;cake&quot;</span>)

<span class="hljs-keyword">for</span> recipe <span class="hljs-keyword">in</span> found_recipes:
    <span class="hljs-built_in">print</span>(recipe)
</code></pre>
<pre><code>Pancakes
Cake pops
</code></pre>
<p>كما ترى في المثال أعلاه، لا تؤثّر حالة المحارف. فمصطلح البحث <em>cake</em> يُعيد <em>Pancakes</em> و_Cake pops_ معًا، رغم أن الأخير يبدأ بحرف كبير.</p>
<p><strong>ملاحظة:</strong> إذا لم تستطع Visual Studio العثور على الملف وقد تأكّدت من عدم وجود أخطاء إملائية، فاطّلع على <a href="/arabic-cs-library/book/mooc/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file">هذه التعليمات</a>.</p>
<h4><bdi>Search for recipes based on the preparation time </bdi>(البحث عن الوصفات حسب وقت التحضير)</h4>
<p>يُرجى كتابة دالة اسمها <code>search_by_time(filename: str, prep_time: int)</code>، تأخذ اسم ملف وعددًا صحيحًا كوسيطين لها. وينبغي للدالة أن تمرّ على الملف وتختار جميع الوصفات التي لا يزيد وقت تحضيرها عن العدد المعطى.</p>
<p>تُعاد أسماء هذه الوصفات في قائمة من جديد، لكن يُضاف وقت التحضير إلى كل اسم. يُرجى الاطلاع على المثال أدناه.</p>
<pre><code class="language-python">found_recipes = search_by_time(<span class="hljs-string">&quot;recipes1.txt&quot;</span>, <span class="hljs-number">20</span>)

<span class="hljs-keyword">for</span> recipe <span class="hljs-keyword">in</span> found_recipes:
    <span class="hljs-built_in">print</span>(recipe)
</code></pre>
<pre><code>Pancakes, preparation time 15 min
</code></pre>
<h4><bdi>Search for recipes based on the ingredients </bdi>(البحث عن الوصفات حسب المكوّنات)</h4>
<p><strong>كلمة تحذير:</strong> الجزء الثالث من هذا التمرين أصعب بكثير من الجزأين السابقين. إذا شعرت أنك لا تتقدّم، فقد يكون من الأفضل لك أن تنتقل إلى الأمام، وتُكمل التمارين الأخرى في هذا الجزء من المادة، ثم تعود إلى هذا التمرين لاحقًا إن كان لديك وقت. وتذكّر أن بإمكانك تقديم الجزأين الأولين من هذا التمرين والحصول عليهما من النقاط حتى لو لم تُكمل الجزء الثالث.</p>
<p>يُرجى كتابة دالة اسمها <code>search_by_ingredient(filename: str, ingredient: str)</code>، تأخذ اسم ملف وسلسلة بحث كوسيطين لها. وينبغي للدالة أن تمرّ على الملف وتختار جميع الوصفات التي تحوي <em>مكوّناتها</em> سلسلة البحث المعطاة.</p>
<p>تُعاد أسماء هذه الوصفات في قائمة تمامًا كما في الجزء الثاني، مع إضافة وقت التحضير إليها. يُرجى الاطلاع على المثال أدناه.</p>
<pre><code class="language-python">found_recipes = search_by_ingredient(<span class="hljs-string">&quot;recipes1.txt&quot;</span>, <span class="hljs-string">&quot;eggs&quot;</span>)

<span class="hljs-keyword">for</span> recipe <span class="hljs-keyword">in</span> found_recipes:
    <span class="hljs-built_in">print</span>(recipe)
</code></pre>
<pre><code>Pancakes, preparation time 15 min
Meatballs, preparation time 45 min
Cake pops, preparation time 60 min
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: دراجات المدينة</strong></p>
<p>في هذا التمرين سنكتب بعض الدوال للتعامل مع ملف يحوي بيانات مواقع محطات <a href="https://www.hsl.fi/en/citybikes">الدراجات البلدية في هلسنكي</a>.</p>
</blockquote>
<p>يتبع كل ملف الصيغة التالية:</p>
<pre><code class="language-csv">Longitude;Latitude;FID;name;total_slot;operative;id
24.950292890004903;60.155444793742276;1;Kaivopuisto;30;Yes;001
24.956347471358754;60.160959093887129;2;Laivasillankatu;12;Yes;002
24.944927399779715;60.158189199971673;3;Kapteeninpuistikko;16;Yes;003
</code></pre>
<p>لكل محطة سطر واحد في الملف. ويحوي السطر إحداثيات المحطة واسمها وغيرها من معلومات التعرّف عليها.</p>
<h4><bdi>Distance between stations </bdi>(المسافة بين المحطات)</h4>
<p>أولًا، اكتب دالة اسمها <code>get_station_data(filename: str)</code>. ينبغي لهذه الدالة أن تقرأ أسماء جميع المحطات ومواقعها في الملف، وتعيدها في قاموس ذو الصيغة التالية:</p>
<pre><code>{
  &quot;Kaivopuisto&quot;: (24.950292890004903, 60.155444793742276),
  &quot;Laivasillankatu&quot;: (24.956347471358754, 60.160959093887129),
  &quot;Kapteeninpuistikko&quot;: (24.944927399779715, 60.158189199971673)
}
</code></pre>
<p>مفاتيح القاموس هي أسماء المحطات، والقيمة المرتبطة بها <strong>tuple (صف)</strong> يحوي إحداثيات موقع المحطة. فالعنصر الأول في الصف هو حقل <strong>Longitude (خط الطول)</strong>، والعنصر الثاني هو حقل <strong>Latitude (خط العرض)</strong>.</p>
<p>ثم اكتب دالة اسمها <code>distance(stations: dict, station1: str, station2: str)</code>، تعيد المسافة بين المحطتين المحدَّدتين في وسيطيها.</p>
<p>تُحسب المسافة باستخدام نظرية فيثاغورس. ومعاملات الضرب أدناه قيم تقريبية لتحويل خطوط الطول وخطوط العرض إلى مسافات بالكيلومترات في منطقة هلسنكي.</p>
<pre><code class="language-python"><span class="hljs-comment"># we will need the function sqrt from the math module </span>
<span class="hljs-keyword">import</span> math

x_km = (longitude1 - longitude2) * <span class="hljs-number">55.26</span>
y_km = (latitude1 - latitude2) * <span class="hljs-number">111.2</span>
distance_km = math.sqrt(x_km**<span class="hljs-number">2</span> + y_km**<span class="hljs-number">2</span>)
</code></pre>
<p>بعض الأمثلة على الدالة أثناء عملها:</p>
<pre><code class="language-python">stations = get_station_data(<span class="hljs-string">&#x27;stations1.csv&#x27;</span>)
d = distance(stations, <span class="hljs-string">&quot;Designmuseo&quot;</span>, <span class="hljs-string">&quot;Hietalahdentori&quot;</span>)
<span class="hljs-built_in">print</span>(d)
d = distance(stations, <span class="hljs-string">&quot;Viiskulma&quot;</span>, <span class="hljs-string">&quot;Kaivopuisto&quot;</span>)
<span class="hljs-built_in">print</span>(d)
</code></pre>
<pre><code>0.9032737292463177
0.7753594392019532
</code></pre>
<p><strong>ملاحظة:</strong> إذا لم تستطع Visual Studio العثور على الملف وقد تأكّدت من عدم وجود أخطاء إملائية، فاطّلع على <a href="/arabic-cs-library/book/mooc/part-6/1-reading-files#what-if-visual-studio-code-cannot-find-my-file">هذه التعليمات</a>.</p>
<h4><bdi>The greatest distance </bdi>(أكبر مسافة)</h4>
<p>يُرجى كتابة دالة اسمها <code>greatest_distance(stations: dict)</code>، تحدّد المحطتين في القائمة اللتين بينهما أكبر مسافة. ينبغي أن تعيد الدالة صفًا، يكون عنصره الأول والثاني اسمَي المحطتين، وعنصره الثالث المسافة بينهما.</p>
<pre><code class="language-python">stations = get_station_data(<span class="hljs-string">&#x27;stations1.csv&#x27;</span>)
station1, station2, greatest = greatest_distance(stations)
<span class="hljs-built_in">print</span>(station1, station2, greatest)
</code></pre>
<pre><code>Laivasillankatu Hietalahdentori 1.478708873076181
</code></pre>
<!---
اختبار لمراجعة محتويات هذا القسم:

> **اختبار:** (مكون تفاعلي غير متاح في النسخة الثابتة - ID: 69694e01-4c47-5b9d-8a00-b0d96a477dc7)

-->
`,o={book:s,chapter:n,chapterTitle:a,slug:e,title:p,headings:t,html:l};export{s as book,n as chapter,a as chapterTitle,o as default,t as headings,l as html,e as slug,p as title};
