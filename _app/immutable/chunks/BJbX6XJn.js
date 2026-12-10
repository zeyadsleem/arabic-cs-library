const n="mit-6100l",t="lecture-08",e="المحاضرة 8: الدوال ككائنات",d="notes",s="المحاضرة 8: الدوال ككائنات (Functions as Objects)",o=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-functions-as-objects-الدوال-كائنات",text:"Slide 1: Functions as objects (الدوال كائنات)"},{depth:2,id:"slide-2-function-from-last-lecture-الدالة-من-المحاضرة-الماضية",text:"Slide 2: Function from last lecture (الدالة من المحاضرة الماضية)"},{depth:2,id:"slide-3-what-if-there-is-no-return-keyword-ماذا-لو-لم-تكن-هناك-كلمة-return",text:"Slide 3: What if there is no return keyword (ماذا لو لم تكن هناك كلمة return)"},{depth:2,id:"slide-4-adding-return-none-explicitly-إضافة-return-none-صراحة",text:"Slide 4: Adding return None explicitly (إضافة return None صراحة)"},{depth:2,id:"slide-5-you-try-it-جرب-بنفسك",text:"Slide 5: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-6-return-vs-print-return-مقابل-print",text:"Slide 6: return vs. print (return مقابل print)"},{depth:2,id:"slide-7-you-try-it-fix-the-function-جرب-بنفسك-أصلح-الدالة",text:"Slide 7: You try it! Fix the function (جرّب بنفسك! أصلح الدالة)"},{depth:2,id:"slide-8-functions-support-modularity-الدوال-تدعم-التقسيم-إلى-وحدات",text:"Slide 8: Functions support modularity (الدوال تدعم التقسيم إلى وحدات)"},{depth:2,id:"slide-9-functions-support-modularity-continued-الدوال-تدعم-التقسيم-إلى-وحدات-تابع",text:"Slide 9: Functions support modularity, continued (الدوال تدعم التقسيم إلى وحدات، تابع)"},{depth:2,id:"slide-10-you-try-it-جرب-بنفسك",text:"Slide 10: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-11-zooming-out-نبتعد-خطوة-للخلف",text:"Slide 11: Zooming out (نبتعد خطوة للخلف)"},{depth:2,id:"slide-12-zooming-out-continued-نبتعد-خطوة-للخلف-تابع",text:"Slide 12: Zooming out, continued (نبتعد خطوة للخلف، تابع)"},{depth:2,id:"slide-13-zooming-out-continued-نبتعد-خطوة-للخلف-تابع",text:"Slide 13: Zooming out, continued (نبتعد خطوة للخلف، تابع)"},{depth:2,id:"slide-14-function-scope-نطاق-الدالة",text:"Slide 14: Function scope (نطاق الدالة)"},{depth:2,id:"slide-15-understanding-function-calls-فهم-استدعاءات-الدوال",text:"Slide 15: Understanding function calls (فهم استدعاءات الدوال)"},{depth:2,id:"slide-16-environments-البيئات",text:"Slide 16: Environments (البيئات)"},{depth:2,id:"slide-17-variable-scope-نطاق-المتغيرات",text:"Slide 17: Variable scope (نطاق المتغيّرات)"},{depth:2,id:"slide-18-variable-scope-after-evaluating-def-بعد-تقييم-def",text:"Slide 18: Variable scope: after evaluating def (بعد تقييم def)"},{depth:2,id:"slide-19-variable-scope-after-the-first-assignment-بعد-تنفيذ-أول-إسناد",text:"Slide 19: Variable scope: after the first assignment (بعد تنفيذ أول إسناد)"},{depth:2,id:"slide-20-variable-scope-after-f-is-invoked-بعد-استدعاء-f",text:"Slide 20: Variable scope: after f is invoked (بعد استدعاء f)"},{depth:2,id:"slide-21-variable-scope-after-f-is-invoked-continued-بعد-استدعاء-f-تابع",text:"Slide 21: Variable scope: after f is invoked, continued (بعد استدعاء f، تابع)"},{depth:2,id:"slide-22-variable-scope-evaluating-the-body-of-f-تقييم-جسم-f",text:"Slide 22: Variable scope: evaluating the body of f (تقييم جسم f)"},{depth:2,id:"slide-23-variable-scope-during-return-أثناء-return",text:"Slide 23: Variable scope: during return (أثناء return)"},{depth:2,id:"slide-24-variable-scope-after-the-second-assignment-بعد-تنفيذ-ثاني-إسناد",text:"Slide 24: Variable scope: after the second assignment (بعد تنفيذ ثاني إسناد)"},{depth:2,id:"slide-25-big-idea-الفكرة-الكبرى",text:"Slide 25: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-26-another-scope-example-مثال-آخر-على-النطاق",text:"Slide 26: Another scope example (مثال آخر على النطاق)"},{depth:2,id:"slide-27-functions-as-arguments-الدوال-كمعاملات",text:"Slide 27: Functions as arguments (الدوال كمعاملات)"},{depth:2,id:"slide-28-higher-order-procedures-الإجراءات-عالية-الرتبة",text:"Slide 28: Higher order procedures (الإجراءات عالية الرتبة)"},{depth:2,id:"slide-29-objects-in-a-program-الكائنات-في-البرنامج",text:"Slide 29: Objects in a program (الكائنات في البرنامج)"},{depth:2,id:"slide-30-big-idea-الفكرة-الكبرى",text:"Slide 30: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-31-function-as-a-parameter-الدالة-كمعامل",text:"Slide 31: Function as a parameter (الدالة كمعامل)"},{depth:2,id:"slide-32-step-through-the-code-تتبع-الشيفرة-خطوة-بخطوة",text:"Slide 32: Step through the code (تتبّع الشيفرة خطوة بخطوة)"},{depth:2,id:"slide-33-create-calc-scope-إنشاء-نطاق-calc",text:"Slide 33: Create calc scope (إنشاء نطاق calc)"},{depth:2,id:"slide-34-match-formal-params-in-calc-مطابقة-المعاملات-الشكلية-في-calc",text:"Slide 34: Match formal params in calc (مطابقة المعاملات الشكلية في calc)"},{depth:2,id:"slide-35-first-and-only-line-in-calc-السطر-الأول-والوحيد-في-calc",text:"Slide 35: First (and only) line in calc (السطر الأول والوحيد في calc)"},{depth:2,id:"slide-36-create-scope-of-add-إنشاء-نطاق-add",text:"Slide 36: Create scope of add (إنشاء نطاق add)"},{depth:2,id:"slide-37-match-formal-params-in-add-مطابقة-المعاملات-الشكلية-في-add",text:"Slide 37: Match formal params in add (مطابقة المعاملات الشكلية في add)"},{depth:2,id:"slide-38-execute-line-of-add-نفذ-سطر-add",text:"Slide 38: Execute line of add (نفّذ سطر add)"},{depth:2,id:"slide-39-replace-function-call-with-return-استبدل-استدعاء-الدالة-بالقيمة-المعادة",text:"Slide 39: Replace function call with return (استبدل استدعاء الدالة بالقيمة المعادة)"},{depth:2,id:"slide-40-execute-line-of-calc-نفذ-سطر-calc",text:"Slide 40: Execute line of calc (نفّذ سطر calc)"},{depth:2,id:"slide-41-replace-function-call-with-return-استبدل-استدعاء-الدالة-بالقيمة-المعادة",text:"Slide 41: Replace function call with return (استبدل استدعاء الدالة بالقيمة المعادة)"},{depth:2,id:"slide-42-you-try-it-جرب-بنفسك",text:"Slide 42: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-43-another-example-functions-as-params-مثال-آخر-الدوال-كمعاملات",text:"Slide 43: Another example: functions as params (مثال آخر: الدوال كمعاملات)"},{depth:2,id:"slide-44-functions-as-parameters-الدوال-كمعاملات",text:"Slide 44: Functions as parameters (الدوال كمعاملات)"},{depth:2,id:"slide-45-functions-as-parameters-funca-scope-نطاق-funca",text:"Slide 45: Functions as parameters: func_a scope (نطاق func_a)"},{depth:2,id:"slide-46-functions-as-parameters-completing-the-trace-إكمال-التتبع",text:"Slide 46: Functions as parameters: completing the trace (إكمال التتبّع)"},{depth:2,id:"slide-47-functions-as-parameters-funcb-scope-نطاق-funcb",text:"Slide 47: Functions as parameters: func_b scope (نطاق func_b)"},{depth:2,id:"slide-48-functions-as-parameters-executing-funcb-تنفيذ-funcb",text:"Slide 48: Functions as parameters: executing func_b (تنفيذ func_b)"},{depth:2,id:"slide-49-functions-as-parameters-funcb-returns-عودة-funcb",text:"Slide 49: Functions as parameters: func_b returns (عودة func_b)"},{depth:2,id:"slide-50-functions-as-parameters-completing-the-trace-إكمال-التتبع",text:"Slide 50: Functions as parameters: completing the trace (إكمال التتبّع)"},{depth:2,id:"slide-51-functions-as-parameters-funcc-scope-نطاق-funcc",text:"Slide 51: Functions as parameters: func_c scope (نطاق func_c)"},{depth:2,id:"slide-52-functions-as-parameters-matching-formal-params-مطابقة-المعاملات-الشكلية",text:"Slide 52: Functions as parameters: matching formal params (مطابقة المعاملات الشكلية)"},{depth:2,id:"slide-53-functions-as-parameters-executing-funcc-تنفيذ-funcc",text:"Slide 53: Functions as parameters: executing func_c (تنفيذ func_c)"},{depth:2,id:"slide-54-you-try-it-جرب-بنفسك",text:"Slide 54: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-55-summary-الخلاصة",text:"Slide 55: Summary (الخلاصة)"},{depth:2,id:"slide-56-mit-opencourseware-بيانات-النشر",text:"Slide 56: MIT OpenCourseWare (بيانات النشر)"}],c=`<h1><bdi>Functions as objects </bdi>(الدوال ككائنات)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong>آنا بيل (Ana Bell)</strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-8-functions-as-objects/">صفحة المحاضرة الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec08_pdf/">صفحة الشرائح الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec08.pdf">ملف الشرائح الأصلي، PDF</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec08_code.py">ملف شيفرة المحاضرة الأصلي</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec08/">تفريغ المحاضرة على OCW</a> (النسخة الإنجليزية الرسمية).</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. شرائح «التكبير» (<strong>zooming out</strong>) وشرائح تتبّع الـ <strong>scope (النطاق)</strong> تتكرّر فيها الشيفرة نفسها مع جدول جديد من أسماء الكائنات وقيمها؛ نُقلت كل شريحة على حدة مع جدولها، لأن معنى الشريحة هو الجدول لا الشيفرة. الشيفرة والشفرة الوهمية محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات. ولم تُضمَّن صور أو صفحات من ملف PDF.</p>
<h2 id="slide-1-functions-as-objects-الدوال-كائنات"><bdi>Slide 1: <strong>Functions as objects </bdi>(الدوال كائنات)</strong></h2>
<p>نزّل الشرائح وملفات <code>.py</code> لمتابعة الشرح.</p>
<p>6.100L، المحاضرة 8 — آنا بيل (Ana Bell).</p>
<h2 id="slide-2-function-from-last-lecture-الدالة-من-المحاضرة-الماضية"><bdi>Slide 2: <strong>Function from last lecture </bdi>(الدالة من المحاضرة الماضية)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-string">&quot;&quot;&quot;
    Input: i, a positive int

    Returns True if i is even and False otherwise
    &quot;&quot;&quot;</span>
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>
</code></pre>
<ul>
<li>الدالة تُرجِع دائمًا قيمة.</li>
</ul>
<h2 id="slide-3-what-if-there-is-no-return-keyword-ماذا-لو-لم-تكن-هناك-كلمة-return"><bdi>Slide 3: <strong>What if there is no return keyword </bdi>(ماذا لو لم تكن هناك كلمة return)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-string">&quot;&quot;&quot;
    Input: i, a positive int

    Does not return anything
    &quot;&quot;&quot;</span>
    i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>
