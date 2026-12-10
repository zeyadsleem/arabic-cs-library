const s="mit-6100l",a="lecture-04",n="المحاضرة 4: التكرارات على النصوص، والتخمين والتحقّق، والأعداد الثنائية",e="notes",t="المحاضرة 4: شرائح التكرار على السلاسل والتخمين والبحث وشروح الثنائية كاملة",l=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-loops-over-strings-guess-and-check-binary-numbers-التكرار-على-السلاسل-النصية-التخمين-والاختبار-الأعداد-الثنائية",text:"Slide 1: Loops over strings, guess-and-check, binary numbers (التكرار على السلاسل النصية، التخمين والاختبار، الأعداد الثنائية)"},{depth:2,id:"slide-2-last-time-في-المرة-الماضية",text:"Slide 2: Last time (في المرة الماضية)"},{depth:2,id:"slide-3-break-statement-الأمر-break",text:"Slide 3: break statement (الأمر break)"},{depth:2,id:"slide-4-break-statement-continued-الأمر-break-تابع",text:"Slide 4: break statement, continued (الأمر break، تابع)"},{depth:2,id:"slide-5-you-try-it-جرب-بنفسك",text:"Slide 5: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-6-strings-and-loops-السلاسل-النصية-والتكرار",text:"Slide 6: Strings and loops (السلاسل النصية والتكرار)"},{depth:2,id:"slide-7-big-idea-الفكرة-الكبرى",text:"Slide 7: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-8-robot-cheerleaders-الروبوتات-المشجعة",text:"Slide 8: Robot cheerleaders (الروبوتات المشجّعة)"},{depth:2,id:"slide-9-you-try-it-جرب-بنفسك",text:"Slide 9: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-10-summary-so-far-ملخص-ما-مر-حتى-الآن",text:"Slide 10: Summary so far (ملخص ما مرّ حتى الآن)"},{depth:2,id:"slide-11-that-is-all-you-need-to-implement-algorithms-هذا-كل-ما-تحتاجه-لتنفيذ-الخوارزميات",text:"Slide 11: That is all you need to implement algorithms (هذا كل ما تحتاجه لتنفيذ الخوارزميات)"},{depth:2,id:"slide-12-guess-and-check-التخمين-والاختبار",text:"Slide 12: Guess-and-check (التخمين والاختبار)"},{depth:2,id:"slide-13-guess-and-check-continued-التخمين-والاختبار-تابع",text:"Slide 13: Guess-and-check, continued (التخمين والاختبار، تابع)"},{depth:2,id:"slide-14-guess-and-check-square-root-التخمين-والاختبار-الجذر-التربيعي",text:"Slide 14: Guess-and-check: square root (التخمين والاختبار: الجذر التربيعي)"},{depth:2,id:"slide-15-guess-and-check-square-root-continued-التخمين-والاختبار-الجذر-التربيعي-تابع",text:"Slide 15: Guess-and-check: square root, continued (التخمين والاختبار: الجذر التربيعي، تابع)"},{depth:2,id:"slide-16-guess-and-check-square-root-continued-التخمين-والاختبار-الجذر-التربيعي-تابع",text:"Slide 16: Guess-and-check: square root, continued (التخمين والاختبار: الجذر التربيعي، تابع)"},{depth:2,id:"slide-17-guess-and-check-square-root-continued-التخمين-والاختبار-الجذر-التربيعي-تابع",text:"Slide 17: Guess-and-check: square root, continued (التخمين والاختبار: الجذر التربيعي، تابع)"},{depth:2,id:"slide-18-guess-and-check-square-root-with-while-loop-التخمين-والاختبار-الجذر-التربيعي-بحلقة-while",text:"Slide 18: Guess-and-check: square root with while loop (التخمين والاختبار: الجذر التربيعي بحلقة while)"},{depth:2,id:"slide-19-guess-and-check-square-root-continued-التخمين-والاختبار-الجذر-التربيعي-تابع",text:"Slide 19: guess-and-check: square root, continued (التخمين والاختبار: الجذر التربيعي، تابع)"},{depth:2,id:"slide-20-guess-and-check-square-root-with-while-loop-continued-التخمين-والاختبار-الجذر-التربيعي-بحلقة-while-تابع",text:"Slide 20: Guess-and-check: square root with while loop, continued (التخمين والاختبار: الجذر التربيعي بحلقة while، تابع)"},{depth:2,id:"slide-21-big-idea-الفكرة-الكبرى",text:"Slide 21: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-22-guess-and-check-compared-while-loop-مقارنة-التخمين-والاختبار-حلقة-while",text:"Slide 22: Guess-and-check compared: while loop (مقارنة التخمين والاختبار: حلقة while)"},{depth:2,id:"slide-23-you-try-it-جرب-بنفسك",text:"Slide 23: You try it! (جرّب بنفسك!)"},{depth:2,id:"slide-24-you-try-it-continued-جرب-بنفسك-تابع",text:"Slide 24: You try it!, continued (جرّب بنفسك!، تابع)"},{depth:2,id:"slide-25-big-idea-الفكرة-الكبرى",text:"Slide 25: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-26-while-loop-or-for-loop-حلقة-while-أم-حلقة-for",text:"Slide 26: while loop or for loop? (حلقة while أم حلقة for؟)"},{depth:2,id:"slide-27-guess-and-check-cube-root-positive-cubes-التخمين-والاختبار-الجذر-التكعيبي-المكعبات-الموجبة",text:"Slide 27: Guess-and-check: cube root, positive cubes (التخمين والاختبار: الجذر التكعيبي، المكعبات الموجبة)"},{depth:2,id:"slide-28-guess-and-check-cube-root-positive-and-negative-cubes-التخمين-والاختبار-الجذر-التكعيبي-المكعبات-الموجبة-والسالبة",text:"Slide 28: Guess-and-check: cube root, positive and negative cubes (التخمين والاختبار: الجذر التكعيبي، المكعبات الموجبة والسالبة)"},{depth:2,id:"slide-29-guess-and-check-cube-root-just-a-little-faster-التخمين-والاختبار-الجذر-التكعيبي-أسرع-قليلا",text:"Slide 29: Guess-and-check: cube root, just a little faster (التخمين والاختبار: الجذر التكعيبي، أسرع قليلًا)"},{depth:2,id:"slide-30-another-example-مثال-آخر",text:"Slide 30: Another example (مثال آخر)"},{depth:2,id:"slide-31-guess-and-check-with-word-problems-التخمين-والاختبار-مع-المسائل-الكلامية",text:"Slide 31: Guess-and-check with word problems (التخمين والاختبار مع المسائل الكلامية)"},{depth:2,id:"slide-32-example-with-bigger-numbers-مثال-بأعداد-أكبر",text:"Slide 32: Example with bigger numbers (مثال بأعداد أكبر)"},{depth:2,id:"slide-33-more-efficient-solution-حل-أكثر-كفاءة",text:"Slide 33: More efficient solution (حل أكثر كفاءة)"},{depth:2,id:"slide-34-big-idea-الفكرة-الكبرى",text:"Slide 34: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-35-binary-numbers-الأعداد-الثنائية",text:"Slide 35: Binary numbers (الأعداد الثنائية)"},{depth:2,id:"slide-36-numbers-in-python-الأعداد-في-بايثون",text:"Slide 36: Numbers in Python (الأعداد في بايثون)"},{depth:2,id:"slide-37-our-motivation-دافعنا-احتفظ-بهذا-في-ذهنك",text:"Slide 37: Our motivation (دافعنا، احتفظ بهذا في ذهنك)"},{depth:2,id:"slide-38-big-idea-الفكرة-الكبرى",text:"Slide 38: Big idea (الفكرة الكبرى)"},{depth:2,id:"slide-39-a-closer-look-at-floats-نظرة-أقرب-على-الأعداد-العشرية",text:"Slide 39: A closer look at floats (نظرة أقرب على الأعداد العشرية)"},{depth:2,id:"slide-40-floating-point-representation-تمثيل-الفاصلة-العائمة",text:"Slide 40: Floating point representation (تمثيل الفاصلة العائمة)"},{depth:2,id:"slide-41-why-binary-hardware-implementation-لماذا-الثنائية-التنفيذ-العتادي",text:"Slide 41: Why binary? Hardware implementation (لماذا الثنائية؟ التنفيذ العتادي)"},{depth:2,id:"slide-42-binary-numbers-الأعداد-الثنائية",text:"Slide 42: Binary numbers (الأعداد الثنائية)"},{depth:2,id:"slide-43-converting-a-decimal-integer-to-binary-تحويل-عدد-صحيح-عشري-إلى-ثنائي",text:"Slide 43: Converting a decimal integer to binary (تحويل عدد صحيح عشري إلى ثنائي)"},{depth:2,id:"slide-44-doing-this-in-python-for-positive-numbers-تنفيذ-ذلك-في-بايثون-للأعداد-الموجبة",text:"Slide 44: Doing this in Python for positive numbers (تنفيذ ذلك في بايثون للأعداد الموجبة)"},{depth:2,id:"slide-45-doing-this-in-python-and-handling-negative-numbers-تنفيذ-ذلك-في-بايثون-ومعالجة-الأعداد-السالبة",text:"Slide 45: Doing this in Python and handling negative numbers (تنفيذ ذلك في بايثون ومعالجة الأعداد السالبة)"},{depth:2,id:"slide-46-summary-ملخص",text:"Slide 46: Summary (ملخص)"},{depth:2,id:"slide-47-mit-opencourseware-بيانات-النشر",text:"Slide 47: MIT OpenCourseWare (بيانات النشر)"}],i=`<h1><bdi>Loops over strings, guess-and-check, binary </bdi>(التكرار على السلاسل النصية والتخمين والاختبار والبحث الثنائي)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong>آنا بيل (Ana Bell)</strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-4-loops-over-strings-guess-and-check-binary/">صفحة المحاضرة الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec04_pdf/">صفحة الشرائح الرسمية</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec04.pdf">ملف الشرائح الأصلي، PDF</a>.</li>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec04_code.py">ملف شيفرة المحاضرة الأصلي</a>.</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل صفحة في ملف الشرائح عنوان مستقل ورقم مطابق. نُقلت الأشكال المتكرّرة إلى جداول تحافظ على تسلسلها. الشيفرة محفوظة بالإنجليزية. لم تُضمَّن صور أو صفحات PDF. الصورة في الشريحة 8 مستثناة صراحةً من رخصة المصدر (مصدرها غير معروف) فحُذفت مع الإشارة إلى موضعها.</p>
<h2 id="slide-1-loops-over-strings-guess-and-check-binary-numbers-التكرار-على-السلاسل-النصية-التخمين-والاختبار-الأعداد-الثنائية"><bdi>Slide 1: <strong>Loops over strings, guess-and-check, binary numbers </bdi>(التكرار على السلاسل النصية، التخمين والاختبار، الأعداد الثنائية)</strong></h2>
<p>(LOOPS OVER STRINGS, GUESS-and-CHECK, BINARY)</p>
<p>(نزّل الشرائح وملفات <code>.py</code> لمتابعة الشرح).</p>
<p>6.100L، المحاضرة 4 — آنا بيل (Ana Bell).</p>
<h2 id="slide-2-last-time-في-المرة-الماضية"><bdi>Slide 2: <strong>Last time </bdi>(في المرة الماضية)</strong></h2>
<ul>
<li><strong>looping mechanisms (آليات التكرار)</strong>:
<ul>
<li><strong>while loops (حلقات while)</strong> و<strong>for loops (حلقات for)</strong>.</li>
</ul>
</li>
<li>while loops:
<ul>
<li>تكرّر ما دام الشرط صحيحًا.</li>
<li>يجب التأكد من عدم الدخول في <strong>infinite loop (حلقة لانهائية)</strong>.</li>
</ul>
</li>
<li>for loops:
<ul>
<li>يأخذ الـ <strong>loop variable (متغيّر الحلقة)</strong> القيم في تسلسل واحدًا تلو الآخر.</li>
<li>يمكنها المرور على <strong>ranges of numbers (نطاقات من الأعداد)</strong>.</li>
<li>ولسوف نرى قريبًا أشياء أخرى كثيرة يسهل المرور عليها بالتكرار.</li>
</ul>
</li>
</ul>
<h2 id="slide-3-break-statement-الأمر-break"><bdi>Slide 3: <strong>break statement </bdi>(الأمر break)</strong></h2>
<ul>
<li>يخرج فورًا من أي حلقة هو فيها.</li>
<li>يتخطّى بقية التعابير في كتلة الشيفرة.</li>
<li>يخرج من <strong>innermost loop (الحلقة الداخلية)</strong> فقط!</li>
</ul>
<pre><code class="language-text">while &lt;condition_1&gt;:
    while &lt;condition_2&gt;:
        &lt;expression_a&gt;
        break
        &lt;expression_b&gt;
    &lt;expression_c&gt;
