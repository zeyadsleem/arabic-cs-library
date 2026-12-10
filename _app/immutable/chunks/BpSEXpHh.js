const s="mit-6100l",a="lecture-24",n="المحاضرة 24: خوارزميات الترتيب (Sorting Algorithms)",t="notes",e="المحاضرة 24: خوارزميات الترتيب (Sorting Algorithms)",m=[{depth:2,id:"المصادر-والنسبة-والترخيص",text:"المصادر والنسبة والترخيص"},{depth:2,id:"الشريحة-1-sorting-algorithms-خوارزميات-الترتيب",text:"الشريحة 1: Sorting Algorithms (خوارزميات الترتيب)"},{depth:2,id:"الشريحة-2-البحث-في-قائمة-مرتبة-حيث-n-هو-lenl",text:"الشريحة 2: البحث في قائمة مرتّبة — حيث n هو len(L)"},{depth:2,id:"الشريحة-3-amortized-cost-التكلفة-المطفرة-حيث-n-هو-lenl",text:"الشريحة 3: amortized cost (التكلفة المُطفَّرة) — حيث n هو len(L)"},{depth:2,id:"الشريحة-4-خوارزميات-الترتيب",text:"الشريحة 4: خوارزميات الترتيب"},{depth:2,id:"الشريحة-5-bogo-random-monkey-sort-الترتيب-العشوائي",text:"الشريحة 5: Bogo / Random / Monkey Sort (الترتيب العشوائي)"},{depth:2,id:"الشريحة-6-complexity-of-bogo-sort-تعقيد-الترتيب-العشوائي",text:"الشريحة 6: complexity of bogo sort (تعقيد الترتيب العشوائي)"},{depth:2,id:"الشريحة-7-bubble-sort-الترتيب-الفقاعي",text:"الشريحة 7: Bubble Sort (الترتيب الفقاعي)"},{depth:2,id:"الشريحة-8-تعقيد-الترتيب-الفقاعي",text:"الشريحة 8: تعقيد الترتيب الفقاعي"},{depth:2,id:"الشريحة-9-selection-sort-الترتيب-بالاختيار",text:"الشريحة 9: Selection Sort (الترتيب بالاختيار)"},{depth:2,id:"الشريحة-10-تعقيد-الترتيب-بالاختيار",text:"الشريحة 10: تعقيد الترتيب بالاختيار"},{depth:2,id:"الشريحة-11-نسخة-مختلفة-من-الترتيب-بالاختيار-لا-تبدل-في-كل-مرة",text:"الشريحة 11: نسخة مختلفة من الترتيب بالاختيار: لا تبدّل في كل مرّة"},{depth:2,id:"الشريحة-12-merge-sort-الترتيب-بالدمج",text:"الشريحة 12: Merge Sort (الترتيب بالدمج)"},{depth:2,id:"الشريحة-13-الترتيب-بالدمج-اقسم-وانتصر",text:"الشريحة 13: الترتيب بالدمج — «اقسم وانتصر»"},{depth:2,id:"الشريحة-14-الترتيب-بالدمج-اقسم-وانتصر-بعد-أول-عمليات-الفرز",text:"الشريحة 14: الترتيب بالدمج — «اقسم وانتصر» بعد أول عمليات الفرز"},{depth:2,id:"الشريحة-15-الترتيب-بالدمج-اقسم-وانتصر-بعد-الدمج-الثاني",text:"الشريحة 15: الترتيب بالدمج — «اقسم وانتصر» بعد الدمج الثاني"},{depth:2,id:"الشريحة-16-الترتيب-بالدمج-اقسم-وانتصر-بعد-الدمج-الثالث",text:"الشريحة 16: الترتيب بالدمج — «اقسم وانتصر» بعد الدمج الثالث"},{depth:2,id:"الشريحة-17-الترتيب-بالدمج-اقسم-وانتصر-انتهى",text:"الشريحة 17: الترتيب بالدمج — «اقسم وانتصر»: انتهى"},{depth:2,id:"الشريحة-18-عرض-توضيحي-للترتيب-بالدمج",text:"الشريحة 18: عرض توضيحي للترتيب بالدمج"},{depth:2,id:"الشريحة-19-نظرة-أوسع-على-خطوة-الدمج-مثال",text:"الشريحة 19: نظرة أوسع على خطوة الدمج (مثال)"},{depth:2,id:"الشريحة-20-خطوة-دمج-القوائم-الفرعية",text:"الشريحة 20: خطوة دمج القوائم الفرعية"},{depth:2,id:"الشريحة-21-تعقيد-خطوة-الدمج",text:"الشريحة 21: تعقيد خطوة الدمج"},{depth:2,id:"الشريحة-22-خوارزمية-الترتيب-بالدمج-كاملة-بالاستدعاء-الذاتي",text:"الشريحة 22: خوارزمية الترتيب بالدمج كاملة — بالاستدعاء الذاتي"},{depth:2,id:"الشريحة-23-شجرة-الاستدعاء-الذاتي-في-الترتيب-بالدمج",text:"الشريحة 23: شجرة الاستدعاء الذاتي في الترتيب بالدمج"},{depth:2,id:"الشريحة-24-تعقيد-الترتيب-بالدمج",text:"الشريحة 24: تعقيد الترتيب بالدمج"},{depth:2,id:"الشريحة-25-خلاصة-خوارزميات-الترتيب-حيث-n-هو-lenl",text:"الشريحة 25: خلاصة خوارزميات الترتيب — حيث n هو len(L)"},{depth:2,id:"الشريحة-26-خلاصة-التعقيد",text:"الشريحة 26: خلاصة التعقيد"},{depth:2,id:"الشريحة-27-mit-opencourseware",text:"الشريحة 27: MIT OpenCourseWare"}],l=`<h1><bdi>Sorting Algorithms </bdi>(خوارزميات الترتيب)</h1>
<h2 id="المصادر-والنسبة-والترخيص">المصادر والنسبة والترخيص</h2>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة على MIT OpenCourseWare: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-24-sorting-algorithms/</li>
<li>ملف الشرائح (صفحة الوصف): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec24_pdf/</li>
<li>ملف الشرائح (PDF مباشر): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec24.pdf</li>
<li>ملف الشيفرة: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec24_code_py/</li>
<li>تفريغ المحاضرة على MIT OpenCourseWare (بالإنجليزية): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec24/</li>
<li>الترخيص: CC BY-NC-SA 4.0 — https://creativecommons.org/licenses/by-nc-sa/4.0/</li>
<li>شروط الاستخدام في MIT OpenCourseWare: https://ocw.mit.edu/terms/</li>
</ul>
<p><strong>منهج الترجمة:</strong> نُقلت هذه المحاضرة ترجمةً عربية كاملة أمينة لمحتوى ملف الشرائح الأصلي في MIT OpenCourseWare، تحت رخصة CC BY-NC-SA 4.0 التي تسمح بإعادة التوزيع مع الإبقاء على الإسناد والتأهيل والإشارة إلى التغيير، وبشرط أن يكون الاستخدام غير تجاري وأن تُوزَّع كل ترجمة مشتقّة تحت الرخصة نفسها. <strong>pseudocode (أُبقيت الشيفرة الخوارزمية والشيفرة الكاذبة)</strong> كما هي بالإنجليزية، ولم تُترجَم الأسماء والمكتبة ولا الكلمات المفتاحية في Python. لكل شريحة من الشرائح السبع والعشرين عنوانها الخاص. <strong>لم تُضمَّن الرسوم التوضيحية</strong> لأن حقوقها مستقلّة عن رخصة MIT؛ وقد أَوردت الشرائحُ 5 و7 و9 إشعار حقوقٍ صريحًا بصيغة «هذا المحتوى مستثنى من رخصة المشتقّ الإبداعي الخاصة بنا»، وقد نُقل نصُّ الإشعار هنا حرفيًّا مع بيان عدم إعادة نشر الصور.</p>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> تحمل تذييل شرائح هذه المحاضرة سطرًا متبقّيًا من عرض أقدم (<code>6.0001 LECTURE 9</code>) استُخدمت الشرائح فيه كقالب. هذا أثرٌ موجود في ملف MIT الأصلي، وليس إشارة إلى مقرر آخر.</p>
</blockquote>
<h2 id="الشريحة-1-sorting-algorithms-خوارزميات-الترتيب">الشريحة 1: <strong>Sorting Algorithms (خوارزميات الترتيب)</strong></h2>
<p>هذه المحاضرة عن خوارزميات الترتيب. يُرفق ملف الشرائح وملفات <code>.py</code> للمتابعة الجانبيًا.</p>
<h2 id="الشريحة-2-البحث-في-قائمة-مرتبة-حيث-n-هو-lenl">الشريحة 2: البحث في قائمة مرتّبة — حيث <code>n</code> هو <code>len(L)</code></h2>
<ul>
<li>باستخدام البحث الخطّي، البحث عن عنصر هو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span>.</li>
<li>باستخدام البحث الثنائي، يمكننا البحث عن عنصر في <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(\\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> — بافتراض أن القائمة مرتّبة!</li>
<li>متى يكون من المعقول أن نرتب أولًا ثم نبحث؟</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>S</mi><mi>O</mi><mi>R</mi><mi>T</mi><mo>+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo><mo>&lt;</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">SORT + \\Theta(\\log n) &lt; \\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal" style="margin-right:0.0576em;">S</span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&lt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></span>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mo>⇒</mo><mi>S</mi><mi>O</mi><mi>R</mi><mi>T</mi><mo>&lt;</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>−</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Rightarrow SORT &lt; \\Theta(n) - \\Theta(\\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.3669em;"></span><span class="mrel">⇒</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7224em;vertical-align:-0.0391em;"></span><span class="mord mathnormal" style="margin-right:0.0576em;">S</span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&lt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></span>
<p>«متى يكون الترتيب أصغر من <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span>؟!؟ هذا لا يحدث أبدًا!»</p>
<h2 id="الشريحة-3-amortized-cost-التكلفة-المطفرة-حيث-n-هو-lenl">الشريحة 3: <strong>amortized cost (التكلفة المُطفَّرة)</strong> — حيث <code>n</code> هو <code>len(L)</code></h2>
<ul>
<li>لماذا نرتّب أولًا إذن؟</li>
<li>رتّب القائمة مرّة واحدة ثم أجرِ عمليات بحث كثيرة.</li>
<li><strong>amortize (نُطفئ)</strong> كلفة الترتيب على عمليات البحث الكثيرة.</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>S</mi><mi>O</mi><mi>R</mi><mi>T</mi><mo>+</mo><mi>K</mi><mo>∗</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo><mo>&lt;</mo><mi>K</mi><mo>∗</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">SORT + K * \\Theta(\\log n) &lt; K * \\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal" style="margin-right:0.0576em;">S</span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.0715em;">K</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&lt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.0715em;">K</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∗</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span>، أي إن كان <code>K</code> كبيرًا فإن زمن الترتيب يصبح غير ذي أثر.</li>
</ul>
<h2 id="الشريحة-4-خوارزميات-الترتيب">الشريحة 4: خوارزميات الترتيب</h2>
<p>شريحة فاصلة.</p>
<h2 id="الشريحة-5-bogo-random-monkey-sort-الترتيب-العشوائي">الشريحة 5: <strong>Bogo / Random / Monkey Sort (الترتيب العشوائي)</strong></h2>
<ul>
<li>تُعرف أيضًا بـ: bogosort، stupidsort، slowsort، randomsort، shotgunsort.</li>
<li><strong>deck of cards (مجموعة ورق)</strong>:
<ul>
<li>ارمِها في الهواء.</li>
<li>اجمعها.</li>
<li>هل هي مرتّبة؟</li>
<li>كرّر إن لم تكن مرتّبة.</li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>إشعار حقوق في الشريحة الأصلية (نُقل نصًّا):</strong>
© Nmnogueira at English Wikipedia. License: CC-BY-SA. All rights reserved. This content is excluded from our Creative Commons license. For more information, see https://ocw.mit.edu/help/faq-fair-use/</p>
<p><strong>ملاحظة المترجم:</strong> صور Wikimedia هذه مرخّصة بـ CC BY-SA وهي <strong>مستثناة صراحةً</strong> من رخصة MIT OpenCourseWare، لذلك لم تُعَد نشرها هنا. الوصف النصّي أعلاه كافٍ لفهم الخوارزمية.</p>
</blockquote>
<h2 id="الشريحة-6-complexity-of-bogo-sort-تعقيد-الترتيب-العشوائي">الشريحة 6: <strong>complexity of bogo sort (تعقيد الترتيب العشوائي)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">bogo_sort</span>(<span class="hljs-params">L</span>):
    <span class="hljs-keyword">while</span> <span class="hljs-keyword">not</span> is_sorted(L):
        random.shuffle(L)
</code></pre>
<ul>
<li>أفضل حالة: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span> هو <code>len(L)</code>، للتحقّق من كون القائمة مرتّبة.</li>
<li>أسوأ حالة: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mo stretchy="false">?</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(?)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mclose">?)</span></span></span></span> — <strong>unbounded (غير محدودة)</strong> إن كانت الحظّ سيّئًا جدًّا.</li>
</ul>
<h2 id="الشريحة-7-bubble-sort-الترتيب-الفقاعي">الشريحة 7: <strong>Bubble Sort (الترتيب الفقاعي)</strong></h2>
<ul>
<li>قارن أزواجًا متتالية من العناصر.</li>
<li>بدّل العنصرين في كل زوج بحيث يكون الأصغر أولًا.</li>
<li>عند بلوغ نهاية القائمة، ابدأ من جديد.</li>
<li><strong>swaps (مبادلات)</strong> بعد اليوم.</li>
</ul>
<blockquote>
<p><strong>إشعار حقوق في الشريحة الأصلية (نُقل نصًّا):</strong>
© Nmnogueira at English Wikipedia. License: CC-BY-SA. All rights reserved. This content is excluded from our Creative Commons license. For more information, see https://ocw.mit.edu/help/faq-fair-use/</p>
</blockquote>
<p>quoting Donald Knuth في كتابه «The Art of Computer Programming»:</p>
<blockquote>
<p>«يبدو للترتيب الفقاعي <strong>bubble sort (الترتيب الفقاعي)</strong> أنه لا شيء يروّج له، إلا اسمًا سهل التلقّي وحقيقة أنه يقود إلى بعض المسائل النظرية المثيرة».</p>
</blockquote>
<h2 id="الشريحة-8-تعقيد-الترتيب-الفقاعي">الشريحة 8: تعقيد الترتيب الفقاعي</h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">bubble_sort</span>(<span class="hljs-params">L</span>):
    did_swap = <span class="hljs-literal">True</span>
    <span class="hljs-keyword">while</span> did_swap:
        did_swap = <span class="hljs-literal">False</span>
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">1</span>, <span class="hljs-built_in">len</span>(L)):
            <span class="hljs-keyword">if</span> L[j-<span class="hljs-number">1</span>] &gt; L[j]:
                did_swap = <span class="hljs-literal">True</span>
                L[j],L[j-<span class="hljs-number">1</span>] = L[j-<span class="hljs-number">1</span>],L[j]
</code></pre>
<ul>
<li>الحلقة <code>for</code> الداخلية تُجري المقارنات.</li>
<li>الحلقة <code>while</code> <strong>passes (تمريرات)</strong> حتى تصير المبادلات معدومة.</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span> حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span> هو <code>len(L)</code>، يلزم <code>len(L)-1</code> مقارنة و <code>len(L)-1</code> تمريرة.</li>
</ul>
<h2 id="الشريحة-9-selection-sort-الترتيب-بالاختيار">الشريحة 9: <strong>Selection Sort (الترتيب بالاختيار)</strong></h2>
<p><strong>الخطوة الأولى:</strong></p>
<ul>
<li><strong>minimum element (العنصر الأصغر)</strong>.</li>
<li>بدّله مع العنصر الموجود عند الفهرس 0.</li>
</ul>
<p><strong>الخطوة الثانية:</strong></p>
<ul>
<li>في القائمة الفرعية المتبقّية، استخرج العنصر الأصغر.</li>
<li>بدّله مع العنصر الموجود عند الفهرس 1.</li>
</ul>
<p><strong>احتفظ بالجزء الأيسر من القائمة مرتّبًا:</strong></p>
<ul>
<li>عند الخطوة <code>i</code>، تكون أول <code>i</code> عناصر في القائمة مرتّبة، وكل العناصر الأخرى أكبر من هذه العناصر الأولى.</li>
</ul>
<blockquote>
<p><strong>إشعار حقوق في الشريحة الأصلية (نُقل نصًّا):</strong>
© Nmnogueira at English Wikipedia. License: CC-BY-SA. All rights reserved. This content is excluded from our Creative Commons license. For more information, see https://ocw.mit.edu/help/faq-fair-use/</p>
</blockquote>
<h2 id="الشريحة-10-تعقيد-الترتيب-بالاختيار">الشريحة 10: تعقيد الترتيب بالاختيار</h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">selection_sort</span>(<span class="hljs-params">L</span>):
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(L)):
        <span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(i, <span class="hljs-built_in">len</span>(L)):
            <span class="hljs-keyword">if</span> L[j] &lt; L[i]:
                L[i], L[j] = L[j], L[i]
</code></pre>
<ul>
<li>تعقيد الترتيب بالاختيار هو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span> حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span> هو <code>len(L)</code>.</li>
<li>الحلقة الخارجية تُنفَّذ <code>len(L)</code> مرّة.</li>
<li>الحلقة الداخلية تُنفَّذ <code>len(L) – i</code> مرّة، أي <code>len(L)/2</code> في المتوسط.</li>
<li>ويمكن أيضًا التفكير في عدد مرات المقارنة عبر الحلقتين معًا: لنفرض <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi><mo>=</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">n = len(L)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mclose">)</span></span></span></span>:</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn><mo>+</mo><mo>⋯</mo><mo>+</mo><mi>n</mi><mo>=</mo><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo stretchy="false">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy="false">)</mo><mi mathvariant="normal">/</mi><mn>2</mn><mo>=</mo><msup><mi>n</mi><mn>2</mn></msup><mi mathvariant="normal">/</mi><mn>2</mn><mo>+</mo><mi>n</mi><mi mathvariant="normal">/</mi><mn>2</mn><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">1 + 2 + 3 + \\dots + n = (n)(n+1)/2 = n^2/2 + n/2 = \\Theta(n^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">2</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="minner">⋯</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">1</span><span class="mclose">)</span><span class="mord">/2</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mord">/2</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">n</span><span class="mord">/2</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></span>
<h2 id="الشريحة-11-نسخة-مختلفة-من-الترتيب-بالاختيار-لا-تبدل-في-كل-مرة">الشريحة 11: نسخة مختلفة من الترتيب بالاختيار: لا تبدّل في كل مرّة</h2>
<p>شريحة فاصلة تعرض تغيّرًا بسيطًا في الخوارزمية.</p>
<h2 id="الشريحة-12-merge-sort-الترتيب-بالدمج">الشريحة 12: <strong>Merge Sort (الترتيب بالدمج)</strong></h2>
<p>استخدِم منهج «اقسم وانتصر» (divide-and-conquer):</p>
<ul>
<li>إذا كان طول القائمة 0 أو 1 فهي مرتّبة أصلًا.</li>
<li>إذا كان في القائمة أكثر من عنصر:
<ul>
<li>قسّمها إلى قائمتين، ورتّب كلًّا منهما.</li>
<li>ادمج القائمتين الفرعيتين المرتّبتين:
<ul>
<li>انظر إلى العنصر الأول من كلٍّ منهما، وانقل الأصغر إلى نهاية النتيجة.</li>
<li>عندما تفرغ إحدى القائمتين، انسخ بقيّة الأخرى.</li>
</ul>
</li>
</ul>
</li>
</ul>
<h2 id="الشريحة-13-الترتيب-بالدمج-اقسم-وانتصر">الشريحة 13: الترتيب بالدمج — «اقسم وانتصر»</h2>
<p>رسم شجري يقسّم القائمة إلى أنصاف متساوية حتى القوائم الفرعية من عنصر واحد فقط:</p>
<table>
<thead>
<tr>
<th>المرحلة</th>
<th>القوائم</th>
</tr>
</thead>
<tbody>
<tr>
<td>المستوى الأعلى</td>
<td><code>unsorted</code> واحدة</td>
</tr>
<tr>
<td>التقسيم الأول</td>
<td><code>unsorted</code>, <code>unsorted</code></td>
</tr>
<tr>
<td>التقسيم التالي</td>
<td>أربع قوائم <code>unsorted</code></td>
</tr>
</tbody>
</table>
<ul>
<li>قسّم القائمة إلى نصفين حتى تحصل على قوائم فرعية من عنصر واحد فقط.</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> رسم الشجرة في الأصل يحوي خطوطًا متّصلة وحوافّ لا تحفظها طبقة النصّ المستخرَجة؛ وقد صيغت الشجرة هنا على شكل جدول يبيّن التقسيم فقط.</p>
</blockquote>
<h2 id="الشريحة-14-الترتيب-بالدمج-اقسم-وانتصر-بعد-أول-عمليات-الفرز">الشريحة 14: الترتيب بالدمج — «اقسم وانتصر» بعد أول عمليات الفرز</h2>
<p>نفس الشجرة، وقد صارت أربع من القوائم الفرعية <code>sort</code> (مرتّبة):</p>
<table>
<thead>
<tr>
<th>المرحلة</th>
<th>القوائم</th>
</tr>
</thead>
<tbody>
<tr>
<td>المستوى الأعلى</td>
<td><code>unsorted</code></td>
</tr>
<tr>
<td>المستوى الثاني</td>
<td><code>unsorted</code>, <code>unsorted</code></td>
</tr>
<tr>
<td>المستوى الثالث</td>
<td>أربع قوائم، اثنتان منها <code>sort</code> واثنتان <code>unsorted</code></td>
</tr>
<tr>
<td>المستوى الرابع</td>
<td><code>sort</code> و <code>merge</code> يتناوبان على الجانبين</td>
</tr>
</tbody>
</table>
<ul>
<li>ادمج بحيث تصير القوائم الفرعية مرتّبة بعد الدمج.</li>
</ul>
<h2 id="الشريحة-15-الترتيب-بالدمج-اقسم-وانتصر-بعد-الدمج-الثاني">الشريحة 15: الترتيب بالدمج — «اقسم وانتصر» بعد الدمج الثاني</h2>
<table>
<thead>
<tr>
<th>المرحلة</th>
<th>القوائم</th>
</tr>
</thead>
<tbody>
<tr>
<td>المستوى الأعلى</td>
<td><code>unsorted</code></td>
</tr>
<tr>
<td>المستوى الثاني</td>
<td><code>unsorted</code>, <code>sorted</code></td>
</tr>
<tr>
<td>المستوى الثالث</td>
<td>ثلاث قوائم <code>sorted</code> و واحدة <code>unsorted</code></td>
</tr>
<tr>
<td>المستوى الرابع</td>
<td><code>sorted</code> مع <code>merge</code></td>
</tr>
</tbody>
</table>
<ul>
<li>ادمج القوائم الفرعية المرتّبة؛ set صارت القوائم الفرعية مرتّبة بعد الدمج.</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الرقم التسلسلي الظاهر في نسخة نصّ هذه الشريحة هو بقايا الرسم ولا يمثّل جزءًا من الخوارزمية.</p>
</blockquote>
<h2 id="الشريحة-16-الترتيب-بالدمج-اقسم-وانتصر-بعد-الدمج-الثالث">الشريحة 16: الترتيب بالدمج — «اقسم وانتصر» بعد الدمج الثالث</h2>
<table>
<thead>
<tr>
<th>المرحلة</th>
<th>القوائم</th>
</tr>
</thead>
<tbody>
<tr>
<td>المستوى الأعلى</td>
<td><code>unsorted</code></td>
</tr>
<tr>
<td>المستوى الثاني</td>
<td><code>sorted</code></td>
</tr>
<tr>
<td>المستوى الثالث</td>
<td><code>sorted</code></td>
</tr>
</tbody>
</table>
<ul>
<li>ادمج القوائم الفرعية المرتّبة؛ set صارت القوائم الفرعية مرتّبة بعد الدمج.</li>
</ul>
<h2 id="الشريحة-17-الترتيب-بالدمج-اقسم-وانتصر-انتهى">الشريحة 17: الترتيب بالدمج — «اقسم وانتصر»: انتهى</h2>
<table>
<thead>
<tr>
<th>المستوى</th>
<th>الحالة</th>
</tr>
</thead>
<tbody>
<tr>
<td>الجذر</td>
<td><code>sorted</code></td>
</tr>
</tbody>
</table>
<h2 id="الشريحة-18-عرض-توضيحي-للترتيب-بالدمج">الشريحة 18: عرض توضيحي للترتيب بالدمج</h2>
<ol>
<li>قسّم المسألة إلى مشكلات فرعية بالاستدعاء الذاتي.</li>
<li>رتّب كل مسألة فرعية باستخدام دمج خطّي.</li>
<li>ادمج المشكلات الفرعية (المرتّبة) في قائمة المُخرج.</li>
</ol>
<h2 id="الشريحة-19-نظرة-أوسع-على-خطوة-الدمج-مثال">الشريحة 19: نظرة أوسع على خطوة الدمج (مثال)</h2>
<table>
<thead>
<tr>
<th>الباقي في القائمة ١</th>
<th>الباقي في القائمة ٢</th>
<th>المقارنة</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>[1,5,12,18,19,20]</code></td>
<td><code>[2,3,4,17]</code></td>
<td><code>1, 2</code></td>
<td><code>[]</code></td>
</tr>
<tr>
<td><code>[5,12,18,19,20]</code></td>
<td><code>[2,3,4,17]</code></td>
<td><code>5, 2</code></td>
<td><code>[1]</code></td>
</tr>
<tr>
<td><code>[5,12,18,19,20]</code></td>
<td><code>[3,4,17]</code></td>
<td><code>5, 3</code></td>
<td><code>[1,2]</code></td>
</tr>
<tr>
<td><code>[5,12,18,19,20]</code></td>
<td><code>[4,17]</code></td>
<td><code>5, 4</code></td>
<td><code>[1,2,3]</code></td>
</tr>
<tr>
<td><code>[5,12,18,19,20]</code></td>
<td><code>[17]</code></td>
<td><code>5, 17</code></td>
<td><code>[1,2,3,4]</code></td>
</tr>
<tr>
<td><code>[12,18,19,20]</code></td>
<td><code>[17]</code></td>
<td><code>12, 17</code></td>
<td><code>[1,2,3,4,5]</code></td>
</tr>
<tr>
<td><code>[18,19,20]</code></td>
<td><code>[17]</code></td>
<td><code>18, 17</code></td>
<td><code>[1,2,3,4,5,12]</code></td>
</tr>
<tr>
<td><code>[18,19,20]</code></td>
<td><code>[]</code></td>
<td><code>18, --</code></td>
<td><code>[1,2,3,4,5,12,17]</code></td>
</tr>
<tr>
<td><code>[]</code></td>
<td><code>[]</code></td>
<td></td>
<td><code>[1,2,3,4,5,12,17,18]</code></td>
</tr>
<tr>
<td></td>
<td></td>
<td></td>
<td><code>[1,2,3,4,5,12,17,18,19,20]</code></td>
</tr>
</tbody>
</table>
<h2 id="الشريحة-20-خطوة-دمج-القوائم-الفرعية">الشريحة 20: خطوة دمج القوائم الفرعية</h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">merge</span>(<span class="hljs-params">left, right</span>):
    result = []
    i,j = <span class="hljs-number">0</span>, <span class="hljs-number">0</span>
    <span class="hljs-keyword">while</span> i &lt; <span class="hljs-built_in">len</span>(left) <span class="hljs-keyword">and</span> j &lt; <span class="hljs-built_in">len</span>(right):
        <span class="hljs-keyword">if</span> left[i] &lt; right[j]:
            result.append(left[i])
            i += <span class="hljs-number">1</span>
        <span class="hljs-keyword">else</span>:
            result.append(right[j])
            j += <span class="hljs-number">1</span>
    <span class="hljs-keyword">while</span> (i &lt; <span class="hljs-built_in">len</span>(left)):
        result.append(left[i])
        i += <span class="hljs-number">1</span>
    <span class="hljs-keyword">while</span> (j &lt; <span class="hljs-built_in">len</span>(right)):
        result.append(right[j])
        j += <span class="hljs-number">1</span>
    <span class="hljs-keyword">return</span> result
</code></pre>
<h2 id="الشريحة-21-تعقيد-خطوة-الدمج">الشريحة 21: تعقيد خطوة الدمج</h2>
<ul>
<li>نمرّ على قائمتين في تمريرة واحدة فقط.</li>
<li>نقارن أصغر عنصر في كل قائمة فرعية فقط.</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>f</mi><mi>t</mi><mo stretchy="false">)</mo><mo>+</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>r</mi><mi>i</mi><mi>g</mi><mi>h</mi><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(len(left) + len(right))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mord mathnormal">t</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="mord mathnormal">i</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mord mathnormal">h</span><span class="mord mathnormal">t</span><span class="mclose">))</span></span></span></span> عنصرًا يُنسخ.</li>
<li>أسوأ حالة: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>l</mi><mi>o</mi><mi>n</mi><mi>g</mi><mi>e</mi><mi>r</mi><mi>l</mi><mi>i</mi><mi>s</mi><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(len(longer list))</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">o</span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mord mathnormal" style="margin-right:0.0278em;">er</span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">i</span><span class="mord mathnormal">s</span><span class="mord mathnormal">t</span><span class="mclose">))</span></span></span></span> مقارنة.</li>
<li>خطّي في طول القوائم.</li>
</ul>
<h2 id="الشريحة-22-خوارزمية-الترتيب-بالدمج-كاملة-بالاستدعاء-الذاتي">الشريحة 22: خوارزمية الترتيب بالدمج كاملة — بالاستدعاء الذاتي</h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">merge_sort</span>(<span class="hljs-params">L</span>):
    <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(L) &lt; <span class="hljs-number">2</span>:
        <span class="hljs-keyword">return</span> L[:]
    <span class="hljs-keyword">else</span>:
        middle = <span class="hljs-built_in">len</span>(L)//<span class="hljs-number">2</span>
        left = merge_sort(L[:middle])
        right = merge_sort(L[middle:])
        <span class="hljs-keyword">return</span> merge(left, right)
</code></pre>
<ul>
<li>يقسم القائمة تباعًا إلى أنصاف.</li>
<li><strong>depth-first (بعمق أولًا)</strong> بحيث يخضع أصغر القطع في فرع واحد قبل الانتقال إلى قطع أكبر.</li>
</ul>
<h2 id="الشريحة-23-شجرة-الاستدعاء-الذاتي-في-الترتيب-بالدمج">الشريحة 23: شجرة الاستدعاء الذاتي في الترتيب بالدمج</h2>
<p>المدخل <code>84165920</code>، والناتج <code>01245689</code>. الشجرة المقروءة من الجذر إلى الأور:</p>
<pre><code class="language-text">84165920  (Merge → 01245689)
├── 8416 (Merge)
│   ├── 84 (Merge)
│   │   ├── 8 (base case)
│   │   └── 4 (base case)
│   └── 16 (Merge)
│       ├── 1 (base case)
│       └── 6 (base case)
└── 5920 (Merge)
    ├── 59 (Merge)
    │   ├── 5 (base case)
    │   └── 9 (base case)
    └── 20 (Merge)
        ├── 2 (base case)
        └── 0 (base case)
</code></pre>
<h2 id="الشريحة-24-تعقيد-الترتيب-بالدمج">الشريحة 24: تعقيد الترتيب بالدمج</h2>
<p><strong>كل مستوى:</strong></p>
<ul>
<li><strong>عند مستوى الاستدعاء الذاتي الأول:</strong>
<ul>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi><mi mathvariant="normal">/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">n/2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">n</span><span class="mord">/2</span></span></span></span> عنصرًا في كل قائمة، وقائمتان.</li>
<li>دمج واحد <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>⇒</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Rightarrow \\Theta(n) + \\Theta(n) = \\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.3669em;"></span><span class="mrel">⇒</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span> هو <code>len(L)</code>.</li>
</ul>
</li>
<li><strong>عند مستوى الاستدعاء الذاتي الثاني:</strong>
<ul>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi><mi mathvariant="normal">/</mi><mn>4</mn></mrow><annotation encoding="application/x-tex">n/4</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">n</span><span class="mord">/4</span></span></span></span> عنصرًا في كل قائمة، وأربع قوائم.</li>
<li>دمجان <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>⇒</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Rightarrow \\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.3669em;"></span><span class="mrel">⇒</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span> هو <code>len(L)</code>.</li>
</ul>
</li>
<li>وهكذا…</li>
</ul>
<p><strong>عدد المستويات:</strong></p>
<ul>
<li>تقسيم القائمة إلى نصفين عند كل استدعاء ذاتي يعطينا مستوياتنا:
<ul>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(\\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span> هو <code>len(L)</code>.</li>
<li>مثل البحث بالتنصيف: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>=</mo><mi>n</mi><mi mathvariant="normal">/</mi><msup><mn>2</mn><mi>i</mi></msup></mrow><annotation encoding="application/x-tex">1 = n/2^i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0747em;vertical-align:-0.25em;"></span><span class="mord mathnormal">n</span><span class="mord">/</span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8247em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span></span></span></span></span></span></span></span> تخبرنا بعدد التقسيمات المطلوبة للوصول إلى عنصر واحد.</li>
</ul>
</li>
</ul>
<p><strong>الإجمالي:</strong> كل مستوى استدعاء ذاتي يؤدّي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> من العمل، وعدد المستويات <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(\\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span>، حيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">n</span></span></span></span> هو <code>len(L)</code>. إذن التعقيد الإجمالي هو:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo><mtext> حيث </mtext><mi>n</mi><mo>=</mo><mi>l</mi><mi>e</mi><mi>n</mi><mo stretchy="false">(</mo><mi>L</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n \\log n) \\text{ حيث } n = len(L)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span><span class="mord text"><span class="mord"> حيث </span></span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0197em;">l</span><span class="mord mathnormal">e</span><span class="mord mathnormal">n</span><span class="mopen">(</span><span class="mord mathnormal">L</span><span class="mclose">)</span></span></span></span></span>
<h2 id="الشريحة-25-خلاصة-خوارزميات-الترتيب-حيث-n-هو-lenl">الشريحة 25: خلاصة خوارزميات الترتيب — حيث <code>n</code> هو <code>len(L)</code></h2>
<table>
<thead>
<tr>
<th>الخوارزمية</th>
<th>التعقيد</th>
<th>ملاحظة</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>bogo sort (الترتيب العشوائي)</strong></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mo stretchy="false">?</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(?)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mclose">?)</span></span></span></span> غير محدود</td>
<td>عشوائية</td>
</tr>
<tr>
<td><strong>bubble sort (الترتيب الفقاعي)</strong></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></td>
<td></td>
</tr>
<tr>
<td><strong>selection sort (الترتيب بالاختيار)</strong></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><msup><mi>n</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n^2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal">n</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span></td>
<td>يضمن أنّ أول <code>i</code> عناصر كانت مرتّبة</td>
</tr>
<tr>
<td><strong>merge sort (الترتيب بالدمج)</strong></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n \\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
<td></td>
</tr>
</tbody>
</table>
<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Θ</mi><mo stretchy="false">(</mo><mi>n</mi><mi>log</mi><mo>⁡</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\Theta(n \\log n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">Θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mop">lo<span style="margin-right:0.0139em;">g</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span> هو أسرع ما يمكن أن يكون عليه أي ترتيب.</p>
<h2 id="الشريحة-26-خلاصة-التعقيد">الشريحة 26: خلاصة التعقيد</h2>
<ul>
<li><strong>قارن كفاءة الخوارزميات:</strong>
<ul>
<li><strong>asymptotic order of growth (الرتبة الحتمية)</strong> بالحرف <strong>Big Theta (ثيتا الكبير)</strong>.</li>
<li><strong>worst case analysis (تحليل الحالة الأسوأ)</strong>.</li>
<li>رأينا أصناف تعقيد مختلفة:
<ul>
<li><strong>Constant (ثابت)</strong></li>
<li><strong>Log (لوغاريتمي)</strong></li>
<li><strong>Linear (خطّي)</strong></li>
<li><strong>Log linear (خطّي لوغاريتمي)</strong></li>
<li><strong>Polynomial (متعدّد الحدود)</strong></li>
<li><strong>Exponential (أُسّي)</strong></li>
</ul>
</li>
<li><strong>a priori evaluation (التقييم القبلي)</strong> — قبل كتابة الشيفرة أو تشغيلها:
<ul>
<li>يقيّم الخوارزمية بمعزل عن الآلة وعن التنفيذ.</li>
<li>يمنح رؤيةً مباشرة في تصميم الخوارزميات الفعّالة.</li>
</ul>
</li>
</ul>
</li>
</ul>
<h2 id="الشريحة-27-mit-opencourseware">الشريحة 27: MIT OpenCourseWare</h2>
<pre><code>MITOpenCourseWare
https://ocw.mit.edu

6.100L Introduction to Computer Science and Programming Using Python
Fall 2022

For information about citing these materials or our Terms of Use, visit: https://ocw.mit.edu/terms.
</code></pre>
`,p={book:s,chapter:a,chapterTitle:n,slug:t,title:e,headings:m,html:l};export{s as book,a as chapter,n as chapterTitle,p as default,m as headings,l as html,t as slug,e as title};
