const s="mit-6100l",a="lecture-22",n="المحاضرة 22: الصنف O الكبير (Big Oh) والصنف ثيتا (Theta)",t="notes",p="المحاضرة 22: الصنف O الكبير (Big Oh) والصنف ثيتا (Theta)",e=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-big-oh-and-theta-عنوان-المحاضرة",text:"Slide 1: big oh and theta (عنوان المحاضرة)"},{depth:2,id:"slide-2-timing-قياس-الزمن",text:"Slide 2: timing (قياس الزمن)"},{depth:2,id:"slide-3-timing-a-program-قياس-زمن-برنامج",text:"Slide 3: timing a program (قياس زمن برنامج)"},{depth:2,id:"slide-4-compound-مثال-converttokm-مركبة",text:"Slide 4: compound (مثال: convert_to_km مركّبة)"},{depth:2,id:"slide-5-creating-an-input-list-إنشاء-قائمة-إدخال",text:"Slide 5: creating an input list (إنشاء قائمة إدخال)"},{depth:2,id:"slide-6-run-it-شغلها-ملاحظات-على-converttokm",text:"Slide 6: run it! (شغّلها!) — ملاحظات على convert_to_km"},{depth:2,id:"slide-7-timing-compound-بعدد-متغير-من-الأشهر",text:"Slide 7: timing: compound بعدد متغيّر من الأشهر"},{depth:2,id:"slide-8-timing-المجموع-على-قائمة-l",text:"Slide 8: timing: المجموع على قائمة L"},{depth:2,id:"slide-9-timing-البحث-عن-عنصر-في-قائمة",text:"Slide 9: timing: البحث عن عنصر في قائمة"},{depth:2,id:"slide-10-timing-البحث-عن-عنصر-في-قائمة-النتائج",text:"Slide 10: timing: البحث عن عنصر في قائمة — النتائج"},{depth:2,id:"slide-11-timing-البحث-عن-عنصر-في-قائمة-تتمة",text:"Slide 11: timing: البحث عن عنصر في قائمة (تتمة)"},{depth:2,id:"slide-12-timing-البحث-عن-عنصر-في-قائمة-تتمة",text:"Slide 12: timing: البحث عن عنصر في قائمة (تتمة)"},{depth:2,id:"slide-13-timing-البحث-عن-عنصر-في-قائمة-تتمة",text:"Slide 13: timing: البحث عن عنصر في قائمة (تتمة)"},{depth:2,id:"slide-14-timing-البحث-عن-عنصر-في-قائمة-تتمة",text:"Slide 14: timing: البحث عن عنصر في قائمة (تتمة)"},{depth:2,id:"slide-15-timing-ماذا-رأينا-حتى-الآن",text:"Slide 15: timing: ماذا رأينا حتى الآن؟"},{depth:2,id:"slide-16-diameter-قياس-الزمن-دالة-القطر",text:"Slide 16: diameter (قياس الزمن: دالة القطر)"},{depth:2,id:"slide-17-timing-دالة-القطر-تتمة",text:"Slide 17: timing: دالة القطر (تتمة)"},{depth:2,id:"slide-18-timing-دالة-القطر-تتمة",text:"Slide 18: timing: دالة القطر (تتمة)"},{depth:2,id:"slide-19-timing-دالة-القطر-تتمة",text:"Slide 19: timing: دالة القطر (تتمة)"},{depth:2,id:"slide-20-timing-دالة-القطر-تتمة",text:"Slide 20: timing: دالة القطر (تتمة)"},{depth:2,id:"slide-21-timing-دالة-القطر-تتمة",text:"Slide 21: timing: دالة القطر (تتمة)"},{depth:2,id:"slide-22-timing-دالة-القطر-تتمة",text:"Slide 22: timing: دالة القطر (تتمة)"},{depth:2,id:"slide-23-timing-دالة-القطر-تتمة",text:"Slide 23: timing: دالة القطر (تتمة)"},{depth:2,id:"slide-24-input-size-vs-running-time-حجم-المدخل-مقابل-زمن-التشغيل",text:"Slide 24: input size vs. running time (حجم المدخل مقابل زمن التشغيل)"},{depth:2,id:"slide-25-two-different-machines-آلتان-مختلفتان",text:"Slide 25: two different machines (آلتان مختلفتان)"},{depth:2,id:"slide-26-dont-get-me-wrong-لا-تخطئني",text:"Slide 26: don't get me wrong! (لا تُخطئني!)"},{depth:2,id:"slide-27-counting-العد",text:"Slide 27: counting (العدّ)"},{depth:2,id:"slide-28-counting-operations-عد-العمليات",text:"Slide 28: counting operations (عدّ العمليات)"},{depth:2,id:"slide-29-counting-operations-isin",text:"Slide 29: counting operations: is_in"},{depth:2,id:"slide-30-counting-operations-isin-تتمة",text:"Slide 30: counting operations: is_in (تتمة)"},{depth:2,id:"slide-31-binary-search-عد-العمليات-البحث-المتنصيف",text:"Slide 31: binary search (عدّ العمليات: البحث المتنصيف)"},{depth:2,id:"slide-32-counting-operations-النتائج",text:"Slide 32: counting operations — النتائج"},{depth:2,id:"slide-33-input-size-vs-operation-count-حجم-المدخل-مقابل-عدد-العمليات",text:"Slide 33: input size vs. operation count (حجم المدخل مقابل عدد العمليات)"},{depth:2,id:"slide-34-measurement-and-counting-problems-مشاكل-القياس-والعد",text:"Slide 34: measurement and counting problems (مشاكل القياس والعدّ)"},{depth:2,id:"slide-35-efficiency-in-terms-of-input-the-big-picture-الصورة-الكبيرة",text:"Slide 35: efficiency in terms of input: the big picture (الصورة الكبيرة)"},{depth:2,id:"slide-36-order-of-growth-رتبة-النمو",text:"Slide 36: order of growth (رتبة النمو)"},{depth:2,id:"slide-37-orders-of-growth-رتب-النمو",text:"Slide 37: orders of growth (رتب النمو)"},{depth:2,id:"slide-38-approximation-طريقة-أفضل-طريقة-عامة-مع-التقريب",text:"Slide 38: approximation (طريقة أفضل — طريقة عامة مع التقريب)"},{depth:2,id:"slide-39-which-input-do-we-use-to-measure-efficiency-أي-مدخل",text:"Slide 39: which input do we use to measure efficiency? (أيّ مدخل؟)"},{depth:2,id:"slide-40-different-inputs-change-how-the-program-runs-المدخلات-المختلفة-تغير-طريقة-التشغيل",text:"Slide 40: different inputs change how the program runs (المدخلات المختلفة تغيّر طريقة التشغيل)"},{depth:2,id:"slide-41-different-inputs-change-how-the-program-runs-تتمة",text:"Slide 41: different inputs change how the program runs (تتمة)"},{depth:2,id:"slide-42-different-inputs-change-how-the-program-runs-تتمة",text:"Slide 42: different inputs change how the program runs (تتمة)"},{depth:2,id:"slide-43-asymptotic-growth-النمو-التقاربي",text:"Slide 43: asymptotic growth (النمو التقاربي)"},{depth:2,id:"slide-44-big-o-تعريف-o-الكبير",text:"Slide 44: Big O (تعريف O الكبير)"},{depth:2,id:"slide-45-big-o-formally-o-الكبير-رسميا",text:"Slide 45: Big O, formally (O الكبير رسميًا)"},{depth:2,id:"slide-46-big-theta-تعريف-ثيتا-الكبير",text:"Slide 46: Big Theta (تعريف ثيتا الكبير)"},{depth:2,id:"slide-47-theta-vs-o-ثيتا-مقابل-o",text:"Slide 47: Theta vs. O (ثيتا مقابل O)"},{depth:2,id:"slide-48-simplification-examples-أمثلة-على-التبسيط",text:"Slide 48: simplification examples (أمثلة على التبسيط)"},{depth:2,id:"slide-49-big-idea-الفكرة-الكبرى",text:"Slide 49: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-50-you-try-it-جرب-بنفسك",text:"Slide 50: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-51-using-theta-to-evaluate-your-algorithm-استخدام-ثيتا-لتقييم-خوارزميتك",text:"Slide 51: using Theta to evaluate your algorithm (استخدام ثيتا لتقييم خوارزميتك)"},{depth:2,id:"slide-52-loops-in-series-دمج-أصناف-التعقيد-الحلقات-على-التوالي",text:"Slide 52: loops in series (دمج أصناف التعقيد — الحلقات على التوالي)"},{depth:2,id:"slide-53-nested-loops-دمج-أصناف-التعقيد-الحلقات-المتداخلة",text:"Slide 53: nested loops (دمج أصناف التعقيد — الحلقات المتداخلة)"},{depth:2,id:"slide-54-complexity-analysis-تحليل-التعقيد",text:"Slide 54: complexity analysis (تحليل التعقيد)"},{depth:2,id:"slide-55-you-try-it-جرب-بنفسك",text:"Slide 55: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-56-you-try-it-جرب-بنفسك",text:"Slide 56: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-57-complexity-classes-أصناف-التعقيد",text:"Slide 57: complexity classes (أصناف التعقيد)"},{depth:2,id:"slide-58-complexity-growth-نمو-أصناف-التعقيد",text:"Slide 58: complexity growth (نمو أصناف التعقيد)"},{depth:2,id:"slide-59-summary-الخلاصة",text:"Slide 59: summary (الخلاصة)"},{depth:2,id:"slide-60-mit-opencourseware",text:"Slide 60: MIT OpenCourseWare"}],l=`<h1><bdi>Big Oh and Theta </bdi>(O الكبير وثيتا)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:</p>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة الرسمية على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-22-big-oh-and-theta/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-22-big-oh-and-theta/</a></li>
<li>الشرائح (ملف PDF): <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec22_pdf/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec22_pdf/</a> — والملف المباشر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec22.pdf">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec22.pdf</a></li>
<li>ملفات الشيفرة للتمرين: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec22_code_py/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec22_code_py/</a></li>
<li><strong>Transcript (النص الكامل)</strong> للمحاضرة على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec22/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec22/</a></li>
<li>رخصة CC BY-NC-SA 4.0: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">https://creativecommons.org/licenses/by-nc-sa/4.0/</a></li>
<li>شروط الاستخدام في MIT OCW: <a href="https://ocw.mit.edu/terms/">https://ocw.mit.edu/terms/</a></li>
</ul>
<p><strong>منهج الترجمة:</strong> عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (60 شريحة). الرياضيات نُقلت بصيغة LaTeX داخل <code>$$…$$</code> و<code>$…$</code> كما هي. جداول النتائج والرسوم البيانية نُقلت إلى جداول Markdown. <strong>docstrings (سلاسل التوثيق)</strong> تُركت بالإنجليزية كما هي، والتعليقات التي كانت في الأصل قد تُرجمت. الرسوم البيانية (الرسوم المنحننية لمنحنى النمو، ومخططات التسلسل الهرمي لأصناف التعقيد) لم تُضمَّن، ونُقلت ما يمكن نقله منها نصًّا.</p>
<h2 id="slide-1-big-oh-and-theta-عنوان-المحاضرة"><bdi>Slide 1: <strong>big oh and theta </bdi>(عنوان المحاضرة)</strong></h2>
<ul>
<li>BIG OH and THETA</li>
<li>(download slides and .py files to follow along)</li>
<li>6.100L Lecture 22 — Ana Bell</li>
</ul>
<h2 id="slide-2-timing-قياس-الزمن"><bdi>Slide 2: <strong>timing </bdi>(قياس الزمن)</strong></h2>
<h2 id="slide-3-timing-a-program-قياس-زمن-برنامج"><bdi>Slide 3: <strong>timing a program </bdi>(قياس زمن برنامج)</strong></h2>
<ul>
<li>استخدم وحدة <code>time</code></li>
<li><strong>importing (الاستيراد)</strong> يعني إدخال مجموعة دوال إلى ملفك</li>
<li>شغّل الساعة</li>
<li>انادي الدالة</li>
<li>أوقف الساعة</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">import</span> time

