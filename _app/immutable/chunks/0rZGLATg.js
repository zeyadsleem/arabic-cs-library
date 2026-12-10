const s="mit-6100l",n="lecture-18",a="المحاضرة 18: المزيد من طرائق الأصناف في بايثون",e="notes",t="المحاضرة 18: المزيد من دوال الأصناف في Python (More Python Class Methods)",l=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-more-python-class-methods-عنوان-المحاضرة",text:"Slide 1: more python class methods (عنوان المحاضرة)"},{depth:2,id:"slide-2-implementing-the-class-vs-using-the-class-منظوران-لكتابة-الشيفرة",text:"Slide 2: implementing the class vs. using the class (منظوران لكتابة الشيفرة)"},{depth:2,id:"slide-3-recall-the-coordinate-class-تذكر-صنف-الإحداثي",text:"Slide 3: recall the coordinate class (تذكّر صنف الإحداثيّ)"},{depth:2,id:"slide-4-adding-methods-to-the-coordinate-class-إضافة-دوال-إلى-صنف-coordinate",text:"Slide 4: adding methods to the coordinate class (إضافة دوال إلى صنف Coordinate)"},{depth:2,id:"slide-5-making-coordinate-instances-إنشاء-نسخ-coordinate",text:"Slide 5: making coordinate instances (إنشاء نسخ Coordinate)"},{depth:2,id:"slide-6-class-definition-vs-class-instance-تعريف-الصنف-مقابل-نسخة-من-الصنف",text:"Slide 6: class definition vs. class instance (تعريف الصنف مقابل نسخة من الصنف)"},{depth:2,id:"slide-7-using-classes-to-build-other-classes-استخدام-الأصناف-لبناء-أصناف-أخرى",text:"Slide 7: using classes to build other classes (استخدام الأصناف لبناء أصناف أخرى)"},{depth:2,id:"slide-8-definition-and-instances-صنف-circle-التعريف-والنسخ",text:"Slide 8: definition and instances (صنف Circle: التعريف والنسخ)"},{depth:2,id:"slide-9-you-try-it-جرب-بنفسك",text:"Slide 9: you try it (جرّب بنفسك)"},{depth:2,id:"slide-10-definition-and-instances-صنف-circle-التعريف-والنسخ",text:"Slide 10: definition and instances (صنف Circle: التعريف والنسخ)"},{depth:2,id:"slide-11-you-try-it-جرب-بنفسك",text:"Slide 11: you try it (جرّب بنفسك)"},{depth:2,id:"slide-12-example-fractions-مثال-الكسور",text:"Slide 12: example: fractions (مثال: الكسور)"},{depth:2,id:"slide-13-need-to-create-instances-نحتاج-إلى-إنشاء-نسخ",text:"Slide 13: need to create instances (نحتاج إلى إنشاء نسخ)"},{depth:2,id:"slide-14-multiply-fractions-ضرب-الكسور",text:"Slide 14: multiply fractions (ضرب الكسور)"},{depth:2,id:"slide-15-add-fractions-جمع-الكسور",text:"Slide 15: add fractions (جمع الكسور)"},{depth:2,id:"slide-16-lets-try-it-out-لنجربها",text:"Slide 16: let’s try it out (لنجرّبها)"},{depth:2,id:"slide-17-you-try-it-جرب-بنفسك",text:"Slide 17: you try it (جرّب بنفسك)"},{depth:2,id:"slide-18-lets-try-it-out-with-more-things-لنجربها-مع-أشياء-أخرى",text:"Slide 18: let’s try it out with more things (لنجرّبها مع أشياء أخرى)"},{depth:2,id:"slide-19-special-operators-implemented-with-dunder-methods-معاملات-خاصة-ننفذها-بدوال-dunder",text:"Slide 19: special operators implemented with dunder methods (معاملات خاصة نُنفَّذها بدوال «dunder»)"},{depth:2,id:"slide-20-special-operators-implemented-with-dunder-methods",text:"Slide 20: special operators implemented with dunder methods"},{depth:2,id:"slide-21-printing-our-own-data-types-طباعة-أنواع-البيانات-الخاصة-بنا",text:"Slide 21: printing our own data types (طباعة أنواع البيانات الخاصة بنا)"},{depth:2,id:"slide-22-print-representation-of-an-object-اطبع-تمثيل-الكائن",text:"Slide 22: print representation of an object (اطبع تمثيل الكائن)"},{depth:2,id:"slide-23-defining-your-own-print-method-عرف-دالة-الطباعة-الخاصة-بك",text:"Slide 23: defining your own print method (عرّف دالة الطباعة الخاصة بك)"},{depth:2,id:"slide-24-wrapping-your-head-around-types-and-classes-لنسمي-الأمر-أن-نفهم-الأنواع-والأصناف",text:"Slide 24: wrapping your head around types and classes (لنسمي الأمر أن نفهم الأنواع والأصناف)"},{depth:2,id:"slide-25-example-fractions-with-dunder-methods-مثال-الكسور-بدوال-dunder",text:"Slide 25: example: fractions with dunder methods (مثال: الكسور بدوال «dunder»)"},{depth:2,id:"slide-26-create-amp-print-instances-إنشاء-النسخ-والطباعة",text:"Slide 26: create &amp; print instances (إنشاء النسخ والطباعة)"},{depth:2,id:"slide-27-lets-try-it-out-لنجربها",text:"Slide 27: let’s try it out (لنجرّبها)"},{depth:2,id:"slide-28-you-try-it-جرب-بنفسك",text:"Slide 28: you try it (جرّب بنفسك)"},{depth:2,id:"slide-29-implementing-and-float-تنفيذ-المعاملات-الحسابية",text:"Slide 29: implementing + - * / and float() (تنفيذ المعاملات الحسابية)"},{depth:2,id:"slide-30-comparing-method-vs-dunder-method-مقارنة-بين-الدالة-العادية-ودالة-dunder",text:"Slide 30: comparing method vs. dunder method (مقارنة بين الدالة العادية ودالة «dunder»)"},{depth:2,id:"slide-31-lets-try-it-out-لنجربها",text:"Slide 31: lets try it out (لنجرّبها)"},{depth:2,id:"slide-32-classes-can-hide-details-الأصناف-تستطيع-إخفاء-التفاصيل",text:"Slide 32: classes can hide details (الأصناف تستطيع إخفاء التفاصيل)"},{depth:2,id:"slide-33-big-idea-الفكرة-الكبرى",text:"Slide 33: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-34-can-keep-both-options-by-adding-a-method-to-cast-to-a-float-يمكننا-الإبقاء-على-الخيارين-بإضافة-دالة-للتحويل-إلى-float",text:"Slide 34: can keep both options by adding a method to cast to a float (يمكننا الإبقاء على الخيارين بإضافة دالة للتحويل إلى float)"},{depth:2,id:"slide-35-lets-try-it-out-some-more-لنجربها-أكثر",text:"Slide 35: lets try it out some more (لنجرّبها أكثر)"},{depth:2,id:"slide-36-add-a-method-أضف-دالة",text:"Slide 36: add a method (أضِف دالة)"},{depth:2,id:"slide-37-we-have-some-improvements-to-make-لدينا-بعض-التحسينات-المطلوبة",text:"Slide 37: we have some improvements to make (لدينا بعض التحسينات المطلوبة)"},{depth:2,id:"slide-38-check-the-types-theyre-different-تحقق-من-الأنواع-فهي-مختلفة",text:"Slide 38: check the types, they’re different (تحقّق من الأنواع، فهي مختلفة)"},{depth:2,id:"slide-39-you-try-it-جرب-بنفسك",text:"Slide 39: you try it (جرّب بنفسك)"},{depth:2,id:"slide-40-why-oop-and-bundling-the-data-in-this-way-لماذا-البرمجة-الكينونية-وتجميع-البيانات-بهذه-الطريقة",text:"Slide 40: why oop and bundling the data in this way? (لماذا البرمجة الكينونية وتجميع البيانات بهذه الطريقة؟)"},{depth:2,id:"slide-41-mit-opencourseware",text:"Slide 41: MIT OpenCourseWare"}],d=`<h1><bdi>More Python class methods </bdi>(المزيد من دوال الأصناف في Python)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:</p>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة الرسمية على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-18-more-python-class-methods/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-18-more-python-class-methods/</a></li>
<li>الشرائح (ملف PDF): <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18_pdf/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18_pdf/</a> — والملف المباشر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec18.pdf">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec18.pdf</a></li>
<li>ملفات الشيفرة للتمرين: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18_code_py/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18_code_py/</a></li>
<li><strong>Transcript (النص الكامل)</strong> للمحاضرة على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec18/</a></li>
<li>رخصة CC BY-NC-SA 4.0: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">https://creativecommons.org/licenses/by-nc-sa/4.0/</a></li>
<li>شروط الاستخدام في MIT OCW: <a href="https://ocw.mit.edu/terms/">https://ocw.mit.edu/terms/</a></li>
</ul>
<p><strong>منهج الترجمة:</strong> عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (41 شريحة). المواضع التي يعرض فيها النص المستخرَج عمودين متجاورين (صنف ونسخة، أو <code>SimpleFraction</code> و<code>Fraction</code>) نُقلت إلى جداول. <strong>docstrings (سلاسل التوثيق)</strong> تُركت بالإنجليزية كما هي. الأشكال لم تُضمَّن.</p>
<h2 id="slide-1-more-python-class-methods-عنوان-المحاضرة"><bdi>Slide 1: <strong>more python class methods </bdi>(عنوان المحاضرة)</strong></h2>
<ul>
<li>MORE PYTHON CLASS METHODS</li>
<li>(download slides and .py files to follow along)</li>
<li>6.100L Lecture 18 — Ana Bell</li>
</ul>
<h2 id="slide-2-implementing-the-class-vs-using-the-class-منظوران-لكتابة-الشيفرة"><bdi>Slide 2: <strong>implementing the class vs. using the class </bdi>(منظوران لكتابة الشيفرة)</strong></h2>
<table>
<thead>
<tr>
<th><strong>Implementing the class (تنفيذ الصنف)</strong></th>
<th><strong>Using the class (استخدام الصنف)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>اكتب الشيفرة من منظور جديد كائن من نوع</td>
<td>استعمل كائن النوع الجديد في الشيفرة</td>
</tr>
<tr>
<td><strong>Define the class (عرّف الصنف)</strong></td>
<td><strong>Create instances (أنشئ نسخًا)</strong></td>
</tr>
<tr>
<td>عرّف سمات البيانات (<strong>ما هو</strong> الكائن)</td>
<td>أجرِ عمليات عليها</td>
</tr>
<tr>
<td>عرّف الدوال (<strong>كيف تُستخدم</strong> الكائن)</td>
<td></td>
</tr>
<tr>
<td>الصنف يلتزم بشكل تجريدي الخصائص والسلوكيات المشتركة</td>
<td>النسخ لها قيم محدّدة لسماتها</td>
</tr>
</tbody>
</table>
<h2 id="slide-3-recall-the-coordinate-class-تذكر-صنف-الإحداثي"><bdi>Slide 3: <strong>recall the coordinate class </bdi>(تذكّر صنف الإحداثيّ)</strong></h2>
<ul>
<li>تعريف الصنف يخبر Python <strong>blueprint (بالمخطّط)</strong> لنوع <code>Coordinate</code></li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&quot;&quot;&quot; A coordinate made up of an x and y value &quot;&quot;&quot;</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, x, y</span>):
        <span class="hljs-string">&quot;&quot;&quot; Sets the x and y values &quot;&quot;&quot;</span>
        <span class="hljs-variable language_">self</span>.x = x
        <span class="hljs-variable language_">self</span>.y = y

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">distance</span>(<span class="hljs-params">self, other</span>):
        <span class="hljs-string">&quot;&quot;&quot; Returns euclidean dist between two Coord obj &quot;&quot;&quot;</span>
        x_diff_sq = (<span class="hljs-variable language_">self</span>.x-other.x)**<span class="hljs-number">2</span>
        y_diff_sq = (<span class="hljs-variable language_">self</span>.y-other.y)**<span class="hljs-number">2</span>
        <span class="hljs-keyword">return</span> (x_diff_sq + y_diff_sq)**<span class="hljs-number">0.5</span>
