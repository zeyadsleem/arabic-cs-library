const s="mit-6100l",n="lecture-19",a="المحاضرة 19: الوراثة (Inheritance)",e="notes",l="المحاضرة 19: الوراثة (Inheritance)",t=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-inheritance-عنوان-المحاضرة",text:"Slide 1: inheritance (عنوان المحاضرة)"},{depth:2,id:"slide-2-why-oop-and-object-classes-لماذا-البرمجة-كائنية-التوجه-وأصناف-الكائنات",text:"Slide 2: why OOP and object classes? (لماذا البرمجة كائنية التوجه وأصناف الكائنات؟)"},{depth:2,id:"slide-3-why-oop-and-object-classes-تكرار",text:"Slide 3: why OOP and object classes? (تكرار)"},{depth:2,id:"slide-4-object-collections-have-attributes-مجموعات-الكائنات-لها-سمات-مراجعة",text:"Slide 4: object collections have attributes (مجموعات الكائنات لها سمات) — مراجعة"},{depth:2,id:"slide-5-how-to-define-a-class-كيف-تعرف-صنفا-مراجعة",text:"Slide 5: how to define a class (كيف تُعرِّف صنفًا) — مراجعة"},{depth:2,id:"slide-6-getters-دوال-الجلب-وsetters-دوال-التعيين",text:"Slide 6: getters (دوال الجلب) وsetters (دوال التعيين)"},{depth:2,id:"slide-7-getter-and-setter-methods-continued-تتمة",text:"Slide 7: getter and setter methods, continued (تتمة)"},{depth:2,id:"slide-8-instance-النسخة-وdot-notation-صيغة-النقطة-مراجعة",text:"Slide 8: instance (النسخة) وdot notation (صيغة النقطة) — مراجعة"},{depth:2,id:"slide-9-information-hiding-إخفاء-المعلومات",text:"Slide 9: information hiding (إخفاء المعلومات)"},{depth:2,id:"slide-10-changing-the-internal-representation-تغيير-التمثيل-الداخلي",text:"Slide 10: changing the internal representation (تغيير التمثيل الداخلي)"},{depth:2,id:"slide-11-python-is-not-good-at-information-hiding-بايثون-ليست-متقنة-في-إخفاء-المعلومات",text:"Slide 11: Python is not good at information hiding (بايثون ليست متقنة في إخفاء المعلومات)"},{depth:2,id:"slide-12-using-our-new-class-استخدام-صنفنا-الجديد",text:"Slide 12: using our new class (استخدام صنفنا الجديد)"},{depth:2,id:"slide-13-using-our-new-class-تتمة",text:"Slide 13: using our new class (تتمة)"},{depth:2,id:"slide-14-using-our-new-class-تتمة",text:"Slide 14: using our new class (تتمة)"},{depth:2,id:"slide-15-you-try-it-جرب-بنفسك",text:"Slide 15: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-16-big-idea-الفكرة-الكبرى",text:"Slide 16: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-17-hierarchies-التسلسلات-الهرمية",text:"Slide 17: hierarchies (التسلسلات الهرمية)"},{depth:2,id:"slide-18-hierarchies",text:"Slide 18: hierarchies"},{depth:2,id:"slide-19-inheritance-parent-class-صنف-الأب",text:"Slide 19: inheritance: parent class (صنف الأب)"},{depth:2,id:"slide-20-child-class-الصنف-الابن-cat",text:"Slide 20: child class (الصنف الابن) Cat"},{depth:2,id:"slide-21-inheritance-child-class",text:"Slide 21: inheritance: child class"},{depth:2,id:"slide-22-which-method-gets-used-أي-دالة-تستخدم",text:"Slide 22: which method gets used? (أي دالة تُستخدم؟)"},{depth:2,id:"slide-23-child-class-person",text:"Slide 23: child class Person"},{depth:2,id:"slide-24-defining-person-تعريف-person",text:"Slide 24: defining Person (تعريف Person)"},{depth:2,id:"slide-25-you-try-it",text:"Slide 25: you try it"},{depth:2,id:"slide-26-big-idea",text:"Slide 26: big idea"},{depth:2,id:"slide-27-child-class-student",text:"Slide 27: child class Student"},{depth:2,id:"slide-28-defining-student",text:"Slide 28: defining Student"},{depth:2,id:"slide-29-child-class-rabbit",text:"Slide 29: child class Rabbit"},{depth:2,id:"slide-30-class-variables-متغيرات-الصنف-والصنف-الابن-rabbit",text:"Slide 30: class variables (متغيّرات الصنف) والصنف الابن Rabbit"},{depth:2,id:"slide-31-reviewing-init-in-rabbit-مراجعة",text:"Slide 31: reviewing __init__ in Rabbit (مراجعة)"},{depth:2,id:"slide-32-reviewing-init-in-rabbit-تتمة",text:"Slide 32: reviewing __init__ in Rabbit (تتمة)"},{depth:2,id:"slide-33-reviewing-init-in-rabbit-تتمة",text:"Slide 33: reviewing __init__ in Rabbit (تتمة)"},{depth:2,id:"slide-34-getters-دوال-الجلب-في-rabbit",text:"Slide 34: getters (دوال الجلب) في Rabbit"},{depth:2,id:"slide-35-working-with-your-own-types-العمل-مع-أنواعك-الخاصة",text:"Slide 35: working with your own types (العمل مع أنواعك الخاصة)"},{depth:2,id:"slide-36-reviewing-init-in-rabbit-مع",text:"Slide 36: reviewing __init__ in Rabbit مع +"},{depth:2,id:"slide-37-special-method-to-compare-two-rabbits-دالة-خاصة-لمقارنة-أرنبين",text:"Slide 37: special method to compare two rabbits (دالة خاصة لمقارنة أرنبين)"},{depth:2,id:"slide-38-big-idea",text:"Slide 38: big idea"},{depth:2,id:"slide-39-object-oriented-programming-البرمجة-كائنية-التوجه",text:"Slide 39: object oriented programming (البرمجة كائنية التوجه)"},{depth:2,id:"slide-40-mit-opencourseware",text:"Slide 40: MIT OpenCourseWare"}],i=`<h1><bdi>Inheritance </bdi>(الوراثة)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:</p>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة الرسمية على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-19-inheritance/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-19-inheritance/</a></li>
<li>الشرائح (ملف PDF): <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec19_pdf/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec19_pdf/</a> — والملف المباشر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec19.pdf">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec19.pdf</a></li>
<li>ملفات الشيفرة للتمرين: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec19_code_py/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec19_code_py/</a></li>
<li><strong>Transcript (النص الكامل)</strong> للمحاضرة على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec19/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec19/</a></li>
<li>رخصة CC BY-NC-SA 4.0: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">https://creativecommons.org/licenses/by-nc-sa/4.0/</a></li>
<li>شروط الاستخدام في MIT OCW: <a href="https://ocw.mit.edu/terms/">https://ocw.mit.edu/terms/</a></li>
</ul>
<p><strong>منهج الترجمة:</strong> عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (40 شريحة). المواضع التي يعرض فيها النص المستخرَج مخططًا هرميًا (Animal ← Person ← Student، وAnimal ← Rabbit) نُقلت إلى قوائم نصية. <strong>docstrings (سلاسل التوثيق)</strong> تُركت بالإنجليزية كما هي. الصور استُبعدت لأن تنويه حقوق النشر في ملف MIT نفسه يذكّر بأن مصادرها غير معروفة وأنها مستثناة من رخصة CC؛ انظر الشريحتين 2 و17.</p>
<h2 id="slide-1-inheritance-عنوان-المحاضرة"><bdi>Slide 1: <strong>inheritance </bdi>(عنوان المحاضرة)</strong></h2>
<ul>
<li>INHERITANCE</li>
<li>(download slides and .py files to follow along)</li>
<li>6.100L Lecture 19 — Ana Bell</li>
</ul>
<h2 id="slide-2-why-oop-and-object-classes-لماذا-البرمجة-كائنية-التوجه-وأصناف-الكائنات"><bdi>Slide 2: <strong>why OOP and object classes? </bdi>(لماذا البرمجة كائنية التوجه وأصناف الكائنات؟)</strong></h2>
<ul>
<li>نحاكي الحياة الواقعية</li>
<li>نجمّع كائنات مختلفة تنتمي إلى النوع نفسه</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> تحتوي هذه الشريحة على صور لمصادرها غير معروفة، وهي مستثناة من رخصة CC حسب تنويه حقوق النشر على شريحة MIT نفسها:
&quot;Images © sources unknown. All rights reserved. This content is excluded from our Creative Commons license.&quot;
لذلك لم تُنشر الصور، ونُقلت قائمة النقاط النصية فقط. للمزيد: <a href="https://ocw.mit.edu/help/faq-fair-use/">https://ocw.mit.edu/help/faq-fair-use/</a></p>
</blockquote>
<h2 id="slide-3-why-oop-and-object-classes-تكرار"><bdi>Slide 3: <strong>why OOP and object classes? </bdi>(تكرار)</strong></h2>
<ul>
<li>نحاكي الحياة الواقعية</li>
<li>نجمّع كائنات مختلفة تنتمي إلى النوع نفسه</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الشريحة نفسها بالصور ذات المصادر غير المعروفة، وهي مستثناة من رخصة CC كما في الشريحة السابقة. لم تُنشر الصور.</p>
</blockquote>
<h2 id="slide-4-object-collections-have-attributes-مجموعات-الكائنات-لها-سمات-مراجعة"><bdi>Slide 4: <strong>object collections have attributes </bdi>(مجموعات الكائنات لها سمات)</strong> — مراجعة</h2>
<ul>
<li><strong>Data attributes (سمات بيانات)</strong>
<ul>
<li>كيف يمكن أن تمثّل كائنك ببيانات؟</li>
<li>ما هو الكائن:
<ul>
<li><strong>coordinate (إحداثيّات)</strong>: قيمتَي <code>x</code> و<code>y</code></li>
<li><strong>animal (حيوان)</strong>: <strong>age (العمر)</strong></li>
</ul>
</li>
</ul>
</li>
<li><strong>Procedural attributes (سمات إجرائية)</strong> — <strong>methods (الدوال)</strong>:
<ul>
<li>كيف يمكن أن يتفاعل أحدهم مع الكائن؟</li>
<li>ماذا يفعل:
<ul>
<li>لإحداثيَّين: إيجاد المسافة بين إحداثيين</li>
<li>لحيوان: طباعة كم مضى على ولادته</li>
</ul>
</li>
</ul>
</li>
</ul>
<h2 id="slide-5-how-to-define-a-class-كيف-تعرف-صنفا-مراجعة"><bdi>Slide 5: <strong>how to define a class </bdi>(كيف تُعرِّف صنفًا)</strong> — مراجعة</h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Animal</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age</span>):
        <span class="hljs-variable language_">self</span>.age = age
        <span class="hljs-variable language_">self</span>.name = <span class="hljs-literal">None</span>

