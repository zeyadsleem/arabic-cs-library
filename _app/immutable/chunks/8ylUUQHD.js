const s="mit-6100l",n="lecture-12",e="المحاضرة 12: فهم القوائم، والدوال ككائنات، والاختبار، وتصحيح الأخطاء",l="notes",o="المحاضرة 12: قوائم الفهم، والدوال ككائنات، والاختبار، وتصحيح الأخطاء",t=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-list-comprehension-functions-as-objects-testing-and-debugging-عنوان-المحاضرة",text:"Slide 1: list comprehension, functions as objects, testing and debugging (عنوان المحاضرة)"},{depth:2,id:"slide-2-section-title-list-comprehensions-قوائم-الفهم",text:"Slide 2: section title: list comprehensions (قوائم الفهم)"},{depth:2,id:"slide-3-list-comprehensions-قوائم-الفهم",text:"Slide 3: list comprehensions (قوائم الفهم)"},{depth:2,id:"slide-4-list-comprehensions-the-short-form-with-no-condition-صيغة-مختصرة-بلا-شرط",text:"Slide 4: list comprehensions: the short form with no condition (صيغة مختصرة بلا شرط)"},{depth:2,id:"slide-5-list-comprehensions-adding-the-test-إضافة-الاختبار",text:"Slide 5: list comprehensions: adding the test (إضافة الاختبار)"},{depth:2,id:"slide-6-list-comprehensions-the-test-inside-the-brackets-صيغة-الاختبار-داخل-الأقواس",text:"Slide 6: list comprehensions: the test inside the brackets (صيغة الاختبار داخل الأقواس)"},{depth:2,id:"slide-7-list-comprehensions-the-form-again-تذكير-الصيغة",text:"Slide 7: list comprehensions: the form again (تذكير الصيغة)"},{depth:2,id:"slide-8-list-comprehensions-the-equivalent-as-a-function-المعنى-المكافئ-كدالة",text:"Slide 8: list comprehensions: the equivalent as a function (المعنى المكافئ كدالة)"},{depth:2,id:"slide-9-you-try-it-جربها-بنفسك",text:"Slide 9: you try it (جربها بنفسك!)"},{depth:2,id:"slide-10-section-title-functions-default-parameters-الدوال-المعاملات-الافتراضية",text:"Slide 10: section title: functions, default parameters (الدوال: المعاملات الافتراضية)"},{depth:2,id:"slide-11-square-root-with-bisection-الجذر-التربيعي-بالتنصيف",text:"Slide 11: square root with bisection (الجذر التربيعي بالتنصيف)"},{depth:2,id:"slide-12-another-parameter-معامل-آخر",text:"Slide 12: another parameter (معامل آخر)"},{depth:2,id:"slide-13-epsilon-as-a-parameter-epsilon-كمعامل",text:"Slide 13: epsilon as a parameter (epsilon كمعامل)"},{depth:2,id:"slide-14-keyword-parameters-and-default-values-المعاملات-المسماة-والقيم-الافتراضية",text:"Slide 14: keyword parameters and default values (المعاملات المسمّاة والقيم الافتراضية)"},{depth:2,id:"slide-15-epsilon-as-a-keyword-parameter-epsilon-كمعامل-مسمى",text:"Slide 15: epsilon as a keyword parameter (epsilon كمعامل مسمّى)"},{depth:2,id:"slide-16-rules-for-keyword-parameters-قواعد-المعاملات-المسماة",text:"Slide 16: rules for keyword parameters (قواعد المعاملات المسمّاة)"},{depth:2,id:"slide-17-section-title-functions-returning-functions-الدوال-التي-تعيد-دوالا",text:"Slide 17: section title: functions returning functions (الدوال التي تُعيد دوالًا)"},{depth:2,id:"slide-18-objects-in-a-program-الكائنات-داخل-البرنامج",text:"Slide 18: objects in a program (الكائنات داخل البرنامج)"},{depth:2,id:"slide-19-functions-can-return-functions-الدوال-يمكن-أن-تعيد-دوالا",text:"Slide 19: functions can return functions (الدوال يمكن أن تُعيد دوالًا)"},{depth:2,id:"slide-20-scope-details-for-way-1-تفاصيل-النطاق-للطريقة-1",text:"Slide 20: scope details for way 1 (تفاصيل النطاق للطريقة 1)"},{depth:2,id:"slide-21-scope-details-for-way-1-the-global-scope-النطاق-العام",text:"Slide 21: scope details for way 1: the global scope (النطاق العام)"},{depth:2,id:"slide-22-scope-details-for-way-1-makeprod-scope-نطاق-makeprod",text:"Slide 22: scope details for way 1: make_prod scope (نطاق make_prod)"},{depth:2,id:"slide-23-scope-details-for-way-1-g-bound-inside-makeprod-scope-g-مرتبطة-داخل-نطاق-makeprod",text:"Slide 23: scope details for way 1: g bound inside make_prod scope (g مرتبطة داخل نطاق make_prod)"},{depth:2,id:"slide-24-scope-details-for-way-1-calling-makeprod2-استدعاء-makeprod2",text:"Slide 24: scope details for way 1: calling make_prod(2) (استدعاء make_prod(2))"},{depth:2,id:"slide-25-scope-details-for-way-1-the-pointer-to-gs-code-المؤشر-إلى-شيفرة-g",text:"Slide 25: scope details for way 1: the pointer to g's code (المؤشّر إلى شيفرة g)"},{depth:2,id:"slide-26-scope-details-for-way-1-g-scope-نطاق-g",text:"Slide 26: scope details for way 1: g scope (نطاق g)"},{depth:2,id:"slide-27-scope-details-for-way-2-تفاصيل-النطاق-للطريقة-2",text:"Slide 27: scope details for way 2 (تفاصيل النطاق للطريقة 2)"},{depth:2,id:"slide-28-scope-details-for-way-2-after-doubler-makeprod2-بعد-doubler-makeprod2",text:"Slide 28: scope details for way 2: after doubler = make_prod(2) (بعد doubler = make_prod(2))"},{depth:2,id:"slide-29-scope-details-for-way-2-the-full-global-scope-النطاق-العام-كاملا",text:"Slide 29: scope details for way 2: the full global scope (النطاق العام كاملًا)"},{depth:2,id:"slide-30-scope-details-for-way-2-doubler-scope-نطاق-doubler",text:"Slide 30: scope details for way 2: doubler scope (نطاق doubler)"},{depth:2,id:"slide-31-why-bother-returning-functions-لماذا-نعيد-دوالا",text:"Slide 31: why bother returning functions? (لماذا نُعيد دوالًا؟)"},{depth:2,id:"slide-32-section-title-testing-and-debugging-الاختبار-وتصحيح-الأخطاء",text:"Slide 32: section title: testing and debugging (الاختبار وتصحيح الأخطاء)"},{depth:2,id:"slide-33-three-pillars-defensive-programming-ثلاثة-أعمدة-البرمجة-الدفاعية",text:"Slide 33: three pillars: defensive programming (ثلاثة أعمدة: البرمجة الدفاعية)"},{depth:2,id:"slide-34-set-yourself-up-for-easy-testing-and-debugging-هيئ-نفسك-لاختبار-وتصحيح-سهلين",text:"Slide 34: set yourself up for easy testing and debugging (هيّئ نفسك لاختبار وتصحيح سهلين)"},{depth:2,id:"slide-35-when-are-you-ready-to-test-متى-تكون-جاهزا-للاختبار",text:"Slide 35: when are you ready to test? (متى تكون جاهزًا للاختبار؟)"},{depth:2,id:"slide-36-classes-of-tests-أصناف-الاختبارات",text:"Slide 36: classes of tests (أصناف الاختبارات)"},{depth:2,id:"slide-37-testing-approaches-أساليب-الاختبار",text:"Slide 37: testing approaches (أساليب الاختبار)"},{depth:2,id:"slide-38-black-box-testing-الاختبار-الصندوق-الأسود",text:"Slide 38: black box testing (الاختبار الصندوق الأسود)"},{depth:2,id:"slide-39-black-box-testing-the-case-table-جدول-الحالات",text:"Slide 39: black box testing: the case table (جدول الحالات)"},{depth:2,id:"slide-40-glass-box-testing-الاختبار-الصندوق-الزجاجي",text:"Slide 40: glass box testing (الاختبار الصندوق الزجاجي)"},{depth:2,id:"slide-41-glass-box-testing-testing-every-path-may-fail-اختبار-كامل-المسارات-قد-يفشل",text:"Slide 41: glass box testing: testing every path may fail (اختبار كامل المسارات قد يفشل)"},{depth:2,id:"slide-42-debugging-تصحيح-الأخطاء",text:"Slide 42: debugging (تصحيح الأخطاء)"},{depth:2,id:"slide-43-error-messages-easy-رسائل-الأخطاء-السهلة",text:"Slide 43: error messages – easy (رسائل الأخطاء — السهلة)"},{depth:2,id:"slide-44-logic-errors-hard-الأخطاء-المنطقية-الصعبة",text:"Slide 44: logic errors – hard (الأخطاء المنطقية — الصعبة)"},{depth:2,id:"slide-45-debugging-steps-خطوات-تصحيح-الأخطاء",text:"Slide 45: debugging steps (خطوات تصحيح الأخطاء)"},{depth:2,id:"slide-46-print-statements-تعليمة-print",text:"Slide 46: print statements (تعليمة print)"},{depth:2,id:"slide-47-mit-opencourseware-بيانات-النشر",text:"Slide 47: MIT OpenCourseWare (بيانات النشر)"}],i=`<h1><bdi>List comprehensions, functions as objects, testing, debugging </bdi>(قوائم الفهم والدوال ككائنات والاختبار وتصحيح الأخطاء)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:</p>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة الرسمية على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-12-list-comprehension-functions-as-objects-testing-debugging/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-12-list-comprehension-functions-as-objects-testing-debugging/</a></li>
<li>الشرائح (ملف PDF): <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12_pdf/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12_pdf/</a> — والملف المباشر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec12.pdf">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec12.pdf</a></li>
<li>ملفات الشيفرة للتمرين: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12_code_zip/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12_code_zip/</a></li>
<li><strong>transcript (النص الكامل)</strong> للمحاضرة على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec12/</a></li>
<li>رخصة CC BY-NC-SA 4.0: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">https://creativecommons.org/licenses/by-nc-sa/4.0/</a></li>
<li>شروط الاستخدام في MIT OCW: <a href="https://ocw.mit.edu/terms/">https://ocw.mit.edu/terms/</a></li>
</ul>
<p><strong>منهج الترجمة:</strong> عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (47 شريحة)، بما في ذلك الشرائح التي تُبنى فيها الشيفرة خطوةً خطوة. أُبقيت الشيفرة كما هي بالإنجليزية دون تغيير؛ والنصوص التي كانت سطرًا سطرًا (trace) تُنقل إلى جداول قيم. الأشكال (diagrams) والمخططات لم تُضمَّن ولم يُخمَّن مضمونها.</p>
<h2 id="slide-1-list-comprehension-functions-as-objects-testing-and-debugging-عنوان-المحاضرة"><bdi>Slide 1: <strong>list comprehension, functions as objects, testing and debugging </bdi>(عنوان المحاضرة)</strong></h2>
<ul>
<li>LIST COMPREHENSION, FUNCTIONS AS OBJECTS, TESTING, DEBUGGING</li>
<li>(download slides and .py files to follow along)</li>
<li>6.100L Lecture 12 — Ana Bell</li>
</ul>
<p>أي: «قوائم الفهم، والدوال ككائنات، والاختبار، وتصحيح الأخطاء»، مع تنويه بأن الشرائح وملفات <code>.py</code> متاحة للتنزيل لمتابعة الدرس عمليًا.</p>
<h2 id="slide-2-section-title-list-comprehensions-قوائم-الفهم"><bdi>Slide 2: <strong>section title: list comprehensions </bdi>(قوائم الفهم)</strong></h2>
<p>شريحة عنوان للقسم الأول من المحاضرة.</p>
<h2 id="slide-3-list-comprehensions-قوائم-الفهم"><bdi>Slide 3: <strong>list comprehensions </bdi>(قوائم الفهم)</strong></h2>
<ul>
<li><strong>applying a function (تطبيق دالة)</strong> على كل عنصر في <strong>sequence (تتابع)</strong>، ثم إنشاء قائمة جديدة بهذه القيم، هو مفهوم شائع.</li>
<li>مثال:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params">L</span>):
    Lnew = []
    <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> L:
        Lnew.append(e**<span class="hljs-number">2</span>)
    <span class="hljs-keyword">return</span> Lnew