</code></pre>
<ul>
<li>بايثون تُرجِع القيمة <code>None</code> إذا لم يُعطَ أي <code>return</code>.</li>
<li>تمثّل <code>None</code> <strong>absence of a value (غياب القيمة)</strong>.</li>
<li>إذا استدعيتَها في <strong>shell (صدفة)</strong> فلا يُطبع شيء.</li>
<li>لا يُولِّد ذلك <strong>static semantic error (خطأً دلاليًّا ساكنًا)</strong>.</li>
</ul>
<h2 id="slide-4-adding-return-none-explicitly-إضافة-return-none-صراحة"><bdi>Slide 4: <strong>Adding <code>return None</code> explicitly </bdi>(إضافة <code>return None</code> صراحة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params"> i </span>):
    <span class="hljs-string">&quot;&quot;&quot;
    Input: i, a positive int

    Does not return anything
    &quot;&quot;&quot;</span>
    i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>
    <span class="hljs-keyword">return</span> <span class="hljs-literal">None</span>
</code></pre>
<h2 id="slide-5-you-try-it-جرب-بنفسك"><bdi>Slide 5: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<p>ما الذي يُطبع إذا شغّلتَ هذه الشيفرة كملف؟</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">add</span>(<span class="hljs-params">x,y</span>):
    <span class="hljs-keyword">return</span> x+y

<span class="hljs-keyword">def</span> <span class="hljs-title function_">mult</span>(<span class="hljs-params">x,y</span>):
    <span class="hljs-built_in">print</span>(x*y)

add(<span class="hljs-number">1</span>,<span class="hljs-number">2</span>)
<span class="hljs-built_in">print</span>(add(<span class="hljs-number">2</span>,<span class="hljs-number">3</span>))
mult(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>)
<span class="hljs-built_in">print</span>(mult(<span class="hljs-number">4</span>,<span class="hljs-number">5</span>))
</code></pre>
<h2 id="slide-6-return-vs-print-return-مقابل-print"><bdi>Slide 6: <strong><code>return</code> vs. <code>print</code> </bdi>(<code>return</code> مقابل <code>print</code>)</strong></h2>
<table>
<thead>
<tr>
<th><code>print</code></th>
<th><code>return</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>يمكن استعماله خارج الدوال.</td>
<td>لا معنى له إلا داخل دالة.</td>
</tr>
<tr>
<td>يمكن تنفيذ عبارات <code>print</code> كثيرة داخل الدالة.</td>
<td>يُنفَّذ واحد فقط من <code>return</code> داخل الدالة.</td>
</tr>
<tr>
<td>يمكن تنفيذ الشيفرة داخل الدالة بعد عبارة <code>print</code>.</td>
<td>الشيفرة داخل الدالة بعد عبارة <code>return</code> لا تُنفَّذ.</td>
</tr>
<tr>
<td>له قيمة مرتبطة به، تُخرَج إلى الـ <strong>console (الطرفية)</strong>.</td>
<td>له قيمة مرتبطة به، تُسلَّم إلى <strong>calling function (الدالة المستدعِيَة)</strong>.</td>
</tr>
<tr>
<td>تعبير <code>print</code> نفسه يُرجِع القيمة <code>None</code>.</td>
<td>—</td>
</tr>
</tbody>
</table>
<h2 id="slide-7-you-try-it-fix-the-function-جرب-بنفسك-أصلح-الدالة"><bdi>Slide 7: <strong>You try it! Fix the function </bdi>(جرّب بنفسك! أصلح الدالة)</strong></h2>
<p>أصلح الشيفرة التي تحاول كتابة هذه الدالة:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_triangular</span>(<span class="hljs-params">n</span>):
    <span class="hljs-string">&quot;&quot;&quot; n is an int &gt; 0
    Returns True if n is triangular, i.e. equals a continued
    summation of natural numbers (1+2+3+...+k), False otherwise &quot;&quot;&quot;</span>
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n):
        total += i
    <span class="hljs-keyword">if</span> total == n:
        <span class="hljs-built_in">print</span>(<span class="hljs-literal">True</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-literal">False</span>)
</code></pre>
<h2 id="slide-8-functions-support-modularity-الدوال-تدعم-التقسيم-إلى-وحدات"><bdi>Slide 8: <strong>Functions support modularity </bdi>(الدوال تدعم التقسيم إلى وحدات)</strong></h2>
<p>إليك <strong>bisection square root method (طريقة الجذر التربيعي بالتنصيف)</strong> بوصفها دالة:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">bisection_root</span>(<span class="hljs-params">x</span>):
    <span class="hljs-comment"># Initialize variables</span>
    epsilon = <span class="hljs-number">0.01</span>
    low = <span class="hljs-number">0</span>
    high = x
    ans = (high + low)/<span class="hljs-number">2.0</span>
    <span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(ans**<span class="hljs-number">2</span> - x) &gt;= epsilon:
        <span class="hljs-comment"># iterate</span>
        <span class="hljs-keyword">if</span> ans**<span class="hljs-number">2</span> &lt; x:
            low = ans
        <span class="hljs-keyword">else</span>:
            high = ans
        ans = (high + low)/<span class="hljs-number">2.0</span>
    <span class="hljs-comment"># print(ans, &#x27;is close to the root of&#x27;, x)</span>
    <span class="hljs-keyword">return</span> ans
</code></pre>
<h2 id="slide-9-functions-support-modularity-continued-الدوال-تدعم-التقسيم-إلى-وحدات-تابع"><bdi>Slide 9: <strong>Functions support modularity, continued </bdi>(الدوال تدعم التقسيم إلى وحدات، تابع)</strong></h2>
<p>ملاحظات الشريحة مربوطة بأسطر الشيفرة في الشريحة السابقة:</p>
<table>
<thead>
<tr>
<th>الملاحظة في الشريحة</th>
<th>موضعها في الشيفرة</th>
</tr>
</thead>
<tbody>
<tr>
<td>guess not close enough — التخمين ليس قريبًا كفاية</td>
<td>شرط <code>while abs(ans**2 - x) &gt;= epsilon:</code></td>
</tr>
<tr>
<td>update low or high, depends on guess too small or too large — حدّث <code>low</code> أو <code>high</code> حسب هل التخمين صغير جدًا أم كبير جدًا</td>
<td>الفرع <code>if ans**2 &lt; x: low = ans</code> و<code>else: high = ans</code></td>
</tr>
<tr>
<td>new value for guess — القيمة الجديدة للتخمين</td>
<td><code>ans = (high + low)/2.0</code> داخل الحلقة</td>
</tr>
<tr>
<td>return result — إرجاع النتيجة</td>
<td><code>return ans</code></td>
</tr>
</tbody>
</table>
<p>نادِها بقيم مختلفة:</p>
<pre><code class="language-python"><span class="hljs-built_in">print</span>(bisection_root(<span class="hljs-number">4</span>))

<span class="hljs-built_in">print</span>(bisection_root(<span class="hljs-number">123</span>))
</code></pre>
<p>اكتب دالة تستدعي هذه الدالة!</p>
<h2 id="slide-10-you-try-it-جرب-بنفسك"><bdi>Slide 10: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<p>اكتب دالة تحقّق المواصفات التالية:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">count_nums_with_sqrt_close_to</span> (n, epsilon):
    <span class="hljs-string">&quot;&quot;&quot; n is an int &gt; 2
    epsilon is a positive number &lt; 1
    Returns how many integers have a square root within epsilon of n &quot;&quot;&quot;</span>
</code></pre>
<p>استعمل <code>bisection_root</code> التي كتبناها للحصول على <strong>approximation (تقريب)</strong> للجذر التربيعي لعدد صحيح.</p>
<p>مثلًا: <code>print(count_nums_with_sqrt_close_to(10, 0.1))</code> يطبع <code>4</code> لأن جذر كل هذه الأعداد الصحيحة على مسافة أقل من <code>0.1</code>:</p>
<ul>
<li>جذر <code>99</code> هو <code>9.949699401855469</code></li>
<li>جذر <code>100</code> هو <code>9.999847412109375</code></li>
<li>جذر <code>101</code> هو <code>10.049758911132812</code></li>
<li>جذر <code>102</code> هو <code>10.099456787109375</code></li>
</ul>
<h2 id="slide-11-zooming-out-نبتعد-خطوة-للخلف"><bdi>Slide 11: <strong>Zooming out </bdi>(نبتعد خطوة للخلف)</strong></h2>
<p>البرنامج:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_odd</span>(<span class="hljs-params">a, b</span>):
    sum_of_odds = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(a, b+<span class="hljs-number">1</span>):
        <span class="hljs-keyword">if</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">1</span>:
            sum_of_odds += i
    <span class="hljs-keyword">return</span> sum_of_odds

low = <span class="hljs-number">2</span>
high = <span class="hljs-number">7</span>
my_sum = sum_odd(low, high)
</code></pre>
<p>جدول <strong>program scope (نطاق البرنامج)</strong>:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>sum_odd</code></td>
<td>Some function code object — كائن دالة فيه شيفرة</td>
<td>مُعرَّفة بـ<code>def</code></td>
</tr>
<tr>
<td><code>low</code></td>
<td><code>2</code></td>
<td></td>
</tr>
<tr>
<td><code>high</code></td>
<td><code>7</code></td>
<td></td>
</tr>
<tr>
<td><code>my_sum</code></td>
<td>—</td>
<td>بعد <strong>one function call (استدعاء دالة واحدة)</strong></td>
</tr>
</tbody>
</table>
<h2 id="slide-12-zooming-out-continued-نبتعد-خطوة-للخلف-تابع"><bdi>Slide 12: <strong>Zooming out, continued </bdi>(نبتعد خطوة للخلف، تابع)</strong></h2>
<p>الشريحة نفسها، وجدول نطاق البرنامج فيه الآن اسمًا إضافيًّا بعد تنفيذ جسم الدالة:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>sum_odd</code></td>
<td>Some function code object</td>
<td></td>
</tr>
<tr>
<td><code>low</code></td>
<td><code>2</code></td>
<td></td>
</tr>
<tr>
<td><code>high</code></td>
<td><code>7</code></td>
<td></td>
</tr>
<tr>
<td><code>my_sum</code></td>
<td>—</td>
<td>لم يُنفَّذ استدعاء بعد</td>
</tr>
</tbody>
</table>
<h2 id="slide-13-zooming-out-continued-نبتعد-خطوة-للخلف-تابع"><bdi>Slide 13: <strong>Zooming out, continued </bdi>(نبتعد خطوة للخلف، تابع)</strong></h2>
<p>الشريحة نفسها، وجدول نطاق البرنامج بعد اكتمال الاستدعاء:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>sum_odd</code></td>
<td>Some function code object</td>
<td>الصندوق الأسود</td>
</tr>
<tr>
<td><code>low</code></td>
<td><code>2</code></td>
<td></td>
</tr>
<tr>
<td><code>high</code></td>
<td><code>7</code></td>
<td></td>
</tr>
<tr>
<td><code>my_sum</code></td>
<td><code>15</code></td>
<td></td>
</tr>
</tbody>
</table>
<h2 id="slide-14-function-scope-نطاق-الدالة"><bdi>Slide 14: <strong>Function scope </bdi>(نطاق الدالة)</strong></h2>
<p>شريحة فاصلة: ترقيم الشرائح من 11 إلى 13 يتبع ترتيب الصفحات في ملف PDF، وهذه الشريحة تعلن انتقال المحاضرة إلى فهم استدعاءات الدوال.</p>
<h2 id="slide-15-understanding-function-calls-فهم-استدعاءات-الدوال"><bdi>Slide 15: <strong>Understanding function calls </bdi>(فهم استدعاءات الدوال)</strong></h2>
<ul>
<li>كيف ينفّذ بايثون استدعاء دالة؟</li>
<li>كيف يعرف بايثون أي قيمة مرتبطة باسم متغيّر؟</li>
<li>ينشئ <strong>new environment (بيئة جديدة)</strong> مع كل استدعاء دالة!</li>
<li>مثل <strong>mini program (برنامج مصغّر)</strong> عليه أن يُنجزه.</li>
<li>يعمل هذا البرنامج المصغّر بعد إسناد <strong>parameters (معاملاته)</strong> إلى بعض <strong>inputs (المدخلات)</strong>.</li>
<li>يؤدّي العمل، أي <strong>body of the function (جسم الدالة)</strong>.</li>
<li>يُرجِع قيمة.</li>
<li>تختفي البيئة بعد أن يُرجِع القيمة.</li>
</ul>
<h2 id="slide-16-environments-البيئات"><bdi>Slide 16: <strong>Environments </bdi>(البيئات)</strong></h2>
<ul>
<li><strong>global environment (البيئة العامة)</strong>:
<ul>
<li>حيث يتفاعل المستخدم مع <strong>Python interpreter (مفسّر بايثون)</strong>.</li>
<li>حيث يبدأ البرنامج.</li>
</ul>
</li>
<li>استدعاء دالة يُنشئ بيئة جديدة (Frame / Scope).</li>
</ul>
<h2 id="slide-17-variable-scope-نطاق-المتغيرات"><bdi>Slide 17: <strong>Variable scope </bdi>(نطاق المتغيّرات)</strong></h2>
<ul>
<li><strong>formal parameters (المعاملات الصورية)</strong> تُربط بقيمة <strong>input parameters (معاملات المدخلات)</strong>.</li>
<li>الـ <strong>scope (النطاق)</strong> هو <strong>mapping (خريطة)</strong> من الأسماء إلى <strong>objects (الكائنات)</strong>:
<ul>
<li>يعرّف الـ <strong>context (السياق)</strong> الذي يُقيَّم فيه جسم الدالة.</li>
<li>قيم المتغيّرات تُعطى بـ<strong>bindings of names (ارتباطات الأسماء)</strong>.</li>
</ul>
</li>
<li>تعبيرات جسم الدالة تُقيَّم بالنسبة إلى هذا النطاق الجديد.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params"> x </span>):
    x = x + <span class="hljs-number">1</span>
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;in f(x): x =&#x27;</span>, x)
    <span class="hljs-keyword">return</span> x

x = <span class="hljs-number">3</span>
y = f( x )
</code></pre>
<p><strong>ملاحظة المترجم:</strong> في النصّ المستخرَج ظهر سطران متباعدان هما <code>xy = 3</code> و<code>z = f( y</code> <code>x )</code> بسبب انتقال الأعمدة في ملف PDF؛ والمقصود <code>x = 3</code> ثم <code>y = f( x )</code> كما هو واضح من الشرائح 18 إلى 24. اعتُمد التصحيح الظاهر من بقية الشرائح.</p>
<h2 id="slide-18-variable-scope-after-evaluating-def-بعد-تقييم-def"><bdi>Slide 18: <strong>Variable scope: after evaluating <code>def</code> </bdi>(بعد تقييم <code>def</code>)</strong></h2>
<p>جدول <strong>global scope (النطاق العام)</strong>:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>x</code></td>
<td>—</td>
<td>لم يُسنَد بعد</td>
</tr>
<tr>
<td><code>f</code></td>
<td>Some function code object</td>
<td>كائن الدالة</td>
</tr>
</tbody>
</table>
<h2 id="slide-19-variable-scope-after-the-first-assignment-بعد-تنفيذ-أول-إسناد"><bdi>Slide 19: <strong>Variable scope: after the first assignment </bdi>(بعد تنفيذ أول إسناد)</strong></h2>
<p>جدول النطاق العام:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>x</code></td>
<td><code>3</code></td>
<td></td>
</tr>
<tr>
<td><code>f</code></td>
<td>Some function code object</td>
<td></td>
</tr>
</tbody>
</table>
<h2 id="slide-20-variable-scope-after-f-is-invoked-بعد-استدعاء-f"><bdi>Slide 20: <strong>Variable scope: after <code>f</code> is invoked </bdi>(بعد استدعاء <code>f</code>)</strong></h2>
<p>الجداول صارت ثلاثة: النطاق العام، ونطاق جديد باسم <code>f scope</code>.</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td>Global scope</td>
<td><code>x</code></td>
<td><code>3</code></td>
<td></td>
</tr>
<tr>
<td>Global scope</td>
<td><code>f</code></td>
<td>Some function code object</td>
<td></td>
</tr>
<tr>
<td>f scope</td>
<td><code>x</code></td>
<td><code>3</code></td>
<td>المعامل الصوري مربوط بالمُدخل <code>3</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-21-variable-scope-after-f-is-invoked-continued-بعد-استدعاء-f-تابع"><bdi>Slide 21: <strong>Variable scope: after <code>f</code> is invoked, continued </bdi>(بعد استدعاء <code>f</code>، تابع)</strong></h2>
<p>النطاق العام فيه <code>y = 3</code> بدلًا من <code>x = 3</code>، ونطاق <code>f</code> كما هو.</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>Global scope</td>
<td><code>y</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td>Global scope</td>
<td><code>f</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td>f scope</td>
<td><code>x</code></td>
<td><code>3</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-22-variable-scope-evaluating-the-body-of-f-تقييم-جسم-f"><bdi>Slide 22: <strong>Variable scope: evaluating the body of <code>f</code> </bdi>(تقييم جسم <code>f</code>)</strong></h2>
<p>يُطبع <code>in f(x): x = 4</code>، واسم <code>x</code> في النطاق العام ما زال <code>3</code>.</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>Global scope</td>
<td><code>x</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td>Global scope</td>
<td><code>f</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td>f scope</td>
<td><code>x</code></td>
<td><code>4</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-23-variable-scope-during-return-أثناء-return"><bdi>Slide 23: <strong>Variable scope: during return </bdi>(أثناء return)</strong></h2>
<p>نفس جداول الشريحة 22، مع عبارة <code>returns 4</code> بجوار نطاق <code>f</code>.</p>
<h2 id="slide-24-variable-scope-after-the-second-assignment-بعد-تنفيذ-ثاني-إسناد"><bdi>Slide 24: <strong>Variable scope: after the second assignment </bdi>(بعد تنفيذ ثاني إسناد)</strong></h2>
<p>نطاق <code>f</code> اختفى، وظهر اسم جديد في النطاق العام.</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>Global scope</td>
<td><code>x</code></td>
<td><code>3</code></td>
</tr>
<tr>
<td>Global scope</td>
<td><code>f</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td>Global scope</td>
<td><code>z</code></td>
<td><code>4</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-25-big-idea-الفكرة-الكبرى"><bdi>Slide 25: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>عليك أن تعرف أي تعبيرٍ تنفّذه لتعرف في أي نطاقٍ أنت.</p>
<h2 id="slide-26-another-scope-example-مثال-آخر-على-النطاق"><bdi>Slide 26: <strong>Another scope example </bdi>(مثال آخر على النطاق)</strong></h2>
<ul>
<li>داخل الدالة، يمكنك الوصول إلى متغيّر مُعرَّف في الخارج.</li>
<li>داخل الدالة، لا يمكنك تعديل متغيّر مُعرَّف في الخارج. يمكن ذلك باستعمال المتغيّرات العامة <code>global</code>، لكن هذا غير مُستحسن.</li>
<li>استعمل Python Tutor لتنفّذ هذه الأمثلة خطوة بخطوة!</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params">y</span>):
    x = <span class="hljs-number">1</span>
    x += <span class="hljs-number">1</span>
    <span class="hljs-built_in">print</span>(x)

x = <span class="hljs-number">5</span>
f(x)
<span class="hljs-built_in">print</span>(x)
</code></pre>
<p>المُخرَج: <code>2</code> ثم <code>5</code>.</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">g</span>(<span class="hljs-params">y</span>):
    <span class="hljs-built_in">print</span>(x)
    <span class="hljs-built_in">print</span>(x + <span class="hljs-number">1</span>)

x = <span class="hljs-number">5</span>
g(x)
<span class="hljs-built_in">print</span>(x)
</code></pre>
<p>المُخرَج: <code>5</code> ثم <code>6</code> ثم <code>5</code>.</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">h</span>(<span class="hljs-params">y</span>):
    x += <span class="hljs-number">1</span>

x = <span class="hljs-number">5</span>
h(x)
<span class="hljs-built_in">print</span>(x)
</code></pre>
<p>المُخرَج: <strong>error (خطأ)</strong>.</p>
<h2 id="slide-27-functions-as-arguments-الدوال-كمعاملات"><bdi>Slide 27: <strong>Functions as arguments </bdi>(الدوال كمعاملات)</strong></h2>
<p>شريحة فاصلة تعلن موضوعًا جديدًا.</p>
<h2 id="slide-28-higher-order-procedures-الإجراءات-عالية-الرتبة"><bdi>Slide 28: <strong>Higher order procedures </bdi>(الإجراءات عالية الرتبة)</strong></h2>
<ul>
<li><strong>objects (الكائنات)</strong> في بايثون لها <strong>type (نوع)</strong>: <code>int</code> و<code>float</code> و<code>str</code> و<code>Boolean</code> و<code>NoneType</code> و<code>function</code>.</li>
<li>الـ objects يمكن أن تظهر في الطرف الأيمن (<strong>RHS</strong>) من <strong>assignment (عبارة إسناد)</strong>: تربط اسمًا بكائن.</li>
<li>الـ objects يمكن استعمالها كـ<strong>argument (وسيط)</strong> لإجراء، ويمكن إرجاعها كقيمة من إجراء.</li>
<li>الدوال <strong>first class objects (كائنات من الفئة الأولى)</strong> أيضًا:
<ul>
<li>تعامل الدوال معاملة الأنواع الأخرى بالضبط.</li>
<li>يمكن أن تكون الدوال وسائط لدالة أخرى.</li>
<li>يمكن أن تُرجِع دالة أخرى دوالًا كقيم.</li>
</ul>
</li>
</ul>
<h2 id="slide-29-objects-in-a-program-الكائنات-في-البرنامج"><bdi>Slide 29: <strong>Objects in a program </bdi>(الكائنات في البرنامج)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_even</span>(<span class="hljs-params">i</span>):
    <span class="hljs-keyword">return</span> i%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>

r = <span class="hljs-number">2</span>
pi = <span class="hljs-number">22</span>/<span class="hljs-number">7</span>
my_func = is_even
a = is_even(<span class="hljs-number">3</span>)
b = my_func(<span class="hljs-number">4</span>)
</code></pre>
<p>جدول الكائنات في النطاق العام:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>ملاحظات</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>is_even</code></td>
<td>Some function code object — كائن دالة فيه شيفرة</td>
<td></td>
</tr>
<tr>
<td><code>my_func</code></td>
<td>Some function code object — مرتبط بالكائن نفسه</td>
<td></td>
</tr>
<tr>
<td><code>r</code></td>
<td>int object</td>
<td><code>2</code></td>
</tr>
<tr>
<td><code>pi</code></td>
<td>float object</td>
<td><code>3.14285714</code></td>
</tr>
<tr>
<td><code>a</code></td>
<td></td>
<td><code>False</code></td>
</tr>
<tr>
<td><code>b</code></td>
<td></td>
<td><code>True</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-30-big-idea-الفكرة-الكبرى"><bdi>Slide 30: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>كل شيء في بايثون <strong>object (كائن)</strong>.</p>
<h2 id="slide-31-function-as-a-parameter-الدالة-كمعامل"><bdi>Slide 31: <strong>Function as a parameter </bdi>(الدالة كمعامل)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">calc</span>(<span class="hljs-params">op, x, y</span>):
    <span class="hljs-keyword">return</span> op(x,y)

<span class="hljs-keyword">def</span> <span class="hljs-title function_">add</span>(<span class="hljs-params">a,b</span>):
    <span class="hljs-keyword">return</span> a+b

<span class="hljs-keyword">def</span> <span class="hljs-title function_">div</span>(<span class="hljs-params">a,b</span>):
    <span class="hljs-keyword">if</span> b != <span class="hljs-number">0</span>:
        <span class="hljs-keyword">return</span> a/b
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Denominator was 0.&quot;</span>)