myanimal = Animal(<span class="hljs-number">3</span>)
</code></pre>
<h2 id="slide-6-getters-دوال-الجلب-وsetters-دوال-التعيين"><bdi>Slide 6: <strong>getters (دوال الجلب)</strong> و<strong>setters </bdi>(دوال التعيين)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Animal</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age</span>):
        <span class="hljs-variable language_">self</span>.age = age
        <span class="hljs-variable language_">self</span>.name = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;animal:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.name)+<span class="hljs-string">&quot;:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.age)
</code></pre>
<ul>
<li>يجب استخدام دوال الجلب ودوال التعيين خارج الصنف للوصول إلى سمات البيانات</li>
</ul>
<h2 id="slide-7-getter-and-setter-methods-continued-تتمة"><bdi>Slide 7: <strong>getter and setter methods, continued </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Animal</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age</span>):
        <span class="hljs-variable language_">self</span>.age = age
        <span class="hljs-variable language_">self</span>.name = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;animal:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.name)+<span class="hljs-string">&quot;:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.age)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_age</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.age

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_name</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.name

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">set_age</span>(<span class="hljs-params">self, newage</span>):
        <span class="hljs-variable language_">self</span>.age = newage

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">set_name</span>(<span class="hljs-params">self, newname=<span class="hljs-string">&quot;&quot;</span></span>):
        <span class="hljs-variable language_">self</span>.name = newname