<span class="hljs-keyword">def</span> <span class="hljs-title function_">convert_to_km</span>(<span class="hljs-params">m</span>):
    <span class="hljs-keyword">return</span> m * <span class="hljs-number">1.609</span>

t0 = time.perf_counter()
convert_to_km(<span class="hljs-number">100000</span>)
dt = time.perf_counter() - t0
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;t =&quot;</span>, dt, <span class="hljs-string">&quot;s,&quot;</span>)
</code></pre>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> تذييل هذه الشريحةوأخرى شرائح هذه المحاضرة يحمل في الملف الأصلي سطرين متداخلين «6.0001 LECTURE 8» و«6.100L LECTURE 22»، أي أن الملف مُعدّ من شريحة قديمة لمقرر 6.0001 وأُضيفت إليه شريحة العنوان؛ نُقل التذييل الحرفي كما هو لأنه جزء من الملف الأصلي.</p>
</blockquote>
<h2 id="slide-4-compound-مثال-converttokm-مركبة"><bdi>Slide 4: <strong>compound </bdi>(مثال: <code>convert_to_km</code> مركّبة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">convert_to_km</span>(<span class="hljs-params">m</span>):
    <span class="hljs-keyword">return</span> m * <span class="hljs-number">1.609</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">compound</span>(<span class="hljs-params">invest, interest, n_months</span>):
    total=<span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n_months):
        total = total * interest + invest
    <span class="hljs-keyword">return</span> total
</code></pre>
<ul>
<li>كم يستغرق حساب هذه الدوال من وقت؟</li>
<li>هل يعتمد الزمن على معاملات الإدخال؟</li>
<li>هل تختلف الأزمنة بشكل ملحوظ بين هاتين الدالتين؟</li>
</ul>
<h2 id="slide-5-creating-an-input-list-إنشاء-قائمة-إدخال"><bdi>Slide 5: <strong>creating an input list </bdi>(إنشاء قائمة إدخال)</strong></h2>
<pre><code class="language-python">L_N = [<span class="hljs-number">1</span>]
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">7</span>):
    L_N.append(L_N[-<span class="hljs-number">1</span>]*<span class="hljs-number">10</span>)

<span class="hljs-keyword">for</span> N <span class="hljs-keyword">in</span> L_N:
    t = time.perf_counter()
    km = convert_to_km(N)
    dt = time.perf_counter()-t
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;convert_to_km(<span class="hljs-subst">{N}</span>) took <span class="hljs-subst">{dt}</span> seconds (<span class="hljs-subst">{<span class="hljs-number">1</span>/dt}</span>/sec)&quot;</span>)
</code></pre>
<h2 id="slide-6-run-it-شغلها-ملاحظات-على-converttokm"><bdi>Slide 6: <strong>run it! </bdi>(شغّلها!)</strong> — ملاحظات على <code>convert_to_km</code></h2>
<ul>
<li><strong>الملاحظة:</strong> يبدو أن الزمن المتوسط مستقل عن حجم المُعامل</li>
</ul>
<h2 id="slide-7-timing-compound-بعدد-متغير-من-الأشهر">Slide 7: <strong>timing: <code>compound</code> بعدد متغيّر من الأشهر</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">compound</span>(<span class="hljs-params">invest, interest, n_months</span>):
    total=<span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n_months):
        total = total * interest + invest
    <span class="hljs-keyword">return</span> total
</code></pre>
<p>النتائج المقيسة:</p>
<table>
<thead>
<tr>
<th>نداء الدالة</th>
<th>الزمن (ثانية)</th>
<th>عدد العمليات في الثانية</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>compound(1)</code></td>
<td><code>2.26e-06</code></td>
<td><code>441,696.12</code></td>
</tr>
<tr>
<td><code>compound(10)</code></td>
<td><code>2.31e-06</code></td>
<td><code>433,839.48</code></td>
</tr>
<tr>
<td><code>compound(100)</code></td>
<td><code>6.59e-06</code></td>
<td><code>151,676.02</code></td>
</tr>
<tr>
<td><code>compound(1000)</code></td>
<td><code>5.02e-05</code></td>
<td><code>19,938.59</code></td>
</tr>
<tr>
<td><code>compound(10000)</code></td>
<td><code>5.10e-04</code></td>
<td><code>1,961.80</code></td>
</tr>
<tr>
<td><code>compound(100000)</code></td>
<td><code>5.14e-03</code></td>
<td><code>194.46</code></td>
</tr>
<tr>
<td><code>compound(1000000)</code></td>
<td><code>4.79e-02</code></td>
<td><code>20.86</code></td>
</tr>
<tr>
<td><code>compound(10000000)</code></td>
<td><code>4.46e-01</code></td>
<td><code>2.24</code></td>
</tr>
</tbody>
</table>
<ul>
<li><strong>الملاحظة 1:</strong> ينمو الزمن مع المدخل فقط عندما تتغيّر <code>n_months</code></li>
<li><strong>الملاحظة 2:</strong> يبدو أن الزمن المتوسط يزداد بمقدار 10 عندما يزداد حجم المُعامل بمقدار 10</li>
<li><strong>الملاحظة 3:</strong> العلاقة بين الحجم والزمن متوقَّعة فقط عند الأحجام الكبيرة</li>
</ul>
<h2 id="slide-8-timing-المجموع-على-قائمة-l">Slide 8: <strong>timing: المجموع على قائمة <code>L</code></strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_of</span>(<span class="hljs-params">L</span>):
    total = <span class="hljs-number">0.0</span>
    <span class="hljs-keyword">for</span> elt <span class="hljs-keyword">in</span> L:
        total = total + elt
    <span class="hljs-keyword">return</span> total
</code></pre>
<ul>
<li><strong>الملاحظة 1:</strong> صار حجم المدخل هو طول القائمة، لا حجم أرقام عناصرها.</li>
<li><strong>الملاحظة 2:</strong> يبدو أن الزمن المتوسط يزداد بمقدار 10 عندما يزداد حجم المُعامل بمقدار 10</li>
<li><strong>الملاحظة 3:</strong> العلاقة بين الحجم والزمن متوقَّعة فقط عند الأحجام الكبيرة</li>
</ul>
<pre><code class="language-python">L_N = [<span class="hljs-number">1</span>]
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">7</span>):
    L_N.append(L_N[-<span class="hljs-number">1</span>]*<span class="hljs-number">10</span>)
</code></pre>
<ul>
<li><strong>الملاحظة 4:</strong> يبدو أن الزمن يكافئ زمن حساب <code>compound</code></li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">for</span> N <span class="hljs-keyword">in</span> L_N:
    L = <span class="hljs-built_in">list</span>(<span class="hljs-built_in">range</span>(N))
    t = time.perf_counter()
    s = sum_of(L)
    dt = time.perf_counter()-t
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;sum_of(<span class="hljs-subst">{N}</span>) took <span class="hljs-subst">{dt}</span> seconds (<span class="hljs-subst">{<span class="hljs-number">1</span>/dt}</span>/sec)&quot;</span>)
</code></pre>
<h2 id="slide-9-timing-البحث-عن-عنصر-في-قائمة">Slide 9: <strong>timing: البحث عن عنصر في قائمة</strong></h2>
<pre><code class="language-python"><span class="hljs-comment"># search each element one-by-one</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">is_in</span>(<span class="hljs-params">L, x</span>):
    <span class="hljs-keyword">for</span> elt <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> elt==x:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>

<span class="hljs-comment"># search by bisecting the list (list should be sorted!)</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">binary_search</span>(<span class="hljs-params">L, x</span>):
    lo = <span class="hljs-number">0</span>
    hi = <span class="hljs-built_in">len</span>(L)
    <span class="hljs-keyword">while</span> hi-lo &gt; <span class="hljs-number">1</span>:
        mid = (hi+lo) // <span class="hljs-number">2</span>
        <span class="hljs-keyword">if</span> L[mid] &lt;= x:
            lo = mid
        <span class="hljs-keyword">else</span>:
            hi = mid
    <span class="hljs-keyword">return</span> L[lo] == x