</code></pre>
<h2 id="slide-4-break-statement-continued-الأمر-break-تابع"><bdi>Slide 4: <strong>break statement, continued </bdi>(الأمر break، تابع)</strong></h2>
<pre><code class="language-python">mysum = <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">5</span>, <span class="hljs-number">11</span>, <span class="hljs-number">2</span>):
    mysum += i
    <span class="hljs-keyword">if</span> mysum == <span class="hljs-number">5</span>:
        <span class="hljs-keyword">break</span>
    mysum += <span class="hljs-number">1</span>
<span class="hljs-built_in">print</span>(mysum)
</code></pre>
<ul>
<li>ماذا يحدث في هذا البرنامج؟</li>
<li>رابط Python Tutor.</li>
</ul>
<h2 id="slide-5-you-try-it-جرب-بنفسك"><bdi>Slide 5: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>اكتب شيفرة تمرّر حلقة <code>for</code> على نطاق ما وتطبع كم عددًا زوجيًّا يوجد في ذلك النطاق. جرّب مع:
<ul>
<li><code>range(5)</code></li>
<li><code>range(10)</code></li>
<li><code>range(2,9,3)</code></li>
<li><code>range(-4,6,2)</code></li>
<li><code>range(5,6)</code></li>
</ul>
</li>
</ul>
<h2 id="slide-6-strings-and-loops-السلاسل-النصية-والتكرار"><bdi>Slide 6: <strong>Strings and loops </bdi>(السلاسل النصية والتكرار)</strong></h2>
<ul>
<li>شيفرة للتحقق من وجود الحرف <code>i</code> أو <code>u</code> في سلسلة نصية.</li>
<li>الطرق الثلاث تفعل الشيء نفسه:</li>
</ul>
<pre><code class="language-python">s = <span class="hljs-string">&quot;demo loops - fruit loops&quot;</span>
<span class="hljs-keyword">for</span> index <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(s)):
    <span class="hljs-keyword">if</span> s[index] == <span class="hljs-string">&#x27;i&#x27;</span> <span class="hljs-keyword">or</span> s[index] == <span class="hljs-string">&#x27;u&#x27;</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;There is an i or u&quot;</span>)