</code></pre>
<ul>
<li>يجب استخدام دوال الجلب ودوال التعيين خارج الصنف للوصول إلى سمات البيانات</li>
</ul>
<h2 id="slide-8-instance-النسخة-وdot-notation-صيغة-النقطة-مراجعة"><bdi>Slide 8: <strong>instance (النسخة)</strong> و<strong>dot notation </bdi>(صيغة النقطة)</strong> — مراجعة</h2>
<ul>
<li><strong>instantiation (إنشاء نسخة)</strong> يُنشئ نسخة من كائن:</li>
</ul>
<pre><code class="language-python">a = Animal(<span class="hljs-number">3</span>)
</code></pre>
<ul>
<li>تُستخدم صيغة النقطة للوصول إلى السمات (بيانات ودوال)، مع أنه الأفضل استخدام دوال الجلب ودوال التعيين للوصول إلى سمات البيانات:</li>
</ul>
<pre><code class="language-python">a.age
a.get_age()
</code></pre>
<h2 id="slide-9-information-hiding-إخفاء-المعلومات"><bdi>Slide 9: <strong>information hiding </bdi>(إخفاء المعلومات)</strong></h2>
<ul>
<li>قد يغيّر كاتب تعريف الصنف أسماء متغيّرات سمات البيانات:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Animal</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age</span>):
        <span class="hljs-variable language_">self</span>.years = age

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_age</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.years
</code></pre>
<ul>
<li>إذا كنت تصل إلى سمات البيانات خارج الصنف وتغيّر تعريف الصنف، فقد تحصل على أخطاء</li>
<li>خارج الصنف استخدم دوال الجلب ودوال التعيين بدلًا من ذلك</li>
<li>استخدم <code>a.get_age()</code> <strong>وليس</strong> <code>a.age</code>
<ul>
<li>أسلوب جيد</li>
<li>شيفرة سهلة الصيانة</li>
<li>يمنع الأخطاء</li>
</ul>
</li>
</ul>
<h2 id="slide-10-changing-the-internal-representation-تغيير-التمثيل-الداخلي"><bdi>Slide 10: <strong>changing the internal representation </bdi>(تغيير التمثيل الداخلي)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Animal</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age</span>):
        <span class="hljs-variable language_">self</span>.years = age
        <span class="hljs-variable language_">self</span>.name = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;animal:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.name)+<span class="hljs-string">&quot;:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.age)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_age</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.years

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">set_age</span>(<span class="hljs-params">self, newage</span>):
        <span class="hljs-variable language_">self</span>.years = newage

a.get_age()   <span class="hljs-comment"># works</span>
a.age         <span class="hljs-comment"># error</span>
</code></pre>
<ul>
<li>يجب استخدام دوال الجلب ودوال التعيين خارج الصنف للوصول إلى سمات البيانات</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> السطر <code>return &quot;animal:&quot;+str(self.name)+&quot;:&quot;+str(self.age)</code> في <code>__str__</code> هو منقول حرفيًّا من الملف الأصلي، وهو يُشير إلى <code>self.age</code> رغم إعادة تسمية السمة إلى <code>years</code>. هذا تعارض موجود في مادة MIT نفسها، ونُقل كما هو دون تصحيح؛ أي أن <code>__str__</code> في هذه النسخة يرفع <code>AttributeError</code>. (انظر exercise 19 في ملف الشيفرة.)</p>
</blockquote>
<h2 id="slide-11-python-is-not-good-at-information-hiding-بايثون-ليست-متقنة-في-إخفاء-المعلومات"><bdi>Slide 11: <strong>Python is not good at information hiding </bdi>(بايثون ليست متقنة في إخفاء المعلومات)</strong></h2>
<ul>
<li>تتيح لك الوصول إلى البيانات من خارج تعريف الصنف:</li>
</ul>
<pre><code class="language-python"><span class="hljs-built_in">print</span>(a.age)
</code></pre>
<ul>
<li>تتيح لك الكتابة في البيانات من خارج تعريف الصنف:</li>
</ul>
<pre><code class="language-python">a.age = <span class="hljs-string">&#x27;infinite&#x27;</span>
</code></pre>
<ul>
<li>تتيح لك إنشاء سمات بيانات لنسخة من خارج تعريف الصنف:</li>
</ul>
<pre><code class="language-python">a.size = <span class="hljs-string">&quot;tiny&quot;</span>
</code></pre>
<ul>
<li>ليس من الأسلوب الجيد أن تفعل أيًّا من هذه!</li>
</ul>
<h2 id="slide-12-using-our-new-class-استخدام-صنفنا-الجديد"><bdi>Slide 12: <strong>using our new class </bdi>(استخدام صنفنا الجديد)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">animal_dict</span>(<span class="hljs-params">L</span>):
    <span class="hljs-string">&quot;&quot;&quot; L is a list
    Returns a dict, d, mappping an int to an Animal object.
    A key in d is all non-negative ints, n, in L. A value
    corresponding to a key is an Animal object with n as its age. &quot;&quot;&quot;</span>
    d = {}
    <span class="hljs-keyword">for</span> n <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> <span class="hljs-built_in">type</span>(n) == <span class="hljs-built_in">int</span> <span class="hljs-keyword">and</span> n &gt;= <span class="hljs-number">0</span>:
            d[n] = Animal(n)
    <span class="hljs-keyword">return</span> d