</code></pre>
<h2 id="slide-4-adding-methods-to-the-coordinate-class-إضافة-دوال-إلى-صنف-coordinate"><bdi>Slide 4: <strong>adding methods to the coordinate class </bdi>(إضافة دوال إلى صنف <code>Coordinate</code>)</strong></h2>
<ul>
<li>الدوال هي دوال تعمل مع كائنات من هذا النوع وحدها</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&quot;&quot;&quot; A coordinate made up of an x and y value &quot;&quot;&quot;</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, x, y</span>):
        <span class="hljs-string">&quot;&quot;&quot; Sets the x and y values &quot;&quot;&quot;</span>
        <span class="hljs-variable language_">self</span>.x = x
        <span class="hljs-variable language_">self</span>.y = y

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">distance</span>(<span class="hljs-params">self, other</span>):
        <span class="hljs-string">&quot;&quot;&quot; Returns euclidean dist between two Coord obj &quot;&quot;&quot;</span>
        x_diff_sq = (<span class="hljs-variable language_">self</span>.x-other.x)**<span class="hljs-number">2</span>
        y_diff_sq = (<span class="hljs-variable language_">self</span>.y-other.y)**<span class="hljs-number">2</span>
        <span class="hljs-keyword">return</span> (x_diff_sq + y_diff_sq)**<span class="hljs-number">0.5</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">to_origin</span>(<span class="hljs-params">self</span>):
        <span class="hljs-string">&quot;&quot;&quot; always sets self.x and self.y to 0,0 &quot;&quot;&quot;</span>
        <span class="hljs-variable language_">self</span>.x = <span class="hljs-number">0</span>
        <span class="hljs-variable language_">self</span>.y = <span class="hljs-number">0</span>