</code></pre>
<pre><code class="language-python"><span class="hljs-keyword">for</span> char <span class="hljs-keyword">in</span> s:
    <span class="hljs-keyword">if</span> char == <span class="hljs-string">&#x27;i&#x27;</span> <span class="hljs-keyword">or</span> char == <span class="hljs-string">&#x27;u&#x27;</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;There is an i or u&quot;</span>)
</code></pre>
<pre><code class="language-python"><span class="hljs-keyword">for</span> char <span class="hljs-keyword">in</span> s:
    <span class="hljs-keyword">if</span> char <span class="hljs-keyword">in</span> <span class="hljs-string">&#x27;iu&#x27;</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;There is an i or u&quot;</span>)
</code></pre>
<h2 id="slide-7-big-idea-الفكرة-الكبرى"><bdi>Slide 7: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>تسلسل القيم في حلقة <code>for</code> ليس محدودًا بالأعداد.</p>
<h2 id="slide-8-robot-cheerleaders-الروبوتات-المشجعة"><bdi>Slide 8: <strong>Robot cheerleaders </bdi>(الروبوتات المشجّعة)</strong></h2>
<p>(ROBOT CHEERLEADERS)</p>
<p><strong>ملاحظة المترجم:</strong> محتوى هذه الشريحة صورة مصدرها غير معروف وجميع الحقوق محفوظة، وهي مستثناة من رخصة CC الخاصة بالمصدر؛ لذلك حُذفت الصورة ولم تُستعَض عنها.</p>
<h2 id="slide-9-you-try-it-جرب-بنفسك"><bdi>Slide 9: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>افترض أنك أُعطيت سلسلة نصية من حروف صغيرة في المتغيّر <code>s</code>. عدّ كم <strong>unique letter (حرفًا فريدًا)</strong> يوجد في السلسلة. مثال: إذا كانت <code>s = &quot;abca&quot;</code> فتطبع شيفرتك 3.</li>
<li><strong>تلميح:</strong>
<ul>
<li>مرّ على كل محرف في <code>s</code>.</li>
<li>تتبَّع المحارف التي رأيتها في متغيّر سلسلة نصية.</li>
<li>أضف محارف من <code>s</code> إلى متغيّر <code>seen</code> إذا لم تكن موجودة بالفعل في ذلك المتغيّر.</li>
</ul>
</li>
</ul>
<h2 id="slide-10-summary-so-far-ملخص-ما-مر-حتى-الآن"><bdi>Slide 10: <strong>Summary so far </bdi>(ملخص ما مرّ حتى الآن)</strong></h2>
<ul>
<li>الكائنات لها أنواع.</li>
<li>التعابير تُقيَّم إلى قيمة واحدة، وتُربط باسم متغيّر.</li>
<li><strong>branching (التفريع)</strong>: <code>if</code> و<code>else</code> و<code>elif</code>.
<ul>
<li>ينفّذ البرنامج مجموعة شيفرة أو مجموعة أخرى.</li>
</ul>
</li>
<li>looping mechanisms: while وfor loops.
<ul>
<li>تُنفَّذ الشيفرة تكرارًا ما دام شرط ما صحيحًا.</li>
<li>تُنفَّذ الشيفرة تكرارًا لكل القيم في تسلسل.</li>
</ul>
</li>
</ul>
<h2 id="slide-11-that-is-all-you-need-to-implement-algorithms-هذا-كل-ما-تحتاجه-لتنفيذ-الخوارزميات"><bdi>Slide 11: <strong>That is all you need to implement algorithms </bdi>(هذا كل ما تحتاجه لتنفيذ الخوارزميات)</strong></h2>
<p>(THAT IS ALL YOU NEED TO IMPLEMENT ALGORITHMS)</p>
<h2 id="slide-12-guess-and-check-التخمين-والاختبار"><bdi>Slide 12: <strong>Guess-and-check </bdi>(التخمين والاختبار)</strong></h2>
<p>(GUESS-and-CHECK)</p>
<h2 id="slide-13-guess-and-check-continued-التخمين-والاختبار-تابع"><bdi>Slide 13: <strong>Guess-and-check, continued </bdi>(التخمين والاختبار، تابع)</strong></h2>
<ul>
<li>تُسمَّى العملية بـ<strong>exhaustive enumeration (التعداد الشامل)</strong>.</li>
<li>ينطبق على مسألة يكون فيها:
<ul>
<li>بإمكانك تخمين قيمة للحل.</li>
<li>بإمكانك التحقق مما إذا كان الحل صحيحًا.</li>
<li>ويمكنك المواصلة في التخمين حتى:
<ul>
<li>تجد الحل، أو</li>
<li>تكون قد جرّبت كل القيم.</li>
</ul>
</li>
</ul>
</li>
</ul>
<p>مخطّط الانسياب (Flowchart):</p>
<pre><code class="language-text">        Initial guess
             ↓
    Is your guess correct?
        yes → done
        no  ↓
