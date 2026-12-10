const n="mit-6100l",t="lecture-09",e="المحاضرة 9: دوال Lambda، والصفوف (Tuples)، والقوائم (Lists)",d="notes",s="المحاضرة 9: دوال Lambda، والصفوف (Tuples)، والقوائم (Lists)",o=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-lambda-functions-tuples-and-lists-دوال-lambda-والصفوف-والقوائم",text:"Slide 1: lambda functions, tuples and lists (دوال Lambda والصفوف والقوائم)"},{depth:2,id:"slide-2-from-last-time-من-المحاضرة-السابقة",text:"Slide 2: from last time (من المحاضرة السابقة)"},{depth:2,id:"slide-3-anonymous-functions-الدوال-المجهولة",text:"Slide 3: anonymous functions (الدوال المجهولة)"},{depth:2,id:"slide-4-anonymous-functions-the-call-الاستدعاء",text:"Slide 4: anonymous functions: the call (الاستدعاء)"},{depth:2,id:"slide-5-you-try-it-جرب-بنفسك",text:"Slide 5: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-6-you-try-it-global-environment-البيئة-العامة",text:"Slide 6: you try it: global environment (البيئة العامة)"},{depth:2,id:"slide-7-you-try-it-dotwice-environment-بيئة-dotwice",text:"Slide 7: you try it: do_twice environment (بيئة do_twice)"},{depth:2,id:"slide-8-you-try-it-executing-the-first-inner-call-تنفيذ-الاستدعاء-الداخلي-الأول",text:"Slide 8: you try it: executing the first inner call (تنفيذ الاستدعاء الداخلي الأول)"},{depth:2,id:"slide-9-you-try-it-x-changes-value-تغير-قيمة-x",text:"Slide 9: you try it: x changes value (تغيّر قيمة x)"},{depth:2,id:"slide-10-you-try-it-returning-the-first-result-عودة-النتيجة-الأولى",text:"Slide 10: you try it: returning the first result (عودة النتيجة الأولى)"},{depth:2,id:"slide-11-you-try-it-the-final-result-النتيجة-النهائية",text:"Slide 11: you try it: the final result (النتيجة النهائية)"},{depth:2,id:"slide-12-you-try-it-what-gets-printed-ما-الذي-يطبع",text:"Slide 12: you try it: what gets printed? (ما الذي يُطبع؟)"},{depth:2,id:"slide-13-tuples-الصفوف",text:"Slide 13: tuples (الصفوف)"},{depth:2,id:"slide-14-a-new-data-type-نوع-بيانات-جديد",text:"Slide 14: a new data type (نوع بيانات جديد)"},{depth:2,id:"slide-15-tuples-continued-الصفوف-تابع",text:"Slide 15: tuples, continued (الصفوف، تابع)"},{depth:2,id:"slide-16-indices-and-slicing-الفهرسة-والتقطيع",text:"Slide 16: indices and slicing (الفهرسة والتقطيع)"},{depth:2,id:"slide-17-tuples-swap-variable-values-تبديل-قيم-متغيرين",text:"Slide 17: tuples: swap variable values (تبديل قيم متغيّرين)"},{depth:2,id:"slide-18-tuples-returning-more-than-one-value-إرجاع-أكثر-من-قيمة",text:"Slide 18: tuples: returning more than one value (إرجاع أكثر من قيمة)"},{depth:2,id:"slide-19-big-idea-الفكرة-الكبرى",text:"Slide 19: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-20-you-try-it-جرب-بنفسك",text:"Slide 20: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-21-variable-number-of-arguments-عدد-متغير-من-الوسائط",text:"Slide 21: variable number of arguments (عدد متغيّر من الوسائط)"},{depth:2,id:"slide-22-lists-القوائم",text:"Slide 22: lists (القوائم)"},{depth:2,id:"slide-23-lists-continued-القوائم-تابع",text:"Slide 23: lists, continued (القوائم، تابع)"},{depth:2,id:"slide-24-indices-and-ordering-الفهرسة-والترتيب",text:"Slide 24: indices and ordering (الفهرسة والترتيب)"},{depth:2,id:"slide-25-iterating-over-a-list-المرور-على-عناصر-القائمة",text:"Slide 25: iterating over a list (المرور على عناصر القائمة)"},{depth:2,id:"slide-26-iterating-over-a-list-inside-a-function-داخل-دالة",text:"Slide 26: iterating over a list: inside a function (داخل دالة)"},{depth:2,id:"slide-27-lists-support-iteration-القوائم-تدعم-التكرار",text:"Slide 27: lists support iteration (القوائم تدعم التكرار)"},{depth:2,id:"slide-28-you-try-it-جرب-بنفسك",text:"Slide 28: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-29-summary-الخلاصة",text:"Slide 29: summary (الخلاصة)"},{depth:2,id:"slide-30-mit-opencourseware-بيانات-النشر",text:"Slide 30: MIT OpenCourseWare (بيانات النشر)"}],l=`<h1><bdi>Lambda functions, tuples and lists </bdi>(دوال Lambda والصفوف والقوائم)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong>آنا بيل (Ana Bell)</strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-9-lambda-functions-tuples-and-lists/">صفحة المحاضرة الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec09_pdf/">صفحة الشرائح الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec09.pdf">ملف الشرائح الأصلي، PDF</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec09_code.py">ملف شيفرة المحاضرة الأصلي</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec09/">تفريغ المحاضرة على OCW</a> (النسخة الإنجليزية الرسمية).</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. شرائح تتبّع الـ <strong>environment (البيئة)</strong> تتكرّر فيها الشيفرة نفسها مع جداول جديدة؛ نُقلت كل شريحة على حدة مع جدولها. الشرائح التي تبني الشيفرة تدريجيًّا نُقلت إلى جداول تحافظ على تسلسلها. الشيفرة والشفرة الوهمية محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات.</p>
<h2 id="slide-1-lambda-functions-tuples-and-lists-دوال-lambda-والصفوف-والقوائم"><bdi>Slide 1: <strong>lambda functions, tuples and lists </bdi>(دوال Lambda والصفوف والقوائم)</strong></h2>
<p>نزّل الشرائح وملفات <code>.py</code> لمتابعة الشرح.</p>
<p>6.100L، المحاضرة 9 — آنا بيل (Ana Bell).</p>
<h2 id="slide-2-from-last-time-من-المحاضرة-السابقة"><bdi>Slide 2: <strong>from last time </bdi>(من المحاضرة السابقة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">apply</span>(<span class="hljs-params">criteria,n</span>):
    <span class="hljs-string">&quot;&quot;&quot;
    * criteria: function that takes in a number and returns a bool
    * n: an int
    Returns how many ints from 0 to n (inclusive) match the
    criteria (i.e. return True when run with criteria) &quot;&quot;&quot;</span>
    count = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n+<span class="hljs-number">1</span>):
        <span class="hljs-keyword">if</span> criteria(i):
            count += <span class="hljs-number">1</span>
    <span class="hljs-keyword">return</span> count