</code></pre>
<h2 id="slide-5-making-coordinate-instances-إنشاء-نسخ-coordinate"><bdi>Slide 5: <strong>making coordinate instances </bdi>(إنشاء نسخ <code>Coordinate</code>)</strong></h2>
<ul>
<li>إنشاء النسخ يُنشئ كائنات <code>Coordinate</code> فعلية في الذاكرة</li>
<li>يمكن التعامل مع هذه الكائنات</li>
<li>استخدم <strong>dot notation (ترميز النقطة)</strong> لاستدعاء الدوال والوصول إلى سمات البيانات</li>
</ul>
<pre><code class="language-python">c = Coordinate(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
origin = Coordinate(<span class="hljs-number">0</span>,<span class="hljs-number">0</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;c&#x27;s x is <span class="hljs-subst">{c.x}</span> and origin&#x27;s x is <span class="hljs-subst">{origin.x}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(c.distance(origin))
c.to_origin()
<span class="hljs-built_in">print</span>(c.x, c.y)
</code></pre>
<h2 id="slide-6-class-definition-vs-class-instance-تعريف-الصنف-مقابل-نسخة-من-الصنف"><bdi>Slide 6: <strong>class definition vs. class instance </bdi>(تعريف الصنف مقابل نسخة من الصنف)</strong></h2>
<table>
<thead>
<tr>
<th>تعريف صنف لنوع كائن</th>
<th>نسخة من صنف</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>type (اسم الصنف هو النوع)</strong></td>
<td>النسخة كائن واحد محدّد</td>
</tr>
<tr>
<td>الصنف مُعرَّف بشكل عام (generically)</td>
<td>قيم سمات البيانات تختلف بين النسخ</td>
</tr>
<tr>
<td>استخدم <code>self</code> للإشارة إلى نسخة ما أثناء تعريف الصنف</td>
<td></td>
</tr>
<tr>
<td><code>(self.x – self.y)**2</code></td>
<td><code>c1 = Coordinate(1,2)</code> / <code>c2 = Coordinate(3,4)</code></td>
</tr>
<tr>
<td><code>self</code> <strong>parameter (مُدخَل)</strong> للدوال في تعريف الصنف</td>
<td>لـ <code>c1</code> و <code>c2</code> قيمتا سمات بيانات مختلفتان <code>c1.x</code> و <code>c2.x</code> لأنهما كائنان مختلفان</td>
</tr>
<tr>
<td>النسخة تملك بنية الصنف</td>
<td></td>
</tr>
<tr>
<td>الصنف يعرّف البيانات والدوال المشتركة عبر جميع النسخ</td>
<td></td>
</tr>
</tbody>
</table>
<h2 id="slide-7-using-classes-to-build-other-classes-استخدام-الأصناف-لبناء-أصناف-أخرى"><bdi>Slide 7: <strong>using classes to build other classes </bdi>(استخدام الأصناف لبناء أصناف أخرى)</strong></h2>
<ul>
<li>مثال: استخدم <code>Coordinate</code> لبناء <code>Circle</code> (دوائر)</li>
<li>سيستخدم تنفيذنا سمتَي بيانات
<ul>
<li>كائن <code>Coordinate</code> يمثّل <strong>center (المركز)</strong></li>
<li>كائن <code>int</code> يمثّل <strong>radius (نصف القطر)</strong></li>
</ul>
</li>
</ul>
<pre><code class="language-text">Center coordinate
radius
</code></pre>
<h2 id="slide-8-definition-and-instances-صنف-circle-التعريف-والنسخ"><bdi>Slide 8: <strong>definition and instances </bdi>(صنف <code>Circle</code>: التعريف والنسخ)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Circle</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, center, radius</span>):
        <span class="hljs-variable language_">self</span>.center = center
        <span class="hljs-variable language_">self</span>.radius = radius

center = Coordinate(<span class="hljs-number">2</span>, <span class="hljs-number">2</span>)
my_circle = Circle(center, <span class="hljs-number">2</span>)
</code></pre>
<h2 id="slide-9-you-try-it-جرب-بنفسك"><bdi>Slide 9: <strong>you try it </bdi>(جرّب بنفسك)</strong></h2>
<ul>
<li>أضِف شيفرةً داخل دالة <code>init</code> تتحقّق من أنّ نوع <code>center</code> هو كائن <code>Coordinate</code> وأنّ نوع <code>radius</code> هو <code>int</code>. إن لم يكن أيٌّ منهما من هذين النوعين، <strong>raise (ارفع)</strong> خطأ <code>ValueError</code>.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, center, radius</span>):
    <span class="hljs-variable language_">self</span>.center = center
    <span class="hljs-variable language_">self</span>.radius = radius