</code></pre>
<ul>
<li>توفّر Python طريقة مختصرة من سطر واحد للقيام بذلك، تُسمّى <strong>list comprehension (قائمة الفهم)</strong>:
<ul>
<li>تنشئ قائمة جديدة.</li>
<li>تطبّق دالة على كل عنصر في <strong>iterable (كائن قابل للتكرار)</strong> آخر.</li>
<li>اختياريًا: تطبَّق فقط على العناصر التي تحقّق <strong>test (اختبارًا)</strong> معيّنًا.</li>
</ul>
</li>
</ul>
<pre><code class="language-text">[expression for elem in iterable if test]
</code></pre>
<h2 id="slide-4-list-comprehensions-the-short-form-with-no-condition-صيغة-مختصرة-بلا-شرط"><bdi>Slide 4: <strong>list comprehensions: the short form with no condition </bdi>(صيغة مختصرة بلا شرط)</strong></h2>
<p>نفس المثال السابق:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params">L</span>):
    Lnew = []
    <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> L:
        Lnew.append(e**<span class="hljs-number">2</span>)
    <span class="hljs-keyword">return</span> Lnew
</code></pre>
<p>تُختصر في:</p>
<pre><code class="language-python">Lnew = [e**<span class="hljs-number">2</span> <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> L]
</code></pre>
<h2 id="slide-5-list-comprehensions-adding-the-test-إضافة-الاختبار"><bdi>Slide 5: <strong>list comprehensions: adding the test </bdi>(إضافة الاختبار)</strong></h2>
<p>الصيغة الموسَّعة: إنشاء قائمة جديدة بتطبيق دالة على كل عنصر في كائن قابل للتكرار آخر <strong>يحقّق اختبارًا</strong>:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params">L</span>):
    Lnew = []
    <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> e%<span class="hljs-number">2</span>==<span class="hljs-number">0</span>:
            Lnew.append(e**<span class="hljs-number">2</span>)
    <span class="hljs-keyword">return</span> Lnew
