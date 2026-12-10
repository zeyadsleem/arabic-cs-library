const s="mit-6100l",a="lecture-05",n="المحاضرة 5: الأعداد العشرية العائمة وطرق التقريب",t="notes",p="المحاضرة 5: شرائح الأعداد العشرية وطرق التقريب كاملة",e=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-floats-and-approximation-الأعداد-العشرية-والتقريب",text:"Slide 1: Floats and approximation (الأعداد العشرية والتقريب)"},{depth:2,id:"slide-2-our-motivation-from-last-lecture-دافعنا-من-المحاضرة-الماضية",text:"Slide 2: Our motivation from last lecture (دافعنا من المحاضرة الماضية)"},{depth:2,id:"slide-3-integers-الأعداد-الصحيحة",text:"Slide 3: Integers (الأعداد الصحيحة)"},{depth:2,id:"slide-4-fractions-الكسور",text:"Slide 4: Fractions (الكسور)"},{depth:2,id:"slide-5-fractions-continued-الكسور-تابع",text:"Slide 5: Fractions, continued (الكسور، تابع)"},{depth:2,id:"slide-6-what-about-fractions-ماذا-عن-الكسور",text:"Slide 6: What about fractions? (ماذا عن الكسور؟)"},{depth:2,id:"slide-7-but-لكن",text:"Slide 7: But… (لكن…)"},{depth:2,id:"slide-8-trace-through-this-on-your-own-تتبع-ذلك-بنفسك",text:"Slide 8: Trace through this on your own (تتبّع ذلك بنفسك)"},{depth:2,id:"slide-9-why-is-this-a-problem-لماذا-هذه-مشكلة",text:"Slide 9: Why is this a problem? (لماذا هذه مشكلة؟)"},{depth:2,id:"slide-10-the-point-الفكرة",text:"Slide 10: The point? (الفكرة؟)"},{depth:2,id:"slide-11-floats-الأعداد-العشرية",text:"Slide 11: Floats (الأعداد العشرية)"},{depth:2,id:"slide-12-storing-floating-point-numbers-تخزين-أعداد-الفاصلة-العائمة",text:"Slide 12: Storing floating point numbers (تخزين أعداد الفاصلة العائمة)"},{depth:2,id:"slide-13-use-a-finite-set-of-bits-to-represent-a-potentially-infinite-set-استخدام-مجموعة-منتهية-من-البتات-لتمثيل-مجموعة-غير-منتهية",text:"Slide 13: Use a finite set of bits to represent a potentially infinite set (استخدام مجموعة منتهية من البتات لتمثيل مجموعة غير منتهية)"},{depth:2,id:"slide-14-surprising-results-نتائج-مذهلة",text:"Slide 14: Surprising results! (نتائج مذهلة!)"},{depth:2,id:"slide-15-moral-of-the-story-درس-القصة",text:"Slide 15: Moral of the story (درس القصة)"},{depth:2,id:"slide-16-approximation-methods-طرق-التقريب",text:"Slide 16: Approximation methods (طرق التقريب)"},{depth:2,id:"slide-17-last-lecture-المحاضرة-الماضية",text:"Slide 17: Last lecture (المحاضرة الماضية)"},{depth:2,id:"slide-18-better-than-guess-and-check-أفضل-من-التخمين-والاختبار",text:"Slide 18: Better than guess-and-check (أفضل من التخمين والاختبار)"},{depth:2,id:"slide-19-effect-of-approximation-on-our-algorithms-أثر-التقريب-على-خوارزمياتنا",text:"Slide 19: Effect of approximation on our algorithms (أثر التقريب على خوارزمياتنا)"},{depth:2,id:"slide-20-approximate-xsqrtxx-تقريب-xsqrtxx",text:"Slide 20: Approximate x\\sqrt{x}x​ (تقريب x\\sqrt{x}x​)"},{depth:2,id:"slide-21-finding-roots-إيجاد-الجذور",text:"Slide 21: Finding roots (إيجاد الجذور)"},{depth:2,id:"slide-22-approximation-التقريب",text:"Slide 22: Approximation (التقريب)"},{depth:2,id:"slide-23-approximation-algorithm-خوارزمية-التقريب",text:"Slide 23: Approximation algorithm (خوارزمية التقريب)"},{depth:2,id:"slide-24-approximation-algorithm-continued-خوارزمية-التقريب-تابع",text:"Slide 24: Approximation algorithm, continued (خوارزمية التقريب، تابع)"},{depth:2,id:"slide-25-big-idea-الفكرة-الكبرى",text:"Slide 25: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-26-implementation-التنفيذ",text:"Slide 26: Implementation (التنفيذ)"},{depth:2,id:"slide-27-observations-with-different-values-for-x-ملاحظات-بقيم-مختلفة-لـ-x",text:"Slide 27: Observations with different values for x (ملاحظات بقيم مختلفة لـ x)"},{depth:2,id:"slide-28-example-with-x-54321-مثال-x54321x-54321x54321",text:"Slide 28: Example with x = 54321 (مثال x=54321x = 54321x=54321)"},{depth:2,id:"slide-29-we-overshot-the-epsilon-تجاوزنا-إبسيلون",text:"Slide 29: We overshot the epsilon! (تجاوزنا إبسيلون!)"},{depth:2,id:"slide-30-some-observations-بعض-الملاحظات",text:"Slide 30: Some observations (بعض الملاحظات)"},{depth:2,id:"slide-31-lets-fix-it-لنصلحها",text:"Slide 31: Let's fix it (لنصلحها)"},{depth:2,id:"slide-32-big-idea-الفكرة-الكبرى",text:"Slide 32: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-33-some-observations-continued-بعض-الملاحظات-تابع",text:"Slide 33: Some observations, continued (بعض الملاحظات، تابع)"},{depth:2,id:"slide-34-big-idea-continued-الفكرة-الكبرى-تابع",text:"Slide 34: Big idea, continued (الفكرة الكبرى، تابع)"},{depth:2,id:"slide-35-lessons-learned-in-approximation-الدروس-المستفادة-في-التقريب",text:"Slide 35: Lessons learned in approximation (الدروس المستفادة في التقريب)"},{depth:2,id:"slide-36-summary-ملخص",text:"Slide 36: Summary (ملخص)"},{depth:2,id:"slide-37-mit-opencourseware-بيانات-النشر",text:"Slide 37: MIT OpenCourseWare (بيانات النشر)"}],l=`<h1><bdi>Floats and approximation methods </bdi>(الأعداد العشرية وطرق التقريب)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong>آنا بيل (Ana Bell)</strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-5-floats-and-approximation-methods/">صفحة المحاضرة الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec05_pdf/">صفحة الشرائح الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec05.pdf">ملف الشرائح الأصلي، PDF</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec05_code.py">ملف شيفرة المحاضرة الأصلي</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec05/">تفريغ المحاضرة على OCW</a> (النسخة الإنجليزية الرسمية).</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. نُقلت الأشكال المتكرّرة إلى جداول تحافظ على تسلسلها. الشيفرة محفوظة بالإنجليزية. لم تُضمَّن صور أو صفحات PDF.</p>
<h2 id="slide-1-floats-and-approximation-الأعداد-العشرية-والتقريب"><bdi>Slide 1: <strong>Floats and approximation </bdi>(الأعداد العشرية والتقريب)</strong></h2>
<p>(FLOATS and APPROXIMATION METHODS)</p>
<p>(نزّل الشرائح وملفات <code>.py</code> لمتابعة الشرح).</p>
<p>6.100L، المحاضرة 5 — آنا بيل (Ana Bell).</p>
<h2 id="slide-2-our-motivation-from-last-lecture-دافعنا-من-المحاضرة-الماضية"><bdi>Slide 2: <strong>Our motivation from last lecture </bdi>(دافعنا من المحاضرة الماضية)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">10</span>):
    x += <span class="hljs-number">0.1</span>