L = [<span class="hljs-number">2</span>,<span class="hljs-number">5</span>,<span class="hljs-string">&#x27;a&#x27;</span>,-<span class="hljs-number">5</span>,<span class="hljs-number">0</span>]
</code></pre>
<h2 id="slide-13-using-our-new-class-تتمة"><bdi>Slide 13: <strong>using our new class </bdi>(تتمة)</strong></h2>
<ul>
<li>بايثون لا تعرف كيف تنادي <code>print</code> <strong>recursively (بصورة استدعائية)</strong></li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">animal_dict</span>(<span class="hljs-params">L</span>):
    <span class="hljs-string">&quot;&quot;&quot; L is a list
    Returns a dict, d, mappping an int to an Animal object.
    A key in d is all non-negative ints n L. A value corresponding
    to a key is an Animal object with n as its age. &quot;&quot;&quot;</span>
    d = {}
    <span class="hljs-keyword">for</span> n <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> <span class="hljs-built_in">type</span>(n) == <span class="hljs-built_in">int</span> <span class="hljs-keyword">and</span> n &gt;= <span class="hljs-number">0</span>:
            d[n] = Animal(n)
    <span class="hljs-keyword">return</span> d

L = [<span class="hljs-number">2</span>,<span class="hljs-number">5</span>,<span class="hljs-string">&#x27;a&#x27;</span>,-<span class="hljs-number">5</span>,<span class="hljs-number">0</span>]
animals = animal_dict(L)
<span class="hljs-built_in">print</span>(animals)
</code></pre>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> لتنسيق النص المستخرَج، ظهر في وثيق الصنف في هذه الشريحة «A key in d is all non-negative ints n L» بينما في الشريحة السابقة «in L.» — النقص الأول خطأ في الأصل المطبوع، وقد نُقل كما هو.</p>
</blockquote>
<h2 id="slide-14-using-our-new-class-تتمة"><bdi>Slide 14: <strong>using our new class </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">animal_dict</span>(<span class="hljs-params">L</span>):
    <span class="hljs-string">&quot;&quot;&quot; L is a list
    Returns a dict, d, mappping an int to an Animal object.
    A key in d is all non-negative ints n L. A value corresponding
    to a key is an Animal object with n as its age. &quot;&quot;&quot;</span>
    d = {}
    <span class="hljs-keyword">for</span> n <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> <span class="hljs-built_in">type</span>(n) == <span class="hljs-built_in">int</span> <span class="hljs-keyword">and</span> n &gt;= <span class="hljs-number">0</span>:
            d[n] = Animal(n)
    <span class="hljs-keyword">return</span> d

L = [<span class="hljs-number">2</span>,<span class="hljs-number">5</span>,<span class="hljs-string">&#x27;a&#x27;</span>,-<span class="hljs-number">5</span>,<span class="hljs-number">0</span>]
animals = animal_dict(L)
<span class="hljs-keyword">for</span> n,a <span class="hljs-keyword">in</span> animals.items():
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&#x27;key <span class="hljs-subst">{n}</span> with val <span class="hljs-subst">{a}</span>&#x27;</span>)
</code></pre>
<h2 id="slide-15-you-try-it-جرب-بنفسك"><bdi>Slide 15: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>اكتب دالة تفي بهذه المواصفة</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">make_animals</span>(<span class="hljs-params">L1, L2</span>):
    <span class="hljs-string">&quot;&quot;&quot; L1 is a list of ints and L2 is a list of str
    L1 and L2 have the same length

    Creates a list of Animals the same length as L1 and L2.
    An animal object at index i has the age and name

    corresponding to the same index in L1 and L2, respectively. &quot;&quot;&quot;</span>
</code></pre>
<p>للاستخدام:</p>
<pre><code class="language-python"><span class="hljs-comment">#For example:</span>
L1 = [<span class="hljs-number">2</span>,<span class="hljs-number">5</span>,<span class="hljs-number">1</span>]
L2 = [<span class="hljs-string">&quot;blobfish&quot;</span>, <span class="hljs-string">&quot;crazyant&quot;</span>, <span class="hljs-string">&quot;parafox&quot;</span>]
animals = make_animals(L1, L2)
<span class="hljs-built_in">print</span>(animals)
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> animals:
    <span class="hljs-built_in">print</span>(i)
</code></pre>
<ul>
<li>لاحظ أن هذا يطبع قائمة من <strong>animal objects (كائنات الحيوان)</strong></li>
<li>هذه الحلقة تطبع الحيوانات منفردة</li>
</ul>
<h2 id="slide-16-big-idea-الفكرة-الكبرى"><bdi>Slide 16: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<ul>
<li>الوصول إلى سمات البيانات (الأشياء المعرَّفة بـ <code>self.xxx</code>) <strong>عن طريق الدوال</strong> — هذا أسلوب أفضل.</li>
</ul>
<h2 id="slide-17-hierarchies-التسلسلات-الهرمية"><bdi>Slide 17: <strong>hierarchies </bdi>(التسلسلات الهرمية)</strong></h2>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> هذه الشريحة الخالصة رسم لمخطط هرمي، والمحتوى المرئي منها صور لمصادرها غير معروفة وهي مستثناة من رخصة CC حسب تنويه حقوق النشر:
&quot;Images © sources unknown. All rights reserved. This content is excluded from our Creative Commons license.&quot;
لذلك لم تُنشر الصور، ولا يمكنني وصف المخطط المرئي. المحتويات النصية للشرائح المجاورة (18) تعطي التسلسل الهرمي نفسه: <code>Animal</code> ← <code>Person</code> ← <code>Student</code>، و<code>Animal</code> ← <code>Cat</code>، و<code>Animal</code> ← <code>Rabbit</code>.</p>
</blockquote>
<h2 id="slide-18-hierarchies">Slide 18: <strong>hierarchies</strong></h2>
<ul>
<li><strong>Parent class (صنف الأب)</strong> — أي <strong>superclass (الصنف الأعلى)</strong></li>
<li><strong>Child class (صنف الابن)</strong> — أي <strong>subclass (الصنف الأدنى)</strong>
<ul>
<li>يرث كل البيانات والسلوكيات من صنف الأب</li>
<li>يضيف معلومات أكثر</li>
<li>يضيف سلوكيات أكثر</li>
<li><strong>override (يتجاوز)</strong> سلوكًا</li>
</ul>
</li>
</ul>
<p>المخطط الهرمي كما يظهر في النص المستخرَج:</p>
<ul>
<li><code>Animal</code></li>
<li><code>Person</code> — ابن <code>Animal</code></li>
<li><code>Student</code> — ابن <code>Person</code></li>
<li><code>Cat</code> — ابن <code>Animal</code></li>
<li><code>Rabbit</code> — ابن <code>Animal</code></li>
</ul>
<h2 id="slide-19-inheritance-parent-class-صنف-الأب"><bdi>Slide 19: <strong>inheritance: <strong>parent class </bdi>(صنف الأب)</strong></strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Animal</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age</span>):
        <span class="hljs-variable language_">self</span>.age = age
        <span class="hljs-variable language_">self</span>.name = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_age</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.age

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_name</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.name

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">set_age</span>(<span class="hljs-params">self, newage</span>):
        <span class="hljs-variable language_">self</span>.age = newage

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">set_name</span>(<span class="hljs-params">self, newname=<span class="hljs-string">&quot;&quot;</span></span>):
        <span class="hljs-variable language_">self</span>.name = newname

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;animal:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.name)+<span class="hljs-string">&quot;:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.age)
</code></pre>
<h2 id="slide-20-child-class-الصنف-الابن-cat"><bdi>Slide 20: <strong>child class </bdi>(الصنف الابن)</strong> <code>Cat</code></h2>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> نص هذه الشريحة المستخرَج هو العنوان فقط: &quot;SUBCLASS CAT&quot;. الكود المعروض على الشريحة (تعريف <code>class Cat(Animal)</code> مع <code>speak</code> و<code>__str__</code>) يظهر كاملًا على الشريحة التالية، وكُتب هنا إحالةً إليها.</p>
</blockquote>
<h2 id="slide-21-inheritance-child-class">Slide 21: <strong>inheritance: child class</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Cat</span>(<span class="hljs-title class_ inherited__">Animal</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">speak</span>(<span class="hljs-params">self</span>):
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;meow&quot;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;cat:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.name)+<span class="hljs-string">&quot;:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.age)
</code></pre>
<ul>
<li>نضيف وظيفة جديدة عبر <code>speak()</code></li>
<li>يمكن استدعاء نسخة من نوع <code>Cat</code> بالدوال الجديدة</li>
<li>نسخة من نوع <code>Animal</code> ترفع خطأ إذا استُدعيت بالدالة الجديدة في <code>Cat</code></li>
<li><code>__init__</code> ليست مفقودة، بل يستخدم نسخة <code>Animal</code></li>
</ul>
<h2 id="slide-22-which-method-gets-used-أي-دالة-تستخدم"><bdi>Slide 22: <strong>which method gets used? </bdi>(أي دالة تُستخدم؟)</strong></h2>
<ul>
<li>يمكن أن يحتوي الصنف الابن على دوال لها نفس اسم دوال الصنف الأعلى</li>
<li>لنسخة من صنف ما، ابحث عن اسم الدالة في تعريف الصنف الحالي</li>
<li>إذا لم يُعثر عليه، ابحث عن اسم الدالة صعودًا في التسلسل الهرمي (في الصنف الأب، ثم الجد، وهكذا)</li>
<li>استخدم أول دالة تصعد في التسلسل الهرمي وتجدها بهذا الاسم</li>
</ul>
<h2 id="slide-23-child-class-person">Slide 23: <strong>child class <code>Person</code></strong></h2>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> نص هذه الشريحة المستخرَج هو العنوان فقط: &quot;SUBCLASS PERSON&quot;. التعريف الكامل يظهر على الشريحة التالية.</p>
</blockquote>
<h2 id="slide-24-defining-person-تعريف-person"><bdi>Slide 24: <strong>defining <code>Person</code> </bdi>(تعريف Person)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Person</span>(<span class="hljs-title class_ inherited__">Animal</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, name, age</span>):
        Animal.__init__(<span class="hljs-variable language_">self</span>, age)
        <span class="hljs-variable language_">self</span>.set_name(name)
        <span class="hljs-variable language_">self</span>.friends = []

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_friends</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.friends.copy()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">add_friend</span>(<span class="hljs-params">self, fname</span>):
        <span class="hljs-keyword">if</span> fname <span class="hljs-keyword">not</span> <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.friends:
            <span class="hljs-variable language_">self</span>.friends.append(fname)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">speak</span>(<span class="hljs-params">self</span>):
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;hello&quot;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">age_diff</span>(<span class="hljs-params">self, other</span>):
        diff = <span class="hljs-variable language_">self</span>.age - other.age
        <span class="hljs-built_in">print</span>(<span class="hljs-built_in">abs</span>(diff), <span class="hljs-string">&quot;year difference&quot;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;person:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.name)+<span class="hljs-string">&quot;:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.age)