</code></pre>
<h2 id="slide-10-definition-and-instances-صنف-circle-التعريف-والنسخ"><bdi>Slide 10: <strong>definition and instances </bdi>(صنف <code>Circle</code>: التعريف والنسخ)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Circle</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, center, radius</span>):
        <span class="hljs-variable language_">self</span>.center = center
        <span class="hljs-variable language_">self</span>.radius = radius

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">is_inside</span>(<span class="hljs-params">self, point</span>):
        <span class="hljs-string">&quot;&quot;&quot; Returns True if point is in self, False otherwise &quot;&quot;&quot;</span>
        <span class="hljs-keyword">return</span> point.distance(<span class="hljs-variable language_">self</span>.center) &lt; <span class="hljs-variable language_">self</span>.radius

center = Coordinate(<span class="hljs-number">2</span>, <span class="hljs-number">2</span>)
my_circle = Circle(center, <span class="hljs-number">2</span>)
p = Coordinate(<span class="hljs-number">1</span>,<span class="hljs-number">1</span>)
<span class="hljs-built_in">print</span>(my_circle.is_inside(p))
</code></pre>
<h2 id="slide-11-you-try-it-جرب-بنفسك"><bdi>Slide 11: <strong>you try it </bdi>(جرّب بنفسك)</strong></h2>
<ul>
<li>هل الدالتان التاليتان في صنف <code>Circle</code> متكافئتان وظيفيًا؟</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Circle</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, center, radius</span>):
        <span class="hljs-variable language_">self</span>.center = center
        <span class="hljs-variable language_">self</span>.radius = radius

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">is_inside1</span>(<span class="hljs-params">self, point</span>):
        <span class="hljs-keyword">return</span> point.distance(<span class="hljs-variable language_">self</span>.center) &lt; <span class="hljs-variable language_">self</span>.radius

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">is_inside2</span>(<span class="hljs-params">self, point</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.center.distance(point) &lt; <span class="hljs-variable language_">self</span>.radius
</code></pre>
<h2 id="slide-12-example-fractions-مثال-الكسور"><bdi>Slide 12: <strong>example: fractions </bdi>(مثال: الكسور)</strong></h2>
<ul>
<li>أنشئ نوعًا جديدًا يمثّل عددًا ككسر</li>
<li>التمثيل الداخلي هو عددان صحيحان
<ul>
<li><strong>numerator (البسط)</strong></li>
<li><strong>denominator (المقام)</strong></li>
</ul>
</li>
<li>الواجهة، أي الدوال، أي كيفية التفاعل مع كائنات <code>Fraction</code>
<ul>
<li>الجمع، الطرح</li>
<li><strong>invert (عكس الكسر)</strong></li>
</ul>
</li>
<li>لنكتبها معًا!</li>
</ul>
<h2 id="slide-13-need-to-create-instances-نحتاج-إلى-إنشاء-نسخ"><bdi>Slide 13: <strong>need to create instances </bdi>(نحتاج إلى إنشاء نسخ)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">SimpleFraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, n, d</span>):
        <span class="hljs-variable language_">self</span>.num = n
        <span class="hljs-variable language_">self</span>.denom = d
</code></pre>
<h2 id="slide-14-multiply-fractions-ضرب-الكسور"><bdi>Slide 14: <strong>multiply fractions </bdi>(ضرب الكسور)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">SimpleFraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, n, d</span>):
        <span class="hljs-variable language_">self</span>.num = n
        <span class="hljs-variable language_">self</span>.denom = d

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">times</span>(<span class="hljs-params">self, oth</span>):
        top = <span class="hljs-variable language_">self</span>.num*oth.num
        bottom = <span class="hljs-variable language_">self</span>.denom*oth.denom
        <span class="hljs-keyword">return</span> top/bottom
</code></pre>
<h2 id="slide-15-add-fractions-جمع-الكسور"><bdi>Slide 15: <strong>add fractions </bdi>(جمع الكسور)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">SimpleFraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, n, d</span>):
        <span class="hljs-variable language_">self</span>.num = n
        …………
        <span class="hljs-variable language_">self</span>.denom = d

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">plus</span>(<span class="hljs-params">self, oth</span>):
        top = <span class="hljs-variable language_">self</span>.num*oth.denom + <span class="hljs-variable language_">self</span>.denom*oth.num
        bottom = <span class="hljs-variable language_">self</span>.denom*oth.denom
        <span class="hljs-keyword">return</span> top/bottom
</code></pre>
<h2 id="slide-16-lets-try-it-out-لنجربها"><bdi>Slide 16: <strong>let’s try it out </bdi>(لنجرّبها)</strong></h2>
<pre><code class="language-python">f1 = SimpleFraction(<span class="hljs-number">3</span>, <span class="hljs-number">4</span>)
f2 = SimpleFraction(<span class="hljs-number">1</span>, <span class="hljs-number">4</span>)
<span class="hljs-built_in">print</span>(f1.num)
<span class="hljs-built_in">print</span>(f1.denom)
<span class="hljs-built_in">print</span>(f1.plus(f2))
<span class="hljs-built_in">print</span>(f1.times(f2))
</code></pre>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>f1.num</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td><code>f1.denom</code></td>
<td><code>4</code></td>
</tr>
<tr>
<td><code>f1.plus(f2)</code></td>
<td><code>1.0</code></td>
</tr>
<tr>
<td><code>f1.times(f2)</code></td>
<td><code>0.1875</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-17-you-try-it-جرب-بنفسك"><bdi>Slide 17: <strong>you try it </bdi>(جرّب بنفسك)</strong></h2>
<ul>
<li>أضِف دالتين تعكسان كائن الكسر وفق المواصفات التالية:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">SimpleFraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-string">&quot;&quot;&quot; A number represented as a fraction &quot;&quot;&quot;</span>
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, num, denom</span>):
        <span class="hljs-variable language_">self</span>.num = num
        <span class="hljs-variable language_">self</span>.denom = denom

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">get_inverse</span>(<span class="hljs-params">self</span>):
        <span class="hljs-string">&quot;&quot;&quot; Returns a float representing 1/self &quot;&quot;&quot;</span>
        <span class="hljs-keyword">pass</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">invert</span>(<span class="hljs-params">self</span>):
        <span class="hljs-string">&quot;&quot;&quot; Sets self&#x27;s num to denom and vice versa.
        Returns None. &quot;&quot;&quot;</span>
        <span class="hljs-keyword">pass</span>