<span class="hljs-built_in">print</span>(x == <span class="hljs-number">1</span>)
<span class="hljs-built_in">print</span>(x, <span class="hljs-string">&#x27;==&#x27;</span>, <span class="hljs-number">10</span>*<span class="hljs-number">0.1</span>)
</code></pre>
<h2 id="slide-3-integers-الأعداد-الصحيحة"><bdi>Slide 3: <strong>Integers </bdi>(الأعداد الصحيحة)</strong></h2>
<ul>
<li><strong>integers (الأعداد الصحيحة)</strong> لها تمثيلات مباشرة (<strong>straightforward</strong>) في النظام الثنائي.</li>
<li>كانت الشيفرة بسيطة (ويمكن إضافة جزء للتعامل مع الأعداد السالبة):</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">if</span> num &lt; <span class="hljs-number">0</span>:
    is_neg = <span class="hljs-literal">True</span>
    num = <span class="hljs-built_in">abs</span>(num)
<span class="hljs-keyword">else</span>:
    is_neg = <span class="hljs-literal">False</span>

result = <span class="hljs-string">&#x27;&#x27;</span>
<span class="hljs-keyword">if</span> num == <span class="hljs-number">0</span>:
    result = <span class="hljs-string">&#x27;0&#x27;</span>

<span class="hljs-keyword">while</span> num &gt; <span class="hljs-number">0</span>:
    result = <span class="hljs-built_in">str</span>(num%<span class="hljs-number">2</span>) + result
    num = num//<span class="hljs-number">2</span>

<span class="hljs-keyword">if</span> is_neg:
    result = <span class="hljs-string">&#x27;-&#x27;</span> + result
</code></pre>
<h2 id="slide-4-fractions-الكسور"><bdi>Slide 4: <strong>Fractions </bdi>(الكسور)</strong></h2>
<p>(FRACTIONS)</p>
<h2 id="slide-5-fractions-continued-الكسور-تابع"><bdi>Slide 5: <strong>Fractions, continued </bdi>(الكسور، تابع)</strong></h2>
<ul>
<li>ماذا يعني <strong>decimal fraction (الكسر العشري)</strong> <code>0.abc</code>؟</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>a</mi><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>b</mi><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo>+</mo><mi>c</mi><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup></mrow><annotation encoding="application/x-tex">a\\times10^{-1} + b\\times10^{-2} + c\\times10^{-3}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">a</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">1</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">b</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">2</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">c</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span></span></span>
<ul>
<li>في التمثيل الثنائي نستخدم الفكرة نفسها:</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>a</mi><mo>×</mo><msup><mn>2</mn><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>b</mi><mo>×</mo><msup><mn>2</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo>+</mo><mi>c</mi><mo>×</mo><msup><mn>2</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup></mrow><annotation encoding="application/x-tex">a\\times2^{-1} + b\\times2^{-2} + c\\times2^{-3}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">a</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">1</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">b</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">2</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">c</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span></span></span>
<ul>
<li>وبعبارات أبسط: التمثيل الثنائي للكسر العشري <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi></mrow><annotation encoding="application/x-tex">f</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span></span></span></span> يتطلب إيجاد قيم <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi></mrow><annotation encoding="application/x-tex">a</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">a</span></span></span></span> و<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>b</mi></mrow><annotation encoding="application/x-tex">b</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal">b</span></span></span></span> و<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi></mrow><annotation encoding="application/x-tex">c</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">c</span></span></span></span> وغيرها بحيث:</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>f</mi><mo>=</mo><mn>0.5</mn><mi>a</mi><mo>+</mo><mn>0.25</mn><mi>b</mi><mo>+</mo><mn>0.125</mn><mi>c</mi><mo>+</mo><mn>0.0625</mn><mi>d</mi><mo>+</mo><mn>0.03125</mn><mi>e</mi><mo>+</mo><mo>…</mo></mrow><annotation encoding="application/x-tex">f = 0.5a + 0.25b + 0.125c + 0.0625d + 0.03125e + \\dots</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.1076em;">f</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">0.5</span><span class="mord mathnormal">a</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.0833em;"></span><span class="mord">0.25</span><span class="mord mathnormal">b</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">0.125</span><span class="mord mathnormal">c</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.0833em;"></span><span class="mord">0.0625</span><span class="mord mathnormal">d</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">0.03125</span><span class="mord mathnormal">e</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.123em;"></span><span class="minner">…</span></span></span></span></span>
<h2 id="slide-6-what-about-fractions-ماذا-عن-الكسور"><bdi>Slide 6: <strong>What about fractions? </bdi>(ماذا عن الكسور؟)</strong></h2>
<ul>
<li>كيف يمكننا إيجاد ذلك التمثيل؟</li>
<li>في الصورة العشرية:</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mfrac><mn>3</mn><mn>8</mn></mfrac><mo>=</mo><mn>0.375</mn><mo>=</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mn>7</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo>+</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup></mrow><annotation encoding="application/x-tex">\\frac{3}{8} = 0.375 = 3\\times10^{-1} + 7\\times10^{-2} + 5\\times10^{-3}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0074em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">8</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">3</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0.375</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">1</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">2</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span></span></span>
<ul>
<li><strong>recipe idea (فكرة الوصفة)</strong>: إذا استطعنا الضرب في قوة للعدد 2 كبيرة بما يكفي لتحويلها إلى عدد صحيح، فيمكننا التحويل إلى الثنائي، ثم القسمة على القوة نفسها من 2 لاستعادة القيمة.
<ul>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0.375</mn><mo>×</mo><mo stretchy="false">(</mo><msup><mn>2</mn><mn>3</mn></msup><mo stretchy="false">)</mo><mo>=</mo><msub><mn>3</mn><mn>10</mn></msub></mrow><annotation encoding="application/x-tex">0.375 \\times (2^3) = 3_{10}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">0.375</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord">3</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">10</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></li>
<li>حوّل 3 إلى ثنائي (وأصبح <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mn>11</mn><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">11_2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">1</span><span class="mord"><span class="mord">1</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>).</li>
<li>اقسم على <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>2</mn><mn>3</mn></msup></mrow><annotation encoding="application/x-tex">2^3</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span> (أزح ثلاثة مواضع لليمين) فتحصل على <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mn>0.011</mn><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">0.011_2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">0.01</span><span class="mord"><span class="mord">1</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>.</li>
</ul>
</li>
</ul>
<h2 id="slide-7-but-لكن"><bdi>Slide 7: <strong>But… </bdi>(لكن…)</strong></h2>
<ul>
<li>إذا لم يوجد عدد صحيح <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi></mrow><annotation encoding="application/x-tex">p</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">p</span></span></span></span> بحيث يكون <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>×</mo><mo stretchy="false">(</mo><msup><mn>2</mn><mi>p</mi></msup><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">x \\times (2^p)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">p</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span> عددًا صحيحًا، فإن التمثيل الداخلي يكون دائمًا <strong>approximation (تقريبًا)</strong>.</li>
<li>وأنا أفترض أن تمثيل الكسر العشري الذي قدّمته كمدخل دقيق تمامًا، وليس هو نفسه تقريبًا نتيجةً لإدخال العدد إلى بايثون.</li>
<li>التحويل إلى الفاصلة العائمة يعمل:
<ul>
<li>بدقة تامّة لأعداد مثل <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>3</mn><mi mathvariant="normal">/</mi><mn>8</mn></mrow><annotation encoding="application/x-tex">3/8</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">3/8</span></span></span></span>.</li>
<li>لكن ليس لأجل <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>10</mn></mrow><annotation encoding="application/x-tex">1/10</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">1/10</span></span></span></span>.</li>
</ul>
</li>
<li>workpiece الأول له قوة للعدد 2 تحوّله إلى عدد صحيح، والآخر ليس له.</li>
</ul>
<h2 id="slide-8-trace-through-this-on-your-own-تتبع-ذلك-بنفسك"><bdi>Slide 8: <strong>Trace through this on your own </bdi>(تتبّع ذلك بنفسك)</strong></h2>
<ul>
<li>رابط Python Tutor.</li>
</ul>
<pre><code class="language-python">x = <span class="hljs-number">0.625</span>
p = <span class="hljs-number">0</span>
<span class="hljs-keyword">while</span> ((<span class="hljs-number">2</span>**p)*x)%<span class="hljs-number">1</span> != <span class="hljs-number">0</span>:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;Remainder = &#x27;</span> + <span class="hljs-built_in">str</span>((<span class="hljs-number">2</span>**p)*x - <span class="hljs-built_in">int</span>((<span class="hljs-number">2</span>**p)*x)))
    p += <span class="hljs-number">1</span>
num = <span class="hljs-built_in">int</span>(x*(<span class="hljs-number">2</span>**p))
result = <span class="hljs-string">&#x27;&#x27;</span>
<span class="hljs-keyword">if</span> num == <span class="hljs-number">0</span>:
    result = <span class="hljs-string">&#x27;0&#x27;</span>
<span class="hljs-keyword">while</span> num &gt; <span class="hljs-number">0</span>:
    result = <span class="hljs-built_in">str</span>(num%<span class="hljs-number">2</span>) + result
    num = num//<span class="hljs-number">2</span>
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(p - <span class="hljs-built_in">len</span>(result)):
    result = <span class="hljs-string">&#x27;0&#x27;</span> + result
result = result[<span class="hljs-number">0</span>:-p] + <span class="hljs-string">&#x27;.&#x27;</span> + result[-p:]
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;The binary representation of the decimal &#x27;</span> + <span class="hljs-built_in">str</span>(x) + <span class="hljs-string">&#x27; is &#x27;</span> + <span class="hljs-built_in">str</span>(result))
</code></pre>
<h2 id="slide-9-why-is-this-a-problem-لماذا-هذه-مشكلة"><bdi>Slide 9: <strong>Why is this a problem? </bdi>(لماذا هذه مشكلة؟)</strong></h2>
<ul>
<li>ماذا يعني التمثيل العشري <code>0.125</code>؟</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo>+</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup></mrow><annotation encoding="application/x-tex">1\\times10^{-1} + 2\\times10^{-2} + 5\\times10^{-3}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">1</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">2</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">2</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span></span></span>
<ul>
<li>لنفترض أننا نريد تمثيله في النظام الثنائي؟</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>1</mn><mo>×</mo><msup><mn>2</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup></mrow><annotation encoding="application/x-tex">1\\times2^{-3}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span></span></span>
<ul>
<li>وماذا عن التمثيل العشري <code>0.1</code>؟
<ul>
<li>في الأساس 10: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow><annotation encoding="application/x-tex">1 \\times 10^{-1}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">1</span></span></span></span></span></span></span></span></span></span></span></span>.</li>
<li>في الأساس 2: ؟</li>
</ul>
</li>
</ul>
<h2 id="slide-10-the-point-الفكرة"><bdi>Slide 10: <strong>The point? </bdi>(الفكرة؟)</strong></h2>
<ul>
<li>إذا كان كل شيء في النهاية مُمثَّل في صورة <strong>bits (بتات)</strong>، فعلينا التفكير في كيفية استخدام التمثيل الثنائي لالتقاط الأعداد.</li>
<li>الأعداد الصحيحة مباشرة.</li>
<li>لكن <strong>real numbers (الأعداد الحقيقية)</strong> (الأشياء التي فيها خانات بعد الفاصلة العشرية) مشكلة.</li>
<li>كانت الفكرة هي محاولة تحويل عدد حقيقي إلى عدد صحيح بضربه في مضاعف معيّن من 2 للحصول على عدد صحيح.</li>
<li>وأحيانًا لا توجد قوة للعدد 2 من هذا النوع!</li>
<li>علينا عندئذٍ أن نقرّب (<strong>approximate</strong>) على أيّ حال التسلسل الثنائي اللانهائي المحتمل من البتات اللازم لتمثيلها.</li>
</ul>
<h2 id="slide-11-floats-الأعداد-العشرية"><bdi>Slide 11: <strong>Floats </bdi>(الأعداد العشرية)</strong></h2>
<p>(FLOATS)</p>
<h2 id="slide-12-storing-floating-point-numbers-تخزين-أعداد-الفاصلة-العائمة"><bdi>Slide 12: <strong>Storing floating point numbers </bdi>(تخزين أعداد الفاصلة العائمة)</strong></h2>
<ul>
<li>الفاصلة العائمة زوج من الأعداد الصحيحة:</li>
</ul>
<pre><code class="language-text">#.#
</code></pre>
<ul>
<li><strong>significant digits (الأرقام الدالّة)</strong> و<strong>base 2 exponent (أُسّ الأساس 2)</strong>.</li>
</ul>
<table>
<thead>
<tr>
<th>الزوج</th>
<th>أي <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>×</mo><msup><mn>2</mn><mi>a</mi></msup></mrow><annotation encoding="application/x-tex">1 \\times 2^{a}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6644em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">a</span></span></span></span></span></span></span></span></span></span></span></span></th>
<th>أي التمثيل الثنائي</th>
<th>أي القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo stretchy="false">(</mo><mn>1</mn><mo separator="true">,</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">(1, 1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord">1</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>1</mn></msup></mrow><annotation encoding="application/x-tex">1 \\times 2^1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span></span></span></span></span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mn>10</mn><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">10_2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></td>
<td>2.0</td>
</tr>
<tr>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo stretchy="false">(</mo><mn>1</mn><mo separator="true">,</mo><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">(1, -1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord">1</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">−</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>×</mo><msup><mn>2</mn><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow><annotation encoding="application/x-tex">1 \\times 2^{-1}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">1</span></span></span></span></span></span></span></span></span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mn>0.1</mn><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">0.1_2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">0.</span><span class="mord"><span class="mord">1</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></td>
<td>0.5</td>
</tr>
<tr>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo stretchy="false">(</mo><mn>125</mn><mo separator="true">,</mo><mo>−</mo><mn>2</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">(125, -2)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord">125</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">−</span><span class="mord">2</span><span class="mclose">)</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>125</mn><mo>×</mo><msup><mn>2</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup></mrow><annotation encoding="application/x-tex">125 \\times 2^{-2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">125</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mn>11111.01</mn><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">11111.01_2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">11111.0</span><span class="mord"><span class="mord">1</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></td>
<td>31.25</td>
</tr>
</tbody>
</table>
<ul>
<li>ملاحظة: العدد 125 هو <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mn>1111101</mn><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">1111101_2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">111110</span><span class="mord"><span class="mord">1</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> ثم تُزاح الفاصلة العشرية مسافتين.</li>
</ul>
<h2 id="slide-13-use-a-finite-set-of-bits-to-represent-a-potentially-infinite-set-استخدام-مجموعة-منتهية-من-البتات-لتمثيل-مجموعة-غير-منتهية"><bdi>Slide 13: <strong>Use a finite set of bits to represent a potentially infinite set </bdi>(استخدام مجموعة منتهية من البتات لتمثيل مجموعة غير منتهية)</strong></h2>
<ul>
<li><strong>maximum number of significant digits (أقصى عدد من الأرقام الدالّة)</strong> هو ما يحكم <strong>precision (الدقة)</strong> التي يمكن تمثيل الأعداد بها.</li>
<li>معظم الحواسيب الحديثة تستخدم 32 بت لتمثيل الأرقام الدالّة.</li>
<li>إذا مُثِّل عدد بأكثر من 32 بت في النظام الثنائي، فسيُقرَّب (<strong>rounded</strong>) العدد.</li>
<li>سيكون الخطأ عند البت رقم 32.</li>
<li>سيكون الخطأ فقط من المرتبة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>10</mn></mrow></msup></mrow><annotation encoding="application/x-tex">2 \\times 10^{-10}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">2</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">−</span><span class="mord mtight">10</span></span></span></span></span></span></span></span></span></span></span></span>.</li>
</ul>
<h2 id="slide-14-surprising-results-نتائج-مذهلة"><bdi>Slide 14: <strong>Surprising results! </bdi>(نتائج مذهلة!)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">10</span>):
    x += <span class="hljs-number">0.125</span>
<span class="hljs-built_in">print</span>(x == <span class="hljs-number">1.25</span>)
</code></pre>
<pre><code class="language-python">x = <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">10</span>):
    x += <span class="hljs-number">0.1</span>
<span class="hljs-built_in">print</span>(x == <span class="hljs-number">1</span>)
<span class="hljs-built_in">print</span>(x, <span class="hljs-string">&#x27;==&#x27;</span>, <span class="hljs-number">10</span>*<span class="hljs-number">0.1</span>)
</code></pre>
<h2 id="slide-15-moral-of-the-story-درس-القصة"><bdi>Slide 15: <strong>Moral of the story </bdi>(درس القصة)</strong></h2>
<ul>
<li><strong>لا تستخدم أبدًا <code>==</code> لاختبار الأعداد العشرية.</strong></li>
<li>بدلًا من ذلك، اختبر ما إذا كانا متقاربين بمقدار صغير.</li>
<li>ما يُطبع ليس دائمًا ما هو مخزَّن في الذاكرة.</li>
<li>يجب أن تكون حذرًا في تصميم الخوارزميات التي تستخدم الأعداد العشرية.</li>
</ul>
<h2 id="slide-16-approximation-methods-طرق-التقريب"><bdi>Slide 16: <strong>Approximation methods </bdi>(طرق التقريب)</strong></h2>
<p>(APPROXIMATION METHODS)</p>
<h2 id="slide-17-last-lecture-المحاضرة-الماضية"><bdi>Slide 17: <strong>Last lecture </bdi>(المحاضرة الماضية)</strong></h2>
<ul>
<li><strong>guess and check (التخمين والاختبار)</strong> يوفّر <strong>algorithm (خوارزمية)</strong> بسيطة لحل المسائل.
<ul>
<li>عندما تكون مجموعة الحلول المحتملة قابلة للتعداد، فإن الـ <strong>exhaustive enumeration (التعداد الشامل)</strong> مضمون أنه سينجح (في النهاية).</li>
</ul>
</li>
<li>لكنها طريقة محدودة لحل المسائل (<strong>a limiting way</strong>).
<ul>
<li><strong>increment (مقدار الزيادة)</strong> يكون عادةً عددًا صحيحًا لكن ليس دائمًا؛ أي أننا نحتاج فقط إلى بعض <strong>pattern (النمط)</strong> يمنحنا مجموعة منتهية من القيم القابلة للتعداد.</li>
<li>لا يمكنها أن تعطينا <strong>approximate solution (حلًا تقريبيًا)</strong> بدرجات متفاوتة.</li>
</ul>
</li>
</ul>
<h2 id="slide-18-better-than-guess-and-check-أفضل-من-التخمين-والاختبار"><bdi>Slide 18: <strong>Better than guess-and-check </bdi>(أفضل من التخمين والاختبار)</strong></h2>
<ul>
<li>نريد إيجاد <strong>approximation (تقريب)</strong> لجواب.
<ul>
<li>ليس الجواب الصحيح فقط، كما في التخمين والاختبار.</li>
<li>وليس أيضًا مجرد أننا لم نجد الجواب، كما في التخمين والاختبار.</li>
</ul>
</li>
</ul>
<h2 id="slide-19-effect-of-approximation-on-our-algorithms-أثر-التقريب-على-خوارزمياتنا"><bdi>Slide 19: <strong>Effect of approximation on our algorithms </bdi>(أثر التقريب على خوارزمياتنا)</strong></h2>
<ul>
<li>قد لا يكون الجواب الدقيق متاحًا.</li>
<li>نحتاج إلى إيجاد طرق للحصول على جواب «جيد بما يكفي».</li>
<li>جوابنا «قريب بما يكفي» من الجواب المثالي.</li>
<li>نحتاج إلى طرق للتعامل مع الحقيقة أن التعداد الشامل لا يستطيع اختبار كل قيمة ممكنة، لأن مجموعة الأجوبة الممكنة لا نهائية من حيث المبدأ.</li>
<li>أخطاء التقريب في الفاصلة العائمة مهمة لأجل هذه الطريقة.</li>
<li><strong>لا يمكنك الاعتماد على التساوي!</strong></li>
</ul>
<h2 id="slide-20-approximate-xsqrtxx-تقريب-xsqrtxx"><bdi>Slide 20: <strong>Approximate <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msqrt><mi>x</mi></msqrt></mrow><annotation encoding="application/x-tex">\\sqrt{x}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.04em;vertical-align:-0.2397em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8003em;"><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord" style="padding-left:0.833em;"><span class="mord mathnormal">x</span></span></span><span style="top:-2.7603em;"><span class="pstrut" style="height:3em;"></span><span class="hide-tail" style="min-width:0.853em;height:1.08em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="1.08em" viewBox="0 0 400000 1080" preserveAspectRatio="xMinYMin slice"><path d="M95,702
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l0 -0
c5.3,-9.3,12,-14,20,-14
H400000v40H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M834 80h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2397em;"><span></span></span></span></span></span></span></span></span> </bdi>(تقريب <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msqrt><mi>x</mi></msqrt></mrow><annotation encoding="application/x-tex">\\sqrt{x}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.04em;vertical-align:-0.2397em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8003em;"><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord" style="padding-left:0.833em;"><span class="mord mathnormal">x</span></span></span><span style="top:-2.7603em;"><span class="pstrut" style="height:3em;"></span><span class="hide-tail" style="min-width:0.853em;height:1.08em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="1.08em" viewBox="0 0 400000 1080" preserveAspectRatio="xMinYMin slice"><path d="M95,702
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l0 -0
c5.3,-9.3,12,-14,20,-14
H400000v40H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M834 80h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2397em;"><span></span></span></span></span></span></span></span></span>)</strong></h2>
<p>(APPROXIMATE <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msqrt><mi>x</mi></msqrt></mrow><annotation encoding="application/x-tex">\\sqrt{x}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.04em;vertical-align:-0.2397em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8003em;"><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord" style="padding-left:0.833em;"><span class="mord mathnormal">x</span></span></span><span style="top:-2.7603em;"><span class="pstrut" style="height:3em;"></span><span class="hide-tail" style="min-width:0.853em;height:1.08em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="1.08em" viewBox="0 0 400000 1080" preserveAspectRatio="xMinYMin slice"><path d="M95,702
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l0 -0
c5.3,-9.3,12,-14,20,-14
H400000v40H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M834 80h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2397em;"><span></span></span></span></span></span></span></span></span>)</p>
<p>القيم المبيّنة في المخطط: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span>، والتخمينات <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>2</mn></mrow><annotation encoding="application/x-tex">-2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">−</span><span class="mord">2</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">-1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">−</span><span class="mord">1</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0</mn></mrow><annotation encoding="application/x-tex">0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn></mrow><annotation encoding="application/x-tex">1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>2</mn></mrow><annotation encoding="application/x-tex">2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">2</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>3</mn></mrow><annotation encoding="application/x-tex">3</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">3</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>4</mn></mrow><annotation encoding="application/x-tex">4</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">4</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>5</mn></mrow><annotation encoding="application/x-tex">5</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>6</mn></mrow><annotation encoding="application/x-tex">6</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">6</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>7</mn></mrow><annotation encoding="application/x-tex">7</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">7</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>8</mn></mrow><annotation encoding="application/x-tex">8</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">8</span></span></span></span>، مع المدى «جيد بما يكفي» (Good enough).</p>
<h2 id="slide-21-finding-roots-إيجاد-الجذور"><bdi>Slide 21: <strong>Finding roots </bdi>(إيجاد الجذور)</strong></h2>
<ul>
<li>في المحاضرة الماضية نظرنا في استخدام التعداد الشامل/التخمين والاختبار لإيجاد جذور المربعات الكاملة.</li>
<li>لنفترض أننا نريد إيجاد الجذر التربيعي لأي عدد صحيح موجب، أو لأي عدد موجب.</li>
<li><strong>السؤال: ماذا يعني إيجاد الجذر التربيعي لـ <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span>؟</strong>
<ul>
<li>إيجاد <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> بحيث <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi><mo>×</mo><mi>r</mi><mo>=</mo><mi>x</mi></mrow><annotation encoding="application/x-tex">r \\times r = x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span>؟</li>
<li>إذا لم يكن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> مربعًا كاملًا، فليس من الممكن عمومًا إيجاد <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> دقيق يحقق هذه العلاقة؛ والبحث الشامل لا نهائي.</li>
</ul>
</li>
</ul>
<h2 id="slide-22-approximation-التقريب"><bdi>Slide 22: <strong>Approximation </bdi>(التقريب)</strong></h2>
<ul>
<li>ابحث عن جواب «جيد بما يكفي».
<ul>
<li>مثال: ابحث عن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> بحيث يكون <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi><mo>×</mo><mi>r</mi></mrow><annotation encoding="application/x-tex">r \\times r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> على مسافة (صغيرة) معطاة من <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span>.</li>
</ul>
</li>
<li>استخدم <strong>epsilon (<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ϵ</mi></mrow><annotation encoding="application/x-tex">\\epsilon</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">ϵ</span></span></span></span>، إبسيلون)</strong>: معطى <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> نريد إيجاد <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> بحيث:</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">∣</mi><msup><mi>r</mi><mn>2</mn></msup><mo>−</mo><mi>x</mi><mi mathvariant="normal">∣</mi><mo>&lt;</mo><mi>ϵ</mi></mrow><annotation encoding="application/x-tex">|r^2 - x| &lt; \\epsilon</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mord">∣</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">x</span><span class="mord">∣</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">&lt;</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">ϵ</span></span></span></span></span>
<ul>
<li>الخوارزمية:
<ul>
<li>ابدأ بتخمين معروف أنه أصغر من اللازم — سمّيه <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>g</mi></mrow><annotation encoding="application/x-tex">g</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span></span></span></span>.</li>
<li>زِدْه بقيمة صغيرة — سمّها <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi></mrow><annotation encoding="application/x-tex">a</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">a</span></span></span></span> — لتعطي تخمينًا جديدًا <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>g</mi></mrow><annotation encoding="application/x-tex">g</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span></span></span></span>.</li>
<li>تحقق ممّا إذا كان <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>g</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">g^2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0085em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span> قريبًا بما يكفي من <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> (ضمن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ϵ</mi></mrow><annotation encoding="application/x-tex">\\epsilon</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">ϵ</span></span></span></span>).</li>
<li>تابع حتى تحصل على جواب قريب بما يكفي من الجواب الفعلي.</li>
</ul>
</li>
<li>النظر في كل القيم الممكنة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>g</mi><mo>+</mo><mi>k</mi><mi>a</mi></mrow><annotation encoding="application/x-tex">g + k a</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mord mathnormal">a</span></span></span></span> لقيم <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span></span> الصحيحة — لذا هو مشابه للتعداد الشامل.</li>
<li>لكن لا يمكن اختبار كل الاحتمالات لأنها لا نهائية.</li>
</ul>
<h2 id="slide-23-approximation-algorithm-خوارزمية-التقريب"><bdi>Slide 23: <strong>Approximation algorithm </bdi>(خوارزمية التقريب)</strong></h2>
<ul>
<li>في هذه الحالة لدينا <strong>two parameters to set (معاملان نضبطهما)</strong>:
<ul>
<li><code>epsilon</code>: كم نحن قريبون من الجواب؟</li>
<li><code>increment</code>: بمقدار ما نزيد تخميننا؟</li>
</ul>
</li>
<li>سيختلف الأداء حسب هذه القيم:
<ul>
<li>في السرعة.</li>
<li>في الدقة.</li>
</ul>
</li>
<li><strong>decreasing increment size (تقليل حجم مقدار الزيادة)</strong> ← برنامج أبطأ، لكن أكثر احتمالًا للحصول على جواب جيد (والعكس).</li>
</ul>
<table>
<thead>
<tr>
<th>القيمة في المخطط</th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>epsilon</code></td>
<td>4</td>
</tr>
<tr>
<td><code>epsilon</code></td>
<td>6</td>
</tr>
<tr>
<td><code>epsilon</code></td>
<td>7</td>
</tr>
<tr>
<td><code>epsilon</code></td>
<td>8</td>
</tr>
</tbody>
</table>
<ul>
<li>والحدود المبيّنة: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>2</mn></mrow><annotation encoding="application/x-tex">-2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">−</span><span class="mord">2</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">-1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">−</span><span class="mord">1</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0</mn></mrow><annotation encoding="application/x-tex">0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn></mrow><annotation encoding="application/x-tex">1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>2</mn></mrow><annotation encoding="application/x-tex">2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">2</span></span></span></span>، <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>3</mn></mrow><annotation encoding="application/x-tex">3</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">3</span></span></span></span>، و«جيد بما يكفي» (Good enough).</li>
</ul>
<h2 id="slide-24-approximation-algorithm-continued-خوارزمية-التقريب-تابع"><bdi>Slide 24: <strong>Approximation algorithm, continued </bdi>(خوارزمية التقريب، تابع)</strong></h2>
<ul>
<li>لدينا معاملان نضبطهما:
<ul>
<li><code>epsilon</code>: كم نحن قريبون من الجواب؟</li>
<li><code>increment</code>: بمقدار ما نزيد تخميننا؟</li>
</ul>
</li>
<li>سيختلف الأداء حسب هذه القيم:
<ul>
<li>في السرعة.</li>
<li>في الدقة.</li>
</ul>
</li>
<li><strong>increasing epsilon (زيادة <code>epsilon</code>)</strong> ← جواب أقل دقة، لكن برنامج أسرع (والعكس).</li>
</ul>
<table>
<thead>
<tr>
<th>القيمة في المخطط</th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>epsilon</code></td>
<td>4</td>
</tr>
<tr>
<td><code>epsilon</code></td>
<td>5</td>
</tr>
<tr>
<td><code>epsilon</code></td>
<td>6</td>
</tr>
<tr>
<td><code>epsilon</code></td>
<td>7</td>
</tr>
<tr>
<td><code>epsilon</code></td>
<td>8</td>
</tr>
</tbody>
</table>
<h2 id="slide-25-big-idea-الفكرة-الكبرى"><bdi>Slide 25: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>التقريب يشبه التخمين والاختبار، إلا أن:</p>
<ol>
<li>نزيد بمقدار صغير.</li>
<li>نتوقف عندما نقترب بما يكفي (لأن الدقيق غير ممكن).</li>
</ol>
<h2 id="slide-26-implementation-التنفيذ"><bdi>Slide 26: <strong>Implementation </bdi>(التنفيذ)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">36</span>
epsilon = <span class="hljs-number">0.01</span>
num_guesses = <span class="hljs-number">0</span>
guess = <span class="hljs-number">0.0</span>
increment = <span class="hljs-number">0.0001</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    guess += increment
    num_guesses += <span class="hljs-number">1</span>

<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;num_guesses =&#x27;</span>, num_guesses)
<span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-27-observations-with-different-values-for-x-ملاحظات-بقيم-مختلفة-لـ-x"><bdi>Slide 27: <strong>Observations with different values for x </bdi>(ملاحظات بقيم مختلفة لـ <code>x</code>)</strong></h2>
<ul>
<li>بالنسبة إلى <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><mn>36</mn></mrow><annotation encoding="application/x-tex">x = 36</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">36</span></span></span></span>:
<ul>
<li>لم نجد 6.</li>
<li>استغرق نحو 60,000 تخمينًا.</li>
</ul>
</li>
<li>لنجرّب:
<ul>
<li>
<ol start="24">
<li></li>
</ol>
</li>
<li>
<ol start="2">
<li></li>
</ol>
</li>
<li>
<ol start="12345">
<li></li>
</ol>
</li>
<li>
<ol start="54321">
<li></li>
</ol>
</li>
</ul>
</li>
</ul>
<h2 id="slide-28-example-with-x-54321-مثال-x54321x-54321x54321"><bdi>Slide 28: <strong>Example with x = 54321 </bdi>(مثال <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><mn>54321</mn></mrow><annotation encoding="application/x-tex">x = 54321</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">54321</span></span></span></span>)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
numGuesses = <span class="hljs-number">0</span>
guess = <span class="hljs-number">0.0</span>
increment = <span class="hljs-number">0.0001</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    guess += increment
    numGuesses += <span class="hljs-number">1</span>
    <span class="hljs-keyword">if</span> numGuesses%<span class="hljs-number">100000</span> == <span class="hljs-number">0</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;Current guess =&#x27;</span>, guess)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;Current guess**2 - x =&#x27;</span>, <span class="hljs-built_in">abs</span>(guess*guess - x))
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;numGuesses =&#x27;</span>, numGuesses)
<span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-29-we-overshot-the-epsilon-تجاوزنا-إبسيلون"><bdi>Slide 29: <strong>We overshot the epsilon! </bdi>(تجاوزنا إبسيلون!)</strong></h2>
<p>(WE OVERSHOT the EPSILON!)</p>
<ul>
<li><strong>blue arrow (السهم الأزرق)</strong> هو التخمين.</li>
<li><strong>green arrow (السهم الأخضر)</strong> هو <code>guess**2</code>.</li>
<li><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><mn>54321</mn></mrow><annotation encoding="application/x-tex">x = 54321</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">54321</span></span></span></span>، ومؤشّرا <code>epsilon</code> حول القيمة المقاربة.</li>
</ul>
<h2 id="slide-30-some-observations-بعض-الملاحظات"><bdi>Slide 30: <strong>Some observations </bdi>(بعض الملاحظات)</strong></h2>
<ul>
<li><strong>decrementing function (دالة التناقص)</strong> تبدأ في النهاية بالتزايد.</li>
<li>لذلك لم تخرج الحلقة كما هو متوقّع.</li>
<li>لقد <strong>overshot the mark (تجاوزنا العلامة)</strong>.</li>
<li>أي أننا قفزنا من قيمة بعيدة جدًا لكن صغيرة، إلى قيمة بعيدة جدًا لكن كبيرة.</li>
<li>لم نأخذ هذه الاحتمالية في الحسبان عند كتابة الحلقة.</li>
<li>لنصلح ذلك.</li>
</ul>
<h2 id="slide-31-lets-fix-it-لنصلحها"><bdi>Slide 31: <strong>Let's fix it </bdi>(لنصلحها)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">54321</span>
epsilon = <span class="hljs-number">0.01</span>
numGuesses = <span class="hljs-number">0</span>
guess = <span class="hljs-number">0.0</span>
increment = <span class="hljs-number">0.0001</span>
<span class="hljs-keyword">while</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon <span class="hljs-keyword">and</span> guess**<span class="hljs-number">2</span> &lt;= x:
    guess += increment
    numGuesses += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;numGuesses =&#x27;</span>, numGuesses)
<span class="hljs-keyword">if</span> <span class="hljs-built_in">abs</span>(guess**<span class="hljs-number">2</span> - x) &gt;= epsilon:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;Failed on square root of&#x27;</span>, x)
<span class="hljs-keyword">else</span>:
    <span class="hljs-built_in">print</span>(guess, <span class="hljs-string">&#x27;is close to square root of&#x27;</span>, x)
</code></pre>
<h2 id="slide-32-big-idea-الفكرة-الكبرى"><bdi>Slide 32: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>من الممكن تجاوز إبسيلون، لذلك تحتاج إلى شرط انتهاء آخر.</p>
<h2 id="slide-33-some-observations-continued-بعض-الملاحظات-تابع"><bdi>Slide 33: <strong>Some observations, continued </bdi>(بعض الملاحظات، تابع)</strong></h2>
<ul>
<li>الآن تتوقف، لكنها تُبلّغ عن الفشل، لأنها تجاوزت الجواب.</li>
<li>لنجرّب ضبط <code>increment</code> على <code>0.00001</code>.</li>
<li>مقدار زيادة أصغر يعني أن قيمًا أكثر سيتم فحصها.</li>
<li>سيكون البرنامج أبطأ.</li>
</ul>
<h2 id="slide-34-big-idea-continued-الفكرة-الكبرى-تابع"><bdi>Slide 34: <strong>Big idea, continued </bdi>(الفكرة الكبرى، تابع)</strong></h2>
<p>كن حذرًا عند مقارنة الأعداد العشرية.</p>
<h2 id="slide-35-lessons-learned-in-approximation-الدروس-المستفادة-في-التقريب"><bdi>Slide 35: <strong>Lessons learned in approximation </bdi>(الدروس المستفادة في التقريب)</strong></h2>
<ul>
<li>لا يمكنك استخدام <code>==</code> للتحقق من شرط الخروج.</li>
<li>يجب أن تكون حذرًا من أن تقفز آلية التكرار فوق اختبار الخروج فتستمر الحلقة إلى الأبد.</li>
<li>توجد <strong>tradeoff (مقايضة)</strong> بين كفاءة الخوارزمية ودقة النتيجة.</li>
<li>يجب أن تفكر في مدى قرب الجواب الذي تريده عند ضبط معاملات الخوارزمية.</li>
<li>للحصول على جواب جيد، قد تكون هذه الطريقة بطيئة مؤلمة.</li>
<li>هل هناك طريقة أسرع تظل تعطي أجوبة جيدة؟
<ul>
<li><strong>نعم!</strong> سنراها في المحاضرة القادمة…</li>
</ul>
</li>
</ul>
<h2 id="slide-36-summary-ملخص"><bdi>Slide 36: <strong>Summary </bdi>(ملخص)</strong></h2>
<ul>
<li><strong>floating point numbers (الأعداد العشرية)</strong> تقدّم تحديات!
<ul>
<li>لا يمكن تمثيلها في الذاكرة بدقة تامّة.</li>
<li>العمليات على الأعداد العشرية تُدخل أخطاء ضئيلة.</li>
<li>العمليات المتعددة على الأعداد العشرية تُضخّم الأخطاء. :(</li>
</ul>
</li>
<li>الـ approximation methods تستخدم الأعداد العشرية:
<ul>
<li>مثل التخمين والاختبار، إلا أن:
<ol>
<li>نستخدم عددًا عشريًا كمقدار للزيادة.</li>
<li>نتوقف عندما نقترب بما يكفي.</li>
</ol>
</li>
<li><strong>لا تستخدم أبدًا <code>==</code> لمقارنة الأعداد العشرية في شرط التوقف.</strong></li>
<li>كن حذرًا من تجاوز شرط التوقف «قريب بما يكفي».</li>
</ul>
</li>
</ul>
<h2 id="slide-37-mit-opencourseware-بيانات-النشر"><bdi>Slide 37: <strong>MIT OpenCourseWare </bdi>(بيانات النشر)</strong></h2>
<p>MIT OpenCourseWare — https://ocw.mit.edu</p>
<p>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python.</p>
<p>خريف 2022.</p>
<p>للحصول على معلومات عن الاستشهاد بهذه المواد أو شروط استخدامها، تفضّل بزيارة https://ocw.mit.edu/terms.</p>
`,i={book:s,chapter:a,chapterTitle:n,slug:t,title:p,headings:e,html:l};export{s as book,a as chapter,n as chapterTitle,i as default,e as headings,l as html,t as slug,p as title};