<span class="hljs-built_in">print</span>(calc(add, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>))
</code></pre>
<h2 id="slide-32-step-through-the-code-تتبع-الشيفرة-خطوة-بخطوة"><bdi>Slide 32: <strong>Step through the code </bdi>(تتبّع الشيفرة خطوة بخطوة)</strong></h2>
<p>الشيفرة نفسها، ومعها جدول نطاق البرنامج:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>calc</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td><code>add</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td><code>div</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td><code>res</code></td>
<td>—</td>
</tr>
</tbody>
</table>
<p>السطر المطلوب تنفيذه هو <code>res = calc(add, 2, 3)</code>.</p>
<h2 id="slide-33-create-calc-scope-إنشاء-نطاق-calc"><bdi>Slide 33: <strong>Create <code>calc</code> scope </bdi>(إنشاء نطاق <code>calc</code>)</strong></h2>
<p>الشريحة نفسها، وجدول نطاق البرنامج كما هو، وقد ظهر نطاق جديد فارغ باسم <code>calc scope</code>.</p>
<h2 id="slide-34-match-formal-params-in-calc-مطابقة-المعاملات-الشكلية-في-calc"><bdi>Slide 34: <strong>Match formal params in <code>calc</code> </bdi>(مطابقة المعاملات الشكلية في <code>calc</code>)</strong></h2>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td>Program Scope</td>
<td><code>calc</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>add</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>div</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>res</code></td>
<td>—</td>
<td></td>
</tr>
<tr>
<td>calc scope</td>
<td><code>op</code></td>
<td><code>add</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td>calc scope</td>
<td><code>x</code></td>
<td><code>2</code></td>
<td></td>
</tr>
<tr>
<td>calc scope</td>
<td><code>y</code></td>
<td><code>3</code></td>
<td></td>
</tr>
</tbody>
</table>
<h2 id="slide-35-first-and-only-line-in-calc-السطر-الأول-والوحيد-في-calc"><bdi>Slide 35: <strong>First (and only) line in <code>calc</code> </bdi>(السطر الأول والوحيد في <code>calc</code>)</strong></h2>
<p>الشريحة نفسها، بنفس جداول الشريحة 34، والموجَّه الآن على تنفيذ <code>return op(x,y)</code>.</p>
<h2 id="slide-36-create-scope-of-add-إنشاء-نطاق-add"><bdi>Slide 36: <strong>Create scope of <code>add</code> </bdi>(إنشاء نطاق <code>add</code>)</strong></h2>
<p>الشريحة نفسها، بنفس جداول الشريحة 34، وقد ظهر نطاق ثالث باسم <code>add scope</code>.</p>
<h2 id="slide-37-match-formal-params-in-add-مطابقة-المعاملات-الشكلية-في-add"><bdi>Slide 37: <strong>Match formal params in <code>add</code> </bdi>(مطابقة المعاملات الشكلية في <code>add</code>)</strong></h2>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td>Program Scope</td>
<td><code>calc</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>add</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>div</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>res</code></td>
<td>—</td>
<td></td>
</tr>
<tr>
<td>calc scope</td>
<td><code>op</code></td>
<td><code>add</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td>calc scope</td>
<td><code>x</code></td>
<td><code>2</code></td>
<td></td>
</tr>
<tr>
<td>calc scope</td>
<td><code>y</code></td>
<td><code>3</code></td>
<td></td>
</tr>
<tr>
<td>add scope</td>
<td><code>a</code></td>
<td><code>2</code></td>
<td></td>
</tr>
<tr>
<td>add scope</td>
<td><code>b</code></td>
<td><code>3</code></td>
<td></td>
</tr>
</tbody>
</table>
<h2 id="slide-38-execute-line-of-add-نفذ-سطر-add"><bdi>Slide 38: <strong>Execute line of <code>add</code> </bdi>(نفّذ سطر <code>add</code>)</strong></h2>
<p>الشريحة نفسها، بنفس جداول الشريحة 37، مع عبارة <code>returns 5</code> بجوار نطاق <code>add</code>.</p>
<h2 id="slide-39-replace-function-call-with-return-استبدل-استدعاء-الدالة-بالقيمة-المعادة"><bdi>Slide 39: <strong>Replace function call with return </bdi>(استبدل استدعاء الدالة بالقيمة المعادة)</strong></h2>
<p>الشريحة نفسها، ونطاق <code>add</code> اختفى من الجداول بعد انتهاء الدالة:</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td>Program Scope</td>
<td><code>calc</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>add</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>div</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>res</code></td>
<td>—</td>
<td></td>
</tr>
<tr>
<td>calc scope</td>
<td><code>op</code></td>
<td><code>add</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td>calc scope</td>
<td><code>x</code></td>
<td><code>2</code></td>
<td></td>
</tr>
<tr>
<td>calc scope</td>
<td><code>y</code></td>
<td><code>3</code></td>
<td></td>
</tr>
</tbody>
</table>
<h2 id="slide-40-execute-line-of-calc-نفذ-سطر-calc"><bdi>Slide 40: <strong>Execute line of <code>calc</code> </bdi>(نفّذ سطر <code>calc</code>)</strong></h2>
<p>الشريحة نفسها، بنفس جداول الشريحة 39، مع عبارة <code>returns 5</code> بجوار نطاق <code>calc</code>.</p>
<h2 id="slide-41-replace-function-call-with-return-استبدل-استدعاء-الدالة-بالقيمة-المعادة"><bdi>Slide 41: <strong>Replace function call with return </bdi>(استبدل استدعاء الدالة بالقيمة المعادة)</strong></h2>
<p>الشريحة نفسها، وبقي جدول النطاق العام فقط:</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td>Program Scope</td>
<td><code>calc</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>add</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>div</code></td>
<td>—</td>
<td>Some function code object</td>
</tr>
<tr>
<td>Program Scope</td>
<td><code>res</code></td>
<td><code>5</code></td>
<td></td>
</tr>
</tbody>
</table>
<h2 id="slide-42-you-try-it-جرب-بنفسك"><bdi>Slide 42: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<p>نفّذ <strong>similar trace (تتبّعًا مشابهًا)</strong> لاستدعاء الدالة:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">calc</span>(<span class="hljs-params">op, x, y</span>):
    <span class="hljs-keyword">return</span> op(x,y)