<span class="hljs-comment"># search using built-in operator</span>
x <span class="hljs-keyword">in</span> L
</code></pre>
<h2 id="slide-10-timing-البحث-عن-عنصر-في-قائمة-النتائج">Slide 10: <strong>timing: البحث عن عنصر في قائمة</strong> — النتائج</h2>
<table>
<thead>
<tr>
<th>الطريقة</th>
<th>الحجم</th>
<th>الزمن (ثانية)</th>
<th>(1/ث)</th>
<th>النسبة مقارنةً بعُشر الحجم</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>is_in</code></td>
<td>10000000</td>
<td><code>1.62e-01</code></td>
<td>6.16/sec</td>
<td>9.57 أضعاف عند عدد عناصر أقل بعشرة أضعاف</td>
</tr>
<tr>
<td><code>binary</code></td>
<td>10000000</td>
<td><code>9.37e-06</code></td>
<td>106,761.64/sec</td>
<td>1.40 أضعاف عند عدد عناصر أقل بعشرة أضعاف</td>
</tr>
<tr>
<td><code>builtin</code></td>
<td>10000000</td>
<td><code>5.64e-02</code></td>
<td>17.72/sec</td>
<td>9.63 أضعاف عند عدد عناصر أقل بعشرة أضعاف</td>
</tr>
<tr>
<td><code>is_in</code></td>
<td>100000000</td>
<td><code>1.64e+00</code></td>
<td>0.61/sec</td>
<td>10.12 أضعاف عند عدد عناصر أقل بعشرة أضعاف</td>
</tr>
<tr>
<td><code>binary</code></td>
<td>100000000</td>
<td><code>1.18e-05</code></td>
<td>84,507.09/sec</td>
<td>1.26 أضعاف عند عدد عناصر أقل بعشرة أضعاف</td>
</tr>
<tr>
<td><code>builtin</code></td>
<td>100000000</td>
<td><code>5.70e-01</code></td>
<td>1.75/sec</td>
<td>10.11 أضعاف عند عدد عناصر أقل بعشرة أضعاف</td>
</tr>
</tbody>
</table>
<ul>
<li><strong>الملاحظة 1:</strong> البحث عنصرًا عنصرًا ينمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
</ul>
<h2 id="slide-11-timing-البحث-عن-عنصر-في-قائمة-تتمة"><bdi>Slide 11: <strong>timing: البحث عن عنصر في قائمة </bdi>(تتمة)</strong></h2>
<ul>
<li>نفس جدول الشريحة 10.</li>
<li><strong>الملاحظة 1:</strong> البحث عنصرًا عنصرًا ينمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
<li><strong>الملاحظة 2:</strong> <strong>built-in (الدالة المدمجة)</strong> تنمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
</ul>
<h2 id="slide-12-timing-البحث-عن-عنصر-في-قائمة-تتمة"><bdi>Slide 12: <strong>timing: البحث عن عنصر في قائمة </bdi>(تتمة)</strong></h2>
<ul>
<li>نفس جدول الشريحة 10.</li>
<li><strong>الملاحظة 1:</strong> البحث عنصرًا عنصرًا ينمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
<li><strong>الملاحظة 2:</strong> الدالة المدمجة (built-in) تنمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
<li><strong>الملاحظة 3:</strong> يبدو أن زمن البحث بالتنصيف شبه مستقل عن الحجم</li>
</ul>
<h2 id="slide-13-timing-البحث-عن-عنصر-في-قائمة-تتمة"><bdi>Slide 13: <strong>timing: البحث عن عنصر في قائمة </bdi>(تتمة)</strong></h2>
<ul>
<li>نفس جدول الشريحة 10.</li>
<li><strong>الملاحظة 1:</strong> البحث عنصرًا عنصرًا ينمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
<li><strong>الملاحظة 2:</strong> الدالة المدمجة (built-in) تنمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
<li><strong>الملاحظة 3:</strong> يبدو أن زمن البحث بالتنصيف شبه مستقل عن الحجم</li>
<li><strong>الملاحظة 4:</strong> البحث بالتنصيف أسرع بكثير من <code>is_in</code>، خاصة في المسائل الأكبر</li>
</ul>
<h2 id="slide-14-timing-البحث-عن-عنصر-في-قائمة-تتمة"><bdi>Slide 14: <strong>timing: البحث عن عنصر في قائمة </bdi>(تتمة)</strong></h2>
<ul>
<li>نفس جدول الشريحة 10.</li>
<li><strong>الملاحظة 1:</strong> البحث عنصرًا عنصرًا ينمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
<li><strong>الملاحظة 2:</strong> الدالة المدمجة (built-in) تنمو بمعامل 10 عندما تزيد <code>L</code> بمعامل 10</li>
<li><strong>الملاحظة 3:</strong> يبدو أن زمن البحث بالتنصيف شبه مستقل عن الحجم</li>
<li><strong>الملاحظة 4:</strong> البحث بالتنصيف أسرع بكثير من <code>is_in</code>، خاصة في المسائل الأكبر</li>
<li><strong>الملاحظة 5:</strong> <code>is_in</code> أبطئ قليلًا من استخدامقدرة بايثون «in»</li>
</ul>
<h2 id="slide-15-timing-ماذا-رأينا-حتى-الآن">Slide 15: <strong>timing: ماذا رأينا حتى الآن؟</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_in</span>(<span class="hljs-params">L, x</span>):
    <span class="hljs-keyword">for</span> elt <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> elt==x:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
</code></pre>
<p>فحنا رأينا حسابات يتغيّر فيها الزمن اختلافًا كبيرًا جدًا:</p>
<ul>
<li><strong>Constant time (زمنًا ثابتًا)</strong></li>
<li><strong>Linear in size of argument (خطي في حجم الوسيط)</strong></li>
<li>شيء أقل من خطي؟ (Something less than linear?)</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">binary_search</span>(<span class="hljs-params">L, x</span>):
    lo = <span class="hljs-number">0</span>
    hi = <span class="hljs-built_in">len</span>(L)
    <span class="hljs-keyword">while</span> hi-lo &gt; <span class="hljs-number">1</span>:
        mid = (hi+lo) // <span class="hljs-number">2</span>
        <span class="hljs-keyword">if</span> L[mid] &lt;= x:
            lo = mid
        <span class="hljs-keyword">else</span>:
            hi = mid
    <span class="hljs-keyword">return</span> L[lo] == x
</code></pre>
<h2 id="slide-16-diameter-قياس-الزمن-دالة-القطر"><bdi>Slide 16: <strong>diameter </bdi>(قياس الزمن: دالة القطر)</strong></h2>
<pre><code class="language-python">L=[(cos(<span class="hljs-number">0</span>), sin(<span class="hljs-number">0</span>)),
   (cos(<span class="hljs-number">1</span>), sin(<span class="hljs-number">1</span>)),
   (cos(<span class="hljs-number">2</span>), sin(<span class="hljs-number">2</span>)), ... ] <span class="hljs-comment">#example numbers</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">diameter</span>(<span class="hljs-params">L</span>):
    farthest_dist = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i+<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            p1 = L[i]
            p2 = L[j]
            dist = math.sqrt((p1[<span class="hljs-number">0</span>]-p2[<span class="hljs-number">0</span>])**<span class="hljs-number">2</span>+(p1[<span class="hljs-number">1</span>]-p2[<span class="hljs-number">1</span>])**<span class="hljs-number">2</span>)
            <span class="hljs-keyword">if</span> dist &gt; farthest_dist:
                farthest_dist = dist
    <span class="hljs-keyword">return</span> farthest_dist
</code></pre>
<h2 id="slide-17-timing-دالة-القطر-تتمة"><bdi>Slide 17: <strong>timing: دالة القطر </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">diameter</span>(<span class="hljs-params">L</span>):
    farthest_dist = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i+<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            p1 = L[i]
            p2 = L[j]
            dist = math.sqrt((p1[<span class="hljs-number">0</span>]-p2[<span class="hljs-number">0</span>])**<span class="hljs-number">2</span>+(p1[<span class="hljs-number">1</span>]-p2[<span class="hljs-number">1</span>])**<span class="hljs-number">2</span>)
            <span class="hljs-keyword">if</span> dist &gt; farthest_dist:
                farthest_dist = dist
    <span class="hljs-keyword">return</span> farthest_dist
</code></pre>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الشرائح 17–22 تعرض الدالة نفسها بلا إضافات نصّية؛ في الأصل مؤشَّر على سطر الحلقة الداخلي <code>for j in range(i+1, len(L))</code> وعلى <code>if dist &gt; farthest_dist:</code> (باللون المميّز في العرض) لإبراز الحلقة المتداخلة والشرط الذي يحدّث أبعد مسافة. الروابط والأسهم اللونية لا تظهر في طبقة النص، لذلك نُقلت الدالة كاملة كما هي.</p>
</blockquote>
<h2 id="slide-18-timing-دالة-القطر-تتمة"><bdi>Slide 18: <strong>timing: دالة القطر </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">diameter</span>(<span class="hljs-params">L</span>):
    farthest_dist = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i+<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            p1 = L[i]
            p2 = L[j]
            dist = math.sqrt((p1[<span class="hljs-number">0</span>]-p2[<span class="hljs-number">0</span>])**<span class="hljs-number">2</span>+(p1[<span class="hljs-number">1</span>]-p2[<span class="hljs-number">1</span>])**<span class="hljs-number">2</span>)
            <span class="hljs-keyword">if</span> dist &gt; farthest_dist:
                farthest_dist = dist
    <span class="hljs-keyword">return</span> farthest_dist
</code></pre>
<h2 id="slide-19-timing-دالة-القطر-تتمة"><bdi>Slide 19: <strong>timing: دالة القطر </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">diameter</span>(<span class="hljs-params">L</span>):
    farthest_dist = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i+<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            p1 = L[i]
            p2 = L[j]
            dist = math.sqrt((p1[<span class="hljs-number">0</span>]-p2[<span class="hljs-number">0</span>])**<span class="hljs-number">2</span>+(p1[<span class="hljs-number">1</span>]-p2[<span class="hljs-number">1</span>])**<span class="hljs-number">2</span>)
            <span class="hljs-keyword">if</span> dist &gt; farthest_dist:
                farthest_dist = dist
    <span class="hljs-keyword">return</span> farthest_dist
</code></pre>
<h2 id="slide-20-timing-دالة-القطر-تتمة"><bdi>Slide 20: <strong>timing: دالة القطر </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">diameter</span>(<span class="hljs-params">L</span>):
    farthest_dist = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i+<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            p1 = L[i]
            p2 = L[j]
            dist = math.sqrt((p1[<span class="hljs-number">0</span>]-p2[<span class="hljs-number">0</span>])**<span class="hljs-number">2</span>+(p1[<span class="hljs-number">1</span>]-p2[<span class="hljs-number">1</span>])**<span class="hljs-number">2</span>)
            <span class="hljs-keyword">if</span> dist &gt; farthest_dist:
                farthest_dist = dist
    <span class="hljs-keyword">return</span> farthest_dist
