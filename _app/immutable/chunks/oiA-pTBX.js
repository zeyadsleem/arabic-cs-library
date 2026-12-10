const n="mit-6100l",t="lecture-10",e="المحاضرة 10: القوائم وقابلية التغيير (Mutability)",s="notes",d="المحاضرة 10: القوائم وقابلية التغيير (Lists, Mutability)",o=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-lists-mutability-القوائم-وقابلية-التغيير",text:"Slide 1: lists, mutability (القوائم وقابلية التغيير)"},{depth:2,id:"slide-2-indices-and-ordering-in-lists-الفهرسة-والترتيب-في-القوائم",text:"Slide 2: indices and ordering in lists (الفهرسة والترتيب في القوائم)"},{depth:2,id:"slide-3-mutability-قابلية-التغيير",text:"Slide 3: mutability (قابلية التغيير)"},{depth:2,id:"slide-4-mutability-a-comparison-مقارنة",text:"Slide 4: mutability: a comparison (مقارنة)"},{depth:2,id:"slide-5-operations-on-lists-append-العمليات-على-القوائم-الإلحاق",text:"Slide 5: operations on lists: append (العمليات على القوائم: الإلحاق)"},{depth:2,id:"slide-6-append-a-second-step-خطوة-ثانية",text:"Slide 6: append: a second step (خطوة ثانية)"},{depth:2,id:"slide-7-append-what-happened-to-the-list-ما-الذي-حدث-للقائمة",text:"Slide 7: append: what happened to the list? (ما الذي حدث للقائمة؟)"},{depth:2,id:"slide-8-append-the-value-none-القيمة-none",text:"Slide 8: append: the value None (القيمة None)"},{depth:2,id:"slide-9-append-with-two-separate-appends-بإلحاقين-منفصلين",text:"Slide 9: append: with two separate appends (بإلحاقين منفصلين)"},{depth:2,id:"slide-10-you-try-it-جرب-بنفسك",text:"Slide 10: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-11-big-idea-الفكرة-الكبرى",text:"Slide 11: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-12-append-what-does-dot-notation-mean-ما-معنى-الـ-dot-notation",text:"Slide 12: append: what does dot notation mean? (ما معنى الـ dot notation؟)"},{depth:2,id:"slide-13-you-try-it-جرب-بنفسك",text:"Slide 13: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-14-you-try-it-continued-جرب-بنفسك-تابع",text:"Slide 14: you try it, continued (جرّب بنفسك!، تابع)"},{depth:2,id:"slide-15-strings-to-lists-من-النصوص-إلى-القوائم",text:"Slide 15: strings to lists (من النصوص إلى القوائم)"},{depth:2,id:"slide-16-lists-to-strings-من-القوائم-إلى-النصوص",text:"Slide 16: lists to strings (من القوائم إلى النصوص)"},{depth:2,id:"slide-17-you-try-it-جرب-بنفسك",text:"Slide 17: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-18-a-few-interesting-list-operations-بعض-عمليات-القوائم-المهمة",text:"Slide 18: a few interesting list operations (بعض عمليات القوائم المهمة)"},{depth:2,id:"slide-19-mutability-the-first-example-المثال-الأول",text:"Slide 19: mutability: the first example (المثال الأول)"},{depth:2,id:"slide-20-mutability-executing-sort-تنفيذ-sort",text:"Slide 20: mutability: executing sort() (تنفيذ sort())"},{depth:2,id:"slide-21-mutability-executing-lreverse-تنفيذ-lreverse",text:"Slide 21: mutability: executing L.reverse() (تنفيذ L.reverse())"},{depth:2,id:"slide-22-mutability-executing-a-sortedl-تنفيذ-a-sortedl",text:"Slide 22: mutability: executing a = sorted(L) (تنفيذ a = sorted(L))"},{depth:2,id:"slide-23-you-try-it-جرب-بنفسك",text:"Slide 23: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-24-big-idea-الفكرة-الكبرى",text:"Slide 24: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-25-lists-support-iteration-القوائم-تدعم-التكرار",text:"Slide 25: lists support iteration (القوائم تدعم التكرار)"},{depth:2,id:"slide-26-lists-support-iteration-the-solution-الحل",text:"Slide 26: lists support iteration: the solution (الحل)"},{depth:2,id:"slide-27-trace-the-code-with-an-example-تتبع-الشيفرة-بمثال",text:"Slide 27: trace the code with an example (تتبّع الشيفرة بمثال)"},{depth:2,id:"slide-28-trace-the-code-printing-before-and-after-طباعة-القبل-والبعد",text:"Slide 28: trace the code: printing before and after (طباعة القبل والبعد)"},{depth:2,id:"slide-29-big-idea-الفكرة-الكبرى",text:"Slide 29: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-30-mutation-التغيير",text:"Slide 30: mutation (التغيير)"},{depth:2,id:"slide-31-tricky-examples-overview-لمحة-عامة-عن-الأمثلة-الصعبة",text:"Slide 31: tricky examples overview (لمحة عامة عن الأمثلة الصعبة)"},{depth:2,id:"slide-32-tricky-example-1-append-المثال-الصعب-1",text:"Slide 32: tricky example 1: append (المثال الصعب 1)"},{depth:2,id:"slide-33-tricky-example-1-the-diagram-الرسم-البياني",text:"Slide 33: tricky example 1: the diagram (الرسم البياني)"},{depth:2,id:"slide-34-tricky-example-2-append-المثال-الصعب-2",text:"Slide 34: tricky example 2: append (المثال الصعب 2)"},{depth:2,id:"slide-35-combining-lists-دمج-القوائم",text:"Slide 35: combining lists (دمج القوائم)"},{depth:2,id:"slide-36-combining-lists-using-extend-استعمال-extend",text:"Slide 36: combining lists: using extend (استعمال extend)"},{depth:2,id:"slide-37-combining-lists-a-list-inside-a-list-قائمة-داخل-قائمة",text:"Slide 37: combining lists: a list inside a list (قائمة داخل قائمة)"},{depth:2,id:"slide-38-tricky-example-3-combining-الدمج",text:"Slide 38: tricky example 3: combining (الدمج)"},{depth:2,id:"slide-39-tricky-example-3-diagram-after-the-first-iteration-الرسم-البياني-بعد-الـ-iteration-الأول",text:"Slide 39: tricky example 3: diagram after the first iteration (الرسم البياني بعد الـ iteration الأول)"},{depth:2,id:"slide-40-tricky-example-3-diagram-after-the-second-iteration-الرسم-البياني-بعد-الـ-iteration-الثاني",text:"Slide 40: tricky example 3: diagram after the second iteration (الرسم البياني بعد الـ iteration الثاني)"},{depth:2,id:"slide-41-tricky-example-3-diagram-after-the-third-iteration-الرسم-البياني-بعد-الـ-iteration-الثالث",text:"Slide 41: tricky example 3: diagram after the third iteration (الرسم البياني بعد الـ iteration الثالث)"},{depth:2,id:"slide-42-tricky-example-3-diagram-after-the-fourth-iteration-الرسم-البياني-بعد-الـ-iteration-الرابع",text:"Slide 42: tricky example 3: diagram after the fourth iteration (الرسم البياني بعد الـ iteration الرابع)"},{depth:2,id:"slide-43-empty-out-a-list-and-check-that-its-the-same-object-إفراغ-قائمة-والتأكد-من-أنها-الكائن-نفسه",text:"Slide 43: empty out a list and check that it's the same object (إفراغ قائمة والتأكّد من أنها الكائن نفسه)"},{depth:2,id:"slide-44-summary-الخلاصة",text:"Slide 44: summary (الخلاصة)"},{depth:2,id:"slide-45-mit-opencourseware-بيانات-النشر",text:"Slide 45: MIT OpenCourseWare (بيانات النشر)"}],a=`<h1><bdi>Lists, mutability </bdi>(القوائم وقابلية التغيير)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong>آنا بيل (Ana Bell)</strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-10-lists-mutability/">صفحة المحاضرة الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec10_pdf/">صفحة الشرائح الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec10.pdf">ملف الشرائح الأصلي، PDF</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec10_code.py">ملف شيفرة المحاضرة الأصلي</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec10/">تفريغ المحاضرة على OCW</a> (النسخة الإنجليزية الرسمية).</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. الشرائح المتشابهة التي تتكرّر فيها الشيفرة نفسها مع رسم بياني متغيّر نُقلت كلّها، لأن تغيّر الرسم هو معنى الشريحة. المواضع التي رسم فيها MIT القوائم على شكل صناديق نُقلت إلى جداول تربط كل اسم بقيمته. الشيفرة والشفرة الوهمية محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات.</p>
<h2 id="slide-1-lists-mutability-القوائم-وقابلية-التغيير"><bdi>Slide 1: <strong>lists, mutability </bdi>(القوائم وقابلية التغيير)</strong></h2>
<p>نزّل الشرائح وملفات <code>.py</code> لمتابعة الشرح.</p>
<p>6.100L، المحاضرة 10 — آنا بيل (Ana Bell).</p>
<h2 id="slide-2-indices-and-ordering-in-lists-الفهرسة-والترتيب-في-القوائم"><bdi>Slide 2: <strong>indices and ordering in lists </bdi>(الفهرسة والترتيب في القوائم)</strong></h2>
<pre><code class="language-python">a_list = []
L = [<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;a&#x27;</span>, <span class="hljs-number">4</span>, [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>]]
</code></pre>
<table>
<thead>
<tr>
<th>التعبير</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>len(L)</code></td>
<td>يُقيَّم إلى <code>4</code></td>
</tr>
<tr>
<td><code>L[0]</code></td>
<td>يُقيَّم إلى <code>2</code></td>
</tr>
<tr>
<td><code>L[3]</code></td>
<td>يُقيَّم إلى <code>[1,2]</code> — أي قائمة أخرى!</td>
</tr>
<tr>
<td><code>[2,'a'] + [5,6]</code></td>
<td>يُقيَّم إلى <code>[2,'a',5,6]</code></td>
</tr>
<tr>
<td><code>max([3,5,0])</code></td>
<td>يُقيَّم إلى <code>5</code></td>
</tr>
<tr>
<td><code>L[1:3]</code></td>
<td>يُقيَّم إلى <code>['a', 4]</code></td>
</tr>
<tr>
<td><code>for e in L</code></td>
<td>متغيّر الحلقة يأخذ كل عنصر في <code>L</code> بالترتيب</td>
</tr>
<tr>
<td><code>L[3] = 10</code></td>
<td><strong>mutates (يُغيِّر)</strong> <code>L</code> لتصبح <code>[2,'a',4,10]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-3-mutability-قابلية-التغيير"><bdi>Slide 3: <strong>mutability </bdi>(قابلية التغيير)</strong></h2>
<ul>
<li>القوائم <strong>mutable (قابلة للتغيير)</strong>!</li>
<li>الإسناد إلى عنصر عند فهرس يغيّر القيمة:</li>
</ul>
<pre><code class="language-python">L = [<span class="hljs-number">2</span>, <span class="hljs-number">4</span>, <span class="hljs-number">3</span>]
L[<span class="hljs-number">1</span>] = <span class="hljs-number">5</span>
</code></pre>
<ul>
<li>صارت <code>L</code> الآن <code>[2, 5, 3]</code>؛ ولاحظ أن هذه هي الكائن نفسه <code>L</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة قبل</th>
<th>القيمة بعد</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>[2,4,3]</code></td>
<td><code>[2,5,3]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-4-mutability-a-comparison-مقارنة"><bdi>Slide 4: <strong>mutability: a comparison </bdi>(مقارنة)</strong></h2>
<ul>
<li>قارن بين:
<ul>
<li>إنشاء <code>L</code> بـ<strong>mutating an element (تغيير عنصر)</strong>، و</li>
<li>إنشاء <code>t</code> بـ<strong>creating a new object (إنشاء كائن جديد)</strong>.</li>
</ul>
</li>
</ul>
<pre><code class="language-python">L = [<span class="hljs-number">2</span>, <span class="hljs-number">4</span>, <span class="hljs-number">3</span>]
L[<span class="hljs-number">1</span>] = <span class="hljs-number">5</span>

t = (<span class="hljs-number">2</span>, <span class="hljs-number">4</span>, <span class="hljs-number">3</span>)
t = (<span class="hljs-number">2</span>, <span class="hljs-number">5</span>, <span class="hljs-number">3</span>)
</code></pre>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>[2,4,3]</code> ثم <code>[2,5,3]</code> — الكائن نفسه تغيّر</td>
</tr>
<tr>
<td><code>t</code></td>
<td><code>(2,4,3)</code> ثم <code>(2,5,3)</code> — كائن جديد، فالكائن الأول لم يتغيّر</td>
</tr>
</tbody>
</table>
<h2 id="slide-5-operations-on-lists-append-العمليات-على-القوائم-الإلحاق"><bdi>Slide 5: <strong>operations on lists: append </bdi>(العمليات على القوائم: الإلحاق)</strong></h2>
<ul>
<li>أضف عنصرًا إلى نهاية القائمة بـ <code>L.append(element)</code>.</li>
<li>هذا <strong>يغيّر</strong> القائمة!</li>
</ul>
<pre><code class="language-python">L = [<span class="hljs-number">2</span>,<span class="hljs-number">1</span>,<span class="hljs-number">3</span>]
L.append(<span class="hljs-number">5</span>)
</code></pre>
<ul>
<li>صارت <code>L</code> الآن <code>[2,1,3,5]</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة قبل</th>
<th>القيمة بعد</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>[2,1,3]</code></td>
<td><code>[2,1,3,5]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-6-append-a-second-step-خطوة-ثانية"><bdi>Slide 6: <strong>append: a second step </bdi>(خطوة ثانية)</strong></h2>
<p>نفس الشرح، مع إضافة السطر:</p>
<pre><code class="language-python">L = [<span class="hljs-number">2</span>,<span class="hljs-number">1</span>,<span class="hljs-number">3</span>]
L.append(<span class="hljs-number">5</span>)
L = L.append(<span class="hljs-number">5</span>)
</code></pre>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>[2,1,3,5]</code></td>
</tr>
</tbody>
</table>
<p><strong>تنبيه:</strong> الأسطر في الشرائح 5 و6 معروضة كمثال على خطأ شائع، والمقصود إظهار أن <code>append</code> تُرجِع <code>None</code>، فالسطر الثالث لا يضيف شيئًا ويكسر الربط.</p>
<h2 id="slide-7-append-what-happened-to-the-list-ما-الذي-حدث-للقائمة"><bdi>Slide 7: <strong>append: what happened to the list? </bdi>(ما الذي حدث للقائمة؟)</strong></h2>
<p>نفس الشيفرة. القائمة الفعلية في الذاكرة صارت:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة في الذاكرة</th>
<th>القيمة المربوطة بالاسم</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>[2,1,3,5,5]</code></td>
<td>ما زالت تشير إلى <code>[2,1,3,5]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-8-append-the-value-none-القيمة-none"><bdi>Slide 8: <strong>append: the value <code>None</code> </bdi>(القيمة <code>None</code>)</strong></h2>
<p>نفس الشيفرة. صار الاسم <code>L</code> مربوطًا بالقيمة <code>None</code>، بينما الكائن في الذاكرة هو <code>[2,1,3,5,5]</code>.</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>None</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-9-append-with-two-separate-appends-بإلحاقين-منفصلين"><bdi>Slide 9: <strong>append: with two separate appends </bdi>(بإلحاقين منفصلين)</strong></h2>
<p>نفس الشرح مع الشيفرة الصحيحة التي يوضّحها MIT:</p>
<pre><code class="language-python">L = [<span class="hljs-number">2</span>,<span class="hljs-number">1</span>,<span class="hljs-number">3</span>]
L.append(<span class="hljs-number">5</span>)
L.append(<span class="hljs-number">5</span>)
<span class="hljs-built_in">print</span>(L)
</code></pre>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة قبل</th>
<th>القيمة بعد</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>[2,1,3]</code></td>
<td><code>[2,1,3,5,5]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-10-you-try-it-جرب-بنفسك"><bdi>Slide 10: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<p>ما قيم <code>L1</code> و<code>L2</code> و<code>L3</code> و<code>L</code> في النهاية؟</p>
<pre><code class="language-python">L1 = [<span class="hljs-string">&#x27;re&#x27;</span>]
L2 = [<span class="hljs-string">&#x27;mi&#x27;</span>]
L3 = [<span class="hljs-string">&#x27;do&#x27;</span>]
L4 = L1 + L2
L3.append(L4)
L = L1.append(L3)
</code></pre>
<h2 id="slide-11-big-idea-الفكرة-الكبرى"><bdi>Slide 11: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<blockquote>
<p>بعض الدوال تُغيّر القائمة ولا تُرجِع شيئًا. نستعمل هذه الدوال لـ<strong>side effect (أثرها الجانبي)</strong>.</p>
</blockquote>
<h2 id="slide-12-append-what-does-dot-notation-mean-ما-معنى-الـ-dot-notation"><bdi>Slide 12: <strong>append: what does dot notation mean? </bdi>(ما معنى الـ dot notation؟)</strong></h2>
<pre><code class="language-python">L = [<span class="hljs-number">2</span>,<span class="hljs-number">1</span>,<span class="hljs-number">3</span>]
L.append(<span class="hljs-number">5</span>)
</code></pre>
<ul>
<li>القوائم كائنات في بايثون، وكل شيء في بايثون كائن.</li>
<li>الكائنات لها <strong>data (بيانات)</strong>.</li>
<li>لأنواع الكائنات <strong>associated operations (عمليات مرتبطة بها)</strong>.</li>
<li>الوصول إلى هذه المعلومة بالصيغة <code>object_name.do_something()</code>.</li>
<li>هذا يكافئ استدعاء <code>append</code> بالوسيطين <code>L</code> و<code>5</code>.</li>
</ul>
<h2 id="slide-13-you-try-it-جرب-بنفسك"><bdi>Slide 13: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<p>اكتب دالة تحقّق هذه المواصفات:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">make_ordered_list</span>(<span class="hljs-params">n</span>):
    <span class="hljs-string">&quot;&quot;&quot; n is a positive int
    Returns a list containing all ints in order
    from 0 to n (inclusive)
    &quot;&quot;&quot;</span>
</code></pre>
<h2 id="slide-14-you-try-it-continued-جرب-بنفسك-تابع"><bdi>Slide 14: <strong>you try it, continued </bdi>(جرّب بنفسك!، تابع)</strong></h2>
<p>اكتب دالة تحقّق هذه المواصفات:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">remove_elem</span>(<span class="hljs-params">L, e</span>):
    <span class="hljs-string">&quot;&quot;&quot;
    L is a list
    Returns a new list with elements in the same order as L
    but without any elements equal to e.
    &quot;&quot;&quot;</span>
L = [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">2</span>,<span class="hljs-number">2</span>]
<span class="hljs-built_in">print</span>(remove_elem(L, <span class="hljs-number">2</span>))

<span class="hljs-comment"># prints [1]</span>
</code></pre>
<h2 id="slide-15-strings-to-lists-من-النصوص-إلى-القوائم"><bdi>Slide 15: <strong>strings to lists </bdi>(من النصوص إلى القوائم)</strong></h2>
<ul>
<li>حوّل نصًّا إلى قائمة بـ <code>list(s)</code>.</li>
<li>كل محرف في <code>s</code> يصبح عنصرًا في القائمة.</li>
<li>استعمل <code>s.split()</code> لتقسيم نص على محرف مُمرَّر كمعامل، ويُقسَّم على المسافات إذا استُدعيت دون معامل.</li>
</ul>
<pre><code class="language-python">s = <span class="hljs-string">&quot;I&lt;3 cs &amp;u?&quot;</span>
L = <span class="hljs-built_in">list</span>(s)
L1 = s.split(<span class="hljs-string">&#x27; &#x27;</span>)
L2 = s.split(<span class="hljs-string">&#x27;&lt;&#x27;</span>)
</code></pre>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>s</code></td>
<td>نص</td>
</tr>
<tr>
<td><code>L</code></td>
<td><code>['I','&lt;','3',' ','c','s',' ','&amp;','u','?']</code></td>
</tr>
<tr>
<td><code>L1</code></td>
<td><code>['I&lt;3','cs','&amp;u?']</code></td>
</tr>
<tr>
<td><code>L2</code></td>
<td><code>['I', '3 cs &amp;u?']</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-16-lists-to-strings-من-القوائم-إلى-النصوص"><bdi>Slide 16: <strong>lists to strings </bdi>(من القوائم إلى النصوص)</strong></h2>
<ul>
<li>حوّل قائمة نصوص إلى نص.</li>
<li>استعمل <code>''.join(L)</code> لتحويل قائمة نصوص إلى نص أكبر.</li>
<li>يمكن تمرير محرف بين علامتَي تنصيص ليُضاف بين كل عنصرين.</li>
</ul>
<pre><code class="language-python">L = [<span class="hljs-string">&#x27;a&#x27;</span>,<span class="hljs-string">&#x27;b&#x27;</span>,<span class="hljs-string">&#x27;c&#x27;</span>]
A = <span class="hljs-string">&#x27;&#x27;</span>.join(L)
B = <span class="hljs-string">&#x27;_&#x27;</span>.join(L)
C = <span class="hljs-string">&#x27;&#x27;</span>.join([<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>])
C = <span class="hljs-string">&#x27;&#x27;</span>.join([<span class="hljs-string">&#x27;1&#x27;</span>,<span class="hljs-string">&#x27;2&#x27;</span>,<span class="hljs-string">&#x27;3&#x27;</span>])
</code></pre>
<table>
<thead>
<tr>
<th>التعبير</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td>قائمة</td>
</tr>
<tr>
<td><code>A</code></td>
<td><code>&quot;abc&quot;</code></td>
</tr>
<tr>
<td><code>B</code></td>
<td><code>&quot;a_b_c&quot;</code></td>
</tr>
<tr>
<td><code>''.join([1,2,3])</code></td>
<td><strong>error (خطأ)</strong></td>
</tr>
<tr>
<td><code>C</code></td>
<td><code>&quot;123&quot;</code> — نص!</td>
</tr>
</tbody>
</table>
<p><strong>ملاحظة المترجم:</strong> السطر الرابع في النصّ المستخرَج ناقص قوسًا إغلاقًا؛ اعتُمدت صياغته الصحيحة <code>''.join(['1','2','3'])</code> لأن الشرح يصف الناتج <code>&quot;123&quot;</code> نصًّا.</p>
<h2 id="slide-17-you-try-it-جرب-بنفسك"><bdi>Slide 17: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<p>اكتب دالة تحقّق هذه المواصفات:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">count_words</span>(<span class="hljs-params">sen</span>):
    <span class="hljs-string">&quot;&quot;&quot; sen is a string representing a sentence
    Returns how many words are in s (i.e. a word is a
    a sequence of characters between spaces. &quot;&quot;&quot;</span>
<span class="hljs-built_in">print</span>(count_words(<span class="hljs-string">&quot;Hello it&#x27;s me&quot;</span>))
</code></pre>
<h2 id="slide-18-a-few-interesting-list-operations-بعض-عمليات-القوائم-المهمة"><bdi>Slide 18: <strong>a few interesting list operations </bdi>(بعض عمليات القوائم المهمة)</strong></h2>
<ul>
<li>
<p><strong>إضافة عنصر إلى نهاية القائمة</strong> بـ <code>L.append(element)</code> — تُغيّر القائمة.</p>
</li>
<li>
<p><strong><code>sort()</code></strong></p>
</li>
</ul>
<pre><code class="language-python">L = [<span class="hljs-number">4</span>,<span class="hljs-number">2</span>,<span class="hljs-number">7</span>]
L.sort()
</code></pre>
<p>تُغيّر <code>L</code>.</p>
<ul>
<li><strong><code>reverse()</code></strong></li>
</ul>
<pre><code class="language-python">L = [<span class="hljs-number">4</span>,<span class="hljs-number">2</span>,<span class="hljs-number">7</span>]
L.reverse()
</code></pre>
<p>تُغيّر <code>L</code>.</p>
<ul>
<li><strong><code>sorted()</code></strong></li>
</ul>
<pre><code class="language-python">L = [<span class="hljs-number">4</span>,<span class="hljs-number">2</span>,<span class="hljs-number">7</span>]
L_new = <span class="hljs-built_in">sorted</span>(L)
</code></pre>
<p>تُرجِع نسخة مرتّبة من <code>L</code> (بلا تغيير في <code>L</code>!).</p>
<h2 id="slide-19-mutability-the-first-example-المثال-الأول"><bdi>Slide 19: <strong>mutability: the first example </bdi>(المثال الأول)</strong></h2>
<pre><code class="language-python">L=[<span class="hljs-number">9</span>,<span class="hljs-number">6</span>,<span class="hljs-number">0</span>,<span class="hljs-number">3</span>]
L.append(<span class="hljs-number">5</span>)

a = <span class="hljs-built_in">sorted</span>(L) <span class="hljs-comment"># returns a new sorted list, does not mutate L</span>

b = L.sort() <span class="hljs-comment"># mutates L to be [0,3,5,6,9] and returns None</span>

L.reverse()  <span class="hljs-comment"># mutates L to be [9,6,5,3,0] and returns None</span>
</code></pre>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة قبل</th>
<th>القيمة بعد</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>[9,6,0,3]</code></td>
<td><code>[9,6,0,3,5]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-20-mutability-executing-sort-تنفيذ-sort">Slide 20: <strong>mutability: executing <code>sort()</code> (تنفيذ <code>sort()</code>)</strong></h2>
<p>نفس الشيفرة، وبعد تنفيذ <code>b = L.sort()</code>:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code></td>
<td><code>[0,3,5,6,9]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-21-mutability-executing-lreverse-تنفيذ-lreverse">Slide 21: <strong>mutability: executing <code>L.reverse()</code> (تنفيذ <code>L.reverse()</code>)</strong></h2>
<p>نفس الشيفرة. اسم جديد في النطاق العام قيمته <code>None</code>، و<code>L</code> ما زالت <code>[0,3,5,6,9]</code> قبل تنفيذ <code>reverse</code>:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>b</code></td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>L</code></td>
<td><code>[0,3,5,6,9]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-22-mutability-executing-a-sortedl-تنفيذ-a-sortedl">Slide 22: <strong>mutability: executing <code>a = sorted(L)</code> (تنفيذ <code>a = sorted(L)</code>)</strong></h2>
<p>نفس الشيفرة. ظهر اسم جديد <code>a</code> في النطاق العام، و<code>L</code> صارت <code>[9,6,5,3,0]</code> بعد <code>reverse</code>:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>a</code></td>
<td><code>[0,3,5,6,9]</code> — القائمة الجديدة المرتّبة</td>
</tr>
<tr>
<td><code>b</code></td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>L</code></td>
<td><code>[9,6,5,3,0]</code></td>
</tr>
</tbody>
</table>
<p><strong>ملاحظة المترجم:</strong> يبيّن النصّ المستخرَج أن <code>a</code> تحتفظ بنسخة <code>[0,3,5,6,9]</code> من حين استُدعيت <code>sorted</code>، بينما <code>L</code> نفسها صارت <code>[9,6,5,3,0]</code> بعد <code>L.reverse()</code>. هذا هو الفرق الجوهري بين <code>sorted</code> و<code>sort</code> و<code>reverse</code>.</p>
<h2 id="slide-23-you-try-it-جرب-بنفسك"><bdi>Slide 23: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<p>اكتب دالة تحقّق هذه المواصفات:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sort_words</span>(<span class="hljs-params">sen</span>):
    <span class="hljs-string">&quot;&quot;&quot; sen is a string representing a sentence
    Returns a list containing all the words in sen but
    sorted in alphabetical order. &quot;&quot;&quot;</span>
<span class="hljs-built_in">print</span>(sort_words(<span class="hljs-string">&quot;look at this photograph&quot;</span>))
</code></pre>
<h2 id="slide-24-big-idea-الفكرة-الكبرى"><bdi>Slide 24: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<blockquote>
<p>الدوال ذات الـ <strong>side effects</strong> تُغيّر مُدخلاتها. ويمكنك أن تكتب مثلها بنفسك!</p>
</blockquote>
<h2 id="slide-25-lists-support-iteration-القوائم-تدعم-التكرار"><bdi>Slide 25: <strong>lists support iteration </bdi>(القوائم تدعم التكرار)</strong></h2>
<ul>
<li>لنكتب دالة تُغيّر مُدخلها.</li>
<li>مثال: تربيع كل عنصر في قائمة، مع تغيير القائمة الأصلية.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">square_list</span>(<span class="hljs-params">L</span>):
    <span class="hljs-keyword">for</span> elem <span class="hljs-keyword">in</span> L:
        <span class="hljs-comment"># ?? How to do L[index] = the square ??</span>
        <span class="hljs-comment"># ?? elem is an element in L, not the index :(</span>
</code></pre>
<ul>
<li>الحلول (سنتناول الخيار الثاني، جرّب البقية بنفسك):
<ul>
<li><strong>الخيار 1:</strong> أنشئ متغيّرًا جديدًا يمثّل الفهرس، يتهيّأ إلى <code>0</code> قبل الحلقة ويزداد بمقدار <code>1</code> داخل الحلقة.</li>
<li><strong>الخيار 2:</strong> مرّ على الفهرس لا على العنصر، واستعمل <code>L[index]</code> للحصول على العنصر.</li>
<li><strong>الخيار 3:</strong> استعمل <code>enumerate</code> في حلقة <code>for</code> (أترك لك البحث عن هذا الخيار)، أي <code>for i,e in enumerate(L)</code>.</li>
</ul>
</li>
</ul>
<h2 id="slide-26-lists-support-iteration-the-solution-الحل"><bdi>Slide 26: <strong>lists support iteration: the solution </bdi>(الحل)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">square_list</span>(<span class="hljs-params">L</span>):
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        L[i] = L[i]**<span class="hljs-number">2</span>
</code></pre>
<ul>
<li>لاحظ: لا يوجد <code>return</code>!</li>
</ul>
<h2 id="slide-27-trace-the-code-with-an-example-تتبع-الشيفرة-بمثال"><bdi>Slide 27: <strong>trace the code with an example </bdi>(تتبّع الشيفرة بمثال)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">square_list</span>(<span class="hljs-params">L</span>):
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        L[i] = L[i]**<span class="hljs-number">2</span>
</code></pre>
<p>نفترض أن <code>L</code> هي <code>[2,3,4]</code>:</p>
<table>
<thead>
<tr>
<th>الخطوة</th>
<th><code>i</code></th>
<th><code>L</code> بعد التغيير</th>
</tr>
</thead>
<tbody>
<tr>
<td>الأولى</td>
<td><code>0</code></td>
<td><code>[4, 3, 4]</code></td>
</tr>
<tr>
<td>الثانية</td>
<td><code>1</code></td>
<td><code>[4, 9, 4]</code></td>
</tr>
<tr>
<td>الثالثة</td>
<td><code>2</code></td>
<td><code>[4, 9, 16]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-28-trace-the-code-printing-before-and-after-طباعة-القبل-والبعد"><bdi>Slide 28: <strong>trace the code: printing before and after </bdi>(طباعة القبل والبعد)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">square_list</span>(<span class="hljs-params">L</span>):
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        L[i] = L[i]**<span class="hljs-number">2</span>

Lin = [<span class="hljs-number">2</span>,<span class="hljs-number">3</span>,<span class="hljs-number">4</span>]
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;before fcn call:&quot;</span>,Lin)  <span class="hljs-comment"># prints [2,3,4]</span>

square_list(Lin)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;after fcn call:&quot;</span>,Lin)   <span class="hljs-comment"># prints [4,9,16]</span>
</code></pre>
<h2 id="slide-29-big-idea-الفكرة-الكبرى"><bdi>Slide 29: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<blockquote>
<p>الدوال التي تُغيّر مُدخلها على الأرجح… مرّ على <code>len(L)</code> لا على <code>L</code>. وتُرجِع <code>None</code>، فلا حاجة لحفظ نتيجة استدعاء الدالة.</p>
</blockquote>
<h2 id="slide-30-mutation-التغيير"><bdi>Slide 30: <strong>mutation </bdi>(التغيير)</strong></h2>
<ul>
<li>القوائم <strong>mutable structures (بنى قابلة للتغيير)</strong>.</li>
<li>ولها مزايا كثيرة:
<ul>
<li>لنفترض أن لدي قائمة طويلة جدًا (مثلًا سجلات موظفين) وأريد تحديث عنصر واحد. بدون الـ <strong>mutation</strong> لما كنت مضطرًّا إلى نسخ القائمة كاملة، مع نسخة جديدة من ذلك السجل في الموضع الصحيح. البنية القابلة للتغيير تتيح لي تغيير ذلك العنصر وحده.</li>
</ul>
</li>
<li>لكن هذه القدرة قد تضيف تحدّيات غير متوقّعة.</li>
</ul>
<p><strong>ملاحظة المترجم:</strong> نُقل المعنى كاملًا، وسُبِقت كلمة «مزايا» بما يقابل <code>advantages</code> في الأصل.</p>
<h2 id="slide-31-tricky-examples-overview-لمحة-عامة-عن-الأمثلة-الصعبة"><bdi>Slide 31: <strong>tricky examples overview </bdi>(لمحة عامة عن الأمثلة الصعبة)</strong></h2>
<ul>
<li><strong>المثال الصعب 1:</strong> حلقة تمرّ على فهارس <code>L</code> وتُغيّر <code>L</code> في كل مرة (تضيف عناصر أكثر).</li>
<li><strong>المثال الصعب 2:</strong> حلقة تمرّ على عناصر <code>L</code> مباشرة وتُغيّر <code>L</code> في كل مرة (تضيف عناصر أكثر).</li>
<li><strong>المثال الصعب 3:</strong> حلقة تمرّ على عناصر <code>L</code> مباشرة لكنها تُعيد إسناد <code>L</code> إلى كائن جديد في كل مرة.</li>
<li><strong>المثال الصعب 4 (في المحاضرة القادمة):</strong> حلقة تمرّ على عناصر <code>L</code> مباشرة وتُغيّر <code>L</code> بإزالة عناصر.</li>
</ul>
<h2 id="slide-32-tricky-example-1-append-المثال-الصعب-1"><bdi>Slide 32: <strong>tricky example 1: append </bdi>(المثال الصعب 1)</strong></h2>
<ul>
<li><code>range</code> تُرجِع شيئًا يتصرّف مثل الصف (لكنه ليس صفًّا؛ فهي تُرجِع قيمة قابلة للتكرار — Iterable).</li>
<li>تُرجِع العنصر الأول، و<strong>iteration method (طريقة تكرار)</strong> تُولِّد بها العناصر التالية عند الحاجة.</li>
</ul>
<table>
<thead>
<tr>
<th>التعبير</th>
<th>المقابل التقريبي</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>range(4)</code></td>
<td>مثل الصف <code>(0,1,2,3)</code></td>
</tr>
<tr>
<td><code>range(2,9,2)</code></td>
<td>مثل الصف <code>(2,4,6,8)</code></td>
</tr>
</tbody>
</table>
<pre><code class="language-python">L = [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>,<span class="hljs-number">4</span>]

<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
    L.append(i)

<span class="hljs-built_in">print</span>(L)
</code></pre>
<p>لأن <code>len(L)</code> تُقيَّم مرة واحدة عند إنشاء كائن <code>range</code> القابل للتكرار، تتوقف الحلقة عند أربع تكرارات:</p>
<table>
<thead>
<tr>
<th>التكرار</th>
<th>حالة <code>L</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>الأولى</td>
<td><code>[1, 2, 3, 4, 0]</code></td>
</tr>
<tr>
<td>الثانية</td>
<td><code>[1, 2, 3, 4, 0, 1]</code></td>
</tr>
<tr>
<td>الثالثة</td>
<td><code>[1, 2, 3, 4, 0, 1, 2]</code></td>
</tr>
<tr>
<td>الرابعة</td>
<td><code>[1, 2, 3, 4, 0, 1, 2, 3]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-33-tricky-example-1-the-diagram-الرسم-البياني"><bdi>Slide 33: <strong>tricky example 1: the diagram </bdi>(الرسم البياني)</strong></h2>
<p>نفس الشيفرة، ومعها رسمة الكائنات:</p>
<table>
<thead>
<tr>
<th>الكائن/الاسم</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>(0,1,2,3)</code></td>
<td>كائن <code>range</code> الذي أنشأته <code>range(len(L))</code></td>
</tr>
<tr>
<td><code>i</code></td>
<td>متغيّر الحلقة، قيمته <code>3</code> في التكرار الأخير</td>
</tr>
<tr>
<td><code>L</code></td>
<td><code>[1,2,3,4,0,1,2,3]</code></td>
</tr>
<tr>
<td>الكائن الفعلي في الذاكرة</td>
<td><code>[1,2,3,4,0,1,2,3]</code></td>
</tr>
</tbody>
</table>
<p><strong>ملاحظة المترجم:</strong> الشرائح تعرض القيم على جانبي السطر: قائمة في الذاكرة وقيمة الاسم الذي يشير إليها. نُقلت الجداول أعلاه، وسطرا القائمة المبدئية <code>[1,2,3,4]</code> والقائمة النهائية <code>[1,2,3,4,0,1,2,3]</code> كلاهما حاضران في النصّ المستخرَج.</p>
<h2 id="slide-34-tricky-example-2-append-المثال-الصعب-2"><bdi>Slide 34: <strong>tricky example 2: append </bdi>(المثال الصعب 2)</strong></h2>
<ul>
<li>يبدو مشابهًا لكن…</li>
</ul>
<pre><code class="language-python">L = [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>,<span class="hljs-number">4</span>]
i = <span class="hljs-number">0</span>

<span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> L:
    L.append(i)
    i += <span class="hljs-number">1</span>

<span class="hljs-built_in">print</span>(L)
</code></pre>
<ul>
<li>في المثال السابق، كان <code>L</code> يُستعمَل عند البداية لإنشاء <code>range</code> قابل للتكرار؛ وفي هذا المثال، الحلقة تصل مباشرة إلى فهارس <code>L</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>التكرار</th>
<th><code>e</code></th>
<th>حالة <code>L</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>الأولى</td>
<td><code>1</code></td>
<td><code>[1, 2, 3, 4, 0]</code></td>
</tr>
<tr>
<td>الثانية</td>
<td><code>2</code></td>
<td><code>[1, 2, 3, 4, 0, 1]</code></td>
</tr>
<tr>
<td>الثالثة</td>
<td><code>3</code></td>
<td><code>[1, 2, 3, 4, 0, 1, 2]</code></td>
</tr>
<tr>
<td>الرابعة</td>
<td><code>4</code></td>
<td><code>[1, 2, 3, 4, 0, 1, 2, 3]</code></td>
</tr>
</tbody>
</table>
<p><strong>never stops (لا تتوقّف أبدًا)!</strong></p>
<p><strong>ملاحظة المترجم:</strong> جدول القيم لـ<code>e</code> أعلاه مستخرج من الأرقام الظاهرة في شريحة الرسم البياني لهذه الشريحة. والنتيجة النهائية للحلقة لا تنتهي لأن <code>len</code> القائمة تتزايد في كل دورة؛ وهذا هو سبب تسميتها «المثال الصعب 2» في الشريحة 31.</p>
<h2 id="slide-35-combining-lists-دمج-القوائم"><bdi>Slide 35: <strong>combining lists </bdi>(دمج القوائم)</strong></h2>
<ul>
<li>الـ <strong>concatenation (الضم)</strong> عبر المشغّل <code>+</code> ينشئ قائمة جديدة <strong>with copies (بنسخ)</strong>.</li>
<li>لتغيير القائمة استعمل <code>L.extend(some_list)</code> (نسخة من <code>some_list</code>).</li>
</ul>
<pre><code class="language-python">L1 = [<span class="hljs-number">2</span>,<span class="hljs-number">1</span>,<span class="hljs-number">3</span>]
L2 = [<span class="hljs-number">4</span>,<span class="hljs-number">5</span>,<span class="hljs-number">6</span>]
L3 = L1 + L2
</code></pre>
<ul>
<li><code>L3</code> هي <code>[2,1,3,4,5,6]</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L1</code></td>
<td><code>[2,1,3]</code></td>
</tr>
<tr>
<td><code>L2</code></td>
<td><code>[4,5,6]</code></td>
</tr>
<tr>
<td><code>L3</code></td>
<td><code>[2,1,3,4,5,6]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-36-combining-lists-using-extend-استعمال-extend"><bdi>Slide 36: <strong>combining lists: using <code>extend</code> </bdi>(استعمال <code>extend</code>)</strong></h2>
<p>نفس الشيفرة، مع:</p>
<pre><code class="language-python">L1.extend([<span class="hljs-number">0</span>,<span class="hljs-number">6</span>])
</code></pre>
<ul>
<li><code>L3</code> ما زالت <code>[2,1,3,4,5,6]</code>.</li>
<li>صارت <code>L1</code> هي <code>[2,1,3,0,6]</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L1</code></td>
<td><code>[2,1,3,0,6]</code></td>
</tr>
<tr>
<td><code>L2</code></td>
<td><code>[4,5,6]</code></td>
</tr>
<tr>
<td><code>L3</code></td>
<td><code>[2,1,3,4,5,6]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-37-combining-lists-a-list-inside-a-list-قائمة-داخل-قائمة"><bdi>Slide 37: <strong>combining lists: a list inside a list </bdi>(قائمة داخل قائمة)</strong></h2>
<p>نفس الشيفرة، مع:</p>
<pre><code class="language-python">L1.extend([<span class="hljs-number">0</span>,<span class="hljs-number">6</span>])
L2.extend([[<span class="hljs-number">1</span>,<span class="hljs-number">2</span>],[<span class="hljs-number">3</span>,<span class="hljs-number">4</span>]])
</code></pre>
<ul>
<li>صارت <code>L2</code> هي <code>[4,5,6,[1,2],[3,4]]</code>.</li>
</ul>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L1</code></td>
<td><code>[2,1,3,0,6]</code></td>
</tr>
<tr>
<td><code>L2</code></td>
<td><code>[4,5,6,[1,2],[3,4]]</code></td>
</tr>
<tr>
<td><code>L3</code></td>
<td><code>[2,1,3,4,5,6]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-38-tricky-example-3-combining-الدمج"><bdi>Slide 38: <strong>tricky example 3: combining </bdi>(الدمج)</strong></h2>
<pre><code class="language-python">L = [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>,<span class="hljs-number">4</span>]

<span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> L:
    L = L + L

<span class="hljs-built_in">print</span>(L)
</code></pre>
<table>
<thead>
<tr>
<th>التكرار</th>
<th><code>L</code> الجديدة</th>
</tr>
</thead>
<tbody>
<tr>
<td>الأولى</td>
<td><code>[1, 2, 3, 4, 1, 2, 3, 4]</code></td>
</tr>
<tr>
<td>الثانية</td>
<td><code>[1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4]</code></td>
</tr>
<tr>
<td>الثالثة</td>
<td>32 عنصرًا: تكرار <code>1, 2, 3, 4</code> ثماني مرات</td>
</tr>
<tr>
<td>الرابعة</td>
<td>64 عنصرًا: تكرار <code>1, 2, 3, 4</code> ستَّ عشرة مرة</td>
</tr>
</tbody>
</table>
<h2 id="slide-39-tricky-example-3-diagram-after-the-first-iteration-الرسم-البياني-بعد-الـ-iteration-الأول"><bdi>Slide 39: <strong>tricky example 3: diagram after the first iteration </bdi>(الرسم البياني بعد الـ iteration الأول)</strong></h2>
<p>نفس الشيفرة. القيم بعد التكرار الأول:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>e</code></td>
<td><code>1</code></td>
</tr>
<tr>
<td><code>L</code> (القائمة القديمة في الذاكرة)</td>
<td><code>[1,2,3,4]</code></td>
</tr>
<tr>
<td><code>L</code> (القيمة الجديدة)</td>
<td><code>[1,2,3,4,1,2,3,4]</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-40-tricky-example-3-diagram-after-the-second-iteration-الرسم-البياني-بعد-الـ-iteration-الثاني"><bdi>Slide 40: <strong>tricky example 3: diagram after the second iteration </bdi>(الرسم البياني بعد الـ iteration الثاني)</strong></h2>
<p>نفس الشيفرة. القيم بعد التكرار الثاني:</p>
<table>
<thead>
<tr>
<th>الاسم / الكائن</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>e</code></td>
<td><code>1</code></td>
</tr>
<tr>
<td>القائمة القديمة في الذاكرة</td>
<td><code>[1,2,3,4]</code></td>
</tr>
<tr>
<td><code>L</code> الحالية</td>
<td><code>[1,2,3,4,1,2,3,4]</code></td>
</tr>
<tr>
<td><code>L</code> الجديدة</td>
<td>16 عنصرًا: تكرار <code>1,2,3,4</code> أربع مرات</td>
</tr>
</tbody>
</table>
<h2 id="slide-41-tricky-example-3-diagram-after-the-third-iteration-الرسم-البياني-بعد-الـ-iteration-الثالث"><bdi>Slide 41: <strong>tricky example 3: diagram after the third iteration </bdi>(الرسم البياني بعد الـ iteration الثالث)</strong></h2>
<p>نفس الشيفرة. القيم بعد التكرار الثالث:</p>
<table>
<thead>
<tr>
<th>الاسم / الكائن</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>e</code></td>
<td><code>1</code></td>
</tr>
<tr>
<td><code>L</code> الحالية</td>
<td>16 عنصرًا: تكرار <code>1,2,3,4</code> أربع مرات</td>
</tr>
<tr>
<td><code>L</code> الجديدة</td>
<td>32 عنصرًا: تكرار <code>1,2,3,4</code> ثماني مرات</td>
</tr>
</tbody>
</table>
<h2 id="slide-42-tricky-example-3-diagram-after-the-fourth-iteration-الرسم-البياني-بعد-الـ-iteration-الرابع"><bdi>Slide 42: <strong>tricky example 3: diagram after the fourth iteration </bdi>(الرسم البياني بعد الـ iteration الرابع)</strong></h2>
<p>نفس الشيفرة. القيم بعد التكرار الرابع:</p>
<table>
<thead>
<tr>
<th>الاسم / الكائن</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>L</code> الحالية</td>
<td>32 عنصرًا: تكرار <code>1,2,3,4</code> ثماني مرات</td>
</tr>
<tr>
<td><code>L</code> الجديدة</td>
<td>64 عنصرًا: تكرار <code>1,2,3,4</code> ستَّ عشرة مرة</td>
</tr>
</tbody>
</table>
<h2 id="slide-43-empty-out-a-list-and-check-that-its-the-same-object-إفراغ-قائمة-والتأكد-من-أنها-الكائن-نفسه"><bdi>Slide 43: <strong>empty out a list and check that it's the same object </bdi>(إفراغ قائمة والتأكّد من أنها الكائن نفسه)</strong></h2>
<ul>
<li>يمكنك تغيير قائمة لإزالة كل عناصرها.</li>
<li>هذا <strong>لا ينشئ</strong> قائمة فارغة جديدة!</li>
</ul>
<p>استعمل <code>L.clear()</code>.</p>
<p>كيف تتحقّق من أنها الكائن نفسه في الذاكرة؟ استعمل الدالة <code>id()</code>.</p>
<p>جرّب هذا في الـ <strong>console (الطرفية)</strong>:</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span>L = [<span class="hljs-number">4</span>,<span class="hljs-number">5</span>,<span class="hljs-number">6</span>]
<span class="hljs-meta">&gt;&gt;&gt; </span>L.append(<span class="hljs-number">8</span>)
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">id</span>(L)
<span class="hljs-meta">&gt;&gt;&gt; </span>L.clear()
<span class="hljs-meta">&gt;&gt;&gt; </span>L = []
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">id</span>(L)
</code></pre>
<p><strong>ملاحظة المترجم:</strong> الشريحة تعرض <code>id(L)</code> بعد كل خطوة من هذه السلسلة؛ والأرقام المعروضة لقيم <code>id</code> في الأصل لم يحفظها النصّ المستخرَج، ولذلك لم تُنقل هنا ولم يُخمَّن شيء عنها. الفكرة التي يعلّمها المثال أن <code>L.clear()</code> يُبقي <code>id(L)</code> كما هو، بينما <code>L = []</code> يعطي <code>id</code> مختلفًا.</p>
<h2 id="slide-44-summary-الخلاصة"><bdi>Slide 44: <strong>summary </bdi>(الخلاصة)</strong></h2>
<ul>
<li>القوائم والصفوف توفّر طريقة لتنظيم البيانات تدعم طبيعيًّا <strong>iterative functions (الدوال التكرارية)</strong>.</li>
<li>الصفوف <strong>immutable</strong> مثل النصوص:
<ul>
<li>الصفوف مفيدة حين تكون لديك بيانات لا تحتاج إلى تغيير، مثل <code>(خط العرض، خط الطول)</code> أو <code>(رقم الصفحة، رقم السطر)</code>.</li>
</ul>
</li>
<li>القوائم <strong>mutable</strong>:
<ul>
<li>يمكنك تعديل الكائن بتغيير عنصر عند فهرس.</li>
<li>يمكنك تعديل الكائن بإضافة عناصر إلى النهاية.</li>
<li>سنرى عمليات كثيرة أخرى على القوائم في المحاضرة القادمة.</li>
<li>القوائم مفيدة في الحالات الديناميكية، مثل قائمة أفضل 40 أغنية يوميًا أو قائمة الأفلام التي شُوهدت مؤخّرًا.</li>
</ul>
</li>
</ul>
<h2 id="slide-45-mit-opencourseware-بيانات-النشر"><bdi>Slide 45: <strong>MIT OpenCourseWare </bdi>(بيانات النشر)</strong></h2>
<p>https://ocw.mit.edu</p>
<p>مقرر 6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python، خريف 2022.</p>
<p>للاطّلاع على كيفية الاستشهاد بهذه المواد أو على شروط الاستخدام: https://ocw.mit.edu/terms.</p>
`,i={book:n,chapter:t,chapterTitle:e,slug:s,title:d,headings:o,html:a};export{n as book,t as chapter,e as chapterTitle,i as default,o as headings,a as html,s as slug,d as title};
