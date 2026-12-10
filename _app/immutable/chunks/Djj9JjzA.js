const n="mit-6100l",e="lecture-15",l="المحاضرة 15: الاستدعاء الذاتي (Recursion)",i="notes",s="شرائح المحاضرة 15: الاستدعاء الذاتي",o=[{depth:2,id:"slide-1-recursion-الاستدعاء-الذاتي",text:"Slide 1: recursion (الاستدعاء الذاتي)"},{depth:2,id:"slide-2-iterative-algorithms-الخوارزميات-التكرارية-حتى-الآن",text:"Slide 2: iterative algorithms (الخوارزميات التكرارية) حتى الآن"},{depth:2,id:"slide-3-multiplication-الضرب",text:"Slide 3: multiplication (الضرب)"},{depth:2,id:"slide-4-multiplication-فكر-باستخدام-التكرار",text:"Slide 4: multiplication: فكّر باستخدام التكرار"},{depth:2,id:"slide-5-multiplication-حل-تكراري-آخر",text:"Slide 5: multiplication: حل تكراري آخر"},{depth:2,id:"slide-6-multiplication-لاحظ-الأنماط-العودية",text:"Slide 6: multiplication: لاحظ الأنماط العودية"},{depth:2,id:"slide-7-multiplication-ابحث-عن-نسخ-أصغر-من-المسألة",text:"Slide 7: multiplication: ابحث عن نسخ أصغر من المسألة"},{depth:2,id:"slide-8-multiplication-ابحث-عن-نسخ-أصغر-من-المسألة",text:"Slide 8: multiplication: ابحث عن نسخ أصغر من المسألة"},{depth:2,id:"slide-9-multiplication-ابحث-عن-نسخ-أصغر-من-المسألة",text:"Slide 9: multiplication: ابحث عن نسخ أصغر من المسألة"},{depth:2,id:"slide-10-multiplication-وصلنا-إلى-النهاية",text:"Slide 10: multiplication: وصلنا إلى النهاية"},{depth:2,id:"slide-11-multiplication-أعد-بناء-النتيجة-صعودا",text:"Slide 11: multiplication: أعد بناء النتيجة صعودًا"},{depth:2,id:"slide-12-multiplication-أعد-بناء-النتيجة-صعودا",text:"Slide 12: multiplication: أعد بناء النتيجة صعودًا"},{depth:2,id:"slide-13-multiplication-أعد-بناء-النتيجة-صعودا",text:"Slide 13: multiplication: أعد بناء النتيجة صعودًا"},{depth:2,id:"slide-14-multiplication-recursive-step-الخطوة-العودية-وbase-case-الحالة-الأساسية",text:"Slide 14: multiplication: recursive step (الخطوة العودية) وbase case (الحالة الأساسية)****"},{depth:2,id:"slide-15-multiplication-الخطوة-العودية-والحالة-الأساسية",text:"Slide 15: multiplication: الخطوة العودية والحالة الأساسية"},{depth:2,id:"slide-16-multiplication-recursive-code-الكود-العودي",text:"Slide 16: multiplication: recursive code (الكود العودي)"},{depth:2,id:"slide-17-a-real-world-example-مثال-واقعي-استدعاء-دالة-واحد-فقط",text:"Slide 17: a real-world example (مثال واقعي): استدعاء دالة واحد فقط"},{depth:2,id:"slide-18-a-real-world-example-استدعاءات-دوال-كثيرة",text:"Slide 18: a real-world example: استدعاءات دوال كثيرة"},{depth:2,id:"slide-19-big-idea-الفكرة-الكبرى",text:"Slide 19: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-20-what-is-recursion-ما-الاستدعاء-الذاتي",text:"Slide 20: what is recursion? (ما الاستدعاء الذاتي؟)"},{depth:2,id:"slide-21-you-try-it-جرب-بنفسك",text:"Slide 21: you try it (جرّب بنفسك!)"},{depth:2,id:"slide-22-factorial-المضروب",text:"Slide 22: factorial (المضروب)"},{depth:2,id:"slide-23-scope-example-for-the-recursive-function-مثال-نطاق-الدالة-العودية",text:"Slide 23: scope example for the recursive function (مثال نطاق الدالة العودية)"},{depth:2,id:"slide-24-big-idea",text:"Slide 24: big idea"},{depth:2,id:"slide-25-some-observations-بعض-الملاحظات",text:"Slide 25: some observations (بعض الملاحظات)"},{depth:2,id:"slide-26-iteration-vs-recursion-التكرار-مقابل-الاستدعاء-الذاتي",text:"Slide 26: iteration vs. recursion (التكرار مقابل الاستدعاء الذاتي)"},{depth:2,id:"slide-27-when-to-use-recursion-متى-تستخدم-الاستدعاء-الذاتي",text:"Slide 27: when to use recursion? (متى تستخدم الاستدعاء الذاتي؟)"},{depth:2,id:"slide-28-summary-of-the-original-slide-خلاصة-الشريحة-الأصلية",text:"Slide 28: summary of the original slide (خلاصة الشريحة الأصلية)"},{depth:2,id:"slide-29-source-notice-إشعار-المصدر",text:"Slide 29: source notice (إشعار المصدر)"}],d=`<h1><bdi>Recursion </bdi>(الاستدعاء الذاتي)</h1>
<p>المصدر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec15.pdf">الشرائح الأصلية، PDF</a>، و<a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec15_code.py">كود المحاضرة</a>.</p>
<p>إعداد الأصل: <strong>Ana Bell / MIT OpenCourseWare، معهد ماساتشوستس للتكنولوجيا</strong>، مقرر 6.100L، خريف 2022. هذه ترجمة وتكييف عربيان غير رسميين للاستخدام غير التجاري، ولا يعنيان اعتماد MIT. الترخيص: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>، باستثناء مواد الأطراف الثالثة المحددة في الأصل. أرقام الأقسام هي أرقام الشرائح، بما فيها الشرائح المتكررة التي توضّح خطوات العرض.</p>
<h2 id="slide-1-recursion-الاستدعاء-الذاتي"><bdi>Slide 1: <strong>recursion </bdi>(الاستدعاء الذاتي)</strong></h2>
<p>نزّل الشرائح وملفات <code>.py</code> للمتابعة. المحاضرة 15 من 6.100L — Ana Bell.</p>
<h2 id="slide-2-iterative-algorithms-الخوارزميات-التكرارية-حتى-الآن"><bdi>Slide 2: <strong>iterative algorithms </bdi>(الخوارزميات التكرارية)</strong> حتى الآن</h2>
<ul>
<li>تؤدي بُنى الحلقات، أي حلقات <code>while</code> و<code>for</code>، إلى <strong>iterative algorithms (خوارزميات تكرارية)</strong>.</li>
<li>يمكن تمثيل الحساب بمجموعة من <strong>state variables (متغيرات الحالة)</strong>، تتحدث وفق قواعد في كل دورة من الحلقة:
<ul>
<li>ما الذي يتغير كل مرة، وكيف؟</li>
<li>كيف أتتبع عدد مرات المرور بالحلقة؟</li>
<li>متى يمكنني التوقف؟</li>
<li>أين تكون النتيجة عندما أتوقف؟</li>
</ul>
</li>
</ul>
<h2 id="slide-3-multiplication-الضرب"><bdi>Slide 3: <strong>multiplication </bdi>(الضرب)</strong></h2>
<ul>
<li>ينفّذ المعامل <code>*</code> ذلك لنا.</li>
<li>أنشئ دالة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">mult</span>(<span class="hljs-params">a, b</span>):
    <span class="hljs-keyword">return</span> a*b
</code></pre>
<h2 id="slide-4-multiplication-فكر-باستخدام-التكرار">Slide 4: <strong>multiplication: فكّر باستخدام التكرار</strong></h2>
<ul>
<li>هل تستطيع جعل هذه العملية تكرارية؟</li>
<li>عرّف <code>a*b</code> بوصفه <code>a+a+a+a...</code>، عدد <code>b</code> من المرات.</li>
<li>اكتب دالة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">mult</span>(<span class="hljs-params">a, b</span>):
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> n <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(b):
        total += a
    <span class="hljs-keyword">return</span> total
</code></pre>
<h2 id="slide-5-multiplication-حل-تكراري-آخر">Slide 5: <strong>multiplication: حل تكراري آخر</strong></h2>
<ul>
<li>«اضرب <code>a * b</code>» يكافئ «اجمع <code>b</code> نسخ من <code>a</code>».</li>
<li>مثّل الحالة باستخدام:
<ul>
<li>رقم دورة <code>i</code> يبدأ من <code>b</code>: حدّثه وفق <code>i ← i-1</code> وتوقف عند الصفر.</li>
<li>القيمة الحالية للحساب <code>result</code> التي تبدأ من الصفر: حدّثها وفق <code>result ← result + a</code>.</li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>وصف المترجم للمخطط:</strong> على امتداد <code>a + a + a + a + … + a</code>، تشير الأسهم إلى تقدم الحساب. تكون قيم <code>result</code> بالتتابع <code>0</code> ثم <code>a</code> ثم <code>2a</code> ثم <code>3a</code> ثم <code>4a</code>، مع الانتقال إلى الحد التالي في كل دورة.</p>
</blockquote>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">mult_iter</span>(<span class="hljs-params">a, b</span>):
    result = <span class="hljs-number">0</span>
    <span class="hljs-keyword">while</span> b &gt; <span class="hljs-number">0</span>:
        result += a
        b -= <span class="hljs-number">1</span>
    <span class="hljs-keyword">return</span> result
</code></pre>
<h2 id="slide-6-multiplication-لاحظ-الأنماط-العودية">Slide 6: <strong>multiplication: لاحظ الأنماط العودية</strong></h2>
<ul>
<li>لاحظ أن لدينا مسألة نحلها مرات كثيرة.</li>
<li>إذا كان <code>a = 5</code> و<code>b = 4</code>، فإن <code>5*4</code> هي <code>5+5+5+5</code>.</li>
<li>فكّك المسألة الأصلية إلى شيء تعرفه وإلى المسألة نفسها مجددًا.</li>
<li>المسألة الأصلية تستخدم <code>*</code> بين عددين:
<ul>
<li><code>5*4</code> هي <code>5+5*3</code>.</li>
<li>لكن هذا يساوي <code>5+5+5*2</code>.</li>
<li>وهذا يساوي <code>5+5+5+5*1</code>.</li>
</ul>
</li>
</ul>
<h2 id="slide-7-multiplication-ابحث-عن-نسخ-أصغر-من-المسألة">Slide 7: <strong>multiplication: ابحث عن نسخ أصغر من المسألة</strong></h2>
<ul>
<li>لاحظ أن لدينا مسألة نحلها مرات كثيرة.</li>
<li>إذا كان <code>a = 5</code> و<code>b = 4</code>، فإن <code>5*4</code> هي <code>5+5+5+5</code>.</li>
<li>فكّك المسألة الأصلية إلى شيء تعرفه وإلى المسألة نفسها مجددًا.</li>
<li>المسألة الأصلية تستخدم <code>*</code> بين عددين:</li>
</ul>
<pre><code class="language-text">5*4
= 5+(    5*3    )
= 5+(5+( 5*2 ))
= 5+(5+(5+(5*1)))
</code></pre>
<h2 id="slide-8-multiplication-ابحث-عن-نسخ-أصغر-من-المسألة">Slide 8: <strong>multiplication: ابحث عن نسخ أصغر من المسألة</strong></h2>
<ul>
<li>لاحظ أن لدينا مسألة نحلها مرات كثيرة.</li>
<li>إذا كان <code>a = 5</code> و<code>b = 4</code>، فإن <code>5*4</code> هي <code>5+5+5+5</code>.</li>
<li>فكّك المسألة الأصلية إلى شيء تعرفه وإلى المسألة نفسها مجددًا.</li>
<li>المسألة الأصلية تستخدم <code>*</code> بين عددين:</li>
</ul>
<pre><code class="language-text">5*4
= 5+(    5*3    )
= 5+(5+( 5*2 ))
= 5+(5+(5+(5*1)))
</code></pre>
<h2 id="slide-9-multiplication-ابحث-عن-نسخ-أصغر-من-المسألة">Slide 9: <strong>multiplication: ابحث عن نسخ أصغر من المسألة</strong></h2>
<ul>
<li>لاحظ أن لدينا مسألة نحلها مرات كثيرة.</li>
<li>إذا كان <code>a = 5</code> و<code>b = 4</code>، فإن <code>5*4</code> هي <code>5+5+5+5</code>.</li>
<li>فكّك المسألة الأصلية إلى شيء تعرفه وإلى المسألة نفسها مجددًا.</li>
<li>المسألة الأصلية تستخدم <code>*</code> بين عددين:</li>
</ul>
<pre><code class="language-text">5*4
= 5+(    5*3    )
= 5+(5+( 5*2 ))
= 5+(5+(5+(5*1)))
</code></pre>
<h2 id="slide-10-multiplication-وصلنا-إلى-النهاية">Slide 10: <strong>multiplication: وصلنا إلى النهاية</strong></h2>
<ul>
<li>لاحظ أن لدينا مسألة نحلها مرات كثيرة.</li>
<li>إذا كان <code>a = 5</code> و<code>b = 4</code>، فإن <code>5*4</code> هي <code>5+5+5+5</code>.</li>
<li>فكّك المسألة الأصلية إلى شيء تعرفه وإلى المسألة نفسها مجددًا.</li>
<li>المسألة الأصلية تستخدم <code>*</code> بين عددين:</li>
</ul>
<pre><code class="language-text">5*4
= 5+(    5*3    )
= 5+(5+( 5*2 ))
= 5+(5+(5+(5*1)))
</code></pre>
<h2 id="slide-11-multiplication-أعد-بناء-النتيجة-صعودا">Slide 11: <strong>multiplication: أعد بناء النتيجة صعودًا</strong></h2>
<ul>
<li>لاحظ أن لدينا مسألة نحلها مرات كثيرة.</li>
<li>إذا كان <code>a = 5</code> و<code>b = 4</code>، فإن <code>5*4</code> هي <code>5+5+5+5</code>.</li>
<li>فكّك المسألة الأصلية إلى شيء تعرفه وإلى المسألة نفسها مجددًا.</li>
<li>المسألة الأصلية تستخدم <code>*</code> بين عددين:</li>
</ul>
<pre><code class="language-text">5*4
= 5+(    5*3    )
= 5+(5+( 5*2 ))
= 5+(5+(5+( 5 )))
</code></pre>
<h2 id="slide-12-multiplication-أعد-بناء-النتيجة-صعودا">Slide 12: <strong>multiplication: أعد بناء النتيجة صعودًا</strong></h2>
<ul>
<li>لاحظ أن لدينا مسألة نحلها مرات كثيرة.</li>
<li>إذا كان <code>a = 5</code> و<code>b = 4</code>، فإن <code>5*4</code> هي <code>5+5+5+5</code>.</li>
<li>فكّك المسألة الأصلية إلى شيء تعرفه وإلى المسألة نفسها مجددًا.</li>
<li>المسألة الأصلية تستخدم <code>*</code> بين عددين:</li>
</ul>
<pre><code class="language-text">5*4
= 5+(    5*3    )
= 5+(5+( 10    ))
= 5+(5+(5+( 5 )))
</code></pre>
<h2 id="slide-13-multiplication-أعد-بناء-النتيجة-صعودا">Slide 13: <strong>multiplication: أعد بناء النتيجة صعودًا</strong></h2>
<ul>
<li>لاحظ أن لدينا مسألة نحلها مرات كثيرة.</li>
<li>إذا كان <code>a = 5</code> و<code>b = 4</code>، فإن <code>5*4</code> هي <code>5+5+5+5</code>.</li>
<li>فكّك المسألة الأصلية إلى شيء تعرفه وإلى المسألة نفسها مجددًا.</li>
<li>المسألة الأصلية تستخدم <code>*</code> بين عددين:</li>
</ul>
<pre><code class="language-text">5*4
= 5+(    15     )
= 5+(5+( 10    ))
= 5+(5+(5+( 5 )))
</code></pre>
<h2 id="slide-14-multiplication-recursive-step-الخطوة-العودية-وbase-case-الحالة-الأساسية"><bdi>Slide 14: <strong>multiplication: <strong>recursive step (الخطوة العودية)</strong> و</strong>base case </bdi>(الحالة الأساسية)****</h2>
<ul>
<li><strong>Recursive step (الخطوة العودية)</strong>: قرر كيف تختزل المسألة إلى نسخة أبسط أو أصغر من المسألة نفسها، مع عمليات بسيطة إضافية.</li>
</ul>
<pre><code class="language-text">a*b = a + a + a + a + … + a
    = a + (a + a + a + … + a)
    = a + a * (b-1)
</code></pre>
<blockquote>
<p><strong>وصف المترجم للمخطط:</strong> القوس الأول يحدد <code>b</code> مرات من <code>a</code>، ثم يُفصل أول <code>a</code>، ليصبح تحت القوس الآخر <code>b-1</code> مرات. السهم الموسوم «الاختزال العودي» يصل هذا الجزء بالتعبير <code>a * (b-1)</code>.</p>
</blockquote>
<h2 id="slide-15-multiplication-الخطوة-العودية-والحالة-الأساسية">Slide 15: <strong>multiplication: الخطوة العودية والحالة الأساسية</strong></h2>
<ul>
<li>الخطوة العودية: قرر كيف تختزل المسألة إلى نسخة أبسط أو أصغر من المسألة نفسها، مع عمليات بسيطة إضافية.</li>
</ul>
<pre><code class="language-text">a*b = a + a + a + a + … + a
    = a + (a + a + a + … + a)
    = a + a * (b-1)
</code></pre>
<ul>
<li><strong>Base case (الحالة الأساسية)</strong>: استمر في اختزال المسألة حتى تصل إلى حالة بسيطة يمكن حلها مباشرة.</li>
<li>عندما <code>b=1</code>، يكون <code>a*b=a</code>.</li>
</ul>
<blockquote>
<p><strong>وصف المترجم للمخطط:</strong> يتكرر اختزال عدد الحدود من <code>b</code> إلى <code>b-1</code> الموضح في الشريحة السابقة، وتُضاف هنا قاعدة التوقف عند <code>b=1</code>.</p>
</blockquote>
<h2 id="slide-16-multiplication-recursive-code-الكود-العودي"><bdi>Slide 16: <strong>multiplication: <strong>recursive code </bdi>(الكود العودي)</strong></strong></h2>
<p>إحالة الشريحة: Python Tutor.</p>
<ul>
<li>الخطوة العودية: إذا كان <code>b != 1</code>، فإن <code>a*b = a + a*(b-1)</code>.</li>
<li>الحالة الأساسية: إذا كان <code>b = 1</code>، فإن <code>a*b = a</code>.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">mult_recur</span>(<span class="hljs-params">a, b</span>):
    <span class="hljs-keyword">if</span> b == <span class="hljs-number">1</span>:
        <span class="hljs-keyword">return</span> a
    <span class="hljs-keyword">else</span>:
        <span class="hljs-keyword">return</span> a + mult_recur(a, b-<span class="hljs-number">1</span>)
</code></pre>
<h2 id="slide-17-a-real-world-example-مثال-واقعي-استدعاء-دالة-واحد-فقط"><bdi>Slide 17: <strong>a real-world example </bdi>(مثال واقعي)</strong>: استدعاء دالة واحد فقط</h2>
<p>طالب يطلب إعادة التصحيح.</p>
<p>الطريقة التكرارية:</p>
<ul>
<li>يسأل الطالب الأستاذ، ثم <strong>TA (مساعد التدريس)</strong>، ثم <strong>LA (مساعد التعلّم)</strong>، ثم المصحّح، واحدًا تلو الآخر، حتى يعيد واحد أو أكثر تصحيح الامتحان أو أجزاء منه.</li>
<li>يمر الطالب على الجميع ويتتبع الدرجة الجديدة.</li>
</ul>
<blockquote>
<p><strong>وصف المترجم بدل الصور المستثناة:</strong> يظهر الطالب متصلًا بكل شخص على حدة؛ يرسل إلى كل منهم «إعادة التصحيح، من فضلك؟» ويستقبل «تفضل النتيجة». الطالب نفسه يدير التتابع ويجمع النتيجة، ولا يطلب هؤلاء الأشخاص من بعضهم تنفيذ المهمة.</p>
</blockquote>
<p>إشعار حقوق الصور في الأصل: صورة فتاة الميم © مصدر غير معروف؛ صورة المرأة © 2007 NBC Universal؛ Willy Wonka © 1971 Warner Bros. Entertainment Inc.؛ لقطة Bridesmaids © 2011 Universal Studios؛ لقطة Cocoon © 2011 Universal Studios. جميع الحقوق محفوظة. هذا المحتوى مستثنى من ترخيص المشاع الإبداعي؛ <a href="https://ocw.mit.edu/help/faq-fair-use/">معلومات الاستخدام العادل لدى OCW</a>. لم تُنقل أي من هذه الصور إلى الترجمة.</p>
<h2 id="slide-18-a-real-world-example-استدعاءات-دوال-كثيرة">Slide 18: <strong>a real-world example: استدعاءات دوال كثيرة</strong></h2>
<p>طالب يطلب إعادة التصحيح.</p>
<p>الطريقة العودية:</p>
<ol>
<li>طلب الطالب، أي استدعاء دالة لإعادة التصحيح:
<ul>
<li>يطلب من الأستاذ إعادة التصحيح.</li>
<li>يطلب الأستاذ من مساعد التدريس إعادة التصحيح.</li>
<li>يطلب مساعد التدريس من مساعد التعلّم إعادة التصحيح.</li>
<li>يطلب مساعد التعلّم من المصحّح إعادة التصحيح.</li>
</ul>
</li>
<li>تمرير النتائج، أي إن الدوال تُرجع النتائج إلى من استدعاها:
<ul>
<li>يخبر المصحّح مساعد التعلّم بالدرجة.</li>
<li>يخبر مساعد التعلّم مساعد التدريس بالدرجة.</li>
<li>يخبر مساعد التدريس الأستاذ بالدرجة.</li>
<li>يخبر الأستاذ الطالب بالدرجة.</li>
</ul>
</li>
</ol>
<blockquote>
<p><strong>وصف المترجم بدل الصور المستثناة:</strong> سلسلة الطلبات هي الطالب ← الأستاذ ← مساعد التدريس ← مساعد التعلّم ← المصحّح، ومعنى كل وصلة إلى المستوى التالي «إعادة التصحيح، من فضلك؟». تعود الإجابة «تفضل النتيجة» على الوصلات بالترتيب العكسي، حتى الطالب. الاتجاه المقصود للطلب هو من الطالب إلى المصحّح، وللنتيجة من المصحّح إلى الطالب.</p>
</blockquote>
<p>إشعار حقوق الصور في الأصل هو نفسه في الشريحة 17: فتاة الميم، وصورة المرأة © 2007 NBC Universal، وWilly Wonka © 1971 Warner Bros. Entertainment Inc.، ولقطتا Bridesmaids وCocoon © 2011 Universal Studios. جميع الحقوق محفوظة؛ الصور مستثناة من ترخيص المشاع الإبداعي ولم تُعَد هنا. <a href="https://ocw.mit.edu/help/faq-fair-use/">معلومات OCW</a>.</p>
<h2 id="slide-19-big-idea-الفكرة-الكبرى"><bdi>Slide 19: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<p>تنتظر استدعاءات الدوال «الأسبق» النتائج قبل أن تكتمل.</p>
<h2 id="slide-20-what-is-recursion-ما-الاستدعاء-الذاتي"><bdi>Slide 20: <strong>what is recursion? </bdi>(ما الاستدعاء الذاتي؟)</strong></h2>
<ul>
<li>خوارزميًا: طريقة لتصميم حلول للمسائل بأسلوب <strong>divide-and-conquer (قسّم وتغلّب)</strong> أو <strong>decrease-and-conquer (قلّص وتغلّب)</strong>.
<ul>
<li>اختزل المسألة إلى نسخ أبسط من نفسها، أو إلى مسألة يمكن حلها مباشرة.</li>
</ul>
</li>
<li>من ناحية الدلالة البرمجية: تقنية تستدعي فيها الدالة نفسها.
<ul>
<li>في البرمجة، الهدف <strong>ألّا يكون الاستدعاء الذاتي لا نهائيًا</strong>.</li>
<li>لا بد من حالة أساسية أو أكثر يسهل حلها مباشرة.</li>
<li>لا بد من حل المسألة نفسها على مدخل آخر، بغرض تبسيط المسألة ذات المدخل الأكبر، وانتهاءً بالحالة الأساسية.</li>
</ul>
</li>
</ul>
<h2 id="slide-21-you-try-it-جرب-بنفسك"><bdi>Slide 21: <strong>you try it </bdi>(جرّب بنفسك!)</strong></h2>
<p>أكمل الدالة التي تحسب <code>n</code> مرفوعًا إلى القوة <code>p</code>، أي <code>nᵖ</code>، للمتغيرين <code>n</code> و<code>p</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">power_recur</span>(<span class="hljs-params">n, p</span>):
    <span class="hljs-keyword">if</span> _______:
        <span class="hljs-keyword">return</span> ______
    <span class="hljs-keyword">elif</span> _______:
        <span class="hljs-keyword">return</span> ______
    <span class="hljs-keyword">else</span>:
        <span class="hljs-keyword">return</span> _________________
</code></pre>
<h2 id="slide-22-factorial-المضروب"><bdi>Slide 22: <strong>factorial </bdi>(المضروب)</strong></h2>
<pre><code class="language-text">n! = n*(n-1)*(n-2)*(n-3)* … * 1
</code></pre>
<ul>
<li>لأي <code>n</code> نعرف المضروب؟ عند <code>n=1</code>:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">if</span> n == <span class="hljs-number">1</span>:
    <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>
</code></pre>
<ul>
<li>كيف نختزل المسألة؟ أعد كتابتها باستخدام شيء أبسط للوصول إلى الحالة الأساسية: <code>n*(n-1)!</code>.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">else</span>:
    <span class="hljs-keyword">return</span> n*fact(n-<span class="hljs-number">1</span>)
</code></pre>
<h2 id="slide-23-scope-example-for-the-recursive-function-مثال-نطاق-الدالة-العودية"><bdi>Slide 23: <strong>scope example for the recursive function </bdi>(مثال نطاق الدالة العودية)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">fact</span>(<span class="hljs-params">n</span>):
    <span class="hljs-keyword">if</span> n == <span class="hljs-number">1</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>
    <span class="hljs-keyword">else</span>:
        <span class="hljs-keyword">return</span> n*fact(n-<span class="hljs-number">1</span>)

<span class="hljs-built_in">print</span>(fact(<span class="hljs-number">4</span>))
</code></pre>
<blockquote>
<p><strong>وصف المترجم للمخطط:</strong> في <strong>Global scope (النطاق العام)</strong>، يرتبط الاسم <code>fact</code> بالكود. تُنشأ نطاقات مستقلة: نطاق <code>fact</code> باستدعاء <code>n=4</code>، ثم <code>n=3</code>، ثم <code>n=2</code>، ثم <code>n=1</code>. لكل نطاق اسم <code>n</code> الخاص به وقيمته. يُرجع الأخير <code>1</code>، وهي الحالة الأساسية؛ ينتظر السابق <code>2*fact(1)</code> ثم يُرجع <code>2*1</code>، ويليه <code>3*fact(2)</code> ثم <code>3*2</code>، ويليه <code>4*fact(3)</code> ثم <code>4*6</code>. يعود التنفيذ إلى <code>print(fact(4))</code> فيصبح <code>print(24)</code>.</p>
</blockquote>
<h2 id="slide-24-big-idea">Slide 24: <strong>big idea</strong></h2>
<p>في الاستدعاء الذاتي، يكون كل استدعاء دالة منفصلًا تمامًا.</p>
<p>نطاقات وبيئات منفصلة، وأسماء متغيرات منفصلة. استقلال تام.</p>
<h2 id="slide-25-some-observations-بعض-الملاحظات"><bdi>Slide 25: <strong>some observations </bdi>(بعض الملاحظات)</strong></h2>
<p>إحالة الشريحة: Python Tutor للمضروب.</p>
<ul>
<li>يُنشئ كل استدعاء عودي للدالة نطاقه وبيئته الخاصة.</li>
<li>لا تتغير <strong>Bindings (ارتباطات المتغيرات)</strong> في نطاق بسبب الاستدعاء العودي للدالة نفسها.</li>
<li>تحجب قيم ارتباطات المتغيرات ارتباطاتها في <strong>frames (الإطارات الأخرى)</strong>.</li>
<li>يعود <strong>Control flow (تدفق التحكم)</strong> إلى النطاق السابق بمجرد أن يُرجع استدعاء الدالة قيمة.</li>
</ul>
<h2 id="slide-26-iteration-vs-recursion-التكرار-مقابل-الاستدعاء-الذاتي"><bdi>Slide 26: <strong>iteration vs. recursion </bdi>(التكرار مقابل الاستدعاء الذاتي)</strong></h2>
<p>التكرار:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">factorial_iter</span>(<span class="hljs-params">n</span>):
    prod = <span class="hljs-number">1</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">1</span>,n+<span class="hljs-number">1</span>):
        prod *= i
    <span class="hljs-keyword">return</span> prod
</code></pre>
<p>الاستدعاء الذاتي:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">fact_recur</span>(<span class="hljs-params">n</span>):
    <span class="hljs-keyword">if</span> n == <span class="hljs-number">1</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>
    <span class="hljs-keyword">else</span>:
        <span class="hljs-keyword">return</span> n*fact_recur(n-<span class="hljs-number">1</span>)
</code></pre>
<p>تعليق الشريحة على النسخة العودية: «هذه النسخة أقرب كثيرًا إلى <strong>Pythonic (أسلوب Python)</strong>!»</p>
<ul>
<li>قد يكون الاستدعاء الذاتي كفؤًا من منظور المبرمج.</li>
<li>قد لا يكون كفؤًا من منظور الحاسوب.</li>
</ul>
<h2 id="slide-27-when-to-use-recursion-متى-تستخدم-الاستدعاء-الذاتي"><bdi>Slide 27: <strong>when to use recursion? </bdi>(متى تستخدم الاستدعاء الذاتي؟)</strong></h2>
<p>رأينا حتى الآن كودًا بسيطًا جدًا.</p>
<ul>
<li>لم يحتج ضرب عددين إلى دالة عودية، ولم يحتج حتى إلى دالة تكرارية!</li>
<li>كان تنفيذ المضروب بالاستدعاء الذاتي أكثر بداهة بعض الشيء.
<ul>
<li>ترجمنا معادلة رياضية أخبرتنا بالبنية المطلوبة.</li>
</ul>
</li>
<li><strong>معظم</strong> المسائل لا تحتاج إلى الاستدعاء الذاتي لحلها.
<ul>
<li>إذا كان التكرار أكثر بداهة لك، فحلّها باستخدام الحلقات!</li>
</ul>
</li>
<li>تؤدي <strong>بعض</strong> المسائل إلى كود أبسط كثيرًا باستخدام الاستدعاء الذاتي:
<ul>
<li>البحث في نظام ملفات عن ملف محدد.</li>
<li>تقييم تعبيرات رياضية تستخدم الأقواس لتحديد ترتيب العمليات.</li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>وصف المترجم للمخطط:</strong> مجلد <code>Tom</code> يتفرع إلى <code>Data</code> و<code>Thesis</code> و<code>Notes.txt</code> و<code>Tools</code>. يحتوي <code>Data</code> على <code>One.txt</code> و<code>Two.txt</code>، ويحتوي <code>Tools</code> على <code>Format</code> و<code>Stats</code> و<code>Old</code>. يمكن تطبيق البحث نفسه على كل مجلد فرعي. ويوضح مخطط ترتيب العمليات الاختصار <code>PEMDAS</code>: <strong>Parentheses (الأقواس)</strong>، <strong>Exponents (الأسس)</strong>، <strong>Multiplication/Division (الضرب والقسمة)</strong>، ثم <strong>Addition/Subtraction (الجمع والطرح)</strong>.</p>
</blockquote>
<h2 id="slide-28-summary-of-the-original-slide-خلاصة-الشريحة-الأصلية"><bdi>Slide 28: <strong>summary of the original slide </bdi>(خلاصة الشريحة الأصلية)</strong></h2>
<ul>
<li>الاستدعاء الذاتي:
<ul>
<li>أسلوب برمجة.</li>
<li>طريقة للتقسيم والتغلّب.</li>
</ul>
</li>
<li>تستدعي الدالة نفسها.</li>
<li>تُفكك المسألة إلى حالة أساسية وخطوة عودية.</li>
<li>الحالة الأساسية:
<ul>
<li>شيء تعرفه.</li>
<li>ستصل إلى هذه الحالة في النهاية؛ وإلا فلديك استدعاء ذاتي لا نهائي.</li>
</ul>
</li>
<li>الخطوة العودية:
<ul>
<li>المسألة نفسها.</li>
<li>مختلفة قليلًا على نحو يؤدي في النهاية إلى الحالة الأساسية.</li>
</ul>
</li>
</ul>
<h2 id="slide-29-source-notice-إشعار-المصدر"><bdi>Slide 29: <strong>source notice </bdi>(إشعار المصدر)</strong></h2>
<p>MIT OpenCourseWare — <a href="https://ocw.mit.edu">https://ocw.mit.edu</a>. مقرر 6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python، خريف 2022. لمعلومات الاستشهاد بهذه المواد وشروط الاستخدام: <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a>.</p>
`,t={book:n,chapter:e,chapterTitle:l,slug:i,title:s,headings:o,html:d};export{n as book,e as chapter,l as chapterTitle,t as default,o as headings,d as html,i as slug,s as title};