Choose the next guess  (Be systematic)
             ↓
      (back to guess)
</code></pre>
<h2 id="slide-14-guess-and-check-square-root-التخمين-والاختبار-الجذر-التربيعي"><bdi>Slide 14: <strong>Guess-and-check: square root </bdi>(التخمين والاختبار: الجذر التربيعي)</strong></h2>
<ul>
<li>الفكرة الأساسية:
<ul>
<li>معطى عدد صحيح، لنسمّه <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span>، نريد أن نعرف إن كان هناك عدد صحيح آخر هو جذره التربيعي.</li>
<li>ابدأ بتخمين وتحقق إن كان الجواب الصحيح.</li>
</ul>
</li>
<li>القيم المفحوصة في المخطط: 0، 1، 2، 3، 4، 5، 6، 7، 8، 9، 10.</li>
</ul>
<h2 id="slide-15-guess-and-check-square-root-continued-التخمين-والاختبار-الجذر-التربيعي-تابع"><bdi>Slide 15: <strong>Guess-and-check: square root, continued </bdi>(التخمين والاختبار: الجذر التربيعي، تابع)</strong></h2>
<ul>
<li>الفكرة الأساسية نفسها:
<ul>
<li>ابدأ بتخمين وتحقق إن كان الجواب الصحيح.</li>
<li>لكي تكون <strong>systematic (منهجيًّا)</strong>، ابدأ بـ <code>guess = 0</code>، ثم 1، ثم 2، وهكذا.</li>
</ul>
</li>
</ul>
<h2 id="slide-16-guess-and-check-square-root-continued-التخمين-والاختبار-الجذر-التربيعي-تابع"><bdi>Slide 16: <strong>Guess-and-check: square root, continued </bdi>(التخمين والاختبار: الجذر التربيعي، تابع)</strong></h2>
<ul>
<li>
<p>الفكرة الأساسية نفسها.</p>
</li>
<li>
<p>إذا كان <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> <strong>perfect square (مربعًا كاملًا)</strong>، فسنجد جذره في النهاية ويمكننا التوقف (انظر مربع التخمين).</p>
</li>
<li>
<p>مثال في المخطط: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><mn>16</mn></mrow><annotation encoding="application/x-tex">x = 16</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">16</span></span></span></span>، والتخمينات من 0 إلى 10.</p>
</li>
</ul>
<h2 id="slide-17-guess-and-check-square-root-continued-التخمين-والاختبار-الجذر-التربيعي-تابع"><bdi>Slide 17: <strong>Guess-and-check: square root, continued </bdi>(التخمين والاختبار: الجذر التربيعي، تابع)</strong></h2>
<ul>
<li>
<p>الفكرة الأساسية نفسها.</p>
</li>
<li>
<p><strong>ولكن ماذا لو لم يكن <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> مربعًا كاملًا؟</strong></p>
<ul>
<li>نحتاج إلى معرفة متى نتوقف.</li>
<li>استخدم الـ <strong>algebra (الجبر)</strong>: إذا كان مربع التخمين أكبر من <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span>، فيمكننا التوقف.</li>
</ul>
</li>
<li>
<p>مثال في المخطط: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><mn>517</mn></mrow><annotation encoding="application/x-tex">x = 517</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">517</span></span></span></span>، والتخمينات من 0 إلى 10.</p>
</li>
</ul>
<h2 id="slide-18-guess-and-check-square-root-with-while-loop-التخمين-والاختبار-الجذر-التربيعي-بحلقة-while"><bdi>Slide 18: <strong>Guess-and-check: square root with while loop </bdi>(التخمين والاختبار: الجذر التربيعي بحلقة while)</strong></h2>
<pre><code class="language-python">guess = <span class="hljs-number">0</span>
x = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Enter an integer: &quot;</span>))
<span class="hljs-keyword">while</span> guess**<span class="hljs-number">2</span> &lt; x:
    guess = guess + <span class="hljs-number">1</span>
<span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> == x:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Square root of&quot;</span>, x, <span class="hljs-string">&quot;is&quot;</span>, guess)
<span class="hljs-keyword">else</span>:
    <span class="hljs-built_in">print</span>(x, <span class="hljs-string">&quot;is not a perfect square&quot;</span>)
</code></pre>
<h2 id="slide-19-guess-and-check-square-root-continued-التخمين-والاختبار-الجذر-التربيعي-تابع"><bdi>Slide 19: <strong>guess-and-check: square root, continued </bdi>(التخمين والاختبار: الجذر التربيعي، تابع)</strong></h2>
<ul>
<li>
<p>هل يعمل هذا مع أي قيمة عددية صحيحة لـ <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span>؟</p>
</li>
<li>
<p>ماذا لو كان <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> سالبًا؟</p>
<ul>
<li>تنتهي حلقة <code>while</code> فورًا.</li>
<li>يمكن التحقق من وجود مدخل سالب ومعالجته بطريقة مختلفة.</li>
</ul>
</li>
<li>
<p>مثال في المخطط: <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><mo>−</mo><mn>2</mn></mrow><annotation encoding="application/x-tex">x = -2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">−</span><span class="mord">2</span></span></span></span>، والتخمينات من -1 إلى 8.</p>
</li>
</ul>
<h2 id="slide-20-guess-and-check-square-root-with-while-loop-continued-التخمين-والاختبار-الجذر-التربيعي-بحلقة-while-تابع"><bdi>Slide 20: <strong>Guess-and-check: square root with while loop, continued </bdi>(التخمين والاختبار: الجذر التربيعي بحلقة while، تابع)</strong></h2>
<pre><code class="language-python">guess = <span class="hljs-number">0</span>
neg_flag = <span class="hljs-literal">False</span>
x = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Enter a positive integer: &quot;</span>))
<span class="hljs-keyword">if</span> x &lt; <span class="hljs-number">0</span>:
    neg_flag = <span class="hljs-literal">True</span>