</code></pre>
<h2 id="slide-25-you-try-it">Slide 25: <strong>you try it</strong></h2>
<ul>
<li>اكتب دالة وفق هذه المواصفة</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">make_pets</span>(<span class="hljs-params">d</span>):
    <span class="hljs-string">&quot;&quot;&quot; d is a dict mapping a Person obj to a Cat obj

    Prints, on each line, the name of a person, a colon, and the
    name of that person&#x27;s cat &quot;&quot;&quot;</span>
    <span class="hljs-keyword">pass</span>

p1 = Person(<span class="hljs-string">&quot;ana&quot;</span>, <span class="hljs-number">86</span>)
p2 = Person(<span class="hljs-string">&quot;james&quot;</span>, <span class="hljs-number">7</span>)
c1 = Cat(<span class="hljs-number">1</span>)
c1.set_name(<span class="hljs-string">&quot;furball&quot;</span>)
c2 = Cat(<span class="hljs-number">1</span>)
c2.set_name(<span class="hljs-string">&quot;fluffsphere&quot;</span>)
d = {p1:c1, p2:c2}
make_pets(d)

<span class="hljs-comment"># prints ana:furball</span>
<span class="hljs-comment">#</span>
james:fluffsphere
</code></pre>
<h2 id="slide-26-big-idea">Slide 26: <strong>big idea</strong></h2>
<ul>
<li>يمكن للصنف الابن أن يستخدم سمات الصنف الأب، أو يتجاوز سمات الصنف الأب، أو يعرّف سمات جديدة.</li>
<li>السمات إمّا بيانات وإمّا دوال.</li>
</ul>
<h2 id="slide-27-child-class-student">Slide 27: <strong>child class <code>Student</code></strong></h2>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> نص هذه الشريحة المستخرَج هو العنوان فقط: &quot;SUBCLASS STUDENT&quot;. التعريف الكامل يظهر على الشريحة التالية.</p>
</blockquote>
<h2 id="slide-28-defining-student">Slide 28: <strong>defining <code>Student</code></strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">import</span> random

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Student</span>(<span class="hljs-title class_ inherited__">Person</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, name, age, major=<span class="hljs-literal">None</span></span>):
        Person.__init__(<span class="hljs-variable language_">self</span>, name, age)
        <span class="hljs-variable language_">self</span>.major = major

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">change_major</span>(<span class="hljs-params">self, major</span>):
        <span class="hljs-variable language_">self</span>.major = major

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">speak</span>(<span class="hljs-params">self</span>):
        r = random.random()
        <span class="hljs-keyword">if</span> r &lt; <span class="hljs-number">0.25</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;i have homework&quot;</span>)
        <span class="hljs-keyword">elif</span> <span class="hljs-number">0.25</span> &lt;= r &lt; <span class="hljs-number">0.5</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;i need sleep&quot;</span>)
        <span class="hljs-keyword">elif</span> <span class="hljs-number">0.5</span> &lt;= r &lt; <span class="hljs-number">0.75</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;i should eat&quot;</span>)
        <span class="hljs-keyword">else</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;i&#x27;m still zooming&quot;</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;student:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.name)+<span class="hljs-string">&quot;:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.age)+<span class="hljs-string">&quot;:&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.major)