</code></pre>
<h2 id="slide-6-list-comprehensions-the-test-inside-the-brackets-صيغة-الاختبار-داخل-الأقواس"><bdi>Slide 6: <strong>list comprehensions: the test inside the brackets </bdi>(صيغة الاختبار داخل الأقواس)</strong></h2>
<p>لاحظ أن الاختبار انتقل إلى <strong>داخل الأقواس المربّعة</strong>، في نهاية التعبير:</p>
<pre><code class="language-python">Lnew = [e**<span class="hljs-number">2</span> <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> L <span class="hljs-keyword">if</span> e%<span class="hljs-number">2</span>==<span class="hljs-number">0</span>]
</code></pre>
<h2 id="slide-7-list-comprehensions-the-form-again-تذكير-الصيغة"><bdi>Slide 7: <strong>list comprehensions: the form again </bdi>(تذكير الصيغة)</strong></h2>
<p>تظهر صيغة الاختصار مرة أخرى إلى جانب الطريقتين الطويلتين (بشرط وبدون شرط):</p>
<ul>
<li><code>Lnew = [e**2 for e in L]</code></li>
<li><code>Lnew = [e**2 for e in L if e%2==0]</code></li>
</ul>
<h2 id="slide-8-list-comprehensions-the-equivalent-as-a-function-المعنى-المكافئ-كدالة"><bdi>Slide 8: <strong>list comprehensions: the equivalent as a function </bdi>(المعنى المكافئ كدالة)</strong></h2>
<p>هذه الشريحة تعطي <strong>المعنى المكافئ</strong> لقائمة الفهم: أي أنها تعادل استدعاء هذه الدالة، حيث <code>expression</code> هي دالة تحسب ذلك التعبير:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params">expr, old_list, test = <span class="hljs-keyword">lambda</span> x: <span class="hljs-literal">True</span></span>):
    new_list = []
    <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> old_list:
        <span class="hljs-keyword">if</span> test(e):
            new_list.append(expr(e))
    <span class="hljs-keyword">return</span> new_list