<span class="hljs-keyword">while</span> guess**<span class="hljs-number">2</span> &lt; x:
    guess = guess + <span class="hljs-number">1</span>
<span class="hljs-keyword">if</span> guess**<span class="hljs-number">2</span> == x:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Square root of&quot;</span>, x, <span class="hljs-string">&quot;is&quot;</span>, guess)
<span class="hljs-keyword">else</span>:
    <span class="hljs-built_in">print</span>(x, <span class="hljs-string">&quot;is not a perfect square&quot;</span>)
<span class="hljs-keyword">if</span> neg_flag:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Just checking... did you mean&quot;</span>, -x, <span class="hljs-string">&quot;?&quot;</span>)
</code></pre>
<h2 id="slide-21-big-idea-الفكرة-الكبرى"><bdi>Slide 21: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>التخمين والاختبار لا يستطيع اختبار عدد لا نهائي من القيم. <strong>عليك التوقف عند نقطة ما!</strong></p>
<h2 id="slide-22-guess-and-check-compared-while-loop-مقارنة-التخمين-والاختبار-حلقة-while"><bdi>Slide 22: <strong>Guess-and-check compared: while loop </bdi>(مقارنة التخمين والاختبار: حلقة while)</strong></h2>
<table>
<thead>
<tr>
<th>الخطوة</th>
<th><code>while</code> loop</th>
<th><code>for</code> loop</th>
</tr>
</thead>
<tbody>
<tr>
<td>التخمين الأوّلي</td>
<td>Initial guess</td>
<td>— لا شيء هنا</td>
</tr>
<tr>
<td>هل تخمينك صحيح؟</td>
<td>Is your guess correct?</td>
<td>Check if the guess is correct</td>
</tr>
<tr>
<td>اختر التخمين التالي (كن منهجيًّا)</td>
<td>Choose next guess (Be systematic)</td>
<td>Sequentially go through all possible guesses</td>
</tr>
<tr>
<td>—</td>
<td>لا</td>
<td>نعم</td>
</tr>
<tr>
<td>—</td>
<td>كسر الحلقة، انتهيت (Break the loop, you’re done)</td>
<td>مررت على كل القيم في التسلسل (Went through all vals in sequence)</td>
</tr>
<tr>
<td>—</td>
<td>—</td>
<td>لا يوجد حل (Did not find a solution)</td>
</tr>
<tr>
<td>—</td>
<td>—</td>
<td>ما زالت هناك قيم (Still more vals in sequence)</td>
</tr>
</tbody>
</table>
<h2 id="slide-23-you-try-it-جرب-بنفسك"><bdi>Slide 23: <strong>You try it! </bdi>(جرّب بنفسك!)</strong></h2>
<ul>
<li>ضع عددًا كعدد سريّ (Secret Number).</li>
<li>اكتب برنامجًا يمرّ على كل الأعداد من 1 إلى 10 ويطبع القيمة السريّة إذا كانت في هذا النطاق. إن لم يُعثر عليها فلا يطبع شيئًا.</li>
<li>كيف يبدو البرنامج إن غيّرت الشرط إلى: إن لم يُعثر عليها، اطبع أنه لم يعثر عليها.</li>
</ul>
<h2 id="slide-24-you-try-it-continued-جرب-بنفسك-تابع"><bdi>Slide 24: <strong>You try it!, continued </bdi>(جرّب بنفسك!، تابع)</strong></h2>
<ul>
<li>قارن بين الشيفرتين اللتين:
<ul>
<li>تضعان عددًا كعدد سريّ.</li>
<li>تمرّان على كل الأعداد من 1 إلى 10 وتطبعان القيمة السريّة إذا كانت في هذا النطاق.</li>
</ul>
</li>
<li>الأولى: إن لم يُعثر عليها لا يطبع شيئًا.</li>
<li>الثانية: إن لم يُعثر عليها، يطبع أنه لم يعثر عليها.</li>
<li><strong>الجواب:</strong></li>
</ul>
<pre><code class="language-python">secret = <span class="hljs-number">7</span>
found = <span class="hljs-literal">False</span>
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">1</span>,<span class="hljs-number">11</span>):
    <span class="hljs-keyword">if</span> i == secret:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;yes, it&#x27;s&quot;</span>, i)
    found = <span class="hljs-literal">True</span>
<span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> found:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;not found&quot;</span>)
</code></pre>
<pre><code class="language-python">secret = <span class="hljs-number">7</span>
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">1</span>,<span class="hljs-number">11</span>):
    <span class="hljs-keyword">if</span> i == secret:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;yes, it&#x27;s&quot;</span>, i)