</code></pre>
<h2 id="slide-29-child-class-rabbit">Slide 29: <strong>child class <code>Rabbit</code></strong></h2>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> نص هذه الشريحة المستخرَج هو العنوان فقط: &quot;SUBCLASS RABBIT&quot;. التعريف الكامل يظهر على الشريحة التالية.</p>
</blockquote>
<h2 id="slide-30-class-variables-متغيرات-الصنف-والصنف-الابن-rabbit"><bdi>Slide 30: <strong>class variables </bdi>(متغيّرات الصنف)</strong> والصنف الابن <code>Rabbit</code></h2>
<ul>
<li><strong>class variables (متغيّرات الصنف)</strong> وقيمها مشتركة بين كل نسخ الصنف</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Rabbit</span>(<span class="hljs-title class_ inherited__">Animal</span>):
    tag = <span class="hljs-number">1</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age, parent1=<span class="hljs-literal">None</span>,parent2=<span class="hljs-literal">None</span></span>):
        Animal.__init__(<span class="hljs-variable language_">self</span>, age)
        <span class="hljs-variable language_">self</span>.parent1 = parent1
        <span class="hljs-variable language_">self</span>.parent2 = parent2
        <span class="hljs-variable language_">self</span>.rid = Rabbit.tag
        Rabbit.tag += <span class="hljs-number">1</span>
</code></pre>
<ul>
<li>استُخدم <code>tag</code> لإعطاء معرّف (id) فريد لكل نسخة جديدة من <code>Rabbit</code></li>
</ul>
<h2 id="slide-31-reviewing-init-in-rabbit-مراجعة"><bdi>Slide 31: <strong>reviewing <code>__init__</code> in <code>Rabbit</code> </bdi>(مراجعة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age, parent1=<span class="hljs-literal">None</span>,parent2=<span class="hljs-literal">None</span></span>):
    Animal.__init__(<span class="hljs-variable language_">self</span>, age)
    <span class="hljs-variable language_">self</span>.parent1 = parent1
    <span class="hljs-variable language_">self</span>.parent2 = parent2
    <span class="hljs-variable language_">self</span>.rid = Rabbit.tag
    Rabbit.tag += <span class="hljs-number">1</span>