</code></pre>
<h2 id="slide-21-timing-دالة-القطر-تتمة"><bdi>Slide 21: <strong>timing: دالة القطر </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">diameter</span>(<span class="hljs-params">L</span>):
    farthest_dist = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i+<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            p1 = L[i]
            p2 = L[j]
            dist = math.sqrt((p1[<span class="hljs-number">0</span>]-p2[<span class="hljs-number">0</span>])**<span class="hljs-number">2</span>+(p1[<span class="hljs-number">1</span>]-p2[<span class="hljs-number">1</span>])**<span class="hljs-number">2</span>)
            <span class="hljs-keyword">if</span> dist &gt; farthest_dist:
                farthest_dist = dist
    <span class="hljs-keyword">return</span> farthest_dist
</code></pre>
<h2 id="slide-22-timing-دالة-القطر-تتمة"><bdi>Slide 22: <strong>timing: دالة القطر </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">diameter</span>(<span class="hljs-params">L</span>):
    farthest_dist = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i+<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            p1 = L[i]
            p2 = L[j]
            dist = math.sqrt((p1[<span class="hljs-number">0</span>]-p2[<span class="hljs-number">0</span>])**<span class="hljs-number">2</span>+(p1[<span class="hljs-number">1</span>]-p2[<span class="hljs-number">1</span>])**<span class="hljs-number">2</span>)
            <span class="hljs-keyword">if</span> dist &gt; farthest_dist:
                farthest_dist = dist
    <span class="hljs-keyword">return</span> farthest_dist
</code></pre>
<h2 id="slide-23-timing-دالة-القطر-تتمة"><bdi>Slide 23: <strong>timing: دالة القطر </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">diameter</span>(<span class="hljs-params">L</span>):
    farthest_dist = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i+<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            p1 = L[i]
            p2 = L[j]
            dist = math.sqrt((p1[<span class="hljs-number">0</span>]-p2[<span class="hljs-number">0</span>])**<span class="hljs-number">2</span>+(p1[<span class="hljs-number">1</span>]-p2[<span class="hljs-number">1</span>])**<span class="hljs-number">2</span>)
            <span class="hljs-keyword">if</span> dist &gt; farthest_dist:
                farthest_dist = dist
    <span class="hljs-keyword">return</span> farthest_dist
</code></pre>
<ul>
<li>يصير أبطأ بكثير مع نمو حجم المدخل</li>
<li><strong>Quadratic (تربيعي)</strong>: لقائمة طولها <code>len(L)</code>، تُنفّذ <code>len(L)/2</code> عملية في المتوسط لكل عنصر</li>
<li><code>len(L)</code> × <code>len(L)/2</code> عملية — أسوأ من النمو الخطي</li>
</ul>
<h2 id="slide-24-input-size-vs-running-time-حجم-المدخل-مقابل-زمن-التشغيل"><bdi>Slide 24: <strong>input size vs. running time </bdi>(حجم المدخل مقابل زمن التشغيل)</strong></h2>
<p>الدوال ونموّها:</p>
<table>
<thead>
<tr>
<th>الدالة</th>
<th>النمو</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>is_in</code></td>
<td><strong>linear (خطي)</strong></td>
</tr>
<tr>
<td><code>binary_search</code></td>
<td><strong>logarithmic (لوغاريتمي)</strong></td>
</tr>
<tr>
<td><code>diameter</code></td>
<td>تربيعي (quadratic)</td>
</tr>
</tbody>
</table>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الشريحة في الأصل رسم بياني (محاور_logarithmic) يقارن المنحنيات الثلاثة. الرسم غير مُضمَّن، ونُقلت أسماء الدوال وتصنيفات النمو المكتوبة على الرسم.</p>
</blockquote>
<h2 id="slide-25-two-different-machines-آلتان-مختلفتان"><bdi>Slide 25: <strong>two different machines </bdi>(آلتان مختلفتان)</strong></h2>
<ul>
<li>
<p><strong>My old laptop (حاسوبي المحمول القديم)</strong></p>
</li>
<li>
<p><strong>My old desktop (حاسوبي المكتبي القديم)</strong></p>
</li>
<li>
<p>أبطأ بنحو الضعفين للمسائل الكبيرة</p>
</li>
<li>
<p><strong>الملاحظة 1:</strong> حتى مع الشيفرة نفسها، قد تؤثّر الآلة الفعلية في السرعة.</p>
</li>
<li>
<p><strong>الملاحظة 2:</strong> إذا نظرت فقط إلى الزيادة النسبية في زمن التشغيل مقارنةً بتشغيل سابق، فإن مدة الإدخال <code>n</code> أضعاف الحجم تعني أن زمن التشغيل يتقاربي <code>n</code> أضعاف المدة.</p>
</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الشريحة تعرض منحنيين لأداء نفس الشيفرة على آلتين. الرسم غير مُضمَّن.</p>
</blockquote>
<h2 id="slide-26-dont-get-me-wrong-لا-تخطئني"><bdi>Slide 26: <strong>don't get me wrong! </bdi>(لا تُخطئني!)</strong></h2>
<ul>
<li>قياس الزمن أداة حاسمة لتقييم أداء البرامج</li>
<li>في نهاية المطاف، هو لا يُستبدل للتقييم في العالم الحقيقي</li>
<li><strong>لكن</strong> سنرى أداة تكميلية (تعقيد تقاربي (asymptotic complexity)) لها مزايا أخرى:
<ul>
<li>تقييم أَ priori (قبل كتابة الشيفرة أو تشغيلها)</li>
<li>تقيّم الخوارزمية بمعزل عن الآلة وعن التنفيذ (ما الكفاءة الجوهرية للخوارزمية؟)</li>
<li>يوفّر فهماً مباشرًا في تصميم الخوارزميات الكفؤة</li>
</ul>
</li>
</ul>
<h2 id="slide-27-counting-العد"><bdi>Slide 27: <strong>counting </bdi>(العدّ)</strong></h2>
<h2 id="slide-28-counting-operations-عد-العمليات"><bdi>Slide 28: <strong>counting operations </bdi>(عدّ العمليات)</strong></h2>
<ul>
<li>افترض أن هذه الخطوات تستغرق زمنًا ثابتًا:
<ul>
<li>العمليات الرياضية</li>
<li>المقارنات</li>
<li>الإسنادات</li>
<li>الوصول إلى الكائنات في الذاكرة</li>
</ul>
</li>
<li>عدّ عدد هذه العمليات التي تُنفَّذ كدالة في حجم المدخل</li>
</ul>
<p><strong><code>convert_to_km</code></strong> ← عمليتان (2 ops)</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">convert_to_km</span>(<span class="hljs-params">m</span>):
    <span class="hljs-keyword">return</span> m * <span class="hljs-number">1.609</span>
</code></pre>
<p><strong><code>sum_of</code></strong> ← <code>1+len(L)*3+1 = 3*len(L)+2</code> عملية</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_of</span>(<span class="hljs-params">L</span>):
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> L:
        total += i
    <span class="hljs-keyword">return</span> total
</code></pre>
<h2 id="slide-29-counting-operations-isin">Slide 29: <strong>counting operations: <code>is_in</code></strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_in_counter</span>(<span class="hljs-params">L, x</span>):
    <span class="hljs-keyword">global</span> count
    count += <span class="hljs-number">1</span> <span class="hljs-comment">#return of value</span>
    <span class="hljs-keyword">for</span> elt <span class="hljs-keyword">in</span> L:
        count += <span class="hljs-number">2</span> <span class="hljs-comment"># set elt, if == test</span>
        <span class="hljs-keyword">if</span> elt==x:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
</code></pre>
<h2 id="slide-30-counting-operations-isin-تتمة"><bdi>Slide 30: <strong>counting operations: <code>is_in</code> </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_in_counter</span>(<span class="hljs-params">L, x</span>):
    <span class="hljs-keyword">global</span> count
    count += <span class="hljs-number">1</span>
    <span class="hljs-keyword">for</span> elt <span class="hljs-keyword">in</span> L:
        count += <span class="hljs-number">2</span>
        <span class="hljs-keyword">if</span> elt==x:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
</code></pre>
<h2 id="slide-31-binary-search-عد-العمليات-البحث-المتنصيف"><bdi>Slide 31: <strong>binary search </bdi>(عدّ العمليات: البحث المتنصيف)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">binary_search_counter</span>(<span class="hljs-params">L, x</span>):
    <span class="hljs-keyword">global</span> count
    lo = <span class="hljs-number">0</span>
    hi = <span class="hljs-built_in">len</span>(L)
    count += <span class="hljs-number">3</span>
    <span class="hljs-keyword">while</span> hi-lo &gt; <span class="hljs-number">1</span>:
        count += <span class="hljs-number">2</span>
        mid = (hi+lo) // <span class="hljs-number">2</span>
        count += <span class="hljs-number">3</span>
        <span class="hljs-keyword">if</span> L[mid] &lt;= x:
            lo = mid
        <span class="hljs-keyword">else</span>:
            hi = mid
        count += <span class="hljs-number">3</span>
    count += <span class="hljs-number">3</span>
    <span class="hljs-keyword">return</span> L[lo] == x