</code></pre>
<h2 id="slide-25-big-idea-الفكرة-الكبرى"><bdi>Slide 25: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>يمكن استخدام <strong>boolean values (القيم البوليانية)</strong> كـ<strong>signals (إشارات)</strong> إلى أن شيئًا قد حدث. ونسمّيها <strong>boolean flags (أعلامًا بوليانية)</strong>.</p>
<h2 id="slide-26-while-loop-or-for-loop-حلقة-while-أم-حلقة-for"><bdi>Slide 26: <strong>while loop or for loop? </bdi>(حلقة while أم حلقة for؟)</strong></h2>
<ul>
<li>رأينا أن الشيفرة تبدو أنظف عند المرور على تسلسلات من القيم (أي باستخدام حلقة <code>for</code>).
<ul>
<li>لا تضبط الـ <strong>iterant (العنصر المُكرَّر)</strong> بنفسك كما في حلقة <code>while</code>.</li>
<li>احتمال إدخال أخطاء أقل.</li>
</ul>
</li>
<li>خذ مثالًا يستخدم حلقة <code>for</code> مع نطاق صريح من القيم.</li>
</ul>
<h2 id="slide-27-guess-and-check-cube-root-positive-cubes-التخمين-والاختبار-الجذر-التكعيبي-المكعبات-الموجبة"><bdi>Slide 27: <strong>Guess-and-check: cube root, positive cubes </bdi>(التخمين والاختبار: الجذر التكعيبي، المكعبات الموجبة)</strong></h2>
<pre><code class="language-python">cube = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Enter an integer: &quot;</span>))
<span class="hljs-keyword">for</span> guess <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(cube+<span class="hljs-number">1</span>):
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">3</span> == cube:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Cube root of&quot;</span>, cube, <span class="hljs-string">&quot;is&quot;</span>, guess)
</code></pre>
<h2 id="slide-28-guess-and-check-cube-root-positive-and-negative-cubes-التخمين-والاختبار-الجذر-التكعيبي-المكعبات-الموجبة-والسالبة"><bdi>Slide 28: <strong>Guess-and-check: cube root, positive and negative cubes </bdi>(التخمين والاختبار: الجذر التكعيبي، المكعبات الموجبة والسالبة)</strong></h2>
<pre><code class="language-python">cube = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Enter an integer: &quot;</span>))
<span class="hljs-keyword">for</span> guess <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">abs</span>(cube)+<span class="hljs-number">1</span>):
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">3</span> == <span class="hljs-built_in">abs</span>(cube):
        <span class="hljs-keyword">if</span> cube &lt; <span class="hljs-number">0</span>:
            guess = -guess
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Cube root of &quot;</span>+<span class="hljs-built_in">str</span>(cube)+<span class="hljs-string">&quot; is &quot;</span>+<span class="hljs-built_in">str</span>(guess))
</code></pre>
<h2 id="slide-29-guess-and-check-cube-root-just-a-little-faster-التخمين-والاختبار-الجذر-التكعيبي-أسرع-قليلا"><bdi>Slide 29: <strong>Guess-and-check: cube root, just a little faster </bdi>(التخمين والاختبار: الجذر التكعيبي، أسرع قليلًا)</strong></h2>
<pre><code class="language-python">cube = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Enter an integer: &quot;</span>))
<span class="hljs-keyword">for</span> guess <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">abs</span>(cube)+<span class="hljs-number">1</span>):
    <span class="hljs-keyword">if</span> guess**<span class="hljs-number">3</span> &gt;= <span class="hljs-built_in">abs</span>(cube):
        <span class="hljs-keyword">break</span>
<span class="hljs-keyword">if</span> guess**<span class="hljs-number">3</span> != <span class="hljs-built_in">abs</span>(cube):
    <span class="hljs-built_in">print</span>(cube, <span class="hljs-string">&quot;is not a perfect cube&quot;</span>)
<span class="hljs-keyword">else</span>:
    <span class="hljs-keyword">if</span> cube &lt; <span class="hljs-number">0</span>:
        guess = -guess
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Cube root of &quot;</span>+<span class="hljs-built_in">str</span>(cube)+<span class="hljs-string">&quot; is &quot;</span>+<span class="hljs-built_in">str</span>(guess))
</code></pre>
<h2 id="slide-30-another-example-مثال-آخر"><bdi>Slide 30: <strong>Another example </bdi>(مثال آخر)</strong></h2>
<ul>
<li>تذكّر <strong>word problems (مسائل الكلمات)</strong> من طفولتك؟</li>
<li>مثال:
<ul>
<li>أليزا وبن وسيندي يبيعون تذاكر لجمع تبرّعات.</li>
<li>بن يبيع عددًا أقل بـ 2 من أليزا.</li>
<li>سيندي تبيع ضعف ما تبيعه أليزا.</li>
<li>بيع الثلاثة 10 تذاكر في المجموع.</li>
<li>كم باعت أليزا؟</li>
</ul>
</li>
<li>يمكن حلّها جبريًّا، لكن يمكننا أيضًا استخدام التخمين والاختبار.</li>
</ul>
<h2 id="slide-31-guess-and-check-with-word-problems-التخمين-والاختبار-مع-المسائل-الكلامية"><bdi>Slide 31: <strong>Guess-and-check with word problems </bdi>(التخمين والاختبار مع المسائل الكلامية)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">for</span> alyssa <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">11</span>):
    <span class="hljs-keyword">for</span> ben <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">11</span>):
        <span class="hljs-keyword">for</span> cindy <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">11</span>):
            total = (alyssa + ben + cindy == <span class="hljs-number">10</span>)
            two_less = (ben == alyssa-<span class="hljs-number">2</span>)
            twice = (cindy == <span class="hljs-number">2</span>*alyssa)
            <span class="hljs-keyword">if</span> total <span class="hljs-keyword">and</span> two_less <span class="hljs-keyword">and</span> twice:
                <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Alyssa sold <span class="hljs-subst">{alyssa}</span> tickets&quot;</span>)
                <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Ben sold <span class="hljs-subst">{ben}</span> tickets&quot;</span>)
                <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Cindy sold <span class="hljs-subst">{cindy}</span> tickets&quot;</span>)
</code></pre>
<h2 id="slide-32-example-with-bigger-numbers-مثال-بأعداد-أكبر"><bdi>Slide 32: <strong>Example with bigger numbers </bdi>(مثال بأعداد أكبر)</strong></h2>
<ul>
<li>مع أعداد أكبر، يصبح تداخل الحلقات بطيئًا!</li>
<li>مثال:
<ul>
<li>أليزا وبن وسيندي يبيعون تذاكر لجمع تبرّعات.</li>
<li>بن يبيع عددًا أقل بـ 20 من أليزا.</li>
<li>سيندي تبيع ضعف ما تبيعه أليزا.</li>
<li>بيع الثلاثة 1000 تذكرة في المجموع.</li>
<li>كم باعت أليزا؟</li>
</ul>
</li>
<li>الشيفرة السابقة لن تنتهي في وقت معقول.</li>
<li>بدلًا من ذلك، مرّ على متغيّر واحد وكتّب المعادلات مباشرة.</li>
</ul>
<h2 id="slide-33-more-efficient-solution-حل-أكثر-كفاءة"><bdi>Slide 33: <strong>More efficient solution </bdi>(حل أكثر كفاءة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">for</span> alyssa <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">1001</span>):
    ben = <span class="hljs-built_in">max</span>(alyssa - <span class="hljs-number">20</span>, <span class="hljs-number">0</span>)
    cindy = alyssa * <span class="hljs-number">2</span>
    <span class="hljs-keyword">if</span> ben + cindy + alyssa == <span class="hljs-number">1000</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Alyssa sold &quot;</span> + <span class="hljs-built_in">str</span>(alyssa) + <span class="hljs-string">&quot; tickets&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Ben sold &quot;</span> + <span class="hljs-built_in">str</span>(ben) + <span class="hljs-string">&quot; tickets&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Cindy sold &quot;</span> + <span class="hljs-built_in">str</span>(cindy) + <span class="hljs-string">&quot; tickets&quot;</span>)
