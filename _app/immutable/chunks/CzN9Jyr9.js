const n="mit-6100l",s="recitations",t="الجلسات التطبيقية",e="rec7",i="الجلسة التطبيقية 7: الاستثناءات والتأكيدات، والقواميس",o=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"related-lecture-المحاضرة-المرتبطة",text:"Related lecture (المحاضرة المرتبطة)"},{depth:2,id:"reminders-تذكيرات",text:"Reminders (تذكيرات)"},{depth:2,id:"exceptions-amp-assertions-المحاضرة-13-الاستثناءات-والتأكيدات",text:"Exceptions &amp; Assertions (المحاضرة 13: الاستثناءات والتأكيدات)"},{depth:3,id:"exception-handling-معالجة-الاستثناءات",text:"Exception Handling (معالجة الاستثناءات)"},{depth:2,id:"dictionaries-المحاضرة-14-القواميس",text:"Dictionaries (المحاضرة 14: القواميس)"}],a=`<h1><bdi><strong>Recitation 7 </bdi>(الجلسة التطبيقية 7)</strong></h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong><strong>Ana Bell (آنا بيل)</strong></strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_rec07_zip/">صفحة الجلسة الرسمية على OCW</a>.</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل عنوان في الملخّص الأصلي عنوان مستقل، وحُفظ ترتيب العناوين والمحاور والتذكيرات والأمثلة كما في الأصل. الشيفرة محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات. لم تُضمَّن صور.</p>
<p><strong>ملاحظة المترجم:</strong> المصدر ملف PDF. الأجزاء التي يعرضها المصدر صورًا لشيفرة مطبوع بنصوص تعليمية داخل الصورة، فنُقلت الشيفرة نفسها نصًّا في مواضعها، وذُكرت تعليقات الصورة عند كلّ موضع. وعوّضت علامات التنصيص المنحنية « “ ” » و« ‘ ’ » بعلامات ASCII حتى تعمل الشيفرة كما كُتبت، وأُبقيت الأخطاء الواردة في الأصل كما هي.</p>
<h2 id="related-lecture-المحاضرة-المرتبطة"><bdi>Related lecture </bdi>(المحاضرة المرتبطة)</h2>
<p>تُرافق هذه الجلسة التطبيقية <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-14-dictionaries/">المحاضرة 14: <strong>Dictionaries (القواميس)</strong></a>. ويعرض ملخّصها <strong>Exception Handling (معالجة الاستثناءات)</strong> <strong>Assertions (والتأكيدات)</strong> في المحاضرة 13، <strong>Dictionaries (ثم القواميس)</strong> في المحاضرة 14.</p>
<h2 id="reminders-تذكيرات"><bdi><strong>Reminders </bdi>(تذكيرات)</strong></h2>
<p>6.100L، الجلسة التطبيقية 7 — 28 أكتوبر 2022.</p>
<ul>
<li>مسابقة MQ7 الاثنين المقبل 10/31.</li>
<li>مجموعة المسائل PS3 مستحقّة الأربعاء المقبل 11/2.</li>
</ul>
<h2 id="exceptions-amp-assertions-المحاضرة-13-الاستثناءات-والتأكيدات"><bdi><strong>Exceptions &amp; Assertions </bdi>(المحاضرة 13: الاستثناءات والتأكيدات)</strong></h2>
<h3 id="exception-handling-معالجة-الاستثناءات"><bdi><strong>Exception Handling </bdi>(معالجة الاستثناءات)</strong></h3>
<p><strong>exceptions (تحدث الاستثناءات)</strong> عندما <strong>syntax (تكون الصياغة)</strong> صحيحة، لكنّ الشيفرة تؤدّي عملية غير مسموح بها. ويمكننا معالجتها بطرق عدّة، وفيما يلي بضع خيارات.</p>
<h4>1. <code>try</code>/<code>except</code></h4>
<ul>
<li>استعمل هذا لمعالجة استثناء، أي لمنع البرنامج من الانهيار.</li>
<li>إن لم تحدّد استثناءً بعينه، فإنّه يتعامل مع <strong>جميع</strong> الاستثناءات التي تقع في كتلة <code>try</code>.</li>
<li>إن حدّدت استثناءً بعينه، فإنّ بند <code>except</code> لا يتعامل إلا مع أخطاء ذلك النوع.</li>
<li>هذا اختياري، لكنّه يمكن أن يتضمّن رسالة بعد رمي الخطأ:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">except</span> ZeroDivisionError(<span class="hljs-string">&quot;Cannot divide by zero&quot;</span>)
</code></pre>
<p><strong>ملاحظة المترجم:</strong> في المصدر مثال على <code>try</code>/<code>except</code> مطبوع صورةً، وهذه شيفرته منقولًا نصًّا. وكانت على الصورة تعليقات بالأحمر: على بندي <code>except ValueError</code> و<code>except ZeroDivisionError</code> التعليق أنّهما «يُنفَّذان فقط إذا ظهر هذان الخطآن»، وعلى بند <code>except</code> المجرّد التعليق أنّه «لبقيّة الأخطاء».</p>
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
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;a+b = &quot;</span>, a+b)
<span class="hljs-keyword">except</span>:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Something went very wrong.&quot;</span>)
</code></pre>
<h4>2. <code>raise</code></h4>
<ul>
<li>يُستعمل عندما تريد حدوث استثناء.</li>
<li>مثلًا:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">raise</span> ValueError(<span class="hljs-string">&quot;string contained a character&quot;</span>)
</code></pre>
<p><strong>ملاحظة المترجم:</strong> في المصدر مثال على <code>raise</code> داخل دالة مطبوع صورةً، وهذه شيفرته منقولًا نصًّا. وكان على سطر <code>raise</code> تعليق بالأحمر يقول: «أوقف التنفيذ حالما تصادف محرفًا ليس رقمًا، برسالتنا التوضيحية الخاصة».</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">sum_digits</span>(<span class="hljs-params">s</span>):
    <span class="hljs-string">&quot;&quot;&quot; s is a non-empty string containing digits.
    Returns sum of all chars that are digits  &quot;&quot;&quot;</span>
    total = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> char <span class="hljs-keyword">in</span> s:
        <span class="hljs-keyword">try</span>:
            val = <span class="hljs-built_in">int</span>(char)
            total += val
        <span class="hljs-keyword">except</span>:
            <span class="hljs-keyword">raise</span> ValueError(<span class="hljs-string">&quot;string contained a character&quot;</span>)
    <span class="hljs-keyword">return</span> total
</code></pre>
<h4>3. <code>assert</code></h4>
<ul>
<li>تقنية برمجية دفاعية جيّدة، إذ يتوقّف التنفيذ عند عدم تحقّق الشرط المتوقَّع.</li>
<li>صيغتها:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">assert</span> &lt;Boolean condition&gt;
<span class="hljs-keyword">assert</span> &lt;Boolean condition&gt;, &lt;assertion message&gt;
</code></pre>
<h2 id="dictionaries-المحاضرة-14-القواميس"><bdi><strong>Dictionaries </bdi>(المحاضرة 14: القواميس)</strong></h2>
<ul>
<li>مثال على قاموس: <code>my_dict = {'key1': 'value1', 'key2': 2}</code></li>
<li><strong>dictionary (القاموس)</strong> بنية بيانات أخرى <strong>keys (تربط المفاتيح)</strong> <strong>values (بالقيم)</strong>.</li>
<li><strong>Keys (المفاتيح)</strong>:
<ul>
<li>يجب أن تكون غير <strong>immutable (قابلة للتغيير)</strong>.</li>
<li>يجب أن تكون فريدة.</li>
<li>الترتيب غير مضمون.</li>
<li><code>my_dict.keys()</code> — يُعيد كلّ مفاتيح القاموس.</li>
</ul>
</li>
<li><strong>Values (القيم)</strong>:
<ul>
<li>لا يلزم أن تكون غير قابلة للتغيير ولا فريدة.</li>
<li><code>my_dict['key1']</code> — يُعيد <code>'value1'</code>.</li>
<li><code>my_dict['key2']</code> — يُعيد 2.</li>
<li><code>my_dict.values()</code> — يُعيد كلّ قيم القاموس.</li>
</ul>
</li>
<li>المرور على قاموس يعني المرور على مفاتيحه.</li>
<li>استعمال الكلمة المفتاحية <code>in</code> لاختبار الانتماء بين المفاتيح.</li>
<li>افحص دائمًا بـ <code>in my_dict</code>، لا بـ <code>in my_dict.keys()</code>، لأسباب الكفاءة.</li>
<li><code>dict.items()</code> — يُعيد أزواج المفاتيح والقيم في القاموس.</li>
</ul>
`,l={book:n,chapter:s,chapterTitle:t,slug:e,title:i,headings:o,html:a};export{n as book,s as chapter,t as chapterTitle,l as default,o as headings,a as html,e as slug,i as title};