</code></pre>
<h2 id="slide-32-counting-operations-النتائج">Slide 32: <strong>counting operations</strong> — النتائج</h2>
<p>اختبار <code>is_in</code>:</p>
<table>
<thead>
<tr>
<th>عدد العناصر</th>
<th>عدد العمليات المستخدَمة في <code>is_in</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>9</td>
</tr>
<tr>
<td>10</td>
<td>37</td>
</tr>
<tr>
<td>100</td>
<td>307</td>
</tr>
<tr>
<td>1000</td>
<td>3007</td>
</tr>
<tr>
<td>10000</td>
<td>30007</td>
</tr>
<tr>
<td>100000</td>
<td>300007</td>
</tr>
<tr>
<td>1000000</td>
<td>3000007</td>
</tr>
</tbody>
</table>
<p>اختبار <code>binary_search</code>:</p>
<table>
<thead>
<tr>
<th>عدد العناصر</th>
<th>عدد العمليات المستخدَمة في البحث المتنصيف</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>15</td>
</tr>
<tr>
<td>10</td>
<td>85</td>
</tr>
<tr>
<td>100</td>
<td>148</td>
</tr>
<tr>
<td>1000</td>
<td>211</td>
</tr>
<tr>
<td>10000</td>
<td>295</td>
</tr>
<tr>
<td>100000</td>
<td>358</td>
</tr>
<tr>
<td>1000000</td>
<td>421</td>
</tr>
</tbody>
</table>
<ul>
<li><strong>الملاحظة 1:</strong> عدد عمليات <code>is_in</code> يزداد بمعامل 10 مع زيادة الحجم بمعامل 10</li>
<li><strong>الملاحظة 2:</strong> لكن عدد عمليات البحث المتنصيف ينمو ببطء أكبر بكثير. غير واضح بمعدّل أيّ.</li>
</ul>
<h2 id="slide-33-input-size-vs-operation-count-حجم-المدخل-مقابل-عدد-العمليات"><bdi>Slide 33: <strong>input size vs. operation count </bdi>(حجم المدخل مقابل عدد العمليات)</strong></h2>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الشريحة رسم بياني لنمو عدد العمليات مقابل حجم المدخل لكلتا الدالتين. الرسم غير مُضمَّن، ونُقلت أرقام جدولَي الشريحة 31 التي يستند إليهما.</p>
</blockquote>
<h2 id="slide-34-measurement-and-counting-problems-مشاكل-القياس-والعد"><bdi>Slide 34: <strong>measurement and counting problems </bdi>(مشاكل القياس والعدّ)</strong></h2>
<ul>
<li><strong>قياس زمن التشغيل الحقيقي للبرنامج</strong>
<ul>
<li>يعتمد على الآلة</li>
<li>يعتمد على التنفيذ</li>
<li>المدخلات الصغيرة لا تُظهر النمو</li>
</ul>
</li>
<li><strong>عدّ العدد الدقيق للخطوات</strong>
<ul>
<li>يُفضي بنا إلى <strong>formula (صيغة)</strong>!</li>
<li>مستقل عن الآلة، وهذا شيء جيّد</li>
<li>يعتمد على التنفيذ</li>
<li>الثوابت الضربية والجمعية لا تهمّ عند المدخلات الكبيرة</li>
</ul>
</li>
<li>نريد أن:
<ul>
<li>نقيّم الخوارزمية</li>
<li>نقيّم <strong>scalability (قابلية التوسّع)</strong></li>
<li>نقيّم من حيث حجم المدخل</li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> المُقصد «قياس زمن التشغيل الحقيقي للبرنامج» (timing the exact running time of the program).</p>
</blockquote>
<h2 id="slide-35-efficiency-in-terms-of-input-the-big-picture-الصورة-الكبيرة"><bdi>Slide 35: <strong>efficiency in terms of input: the big picture </bdi>(الصورة الكبيرة)</strong></h2>
<ul>
<li>تذكّر <code>mysum</code> (حلقة واحدة) و<code>square</code> (حلقتان متداخلتان)</li>
</ul>
<p><strong><code>mysum(x)</code></strong></p>
<ul>
<li>ماذا حدث لكفاءة البرنامج مع زيادة <code>x</code>؟</li>
<li><code>x</code> أكبر بعشرة أضعاف يعني أن البرنامج
<ul>
<li>استغرق نحو عشرة أضعاف المدة للتشغيل</li>
<li>نفّذ نحو عشرة أضعاف عدد العمليات</li>
</ul>
</li>
<li>عبّر عنها بصورة «رتبة» (order of) مقارنةً بمتغيّر المدخل: الكفاءة = رتبة <code>x</code></li>
</ul>
<p><strong><code>square(x)</code></strong></p>
<ul>
<li>ماذا حدث لكفاءة البرنامج مع زيادة <code>x</code>؟</li>
<li><code>x</code> أكبر بضعفين يعني أن البرنامج
<ul>
<li>استغرق نحو أربعة أضعاف المدة للتشغيل</li>
<li>نفّذ نحو أربعة أضعاف عدد العمليات</li>
</ul>
</li>
<li><code>x</code> أكبر بعشرة أضعاف يعني أن البرنامج
<ul>
<li>استغرق نحو مئة ضعف المدة للتشغيل</li>
<li>نفّذ نحو مئة ضعف عدد العمليات</li>
</ul>
</li>
<li>عبّر عنها بصورة «رتبة» (order of) مقارنةً بمتغيّر المدخل: الكفاءة = رتبة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">x^2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></li>
</ul>
<h2 id="slide-36-order-of-growth-رتبة-النمو"><bdi>Slide 36: <strong>order of growth </bdi>(رتبة النمو)</strong></h2>
<h2 id="slide-37-orders-of-growth-رتب-النمو"><bdi>Slide 37: <strong>orders of growth </bdi>(رتب النمو)</strong></h2>
<ul>
<li>إنها <strong>notation (تدوين)</strong></li>
<li>يُقيّم البرامج عندما يكون المدخل كبيرًا جدًا</li>
<li>يعبّر عن نمو زمن تشغيل البرنامج</li>
<li>يضع <strong>upper bound (حدًّا أعلى)</strong> على النمو</li>
<li>لا يلزم الدقة: «رتبة» وليس نموًا «دقيقًا»</li>
<li>ركّز على أكبر العوامل في زمن التشغيل (أي قسم من البرنامج سيستغرق أطول وقت في التشغيل؟)</li>
</ul>
<h2 id="slide-38-approximation-طريقة-أفضل-طريقة-عامة-مع-التقريب"><bdi>Slide 38: <strong>approximation </bdi>(طريقة أفضل — طريقة عامة مع التقريب)</strong></h2>
<ul>
<li>استخدم فكرة عدّ العمليات في خوارزمية، لكن لا تقلق من التغيّرات الصغيرة في التنفيذ</li>
<li>عندما يكون <code>x</code> كبيرًا، فإن <code>3x+4</code> و<code>3x</code> و<code>x</code> متشابهة إلى حدّ كبير!</li>
<li>لا يهمّنا القيمة الدقيقة: <code>ops = 1+x(2+1)</code></li>
<li>عبّر عنها بصورة «رتبة» (order of) مقارنةً بالمدخل: <code>ops = Order of x</code></li>
<li>ركّز على أداء الخوارزمية عندما يصير حجم المسألة كبيرًا إلى حدّ غير محدود</li>
<li>صِل الزمن اللازم لإكمال الحساب بحجم مدخل المسألة</li>
<li>يلزمك أن تقرّر ما الذي ستقيسه. ما هو المدخل؟</li>
</ul>
<h2 id="slide-39-which-input-do-we-use-to-measure-efficiency-أي-مدخل"><bdi>Slide 39: <strong>which input do we use to measure efficiency? </bdi>(أيّ مدخل؟)</strong></h2>
<ul>
<li>نريد التعبير عن الكفاءة من حيث المدخل، لذلك يلزم أن نقرّر ما هو مدخلنا</li>
<li>قد يكون عددًا صحيحًا — مثل <code>convert_to_km(x)</code></li>
<li>قد يكون طول قائمة — مثل <code>list_sum(L)</code></li>
<li>أنت تقرّر عندما يكون للدالة أكثر من مُعامل — مثل <code>is_in(L, e)</code></li>
<li>قد يختلف الأمر حسب المدخل الذي تنظر إليه</li>
</ul>
<h2 id="slide-40-different-inputs-change-how-the-program-runs-المدخلات-المختلفة-تغير-طريقة-التشغيل"><bdi>Slide 40: <strong>different inputs change how the program runs </bdi>(المدخلات المختلفة تغيّر طريقة التشغيل)</strong></h2>
<ul>
<li>دالة تبحث عن عنصر في قائمة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_in</span>(<span class="hljs-params">L, e</span>):
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> i == e:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
</code></pre>
<ul>
<li>هل يستغرق البرنامج وقتًا أطول مع زيادة <code>e</code>؟</li>
<li>لا</li>
</ul>
<h2 id="slide-41-different-inputs-change-how-the-program-runs-تتمة"><bdi>Slide 41: <strong>different inputs change how the program runs </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_in</span>(<span class="hljs-params">L, e</span>):
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> i == e:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
</code></pre>
<ul>
<li>هل يستغرق البرنامج وقتًا أطول مع زيادة <code>L</code>؟</li>
<li>ماذا لو كان لـ <code>L</code> طول ثابت وعناصره أرقام كبيرة؟
<ul>
<li>لا</li>
</ul>
</li>
<li>ماذا لو كانت لـ <code>L</code> أطوال مختلفة؟
<ul>
<li>نعم!</li>
</ul>
</li>
</ul>
<h2 id="slide-42-different-inputs-change-how-the-program-runs-تتمة"><bdi>Slide 42: <strong>different inputs change how the program runs </bdi>(تتمة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">is_in</span>(<span class="hljs-params">L, e</span>):
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> L:
        <span class="hljs-keyword">if</span> i == e:
            <span class="hljs-keyword">return</span> <span class="hljs-literal">True</span>
    <span class="hljs-keyword">return</span> <span class="hljs-literal">False</span>
</code></pre>
<ul>
<li>عندما يكون <code>e</code> هو العنصر الأول في القائمة ← <strong>BEST CASE (الحالة الأفضل)</strong></li>
<li>عندما ننظر في نحو نصف عناصر القائمة ← <strong>AVERAGE CASE (الحالة المتوسطة)</strong></li>
<li>عندما لا يكون <code>e</code> في القائمة ← <strong>WORST CASE (الحالة الأسوأ)</strong></li>
<li>نريد قياس هذا السلوك بطريقة عامة</li>
</ul>
<h2 id="slide-43-asymptotic-growth-النمو-التقاربي"><bdi>Slide 43: <strong>asymptotic growth </bdi>(النمو التقاربي)</strong></h2>
<ul>
<li>الهدف: وصف كيف ينمو الزمن مع نمو حجم المدخل</li>
<li>صيغة تربط المدخل بعدد العمليات</li>
<li>لدينا صيغة لعدد العمليات اللازمة لحساب خوارزمية، ونريد معرفة السلوك التقاربي عندما يصير حجم المسألة كبيرًا</li>
<li>نريد وضع حدّ على النمو</li>
<li>لا يلزم الدقة: «رتبة» وليس نموًا «دقيقًا»</li>
<li>سنركّز على <strong>term (الحدّ)</strong> الذي ينمو أسرع</li>
<li>نتجاهل الثوابت الجمعية والضربية، لأننا نريد أن نعرف كيف يزداد الزمن اللازم بسرعة مع زيادة حجم المدخل</li>
<li>هذا ما يُسمّى <strong>order of growth (رتبة النمو)</strong></li>
<li>نستخدم المفاهيم الرياضية «O الكبير» (big O) و«ثيتا الكبير» (big Θ)</li>
</ul>
<h2 id="slide-44-big-o-تعريف-o-الكبير"><bdi>Slide 44: <strong>Big O </bdi>(تعريف O الكبير)</strong></h2>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>20</mn><mi>x</mi><mo>+</mo><mn>1</mn><mo>=</mo><mi>O</mi><mo stretchy="false">(</mo><msup><mi>x</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">3x^2 + 20x + 1 = O(x^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></span>
<ul>
<li>لنفترض أن شيفرة ما تعمل في <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>20</mn><mi>x</mi><mo>+</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">f(x) = 3x^2 + 20x + 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span></span> خطوة</li>
<li>فكّر في هذا في الصيغة الناتجة عن عدّ عدد العمليات.</li>
<li><strong>ليس</strong> حدًّا أعلى؛ مع <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>x</mi><mo>→</mo><mi mathvariant="normal">∞</mi></mrow><annotation encoding="application/x-tex">x \\to \\infty</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">→</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord">∞</span></span></span></span></span> سيتجاوزه <code>f(x)</code> دائمًا</li>
<li>لن يتقاطعا أبدًا مرة أخرى!</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>g</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>x</mi></mrow><annotation encoding="application/x-tex">g(x) = x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span></span>
<ul>
<li>O الكبير طريقة لوضع حدّ أعلى على نمو أي دالة</li>
<li><strong>Crossover (التقاطع)</strong></li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>4</mn><msup><mi>x</mi><mn>2</mn></msup><mo>&gt;</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>20</mn><mi>x</mi><mo>+</mo><mn>1</mn><mspace width="1em"/><mi mathvariant="normal">∀</mi><mi>x</mi><mo>&gt;</mo><mn>20.04</mn></mrow><annotation encoding="application/x-tex">4x^2 &gt; 3x^2 + 20x + 1 \\quad \\forall x &gt; 20.04</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9032em;vertical-align:-0.0391em;"></span><span class="mord">4</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7335em;vertical-align:-0.0391em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:1em;"></span><span class="mord">∀</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">20.04</span></span></span></span></span>
<ul>
<li><span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>O</mi><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">f(x) = O(g(x))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">))</span></span></span></span></span> يعني أن <code>g(x)</code> مضروبة في ثابت ما ستتجاوز <code>f(x)</code> دائمًا فوق عتبة ما</li>
<li><strong>eventually («في النهاية»)</strong> أي فوق قيمة عتبة معيّنة من <code>x</code></li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الشريحة في الأصل رسم بياني لمنحنيين: المنحنى البرتقالي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>4</mn><msup><mi>x</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">4x^2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord">4</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span> والمنحنى الأزرق <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>20</mn><mi>x</mi><mo>+</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">3x^2+20x+1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span>، مع تحديد نقطة التقاطع عند <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><mn>20.04</mn></mrow><annotation encoding="application/x-tex">x = 20.04</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">20.04</span></span></span></span> ووسم «Never cross again!». الرسم غير مُضمَّن، ونُقلت المعادلات والوسوم.</p>
</blockquote>
<h2 id="slide-45-big-o-formally-o-الكبير-رسميا"><bdi>Slide 45: <strong>Big O, formally </bdi>(O الكبير رسميًا)</strong></h2>
<ul>
<li>حدّ O الكبير هو حدّ أعلى على نمو دالة ما</li>
<li><span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>O</mi><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">f(x) = O(g(x))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">))</span></span></span></span></span> تعني أن هناك ثابتين <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">c_0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> و<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">x_0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> بحيث <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub><mtext> </mtext><mi>g</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>≥</mo><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mspace width="1em"/><mtext>لكل </mtext><mi>x</mi><mo>&gt;</mo><msub><mi>x</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">c_0 \\, g(x) \\ge f(x) \\quad \\text{لكل } x &gt; x_0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≥</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:1em;"></span><span class="mord text"><span class="mord">لكل </span></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span></li>
</ul>
<p><strong>مثال:</strong> <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>20</mn><mi>x</mi><mo>+</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">f(x) = 3x^2 + 20x + 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span></span></p>
<p><span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>O</mi><mo stretchy="false">(</mo><msup><mi>x</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">f(x) = O(x^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></span> لأن <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>4</mn><msup><mi>x</mi><mn>2</mn></msup><mo>&gt;</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>20</mn><mi>x</mi><mo>+</mo><mn>1</mn><mspace width="1em"/><mi mathvariant="normal">∀</mi><mi>x</mi><mo>≥</mo><mn>20</mn></mrow><annotation encoding="application/x-tex">4x^2 &gt; 3x^2 + 20x + 1 \\quad \\forall x \\ge 20</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9032em;vertical-align:-0.0391em;"></span><span class="mord">4</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8304em;vertical-align:-0.136em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:1em;"></span><span class="mord">∀</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≥</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">20</span></span></span></span></span></p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mo stretchy="false">(</mo><msub><mi>c</mi><mn>0</mn></msub><mo>=</mo><mn>4</mn><mo separator="true">,</mo><mtext> </mtext><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mn>20.000</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">(c_0 = 4,\\ x_0 = 20.000)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8389em;vertical-align:-0.1944em;"></span><span class="mord">4</span><span class="mpunct">,</span><span class="mspace"> </span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">20.000</span><span class="mclose">)</span></span></span></span></span>
<ul>
<li>التقاطع عند <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><mn>20.04</mn></mrow><annotation encoding="application/x-tex">x = 20.04</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">20.04</span></span></span></span></li>
<li>البرتقالي &gt; الأزرق لكل <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mn>20.04</mn></mrow><annotation encoding="application/x-tex">x &gt; 20.04</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5782em;vertical-align:-0.0391em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">20.04</span></span></span></span></li>
<li>هذان الخطان لن يتقاطعا أبدًا مرة أخرى</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>30</mn></mrow><annotation encoding="application/x-tex">0 \\le x \\le 30</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7804em;vertical-align:-0.136em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≤</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7719em;vertical-align:-0.136em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≤</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">30</span></span></span></span></li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>100</mn></mrow><annotation encoding="application/x-tex">0 \\le x \\le 100</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7804em;vertical-align:-0.136em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≤</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7719em;vertical-align:-0.136em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≤</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">100</span></span></span></span></li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الأرقام <code>0 &lt;= x &lt;= 30</code> و<code>0 &lt;= x &lt;= 100</code> هما حدّا محورَي الرسم الأفقي في النسخة الموسَّعة من الشريحة. المنحنيات نفسها غير مُضمَّنة.</p>
</blockquote>
<h2 id="slide-46-big-theta-تعريف-ثيتا-الكبير"><bdi>Slide 46: <strong>Big Theta </bdi>(تعريف ثيتا الكبير)</strong></h2>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>20</mn><mi>x</mi><mo>−</mo><mn>1</mn><mo>=</mo><mi>θ</mi><mo stretchy="false">(</mo><msup><mi>x</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">3x^2 - 20x - 1 = \\theta(x^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></span>
<ul>
<li>حدّ ثيتا الكبير هو حدّ أعلى <strong>وحدّ أدنى</strong> على نمو دالة ما</li>
<li>لنفترض <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>20</mn><mi>x</mi><mo>−</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">f(x) = 3x^2 - 20x - 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span></span></li>
</ul>
<p><span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">f(x) = \\Theta(g(x))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">))</span></span></span></span></span> تعني:</p>
<p>هناك ثابتين <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">c_0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> و<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">x_0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> بحيث <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub><mtext> </mtext><mi>g</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>≥</mo><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mspace width="1em"/><mtext>لكل </mtext><mi>x</mi><mo>&gt;</mo><msub><mi>x</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">c_0 \\, g(x) \\ge f(x) \\quad \\text{لكل } x &gt; x_0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≥</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:1em;"></span><span class="mord text"><span class="mord">لكل </span></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span></p>
<p><strong>و</strong></p>
<p>هناك ثابتين <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">c_1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> و<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>x</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">x_1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> بحيث <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>c</mi><mn>1</mn></msub><mtext> </mtext><mi>g</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>≤</mo><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mspace width="1em"/><mtext>لكل </mtext><mi>x</mi><mo>&gt;</mo><msub><mi>x</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">c_1 \\, g(x) \\le f(x) \\quad \\text{لكل } x &gt; x_1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≤</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:1em;"></span><span class="mord text"><span class="mord">لكل </span></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span></p>
<ul>
<li><strong>مثال:</strong> <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>x</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">f(x) = \\Theta(x^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></span> لأن <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>4</mn><msup><mi>x</mi><mn>2</mn></msup><mo>&gt;</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>20</mn><mi>x</mi><mo>−</mo><mn>1</mn><mspace width="1em"/><mi mathvariant="normal">∀</mi><mi>x</mi><mo>≥</mo><mn>0</mn><mspace width="1em"/><mo stretchy="false">(</mo><msub><mi>c</mi><mn>0</mn></msub><mo>=</mo><mn>4</mn><mo separator="true">,</mo><mtext> </mtext><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">4x^2 &gt; 3x^2 - 20x - 1 \\quad \\forall x \\ge 0 \\quad (c_0 = 4,\\ x_0 = 0)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9032em;vertical-align:-0.0391em;"></span><span class="mord">4</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8304em;vertical-align:-0.136em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:1em;"></span><span class="mord">∀</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≥</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:1em;"></span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8389em;vertical-align:-0.1944em;"></span><span class="mord">4</span><span class="mpunct">,</span><span class="mspace"> </span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">0</span><span class="mclose">)</span></span></span></span></span></li>
<li><strong>و</strong> <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><mo>&lt;</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>20</mn><mi>x</mi><mo>−</mo><mn>1</mn><mspace width="1em"/><mi mathvariant="normal">∀</mi><mi>x</mi><mo>≥</mo><mn>20</mn><mspace width="1em"/><mo stretchy="false">(</mo><msub><mi>c</mi><mn>1</mn></msub><mo>=</mo><mn>2</mn><mo separator="true">,</mo><mtext> </mtext><msub><mi>x</mi><mn>1</mn></msub><mo>=</mo><mn>20.000</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">2x^2 &lt; 3x^2 - 20x - 1 \\quad \\forall x \\ge 20 \\quad (c_1 = 2,\\ x_1 = 20.000)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9032em;vertical-align:-0.0391em;"></span><span class="mord">2</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&lt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8304em;vertical-align:-0.136em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:1em;"></span><span class="mord">∀</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≥</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">20</span><span class="mspace" style="margin-right:1em;"></span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8389em;vertical-align:-0.1944em;"></span><span class="mord">2</span><span class="mpunct">,</span><span class="mspace"> </span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">20.000</span><span class="mclose">)</span></span></span></span></span></li>
<li>البرتقالي &gt; الأزرق لكل <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">x &gt; 0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5782em;vertical-align:-0.0391em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span></li>
<li>الأزرق &gt; الأخضر لكل <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mn>20.04</mn></mrow><annotation encoding="application/x-tex">x &gt; 20.04</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5782em;vertical-align:-0.0391em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&gt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">20.04</span></span></span></span></li>
<li>هذان الخطان لن يتقاطعا أبدًا مرة أخرى</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>x</mi><mo>≤</mo><mn>100</mn></mrow><annotation encoding="application/x-tex">0 \\le x \\le 100</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7804em;vertical-align:-0.136em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≤</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7719em;vertical-align:-0.136em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≤</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">100</span></span></span></span></li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الشريحة رسم بياني بثلاثة منحنيات (برتقالي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>4</mn><msup><mi>x</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">4x^2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord">4</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span>، أزرق <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">f(x)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span></span></span></span>، وأخضر <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">2x^2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord">2</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span>) مع تحديد التقاطعات. الرسم غير مُضمَّن. وفي النص المستخرَج يظهر الحدّ الثاني مطبوعًا هكذا «∀x ≥ 20»، بينما وسوم الرسم تقول <code>x &gt; 20.04</code>؛ ونُقلت المعادلة كما في الأصل والوسم كما هو.</p>
</blockquote>
<h2 id="slide-47-theta-vs-o-ثيتا-مقابل-o"><bdi>Slide 47: <strong>Theta vs. O </bdi>(ثيتا مقابل O)</strong></h2>
<ul>
<li>
<p>في الممارسة، يُفضَّل حدود ثيتا لأنها «ضيّقة» (tight)</p>
</li>
<li>
<p>على سبيل المثال: <span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>20</mn><mi>x</mi><mo>−</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">f(x) = 3x^2 - 20x - 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span></span></p>
</li>
<li>
<p><span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mtext> </mtext><mi>x</mi><mo>=</mo><mi>O</mi><mtext> </mtext><msup><mi>x</mi><mn>2</mn></msup><mo>=</mo><mi>O</mi><mtext> </mtext><msup><mi>x</mi><mn>3</mn></msup><mo>=</mo><mi>O</mi><mo stretchy="false">(</mo><mn>2</mn><mi>x</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">f \\, x = O \\, x^2 = O \\, x^3 = O(2x)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord">2</span><span class="mord mathnormal">x</span><span class="mclose">)</span></span></span></span></span> وكل رتبة أعلى — لأنها كلّها تحدّ من أعلى</p>
</li>
<li>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mtext> </mtext><mi>x</mi><mo>=</mo><mi>θ</mi><mtext> </mtext><msup><mi>x</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">f \\, x = \\theta \\, x^2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span>
</li>
<li>
<p><span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mo mathvariant="normal">≠</mo><mi mathvariant="normal">Θ</mi><mtext> </mtext><msup><mi>x</mi><mn>3</mn></msup><mo mathvariant="normal">≠</mo><mi mathvariant="normal">Θ</mi><mtext> </mtext><mn>2</mn><mi>x</mi></mrow><annotation encoding="application/x-tex">\\ne \\Theta \\, x^3 \\ne \\Theta \\, 2x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mrel"><span class="mrel"><span class="mord katex-vbox"><span class="katex-thinbox"><span class="rlap"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="katex-inner"><span class="mord"><span class="mrel"></span></span></span><span class="katex-fix"></span></span></span></span></span><span class="mspace nobreak"></span><span class="mrel">=</span></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0585em;vertical-align:-0.1944em;"></span><span class="mord">Θ</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel"><span class="mrel"><span class="mord katex-vbox"><span class="katex-thinbox"><span class="rlap"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="katex-inner"><span class="mord"><span class="mrel"></span></span></span><span class="katex-fix"></span></span></span></span></span><span class="mspace nobreak"></span><span class="mrel">=</span></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord">Θ</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">2</span><span class="mord mathnormal">x</span></span></span></span></span> وكل رتبة أعلى — لأنها تحدّ من أعلى دون أن تحدّ من أدنى</p>
</li>
</ul>
<h2 id="slide-48-simplification-examples-أمثلة-على-التبسيط"><bdi>Slide 48: <strong>simplification examples </bdi>(أمثلة على التبسيط)</strong></h2>
<ul>
<li>تُحذف الثوابت والعوامل الضربية</li>
<li>يُركَّز على <strong>dominant term (الحدّ الغالب)</strong></li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo><mo>:</mo><msup><mi>n</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>n</mi><mo>+</mo><mn>2</mn></mrow><annotation encoding="application/x-tex">\\Theta(n^2) : n^2 + 2n + 2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">:</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">2</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">2</span></span></span></span></span>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>x</mi><mn>2</mn></msup><mo stretchy="false">)</mo><mo>:</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>100000</mn><mi>x</mi><mo>+</mo><mn>31000</mn></mrow><annotation encoding="application/x-tex">\\Theta(x^2) : 3x^2 + 100000x + 31000</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">:</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">100000</span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">31000</span></span></span></span></span>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>a</mi><mo stretchy="false">)</mo><mo>:</mo><mi>log</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>a</mi><mo stretchy="false">)</mo><mo>+</mo><mi>a</mi><mo>+</mo><mn>4</mn></mrow><annotation encoding="application/x-tex">\\Theta(a) : \\log(a) + a + 4</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">:</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">a</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">4</span></span></span></span></span>
<h2 id="slide-49-big-idea-الفكرة-الكبرى"><bdi>Slide 49: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<ul>
<li>عبّر عن ثيتا من حيث المدخل.</li>
<li>لا تستخدم <code>n</code> في كل مرة!</li>
</ul>
<h2 id="slide-50-you-try-it-جرب-بنفسك"><bdi>Slide 50: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<table>
<thead>
<tr>
<th>التعبير</th>
<th>رتبته</th>
</tr>
</thead>
<tbody>
<tr>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1000</mn><mo>∗</mo><mi>log</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>+</mo><mi>x</mi></mrow><annotation encoding="application/x-tex">1000*\\log(x) + x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1000</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(x)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>n</mi><mn>2</mn></msup><mi>log</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>+</mo><msup><mi>n</mi><mn>3</mn></msup></mrow><annotation encoding="application/x-tex">n^2\\log(n) + n^3</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>3</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n^3)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>log</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>y</mi><mo stretchy="false">)</mo><mo>+</mo><mn>0.000001</mn><mi>y</mi></mrow><annotation encoding="application/x-tex">\\log(y) + 0.000001y</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">y</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8389em;vertical-align:-0.1944em;"></span><span class="mord">0.000001</span><span class="mord mathnormal" style="margin-right:0.0359em;">y</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>y</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(y)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">y</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>2</mn><mi>b</mi><mo>+</mo><mn>1000</mn><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><mn>100</mn><mo>∗</mo><msup><mi>b</mi><mn>2</mn></msup><mo>+</mo><mn>0.0001</mn><msup><mi>a</mi><mn>3</mn></msup></mrow><annotation encoding="application/x-tex">2b + 1000a^2 + 100*b^2 + 0.0001a^3</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.0833em;"></span><span class="mord">2</span><span class="mord mathnormal">b</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord">1000</span><span class="mord"><span class="mord mathnormal">a</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">100</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord mathnormal">b</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord">0.0001</span><span class="mord"><span class="mord mathnormal">a</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mn>2</mn><mi>b</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(2b)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord">2</span><span class="mord mathnormal">b</span><span class="mclose">)</span></span></span></span> أو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>a</mi><mn>3</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(a^3)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">a</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span> أو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mn>2</mn><mi>b</mi><mo>+</mo><msup><mi>a</mi><mn>3</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(2b+a^3)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord">2</span><span class="mord mathnormal">b</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal">a</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></td>
</tr>
</tbody>
</table>
<ul>
<li>كلّها قد تكون صحيحة، ويعتمد الأمر على المدخل الذي نهتمّ به</li>
</ul>
<h2 id="slide-51-using-theta-to-evaluate-your-algorithm-استخدام-ثيتا-لتقييم-خوارزميتك"><bdi>Slide 51: <strong>using Theta to evaluate your algorithm </bdi>(استخدام ثيتا لتقييم خوارزميتك)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">fact_iter</span>(<span class="hljs-params">n</span>):
    <span class="hljs-string">&quot;&quot;&quot;assumes n an int &gt;= 0&quot;&quot;&quot;</span>
    answer = <span class="hljs-number">1</span>
    <span class="hljs-keyword">while</span> n &gt; <span class="hljs-number">1</span>:
        answer *= n
        n -= <span class="hljs-number">1</span>
    <span class="hljs-keyword">return</span> answer