<span class="hljs-comment"># Example:</span>
f1 = SimpleFraction(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
<span class="hljs-built_in">print</span>(f1.get_inverse())
f1.invert()
<span class="hljs-built_in">print</span>(f1.num, f1.denom)

<span class="hljs-comment"># prints 1.33333333 (note this one returns value)</span>
<span class="hljs-comment"># prints 4 3</span>
</code></pre>
<ul>
<li>الأولى تُعيد قيمة، والثانية تعمل على سمات البيانات داخليًا دون <code>return</code>.</li>
</ul>
<h2 id="slide-18-lets-try-it-out-with-more-things-لنجربها-مع-أشياء-أخرى"><bdi>Slide 18: <strong>let’s try it out with more things </bdi>(لنجرّبها مع أشياء أخرى)</strong></h2>
<pre><code class="language-python">f1 = SimpleFraction(<span class="hljs-number">3</span>, <span class="hljs-number">4</span>)
f2 = SimpleFraction(<span class="hljs-number">1</span>, <span class="hljs-number">4</span>)
<span class="hljs-built_in">print</span>(f1.num)
<span class="hljs-built_in">print</span>(f1.denom)
<span class="hljs-built_in">print</span>(f1.plus(f2))
<span class="hljs-built_in">print</span>(f1.times(f2))
<span class="hljs-built_in">print</span>(f1)
<span class="hljs-built_in">print</span>(f1 * f2)
</code></pre>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>f1.num</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td><code>f1.denom</code></td>
<td><code>4</code></td>
</tr>
<tr>
<td><code>f1.plus(f2)</code></td>
<td><code>1.0</code></td>
</tr>
<tr>
<td><code>f1.times(f2)</code></td>
<td><code>0.1875</code></td>
</tr>
<tr>
<td><code>print(f1)</code></td>
<td><code>&lt;__main__.SimpleFraction object at 0x00000234A8C41DF0&gt;</code></td>
</tr>
<tr>
<td><code>print(f1 * f2)</code></td>
<td><code>Error!</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-19-special-operators-implemented-with-dunder-methods-معاملات-خاصة-ننفذها-بدوال-dunder"><bdi>Slide 19: <strong>special operators implemented with dunder methods </bdi>(معاملات خاصة نُنفَّذها بدوال «dunder»)</strong></h2>
<ul>
<li>رموز مثل <code>+</code>، <code>-</code>، <code>==</code>، <code>&lt;</code>، <code>&gt;</code>، <code>len()</code>، <code>print</code> وغيرها الكثير هي <strong>shorthand notations (ترميزات مختصرة)</strong></li>
<li>في الكواليس، تُستبدل هذه بدالة!</li>
</ul>
<p><a href="https://docs.python.org/3/reference/datamodel.html#basic-customization">https://docs.python.org/3/reference/datamodel.html#basic-customization</a></p>
<ul>
<li>يمكنك تجاوز هذه العمليات لتعمل مع صنفك</li>
</ul>
<h2 id="slide-20-special-operators-implemented-with-dunder-methods">Slide 20: <strong>special operators implemented with dunder methods</strong></h2>
<ul>
<li>عرِّفها بشرطة سفلية مزدوجة قبل الاسم و/أو بعده</li>
</ul>
<table>
<thead>
<tr>
<th>الدالة</th>
<th>المعامل المكافئ</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>__add__(self, other)</code></td>
<td><code>self + other</code></td>
</tr>
<tr>
<td><code>__sub__(self, other)</code></td>
<td><code>self - other</code></td>
</tr>
<tr>
<td><code>__mul__(self, other)</code></td>
<td><code>self * other</code></td>
</tr>
<tr>
<td><code>__truediv__(self, other)</code></td>
<td><code>self / other</code></td>
</tr>
<tr>
<td><code>__eq__(self, other)</code></td>
<td><code>self == other</code></td>
</tr>
<tr>
<td><code>__lt__(self, other)</code></td>
<td><code>self &lt; other</code></td>
</tr>
<tr>
<td><code>__len__(self)</code></td>
<td><code>len(self)</code></td>
</tr>
<tr>
<td><code>__str__(self)</code></td>
<td><code>print(self)</code></td>
</tr>
<tr>
<td><code>__float__(self)</code></td>
<td><code>float(self)</code> أي <strong>cast (التحويل)</strong></td>
</tr>
<tr>
<td><code>__pow__</code></td>
<td><code>self**other</code></td>
</tr>
<tr>
<td>وغيرها</td>
<td>…</td>
</tr>
</tbody>
</table>
<h2 id="slide-21-printing-our-own-data-types-طباعة-أنواع-البيانات-الخاصة-بنا"><bdi>Slide 21: <strong>printing our own data types </bdi>(طباعة أنواع البيانات الخاصة بنا)</strong></h2>
<p>فاصل: كيف نتحكّم في تمثيل كائناتنا عند الطباعة؟</p>
<h2 id="slide-22-print-representation-of-an-object-اطبع-تمثيل-الكائن"><bdi>Slide 22: <strong>print representation of an object </bdi>(اطبع تمثيل الكائن)</strong></h2>
<pre><code class="language-text">&gt;&gt;&gt; c = Coordinate(3,4)
&gt;&gt;&gt; print(c)
&lt;__main__.Coordinate object at 0x7fa918510488&gt;
</code></pre>
<ul>
<li>تمثيل الطباعة الافتراضي غير مفيد</li>
<li>عرّف دالة <code>__str__</code> لصنفك</li>
<li>تستدعي Python دالة <code>__str__</code> عند استخدامها مع <code>print</code> على كائن صنفك</li>
<li><strong>أنت تقرّر ماذا تفعل!</strong> لنقل إنّنا عندما نطبع كائن <code>Coordinate</code> نريد أن نُظهر</li>
</ul>
<pre><code class="language-text">&gt;&gt;&gt; print(c)
&lt;3,4&gt;
</code></pre>
<h2 id="slide-23-defining-your-own-print-method-عرف-دالة-الطباعة-الخاصة-بك"><bdi>Slide 23: <strong>defining your own print method </bdi>(عرّف دالة الطباعة الخاصة بك)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, xval, yval</span>):
        <span class="hljs-variable language_">self</span>.x = xval
        <span class="hljs-variable language_">self</span>.y = yval

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">distance</span>(<span class="hljs-params">self, other</span>):
        x_diff_sq = (<span class="hljs-variable language_">self</span>.x-other.x)**<span class="hljs-number">2</span>
        y_diff_sq = (<span class="hljs-variable language_">self</span>.y-other.y)**<span class="hljs-number">2</span>
        <span class="hljs-keyword">return</span> (x_diff_sq + y_diff_sq)**<span class="hljs-number">0.5</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;&lt;&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.x)+<span class="hljs-string">&quot;,&quot;</span>+<span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.y)+<span class="hljs-string">&quot;&gt;&quot;</span>