<span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params">x</span>):
    <span class="hljs-keyword">return</span> x%<span class="hljs-number">2</span>==<span class="hljs-number">0</span>

<span class="hljs-built_in">print</span>(apply(is_even,<span class="hljs-number">10</span>))
</code></pre>
<h2 id="slide-3-anonymous-functions-الدوال-المجهولة"><bdi>Slide 3: <strong>anonymous functions </bdi>(الدوال المجهولة)</strong></h2>
<ul>
<li>أحيانًا لا نريد تسمية الدوال، خصوصًا البسيطة منها. هذه الدالة مثال جيد:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params">x</span>):
    <span class="hljs-keyword">return</span> x%<span class="hljs-number">2</span>==<span class="hljs-number">0</span>
</code></pre>
<ul>
<li>يمكن استعمال <strong>anonymous procedure (إجراء مجهول)</strong> باستخدام <code>lambda</code>:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">lambda</span> x: x%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>
</code></pre>
<table>
<thead>
<tr>
<th>الجزء</th>
<th>المقابل في صيغة <code>def</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>x</code></td>
<td><strong>parameter (المعامل)</strong></td>
</tr>
<tr>
<td><code>x%2 == 0</code></td>
<td><strong>body of lambda (جسم دالة lambda)</strong></td>
</tr>
<tr>
<td>—</td>
<td>لا توجد الكلمة المفتاحية <code>return</code></td>
</tr>
</tbody>
</table>
<ul>
<li>تنشئ <code>lambda</code> كائن إجراء أو دالة، لكنها ببساطة <strong>لا تربط به اسمًا</strong>.</li>
</ul>
<h2 id="slide-4-anonymous-functions-the-call-الاستدعاء"><bdi>Slide 4: <strong>anonymous functions: the call </bdi>(الاستدعاء)</strong></h2>
<ul>
<li>استدعاء دالة باسمها:</li>
</ul>
<pre><code class="language-python">apply( is_even , <span class="hljs-number">10</span> )
</code></pre>
<ul>
<li>استدعاء دالة بدالة مجهولة كوسيط:</li>
</ul>
<pre><code class="language-python">apply( <span class="hljs-keyword">lambda</span> x: x%<span class="hljs-number">2</span> == <span class="hljs-number">0</span> , <span class="hljs-number">10</span> )
</code></pre>
<ul>
<li>دالة <code>lambda</code> لـ<strong>one-time use (الاستعمال مرة واحدة)</strong>. لا يمكن إعادة استعمالها لأنها بلا اسم!</li>
</ul>
<h2 id="slide-5-you-try-it-جرب-بنفسك"><bdi>Slide 5: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<p>ماذا يطبع هذا؟</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">do_twice</span>(<span class="hljs-params">n, fn</span>):
    <span class="hljs-keyword">return</span> fn(fn(n))