</code></pre>
<ul>
<li>عدد الخطوات: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>5</mn><mi>n</mi><mo>+</mo><mn>2</mn></mrow><annotation encoding="application/x-tex">5n + 2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">2</span></span></span></span></li>
<li><strong>worst case asymptotic complexity (تعقيد تقاربي في أسوأ حالة)</strong>:</li>
<li>تجاهل الثوابت الجمعية
<ul>
<li><code>2</code> لا يهمّ عندما يكون <code>n</code> كبيرًا</li>
</ul>
</li>
<li>تجاهل الثوابت الضربية
<ul>
<li><code>5</code> لا يهمّ إذا أردنا فقط أن نعرف كيف يغيّر زيادة <code>n</code> الزمن اللازم</li>
</ul>
</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></span>
<h2 id="slide-52-loops-in-series-دمج-أصناف-التعقيد-الحلقات-على-التوالي"><bdi>Slide 52: <strong>loops in series </bdi>(دمج أصناف التعقيد — الحلقات على التوالي)</strong></h2>
<ul>
<li>حلّل العبارات داخل الدوال للحصول على رتبة النمو</li>
<li>طبّق بعض القواعد، وركّز على الحدّ الغالب</li>
<li><strong>قانون الجمع لِـ <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta()</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mclose">)</span></span></span></span>:</strong>
<ul>
<li>يُستخدم مع العبارات المتتابعة</li>
</ul>
</li>
<li>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>f</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo>+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>f</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>+</mo><mi>g</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(f(n)) + \\Theta(g(n)) = \\Theta(f(n) + g(n))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">))</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">))</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">))</span></span></span></span></span>
</li>
<li>على سبيل المثال:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;a&#x27;</span>)       <span class="hljs-comment"># Θ(n)</span>

