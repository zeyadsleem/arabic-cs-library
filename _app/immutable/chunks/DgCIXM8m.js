const s="mit-6100l",n="lecture-13",a="المحاضرة 13: الاستثناءات (Exceptions) والتأكيدات (Assertions)",e="notes",l="المحاضرة 13: الاستثناءات والتأكيدات",t=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-exceptions-assertions-عنوان-المحاضرة",text:"Slide 1: exceptions, assertions (عنوان المحاضرة)"},{depth:2,id:"slide-2-section-title-exceptions-الاستثناءات",text:"Slide 2: section title: exceptions (الاستثناءات)"},{depth:2,id:"slide-3-unexpected-conditions-الحالات-غير-المتوقعة",text:"Slide 3: unexpected conditions (الحالات غير المتوقّعة)"},{depth:2,id:"slide-4-handling-exceptions-معالجة-الاستثناءات",text:"Slide 4: handling exceptions (معالجة الاستثناءات)"},{depth:2,id:"slide-5-example-with-code-you-might-have-already-seen-مثال-على-شيفرة-رأيتها-من-قبل",text:"Slide 5: example with code you might have already seen (مثال على شيفرة رأيتها من قبل)"},{depth:2,id:"slide-6-user-input-can-lead-to-exceptions-مدخلات-المستخدم-قد-تؤدي-إلى-استثناءات",text:"Slide 6: user input can lead to exceptions (مدخلات المستخدم قد تؤدّي إلى استثناءات)"},{depth:2,id:"slide-7-handling-specific-exceptions-معالجة-استثناءات-محددة",text:"Slide 7: handling specific exceptions (معالجة استثناءات محدّدة)"},{depth:2,id:"slide-8-other-blocks-associated-with-a-try-block-كتل-أخرى-مرتبطة-بكتلة-try",text:"Slide 8: other blocks associated with a try block (كتل أخرى مرتبطة بكتلة try)"},{depth:2,id:"slide-9-what-to-do-with-exceptions-ماذا-نفعل-بالاستثناءات",text:"Slide 9: what to do with exceptions? (ماذا نفعل بالاستثناءات؟)"},{depth:2,id:"slide-10-example-with-something-youve-already-seen-مثال-على-شيفرة-رأيتها-من-قبل",text:"Slide 10: example with something you’ve already seen (مثال على شيفرة رأيتها من قبل)"},{depth:2,id:"slide-11-you-try-it-جربها-بنفسك",text:"Slide 11: you try it (جربها بنفسك!)"},{depth:2,id:"slide-12-section-title-assertions-التأكيدات",text:"Slide 12: section title: assertions (التأكيدات)"},{depth:2,id:"slide-13-assertions-defensive-programming-tool-التأكيدات-أداة-برمجة-دفاعية",text:"Slide 13: assertions: defensive programming tool (التأكيدات: أداة برمجة دفاعية)"},{depth:2,id:"slide-14-example-with-something-youve-already-seen-مثال-على-شيفرة-رأيتها-من-قبل",text:"Slide 14: example with something you’ve already seen (مثال على شيفرة رأيتها من قبل)"},{depth:2,id:"slide-15-you-try-it-جربها-بنفسك",text:"Slide 15: you try it (جربها بنفسك!)"},{depth:2,id:"slide-16-another-example-مثال-آخر",text:"Slide 16: another example (مثال آخر)"},{depth:2,id:"slide-17-longer-example-of-exceptions-and-assertions-مثال-أطول-على-الاستثناءات-والتأكيدات",text:"Slide 17: longer example of exceptions and assertions (مثال أطول على الاستثناءات والتأكيدات)"},{depth:2,id:"slide-18-example-code-الشيفرة",text:"Slide 18: example code (الشيفرة)"},{depth:2,id:"slide-19-error-if-no-grade-for-a-student-خطأ-إذا-لم-تكن-هناك-درجات-لطالبة-أو-طالب",text:"Slide 19: error if no grade for a student (خطأ إذا لم تكن هناك درجات لطالبة أو طالب)"},{depth:2,id:"slide-20-option-1-flag-the-error-by-printing-a-message-الخيار-1-وسم-الخطأ-بطباعة-رسالة",text:"Slide 20: option 1: flag the error by printing a message (الخيار 1: وسم الخطأ بطباعة رسالة)"},{depth:2,id:"slide-21-option-2-change-the-policy-الخيار-2-تغيير-السياسة",text:"Slide 21: option 2: change the policy (الخيار 2: تغيير السياسة)"},{depth:2,id:"slide-22-option-3-halt-execution-if-assert-is-not-met-الخيار-3-إيقاف-التنفيذ-إذا-لم-تتحقق-التأكيد",text:"Slide 22: option 3: halt execution if assert is not met (الخيار 3: إيقاف التنفيذ إذا لم تتحقّق التأكيد)"},{depth:2,id:"slide-23-assertions-vs-exceptions-التأكيدات-مقابل-الاستثناءات",text:"Slide 23: assertions vs. exceptions (التأكيدات مقابل الاستثناءات)"},{depth:2,id:"slide-24-mit-opencourseware",text:"Slide 24: MIT OpenCourseWare"}],i=`<h1><bdi>Exceptions, assertions </bdi>(الاستثناءات والتأكيدات)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:</p>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة الرسمية على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-13-exceptions-assertions/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-13-exceptions-assertions/</a></li>
<li>الشرائح (ملف PDF): <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec13_pdf/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec13_pdf/</a> — والملف المباشر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec13.pdf">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec13.pdf</a></li>
<li>ملفات الشيفرة للتمرين: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec13_code_py/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec13_code_py/</a></li>
<li><strong>Transcript (النص الكامل)</strong> للمحاضرة على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec13/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec13/</a></li>
<li>رخصة CC BY-NC-SA 4.0: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">https://creativecommons.org/licenses/by-nc-sa/4.0/</a></li>
<li>شروط الاستخدام في MIT OCW: <a href="https://ocw.mit.edu/terms/">https://ocw.mit.edu/terms/</a></li>
</ul>
<p><strong>منهج الترجمة:</strong> عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (24 شريحة)، مع إبقاء الشيفرة و<strong>docstrings (سلاسل التوثيق)</strong> كما هي بالإنجليزية. المواضع التي يعرض فيها النص المستخرَج عمودين متجاورين (الشيفرة «قبل» والشيفرة «بعد») نُقلت إلى كتلتين منفصلتين. الأشكال والمخططات لم تُضمَّن.</p>
<h2 id="slide-1-exceptions-assertions-عنوان-المحاضرة"><bdi>Slide 1: <strong>exceptions, assertions </bdi>(عنوان المحاضرة)</strong></h2>
<ul>
<li>EXCEPTIONS, ASSERTIONS</li>
<li>(download slides and .py files to follow along)</li>
<li>6.100L Lecture 13 — Ana Bell</li>
</ul>
<h2 id="slide-2-section-title-exceptions-الاستثناءات"><bdi>Slide 2: <strong>section title: exceptions </bdi>(الاستثناءات)</strong></h2>
<p>شريحة عنوان للقسم الأول.</p>
<h2 id="slide-3-unexpected-conditions-الحالات-غير-المتوقعة"><bdi>Slide 3: <strong>unexpected conditions </bdi>(الحالات غير المتوقّعة)</strong></h2>
<ul>
<li>ماذا يحدث عندما يصطدم تنفيذ <strong>procedure (إجراء)</strong> بحالة غير متوقّعة؟</li>
<li>تحصل على <strong>exception (استثناء)</strong>… أي حالة لم تكن متوقّعة:</li>
</ul>
<pre><code class="language-python">test = [<span class="hljs-number">1</span>,<span class="hljs-number">7</span>,<span class="hljs-number">4</span>]
test[<span class="hljs-number">4</span>]
</code></pre>
<p>← <code>IndexError</code></p>
<pre><code class="language-python"><span class="hljs-built_in">int</span>(test)
</code></pre>
<p>← <code>TypeError</code></p>
<pre><code class="language-python">a
</code></pre>
<p>← <code>NameError</code></p>
<pre><code class="language-python"><span class="hljs-string">&#x27;a&#x27;</span>/<span class="hljs-number">4</span>
</code></pre>
<p>← <code>TypeError</code></p>
<ul>
<li>الحالات الأربع ناتجة عن:
<ul>
<li>محاولة الوصول إلى ما وراء حدود القائمة.</li>
<li>محاولة تحويل نوع غير مناسب.</li>
<li>الإشارة إلى متغيّر غير موجود.</li>
<li>الخلط بين أنواع البيانات دون <strong>coercion (تحويل)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-4-handling-exceptions-معالجة-الاستثناءات"><bdi>Slide 4: <strong>handling exceptions </bdi>(معالجة الاستثناءات)</strong></h2>
<ul>
<li>عادةً ما يؤدّي الاستثناء إلى حدوث خطأ وتوقّف التنفيذ.</li>
<li>يمكن لشيفرة Python أن توفّر <strong>handlers (معالجات)</strong> للاستثناءات:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">try</span>:
    <span class="hljs-comment"># do some potentially</span>
    <span class="hljs-comment"># problematic code</span>