<span class="hljs-built_in">print</span>(do_twice(<span class="hljs-number">3</span>, <span class="hljs-keyword">lambda</span> x: x**<span class="hljs-number">2</span>))
</code></pre>
<h2 id="slide-6-you-try-it-global-environment-البيئة-العامة"><bdi>Slide 6: <strong>you try it: global environment </bdi>(البيئة العامة)</strong></h2>
<p>الشيفرة نفسها، وجدول البيئة العامة:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>do_twice</code></td>
<td>function object</td>
</tr>
</tbody>
</table>
<h2 id="slide-7-you-try-it-dotwice-environment-بيئة-dotwice"><bdi>Slide 7: <strong>you try it: <code>do_twice</code> environment </bdi>(بيئة <code>do_twice</code>)</strong></h2>
<p>الشيفرة نفسها، وأُنشئت بيئة جديدة اسمها <code>do_twice environment</code> وطابِقت المعاملات الصورية:</p>
<table>
<thead>
<tr>
<th>البيئة</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>Global environment</td>
<td><code>do_twice</code></td>
<td>function object</td>
</tr>
<tr>
<td>do_twice environment</td>
<td><code>n</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td>do_twice environment</td>
<td><code>fn</code></td>
<td><code>lambda x: x**2</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-8-you-try-it-executing-the-first-inner-call-تنفيذ-الاستدعاء-الداخلي-الأول"><bdi>Slide 8: <strong>you try it: executing the first inner call </bdi>(تنفيذ الاستدعاء الداخلي الأول)</strong></h2>
<p>الشيفرة نفسها، وجداول الشريحة 7، وقد ظهر اسم جديد:</p>
<table>
<thead>
<tr>
<th>البيئة</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>do_twice environment</td>
<td>—</td>
<td><code>lambda x: x**2</code> environment — بيئتان جديدتان متطابقتان</td>
</tr>
<tr>
<td>do_twice environment</td>
<td>—</td>
<td><code>x</code> في كلٍّ منهما قيمته <code>???</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-9-you-try-it-x-changes-value-تغير-قيمة-x"><bdi>Slide 9: <strong>you try it: <code>x</code> changes value </bdi>(تغيّر قيمة <code>x</code>)</strong></h2>
<p>الشيفرة نفسها. صار في كل من بيئتَي <code>lambda x: x**2</code> اسم <code>x</code>، وأحدهما صار <code>9</code> والآخر ما زال <code>???</code>:</p>
<table>
<thead>
<tr>
<th>البيئة</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>Global environment</td>
<td><code>do_twice</code></td>
<td>function object</td>
</tr>
<tr>
<td>do_twice environment</td>
<td><code>n</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td>do_twice environment</td>
<td><code>fn</code></td>
<td><code>lambda x: x**2</code></td>
</tr>
<tr>
<td>lambda x: x**2 environment</td>
<td><code>x</code></td>
<td><code>9</code></td>
</tr>
<tr>
<td>lambda x: x**2 environment</td>
<td><code>x</code></td>
<td><code>???</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-10-you-try-it-returning-the-first-result-عودة-النتيجة-الأولى"><bdi>Slide 10: <strong>you try it: returning the first result </bdi>(عودة النتيجة الأولى)</strong></h2>
<p>الشريحة نفسها. أُرجِع <code>9</code> من البيئة الأولى، وصار في البيئة الثانية <code>x = 10</code>:</p>
<table>
<thead>
<tr>
<th>البيئة</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>Global environment</td>
<td><code>do_twice</code></td>
<td>function object</td>
</tr>
<tr>
<td>do_twice environment</td>
<td><code>n</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td>do_twice environment</td>
<td><code>fn</code></td>
<td><code>lambda x: x**2</code></td>
</tr>
<tr>
<td>lambda x: x**2 environment</td>
<td><code>x</code></td>
<td><code>10</code></td>
</tr>
</tbody>
</table>
<p>مع عبارة <code>Returns 9</code> بجوار البيئة التي أعادت <code>9</code>.</p>
<h2 id="slide-11-you-try-it-the-final-result-النتيجة-النهائية"><bdi>Slide 11: <strong>you try it: the final result </bdi>(النتيجة النهائية)</strong></h2>
<p>الشيفرة نفسها. صارت القيمة في بيئتَي <code>lambda</code> هي <code>81</code> و<code>99</code> على التوالي:</p>
<table>
<thead>
<tr>
<th>البيئة</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>lambda x: x**2 environment</td>
<td><code>x</code></td>
<td><code>99</code></td>
</tr>
</tbody>
</table>
<p>مع عبارة <code>Returns 81</code> بجوار البيئة التي أعادت <code>81</code>.</p>
<h2 id="slide-12-you-try-it-what-gets-printed-ما-الذي-يطبع"><bdi>Slide 12: <strong>you try it: what gets printed? </bdi>(ما الذي يُطبع؟)</strong></h2>
<p>الشيفرة نفسها. النطاق العام فيه عبارة <code>PRINTS 81</code> بجوار <code>do_twice</code>:</p>
<table>
<thead>
<tr>
<th>البيئة</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>Global environment</td>
<td><code>do_twice</code></td>
<td>function object — بجواره <code>PRINTS 81</code></td>
</tr>
</tbody>
</table>
<p>مع عبارة <code>Returns 81</code> بجوار بيئة <code>do_twice</code>.</p>
<p><strong>ملاحظة المترجم:</strong> الشرائح 5 إلى 12 تخطّط لتسلسل البيئة كاملًا. الجداول أعلاه تحفظ التسلسل: <code>n = 3</code>، ثم <code>fn = lambda x: x**2</code>، ثم الاستدعاء الداخلي ينتج <code>9</code>، ثم <code>81</code>، ثم <code>99</code>، ثم الدالة تُرجِع <code>81</code>، ثم <code>print</code> يطبع <code>81</code>.</p>
<h2 id="slide-13-tuples-الصفوف"><bdi>Slide 13: <strong>tuples </bdi>(الصفوف)</strong></h2>
<p>شريحة فاصلة تعلن موضوعًا جديدًا.</p>
<h2 id="slide-14-a-new-data-type-نوع-بيانات-جديد"><bdi>Slide 14: <strong>a new data type </bdi>(نوع بيانات جديد)</strong></h2>
<ul>
<li>رأينا <strong>scalar types (الأنواع العددية)</strong>: <code>int</code> و<code>float</code> و<code>bool</code>.</li>
<li>رأينا نوعًا مركّبًا واحدًا: الـ <strong>string (النص)</strong>.</li>
<li>نريد تقديم أنواع بيانات مركّبة أكثر عمومية:
<ul>
<li><strong>indexed sequences (تسلسلات مفهرسة)</strong> من عناصر، وقد تكون هذه العناصر بدورها بنى مركّبة.</li>
<li>الـ <strong>tuples</strong> — <strong>immutable (غير قابلة للتغيير)</strong>.</li>
<li>الـ <strong>lists (القوائم)</strong> — <strong>mutable (قابلة للتغيير)</strong>.</li>
</ul>
</li>
<li>في المحاضرة القادمة سنستكشف أفكار:
<ul>
<li><strong>mutability (قابلية التغيير)</strong>.</li>
<li><strong>aliasing (الأسماء المستعارة)</strong>.</li>
<li><strong>cloning (الاستنساخ)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-15-tuples-continued-الصفوف-تابع"><bdi>Slide 15: <strong>tuples, continued </bdi>(الصفوف، تابع)</strong></h2>
<ul>
<li>تسلسل <strong>ordered (مرتَّب)</strong> من الكائنات، <strong>indexable (قابل للفهرسة)</strong>.</li>
<li>الكائنات يمكن أن تكون من أي نوع: <code>int</code> أو نص أو صف أو صف من صفوف أو ما شابه.</li>
<li>لا يمكن تغيير قيم العناصر، فهي <strong>immutable</strong>.</li>
</ul>
<pre><code class="language-python">te = ()
ts = (<span class="hljs-number">2</span>,)