<span class="hljs-keyword">def</span> <span class="hljs-title function_">div</span>(<span class="hljs-params">a,b</span>):
    <span class="hljs-keyword">if</span> b != <span class="hljs-number">0</span>:
        <span class="hljs-keyword">return</span> a/b
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Denom was 0.&quot;</span>)

res = calc(div,<span class="hljs-number">2</span>,<span class="hljs-number">0</span>)
</code></pre>
<p>ما قيمة <code>res</code>؟ وما الذي يُطبع؟</p>
<h2 id="slide-43-another-example-functions-as-params-مثال-آخر-الدوال-كمعاملات"><bdi>Slide 43: <strong>Another example: functions as params </bdi>(مثال آخر: الدوال كمعاملات)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">func_a</span>():
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;inside func_a&#x27;</span>)

<span class="hljs-keyword">def</span> <span class="hljs-title function_">func_b</span>(<span class="hljs-params">y</span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;inside func_b&#x27;</span>)
    <span class="hljs-keyword">return</span> y

<span class="hljs-keyword">def</span> <span class="hljs-title function_">func_c</span>(<span class="hljs-params">f, z</span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;inside func_c&#x27;</span>)
    <span class="hljs-keyword">return</span> f(z)

<span class="hljs-built_in">print</span>(func_a())

<span class="hljs-built_in">print</span>(<span class="hljs-number">5</span> + func_b(<span class="hljs-number">2</span>))

<span class="hljs-built_in">print</span>(func_c(func_b, <span class="hljs-number">3</span>))
</code></pre>
<h2 id="slide-44-functions-as-parameters-الدوال-كمعاملات"><bdi>Slide 44: <strong>Functions as parameters </bdi>(الدوال كمعاملات)</strong></h2>
<p>جدول النطاق العام:</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>func_a</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td><code>func_b</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td><code>func_c</code></td>
<td>Some function code object</td>
</tr>
</tbody>
</table>
<h2 id="slide-45-functions-as-parameters-funca-scope-نطاق-funca"><bdi>Slide 45: <strong>Functions as parameters: <code>func_a</code> scope </bdi>(نطاق <code>func_a</code>)</strong></h2>
<p>نفس جدول النطاق العام، وقد ظهر <code>func_a scope</code>، وأصبح في النطاق العام اسم جديد قيمته <code>None</code>.</p>
<p><strong>ملاحظة المترجم:</strong> يبيّن النصّ أن تنفيذ <code>print(func_a())</code> ينشئ اسمًا في النطاق العام قيمته <code>None</code>؛ وهذا يوافق كون <code>func_a</code> لا تُرجِع شيئًا، فتُرجِع <code>None</code> ضمنًا.</p>
<h2 id="slide-46-functions-as-parameters-completing-the-trace-إكمال-التتبع"><bdi>Slide 46: <strong>Functions as parameters: completing the trace </bdi>(إكمال التتبّع)</strong></h2>
<p>الشريحة نفسها، بنفس جداول الشريحة 45.</p>
<h2 id="slide-47-functions-as-parameters-funcb-scope-نطاق-funcb"><bdi>Slide 47: <strong>Functions as parameters: <code>func_b</code> scope </bdi>(نطاق <code>func_b</code>)</strong></h2>
<p>ظهر <code>func_b scope</code> بالمحتوى:</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>func_b scope</td>
<td><code>y</code></td>
<td><code>2</code></td>
</tr>
</tbody>
</table>
<p>وبقي جدول النطاق العام كما في الشريحة 44 مع اسم إضافي قيمته <code>None</code>.</p>
<h2 id="slide-48-functions-as-parameters-executing-funcb-تنفيذ-funcb"><bdi>Slide 48: <strong>Functions as parameters: executing <code>func_b</code> </bdi>(تنفيذ <code>func_b</code>)</strong></h2>
<p>الشريحة نفسها، والاسم في النطاق العام صارت قيمته <code>7</code>، لأن <code>5 + func_b(2)</code> تُنتج <code>7</code>.</p>
<h2 id="slide-49-functions-as-parameters-funcb-returns-عودة-funcb"><bdi>Slide 49: <strong>Functions as parameters: <code>func_b</code> returns </bdi>(عودة <code>func_b</code>)</strong></h2>
<p>عبارة <code>returns 2</code> بجوار نطاق <code>func_b</code> الذي صار:</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>func_b scope</td>
<td><code>y</code></td>
<td><code>2</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-50-functions-as-parameters-completing-the-trace-إكمال-التتبع"><bdi>Slide 50: <strong>Functions as parameters: completing the trace </bdi>(إكمال التتبّع)</strong></h2>
<p>الشريحة نفسها، وجدول النطاق العام فيه <code>7</code>، وبقي <code>func_b scope</code> بقيمة <code>y = 2</code>.</p>
<h2 id="slide-51-functions-as-parameters-funcc-scope-نطاق-funcc"><bdi>Slide 51: <strong>Functions as parameters: <code>func_c</code> scope </bdi>(نطاق <code>func_c</code>)</strong></h2>
<p>ظهر <code>func_c scope</code>:</p>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td>func_c scope</td>
<td><code>f</code></td>
<td><code>func_b</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td>func_c scope</td>
<td><code>z</code></td>
<td>—</td>
<td></td>
</tr>
</tbody>
</table>
<h2 id="slide-52-functions-as-parameters-matching-formal-params-مطابقة-المعاملات-الشكلية"><bdi>Slide 52: <strong>Functions as parameters: matching formal params </bdi>(مطابقة المعاملات الشكلية)</strong></h2>
<table>
<thead>
<tr>
<th>النطاق</th>
<th>الاسم</th>
<th>القيمة</th>
<th>ملاحظات</th>
</tr>
</thead>
<tbody>
<tr>
<td>func_c scope</td>
<td><code>f</code></td>
<td><code>func_b</code></td>
<td>Some function code object</td>
</tr>
<tr>
<td>func_c scope</td>
<td><code>z</code></td>
<td><code>3</code></td>
<td></td>
</tr>
<tr>
<td>func_b scope</td>
<td><code>y</code></td>
<td><code>3</code></td>
<td></td>
</tr>
</tbody>
</table>
<p>مع عبارة <code>returns 3</code> بجوار نطاق <code>func_b</code>.</p>
<h2 id="slide-53-functions-as-parameters-executing-funcc-تنفيذ-funcc"><bdi>Slide 53: <strong>Functions as parameters: executing <code>func_c</code> </bdi>(تنفيذ <code>func_c</code>)</strong></h2>
<p>جدول النطاق العام فيه <code>7</code> و<code>3</code>، ويظهر نطاقا <code>func_c</code> و<code>func_b</code>، مع عبارة <code>returns 3</code> بجوار نطاق <code>func_c</code>.</p>
<h2 id="slide-54-you-try-it-جرب-بنفسك"><bdi>Slide 54: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<p>اكتب دالة تحقّق هذه المواصفات:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">apply</span>(<span class="hljs-params">criteria,n</span>):
    <span class="hljs-string">&quot;&quot;&quot;
    * criteria is a func that takes in a number and returns a bool
    * n is an int
    Returns how many ints from 0 to n (inclusive) match
    the criteria (i.e. return True when run with criteria)
    &quot;&quot;&quot;</span>
</code></pre>
<h2 id="slide-55-summary-الخلاصة"><bdi>Slide 55: <strong>Summary </bdi>(الخلاصة)</strong></h2>
<ul>
<li>الدوال first class objects:
<ul>
<li>لها نوع.</li>
<li>يمكن إسنادها قيمة تُربط باسم.</li>
<li>يمكن استعمالها كوسيط لإجراء آخر.</li>
<li>يمكن إرجاعها كقيمة من إجراء آخر.</li>
</ul>
</li>
<li>يجب الحذر من الـ environments:
<ul>
<li>البرنامج الرئيسي يعمل في الـ global environment.</li>
<li>كل استدعاء دالة يحصل على بيئة مؤقتة جديدة.</li>
</ul>
</li>
<li>هذا يتيح إنشاء شيفرة موجزة وسهلة القراءة.</li>
</ul>
<h2 id="slide-56-mit-opencourseware-بيانات-النشر"><bdi>Slide 56: <strong>MIT OpenCourseWare </bdi>(بيانات النشر)</strong></h2>
<p>https://ocw.mit.edu</p>
<p>مقرر 6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python، خريف 2022.</p>
<p>للاطّلاع على كيفية الاستشهاد بهذه المواد أو على شروط الاستخدام: https://ocw.mit.edu/terms.</p>
`,a={book:n,chapter:t,chapterTitle:e,slug:d,title:s,headings:o,html:c};export{n as book,t as chapter,e as chapterTitle,a as default,o as headings,c as html,d as slug,s as title};
