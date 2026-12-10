const n="mit-6100l",s="recitations",e="الجلسات التطبيقية",l="rec9",t="الجلسة التطبيقية 9: البرمجة الكائنية والوراثة",a=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"related-lecture-المحاضرة-المرتبطة",text:"Related lecture (المحاضرة المرتبطة)"},{depth:2,id:"reminders-تذكيرات",text:"Reminders (تذكيرات)"},{depth:2,id:"recap-of-the-last-two-weeks-مراجعة-الأسبوعين-الماضيين",text:"Recap of the last two weeks (مراجعة الأسبوعين الماضيين)"},{depth:2,id:"object-oriented-programming-البرمجة-الكينونية-الموجهة-بالكائنات",text:"Object Oriented Programming (البرمجة الكينونية الموجّهة بالكائنات)"},{depth:3,id:"classes-الأصناف",text:"Classes (الأصناف)"},{depth:3,id:"using-a-class-استعمال-صنف",text:"Using a class (استعمال صنف)"},{depth:3,id:"getter-and-setter-methods-دوال-الإسناد",text:"Getter and Setter Methods (دوال الإسناد)"},{depth:3,id:"inheritance-amp-hierarchies-الوراثة-والتسلسلات",text:"Inheritance &amp; Hierarchies (الوراثة والتسلسلات)"}],i=`<h1><bdi><strong>Recitation 9 </bdi>(الجلسة التطبيقية 9)</strong></h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong><strong>Ana Bell (آنا بيل)</strong></strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_rec09_zip/">صفحة الجلسة الرسمية على OCW</a>.</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل عنوان في الملخّص الأصلي عنوان مستقل، وحُفظ ترتيب العناوين والمحاور والتذكيرات والأمثلة كما في الأصل. الشيفرة محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات. لم تُضمَّن صور.</p>
<p><strong>ملاحظة المترجم:</strong> المصدر ملف Word. يعرض المستند أربعة مقاطع على شكل صور لشيفرة مع تعليقات توضيحية بالأحمر، فنُقلت الشيفرة نفسها نصًّا في مواضعها، وذُكرت التعليقات التوضيحية لكلّ صورة عند موضعها.</p>
<h2 id="related-lecture-المحاضرة-المرتبطة"><bdi>Related lecture </bdi>(المحاضرة المرتبطة)</h2>
<p>تُرافق هذه الجلسة التطبيقية <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-20-fitness-tracker-object-oriented-programming-example/">المحاضرة 20: مثال البرمجة الكينونية الموجّهة بالكائنات — متتبّع اللياقة البدنية (Fitness Tracker Object-Oriented Programming Example)</a>. وهي مراجعة للأسبوعين الماضيين، وتغطّي البرمجة الكينونية الموجّهة بالكائنات (OOP) <strong>Classes (والأصناف)</strong> <strong>Getter and Setter (ودوال الإسناد)</strong> <strong>Inheritance (والوراثة)</strong>.</p>
<h2 id="reminders-تذكيرات"><bdi><strong>Reminders </bdi>(تذكيرات)</strong></h2>
<p>6.100L، الجلسة التطبيقية 9.</p>
<ul>
<li>مسابقة MQ9 يوم الاثنين 11/21.</li>
</ul>
<h2 id="recap-of-the-last-two-weeks-مراجعة-الأسبوعين-الماضيين"><bdi><strong>Recap of the last two weeks </bdi>(مراجعة الأسبوعين الماضيين)</strong></h2>
<h2 id="object-oriented-programming-البرمجة-الكينونية-الموجهة-بالكائنات"><bdi><strong>Object Oriented Programming </bdi>(البرمجة الكينونية الموجّهة بالكائنات)</strong></h2>
<ul>
<li>تتيح <strong>objects (لك الكائنات)</strong> تخزين البيانات في بايثون.</li>
<li>كلّ شيء في بايثون كائن.</li>
<li><strong>class (يعرّف الصنف)</strong> نوعًا من الكائنات.
<ul>
<li>حتى الآن رأينا في الصفّ أصناف البناء المدمجة التالية: <code>int</code> و<code>float</code> و<code>string</code> و<code>list</code> و<code>tuples</code> و<code>dictionaries</code>.</li>
</ul>
</li>
<li><strong>instance (الكائن نسخة)</strong> من صنفه.
<ul>
<li>مثلًا: 3 و&quot;hello&quot; و<code>[1,2,3]</code> كلها نسخ من أصناف.</li>
</ul>
</li>
<li>مزايا البرمجة الكينونية الموجّهة بالكائنات:
<ul>
<li>تتيح لك تجميع البيانات <strong>packages (في حزم)</strong>.</li>
<li>تخفّض تعقيد شيفرتك، فتصير إعادة استخدام الشيفرة سهلة.</li>
<li>تتيح لك تنفيذ سلوك كلّ صنف واختباره على حدة.</li>
</ul>
</li>
</ul>
<h3 id="classes-الأصناف"><bdi><strong>Classes </bdi>(الأصناف)</strong></h3>
<ul>
<li>طريقة لإنشاء نوع بيانات خاصّ بك باستخدام أنواع البيانات المدمجة كم لبنات.
<ul>
<li>أمثلة من الحياة الواقعية: مصعد، موظف، طابور في محلّ، كعكة فطور…</li>
</ul>
</li>
<li><strong>attributes (السمات)</strong> هي البيانات والإجراءات التي تنتمي إلى الصنف.
<ul>
<li><strong>Data attributes (سمات البيانات)</strong>: الكائنات التي يتكوّن منها الصنف.</li>
<li>سمات الإجراء (Methods/procedural attributes): دوال لا تعمل إلا مع هذا الصنف.</li>
</ul>
</li>
<li><code>self</code>:
<ul>
<li>تشير إلى النسخة التي استُدعيت عليها الدالة.</li>
<li>وهي دائمًا المعامل الأوّل عند تعريف دالة.</li>
<li>ولا تُستعمل خارج تعريف الصنف.</li>
</ul>
</li>
<li>إنشاء صنف:
<ul>
<li>
<p>عرّف اسم الصنف.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-comment">#define attributes here</span>
</code></pre>
<p><strong>ملاحظة المترجم:</strong> هذا المقطع صورة في الأصل. وتعليقات الصورة بالأحمر: على <code>class</code> التعليق «تعريف الصنف»، وعلى <code>Coordinate</code> التعليق «الاسم/النوع»، وعلى <code>object</code> التعليق «الصنف الأب».</p>
</li>
<li>
<p>عرّف سمات الصنف، وعرّف كيف تنشئ نسخة من الصنف باستخدام الدالة <code>__init__</code>.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, x, y</span>):
        <span class="hljs-variable language_">self</span>.x = x
        <span class="hljs-variable language_">self</span>.y = y
</code></pre>
<p><strong>ملاحظة المترجم:</strong> هذا المقطع صورة في الأصل. وتعليقات الصورة بالأحمر: على <code>__init__</code> التعليق «دالة خاصة لإنشاء نسخة، وتحمل شرطتين سفليّتين»، وعلى <code>x, y</code> التعليق «البيانات التي تهيّئ كائن Coordinate»، وعلى <code>self</code> التعليق «معامل للإشارة إلى نسخة من الصنف»، وعلى <code>self.x</code> و<code>self.y</code> التعليق «سمتا بيانات لكلّ كائن Coordinate».</p>
</li>
<li>
<p>عرّف دوال أخرى، ولا يلزم أن تبدأ هذه الدوال بـ <code>__</code>.</p>
<ul>
<li>هذه الدوال لا تعمل إلا مع هذا الصنف.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Coordinate</span>(<span class="hljs-title class_ inherited__">object</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, x, y</span>):
        <span class="hljs-variable language_">self</span>.x = x
        <span class="hljs-variable language_">self</span>.y = y
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">distance</span>(<span class="hljs-params">self, other</span>):
        x_diff_sq = (<span class="hljs-variable language_">self</span>.x-other.x)**<span class="hljs-number">2</span>
        y_diff_sq = (<span class="hljs-variable language_">self</span>.y-other.y)**<span class="hljs-number">2</span>
        <span class="hljs-keyword">return</span> (x_diff_sq + y_diff_sq)**<span class="hljs-number">0.5</span>
</code></pre>
<p><strong>ملاحظة المترجم:</strong> هذا المقطع صورة في الأصل. وتعليقات الصورة بالأحمر: على <code>self</code> التعليق «تستعمله للإشارة إلى أيّ نسخة»، وعلى <code>other</code> التعليق «معامل آخر للدالة»، وعلى <code>self.x</code> التعليق «التدوين بالنقطة للوصول إلى البيانات».</p>
</li>
</ul>
</li>
</ul>
<h3 id="using-a-class-استعمال-صنف"><bdi><strong>Using a class </bdi>(استعمال صنف)</strong></h3>
<ul>
<li>أولًا أنشئ نسخة جديدة من الصنف:</li>
</ul>
<pre><code class="language-python"><span class="hljs-comment"># Using the example Coordinate class above</span>
c1 = Coordinate(<span class="hljs-number">1</span>,<span class="hljs-number">1</span>)
c2 = Coordinate(<span class="hljs-number">2</span>,<span class="hljs-number">1</span>)
</code></pre>
<ul>
<li>ثم نفّذ عمليات على النسخ باستعمال دوال الصنف:</li>
</ul>
<pre><code class="language-python">c1.distance(c2)
</code></pre>
<ul>
<li>لكي تستطيع استدعاء <code>print</code> على نسخة من صنفك، عليك تعريف الدالة <code>__str__</code>.
<ul>
<li>وهناك معاملات خاصّة أخرى (<code>__len__</code> و<code>__eq__</code> إلخ… ← راجع شرائح المحاضرة للتفصيل).</li>
</ul>
</li>
<li>يمكنك استعمال <code>isinstance()</code> للتحقّق ممّا إذا كانت النسخة كائنًا من صنف معيّن.</li>
<li>على العموم، يعرّف <strong>representation (الصنف التمثيل)</strong> والدوال المشتركة بين كلّ نسخ الصنف، في حين الكائن <strong>SPECIFIC instance (نسخة محدّدة)</strong> من الصنف.</li>
<li>على العموم، تريد إبقاء <strong>internal representation (التمثيل الداخلي)</strong> لصنفك مخفيًّا، لمنع <strong>adversarial attacks (الهجمات العدائية)</strong> والأخطاء.
<ul>
<li>التمثيل الداخلي يعني ما هو مكتوب في دالة <code>__init__</code>.</li>
</ul>
</li>
<li><strong>class variables (متغيّرات الصنف)</strong>: مشتركة بين كلّ أعضاء الصنف.
<ul>
<li>تُعرَّف خارج دالة <code>__init__</code>.</li>
</ul>
</li>
</ul>
<h3 id="getter-and-setter-methods-دوال-الإسناد"><bdi><strong>Getter and Setter Methods </bdi>(دوال الإسناد)</strong></h3>
<ul>
<li>ينبغي استعمال <strong>Getter and Setter (دوال الإسناد)</strong> خارج الأصناف للوصول إلى سمات البيانات.</li>
<li>الوصول إلى السمات بهذه الطريقة هو أسلوب أفضل، ويجعل الشيفرة أسهل في الصيانة ويساعد في منع الأخطاء.</li>
</ul>
<h3 id="inheritance-amp-hierarchies-الوراثة-والتسلسلات"><bdi><strong>Inheritance &amp; Hierarchies </bdi>(الوراثة والتسلسلات)</strong></h3>
<p><strong>لماذا نستعمل الوراثة؟</strong></p>
<ul>
<li>تتيح لك توسيع صنف بقدرات جديدة أو مختلفة.</li>
<li>تعيد استخدام الشيفرة.</li>
<li>المشتركات صريحة في الصنف الأب، والفروق صريحة في الصنف الابن.</li>
</ul>
<p><strong>البنية وكيف تعمل:</strong></p>
<ul>
<li>تنشئ علاقة وراثة بين صنفين بأن تعرّف ما يوضع في المعامل ضمن تعريف الصنف.</li>
</ul>
<pre><code class="language-python"><span class="hljs-comment"># Define parent class</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">CreditCard</span>(<span class="hljs-title class_ inherited__">object</span>):

<span class="hljs-comment"># Define child class:</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">RewardCard</span>(<span class="hljs-title class_ inherited__">CreditCard</span>):
</code></pre>
<p><strong>ملاحظة المترجم:</strong> هذا المقطع صورة في الأصل، وهي تعرّف الصنف الأب <code>CreditCard</code> ثم الصنف الابن <code>RewardCard</code>.</p>
<ul>
<li>الصنف الابن يرث كلّ دوال الصنف الأب.
<ul>
<li>يمكننا تعريف دوال جديدة في الصنف الابن لتوسيع السلوك.</li>
<li>يمكننا إعادة تعريف دوال معرَّفة في الصنف الأب لتعديل السلوك.</li>
<li>عند استدعاء دالة على نسخة من صنف، <strong>interpreter (يحاول المفسر)</strong> أن يجد الدالة على مستوى الصنف ثم يفحص الصنف الأب.
<ul>
<li>وهذا يعني أنّه إذا عُرِّفت دالتان بالاسم نفسه، فإنّ الدالة في الصنف الابن هي السائدة.</li>
</ul>
</li>
</ul>
</li>
</ul>
`,o={book:n,chapter:s,chapterTitle:e,slug:l,title:t,headings:a,html:i};export{n as book,s as chapter,e as chapterTitle,o as default,a as headings,i as html,l as slug,t as title};