</code></pre>
<p>مثال:</p>
<pre><code class="language-python">r1 = Rabbit(<span class="hljs-number">8</span>)
</code></pre>
<p>حالة الذاكرة بعد التنفيذ:</p>
<table>
<thead>
<tr>
<th>العنصر</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Rabbit.tag</code></td>
<td><code>2</code></td>
</tr>
<tr>
<td><code>r1</code> — Age</td>
<td><code>8</code></td>
</tr>
<tr>
<td><code>r1</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r1</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r1</code> — Rid</td>
<td><code>1</code></td>
</tr>
</tbody>
</table>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> القيم <code>2</code> و<code>1</code> في هذا الجدول هي حالة <code>Rabbit.tag</code> بعد الزيادة، والمُسجَّلة في الملف الأصلي خارج جدول الذاكرة. رتّبتُها هنا في جدول واحد لإبراز العلاقة بينها؛ القيم نفسها منقولة كما هي.</p>
</blockquote>
<h2 id="slide-32-reviewing-init-in-rabbit-تتمة"><bdi>Slide 32: <strong>reviewing <code>__init__</code> in <code>Rabbit</code> </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age, parent1=<span class="hljs-literal">None</span>,parent2=<span class="hljs-literal">None</span></span>):
    Animal.__init__(<span class="hljs-variable language_">self</span>, age)
    <span class="hljs-variable language_">self</span>.parent1 = parent1
    <span class="hljs-variable language_">self</span>.parent2 = parent2
    <span class="hljs-variable language_">self</span>.rid = Rabbit.tag
    Rabbit.tag += <span class="hljs-number">1</span>
</code></pre>
<p>مثال:</p>
<pre><code class="language-python">r1 = Rabbit(<span class="hljs-number">8</span>)
r2 = Rabbit(<span class="hljs-number">6</span>)
</code></pre>
<p>حالة الذاكرة بعد التنفيذ:</p>
<table>
<thead>
<tr>
<th>العنصر</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Rabbit.tag</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td><code>r1</code> — Age</td>
<td><code>8</code></td>
</tr>
<tr>
<td><code>r1</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r1</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r1</code> — Rid</td>
<td><code>1</code></td>
</tr>
<tr>
<td><code>r2</code> — Age</td>
<td><code>6</code></td>
</tr>
<tr>
<td><code>r2</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r2</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r2</code> — Rid</td>
<td><code>2</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-33-reviewing-init-in-rabbit-تتمة"><bdi>Slide 33: <strong>reviewing <code>__init__</code> in <code>Rabbit</code> </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age, parent1=<span class="hljs-literal">None</span>,parent2=<span class="hljs-literal">None</span></span>):
    Animal.__init__(<span class="hljs-variable language_">self</span>, age)
    <span class="hljs-variable language_">self</span>.parent1 = parent1
    <span class="hljs-variable language_">self</span>.parent2 = parent2
    <span class="hljs-variable language_">self</span>.rid = Rabbit.tag
    Rabbit.tag += <span class="hljs-number">1</span>