<span class="hljs-keyword">except</span>:
    <span class="hljs-comment"># do something to</span>
    <span class="hljs-comment"># handle the problem</span>
</code></pre>
<p>وهو مقابل بنية <code>if/else</code> المعتادة:</p>
<pre><code class="language-python"><span class="hljs-keyword">if</span> &lt;<span class="hljs-built_in">all</span> potentially problematic code succeeds&gt;:
    <span class="hljs-comment"># great, all that code</span>
    <span class="hljs-comment"># just ran fine!</span>
<span class="hljs-keyword">else</span>:
    <span class="hljs-comment"># do something to</span>
    <span class="hljs-comment"># handle the problem</span>
</code></pre>
<ul>
<li>إذا نجحت كل التعابير داخل كتلة <code>try</code>:
<ul>
<li>يستمرّ التقييم بالشيفرة التي تأتي <strong>بعد</strong> كتلة <code>except</code>.</li>
</ul>
</li>
<li>الاستثناءات التي ترفعها أي <strong>statement (عبارة)</strong> في جسم <code>try</code> تتولّاها عبارة <code>except</code>:
<ul>
<li>يستمرّ التنفيذ بجسم عبارة <code>except</code>،</li>
<li>ثم تُنفَّذ التعابير الأخرى بعد تلك الكتلة من الشيفرة.</li>
</ul>
</li>
</ul>
<h2 id="slide-5-example-with-code-you-might-have-already-seen-مثال-على-شيفرة-رأيتها-من-قبل"><bdi>Slide 5: <strong>example with code you might have already seen </bdi>(مثال على شيفرة رأيتها من قبل)</strong></h2>
<ul>
<li>دالة تجمع <strong>digits (أرقام)</strong> في <strong>string (سلسلة)</strong>.</li>
<li>تُعرض الشيفرة مرّتين: أولًا كما رأيناها من قبل، ثم بعد إضافة الاستثناءات.</li>
</ul>
<p><strong>أولًا: الشيفرة كما رأيناها من قبل:</strong></p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_digits</span>(<span class="hljs-params">s</span>):
    <span class="hljs-string">&quot;&quot;&quot; s is a non-empty string
        containing digits.
        Returns sum of all chars that
        are digits &quot;&quot;&quot;</span>
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> char <span class="hljs-keyword">in</span> s:
        <span class="hljs-keyword">if</span> char <span class="hljs-keyword">in</span> <span class="hljs-string">&#x27;0123456789&#x27;</span>:
            val = <span class="hljs-built_in">int</span>(char)
            total += val
    <span class="hljs-keyword">return</span> total