<span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n*n):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;b&#x27;</span>)       <span class="hljs-comment"># Θ(n^2)</span>
</code></pre>
<ul>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo>∗</mo><mi>n</mi><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo>+</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n) + \\Theta(n * n) = \\Theta(n + n^2) = \\Theta(n^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span> بسبب حدّ <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>n</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">n^2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span> الغالب</li>
</ul>
<h2 id="slide-53-nested-loops-دمج-أصناف-التعقيد-الحلقات-المتداخلة"><bdi>Slide 53: <strong>nested loops </bdi>(دمج أصناف التعقيد — الحلقات المتداخلة)</strong></h2>
<ul>
<li>حلّل العبارات داخل الدوال للحصول على رتبة النمو</li>
<li>طبّق بعض القواعد، وركّز على الحدّ الغالب</li>
<li><strong>قانون الضرب لِـ <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi></mrow><annotation encoding="application/x-tex">\\Theta</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord">Θ</span></span></span></span>:</strong>
<ul>
<li>يُستخدم مع العبارات/الحلقات المتداخلة</li>
</ul>
</li>
<li>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>f</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo>∗</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>f</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>∗</mo><mi>g</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(f(n)) * \\Theta(g(n)) = \\Theta(f(n) * g(n))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">))</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">))</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">))</span></span></span></span></span>
</li>
<li>على سبيل المثال:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n):              <span class="hljs-comment"># Θ(n)</span>
    <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n//<span class="hljs-number">2</span>):       <span class="hljs-comment"># Θ(n) لكل تكرار للحلقة الخارجية</span>
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;a&#x27;</span>)
</code></pre>
<ul>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>×</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo>×</mo><mi>n</mi><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n) \\times \\Theta(n) = \\Theta(n \\times n) = \\Theta(n^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></li>
<li>الحلقة الخارجية تعمل <code>n</code> مرات والحلقة الداخلية تعمل <code>n</code> مرات لكل تكرار من الحلقة الخارجية.</li>
</ul>
<h2 id="slide-54-complexity-analysis-تحليل-التعقيد"><bdi>Slide 54: <strong>complexity analysis </bdi>(تحليل التعقيد)</strong></h2>
<ul>
<li>ما هو تعقيد ثيتا لهذا البرنامج؟</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params">x</span>):
    answer = <span class="hljs-number">1</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(x):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i,x):
            answer += <span class="hljs-number">2</span>
    <span class="hljs-keyword">return</span> answer