</code></pre>
<p>مثال:</p>
<pre><code class="language-python">r1 = Rabbit(<span class="hljs-number">8</span>)
r2 = Rabbit(<span class="hljs-number">6</span>)
r3 = Rabbit(<span class="hljs-number">10</span>)
</code></pre>
<p>حالة الذاكرة بعد التنفيذ:</p>
<table>
<thead>
<tr>
<th>العنصر</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Rabbit.tag</code></td>
<td><code>4</code></td>
</tr>
<tr>
<td><code>r1</code> — Age</td>
<td><code>8</code></td>
</tr>
<tr>
<td><code>r1</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r1</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r1</code> — Rid</td>
<td><code>1</code></td>
</tr>
<tr>
<td><code>r2</code> — Age</td>
<td><code>6</code></td>
</tr>
<tr>
<td><code>r2</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r2</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r2</code> — Rid</td>
<td><code>2</code></td>
</tr>
<tr>
<td><code>r3</code> — Age</td>
<td><code>10</code></td>
</tr>
<tr>
<td><code>r3</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r3</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r3</code> — Rid</td>
<td><code>3</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-34-getters-دوال-الجلب-في-rabbit"><bdi>Slide 34: <strong>getters </bdi>(دوال الجلب)</strong> في <code>Rabbit</code></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Rabbit</span>(<span class="hljs-title class_ inherited__">Animal</span>):
    tag = <span class="hljs-number">1</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age, parent1=<span class="hljs-literal">None</span>,parent2=<span class="hljs-literal">None</span></span>):
        Animal.__init__(<span class="hljs-variable language_">self</span>, age)
        <span class="hljs-variable language_">self</span>.parent1 = parent1
        <span class="hljs-variable language_">self</span>.parent2 = parent2
        <span class="hljs-variable language_">self</span>.rid = Rabbit.tag
        Rabbit.tag += <span class="hljs-number">1</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_rid</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.rid).zfill(<span class="hljs-number">5</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_parent1</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.parent1

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_parent2</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.parent2
</code></pre>
<h2 id="slide-35-working-with-your-own-types-العمل-مع-أنواعك-الخاصة"><bdi>Slide 35: <strong>working with your own types </bdi>(العمل مع أنواعك الخاصة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">__add__</span>(<span class="hljs-params">self, other</span>):
    <span class="hljs-comment"># returning object of same type as this class</span>
    <span class="hljs-keyword">return</span> Rabbit(<span class="hljs-number">0</span>, <span class="hljs-variable language_">self</span>, other)
</code></pre>
<p>(تذكّر <code>__init__</code> في <code>Rabbit</code>: <code>__init__(self, age, parent1=None, parent2=None)</code>)</p>
<ul>
<li>عرّف معامل <code>+</code> بين نسختين من <code>Rabbit</code></li>
<li>عرّف ماذا يفعل شيء مثل:</li>
</ul>
<pre><code class="language-python">r4 = r1 + r2
</code></pre>
<p>حيث <code>r1</code> و<code>r2</code> نسختان من <code>Rabbit</code></p>
<ul>
<li><code>r4</code> هي نسخة جديدة من <code>Rabbit</code> بعمر <code>0</code></li>
<li>في <code>r4</code> تكون <code>self</code> أحد الوالدين و<code>other</code> هو الوالد الآخر</li>
<li>في <code>__init__</code>، يكون <code>parent1</code> و<code>parent2</code> من نوع <code>Rabbit</code></li>
</ul>
<h2 id="slide-36-reviewing-init-in-rabbit-مع">Slide 36: <strong>reviewing <code>__init__</code> in <code>Rabbit</code> مع <code>+</code></strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, age, parent1=<span class="hljs-literal">None</span>,parent2=<span class="hljs-literal">None</span></span>):
    Animal.__init__(<span class="hljs-variable language_">self</span>, age)
    <span class="hljs-variable language_">self</span>.parent1 = parent1
    <span class="hljs-variable language_">self</span>.parent2 = parent2
    <span class="hljs-variable language_">self</span>.rid = Rabbit.tag
    Rabbit.tag += <span class="hljs-number">1</span>
</code></pre>
<p>مثال:</p>
<pre><code class="language-python">r1 = Rabbit(<span class="hljs-number">8</span>)
r2 = Rabbit(<span class="hljs-number">6</span>)
r3 = Rabbit(<span class="hljs-number">10</span>)
r4 = r1 + r2
</code></pre>
<p>حالة الذاكرة بعد التنفيذ:</p>
<table>
<thead>
<tr>
<th>العنصر</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Rabbit.tag</code></td>
<td><code>5</code></td>
</tr>
<tr>
<td><code>r1</code> — Age</td>
<td><code>8</code></td>
</tr>
<tr>
<td><code>r1</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r1</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r1</code> — Rid</td>
<td><code>1</code></td>
</tr>
<tr>
<td><code>r2</code> — Age</td>
<td><code>6</code></td>
</tr>
<tr>
<td><code>r2</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r2</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r2</code> — Rid</td>
<td><code>2</code></td>
</tr>
<tr>
<td><code>r3</code> — Age</td>
<td><code>10</code></td>
</tr>
<tr>
<td><code>r3</code> — Parent1</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r3</code> — Parent2</td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>r3</code> — Rid</td>
<td><code>3</code></td>
</tr>
<tr>
<td><code>r4</code> — Age</td>
<td><code>0</code></td>
</tr>
<tr>
<td><code>r4</code> — Parent1</td>
<td>obj bound to r1</td>
</tr>
<tr>
<td><code>r4</code> — Parent2</td>
<td>obj bound to r2</td>
</tr>
<tr>
<td><code>r4</code> — Rid</td>
<td><code>4</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-37-special-method-to-compare-two-rabbits-دالة-خاصة-لمقارنة-أرنبين"><bdi>Slide 37: <strong>special method to compare two rabbits </bdi>(دالة خاصة لمقارنة أرنبين)</strong></h2>
<ul>
<li>قرر أن الأرنبَين متساويَان إذا كان لهما الوالدان نفسهما</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">__eq__</span>(<span class="hljs-params">self, other</span>):
    parents_same = (<span class="hljs-variable language_">self</span>.p1.rid == oth.p1.rid <span class="hljs-keyword">and</span> <span class="hljs-variable language_">self</span>.p2.rid == oth.p2.rid)
    parents_opp = (<span class="hljs-variable language_">self</span>.p2.rid == oth.p1.rid <span class="hljs-keyword">and</span> <span class="hljs-variable language_">self</span>.p1.rid == oth.p2.rid)
    <span class="hljs-keyword">return</span> parents_same <span class="hljs-keyword">or</span> parents_opp
</code></pre>
<ul>
<li>قارن معرّفات الوالدين لأن المعرّفات فريدة (بفضل متغيّر الصنف)</li>
<li>لاحظ أنه لا يمكنك مقارنة الكائنات مباشرة</li>
<li>على سبيل المثال بـ <code>self.parent1 == other.parent1</code></li>
<li>هذا ينادي دالة <code>__eq</code> مرارًا وتكرارًا حتى يناديها على <code>None</code> ويعطي <code>AttributeError</code> عندما يحاول تنفيذ <code>None.parent1</code></li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> في الكود أعلاه يستعمل النص الأصلي <code>self.p1</code> و<code>oth.p1</code> بينما تعريف الصنف يستعمل <code>self.parent1</code> و<code>other</code>؛ وقد نُقل الكود كما هو في الأصل مع الإبقاء على <code>oth</code> دون تصحيح. (وفي ملفات الشيفرة المرافقة لهذه المحاضرة أُعيدت صياغة هذا التباين إلى <code>self.parent1</code> و<code>other.parent1</code>.)</p>
</blockquote>
<h2 id="slide-38-big-idea">Slide 38: <strong>big idea</strong></h2>
<ul>
<li>متغيّرات الصنف (class variables) مشتركة بين كل النسخ.</li>
<li>إذا غيّرتها نسخة واحدة، فهي تتغيّر لكل النسخ.</li>
</ul>
<h2 id="slide-39-object-oriented-programming-البرمجة-كائنية-التوجه"><bdi>Slide 39: <strong>object oriented programming </bdi>(البرمجة كائنية التوجه)</strong></h2>
<ul>
<li>أنشئ مجموعات بياناتك الخاصة</li>
<li>نظّم المعلومات</li>
<li>قسّم العمل</li>
<li>الوصول إلى المعلومات بطريقة متسقة</li>
<li>أضف طبقات من التعقيد
<ul>
<li><strong>Hierarchies (التسلسلات الهرمية)</strong></li>
<li>أصناف الأبناء ترث البيانات والدوال من أصناف الآباء</li>
</ul>
</li>
<li>مثل الدوال تمامًا، الأصناف آلية <strong>decomposition (التفكيك)</strong> <strong>abstraction (والتجريد)</strong> في البرمجة</li>
</ul>
<h2 id="slide-40-mit-opencourseware">Slide 40: <strong>MIT OpenCourseWare</strong></h2>
<ul>
<li><a href="https://ocw.mit.edu">https://ocw.mit.edu</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022</li>
<li>ولمعلومات كيفية الاستشهاد بهذه المواد أو شروط استخدامها، راجع: <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a></li>
</ul>
`,o={book:s,chapter:n,chapterTitle:a,slug:e,title:l,headings:t,html:i};export{s as book,n as chapter,a as chapterTitle,o as default,t as headings,i as html,e as slug,l as title};