</code></pre>
<p>مع أمثلة تنفيذية:</p>
<pre><code class="language-python">[e**<span class="hljs-number">2</span> <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">6</span>)]
<span class="hljs-comment"># → [0, 1, 4, 9, 16, 25]</span>

[e**<span class="hljs-number">2</span> <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">8</span>) <span class="hljs-keyword">if</span> e%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>]
<span class="hljs-comment"># → [0, 4, 16, 36]</span>

[[e,e**<span class="hljs-number">2</span>] <span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">4</span>) <span class="hljs-keyword">if</span> e%<span class="hljs-number">2</span> != <span class="hljs-number">0</span>]
<span class="hljs-comment"># → [[1,1], [3,9]]</span>
</code></pre>
<h2 id="slide-9-you-try-it-جربها-بنفسك"><bdi>Slide 9: <strong>you try it </bdi>(جربها بنفسك!)</strong></h2>
<ul>
<li>ما القيمة التي يُعيدها هذا التعبير؟</li>
</ul>
<pre><code class="language-python">[<span class="hljs-built_in">len</span>(x) <span class="hljs-keyword">for</span> x <span class="hljs-keyword">in</span> [<span class="hljs-string">&#x27;xy&#x27;</span>, <span class="hljs-string">&#x27;abcd&#x27;</span>, <span class="hljs-number">7</span>, <span class="hljs-string">&#x27;4.0&#x27;</span>] <span class="hljs-keyword">if</span> <span class="hljs-built_in">type</span>(x) == <span class="hljs-built_in">str</span>]
</code></pre>
<ul>
<li>الخطوات:
<ol>
<li>الخطوة 1: ما كل القيم الموجودة في التتابع؟</li>
<li>الخطوة 2: أي مجموعة جزئية من القيم يستبعدها الشرط؟</li>
<li>الخطوة 3: طبّق الدالة على تلك القيم.</li>
</ol>
</li>
</ul>
<h2 id="slide-10-section-title-functions-default-parameters-الدوال-المعاملات-الافتراضية"><bdi>Slide 10: <strong>section title: functions, default parameters </bdi>(الدوال: المعاملات الافتراضية)</strong></h2>
<p>شريحة عنوان للقسم التالي.</p>
<h2 id="slide-11-square-root-with-bisection-الجذر-التربيعي-بالتنصيف"><bdi>Slide 11: <strong>square root with bisection </bdi>(الجذر التربيعي بالتنصيف)</strong></h2>
<p>نعود إلى دالة الجذر التربيعي بالبحث بالتنصيف التي كتبناها في محاضرات سابقة:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">bisection_root</span>(<span class="hljs-params">x</span>):
    epsilon = <span class="hljs-number">0.01</span>
    low = <span class="hljs-number">0</span>
    high = x
    guess = (high + low)/<span class="hljs-number">2.0</span>
    <span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
        <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x:
            low = guess
        <span class="hljs-keyword">else</span>:
            high = guess
        guess = (high + low)/<span class="hljs-number">2.0</span>
    <span class="hljs-keyword">return</span> guess

<span class="hljs-built_in">print</span>(bisection_root(<span class="hljs-number">123</span>))
</code></pre>
<h2 id="slide-12-another-parameter-معامل-آخر"><bdi>Slide 12: <strong>another parameter </bdi>(معامل آخر)</strong></h2>
<ul>
<li>الدافع: نريد <strong>a more accurate answer (إجابة أدق)</strong>.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">bisection_root</span>(<span class="hljs-params">x</span>)
</code></pre>
<p>يمكن تحسينها.</p>
<ul>
<li>
<p>الخيارات؟</p>
<ul>
<li>تغيير <code>epsilon</code> داخل الدالة (سيؤثّر في كل استدعاءات الدالة).</li>
<li>استخدام <code>epsilon</code> خارج الدالة (<strong>global variables (المتغيّرات العامة)</strong> سيّئة).</li>
<li>إضافة <code>epsilon</code> <strong>argument (كوسيط)</strong> للدالة.</li>
</ul>
</li>
</ul>
<h2 id="slide-13-epsilon-as-a-parameter-epsilon-كمعامل"><bdi>Slide 13: <strong>epsilon as a parameter </bdi>(epsilon كمعامل)</strong></h2>
<p>نُضيف <code>epsilon</code> إلى قائمة المعاملات:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">bisection_root</span>(<span class="hljs-params">x, epsilon</span>):
    low = <span class="hljs-number">0</span>
    high = x
    guess = (high + low)/<span class="hljs-number">2.0</span>
    <span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
        <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x:
            low = guess
        <span class="hljs-keyword">else</span>:
            high = guess
        guess = (high + low)/<span class="hljs-number">2.0</span>
    <span class="hljs-keyword">return</span> guess

<span class="hljs-built_in">print</span>(bisection_root(<span class="hljs-number">123</span>, <span class="hljs-number">0.01</span>))
</code></pre>
<h2 id="slide-14-keyword-parameters-and-default-values-المعاملات-المسماة-والقيم-الافتراضية"><bdi>Slide 14: <strong>keyword parameters and default values </bdi>(المعاملات المسمّاة والقيم الافتراضية)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">bisection_root</span>(<span class="hljs-params">x, epsilon</span>)
</code></pre>
<p>يمكن تحسينها.</p>
<ul>
<li>أضفنا <code>epsilon</code> كوسيط للدالة.</li>
<li>معظم الوقت نريد <strong>standard value (قيمة معيارية)</strong> وهي <code>0.01</code>.</li>
<li>وأحيانًا قد نريد قيمة أخرى.</li>
</ul>
<p>الحل: استخدم <strong>keyword parameter (معاملًا مسمّى)</strong> ويُعرف أيضًا بـ<strong>default parameter (المعامل الافتراضي)</strong>.</p>
<h2 id="slide-15-epsilon-as-a-keyword-parameter-epsilon-كمعامل-مسمى"><bdi>Slide 15: <strong>epsilon as a keyword parameter </bdi>(epsilon كمعامل مسمّى)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">bisection_root</span>(<span class="hljs-params">x, epsilon=<span class="hljs-number">0.01</span></span>):
    low = <span class="hljs-number">0</span>
    high = x
    guess = (high + low)/<span class="hljs-number">2.0</span>
    <span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
        <span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> &lt; x:
            low = guess
        <span class="hljs-keyword">else</span>:
            high = guess
        guess = (high + low)/<span class="hljs-number">2.0</span>
    <span class="hljs-keyword">return</span> guess

<span class="hljs-built_in">print</span>(bisection_root(<span class="hljs-number">123</span>))

<span class="hljs-built_in">print</span>(bisection_root(<span class="hljs-number">123</span>, <span class="hljs-number">0.5</span>))
</code></pre>
<h2 id="slide-16-rules-for-keyword-parameters-قواعد-المعاملات-المسماة"><bdi>Slide 16: <strong>rules for keyword parameters </bdi>(قواعد المعاملات المسمّاة)</strong></h2>
<ul>
<li>
<p>في تعريف الدالة:</p>
<ul>
<li>يجب أن تأتي المعاملات الافتراضية في النهاية: <strong>default parameters must go at the end</strong>.</li>
</ul>
</li>
<li>
<p>هذه الاستدعاءات صحيحة:</p>
</li>
</ul>
<pre><code class="language-python">bisection_root_new(<span class="hljs-number">123</span>)
bisection_root_new(<span class="hljs-number">123</span>, <span class="hljs-number">0.001</span>)
bisection_root_new(<span class="hljs-number">123</span>, epsilon=<span class="hljs-number">0.001</span>)
bisection_root_new(x=<span class="hljs-number">123</span>, epsilon=<span class="hljs-number">0.1</span>)
bisection_root_new(epsilon=<span class="hljs-number">0.1</span>, x=<span class="hljs-number">123</span>)
</code></pre>
<ul>
<li>وهذه غير صحيحة:</li>
</ul>
<pre><code class="language-python">bisection_root_new(epsilon=<span class="hljs-number">0.001</span>, <span class="hljs-number">123</span>)  <span class="hljs-comment"># خطأ</span>
bisection_root_new(<span class="hljs-number">0.001</span>, <span class="hljs-number">123</span>)          <span class="hljs-comment"># لا خطأ نحوي، لكنه خاطئ</span>
</code></pre>
<p>في الاستدعاء الثاني غير الصحيح، القيمة <code>0.001</code> تذهب إلى المعامل <code>x</code> لأنها تُعطى <strong>positionally (بالموضع)</strong>، و<code>123</code> تذهب إلى <code>epsilon</code>، وهو عكس المقصود تمامًا.</p>
<h2 id="slide-17-section-title-functions-returning-functions-الدوال-التي-تعيد-دوالا"><bdi>Slide 17: <strong>section title: functions returning functions </bdi>(الدوال التي تُعيد دوالًا)</strong></h2>
<p>شريحة عنوان للقسم التالي.</p>
<h2 id="slide-18-objects-in-a-program-الكائنات-داخل-البرنامج"><bdi>Slide 18: <strong>objects in a program </bdi>(الكائنات داخل البرنامج)</strong></h2>
<p>تُظهر الشريحة أن في البرنامج أشياء من أنواع مختلفة: <strong>function object (كائن دالة)</strong> باسم <code>is_even</code>، و<strong>int object (كائن عدد صحيح)</strong> بقيمة <code>2</code> مرتبط بالاسم <code>r</code>، وكائن عدد عشري (float object) بقيمة <code>3.14285714</code> مرتبط بالاسم <code>pi</code>، وقيمتان منطقيّتان (boolean) <code>False</code> و<code>True</code> مرتبطتان بالاسمين <code>a</code> و<code>b</code>، وكائن دالة آخر مرتبط بالاسم <code>my_func</code>.</p>
<p>والشيفرة التي تُنتج ذلك:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params">i</span>):
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

r = <span class="hljs-number">2</span>
pi = <span class="hljs-number">22</span>/<span class="hljs-number">7</span>
my_func = is_even
a = is_even(<span class="hljs-number">3</span>)
b = my_func(<span class="hljs-number">4</span>)
</code></pre>
<h2 id="slide-19-functions-can-return-functions-الدوال-يمكن-أن-تعيد-دوالا"><bdi>Slide 19: <strong>functions can return functions </bdi>(الدوال يمكن أن تُعيد دوالًا)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">make_prod</span>(<span class="hljs-params">a</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">g</span>(<span class="hljs-params">b</span>):
        <span class="hljs-keyword">return</span> a*b
    <span class="hljs-keyword">return</span> g

val = make_prod(<span class="hljs-number">2</span>)(<span class="hljs-number">3</span>)

doubler = make_prod(<span class="hljs-number">2</span>)

<span class="hljs-built_in">print</span>(val)

val = doubler(<span class="hljs-number">3</span>)
<span class="hljs-built_in">print</span>(val)
</code></pre>
<p>انتبه إلى الشيفرة <code>make_prod(2)(3)</code>: نستدعي <code>make_prod</code> أولًا فتحصل على <strong>كائن دالة</strong>، ثم نستدعي هذا الكائن فورًا بالمعامل <code>3</code>.</p>
<h2 id="slide-20-scope-details-for-way-1-تفاصيل-النطاق-للطريقة-1"><bdi>Slide 20: <strong>scope details for way 1 </bdi>(تفاصيل النطاق للطريقة 1)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">make_prod</span>(<span class="hljs-params">a</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">g</span>(<span class="hljs-params">b</span>):
        <span class="hljs-keyword">return</span> a*b
    <span class="hljs-keyword">return</span> g

val = make_prod(<span class="hljs-number">2</span>)(<span class="hljs-number">3</span>)
<span class="hljs-built_in">print</span>(val)
</code></pre>
<h2 id="slide-21-scope-details-for-way-1-the-global-scope-النطاق-العام"><bdi>Slide 21: <strong>scope details for way 1: the global scope </bdi>(النطاق العام)</strong></h2>
<p>الشريحة نفسها، ومعها الرسم الأول: <strong>global scope (النطاق العام)</strong> يحتوي على الكائن <code>make_prod</code>، ويحتوي أيضًا على <strong>some code (بعض الشيفرة)</strong> هي <code>val = make_prod(2)(3)</code> و<code>print(val)</code>.</p>
<p><strong>ملاحظة المترجم:</strong> الرسم في الشريحة يوضّح عملية استدعاء الدالة و<strong>stack frame (إطار المكدّس)</strong> الذي تنشئه؛ النص المستخرَج من الملف لا يحفظ مواضع الأسهم، فوصفنا الشريحة وصفًا لا شكلًا.</p>
<h2 id="slide-22-scope-details-for-way-1-makeprod-scope-نطاق-makeprod"><bdi>Slide 22: <strong>scope details for way 1: <code>make_prod</code> scope </bdi>(نطاق <code>make_prod</code>)</strong></h2>
<p>تظهر في الرسم <strong>make_prod scope (نطاق make_prod)</strong> إلى جانب النطاق العام، وهو الإطار الذي أُنشئ عند تنفيذ <code>make_prod(2)</code>.</p>
<h2 id="slide-23-scope-details-for-way-1-g-bound-inside-makeprod-scope-g-مرتبطة-داخل-نطاق-makeprod"><bdi>Slide 23: <strong>scope details for way 1: <code>g</code> bound inside <code>make_prod</code> scope </bdi>(<code>g</code> مرتبطة داخل نطاق <code>make_prod</code>)</strong></h2>
<p>الشريحة نفسها بتفصيل أكثر، وتنصّ على ما يلي:</p>
<ul>
<li>تعريف <code>g</code> يتم <strong>داخل نطاق</strong> <code>make_prod</code>، لذا فإن <strong>binding (ربط)</strong> الاسم <code>g</code> يقع داخل ذلك الإطار/النطاق.</li>
<li>ولأن <code>g</code> مرتبطة في هذا الإطار، فلا يمكن الوصول إليها بالتقييم داخل الإطار العام.</li>
<li>يمكن الوصول إلى <code>g</code> فقط <strong>داخل الاستدعاء لـ <code>make_prod</code></strong>، وكل استدعاء يُنشئ نسخة داخلية جديدة من <code>g</code>.</li>
</ul>
<h2 id="slide-24-scope-details-for-way-1-calling-makeprod2-استدعاء-makeprod2">Slide 24: <strong>scope details for way 1: calling <code>make_prod(2)</code> (استدعاء <code>make_prod(2)</code>)</strong></h2>
<p>نصّ الشريحة: تقييم <code>make_prod(2)</code> قد أعاد <strong>anonymous procedure (procedure مجهولة)</strong>، أي مؤشّرًا إلى شيفرة <code>g</code>.</p>
<h2 id="slide-25-scope-details-for-way-1-the-pointer-to-gs-code-المؤشر-إلى-شيفرة-g"><bdi>Slide 25: <strong>scope details for way 1: the pointer to <code>g</code>'s code </bdi>(المؤشّر إلى شيفرة <code>g</code>)</strong></h2>
<p>نصّ الشريحة: «يعيد مؤشّرًا إلى شيفرة <code>g</code>» <strong>returns pointer to g code</strong>.</p>
<h2 id="slide-26-scope-details-for-way-1-g-scope-نطاق-g"><bdi>Slide 26: <strong>scope details for way 1: <code>g</code> scope </bdi>(نطاق <code>g</code>)</strong></h2>
<p>الشريحة نفسها، ومعها <strong>g scope (نطاق g)</strong> الذي تظهر فيه <code>b</code> بقيمة <code>3</code>. وتوجد في الشريحة ملاحظتان مهمّتان:</p>
<ul>
<li>كيف تحصل <code>g</code> على قيمة <code>a</code>؟</li>
<li>يستطيع <strong>interpreter (المُفسِّر)</strong> أن يصعد في <strong>hierarchy of frames (تسلسل الإطارات)</strong> ليرى قيمتَي <code>b</code> و<code>a</code> معًا.</li>
</ul>
<h2 id="slide-27-scope-details-for-way-2-تفاصيل-النطاق-للطريقة-2"><bdi>Slide 27: <strong>scope details for way 2 </bdi>(تفاصيل النطاق للطريقة 2)</strong></h2>
<p>نفس الدالة، لكن الاستدعاء مكتوب على خطوتين منفصلتين:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">make_prod</span>(<span class="hljs-params">a</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">g</span>(<span class="hljs-params">b</span>):
        <span class="hljs-keyword">return</span> a*b
    <span class="hljs-keyword">return</span> g

doubler = make_prod(<span class="hljs-number">2</span>)
val = doubler(<span class="hljs-number">3</span>)
<span class="hljs-built_in">print</span>(val)
</code></pre>
<p>الفرق الجوهري: في الشريحة <code>val</code> صارت الآن تشير إلى نتيجة الاستدعاء الثاني (<code>doubler(3)</code>) لا إلى نتيجة الاستدعاء المتسلسل.</p>
<h2 id="slide-28-scope-details-for-way-2-after-doubler-makeprod2-بعد-doubler-makeprod2">Slide 28: <strong>scope details for way 2: after <code>doubler = make_prod(2)</code> (بعد <code>doubler = make_prod(2)</code>)</strong></h2>
<p>الشريحة نفسها، ومعها الرسم الذي فيه:</p>
<ul>
<li><strong>global scope (النطاق العام)</strong>: فيه <code>make_prod</code> و«بعض الشيفرة» واسم <code>doubler</code>.</li>
<li><strong>make_prod scope (نطاق make_prod)</strong>: فيه <code>a</code> بقيمة <code>2</code> وشيفرة <code>g</code>.</li>
</ul>
<h2 id="slide-29-scope-details-for-way-2-the-full-global-scope-النطاق-العام-كاملا"><bdi>Slide 29: <strong>scope details for way 2: the full global scope </bdi>(النطاق العام كاملًا)</strong></h2>
<p>الشريحة نفسها مع توضيح شيفرة النطاق العام كاملة:</p>
<pre><code class="language-python">doubler = make_prod(<span class="hljs-number">2</span>)
val = doubler(<span class="hljs-number">3</span>)
<span class="hljs-built_in">print</span>(val)
</code></pre>
<h2 id="slide-30-scope-details-for-way-2-doubler-scope-نطاق-doubler"><bdi>Slide 30: <strong>scope details for way 2: <code>doubler</code> scope </bdi>(نطاق <code>doubler</code>)</strong></h2>
<p>الشريحة نفسها، ومعها <strong>doubler scope (نطاق doubler)</strong> الذي تظهر فيه <code>b</code> بقيمة <code>3</code>، ويظهر فيه أيضًا <code>val</code>، ونصّها: «يعيد قيمة» (Returns value).</p>
<p><strong>ملاحظة المترجم:</strong> الرسم هنا يُظهر أن نطاق الاستدعاء الثاني هو <strong><code>doubler</code></strong> لا <code>g</code>: أي أن الإطار الذي أنشئه <code>doubler(3)</code> يحمل اسم الكائن الدالة الذي استُدعي، وهذا ما يفسّر لماذا لا يظهر اسم <code>g</code> في الرسم. أما الوصول إلى <code>a</code> فيبقى بالتصعيد في تسلسل الإطارات كما في الشريحة 26.</p>
<h2 id="slide-31-why-bother-returning-functions-لماذا-نعيد-دوالا"><bdi>Slide 31: <strong>why bother returning functions? </bdi>(لماذا نُعيد دوالًا؟)</strong></h2>
<ul>
<li>يمكن إعادة كتابة الشيفرة دون إعادة كائنات دوال.</li>
<li><strong>good software design (تصميم برمجيات جيد)</strong>.</li>
<li>تبنّي أفكار <strong>decomposition (التفكيك)</strong> <strong>abstraction (والتجريد)</strong>.</li>
<li>أداة أخرى لبناء بنية الشيفرة.</li>
<li><strong>interrupting execution (قطع التنفيذ)</strong>:
<ul>
<li>مثال على <strong>control flow (تدفّق التحكم)</strong>.</li>
<li>وسيلة لتحقيق تنفيذ جزئي واستخدام النتيجة في مكان آخر <strong>قبل</strong> إتمام التقييم الكامل.</li>
</ul>
</li>
</ul>
<h2 id="slide-32-section-title-testing-and-debugging-الاختبار-وتصحيح-الأخطاء"><bdi>Slide 32: <strong>section title: testing and debugging </bdi>(الاختبار وتصحيح الأخطاء)</strong></h2>
<p>شريحة عنوان للقسم الأخير.</p>
<h2 id="slide-33-three-pillars-defensive-programming-ثلاثة-أعمدة-البرمجة-الدفاعية"><bdi>Slide 33: <strong>three pillars: defensive programming </bdi>(ثلاثة أعمدة: البرمجة الدفاعية)</strong></h2>
<p>العمود الأول — <strong>defensive programming (البرمجة الدفاعية)</strong>:</p>
<ul>
<li>اكتب <strong>specifications (مواصفات)</strong> للدوال.</li>
<li>فكّك البرنامج إلى وحدات: <strong>modularize programs (تقسيم البرامج إلى وحدات)</strong>.</li>
<li>افحص شروط المدخلات والمخرجات (تأكيدات — assertions).</li>
</ul>
<p>العمود الثاني — <strong>testing/validation (الاختبار/التحقّق)</strong>:</p>
<ul>
<li>قارن أزواج المدخلات/المخرجات بالمواصفة.</li>
<li>«لا يعمل!»</li>
<li>«كيف أكسر برنامجي؟»</li>
</ul>
<p>العمود الثالث — <strong>debugging (تصحيح الأخطاء)</strong>:</p>
<ul>
<li>ادرس الأحداث التي أدّت إلى الخطأ.</li>
<li>«لماذا لا يعمل؟»</li>
<li>«كيف أصلح برنامجي؟»</li>
</ul>
<h2 id="slide-34-set-yourself-up-for-easy-testing-and-debugging-هيئ-نفسك-لاختبار-وتصحيح-سهلين"><bdi>Slide 34: <strong>set yourself up for easy testing and debugging </bdi>(هيّئ نفسك لاختبار وتصحيح سهلين)</strong></h2>
<ul>
<li>ابدأ من الأول: صمّم الشيفرة لتسهّل هذه المرحلة.</li>
<li>قسّم البرنامج إلى <strong>modules (وحدات)</strong> يمكن اختبارها وتصحيحها كلٌّ على حدة.</li>
<li>وثّق <strong>constraints (القيود)</strong> على الوحدات:
<ul>
<li>ما المدخل الذي تتوقعه؟</li>
<li>ما المخرج الذي تتوقعه؟</li>
</ul>
</li>
<li>وثّق <strong>assumptions (الافتراضات)</strong> الكامنة وراء تصميم الشيفرة.</li>
</ul>
<h2 id="slide-35-when-are-you-ready-to-test-متى-تكون-جاهزا-للاختبار"><bdi>Slide 35: <strong>when are you ready to test? </bdi>(متى تكون جاهزًا للاختبار؟)</strong></h2>
<ul>
<li>تأكّد أن الشيفرة تعمل:
<ul>
<li>أزل <strong>syntax errors (أخطاء الصياغة)</strong>.</li>
<li>أزل <strong>static semantic errors (أخطاء المعنى الساكنة)</strong>.</li>
<li>يستطيع مُفسِّر Python عادةً أن يجد هذين النوعين نيابةً عنك.</li>
</ul>
</li>
<li>جهّز مجموعة نتائج متوقّعة:
<ul>
<li>مجموعة مدخلات.</li>
<li>لكل مدخل، المخرج المتوقّع.</li>
</ul>
</li>
</ul>
<h2 id="slide-36-classes-of-tests-أصناف-الاختبارات"><bdi>Slide 36: <strong>classes of tests </bdi>(أصناف الاختبارات)</strong></h2>
<ul>
<li><strong>unit testing (اختبار الوحدات)</strong>:
<ul>
<li>تحقّق من كل قطعة في البرنامج.</li>
<li>اختبار كل دالة على حدة.</li>
</ul>
</li>
<li><strong>regression testing (اختبار الانحدار)</strong>:
<ul>
<li>أضف اختبارًا لكل خطأ تكتشفه.</li>
<li>التقط الأخطاء التي أُعيد إدخالها بعد إصلاحها سابقًا.</li>
</ul>
</li>
<li><strong>integration testing (اختبار التكامل)</strong>:
<ul>
<li>هل يعمل البرنامج ككل؟</li>
<li>عادةً ما نُسرع إلى.package هذا النوع.</li>
</ul>
</li>
</ul>
<h2 id="slide-37-testing-approaches-أساليب-الاختبار"><bdi>Slide 37: <strong>testing approaches </bdi>(أساليب الاختبار)</strong></h2>
<ul>
<li>الحدس بشأن الحدود الطبيعية للمشكلة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_bigger</span>(<span class="hljs-params">x, y</span>):
    <span class="hljs-string">&quot;&quot;&quot; Assumes x and y are ints
    Returns True if y is less than x, else False &quot;&quot;&quot;</span>
</code></pre>
<ul>
<li>هل تستطيع أن تأتي ببعض التقسيمات الطبيعية؟</li>
<li>إن لم توجد تقسيمات طبيعية، يمكن إجراء <strong>random testing (اختبار عشوائي)</strong>:
<ul>
<li>احتمال صحة الشيفرة يزداد مع زيادة عدد الاختبارات.</li>
<li>هناك خيارات أفضل ( فيما يلي).</li>
</ul>
</li>
<li><strong>black box testing (الاختبار الصندوق الأسود)</strong>:
<ul>
<li>استكشف المسارات عبر المواصفة.</li>
</ul>
</li>
<li><strong>glass box testing (الاختبار الصندوق الزجاجي)</strong>:
<ul>
<li>استكشف المسارات عبر الشيفرة.</li>
</ul>
</li>
</ul>
<h2 id="slide-38-black-box-testing-الاختبار-الصندوق-الأسود"><bdi>Slide 38: <strong>black box testing </bdi>(الاختبار الصندوق الأسود)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sqrt</span>(<span class="hljs-params">x, eps</span>):
    <span class="hljs-string">&quot;&quot;&quot; Assumes x, eps floats, x &gt;= 0, eps &gt; 0
    Returns res such that x-eps &lt;= res*res &lt;= x+eps &quot;&quot;&quot;</span>
</code></pre>
<ul>
<li>مصمَّم دون النظر في الشيفرة.</li>
<li>يمكن أن يقوم به <strong>implementer (شخص غير منفِّذ)</strong> لتجنّب بعض تحيّزات المنفّذ.</li>
<li>يمكن إعادة استخدام الاختبار إذا تغيّرت النسخة المنفَّذة.</li>
<li>المسارات عبر المواصفة:
<ul>
<li>ابنِ حالات اختبار في تقسيمات المكان الطبيعية المختلفة.</li>
<li>راعِ أيضًا <strong>boundary conditions (حالات الحدّ)</strong>: قوائم فارغة، قائمة بعنصر واحد، أعداد كبيرة، أعداد صغيرة.</li>
</ul>
</li>
</ul>
<h2 id="slide-39-black-box-testing-the-case-table-جدول-الحالات"><bdi>Slide 39: <strong>black box testing: the case table </bdi>(جدول الحالات)</strong></h2>
<table>
<thead>
<tr>
<th>الحالة</th>
<th>x</th>
<th>eps</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>boundary (الحدّ)</strong></td>
<td><code>0</code></td>
<td><code>0.0001</code></td>
</tr>
<tr>
<td><strong>perfect square (مربع كامل)</strong></td>
<td><code>25</code></td>
<td><code>0.0001</code></td>
</tr>
<tr>
<td><strong>less than 1 (أصغر من 1)</strong></td>
<td><code>0.05</code></td>
<td><code>0.0001</code></td>
</tr>
<tr>
<td><strong>irrational square root (جذر تربيعي غير ناطق)</strong></td>
<td><code>2</code></td>
<td><code>0.0001</code></td>
</tr>
<tr>
<td><strong>extremes (التطرف)</strong></td>
<td><code>2</code></td>
<td><code>1.0/2.0**64.0</code></td>
</tr>
<tr>
<td>التطرف</td>
<td><code>1.0/2.0**64.0</code></td>
<td><code>1.0/2.0**64.0</code></td>
</tr>
<tr>
<td>التطرف</td>
<td><code>2.0**64.0</code></td>
<td><code>1.0/2.0**64.0</code></td>
</tr>
<tr>
<td>التطرف</td>
<td><code>1.0/2.0**64.0</code></td>
<td><code>2.0**64.0</code></td>
</tr>
<tr>
<td>التطرف</td>
<td><code>2.0**64.0</code></td>
<td><code>2.0**64.0</code></td>
</tr>
</tbody>
</table>
<p><strong>ملاحظة المترجم:</strong> أُعيد ترتيب صفوف الجدول لتطابق تسلسل «الحالة» و«x» و«eps»؛ فالنص المستخرَج فصل الأعمدة الثلاثة عن بعضها، وجاء العمود <code>x</code> بعد العمود <code>eps</code> فيبتل الترتيب.</p>
<h2 id="slide-40-glass-box-testing-الاختبار-الصندوق-الزجاجي"><bdi>Slide 40: <strong>glass box testing </bdi>(الاختبار الصندوق الزجاجي)</strong></h2>
<ul>
<li>استخدم الشيفرة نفسها لتوجيه تصميم حالات الاختبار.</li>
<li>يُسمّى <strong>path-complete (كامل المسارات)</strong> إذا اختُبر كل مسار محتمل عبر الشيفرة مرة واحدة على الأقل.</li>
<li>ما بعض عيوب هذا النوع من الاختبار؟
<ul>
<li>قد يمرّ عبر الحلقات عددًا عشوائيًا من المرات.</li>
<li><strong>missing paths (مسارات مفقودة)</strong>.</li>
</ul>
</li>
<li>إرشادات:
<ul>
<li><strong>branches (الفروع)</strong>.</li>
<li>حلقات <code>for</code>.</li>
<li>حلقات <code>while</code>.</li>
</ul>
</li>
</ul>
<h2 id="slide-41-glass-box-testing-testing-every-path-may-fail-اختبار-كامل-المسارات-قد-يفشل"><bdi>Slide 41: <strong>glass box testing: testing every path may fail </bdi>(اختبار كامل المسارات قد يفشل)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">abs</span>(<span class="hljs-params">x</span>):
    <span class="hljs-string">&quot;&quot;&quot; Assumes x is an int
    Returns x if x&gt;=0 and –x otherwise &quot;&quot;&quot;</span>
    <span class="hljs-keyword">if</span> x &lt; -<span class="hljs-number">1</span>:
        <span class="hljs-keyword">return</span> –x
    <span class="hljs-keyword">else</span>:
        <span class="hljs-keyword">return</span> x
</code></pre>
<ul>
<li>قد تفوّت مجموعة اختبار كاملة المسارات خطأً.</li>
<li>مجموعة اختبار كاملة المسارات: <code>2</code> و<code>-2</code>.</li>
<li>لكن <code>abs(-1)</code> يُعيد خطأً <code>-1</code> بدل <code>1</code>.</li>
<li>لذلك يجب أن تختبر <strong>boundary cases (حالات الحدّ)</strong> رغم ذلك.</li>
</ul>
<h2 id="slide-42-debugging-تصحيح-الأخطاء"><bdi>Slide 42: <strong>debugging </bdi>(تصحيح الأخطاء)</strong></h2>
<ul>
<li>بمجرّد أن تكتشف أن شيفرتك لا تعمل بشكل صحيح، تريد أن:
<ul>
<li><strong>isolate the bug(s) (تعزل الأخطاء)</strong>.</li>
<li><strong>eradicate the bug(s) (تقضي على الأخطاء)</strong>.</li>
<li>تعيد الاختبار حتى تعمل الشيفرة صحيحًا في كل الحالات.</li>
</ul>
</li>
<li><strong>steep learning curve (منحنى تعلّم شديد الانحدار)</strong>.</li>
<li>الهدف: برنامج خالٍ من الأخطاء.</li>
<li>الأدوات:
<ul>
<li>مدمجة في IDLE و Anaconda.</li>
<li>Python Tutor.</li>
<li>تعليمة <code>print</code>.</li>
<li>استخدم عقلك، وكن منهجيًا في مطاردتك للخطأ.</li>
</ul>
</li>
</ul>
<h2 id="slide-43-error-messages-easy-رسائل-الأخطاء-السهلة"><bdi>Slide 43: <strong>error messages – easy </bdi>(رسائل الأخطاء — السهلة)</strong></h2>
<ul>
<li><strong>trying to access beyond the limits of a list (محاولة الوصول إلى ما وراء حدود قائمة)</strong>:</li>
</ul>
<pre><code class="language-python">test = [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>]
test[<span class="hljs-number">4</span>]
</code></pre>
<ul>
<li>
<p>← <code>IndexError</code></p>
</li>
<li>
<p><strong>trying to convert an inappropriate type (محاولة تحويل نوع غير مناسب)</strong>:</p>
</li>
</ul>
<pre><code class="language-python"><span class="hljs-built_in">int</span>(test)
</code></pre>
<ul>
<li>
<p>← <code>TypeError</code></p>
</li>
<li>
<p><strong>referencing a non-existent variable (الإشارة إلى متغيّر غير موجود)</strong>:</p>
</li>
</ul>
<pre><code class="language-python">a
</code></pre>
<ul>
<li>
<p>← <code>NameError</code></p>
</li>
<li>
<p><strong>mixing data types without appropriate coercion (الخلط بين أنواع البيانات دون تحويل مناسب)</strong>:</p>
</li>
</ul>
<pre><code class="language-python"><span class="hljs-string">&#x27;3&#x27;</span>/<span class="hljs-number">4</span>
</code></pre>
<ul>
<li>
<p>← <code>TypeError</code></p>
</li>
<li>
<p><strong>forgetting to close parenthesis, quotation, etc. (نسيان إغلاق قوس أو علامة اقتباس)</strong>:</p>
</li>
</ul>
<pre><code class="language-python">a = <span class="hljs-built_in">len</span>([<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>]
<span class="hljs-built_in">print</span>(a)
</code></pre>
<ul>
<li>← <code>SyntaxError</code></li>
</ul>
<p><strong>ملاحظة المترجم:</strong> الشيفرة أعلاه ناقصة القوس بالعمد، وهذا هو مثال الخطأ الذي تعرضه الشريحة نفسها، فلم أُكمله.</p>
<h2 id="slide-44-logic-errors-hard-الأخطاء-المنطقية-الصعبة"><bdi>Slide 44: <strong>logic errors – hard </bdi>(الأخطاء المنطقية — الصعبة)</strong></h2>
<ul>
<li><strong>think before writing new code (فكّر قبل أن تكتب شيفرة جديدة)</strong>.</li>
<li><strong>draw pictures, take a break (ارسم صورًا، وخذ استراحة)</strong>.</li>
<li>اشرح الشيفرة:
<ul>
<li>لشخص آخر.</li>
<li>أو لـ<strong>a rubber ducky (بطة مطاطية)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-45-debugging-steps-خطوات-تصحيح-الأخطاء"><bdi>Slide 45: <strong>debugging steps </bdi>(خطوات تصحيح الأخطاء)</strong></h2>
<ul>
<li>ادرس شيفرة البرنامج:
<ul>
<li>لا تسأل: ما الخطأ؟</li>
<li>اسأل: كيف وصلت إلى هذه النتيجة غير المتوقّعة؟</li>
<li>هل هو جزء من <strong>family (عائلة)</strong> من الأخطاء؟</li>
</ul>
</li>
<li><strong>the scientific method (المنهج العلمي)</strong>:
<ul>
<li>ادرس البيانات المتاحة.</li>
<li><strong>form hypothesis (صُغ فرضية)</strong>.</li>
<li>نفّذ <strong>repeatable experiments (تجارب قابلة للتكرار)</strong>.</li>
<li>اختر أبسط مدخل للاختبار به.</li>
</ul>
</li>
</ul>
<h2 id="slide-46-print-statements-تعليمة-print"><bdi>Slide 46: <strong>print statements </bdi>(تعليمة print)</strong></h2>
<ul>
<li>طريقة جيدة لاختبار الفرضية.</li>
<li>متى نطبع؟
<ul>
<li>عند دخول الدالة.</li>
<li><strong>parameters (المعاملات)</strong>.</li>
<li>نتائج الدالة.</li>
</ul>
</li>
<li>استخدم <strong>bisection method (طريقة التنصيف)</strong>:
<ul>
<li>ضع <code>print</code> في منتصف الشيفرة.</li>
<li>قرّر أين قد يكون الخطأ بحسب القيم.</li>
</ul>
</li>
</ul>
<h2 id="slide-47-mit-opencourseware-بيانات-النشر"><bdi>Slide 47: <strong>MIT OpenCourseWare </bdi>(بيانات النشر)</strong></h2>
<p>شريحة الختام: شعار MIT OpenCourseWare مع الروابط الرسمية:</p>
<ul>
<li><a href="https://ocw.mit.edu">https://ocw.mit.edu</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022</li>
<li>للاستفسار عن كيفية الاستشهاد بهذه المواد أو عن شروط الاستخدام، زر <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a></li>
</ul>
`,a={book:s,chapter:n,chapterTitle:e,slug:l,title:o,headings:t,html:i};export{s as book,n as chapter,e as chapterTitle,a as default,t as headings,i as html,l as slug,o as title};