</code></pre>
<ul>
<li>
<p>الحلقة الخارجية <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(x)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span></span></span></span></p>
</li>
<li>
<p>الحلقة الداخلية <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(x)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span></span></span></span></p>
</li>
<li>
<p>كل ما تبقّى <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></p>
</li>
<li>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo><mo>+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>∗</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>∗</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo><mo>+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(1) + \\Theta(x) * \\Theta(x) * \\Theta(1) + \\Theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">x</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></span>
</li>
<li>
<p>التعقيد الكلي هو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>x</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(x^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">x</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span> بقواعد الجمع والضرب</p>
</li>
</ul>
<h2 id="slide-55-you-try-it-جرب-بنفسك"><bdi>Slide 55: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>ما هو تعقيد ثيتا لهذا البرنامج؟ انتبه لوصفه من حيث المدخل</li>
<li>(تلميح: ما الذي يهمّ مع القوائم، حجم عناصرها أم طولها؟)</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params">L</span>):
    Lnew = []
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> L:
        Lnew.append(i**<span class="hljs-number">2</span>)
    <span class="hljs-keyword">return</span> Lnew
</code></pre>
<p><strong>الإجابة:</strong></p>
<ul>
<li>الحلقة: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(len(L))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mclose">))</span></span></span></span></li>
<li><code>f</code> هي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(len(L))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mclose">))</span></span></span></span></li>
</ul>
<h2 id="slide-56-you-try-it-جرب-بنفسك"><bdi>Slide 56: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>ما هو تعقيد ثيتا لهذا البرنامج؟</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>(<span class="hljs-params">L, L1, L2</span>):
    <span class="hljs-string">&quot;&quot;&quot; L, L1, L2 are the same length &quot;&quot;&quot;</span>
    inL1 = <span class="hljs-literal">False</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">if</span> L[i] == L1[i]:
            inL1 = <span class="hljs-literal">True</span>
    inL2 = <span class="hljs-literal">False</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">if</span> L[i] == L2[i]:
            inL2 = <span class="hljs-literal">True</span>
    <span class="hljs-keyword">return</span> inL1 <span class="hljs-keyword">and</span> inL2
</code></pre>
<p><strong>الإجابة:</strong></p>
<ul>
<li>الحلقة: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo>+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(len(L)) + \\Theta(len(L))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mclose">))</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mclose">))</span></span></span></span></li>
<li><code>f</code> هي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(len(L))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mclose">))</span></span></span></span> أو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mn>1</mn><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(len(L1))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mord">1</span><span class="mclose">))</span></span></span></span> أو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mn>2</mn><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(len(L2))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mord">2</span><span class="mclose">))</span></span></span></span></li>
</ul>
<h2 id="slide-57-complexity-classes-أصناف-التعقيد"><bdi>Slide 57: <strong>complexity classes </bdi>(أصناف التعقيد)</strong></h2>
<p>نريد تصميم خوارزميات تكون أقرب ما يمكن إلى أعلى هذا التسلسل الهرمي قدر الإمكان</p>
<ul>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span> تدل على زمن تشغيل ثابت</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(\\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> تدل على زمن تشغيل لوغاريتمي</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> تدل على زمن تشغيل خطي</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n \\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> تدل على زمن تشغيل لوغاريتمي-خطي</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mi>c</mi></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n^c)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">c</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span> تدل على زمن تشغيل <strong>polynomial (متعدّد الحدود)</strong> — حيث <code>c</code> ثابت</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>c</mi><mi>n</mi></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(c^n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">n</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span> تدل على زمن تشغيل <strong>exponential (أُسّي)</strong> — حيث <code>c</code> ثابت مرفوع إلى أُسّ يعتمد على حجم المدخل</li>
</ul>
<h2 id="slide-58-complexity-growth-نمو-أصناف-التعقيد"><bdi>Slide 58: <strong>complexity growth </bdi>(نمو أصناف التعقيد)</strong></h2>
<table>
<thead>
<tr>
<th>الصنف</th>
<th>N = 10</th>
<th>N = 100</th>
<th>N = 1000</th>
<th>N = 1000000</th>
</tr>
</thead>
<tbody>
<tr>
<td>Constant (ثابت)</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>Logarithmic (لوغاريتمي)</td>
<td>1</td>
<td>2</td>
<td>3</td>
<td>6</td>
</tr>
<tr>
<td>Linear (خطي)</td>
<td>10</td>
<td>100</td>
<td>1000</td>
<td>1000000</td>
</tr>
<tr>
<td>Log-linear (لوغاريتمي-خطي)</td>
<td>10</td>
<td>200</td>
<td>3000</td>
<td>6000000</td>
</tr>
<tr>
<td>Polynomial (متعدّد الحدود)</td>
<td>100</td>
<td>10000</td>
<td>1000000</td>
<td>1000000000000</td>
</tr>
<tr>
<td>Exponential (أُسّي)</td>
<td>1024</td>
<td>1267650600228229</td>
<td>4014967030705376</td>
<td>1071508607186267320948425049060001810561404811705533607495500997724955095019507183129258198524957007686984145252000000000000000000000000000</td>
</tr>
</tbody>
</table>
<ul>
<li>حظًا موفّقًا!!</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> عمود <code>N = 10</code> لأُسّي هو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>2</mn><mn>10</mn></msup><mo>=</mo><mn>1024</mn></mrow><annotation encoding="application/x-tex">2^{10} = 1024</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">10</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1024</span></span></span></span>، وعمود <code>N = 100</code> هو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>2</mn><mn>100</mn></msup></mrow><annotation encoding="application/x-tex">2^{100}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">100</span></span></span></span></span></span></span></span></span></span></span></span>، وعمود <code>N = 1000</code> هو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>2</mn><mn>1000</mn></msup></mrow><annotation encoding="application/x-tex">2^{1000}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1000</span></span></span></span></span></span></span></span></span></span></span></span>، وعمود <code>N = 1000000</code> هو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>2</mn><mn>1000000</mn></msup></mrow><annotation encoding="application/x-tex">2^{1000000}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1000000</span></span></span></span></span></span></span></span></span></span></span></span>. أرقام هذه القيم الضخمة في الملف الأصلي موزّعة على أسطر متتابعة بلا فاصل، وقد نُقلت كما هي بلا حذف أو تقريب. ولاحظ أن عدد خاناتها يزداد بنحو رتبة مقدار لكل مضاعف إضافي من 10 في <code>N</code>.</p>
</blockquote>
<h2 id="slide-59-summary-الخلاصة"><bdi>Slide 59: <strong>summary </bdi>(الخلاصة)</strong></h2>
<ul>
<li><strong>قياس الزمن</strong> يعتمد على الآلة/التنفيذ/الخوارزمية</li>
<li><strong>عدّ العمليات</strong> يعتمد على التنفيذ/الخوارزمية</li>
<li><strong>رتبة النمو</strong> تعتمد على الخوارزمية</li>
<li><strong>قارن كفاءة الخوارزميات</strong>
<ul>
<li>تدوين يصف النمو</li>
<li>رتبة النمو الأدنى أفضل</li>
<li>مستقل عن الآلة أو عن تنفيذ بعينه</li>
</ul>
</li>
<li><strong>باستخدام ثيتا</strong>
<ul>
<li>صِف رتبة النمو التقاربي (asymptotic order of growth)</li>
<li>التدوين التقاربي (asymptotic notation)</li>
<li>حدّ أعلى وحدّ أدنى</li>
</ul>
</li>
</ul>
<h2 id="slide-60-mit-opencourseware">Slide 60: <strong>MIT OpenCourseWare</strong></h2>
<ul>
<li><a href="https://ocw.mit.edu">https://ocw.mit.edu</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022</li>
<li>ولمعلومات كيفية الاستشهاد بهذه المواد أو شروط استخدامها، راجع: <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a></li>
</ul>
`,m={book:s,chapter:a,chapterTitle:n,slug:t,title:p,headings:e,html:l};export{s as book,a as chapter,n as chapterTitle,m as default,e as headings,l as html,t as slug,p as title};