</code></pre>
<p><strong>ثانيًا: الشيفرة مع الاستثناءات:</strong></p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_digits</span>(<span class="hljs-params">s</span>):
    <span class="hljs-string">&quot;&quot;&quot; s is a non-empty string
        containing digits.
        Returns sum of all chars that
        are digits &quot;&quot;&quot;</span>
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> char <span class="hljs-keyword">in</span> s:
        <span class="hljs-keyword">try</span>:
            val = <span class="hljs-built_in">int</span>(char)
            total += val
        <span class="hljs-keyword">except</span>:
            <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;can&#x27;t convert&quot;</span>, char)
    <span class="hljs-keyword">return</span> total
</code></pre>
<h2 id="slide-6-user-input-can-lead-to-exceptions-مدخلات-المستخدم-قد-تؤدي-إلى-استثناءات"><bdi>Slide 6: <strong>user input can lead to exceptions </bdi>(مدخلات المستخدم قد تؤدّي إلى استثناءات)</strong></h2>
<ul>
<li>قد يُدخل المستخدم حرفًا <code>:(</code> — أو قد يجعل <code>b</code> يساوي صفرًا <code>:(</code>:</li>
</ul>
<pre><code class="language-python">a = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Tell me one number:&quot;</span>))
b = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Tell me another number:&quot;</span>))
<span class="hljs-built_in">print</span>(a/b)
</code></pre>
<ul>
<li>الحل: استخدم <code>try/except</code> حول الشيفرة المُعطِّلة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">try</span>:
    a = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Tell me one number:&quot;</span>))
    b = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Tell me another number:&quot;</span>))
    <span class="hljs-built_in">print</span>(a/b)