</code></pre>
<h2 id="slide-24-wrapping-your-head-around-types-and-classes-لنسمي-الأمر-أن-نفهم-الأنواع-والأصناف"><bdi>Slide 24: <strong>wrapping your head around types and classes </bdi>(لنسمي الأمر أن نفهم الأنواع والأصناف)</strong></h2>
<ul>
<li>يمكنك سؤال Python عن نوع نسخة كائن</li>
</ul>
<pre><code class="language-text">&gt;&gt;&gt; c = Coordinate(3,4)
&gt;&gt;&gt; print(c)
&lt;3,4&gt;
&gt;&gt;&gt; print(type(c))
&lt;class __main__.Coordinate&gt;
</code></pre>
<ul>
<li>هذا منطقيّ، لأنّ</li>
</ul>
<pre><code class="language-text">&gt;&gt;&gt; print(Coordinate)
&lt;class __main__.Coordinate&gt;
&gt;&gt;&gt; print(type(Coordinate))
&lt;type &#x27;type&#x27;&gt;
</code></pre>
<ul>
<li>استخدم <code>isinstance()</code> للتحقّق ممّا إذا كان كائن ما هو <code>Coordinate</code></li>
</ul>
<pre><code class="language-text">&gt;&gt;&gt; print(isinstance(c, Coordinate))
True
</code></pre>
<h2 id="slide-25-example-fractions-with-dunder-methods-مثال-الكسور-بدوال-dunder"><bdi>Slide 25: <strong>example: fractions with dunder methods </bdi>(مثال: الكسور بدوال «dunder»)</strong></h2>
<ul>
<li>أنشئ نوعًا جديدًا يمثّل عددًا ككسر</li>
<li>التمثيل الداخلي هو عددان صحيحان
<ul>
<li>البسط (numerator)</li>
<li>المقام (denominator)</li>
</ul>
</li>
<li>الواجهة، أي الدوال، أي كيفية التفاعل مع كائنات <code>Fraction</code>
<ul>
<li>الجمع، الطرح، الضرب، القسمة، للعمل مع <code>+</code>، <code>-</code>، <code>*</code>، <code>/</code></li>
<li>طباعة التمثيل، والتحويل إلى <code>float</code></li>
<li>عكس الكسر</li>
</ul>
</li>
<li>لنكتبها معًا!</li>
</ul>
<h2 id="slide-26-create-amp-print-instances-إنشاء-النسخ-والطباعة"><bdi>Slide 26: <strong>create &amp; print instances </bdi>(إنشاء النسخ والطباعة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Fraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, n, d</span>):
        <span class="hljs-variable language_">self</span>.num = n
        <span class="hljs-variable language_">self</span>.denom = d

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.num) + <span class="hljs-string">&quot;/&quot;</span> + <span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.denom)
</code></pre>
<h2 id="slide-27-lets-try-it-out-لنجربها"><bdi>Slide 27: <strong>let’s try it out </bdi>(لنجرّبها)</strong></h2>
<pre><code class="language-python">f1 = Fraction(<span class="hljs-number">3</span>, <span class="hljs-number">4</span>)
f2 = Fraction(<span class="hljs-number">1</span>, <span class="hljs-number">4</span>)
f3 = Fraction(<span class="hljs-number">5</span>, <span class="hljs-number">1</span>)
<span class="hljs-built_in">print</span>(f1)
<span class="hljs-built_in">print</span>(f2)
<span class="hljs-built_in">print</span>(f3)
</code></pre>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>print(f1)</code></td>
<td><code>3/4</code></td>
</tr>
<tr>
<td><code>print(f2)</code></td>
<td><code>1/4</code></td>
</tr>
<tr>
<td><code>print(f3)</code></td>
<td><code>5/1</code></td>
</tr>
</tbody>
</table>
<p>حسنًا، لكنه يبدو غريبًا!</p>
<h2 id="slide-28-you-try-it-جرب-بنفسك"><bdi>Slide 28: <strong>you try it </bdi>(جرّب بنفسك)</strong></h2>
<ul>
<li>عدّل دالة <code>str</code> لتمثّل <code>Fraction</code> كبسط فقط عندما يكون المقام 1. وإلا فإنّ تمثيله هو البسط ثم <code>/</code> ثم المقام.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Fraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, num, denom</span>):
        <span class="hljs-variable language_">self</span>.num = num
        <span class="hljs-variable language_">self</span>.denom = denom

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__str__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.num) + <span class="hljs-string">&quot;/&quot;</span> + <span class="hljs-built_in">str</span>(<span class="hljs-variable language_">self</span>.denom)

