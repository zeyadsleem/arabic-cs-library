const n="mit-6100l",e="lecture-17",s="المحاضرة 17: الأصناف في بايثون (Python Classes)",l="notes",i="المحاضرة 17: الأصناف في Python (Python Classes)",t=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-python-classes-عنوان-المحاضرة",text:"Slide 1: python classes (عنوان المحاضرة)"},{depth:2,id:"slide-2-objects-الكائنات",text:"Slide 2: objects (الكائنات)"},{depth:2,id:"slide-3-object-oriented-programming-البرمجة-كائنية-التوجه-oop",text:"Slide 3: object oriented programming (البرمجة كائنية التوجه) — OOP"},{depth:2,id:"slide-4-what-are-objects-ما-هي-الكائنات",text:"Slide 4: what are objects? (ما هي الكائنات؟)"},{depth:2,id:"slide-5-example-a-list-like-1234-مثال",text:"Slide 5: example: a list like [1,2,3,4] (مثال)"},{depth:2,id:"slide-6-real-life-examples-أمثلة-من-الحياة-الواقعية",text:"Slide 6: real-life examples (أمثلة من الحياة الواقعية)"},{depth:2,id:"slide-7-advantages-of-oop-مزايا-البرمجة-كائنية-التوجه",text:"Slide 7: advantages of oop (مزايا البرمجة كائنية التوجه)"},{depth:2,id:"slide-8-big-idea-الفكرة-الكبرى",text:"Slide 8: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-9-creating-and-using-your-own-types-with-classes-إنشاء-أنواعك-الخاصة-واستخدامها-بالأصناف",text:"Slide 9: creating and using your own types with classes (إنشاء أنواعك الخاصة واستخدامها بالأصناف)"},{depth:2,id:"slide-10-a-parallel-with-functions-تناظر-مع-الدوال",text:"Slide 10: a parallel with functions (تناظر مع الدوال)"},{depth:2,id:"slide-11-coordinate-type-design-decisions-قرارات-تصميم-نوع-الإحداثيات",text:"Slide 11: coordinate type design decisions (قرارات تصميم نوع الإحداثيات)"},{depth:2,id:"slide-12-define-your-own-types-عرف-أنواعك-الخاصة",text:"Slide 12: define your own types (عرّف أنواعك الخاصة)"},{depth:2,id:"slide-13-what-are-attributes-ما-هي-السمات",text:"Slide 13: what are attributes? (ما هي السمات؟)"},{depth:2,id:"slide-14-defining-how-to-create-an-instance-of-a-class-تعريف-كيفية-إنشاء-نسخة-من-صنف",text:"Slide 14: defining how to create an instance of a class (تعريف كيفية إنشاء نسخة من صنف)"},{depth:2,id:"slide-15-what-is-self-room-example-ما-هي-self-مثال-الغرفة",text:"Slide 15: what is self? room example (ما هي self؟ مثال الغرفة)"},{depth:2,id:"slide-16-big-idea-الفكرة-الكبرى",text:"Slide 16: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-17-actually-creating-an-instance-of-a-class-إنشاء-نسخة-من-صنف-فعليا",text:"Slide 17: actually creating an instance of a class (إنشاء نسخة من صنف فعليًا)"},{depth:2,id:"slide-18-visualizing-instances-تمثيل-النسخ",text:"Slide 18: visualizing instances (تمثيل النسخ)"},{depth:2,id:"slide-19-visualizing-instances-in-memory-تمثيل-النسخ-في-الذاكرة",text:"Slide 19: visualizing instances: in memory (تمثيل النسخ: في الذاكرة)"},{depth:2,id:"slide-20-visualizing-instances-draw-it-تمثيل-النسخ-ارسمها",text:"Slide 20: visualizing instances: draw it (تمثيل النسخ: ارسمها)"},{depth:2,id:"slide-21-what-is-a-method-ما-هي-الدالة",text:"Slide 21: what is a method? (ما هي الدالة؟)"},{depth:2,id:"slide-22-define-a-method-for-the-coordinate-class-عرف-دالة-لصنف-coordinate",text:"Slide 22: define a method for the coordinate class (عرّف دالة لصنف Coordinate)"},{depth:2,id:"slide-23-how-to-call-a-method-كيف-تستدعى-الدالة",text:"Slide 23: how to call a method? (كيف تُستدعى الدالة؟)"},{depth:2,id:"slide-24-how-to-use-a-method-كيف-تستخدم-دالة",text:"Slide 24: how to use a method (كيف تستخدم دالة)"},{depth:2,id:"slide-25-visualizing-invocation-تمثيل-الاستدعاء",text:"Slide 25: visualizing invocation (تمثيل الاستدعاء)"},{depth:2,id:"slide-26-visualizing-invocation",text:"Slide 26: visualizing invocation"},{depth:2,id:"slide-27-how-to-use-a-method-طريقة-استخدام-الدالة",text:"Slide 27: how to use a method (طريقة استخدام الدالة)"},{depth:2,id:"slide-28-big-idea-الفكرة-الكبرى",text:"Slide 28: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-29-the-power-of-oop-قوة-البرمجة-كائنية-التوجه",text:"Slide 29: the power of oop (قوة البرمجة كائنية التوجه)"},{depth:2,id:"slide-30-mit-opencourseware",text:"Slide 30: MIT OpenCourseWare"}],o=`<h1><bdi>Python classes </bdi>(الأصناف في Python)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:</p>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة الرسمية على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-17-python-classes/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-17-python-classes/</a></li>
<li>الشرائح (ملف PDF): <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17_pdf/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17_pdf/</a> — والملف المباشر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec17.pdf">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec17.pdf</a></li>
<li>ملفات الشيفرة للتمرين: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17_code_py/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17_code_py/</a></li>
<li><strong>Transcript (النص الكامل)</strong> للمحاضرة على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec17/</a></li>
<li>رخصة CC BY-NC-SA 4.0: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">https://creativecommons.org/licenses/by-nc-sa/4.0/</a></li>
<li>شروط الاستخدام في MIT OCW: <a href="https://ocw.mit.edu/terms/">https://ocw.mit.edu/terms/</a></li>
</ul>
<p><strong>منهج الترجمة:</strong> عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (30 شريحة). المواضع التي يعرض فيها النص المستخرَج قائمة بيانات على يسار الشريحة نُقلت إلى جداول أو إلى صيغة <code>code</code>، والرسوم التخطيطية للذاكرة نُقلت إلى جداول. الشيفرة تُركت بالإنجليزية كما هي. الأشكال لم تُضمَّن، وحيث توجد صورة غير مشمولة بالرخصة أُشير إلى ذلك صراحةً.</p>
<h2 id="slide-1-python-classes-عنوان-المحاضرة"><bdi>Slide 1: <strong>python classes </bdi>(عنوان المحاضرة)</strong></h2>
<ul>
<li>PYTHON CLASSES</li>
<li>(download slides and .py files to follow along)</li>
<li>6.100L Lecture 17 — Ana Bell</li>
</ul>
<h2 id="slide-2-objects-الكائنات"><bdi>Slide 2: <strong>objects </bdi>(الكائنات)</strong></h2>
<p>يدعم Python أنواعًا كثيرة مختلفة من البيانات:</p>
<pre><code class="language-text">1234
3.14159
&quot;Hello&quot;
[1, 5, 7, 11, 13]
{&quot;CA&quot;: &quot;California&quot;, &quot;MA&quot;: &quot;Massachusetts&quot;}
</code></pre>
<ul>
<li>كل واحد منها <strong>object (كائن)</strong>، وكل كائن له:
<ul>
<li><strong>internal data representation (تمثيل داخلي للبيانات)</strong> — <strong>primitive (أولي)</strong> <strong>composite (مركّب)</strong></li>
<li><strong>procedures (مجموعة من الإجراءات)</strong> للتفاعل مع الكائن</li>
</ul>
</li>
<li>الكائن هو <strong>instance (نسخة)</strong> من <strong>type (نوع)</strong>
<ul>
<li><code>1234</code> نسخة من <code>int</code></li>
<li><code>&quot;hello&quot;</code> نسخة من <code>str</code></li>
</ul>
</li>
</ul>
<h2 id="slide-3-object-oriented-programming-البرمجة-كائنية-التوجه-oop"><bdi>Slide 3: <strong>object oriented programming </bdi>(البرمجة كائنية التوجه)</strong> — OOP</h2>
<ul>
<li><strong>كل شيء في Python كائن</strong> (وله نوع)</li>
<li>يمكن إنشاء كائنات جديدة من نوع ما</li>
<li>يمكن التعامل مع الكائنات</li>
<li>يمكن إتلاف الكائنات
<ul>
<li>إمّا صراحةً باستخدام <code>del</code> أو بمجرد «نسيانها»</li>
</ul>
</li>
<li>سيستعيد نظام Python الكائنات المدمَّرة أو التي لا يمكن الوصول إليها — ويُسمّى ذلك <strong>garbage collection (جمع القمامة)</strong></li>
</ul>
<h2 id="slide-4-what-are-objects-ما-هي-الكائنات"><bdi>Slide 4: <strong>what are objects? </bdi>(ما هي الكائنات؟)</strong></h2>
<ul>
<li>الكائنات هي <strong>data abstraction (تجريد البيانات)</strong> يلتقط:
<ol>
<li><strong>تمثيلًا داخليًا</strong> — عبر <strong>data attributes (سمات بيانات)</strong></li>
<li><strong>interface (واجهة)</strong> للتفاعل مع الكائن — عبر <strong>methods (الدوال)</strong> (أي procedures/functions)</li>
</ol>
</li>
<li><strong>behaviors (يعرّف السلوك)</strong> لكن <strong>implementation (يُخفي التنفيذ)</strong></li>
</ul>
<h2 id="slide-5-example-a-list-like-1234-مثال"><bdi>Slide 5: <strong>example: a <code>list</code> like <code>[1,2,3,4]</code> </bdi>(مثال)</strong></h2>
<ul>
<li>
<p>(1) كيف تُمثَّل القوائم داخليًا؟</p>
<ul>
<li>لا يهمّنا الأمر كثيرًا بصفتنا مستخدمين (<strong>private representation (تمثيل خاص)</strong>)</li>
</ul>
</li>
<li>
<p>التمثيل الداخلي ينبغي أن يكون خاصًا</p>
</li>
<li>
<p>قد يُفسِد السلوك الصحيح إذا تعاملتَ مع التمثيل الداخلي مباشرةً</p>
</li>
<li>
<p>(2) كيف تتعامل مع القوائم وتُعِدّها؟</p>
<ul>
<li><code>L[i]</code>، <code>L[i:j]</code>، <code>+</code></li>
<li><code>len()</code>، <code>min()</code>، <code>max()</code>، <code>del(L[i])</code></li>
<li><code>L.append()</code>، <code>L.extend()</code>، <code>L.count()</code>، <code>L.index()</code>، <code>L.insert()</code>، <code>L.pop()</code>، <code>L.remove()</code>، <code>L.reverse()</code>، <code>L.sort()</code></li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> رُسم في الشريحة الأصلية تمثيلان محتملان للقائمة نفسها (<code>L = 1 -&gt; 2 -&gt; 3</code> و<code>L = 1 -&gt; 2 -&gt; 3 -&gt;</code>)، بغرض الإشارة إلى أنّ الشكل الداخلي لا يهمّ المستخدم. الأشكال غير قابلة للاسترجاع من طبقة النص، لذلك نُصَّ على المعنى ولم يُرسم شيء.</p>
</blockquote>
<h2 id="slide-6-real-life-examples-أمثلة-من-الحياة-الواقعية"><bdi>Slide 6: <strong>real-life examples </bdi>(أمثلة من الحياة الواقعية)</strong></h2>
<ul>
<li>
<p><strong>Elevator (المصعد)</strong>: صندوق يمكنه تغيير الطوابق</p>
<ul>
<li>يمثَّل بـ <code>length</code>، <code>width</code>، <code>height</code>، <code>max_capacity</code>، <code>current_floor</code></li>
<li>ينقل موقعه إلى طابق مختلف، ويضيف أشخاصًا، ويزيل أشخاصًا</li>
</ul>
</li>
<li>
<p><strong>Employee (الموظف)</strong>: شخص يعمل في شركة</p>
<ul>
<li>يمثَّل بـ <code>name</code>، <code>birth_date</code>، <code>salary</code></li>
<li>يمكنه تغيير اسمه أو راتبه</li>
</ul>
</li>
<li>
<p><strong>Queue at a store (طابور في متجر)</strong>: أوّل زبون يصل هو أوّل من يُخدَم</p>
<ul>
<li>يمثَّل الزبائن كقائمة أسماء نصّية (<code>str</code>)</li>
<li>تُضاف الأسماء إلى النهاية وتُزال الأسماء من البداية</li>
</ul>
</li>
<li>
<p><strong>Stack of pancakes (رصّة فطائر)</strong>: أوّل فطيرة تُصنع هي آخر فطيرة تُؤكل</p>
<ul>
<li>يمثَّل المكدّس كقائمة <code>str</code></li>
<li>تُضاف الفطيرة إلى النهاية وتُزال من النهاية</li>
</ul>
</li>
</ul>
<h2 id="slide-7-advantages-of-oop-مزايا-البرمجة-كائنية-التوجه"><bdi>Slide 7: <strong>advantages of oop </bdi>(مزايا البرمجة كائنية التوجه)</strong></h2>
<ul>
<li>تجميع البيانات في حزم مع الإجراءات التي تعمل عليها عبر واجهات محدّدة بوضوح</li>
<li>تطوير على مبدأ «قسِّم وغلب» (divide-and-conquer)
<ul>
<li>ننفّذ ونختبر سلوك كل صنف على حدة</li>
<li><strong>modularity (زيادة الوحدات النمطية)</strong> تُقلّل التعقيد</li>
</ul>
</li>
<li>الأصناف تجعل إعادة استخدام الشيفرة سهلة
<ul>
<li>كثير من وحدات Python (modules) تُعرِّف أصنافًا جديدة</li>
<li>لكل صنف بيئة منفصلة (لا تعارض في أسماء الدوال)</li>
<li><strong>inheritance (الوراثة)</strong> تتيح للأصناف الفرعية (subclasses) أن تُعيد تعريف سلوك محدّد من صنف أب أو توسّعه</li>
</ul>
</li>
</ul>
<h2 id="slide-8-big-idea-الفكرة-الكبرى"><bdi>Slide 8: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<ul>
<li>أنت تكتب الصنف، وأنت من يتّخذ القرارات التصميمية.</li>
<li>أنت تقرّر أي بيانات تمثّل الصنف.</li>
<li>أنت تقرّر ما العمليات التي يستطيع المستخدم إجراؤها على الصنف.</li>
</ul>
<h2 id="slide-9-creating-and-using-your-own-types-with-classes-إنشاء-أنواعك-الخاصة-واستخدامها-بالأصناف"><bdi>Slide 9: <strong>creating and using your own types with classes </bdi>(إنشاء أنواعك الخاصة واستخدامها بالأصناف)</strong></h2>
<p>نميّز بين <strong>class (إنشاء صنف)</strong> و<strong>instance (استخدام نسخة)</strong> من ذلك الصنف.</p>
<ul>
<li>إنشاء الصنف ينطوي على:
<ul>
<li>تعريف اسم الصنف</li>
<li>تعريف <strong>class attributes (سمات الصنف)</strong></li>
<li>مثال: كتب شخصٌ شيفرةً لتنفيذ صنف قائمة (list class)</li>
</ul>
</li>
<li>استخدام الصنف ينطوي على:
<ul>
<li>إنشاء نسخ جديدة من الصنف</li>
<li>إجراء عمليات على تلك النسخ</li>
<li>مثال: <code>L=[1,2]</code> و <code>len(L)</code></li>
</ul>
</li>
</ul>
<h2 id="slide-10-a-parallel-with-functions-تناظر-مع-الدوال"><bdi>Slide 10: <strong>a parallel with functions </bdi>(تناظر مع الدوال)</strong></h2>
<ul>
<li>تعريف صنف يشبه تعريف دالة (defining a class is like defining a function)
<ul>
<li>مع الدوال، نخبر Python أنّ هذا الإجراء موجود</li>
<li>مع الأصناف، نخبر Python عن <strong>blueprint (مخطّط)</strong> لهذا النوع الجديد من البيانات
<ul>
<li><strong>data attributes (سمات البيانات الخاصة به)</strong></li>
<li><strong>procedural attributes (سماته الإجرائية)</strong></li>
</ul>
</li>
</ul>
</li>
<li>إنشاء نسخ من الكائنات يشبه استدعاء الدالة (calling the function)
<ul>
<li>مع الدوال نُجري استدعاءات ب<strong>actual parameters (مُدخَلات فعلية)</strong> مختلفة</li>
<li>مع الأصناف، نُنشئ كائنات جديدة من هذا النوع في الذاكرة</li>
<li><code>L1 = [1,2,3]</code> / <code>L2 = [5,6,7]</code></li>
</ul>
</li>
</ul>
<h2 id="slide-11-coordinate-type-design-decisions-قرارات-تصميم-نوع-الإحداثيات"><bdi>Slide 11: <strong>coordinate type design decisions </bdi>(قرارات تصميم نوع الإحداثيات)</strong></h2>
<ul>
<li>نقرّر ما عناصر البيانات التي تُكوِّن كائنًا
<ul>
<li>في مستوٍى ثنائي الأبعاد (2D plane)</li>
<li>الإحداثيّ يُعرَّف بقيمة <code>x</code> وقيمة <code>y</code></li>
</ul>
</li>
</ul>
<pre><code class="language-text">(1 , 1)
</code></pre>
<ul>
<li>نقرّر ماذا نفعل بالإحداثيّات
<ul>
<li>تخبرنا بمدى بُعد الإحداثيّ على المحور <code>x</code> أو على المحور <code>y</code></li>
<li>نقيس المسافة بين إحداثيّين، ب<strong>Pythagoras (فيثاغورس)</strong></li>
</ul>
</li>
</ul>
<pre><code class="language-text">(3 , 4)
</code></pre>
<p>يمكن إنشاء نسخ من كائن <code>Coordinate</code>.</p>
<h2 id="slide-12-define-your-own-types-عرف-أنواعك-الخاصة"><bdi>Slide 12: <strong>define your own types </bdi>(عرّف أنواعك الخاصة)</strong></h2>
<ul>
<li>استخدم الكلمة المفتاحية <code>class</code> لتعريف نوع جديد</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-comment">#define attributes here</span>
</code></pre>
<ul>
<li>مشابهة لـ <code>def</code>: <strong>indentation (المسافات البادئة)</strong> لتبيّن أيّ الجمل تنتمي إلى تعريف الصنف</li>
<li>كلمة <code>object</code> تعني أنّ <code>Coordinate</code> هو كائن في Python وأنّه يرث كل سماته (سنرى ذلك في محاضرات لاحقة)</li>
</ul>
<h2 id="slide-13-what-are-attributes-ما-هي-السمات"><bdi>Slide 13: <strong>what are attributes? </bdi>(ما هي السمات؟)</strong></h2>
<ul>
<li>
<p>بيانات وإجراءات «تنتمي» إلى الصنف</p>
</li>
<li>
<p><strong>data attributes (سمات البيانات)</strong></p>
<ul>
<li>تخيّل البيانات ككائنات/متغيّرات أخرى تُكوِّن الصنف</li>
<li>مثال: الإحداثيّ يتكوّن من عددين</li>
</ul>
</li>
<li>
<p><strong>الدوال (Methods — سمات إجرائية procedural attributes)</strong></p>
<ul>
<li>تخيّل الدوال كدوال تعمل مع هذا الصنف وحده</li>
<li>كيف تتفاعل مع الكائن</li>
<li>مثال: يمكنك تعريف مسافة بين كائنَي إحداثيّ، لكن لا معنى لمسافة بين كائنَي قائمة</li>
</ul>
</li>
</ul>
<h2 id="slide-14-defining-how-to-create-an-instance-of-a-class-تعريف-كيفية-إنشاء-نسخة-من-صنف"><bdi>Slide 14: <strong>defining how to create an instance of a class </bdi>(تعريف كيفية إنشاء نسخة من صنف)</strong></h2>
<ul>
<li>أوّلًا يجب أن نعرّف كيفية إنشاء نسخة من الصنف</li>
<li>استخدم دالة خاصة اسمها <code>__init__</code> لتهيئة بعض سمات البيانات أو لتنفيذ عمليات تهيئة</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, xval, yval</span>):
        <span class="hljs-variable language_">self</span>.x = xval
        <span class="hljs-variable language_">self</span>.y = yval