<span class="hljs-keyword">except</span>:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Bug in user input.&quot;</span>)
</code></pre>
<h2 id="slide-7-handling-specific-exceptions-معالجة-استثناءات-محددة"><bdi>Slide 7: <strong>handling specific exceptions </bdi>(معالجة استثناءات محدّدة)</strong></h2>
<ul>
<li>اجعل لكل نوع من الاستثناءات عبارة <code>except</code> منفصلة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">try</span>:
    a = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Tell me one number: &quot;</span>))
    b = <span class="hljs-built_in">int</span>(<span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Tell me another number: &quot;</span>))
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;a/b = &quot;</span>, a/b)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;a+b = &quot;</span>, a+b)
<span class="hljs-keyword">except</span> ValueError:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Could not convert to a number.&quot;</span>)
<span class="hljs-keyword">except</span> ZeroDivisionError:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Can&#x27;t divide by zero&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;a/b = infinity&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;a+b =&quot;</span>, a+b)
<span class="hljs-keyword">except</span>:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Something went very wrong.&quot;</span>)
</code></pre>
<p>انتبه إلى أن <code>print(&quot;a+b =&quot;, a+b)</code> مكرّر مرّتين: مرّة داخل جسم معالج <code>ValueError</code> (لأن جمع <code>a+b</code> هو ما يمكن أن يفشل في التحويل)، ومرّة داخل جسم معالج <code>ZeroDivisionError</code> (لأن القسمة وحدها هي التي تفشل عند القسمة على صفر، بينما يظل الجمع صحيحًا).</p>
<h2 id="slide-8-other-blocks-associated-with-a-try-block-كتل-أخرى-مرتبطة-بكتلة-try"><bdi>Slide 8: <strong>other blocks associated with a try block </bdi>(كتل أخرى مرتبطة بكتلة <code>try</code>)</strong></h2>
<ul>
<li><code>else</code>:
<ul>
<li>يُنفَّذ جسمها عندما يكتمل تنفيذ جسم <code>try</code> المرتبط بها <strong>دون أي استثناء</strong>.</li>
</ul>
</li>
<li><code>finally</code>:
<ul>
<li>يُنفَّذ جسمها <strong>دائمًا</strong> بعد عبارات <code>try</code> و<code>else</code> و<code>except</code>، حتى لو رفعت هي نفسها خطأً آخر أو نفّذت <code>break</code> أو <code>continue</code> أو <code>return</code>.</li>
<li>مفيدة ل<strong>clean-up (شيفرة التنظيف)</strong> التي يجب أن تعمل مهما حدث شيء آخر (مثل إغلاق ملف).</li>
</ul>
</li>
<li>من المفيد أن تعرف أنها موجودة، لكننا لا نستخدمها فعليًا في هذه المادة.</li>
</ul>
<h2 id="slide-9-what-to-do-with-exceptions-ماذا-نفعل-بالاستثناءات"><bdi>Slide 9: <strong>what to do with exceptions? </bdi>(ماذا نفعل بالاستثناءات؟)</strong></h2>
<ul>
<li>ماذا نفعل عندما نواجه خطأً؟</li>
<li><strong>Fail silently (الفشل صامتًا)</strong>:
<ul>
<li>استبدل بقيم افتراضية أو تابع فقط.</li>
<li>فكرة سيّئة! المستخدم لا يحصل على أي تحذير.</li>
</ul>
</li>
<li><strong>Return an &quot;error&quot; value (إعادة قيمة خطأ)</strong>:
<ul>
<li>أي قيمة نختار؟</li>
<li>يُعقّب الشيفرة لأنها يجب أن تتحقّق من قيمة خاصة.</li>
</ul>
</li>
<li><strong>Stop execution, signal error condition (إيقاف التنفيذ والإشارة إلى حالة الخطأ)</strong>:
<ul>
<li>في Python: <strong>raise an exception (ارفع استثناءً)</strong>.</li>
</ul>
</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">raise</span> ValueError(<span class="hljs-string">&quot;something is wrong&quot;</span>)
</code></pre>
<h2 id="slide-10-example-with-something-youve-already-seen-مثال-على-شيفرة-رأيتها-من-قبل"><bdi>Slide 10: <strong>example with something you’ve already seen </bdi>(مثال على شيفرة رأيتها من قبل)</strong></h2>
<ul>
<li>دالة تجمع أرقامًا في سلسلة.</li>
<li>إيقاف التنفيذ يعني أن النتيجة السيّئة <strong>are not propagated (لا تنتشر)</strong>.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_digits</span>(<span class="hljs-params">s</span>):
    <span class="hljs-string">&quot;&quot;&quot; s is a non-empty string containing digits.
    Returns sum of all chars that are digits &quot;&quot;&quot;</span>
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> char <span class="hljs-keyword">in</span> s:
        <span class="hljs-keyword">try</span>:
            val = <span class="hljs-built_in">int</span>(char)
            total += val
        <span class="hljs-keyword">except</span>:
            <span class="hljs-keyword">raise</span> ValueError(<span class="hljs-string">&quot;string contained a character&quot;</span>)
    <span class="hljs-keyword">return</span> total