</code></pre>
<h2 id="slide-34-big-idea-الفكرة-الكبرى"><bdi>Slide 34: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>يمكنك تطبيق الـ <strong>computation (الحوسبة)</strong> على مسائل كثيرة!</p>
<h2 id="slide-35-binary-numbers-الأعداد-الثنائية"><bdi>Slide 35: <strong>Binary numbers </bdi>(الأعداد الثنائية)</strong></h2>
<p>(BINARY NUMBERS)</p>
<h2 id="slide-36-numbers-in-python-الأعداد-في-بايثون"><bdi>Slide 36: <strong>Numbers in Python </bdi>(الأعداد في بايثون)</strong></h2>
<ul>
<li><code>int</code>: <strong>integers (أعداد صحيحة)</strong>، مثل التي تعلّمتها في المدرسة الابتدائية.</li>
<li><code>float</code>: <strong>floats (أعداد حقيقية)</strong>، مثل التي تعلّمتها في المرحلة الإعدادية.</li>
</ul>
<h2 id="slide-37-our-motivation-دافعنا-احتفظ-بهذا-في-ذهنك"><bdi>Slide 37: <strong>Our motivation </bdi>(دافعنا، احتفظ بهذا في ذهنك)</strong></h2>
<pre><code class="language-python">x = <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">10</span>):
    x += <span class="hljs-number">0.1</span>