<span class="hljs-comment"># Example:</span>
a = Fraction(<span class="hljs-number">1</span>,<span class="hljs-number">4</span>)
b = Fraction(<span class="hljs-number">3</span>,<span class="hljs-number">1</span>)
<span class="hljs-built_in">print</span>(a)
<span class="hljs-comment"># prints 1/4</span>
<span class="hljs-built_in">print</span>(b)
<span class="hljs-comment"># prints 3</span>
</code></pre>
<h2 id="slide-29-implementing-and-float-تنفيذ-المعاملات-الحسابية"><bdi>Slide 29: <strong>implementing <code>+ - * /</code> and <code>float()</code> </bdi>(تنفيذ المعاملات الحسابية)</strong></h2>
<p>فاصل: ننتقل الآن من الطباعة إلى العمليات الحسابية على الكسور.</p>
<h2 id="slide-30-comparing-method-vs-dunder-method-مقارنة-بين-الدالة-العادية-ودالة-dunder"><bdi>Slide 30: <strong>comparing method vs. dunder method </bdi>(مقارنة بين الدالة العادية ودالة «dunder»)</strong></h2>
<table>
<thead>
<tr>
<th><code>SimpleFraction</code></th>
<th><code>Fraction</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def times(self, oth):</code></td>
<td><code>def __mul__(self, other):</code></td>
</tr>
<tr>
<td><code>top = self.num*oth.num</code></td>
<td><code>top = self.num*other.num</code></td>
</tr>
<tr>
<td><code>bottom = self.denom*oth.denom</code></td>
<td><code>bottom = self.denom*other.denom</code></td>
</tr>
<tr>
<td><code>return top/bottom</code></td>
<td><code>return Fraction(top, bottom)</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-31-lets-try-it-out-لنجربها"><bdi>Slide 31: <strong>lets try it out </bdi>(لنجرّبها)</strong></h2>
<pre><code class="language-python">a = Fraction(<span class="hljs-number">1</span>,<span class="hljs-number">4</span>)
b = Fraction(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
c = a * b
<span class="hljs-built_in">print</span>(a)
<span class="hljs-built_in">print</span>(c)
</code></pre>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>print(a)</code></td>
<td><code>1/4</code></td>
</tr>
<tr>
<td><code>print(c)</code></td>
<td><code>3/16</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-32-classes-can-hide-details-الأصناف-تستطيع-إخفاء-التفاصيل"><bdi>Slide 32: <strong>classes can hide details </bdi>(الأصناف تستطيع إخفاء التفاصيل)</strong></h2>
<p>هذه الثلاثة متكافئة تمامًا:</p>
<pre><code class="language-python"><span class="hljs-built_in">print</span>(a * b)
<span class="hljs-built_in">print</span>(a.__mul__(b))
<span class="hljs-built_in">print</span>(Fraction.__mul__(a, b))
</code></pre>
<ul>
<li>كل عملية في Python تعود في النهاية إلى استدعاء دالة</li>
<li>النسخة الأولى تجعل العملية واضحة دون أن نهتمّ بالتفاصيل الداخلية!</li>
<li><strong>abstraction (التجريد)</strong> في العمل**</li>
</ul>
<h2 id="slide-33-big-idea-الفكرة-الكبرى"><bdi>Slide 33: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<ul>
<li>العمليات الخاصة التي كنا نستخدمها ليست سوى دوال في الكواليس.</li>
<li>أشياء مثل:
<ul>
<li><code>print</code>، <code>len</code></li>
<li><code>+</code>، <code>*</code>، <code>-</code>، <code>/</code>، <code>&lt;</code>، <code>&gt;</code>، <code>&lt;=</code>، <code>&gt;=</code>، <code>==</code>، <code>!=</code></li>
<li><code>[]</code></li>
<li>وغيرها كثير!</li>
</ul>
</li>
</ul>
<h2 id="slide-34-can-keep-both-options-by-adding-a-method-to-cast-to-a-float-يمكننا-الإبقاء-على-الخيارين-بإضافة-دالة-للتحويل-إلى-float"><bdi>Slide 34: <strong>can keep both options by adding a method to cast to a float </bdi>(يمكننا الإبقاء على الخيارين بإضافة دالة للتحويل إلى <code>float</code>)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Fraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, n, d</span>):
        <span class="hljs-variable language_">self</span>.num = n
        …………
        <span class="hljs-variable language_">self</span>.denom = d

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__float__</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.num/<span class="hljs-variable language_">self</span>.denom