</code></pre>
<h2 id="slide-11-you-try-it-جربها-بنفسك"><bdi>Slide 11: <strong>you try it </bdi>(جربها بنفسك!)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">pairwise_div</span>(<span class="hljs-params">Lnum, Ldenom</span>):
    <span class="hljs-string">&quot;&quot;&quot; Lnum and Ldenom are non-empty lists of equal lengths containing numbers
    Returns a new list whose elements are the pairwise
    division of an element in Lnum by an element in Ldenom.
    Raise a ValueError if Ldenom contains 0. &quot;&quot;&quot;</span>
    <span class="hljs-comment"># your code here</span>

<span class="hljs-comment"># For example:</span>
L1 = [<span class="hljs-number">4</span>,<span class="hljs-number">5</span>,<span class="hljs-number">6</span>]
L2 = [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>]
<span class="hljs-comment"># print(pairwise_div(L1, L2))</span>

<span class="hljs-comment"># prints [4.0,2.5,2.0]</span>

L1 = [<span class="hljs-number">4</span>,<span class="hljs-number">5</span>,<span class="hljs-number">6</span>]
L2 = [<span class="hljs-number">1</span>,<span class="hljs-number">0</span>,<span class="hljs-number">3</span>]
<span class="hljs-comment"># print(pairwise_div(L1, L2))</span>

<span class="hljs-comment"># raises a ValueError</span>
</code></pre>
<h2 id="slide-12-section-title-assertions-التأكيدات"><bdi>Slide 12: <strong>section title: assertions </bdi>(التأكيدات)</strong></h2>
<p>شريحة عنوان للقسم الثاني.</p>
<h2 id="slide-13-assertions-defensive-programming-tool-التأكيدات-أداة-برمجة-دفاعية"><bdi>Slide 13: <strong>assertions: defensive programming tool </bdi>(التأكيدات: أداة برمجة دفاعية)</strong></h2>
<ul>
<li>نريد التأكّد من أن الافتراضات حول <strong>state of computation (حالة الحساب)</strong> كما هو متوقّع.</li>
<li>استخدم عبارة <code>assert</code> لترفع استثناء <code>AssertionError</code> إذا لم تتحقّق الافتراضات:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">assert</span> &lt;statement that should be true&gt;, <span class="hljs-string">&quot;message if not true&quot;</span>
</code></pre>
<ul>
<li>هذا مثال على برمجة دفاعية جيدة.</li>
<li>التأكيدات لا تسمح للمبرمج بالتحكّم في الاستجابة للحالات غير المتوقّعة.</li>
<li>تأكّد من أن التنفيذ يتوقّف كلما لم تتحقّق حالة متوقّعة.</li>
<li>تُستخدم عادةً للتحقّق من مداخل الدوال، لكن يمكن استخدامها في أي مكان.</li>
<li>يمكن استخدامها للتحقّق من مخرجات الدالة تفاديًا لانتشار قيم سيّئة.</li>
<li>يمكن أن تجعل تحديد <strong>bug (مصدر الخطأ)</strong> أسهل.</li>
</ul>
<h2 id="slide-14-example-with-something-youve-already-seen-مثال-على-شيفرة-رأيتها-من-قبل"><bdi>Slide 14: <strong>example with something you’ve already seen </bdi>(مثال على شيفرة رأيتها من قبل)</strong></h2>
<ul>
<li>دالة تجمع أرقامًا في سلسلة <strong>NON-EMPTY (غير فارغة)</strong>.</li>
<li>إيقاف التنفيذ يعني أن النتيجة السيّئة لا تنتشر.</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_digits</span>(<span class="hljs-params">s</span>):
    <span class="hljs-string">&quot;&quot;&quot; s is a non-empty string containing digits.
    Returns sum of all chars that are digits &quot;&quot;&quot;</span>
    <span class="hljs-keyword">assert</span> <span class="hljs-built_in">len</span>(s) != <span class="hljs-number">0</span>, <span class="hljs-string">&quot;s is empty&quot;</span>
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> char <span class="hljs-keyword">in</span> s:
        <span class="hljs-keyword">try</span>:
            val = <span class="hljs-built_in">int</span>(char)
            total += val
        <span class="hljs-keyword">except</span>:
            <span class="hljs-keyword">raise</span> ValueError(<span class="hljs-string">&quot;string contained a character&quot;</span>)