</code></pre>
<ul>
<li>تتيح لك <code>self</code> إنشاء متغيّرات تنتمي إلى هذا الكائن</li>
<li>بدون <code>self</code>، أنت لا تنشئ سوى متغيّرات عادية!</li>
</ul>
<h2 id="slide-15-what-is-self-room-example-ما-هي-self-مثال-الغرفة"><bdi>Slide 15: <strong>what is self? room example </bdi>(ما هي <code>self</code>؟ مثال الغرفة)</strong></h2>
<ul>
<li>الآن عندما تنشئ نسخة واحدة (سمِّها <code>living_room</code>)، تصبح <code>self</code> هي هذا الكائن الفعلي</li>
<li>تخيّل تعريف الصنف كمخطّط (blueprint) فيه أماكن فارغة لعناصر فعلية
<ul>
<li>لدى <code>self</code> كرسيّ</li>
<li>لدى <code>self</code> طاولة قهوة</li>
<li>لدى <code>self</code> أريكة</li>
</ul>
</li>
<li>لدى <code>living_room</code> كرسيّ أزرق</li>
<li>لدى <code>living_room</code> طاولة سوداء</li>
<li>لدى <code>living_room</code> أريكة بيضاء</li>
<li>يمكن إنشاء نسخ كثيرة باستخدام المخطّط نفسه</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> في أسفل هذه الشريحة في الأصل إشعار حقوق: «Image © source unknown. All rights reserved. This content is excluded from our Creative Commons license. For more information, see https://ocw.mit.edu/help/faq-fair-use/». الصورة من طرف ثالث مصدرها مجهول وغير مشمولة برخصة CC، لذلك حُذفت ولم تُنشر، واقتصرت الترجمة على النص أعلاه.</p>
</blockquote>
<h2 id="slide-16-big-idea-الفكرة-الكبرى"><bdi>Slide 16: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<ul>
<li>عند تعريف صنف، لا يوجد هنا كائن ملموس فعلي.</li>
<li>هذا تعريف فقط.</li>
</ul>
<h2 id="slide-17-actually-creating-an-instance-of-a-class-إنشاء-نسخة-من-صنف-فعليا"><bdi>Slide 17: <strong>actually creating an instance of a class </bdi>(إنشاء نسخة من صنف فعليًا)</strong></h2>
<p>تذكّر دالة <code>__init__</code> في تعريف الصنف:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, xval, yval</span>):
    <span class="hljs-variable language_">self</span>.x = xval
    <span class="hljs-variable language_">self</span>.y = yval