c = a * b
<span class="hljs-built_in">print</span>(c)
<span class="hljs-built_in">print</span>(<span class="hljs-built_in">float</span>(c))
</code></pre>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>print(c)</code></td>
<td><code>3/16</code></td>
</tr>
<tr>
<td>\`print(float(c))</td>
<td><code>0.1875</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-35-lets-try-it-out-some-more-لنجربها-أكثر"><bdi>Slide 35: <strong>lets try it out some more </bdi>(لنجرّبها أكثر)</strong></h2>
<pre><code class="language-python">a = Fraction(<span class="hljs-number">1</span>,<span class="hljs-number">4</span>)
b = Fraction(<span class="hljs-number">2</span>,<span class="hljs-number">3</span>)
c = a * b
<span class="hljs-built_in">print</span>(c)
</code></pre>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>print(c)</code></td>
<td><code>2/12</code></td>
</tr>
</tbody>
</table>
<ul>
<li>ليس تمامًا ما قد نتوقّعه! <strong>not reduced (الكسر لم يُبسَّط)</strong>.</li>
<li>هل يمكننا إصلاح ذلك؟</li>
</ul>
<h2 id="slide-36-add-a-method-أضف-دالة"><bdi>Slide 36: <strong>add a method </bdi>(أضِف دالة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Fraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    …………
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">reduce</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">def</span> <span class="hljs-title function_">gcd</span>(<span class="hljs-params">n, d</span>):
            <span class="hljs-keyword">while</span> d != <span class="hljs-number">0</span>:
                (d, n) = (n%d, d)
            <span class="hljs-keyword">return</span> n

        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.denom == <span class="hljs-number">0</span>:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">None</span>
        <span class="hljs-keyword">elif</span> <span class="hljs-variable language_">self</span>.denom == <span class="hljs-number">1</span>:
            <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.num
        <span class="hljs-keyword">else</span>:
            greatest_common_divisor = gcd(<span class="hljs-variable language_">self</span>.num, <span class="hljs-variable language_">self</span>.denom)
            top = <span class="hljs-built_in">int</span>(<span class="hljs-variable language_">self</span>.num/greatest_common_divisor)
            bottom = <span class="hljs-built_in">int</span>(<span class="hljs-variable language_">self</span>.denom/greatest_common_divisor)
            <span class="hljs-keyword">return</span> Fraction(top, bottom)

c = a*b
<span class="hljs-built_in">print</span>(c)
<span class="hljs-built_in">print</span>(c.reduce())
</code></pre>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>print(c)</code></td>
<td><code>2/12</code></td>
</tr>
<tr>
<td><code>print(c.reduce())</code></td>
<td><code>1/6</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-37-we-have-some-improvements-to-make-لدينا-بعض-التحسينات-المطلوبة"><bdi>Slide 37: <strong>we have some improvements to make </bdi>(لدينا بعض التحسينات المطلوبة)</strong></h2>
<p>نفس دالة <code>reduce</code> أعلاه، لكنّها تحتوي على ملاحظة واحدة لم تُستكمل في الشريحة:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Fraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    …………
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">reduce</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">def</span> <span class="hljs-title function_">gcd</span>(<span class="hljs-params">n, d</span>):
            <span class="hljs-keyword">while</span> d != <span class="hljs-number">0</span>:
                (d, n) = (n%d, d)
            <span class="hljs-keyword">return</span> n

        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.denom == <span class="hljs-number">0</span>:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">None</span>
        <span class="hljs-keyword">elif</span> <span class="hljs-variable language_">self</span>.denom == <span class="hljs-number">1</span>:
            s
            <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.num
        <span class="hljs-keyword">else</span>:
            greatest_common_divisor = gcd(<span class="hljs-variable language_">self</span>.num, <span class="hljs-variable language_">self</span>.denom)
            top = <span class="hljs-built_in">int</span>(<span class="hljs-variable language_">self</span>.num/greatest_common_divisor)
            bottom = <span class="hljs-built_in">int</span>(<span class="hljs-variable language_">self</span>.denom/greatest_common_divisor)
            <span class="hljs-keyword">return</span> Fraction(top, bottom)
</code></pre>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> يظهر في الشريحة سطر مبتور <code>s</code> فوق <code>return self.num</code> في فرع <code>self.denom == 1</code>. لم يُخمَّن مضمونه، ونُصَّ على ما يظهر في النص المستخرَج فقط.</p>
</blockquote>
<h2 id="slide-38-check-the-types-theyre-different-تحقق-من-الأنواع-فهي-مختلفة"><bdi>Slide 38: <strong>check the types, they’re different </bdi>(تحقّق من الأنواع، فهي مختلفة)</strong></h2>
<pre><code class="language-python">a = Fraction(<span class="hljs-number">4</span>,<span class="hljs-number">1</span>)
b = Fraction(<span class="hljs-number">3</span>,<span class="hljs-number">9</span>)
ar = a.reduce()
br = b.reduce()
<span class="hljs-built_in">print</span>(ar, <span class="hljs-built_in">type</span>(ar))
<span class="hljs-built_in">print</span>(br, <span class="hljs-built_in">type</span>(br))
c = ar * br
</code></pre>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>print(ar, type(ar))</code></td>
<td><code>4 &lt;class 'int'&gt;</code></td>
</tr>
<tr>
<td><code>print(br, type(br))</code></td>
<td><code>1/3 &lt;class '__main__.Fraction'&gt;</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-39-you-try-it-جرب-بنفسك"><bdi>Slide 39: <strong>you try it </bdi>(جرّب بنفسك)</strong></h2>
<ul>
<li>عدّل الشيفرة لتُعيد كائن <code>Fraction</code> عندما يكون المقام 1</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Fraction</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">reduce</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">def</span> <span class="hljs-title function_">gcd</span>(<span class="hljs-params">n, d</span>):
            <span class="hljs-keyword">while</span> d != <span class="hljs-number">0</span>:
                (d, n) = (n%d, d)
            <span class="hljs-keyword">return</span> n

        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.denom == <span class="hljs-number">0</span>:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">None</span>
        <span class="hljs-keyword">elif</span> <span class="hljs-variable language_">self</span>.denom == <span class="hljs-number">1</span>:
            <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.num
        <span class="hljs-keyword">else</span>:
            greatest_common_divisor = gcd(<span class="hljs-variable language_">self</span>.num, <span class="hljs-variable language_">self</span>.denom)
            top = <span class="hljs-built_in">int</span>(<span class="hljs-variable language_">self</span>.num/greatest_common_divisor)
            bottom = <span class="hljs-built_in">int</span>(<span class="hljs-variable language_">self</span>.denom/greatest_common_divisor)
            <span class="hljs-keyword">return</span> Fraction(top, bottom)

<span class="hljs-comment"># Example:</span>
f1 = Fraction(<span class="hljs-number">5</span>,<span class="hljs-number">1</span>)
<span class="hljs-built_in">print</span>(f1.reduce())

<span class="hljs-comment"># prints 5/1</span>
<span class="hljs-comment"># not 5</span>
</code></pre>
<h2 id="slide-40-why-oop-and-bundling-the-data-in-this-way-لماذا-البرمجة-الكينونية-وتجميع-البيانات-بهذه-الطريقة"><bdi>Slide 40: <strong>why oop and bundling the data in this way? </bdi>(لماذا البرمجة الكينونية وتجميع البيانات بهذه الطريقة؟)</strong></h2>
<ul>
<li>الشيفرة منظّمة و<strong>modular (قابلة للتقسيم إلى وحدات)</strong></li>
<li>الشيفرة سهلة الصيانة</li>
<li>من السهل البناء على الكائنات للحصول على كائنات أكثر تعقيدًا</li>
<li><strong>decomposition (التفكيك)</strong> والتجريد (abstraction) في العمل مع أصناف Python**</li>
<li>تجميع البيانات والسلوكيات يعني أنّك تستطيع استخدام الكائنات باتّساق</li>
<li>دوال «dunder» مُجرَّدة خلف عمليات مشتركة، لكنّها دوال في الكواليس!</li>
</ul>
<h2 id="slide-41-mit-opencourseware">Slide 41: <strong>MIT OpenCourseWare</strong></h2>
<ul>
<li><a href="https://ocw.mit.edu">https://ocw.mit.edu</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022</li>
<li>للاستعلام عن كيفية الاستشهاد بهذه المواد أو شروط الاستخدام، راجع: <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a></li>
</ul>
`,i={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:l,html:d};export{s as book,n as chapter,a as chapterTitle,i as default,l as headings,d as html,e as slug,t as title};