t = (<span class="hljs-number">2</span>, <span class="hljs-string">&quot;mit&quot;</span>, <span class="hljs-number">3</span>)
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
<td><code>t[0]</code></td>
<td>يُقيَّم إلى <code>2</code></td>
</tr>
<tr>
<td><code>(2,&quot;mit&quot;,3) + (5,6)</code></td>
<td>يُقيَّم إلى صف جديد <code>(2,&quot;mit&quot;,3,5,6)</code></td>
</tr>
<tr>
<td><code>t[1:2]</code></td>
<td><strong>slice tuple (صف مُقطَّع)</strong>، يُقيَّم إلى <code>(&quot;mit&quot;,)</code></td>
</tr>
<tr>
<td><code>t[1:3]</code></td>
<td>صف مُقطَّع، يُقيَّم إلى <code>(&quot;mit&quot;,3)</code></td>
</tr>
<tr>
<td><code>len(t)</code></td>
<td>يُقيَّم إلى <code>3</code></td>
</tr>
<tr>
<td><code>max((3,5,0))</code></td>
<td>يُقيَّم إلى <code>5</code></td>
</tr>
<tr>
<td><code>t[1] = 4</code></td>
<td>يعطي خطأ: لا يمكن تعديل الكائن</td>
</tr>
</tbody>
</table>
<h2 id="slide-16-indices-and-slicing-الفهرسة-والتقطيع"><bdi>Slide 16: <strong>indices and slicing </bdi>(الفهرسة والتقطيع)</strong></h2>
<pre><code class="language-python">seq = (<span class="hljs-number">2</span>,<span class="hljs-string">&#x27;a&#x27;</span>,<span class="hljs-number">4</span>,(<span class="hljs-number">1</span>,<span class="hljs-number">2</span>))
</code></pre>
<table>
<thead>
<tr>
<th>الفهرس</th>
<th>0</th>
<th>1</th>
<th>2</th>
<th>3</th>
</tr>
</thead>
<tbody>
<tr>
<td>العنصر</td>
<td><code>2</code></td>
<td><code>'a'</code></td>
<td><code>4</code></td>
<td><code>(1,2)</code></td>
</tr>
</tbody>
</table>
<pre><code class="language-python"><span class="hljs-built_in">print</span>(<span class="hljs-built_in">len</span>(seq))
<span class="hljs-built_in">print</span>(seq[<span class="hljs-number">3</span>])
<span class="hljs-built_in">print</span>(seq[-<span class="hljs-number">1</span>])
<span class="hljs-built_in">print</span>(seq[<span class="hljs-number">3</span>][<span class="hljs-number">0</span>])
<span class="hljs-built_in">print</span>(seq[<span class="hljs-number">4</span>])
</code></pre>
<p>المُخرَج بالترتيب: <code>4</code> ثم <code>(1,2)</code> ثم <code>(1,2)</code> ثم <code>1</code> ثم <strong>error (خطأ)</strong>.</p>
<pre><code class="language-python"><span class="hljs-built_in">print</span>(seq[<span class="hljs-number">1</span>])
<span class="hljs-built_in">print</span>(seq[-<span class="hljs-number">2</span>:])
<span class="hljs-built_in">print</span>(seq[<span class="hljs-number">1</span>:<span class="hljs-number">4</span>:<span class="hljs-number">2</span>])
<span class="hljs-built_in">print</span>(seq[:-<span class="hljs-number">1</span>])
<span class="hljs-built_in">print</span>(seq[<span class="hljs-number">1</span>:<span class="hljs-number">3</span>])
</code></pre>
<p>المُخرَج بالترتيب:</p>
<table>
<thead>
<tr>
<th>التعبير</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>seq[1]</code></td>
<td><code>'a'</code></td>
</tr>
<tr>
<td><code>seq[-2:]</code></td>
<td><code>(4,(1,2))</code></td>
</tr>
<tr>
<td><code>seq[1:4:2]</code></td>
<td><code>('a',(1,2))</code></td>
</tr>
<tr>
<td><code>seq[:-1]</code></td>
<td><code>(2,'a',4)</code></td>
</tr>
<tr>
<td><code>seq[1:3]</code></td>
<td><code>('a',4)</code></td>
</tr>
</tbody>
</table>
<pre><code class="language-python"><span class="hljs-keyword">for</span> e <span class="hljs-keyword">in</span> seq:
    <span class="hljs-built_in">print</span>(e)
</code></pre>
<p>المُخرَج بالترتيب: <code>2</code> ثم <code>a</code> ثم <code>4</code> ثم <code>(1,2)</code>.</p>
<h2 id="slide-17-tuples-swap-variable-values-تبديل-قيم-متغيرين"><bdi>Slide 17: <strong>tuples: swap variable values </bdi>(تبديل قيم متغيّرين)</strong></h2>
<ul>
<li>تُستخدم الصفوف بسهولة لتبديل قيم المتغيّرات.</li>
</ul>
<p>الشرائح تبني هذه الحالة خطوة بخطوة:</p>
<table>
<thead>
<tr>
<th>الخطوة</th>
<th>السطر</th>
<th>الحالة بعد التنفيذ</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td><code>x = 1</code></td>
<td><code>x = 1</code></td>
</tr>
<tr>
<td>2</td>
<td><code>y = 2</code></td>
<td><code>x = 1</code> و<code>y = 2</code></td>
</tr>
<tr>
<td>3</td>
<td><code>temp = x</code></td>
<td><code>x = 1</code> و<code>y = 2</code> و<code>temp = 1</code></td>
</tr>
<tr>
<td>4</td>
<td><code>x = y</code></td>
<td><code>x = 2</code> و<code>y = 2</code> و<code>temp = 1</code></td>
</tr>
<tr>
<td>5</td>
<td><code>y = temp</code></td>
<td><code>x = 2</code> و<code>y = 1</code> و<code>temp = 1</code></td>
</tr>
</tbody>
</table>
<p>وبدلًا من ذلك يمكن كتابة سطر واحد:</p>
<pre><code class="language-python">x = <span class="hljs-number">1</span>
y = <span class="hljs-number">2</span>
(x, y) = (y, x)
</code></pre>
<h2 id="slide-18-tuples-returning-more-than-one-value-إرجاع-أكثر-من-قيمة"><bdi>Slide 18: <strong>tuples: returning more than one value </bdi>(إرجاع أكثر من قيمة)</strong></h2>
<ul>
<li>تُستخدم لإرجاع أكثر من قيمة من دالة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">quotient_and_remainder</span>(<span class="hljs-params">x, y</span>):
    q = x // y
    r = x % y
    <span class="hljs-keyword">return</span> (q, r)

both = quotient_and_remainder(<span class="hljs-number">10</span>,<span class="hljs-number">3</span>)
(quot, rem) = quotient_and_remainder(<span class="hljs-number">5</span>,<span class="hljs-number">2</span>)
</code></pre>
<h2 id="slide-19-big-idea-الفكرة-الكبرى"><bdi>Slide 19: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<blockquote>
<p>إرجاع كائن واحد (صف) يتيح لك إرجاع قيم متعددة (عناصر الصف).</p>
</blockquote>
<h2 id="slide-20-you-try-it-جرب-بنفسك"><bdi>Slide 20: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>اكتب دالة تحقّق هذه المواصفات.</li>
<li>تلميح: تذكّر كيف تتحقّق من وجود محرف داخل نص؟</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">char_counts</span>(<span class="hljs-params">s</span>):
    <span class="hljs-string">&quot;&quot;&quot; s is a string of lowercase chars
    Return a tuple where the first element is the
    number of vowels in s and the second element
    is the number of consonants in s &quot;&quot;&quot;</span>
</code></pre>
<h2 id="slide-21-variable-number-of-arguments-عدد-متغير-من-الوسائط"><bdi>Slide 21: <strong>variable number of arguments </bdi>(عدد متغيّر من الوسائط)</strong></h2>
<ul>
<li>في بايثون بعض الدوال المدمجة تأخذ عددًا متغيّرًا من الوسائط، مثل <code>min</code>.</li>
<li>تتيح بايثون للمبرمج الإمكان نفسه باستخدام رمز النجمة <code>*</code>:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">mean</span>(<span class="hljs-params">*args</span>):
    tot = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> a <span class="hljs-keyword">in</span> args:
        tot += a
    <span class="hljs-keyword">return</span> tot/<span class="hljs-built_in">len</span>(args)
</code></pre>
<ul>
<li><code>numbers</code> (باسم المتغيّر الموضَّح في الشريحة) مربوطة بصف من القيم المُعطاة.</li>
<li>مثال: <code>mean(1,2,3,4,5,6)</code>.</li>
</ul>
<h2 id="slide-22-lists-القوائم"><bdi>Slide 22: <strong>lists </bdi>(القوائم)</strong></h2>
<p>شريحة فاصلة تعلن موضوعًا جديدًا.</p>
<h2 id="slide-23-lists-continued-القوائم-تابع"><bdi>Slide 23: <strong>lists, continued </bdi>(القوائم، تابع)</strong></h2>
<ul>
<li>تسلسل <strong>ordered</strong> من الكائنات، <strong>indexable</strong>.
<ul>
<li>عادةً <strong>homogeneous (متجانس)</strong>، أي كل الأعداد الصحيحة أو كل النصوص أو كل القوائم.</li>
<li>لكنه قد يحتوي <strong>mixed types (أنواع مختلطة)</strong>، وإن كان ذلك غير شائع.</li>
</ul>
</li>
<li>يُكتب بين أقواس مربّعة <code>[</code> <code>]</code>.</li>
<li><strong>mutable</strong>، أي يمكنك تغيير قيم عناصر محدّدة من القائمة.</li>
</ul>
<h2 id="slide-24-indices-and-ordering-الفهرسة-والترتيب"><bdi>Slide 24: <strong>indices and ordering </bdi>(الفهرسة والترتيب)</strong></h2>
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
<td><code>[1,2]+[3,4]</code></td>
<td>يُقيَّم إلى <code>[1,2,3,4]</code></td>
</tr>
<tr>
<td><code>len(L)</code></td>
<td>يُقيَّم إلى <code>4</code></td>
</tr>
<tr>
<td><code>L[0]</code></td>
<td>يُقيَّم إلى <code>2</code></td>
</tr>
<tr>
<td><code>L[2]+1</code></td>
<td>يُقيَّم إلى <code>5</code></td>
</tr>
<tr>
<td><code>L[3]</code></td>
<td>يُقيَّم إلى <code>[1,2]</code> — أي قائمة أخرى!</td>
</tr>
<tr>
<td><code>L[4]</code></td>
<td>يعطي <strong>error</strong></td>
</tr>
<tr>
<td><code>i = 2</code> ثم <code>L[i-1]</code></td>
<td>يُقيَّم إلى <code>'a'</code> لأن <code>L[1]='a'</code></td>
</tr>
<tr>
<td><code>max([3,5,0])</code></td>
<td>يُقيَّم إلى <code>5</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-25-iterating-over-a-list-المرور-على-عناصر-القائمة"><bdi>Slide 25: <strong>iterating over a list </bdi>(المرور على عناصر القائمة)</strong></h2>
<ul>
<li>احسب مجموع عناصر قائمة. هذا <strong>common pattern (نمط شائع)</strong>.</li>
</ul>
<p>الشرائح تعرض طريقتين متكافئتين:</p>
<table>
<thead>
<tr>
<th>طريقة <code>for i in range(len(L))</code></th>
<th>طريقة <code>for i in L</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>total = 0</code></td>
<td><code>total = 0</code></td>
</tr>
<tr>
<td><code>for i in range(len(L)):</code></td>
<td><code>for i in L:</code></td>
</tr>
<tr>
<td><code>total += L[i]</code></td>
<td><code>total += i</code></td>
</tr>
<tr>
<td><code>print(total)</code></td>
<td><code>print(total)</code></td>
</tr>
</tbody>
</table>
<ul>
<li>لاحظ:
<ul>
<li>عناصر القائمة مفهرسة من <code>0</code> إلى <code>len(L)-1</code>، و<code>range(n)</code> يمضي من <code>0</code> إلى <code>n-1</code>.</li>
</ul>
</li>
</ul>
<h2 id="slide-26-iterating-over-a-list-inside-a-function-داخل-دالة"><bdi>Slide 26: <strong>iterating over a list: inside a function </bdi>(داخل دالة)</strong></h2>
<ul>
<li>من <strong>natural (الطبيعي)</strong> أن نلتقط الـ <strong>iteration (التكرار)</strong> على قائمة داخل دالة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">list_sum</span>(<span class="hljs-params">L</span>):
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> L:
        <span class="hljs-comment"># i is 8 then 3 then 5</span>
        total += i
    <span class="hljs-keyword">return</span> total
</code></pre>
<ul>
<li>استدعاء الدالة: <code>list_sum([8,3,5])</code>.</li>
<li>متغيّر الحلقة <code>i</code> يأخذ قيم القائمة بالترتيب: <code>8</code> ثم <code>3</code> ثم <code>5</code>.</li>
<li>لمساعدتك على كتابة الشيفرة وتصحيحها، علّق على قيم متغيّر الحلقة حتى لا تلتبس!</li>
</ul>
<h2 id="slide-27-lists-support-iteration-القوائم-تدعم-التكرار"><bdi>Slide 27: <strong>lists support iteration </bdi>(القوائم تدعم التكرار)</strong></h2>
<ul>
<li>لأن القوائم تسلسلات مرتّبة من العناصر، فهي تتفاعل طبيعيًّا مع <strong>iterative functions (الدوال التكرارية)</strong>.</li>
</ul>
<table>
<thead>
<tr>
<th>جمع عناصر قائمة</th>
<th>جمع أطوال عناصر قائمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>def list_sum(L):</code></td>
<td><code>def len_sum(L):</code></td>
</tr>
<tr>
<td><code>total = 0</code></td>
<td><code>total = 0</code></td>
</tr>
<tr>
<td><code>for e in L:</code></td>
<td><code>for s in L:</code></td>
</tr>
<tr>
<td><code>total += e</code></td>
<td><code>total += len(s)</code></td>
</tr>
<tr>
<td><code>return(total)</code></td>
<td><code>return(total)</code></td>
</tr>
<tr>
<td><code>list_sum([1,3,5])</code> ⟵ <code>9</code></td>
<td><code>len_sum(['ab', 'def', 'g'])</code> ⟵ <code>6</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-28-you-try-it-جرب-بنفسك"><bdi>Slide 28: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<p>اكتب دالة تحقّق هذه المواصفات:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_and_prod</span>(<span class="hljs-params">L</span>):
    <span class="hljs-string">&quot;&quot;&quot; L is a list of numbers
    Return a tuple where the first value is the
    sum of all elements in L and the second value
    is the product of all elements in L &quot;&quot;&quot;</span>
</code></pre>
<h2 id="slide-29-summary-الخلاصة"><bdi>Slide 29: <strong>summary </bdi>(الخلاصة)</strong></h2>
<ul>
<li>دوال <code>Lambda</code> مفيدة حين تحتاج دالة بسيطة مرة واحدة، ويمكن كتابة جسمها في سطر واحد.</li>
<li>الـ <strong>tuples</strong> تسلسلات قابلة للفهرسة من الكائنات:
<ul>
<li>لا يمكنك تغيير عناصرها، مثلًا لا يمكنك إضافة كائنات أخرى إلى صف.</li>
<li>صياغتها باستخدام <code>()</code>.</li>
</ul>
</li>
<li>الـ <strong>lists</strong> تسلسلات قابلة للفهرسة من الكائنات:
<ul>
<li>يمكنك تغيير عناصرها. سنرى هذا في المحاضرة القادمة!</li>
<li>صياغتها باستخدام <code>[]</code>.</li>
</ul>
</li>
<li>القوائم والصفوف متشابهتان جدًا مع النصوص من حيث:
<ul>
<li><strong>indexing (الفهرسة)</strong>.</li>
<li><strong>slicing (التقطيع)</strong>.</li>
<li><strong>looping over elements (المرور على العناصر)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-30-mit-opencourseware-بيانات-النشر"><bdi>Slide 30: <strong>MIT OpenCourseWare </bdi>(بيانات النشر)</strong></h2>
<p>https://ocw.mit.edu</p>
<p>مقرر 6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python، خريف 2022.</p>
<p>للاطّلاع على كيفية الاستشهاد بهذه المواد أو على شروط الاستخدام: https://ocw.mit.edu/terms.</p>
`,i={book:n,chapter:t,chapterTitle:e,slug:d,title:s,headings:o,html:l};export{n as book,t as chapter,e as chapterTitle,i as default,o as headings,l as html,d as slug,s as title};