</code></pre>
<ul>
<li>لا تُمرِّر مُدخَلًا لـ <code>self</code>، فـ Python تفعل ذلك تلقائيًا</li>
</ul>
<pre><code class="language-python">c = Coordinate(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
origin = Coordinate(<span class="hljs-number">0</span>,<span class="hljs-number">0</span>)
<span class="hljs-built_in">print</span>(c.x)
<span class="hljs-built_in">print</span>(origin.x)
</code></pre>
<ul>
<li>سمات البيانات الخاصة بنسخة ما تُسمّى <strong>instance variables (متغيّرات النسخة)</strong></li>
<li>عُرِّفت سمات البيانات بـ <code>self.XXX</code> وهي قابلة للوصول عبر <strong>dot notation (ترميز النقطة)</strong> طوال عمر الكائن</li>
<li>كل النسخ لها سمات البيانات هذه، لكن بقيم مختلفة!</li>
</ul>
<h2 id="slide-18-visualizing-instances-تمثيل-النسخ"><bdi>Slide 18: <strong>visualizing instances </bdi>(تمثيل النسخ)</strong></h2>
<ul>
<li>لنفترض أنّنا أنشأنا نسخة من إحداثيّ</li>
</ul>
<pre><code class="language-python">c = Coordinate(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
</code></pre>
<table>
<thead>
<tr>
<th>الكائن</th>
<th>النوع</th>
<th><code>x</code></th>
<th><code>y</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>c</code></td>
<td><code>Coordinate</code></td>
<td>3</td>
<td>4</td>
</tr>
</tbody>
</table>
<ul>
<li>تخيّل هذا كأنّنا ننشئ <strong>structure (بنية)</strong> في الذاكرة</li>
<li>ثم إن قِسْنا <code>c.x</code> فإننا نبحث عن البنية التي يشير إليها <code>c</code>، ثم نبحث عن <strong>binding (الربط)</strong> لـ <code>x</code> داخل تلك البنية</li>
</ul>
<h2 id="slide-19-visualizing-instances-in-memory-تمثيل-النسخ-في-الذاكرة"><bdi>Slide 19: <strong>visualizing instances: in memory </bdi>(تمثيل النسخ: في الذاكرة)</strong></h2>
<ul>
<li>اصنع نسخة أخرى باستخدام متغيّر</li>
</ul>
<pre><code class="language-python">a = <span class="hljs-number">0</span>
orig = Coordinate(a,a)
</code></pre>
<table>
<thead>
<tr>
<th>الكائن</th>
<th>النوع</th>
<th><code>x</code></th>
<th><code>y</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>c</code></td>
<td><code>Coordinate</code></td>
<td>3</td>
<td>4</td>
</tr>
<tr>
<td><code>orig</code></td>
<td><code>Coordinate</code></td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td><code>a</code></td>
<td><code>int</code></td>
<td>0</td>
<td>—</td>
</tr>
</tbody>
</table>
<ul>
<li>كل هذه مجرّد كائنات في الذاكرة!</li>
<li>نحن لا نتعامل سوى مع سمات هذه الكائنات</li>
</ul>
<h2 id="slide-20-visualizing-instances-draw-it-تمثيل-النسخ-ارسمها"><bdi>Slide 20: <strong>visualizing instances: draw it </bdi>(تمثيل النسخ: ارسمها)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, xval, yval</span>):
        <span class="hljs-variable language_">self</span>.x = xval
        <span class="hljs-variable language_">self</span>.y = yval

c = Coordinate(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
origin = Coordinate(<span class="hljs-number">0</span>,<span class="hljs-number">0</span>)
<span class="hljs-built_in">print</span>(c.x)
<span class="hljs-built_in">print</span>(origin.x)
</code></pre>
<table>
<thead>
<tr>
<th>الكائن</th>
<th>النوع</th>
<th><code>x</code></th>
<th><code>y</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>c</code></td>
<td><code>Coordinate</code></td>
<td>3</td>
<td>4</td>
</tr>
<tr>
<td><code>origin</code></td>
<td><code>Coordinate</code></td>
<td>0</td>
<td>0</td>
</tr>
</tbody>
</table>
<h2 id="slide-21-what-is-a-method-ما-هي-الدالة"><bdi>Slide 21: <strong>what is a method? </bdi>(ما هي الدالة؟)</strong></h2>
<ul>
<li><strong>procedural attribute (سمة إجرائية)</strong></li>
<li>تخيّلها كدالة تعمل مع هذا الصنف وحده</li>
<li>يمرّر Python دائمًا <strong>argument (الكائن كالمُدخَل)</strong> الأول</li>
<li>العُرف أن نستخدم <code>self</code> كاسم المُدخَل الأول لكل الدوال</li>
</ul>
<h2 id="slide-22-define-a-method-for-the-coordinate-class-عرف-دالة-لصنف-coordinate"><bdi>Slide 22: <strong>define a method for the coordinate class </bdi>(عرّف دالة لصنف <code>Coordinate</code>)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, xval, yval</span>):
        <span class="hljs-variable language_">self</span>.x = xval
        <span class="hljs-variable language_">self</span>.y = yval

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">distance</span>(<span class="hljs-params">self, other</span>):
        x_diff_sq = (<span class="hljs-variable language_">self</span>.x-other.x)**<span class="hljs-number">2</span>
        y_diff_sq = (<span class="hljs-variable language_">self</span>.y-other.y)**<span class="hljs-number">2</span>
        <span class="hljs-keyword">return</span> (x_diff_sq + y_diff_sq)**<span class="hljs-number">0.5</span>
</code></pre>
<ul>
<li>بخلاف <code>self</code> وترميز النقطة، تتصرّف الدوال تمامًا كالدوال العادية (تأخذ مُدخَلات، وتنفّذ عمليات، وتُعيد قيمة)</li>
</ul>
<h2 id="slide-23-how-to-call-a-method-كيف-تستدعى-الدالة"><bdi>Slide 23: <strong>how to call a method? </bdi>(كيف تُستدعى الدالة؟)</strong></h2>
<ul>
<li>يُستخدم معامل <code>.</code> للوصول إلى أي سمة
<ul>
<li>سمة بيانات لكائن (رأينا <code>c.x</code>)</li>
<li>دالة لكائن</li>
</ul>
</li>
<li>ترميز النقطة:</li>
</ul>
<pre><code class="language-text">&lt;object_variable&gt;.&lt;method&gt;(&lt;parameters&gt;)
</code></pre>
<ul>
<li>مألوف؟</li>
</ul>
<pre><code class="language-python">my_list.append(<span class="hljs-number">4</span>)
my_list.sort()
</code></pre>
<h2 id="slide-24-how-to-use-a-method-كيف-تستخدم-دالة"><bdi>Slide 24: <strong>how to use a method </bdi>(كيف تستخدم دالة)</strong></h2>
<p>تذكّر تعريف دالة <code>distance</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">distance</span>(<span class="hljs-params">self, other</span>):
    x_diff_sq = (<span class="hljs-variable language_">self</span>.x-other.x)**<span class="hljs-number">2</span>
    y_diff_sq = (<span class="hljs-variable language_">self</span>.y-other.y)**<span class="hljs-number">2</span>
    <span class="hljs-keyword">return</span> (x_diff_sq + y_diff_sq)**<span class="hljs-number">0.5</span>
</code></pre>
<p>استخدام الصنف:</p>
<pre><code class="language-python">c = Coordinate(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
orig = Coordinate(<span class="hljs-number">0</span>,<span class="hljs-number">0</span>)
<span class="hljs-built_in">print</span>(c.distance(orig))
</code></pre>
<ul>
<li>لاحظ أنّ <code>self</code> تصبح الكائن الذي تستدعي عليه الدالة (الشيء الذي قبل النقطة!)</li>
</ul>
<h2 id="slide-25-visualizing-invocation-تمثيل-الاستدعاء"><bdi>Slide 25: <strong>visualizing invocation </bdi>(تمثيل الاستدعاء)</strong></h2>
<ul>
<li>صنف <code>Coordinate</code> كائن في الذاكرة، قادمٌ من تعريف الصنف</li>
</ul>
<table>
<thead>
<tr>
<th>العنصر</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>self.x</code></td>
<td>some code</td>
</tr>
<tr>
<td><code>self.y</code></td>
<td>some code</td>
</tr>
<tr>
<td><code>__init__</code></td>
<td>some code</td>
</tr>
<tr>
<td><code>distance</code></td>
<td>some code</td>
</tr>
</tbody>
</table>
<ul>
<li>أنشئ كائنَي <code>Coordinate</code></li>
</ul>
<pre><code class="language-python">c = Coordinate(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
orig = Coordinate(<span class="hljs-number">0</span>,<span class="hljs-number">0</span>)
</code></pre>
<table>
<thead>
<tr>
<th>الكائن</th>
<th>النوع</th>
<th><code>x</code></th>
<th><code>y</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>c</code></td>
<td><code>Coordinate</code></td>
<td>3</td>
<td>4</td>
</tr>
<tr>
<td><code>orig</code></td>
<td><code>Coordinate</code></td>
<td>0</td>
<td>0</td>
</tr>
</tbody>
</table>
<h2 id="slide-26-visualizing-invocation">Slide 26: <strong>visualizing invocation</strong></h2>
<ul>
<li>قِسْ استدعاء الدالة <code>c.distance(orig)</code>
<ol>
<li>الكائن هو ما قبل النقطة</li>
<li>نبحث عن نوع <code>c</code></li>
<li>الدالة التي ستُستدعى هي ما بعد النقطة.</li>
<li>نبحث عن الربط (binding) لـ <code>distance</code> في صنف الكائن ذلك</li>
<li>نُنادي تلك الدالة بحيث <code>c</code> هي <code>self</code> و <code>orig</code> هي <code>other</code></li>
</ol>
</li>
</ul>
<h2 id="slide-27-how-to-use-a-method-طريقة-استخدام-الدالة"><bdi>Slide 27: <strong>how to use a method </bdi>(طريقة استخدام الدالة)</strong></h2>
<ul>
<li>الطريقة المعتادة</li>
</ul>
<pre><code class="language-python">c = Coordinate(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
zero = Coordinate(<span class="hljs-number">0</span>,<span class="hljs-number">0</span>)
c.distance(zero)
</code></pre>
<ul>
<li>تُكافئ تمامًا</li>
</ul>
<pre><code class="language-python">c = Coordinate(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
zero = Coordinate(<span class="hljs-number">0</span>,<span class="hljs-number">0</span>)
Coordinate.distance(c, zero)
</code></pre>
<h2 id="slide-28-big-idea-الفكرة-الكبرى"><bdi>Slide 28: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<ul>
<li>معامل <code>.</code> يصل إمّا إلى سمات بيانات وإمّا إلى دوال.</li>
<li>سمات البيانات تُعرَّف بـ <code>self.something</code></li>
<li>الدوال هي دوال مُعرَّفة داخل الصنف مع <code>self</code> كأول مُدخَل.</li>
</ul>
<h2 id="slide-29-the-power-of-oop-قوة-البرمجة-كائنية-التوجه"><bdi>Slide 29: <strong>the power of oop </bdi>(قوة البرمجة كائنية التوجه)</strong></h2>
<ul>
<li>نجمع معًا كائنات تتشارك:
<ul>
<li>سمات مشتركة</li>
<li>إجراءات تعمل على تلك السمات</li>
</ul>
</li>
<li>نستخدم <strong>abstraction (التجريد)</strong> للتمييز بين كيفية تنفيذ كائن وكيفية استخدامه</li>
<li>نبني طبقات من تجريدات الكائنات ترث سلوكًا من أصناف كائنات أخرى</li>
<li>ننشئ أصنافنا الخاصة من الكائنات فوق الأصناف الأساسية في Python</li>
</ul>
<h2 id="slide-30-mit-opencourseware">Slide 30: <strong>MIT OpenCourseWare</strong></h2>
<ul>
<li><a href="https://ocw.mit.edu">https://ocw.mit.edu</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022</li>
<li>للاستعلام عن كيفية الاستشهاد بهذه المواد أو شروط الاستخدام، راجع: <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a></li>
</ul>
`,d={book:n,chapter:e,chapterTitle:s,slug:l,title:i,headings:t,html:o};export{n as book,e as chapter,s as chapterTitle,d as default,t as headings,o as html,l as slug,i as title};