<span class="hljs-built_in">print</span>(x == <span class="hljs-number">1</span>)
<span class="hljs-built_in">print</span>(x, <span class="hljs-string">&#x27;==&#x27;</span>, <span class="hljs-number">10</span>*<span class="hljs-number">0.1</span>)
</code></pre>
<h2 id="slide-38-big-idea-الفكرة-الكبرى"><bdi>Slide 38: <strong>Big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>العمليات على بعض الـ <strong>floats (الأعداد العشرية)</strong> تُدخل خطأً صغيرًا جدًّا. والخطأ الصغير قد يكون له أثر كبير إذا أُجريت العمليات مرات عديدة!</p>
<h2 id="slide-39-a-closer-look-at-floats-نظرة-أقرب-على-الأعداد-العشرية"><bdi>Slide 39: <strong>A closer look at floats </bdi>(نظرة أقرب على الأعداد العشرية)</strong></h2>
<ul>
<li>بايثون (وكل لغة برمجة أخرى) تستخدم <strong>floating point (الفاصلة العائمة)</strong> لتقريب الأعداد الحقيقية.</li>
<li>مصطلح الـ floating point يشير إلى الطريقة التي تُخزَّن بها هذه الأعداد في الحاسوب.</li>
<li><strong>approximation (التقريب)</strong> لا يهم عادةً…</li>
<li><strong>لكنه يهمّنا نحن!</strong></li>
<li>لنرَ لماذا…</li>
</ul>
<h2 id="slide-40-floating-point-representation-تمثيل-الفاصلة-العائمة"><bdi>Slide 40: <strong>Floating point representation </bdi>(تمثيل الفاصلة العائمة)</strong></h2>
<ul>
<li>يعتمد على عتاد الحاسوب، لا على تنفيذ لغة البرمجة.</li>
<li>أشياء أساسية يجب فهمها:
<ul>
<li>الأعداد (وكل شيء آخر) تُمثَّل كتسلسل من <strong>bits (البتات)</strong> — أي 0 أو 1.</li>
<li>حين نكتب الأعداد، تستخدم الرموز أساس 10.</li>
<li>و<code>0.1</code> يمثّل العدد الكسري <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>10</mn></mrow><annotation encoding="application/x-tex">1/10</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">1/10</span></span></span></span>.</li>
</ul>
</li>
<li>هذا يسبّب <strong>cognitive dissonance (تنافرًا معرفيًّا)</strong> — وسيؤثّر في كيفية كتابة شيفرتنا.</li>
</ul>
<h2 id="slide-41-why-binary-hardware-implementation-لماذا-الثنائية-التنفيذ-العتادي"><bdi>Slide 41: <strong>Why binary? Hardware implementation </bdi>(لماذا الثنائية؟ التنفيذ العتادي)</strong></h2>
<ul>
<li>سهلة التنفيذ في العتاد: ابنِ مكوّنات يمكن أن تكون في حالة واحدة من حالتين.</li>
<li>عتاد الحاسوب مبنيّ حول طرق تستطيع تخزين المعلومات بكفاءة كـ 0 أو 1 وإجراء عمليات حسابية بهذا التمثيل.
<ul>
<li>الـ <strong>voltage (الجهد)</strong> «عالٍ» أو «منخفض».</li>
<li>الـ <strong>magnetic spin (الدوران المغناطيسي)</strong> «لأعلى» أو «لأسفل».</li>
</ul>
</li>
<li>مناسبة للعمليات الحسابية على الأعداد الصحيحة، لكن ماذا عن الـ floats؟</li>
</ul>
<h2 id="slide-42-binary-numbers-الأعداد-الثنائية"><bdi>Slide 42: <strong>Binary numbers </bdi>(الأعداد الثنائية)</strong></h2>
<ul>
<li>التمثيل في الأساس 10 لعدد صحيح:
<ul>
<li>مجموع لقوى 10، مضروبة في أعداد صحيحة من 0 إلى 9.</li>
</ul>
</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>1507</mn><mo>=</mo><mn>1</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup><mo>+</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mn>2</mn></msup><mo>+</mo><mn>0</mn><mo>×</mo><msup><mn>10</mn><mn>1</mn></msup><mo>+</mo><mn>7</mn><mo>×</mo><msup><mn>10</mn><mn>0</mn></msup><mo>=</mo><mn>1000</mn><mo>+</mo><mn>500</mn><mo>+</mo><mn>7</mn></mrow><annotation encoding="application/x-tex">1507 = 1\\times10^3 + 5\\times10^2 + 0\\times10^1 + 7\\times10^0 = 1000 + 500 + 7</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1507</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1000</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">500</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">7</span></span></span></span></span>
<ul>
<li>التمثيل الثنائي هو الفكرة نفسها في الأساس 2:
<ul>
<li>مجموع لقوى 2، مضروبة في أعداد صحيحة من 0 إلى 1.</li>
</ul>
</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mn>1507</mn><mn>10</mn></msub><mo>=</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>10</mn></msup><mo>+</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>8</mn></msup><mo>+</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>7</mn></msup><mo>+</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>6</mn></msup><mo>+</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>5</mn></msup><mo>+</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>1</mn></msup><mo>+</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>0</mn></msup></mrow><annotation encoding="application/x-tex">1507_{10} = 1\\times2^{10} + 1\\times2^8 + 1\\times2^7 + 1\\times2^6 + 1\\times2^5 + 1\\times2^1 + 1\\times2^0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">150</span><span class="mord"><span class="mord">7</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">10</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">10</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">8</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">7</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">6</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">5</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9474em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span></span></span></span></span></span></span></span></span>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mo>=</mo><mn>1024</mn><mo>+</mo><mn>256</mn><mo>+</mo><mn>128</mn><mo>+</mo><mn>64</mn><mo>+</mo><mn>32</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">= 1024 + 256 + 128 + 64 + 32 + 2 + 1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.3669em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1024</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">256</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">128</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">64</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">32</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">2</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span></span>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mo>=</mo><msub><mn>10111100011</mn><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">= 10111100011_2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.3669em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">1011110001</span><span class="mord"><span class="mord">1</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>
<h2 id="slide-43-converting-a-decimal-integer-to-binary-تحويل-عدد-صحيح-عشري-إلى-ثنائي"><bdi>Slide 43: <strong>Converting a decimal integer to binary </bdi>(تحويل عدد صحيح عشري إلى ثنائي)</strong></h2>
<ul>
<li>ندخل الأعداد بالنظام العشري، والحاسوب يحتاج إلى تحويلها إلى النظام الثنائي.</li>
<li>خذ مثال <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mo>=</mo><msub><mn>19</mn><mn>10</mn></msub><mo>=</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>4</mn></msup><mo>+</mo><mn>0</mn><mo>×</mo><msup><mn>2</mn><mn>3</mn></msup><mo>+</mo><mn>0</mn><mo>×</mo><msup><mn>2</mn><mn>2</mn></msup><mo>+</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>1</mn></msup><mo>+</mo><mn>1</mn><mo>×</mo><msup><mn>2</mn><mn>0</mn></msup><mo>=</mo><msub><mn>10011</mn><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">x = 19_{10} = 1\\times2^4 + 0\\times2^3 + 0\\times2^2 + 1\\times2^1 + 1\\times2^0 = 10011_2</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">1</span><span class="mord"><span class="mord">9</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">10</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">4</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8974em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8141em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7944em;vertical-align:-0.15em;"></span><span class="mord">1001</span><span class="mord"><span class="mord">1</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>.</li>
<li>إذا أخذنا باقي قسمة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> على 2، أي <code>x%2</code>، حصلت على <strong>آخر بت ثنائي</strong>.</li>
<li>وإذا قسمنا <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi></mrow><annotation encoding="application/x-tex">x</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">x</span></span></span></span> قسمة صحيحة على 2، أي <code>x//2</code>، تحوّلت كل الـ bits إلى اليمين — <strong>shifted right</strong> — واحدًا.
<ul>
<li><code>x//2 = 1001_2</code>.</li>
</ul>
</li>
<li>واصل القسومات المتتالية؛ الآن يعطي الباقي البت التالي، وهكذا.</li>
<li>لنحوّل إلى الصورة الثنائية.</li>
</ul>
<h2 id="slide-44-doing-this-in-python-for-positive-numbers-تنفيذ-ذلك-في-بايثون-للأعداد-الموجبة"><bdi>Slide 44: <strong>Doing this in Python for positive numbers </bdi>(تنفيذ ذلك في بايثون للأعداد الموجبة)</strong></h2>
<pre><code class="language-python">result = <span class="hljs-string">&#x27;&#x27;</span>
<span class="hljs-keyword">if</span> num == <span class="hljs-number">0</span>:
    result = <span class="hljs-string">&#x27;0&#x27;</span>
<span class="hljs-keyword">while</span> num &gt; <span class="hljs-number">0</span>:
    result = <span class="hljs-built_in">str</span>(num%<span class="hljs-number">2</span>) + result
    num = num//<span class="hljs-number">2</span>
</code></pre>
<ul>
<li>رابط Python Tutor.</li>
</ul>
<h2 id="slide-45-doing-this-in-python-and-handling-negative-numbers-تنفيذ-ذلك-في-بايثون-ومعالجة-الأعداد-السالبة"><bdi>Slide 45: <strong>Doing this in Python and handling negative numbers </bdi>(تنفيذ ذلك في بايثون ومعالجة الأعداد السالبة)</strong></h2>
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
<h2 id="slide-46-summary-ملخص"><bdi>Slide 46: <strong>Summary </bdi>(ملخص)</strong></h2>
<ul>
<li>الحلقات يمكنها المرور على أي تسلسل من القيم:
<ul>
<li><code>range</code> للأعداد.</li>
<li><strong>string (سلسلة نصية)</strong>.</li>
</ul>
</li>
<li><strong>guess and check (التخمين والاختبار)</strong> يوفّر <strong>algorithm (خوارزمية)</strong> بسيطة لحل المسائل:
<ul>
<li>عندما تكون مجموعة الحلول المحتملة قابلة للتعداد، فإن الـ exhaustive enumeration مضمون أن ينجح (في النهاية).</li>
</ul>
</li>
<li>الـ binary numbers تساعدنا على فهم كيف تعمل الآلة:
<ul>
<li>التحويل إلى الثنائي سيساعدنا على فهم كيف تُخزَّن الأعداد العشرية.</li>
<li>وهذا مهم للخوارزمية التالية التي سنراها.</li>
</ul>
</li>
</ul>
<h2 id="slide-47-mit-opencourseware-بيانات-النشر"><bdi>Slide 47: <strong>MIT OpenCourseWare </bdi>(بيانات النشر)</strong></h2>
<p>MIT OpenCourseWare — https://ocw.mit.edu</p>
<p>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python.</p>
<p>خريف 2022.</p>
<p>للحصول على معلومات عن الاستشهاد بهذه المواد أو شروط استخدامها، تفضّل بزيارة https://ocw.mit.edu/terms.</p>
`,p={book:s,chapter:a,chapterTitle:n,slug:e,title:t,headings:l,html:i};export{s as book,a as chapter,n as chapterTitle,p as default,l as headings,i as html,e as slug,t as title};