</code></pre>
<h2 id="slide-15-you-try-it-جربها-بنفسك"><bdi>Slide 15: <strong>you try it </bdi>(جربها بنفسك!)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">pairwise_div</span>(<span class="hljs-params">Lnum, Ldenom</span>):
    <span class="hljs-string">&quot;&quot;&quot; Lnum and Ldenom are non-empty lists of equal lengths
    containing numbers
    Returns a new list whose elements are the pairwise
    division of an element in Lnum by an element in Ldenom.
    Raise a ValueError if Ldenom contains 0. &quot;&quot;&quot;</span>
    <span class="hljs-comment"># add an assert line here</span>
</code></pre>
<h2 id="slide-16-another-example-مثال-آخر"><bdi>Slide 16: <strong>another example </bdi>(مثال آخر)</strong></h2>
<p>شريحة عنوان قصيرة تمهّد للمثال الطويل التالي. لم تُضمَّن صورتها.</p>
<h2 id="slide-17-longer-example-of-exceptions-and-assertions-مثال-أطول-على-الاستثناءات-والتأكيدات"><bdi>Slide 17: <strong>longer example of exceptions and assertions </bdi>(مثال أطول على الاستثناءات والتأكيدات)</strong></h2>
<ul>
<li>نفترض أننا أعطينا <strong>class list (قائمة فصل)</strong> لمادة دراسية: كل مُدخَل فيها قائمة من جزأين:
<ul>
<li>قائمة من الاسم الأول واسم العائلة لطالبة أو طالب.</li>
<li>قائمة من درجات الواجبات.</li>
</ul>
</li>
<li>سننشئ قائمة فصل جديدة، يُضاف فيها <strong>average (المتوسّط)</strong> في النهاية.</li>
</ul>
<p>الشيفرة التي ستُعالَج:</p>
<pre><code class="language-python">test_grades = [[[<span class="hljs-string">&#x27;peter&#x27;</span>, <span class="hljs-string">&#x27;parker&#x27;</span>], [<span class="hljs-number">80.0</span>, <span class="hljs-number">70.0</span>, <span class="hljs-number">85.0</span>]],
               [[<span class="hljs-string">&#x27;bruce&#x27;</span>, <span class="hljs-string">&#x27;wayne&#x27;</span>], [<span class="hljs-number">100.0</span>, <span class="hljs-number">80.0</span>, <span class="hljs-number">74.0</span>]]]
</code></pre>
<p>والنتيجة المطلوبة:</p>
<pre><code class="language-python">[[<span class="hljs-string">&#x27;peter&#x27;</span>, <span class="hljs-string">&#x27;parker&#x27;</span>], [<span class="hljs-number">80.0</span>, <span class="hljs-number">70.0</span>, <span class="hljs-number">85.0</span>], <span class="hljs-number">78.33333</span>],
[[<span class="hljs-string">&#x27;bruce&#x27;</span>, <span class="hljs-string">&#x27;wayne&#x27;</span>], [<span class="hljs-number">100.0</span>, <span class="hljs-number">80.0</span>, <span class="hljs-number">74.0</span>], <span class="hljs-number">84.666667</span>]
</code></pre>
<h2 id="slide-18-example-code-الشيفرة"><bdi>Slide 18: <strong>example code </bdi>(الشيفرة)</strong></h2>
<pre><code class="language-python">test_grades = [[[<span class="hljs-string">&#x27;peter&#x27;</span>, <span class="hljs-string">&#x27;parker&#x27;</span>], [<span class="hljs-number">80.0</span>, <span class="hljs-number">70.0</span>, <span class="hljs-number">85.0</span>]],
               [[<span class="hljs-string">&#x27;bruce&#x27;</span>, <span class="hljs-string">&#x27;wayne&#x27;</span>], [<span class="hljs-number">100.0</span>, <span class="hljs-number">80.0</span>, <span class="hljs-number">74.0</span>]]]

<span class="hljs-keyword">def</span> <span class="hljs-title function_">get_stats</span>(<span class="hljs-params">class_list</span>):
    new_stats = []
    <span class="hljs-keyword">for</span> stu <span class="hljs-keyword">in</span> class_list:
        new_stats.append([stu[<span class="hljs-number">0</span>], stu[<span class="hljs-number">1</span>], avg(stu[<span class="hljs-number">1</span>])])
    <span class="hljs-keyword">return</span> new_stats

<span class="hljs-keyword">def</span> <span class="hljs-title function_">avg</span>(<span class="hljs-params">grades</span>):
    <span class="hljs-keyword">return</span> <span class="hljs-built_in">sum</span>(grades)/<span class="hljs-built_in">len</span>(grades)
</code></pre>
<h2 id="slide-19-error-if-no-grade-for-a-student-خطأ-إذا-لم-تكن-هناك-درجات-لطالبة-أو-طالب"><bdi>Slide 19: <strong>error if no grade for a student </bdi>(خطأ إذا لم تكن هناك درجات لطالبة أو طالب)</strong></h2>
<ul>
<li>إذا كان أحد الطلبة (أو أكثر) لا يملك أي درجات، نحصل على خطأ:</li>
</ul>
<pre><code class="language-python">test_grades = [[[<span class="hljs-string">&#x27;peter&#x27;</span>, <span class="hljs-string">&#x27;parker&#x27;</span>], [<span class="hljs-number">10.0</span>,<span class="hljs-number">55.0</span>,<span class="hljs-number">85.0</span>]],
               [[<span class="hljs-string">&#x27;bruce&#x27;</span>, <span class="hljs-string">&#x27;wayne&#x27;</span>], [<span class="hljs-number">10.0</span>,<span class="hljs-number">80.0</span>,<span class="hljs-number">75.0</span>]],
               [[<span class="hljs-string">&#x27;captain&#x27;</span>, <span class="hljs-string">&#x27;america&#x27;</span>], [<span class="hljs-number">80.0</span>,<span class="hljs-number">10.0</span>,<span class="hljs-number">96.0</span>]],
               [[<span class="hljs-string">&#x27;deadpool&#x27;</span>], []]]
</code></pre>
<ul>
<li>نحصل على <code>ZeroDivisionError: float division by zero</code>، لأننا نحاول تنفيذ <code>return sum(grades)/len(grades)</code> والمقام يساوي صفرًا.</li>
</ul>
<h2 id="slide-20-option-1-flag-the-error-by-printing-a-message-الخيار-1-وسم-الخطأ-بطباعة-رسالة"><bdi>Slide 20: <strong>option 1: flag the error by printing a message </bdi>(الخيار 1: وسم الخطأ بطباعة رسالة)</strong></h2>
<ul>
<li>نقرّر أن نُشعر بأن شيئًا ما حدث خطأ <strong>msg (برسالة)</strong>:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">avg</span>(<span class="hljs-params">grades</span>):
    <span class="hljs-keyword">try</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-built_in">sum</span>(grades)/<span class="hljs-built_in">len</span>(grades)
    <span class="hljs-keyword">except</span> ZeroDivisionError:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;warning: no grades data&#x27;</span>)
</code></pre>
<ul>
<li>التشغيل على بيانات الاختبار نفسها يُعطي:</li>
</ul>
<pre><code class="language-text">warning: no grades data
[[&#x27;peter&#x27;, &#x27;parker&#x27;], [10.0, 55.0, 85.0], 50.0],
[[&#x27;bruce&#x27;, &#x27;wayne&#x27;], [10.0, 80.0, 75.0], 55.0],
[[&#x27;captain&#x27;, &#x27;america&#x27;], [80.0, 10.0, 96.0], 62.0],
[[&#x27;deadpool&#x27;], [], None]]
</code></pre>
<p>لاحظ أن الخانة الأخيرة صارت <code>None</code>: لأن الدالة <code>avg</code> لا تحتوي على <code>return</code> في حالة الاستثناء، وإلا فإنها تعيد <code>None</code> تلقائيًا.</p>
<h2 id="slide-21-option-2-change-the-policy-الخيار-2-تغيير-السياسة"><bdi>Slide 21: <strong>option 2: change the policy </bdi>(الخيار 2: تغيير السياسة)</strong></h2>
<ul>
<li>نقرّر أن من لا توجد له درجات يحصل على صفر:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">avg</span>(<span class="hljs-params">grades</span>):
    <span class="hljs-keyword">try</span>:
        <span class="hljs-keyword">return</span> <span class="hljs-built_in">sum</span>(grades)/<span class="hljs-built_in">len</span>(grades)
    <span class="hljs-keyword">except</span> ZeroDivisionError:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;warning: no grades data&#x27;</span>)
        <span class="hljs-keyword">return</span> <span class="hljs-number">0.0</span>
</code></pre>
<ul>
<li>التشغيل على بيانات الاختبار نفسها يُعطي:</li>
</ul>
<pre><code class="language-text">warning: no grades data
[[&#x27;peter&#x27;, &#x27;parker&#x27;], [10.0, 55.0, 85.0], 50.0],
[[&#x27;bruce&#x27;, &#x27;wayne&#x27;], [10.0, 80.0, 75.0], 55.0],
[[&#x27;captain&#x27;, &#x27;america&#x27;], [80.0, 10.0, 96.0], 62],
[[&#x27;deadpool&#x27;], [], 0.0]]
</code></pre>
<p><strong>ملاحظة المترجم:</strong> في النص الأصلي للشرائح ظهر <code>62</code> في العمود الثالث بينما ظهر <code>62.0</code> في الشريحة السابقة؛ والقيمتان متساويتان عدديًا، والفرق في طريقة العرض لا في المعنى.</p>
<h2 id="slide-22-option-3-halt-execution-if-assert-is-not-met-الخيار-3-إيقاف-التنفيذ-إذا-لم-تتحقق-التأكيد"><bdi>Slide 22: <strong>option 3: halt execution if assert is not met </bdi>(الخيار 3: إيقاف التنفيذ إذا لم تتحقّق التأكيد)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">avg</span>(<span class="hljs-params">grades</span>):
    <span class="hljs-keyword">assert</span> <span class="hljs-built_in">len</span>(grades) != <span class="hljs-number">0</span>, <span class="hljs-string">&#x27;no grades data&#x27;</span>
    <span class="hljs-keyword">return</span> <span class="hljs-built_in">sum</span>(grades)/<span class="hljs-built_in">len</span>(grades)
</code></pre>
<ul>
<li>يرفع <code>AssertionError</code> إذا أعطي قائمة فارغة، ويطبع نص الرسالة، ويوقف التنفيذ.</li>
<li>وفي غير هذه الحالة يعمل كالمعتاد.</li>
</ul>
<h2 id="slide-23-assertions-vs-exceptions-التأكيدات-مقابل-الاستثناءات"><bdi>Slide 23: <strong>assertions vs. exceptions </bdi>(التأكيدات مقابل الاستثناءات)</strong></h2>
<ul>
<li>الهدف هو اكتشاف <strong>bugs (الأخطاء)</strong> بمجرّد ظهورها، وجعل موضع حدوثها واضحًا.</li>
<li><strong>Exceptions (الاستثناءات)</strong> توفّر وسيلة لمعالجة المدخلات غير المتوقّعة:
<ul>
<li>استخدمها حين لا تحتاج إلى إيقاف تنفيذ البرنامج.</li>
<li>ارفع استثناءً إذا زوّد المستخدم ببيانات إدخال سيّئة.</li>
</ul>
</li>
<li><strong>Assertions (التأكيدات)</strong>:
<ul>
<li>تفرض شروطًا على <strong>contract (عقد)</strong> بين المبرمج والمستخدم.</li>
<li>مُكمّل للاختبار.</li>
<li>للتحقّق من أنواع الوسائط أو القيم.</li>
<li>للتحقّق من تحقّق <strong>invariants (ثوابت)</strong> بنى البيانات.</li>
<li>للتحقّق من قيود قيم الإرجاع.</li>
<li>للتحقّق من مخالفة قيود الإجراء (مثل: لا تكرارات في قائمة).</li>
</ul>
</li>
</ul>
<h2 id="slide-24-mit-opencourseware">Slide 24: <strong>MIT OpenCourseWare</strong></h2>
<p>شريحة الختام: شعار MIT OpenCourseWare مع الروابط الرسمية:</p>
<ul>
<li><a href="https://ocw.mit.edu">https://ocw.mit.edu</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022</li>
<li>للاستفسار عن كيفية الاستشهاد بهذه المواد أو عن شروط الاستخدام، زر <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a></li>
</ul>
`,o={book:s,chapter:n,chapterTitle:a,slug:e,title:l,headings:t,html:i};export{s as book,n as chapter,a as chapterTitle,o as default,t as headings,i as html,e as slug,l as title};
