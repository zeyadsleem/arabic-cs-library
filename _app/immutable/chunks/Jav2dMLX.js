const s="mit-6100l",n="lecture-14",a="المحاضرة 14: القواميس (Dictionaries)",t="notes",l="المحاضرة 14: القواميس (Dictionaries)",e=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-dictionaries-عنوان-المحاضرة",text:"Slide 1: dictionaries (عنوان المحاضرة)"},{depth:2,id:"slide-2-how-to-store-student-info-كيف-نخزن-معلومات-الطلبة",text:"Slide 2: how to store student info (كيف نخزّن معلومات الطلبة؟)"},{depth:2,id:"slide-3-how-to-access-student-info-كيف-نصل-إلى-معلومات-الطلبة",text:"Slide 3: how to access student info (كيف نصل إلى معلومات الطلبة؟)"},{depth:2,id:"slide-4-how-to-store-and-access-student-info-كيف-نخزن-معلومات-الطلبة-ونصل-إليها",text:"Slide 4: how to store and access student info (كيف نخزّن معلومات الطلبة ونصل إليها؟)"},{depth:2,id:"slide-5-a-better-and-cleaner-way-a-dictionary-طريقة-أفضل-وأنظف-قاموس",text:"Slide 5: a better and cleaner way – a dictionary (طريقة أفضل وأنظف — قاموس)"},{depth:2,id:"slide-6-big-idea-الفكرة-الكبرى",text:"Slide 6: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-7-a-python-dictionary-قاموس-في-python",text:"Slide 7: a python dictionary (قاموس في Python)"},{depth:2,id:"slide-8-dictionary-lookup-البحث-في-القاموس",text:"Slide 8: dictionary lookup (البحث في القاموس)"},{depth:2,id:"slide-9-you-try-it-جربها-بنفسك",text:"Slide 9: you try it (جربها بنفسك!)"},{depth:2,id:"slide-10-big-idea-الفكرة-الكبرى",text:"Slide 10: big idea (الفكرة الكبرى)"},{depth:2,id:"slide-11-dictionary-operations-add-change-and-delete-الإضافة-والتغيير-والحذف",text:"Slide 11: dictionary operations: add, change and delete (الإضافة والتغيير والحذف)"},{depth:2,id:"slide-12-dictionary-operations-checking-whether-a-key-exists-الاختبار-عن-وجود-مفتاح",text:"Slide 12: dictionary operations: checking whether a key exists (الاختبار عن وجود مفتاح)"},{depth:2,id:"slide-13-you-try-it-جربها-بنفسك",text:"Slide 13: you try it (جربها بنفسك!)"},{depth:2,id:"slide-14-dictionary-operations-iterating-over-the-dictionary-المرور-على-القاموس",text:"Slide 14: dictionary operations: iterating over the dictionary (المرور على القاموس)"},{depth:2,id:"slide-15-dictionary-operations-iterating-over-the-entries-المرور-على-المدخلات-المفاتيح-والقيم-معا",text:"Slide 15: dictionary operations: iterating over the entries (المرور على المُدخَلات، المفاتيح والقيم معًا)"},{depth:2,id:"slide-16-you-try-it-جربها-بنفسك",text:"Slide 16: you try it (جربها بنفسك!)"},{depth:2,id:"slide-17-dictionary-keys-amp-values-مفاتيح-القاموس-وقيمه",text:"Slide 17: dictionary keys &amp; values (مفاتيح القاموس وقيمه)"},{depth:2,id:"slide-18-why-immutablehashable-keys-لماذا-المفاتيح-غير-القابلة-للتغييرالقابلة-للتجزئة",text:"Slide 18: why immutable/hashable keys? (لماذا المفاتيح غير القابلة للتغيير/القابلة للتجزئة؟)"},{depth:2,id:"slide-19-hash-function-دالة-التجزئة",text:"Slide 19: hash function (دالة التجزئة)"},{depth:2,id:"slide-20-hash-function-changing-the-name-تغيير-الاسم",text:"Slide 20: hash function: changing the name (تغيير الاسم)"},{depth:2,id:"slide-21-a-python-dictionary-for-student-grades-قاموس-python-لدرجات-الطلبة",text:"Slide 21: a python dictionary for student grades (قاموس Python لدرجات الطلبة)"},{depth:2,id:"slide-22-a-python-dictionary-for-student-grades-كل-مدخل-يربط-مفتاحا-بقيمة",text:"Slide 22: a Python dictionary for student grades (كل مُدخَل يربط مفتاحًا بقيمة)"},{depth:2,id:"slide-23-a-python-dictionary-for-student-grades-قيم-grades-هي-قواميس",text:"Slide 23: a Python dictionary for student grades (قيم grades هي قواميس)"},{depth:2,id:"slide-24-a-python-dictionary-for-student-grades-الوصول-عبر-مستويات-متعددة",text:"Slide 24: a Python dictionary for student grades (الوصول عبر مستويات متعدّدة)"},{depth:2,id:"slide-25-you-try-it-جربها-بنفسك",text:"Slide 25: you try it (جربها بنفسك!)"},{depth:2,id:"slide-26-list-vs-dict-قائمة-مقابل-قاموس",text:"Slide 26: list vs dict (قائمة مقابل قاموس)"},{depth:2,id:"slide-27-example-find-most-common-words-in-a-songs-lyrics-مثال-إيجاد-الكلمات-الأكثر-تكرارا-في-كلمات-أغنية",text:"Slide 27: example: find most common words in a song’s lyrics (مثال: إيجاد الكلمات الأكثر تكرارًا في كلمات أغنية)"},{depth:2,id:"slide-28-creating-a-dictionary-إنشاء-قاموس",text:"Slide 28: creating a dictionary (إنشاء قاموس)"},{depth:2,id:"slide-29-using-the-dictionary-استخدام-القاموس",text:"Slide 29: using the dictionary (استخدام القاموس)"},{depth:2,id:"slide-30-finding-words-with-frequency-greater-than-x1",text:"Slide 30: finding words with frequency greater than x=1"},{depth:2,id:"slide-31-finding-words-with-frequency-greater-than-x1",text:"Slide 31: finding words with frequency greater than x=1"},{depth:2,id:"slide-32-finding-words-with-frequency-greater-than-x1",text:"Slide 32: finding words with frequency greater than x=1"},{depth:2,id:"slide-33-finding-words-with-frequency-greater-than-x1",text:"Slide 33: finding words with frequency greater than x=1"},{depth:2,id:"slide-34-finding-words-with-frequency-greater-than-x1",text:"Slide 34: finding words with frequency greater than x=1"},{depth:2,id:"slide-35-finding-words-with-frequency-greater-than-x1",text:"Slide 35: finding words with frequency greater than x=1"},{depth:2,id:"slide-36-finding-words-with-frequency-greater-than-x1",text:"Slide 36: finding words with frequency greater than x=1"},{depth:2,id:"slide-37-leveraging-dict-properties-الاستفادة-من-خواص-القاموس",text:"Slide 37: leveraging dict properties (الاستفادة من خواص القاموس)"},{depth:2,id:"slide-38-some-observations-بعض-الملاحظات",text:"Slide 38: some observations (بعض الملاحظات)"},{depth:2,id:"slide-39-summary-الخلاصة",text:"Slide 39: summary (الخلاصة)"},{depth:2,id:"slide-40-mit-opencourseware",text:"Slide 40: MIT OpenCourseWare"}],i=`<h1><bdi>Dictionaries </bdi>(القواميس)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>هذه ترجمة عربية لمادة مقرّرة من MIT OpenCourseWare:</p>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة الرسمية على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-14-dictionaries/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-14-dictionaries/</a></li>
<li>الشرائح (ملف PDF): <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14_pdf/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14_pdf/</a> — والملف المباشر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec14.pdf">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec14.pdf</a></li>
<li>ملفات الشيفرة للتمرين: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14_code_py/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14_code_py/</a></li>
<li><strong>Transcript (النص الكامل)</strong> للمحاضرة على OCW: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14/">https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec14/</a></li>
<li>رخصة CC BY-NC-SA 4.0: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">https://creativecommons.org/licenses/by-nc-sa/4.0/</a></li>
<li>شروط الاستخدام في MIT OCW: <a href="https://ocw.mit.edu/terms/">https://ocw.mit.edu/terms/</a></li>
</ul>
<p><strong>منهج الترجمة:</strong> عنوان واحد وترجمة عربية لكل شريحة من شرائح الملف الأصلي (40 شريحة). المواضع التي يعرض فيها النص المستخرَج عمودين متجاورين (القائمة والقاموس) نُقلت إلى جداول. شرائح مخططات الذاكرة (memory block) نُقلت إلى جداول، وعمودا «المفتاح» و«القيمة» في جدول المقارنة أُعيد إقرانهما وفق ترتيب الشرائح. الأشكال لم تُضمَّن.</p>
<h2 id="slide-1-dictionaries-عنوان-المحاضرة"><bdi>Slide 1: <strong>dictionaries </bdi>(عنوان المحاضرة)</strong></h2>
<ul>
<li>DICTIONARIES</li>
<li>(download slides and .py files to follow along)</li>
<li>6.100L Lecture 14 — Ana Bell</li>
</ul>
<h2 id="slide-2-how-to-store-student-info-كيف-نخزن-معلومات-الطلبة"><bdi>Slide 2: <strong>how to store student info </bdi>(كيف نخزّن معلومات الطلبة؟)</strong></h2>
<ul>
<li>لنفترض أننا نريد تخزين معلومات درجات مجموعة من الطلبة واستخدامها.</li>
<li>يمكننا التخزين باستخدام <strong>قوائم منفصلة لكل نوع من المعلومات</strong>:</li>
</ul>
<pre><code class="language-python">names = [<span class="hljs-string">&#x27;Ana&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>, <span class="hljs-string">&#x27;Matt&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>]
grades = [<span class="hljs-string">&#x27;A+&#x27;</span> , <span class="hljs-string">&#x27;B&#x27;</span> , <span class="hljs-string">&#x27;A&#x27;</span> , <span class="hljs-string">&#x27;A&#x27;</span> ]
microquizzes = ...
psets = ...
</code></pre>
<ul>
<li>تُخزَّن المعلومات موزّعة على قوائم عند <strong>index (المؤشر)</strong> نفسه**، وكل مؤشر يشير إلى معلومات شخص مختلف.</li>
<li>الوصول إلى المعلومات غير مباشر: تجد الموضع في القوائم المقابل للشخص، ثم تستخرج.</li>
</ul>
<h2 id="slide-3-how-to-access-student-info-كيف-نصل-إلى-معلومات-الطلبة"><bdi>Slide 3: <strong>how to access student info </bdi>(كيف نصل إلى معلومات الطلبة؟)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">get_grade</span>(<span class="hljs-params">student, name_list, grade_list</span>):
    i = name_list.index(student)
    grade = grade_list[i]
    <span class="hljs-keyword">return</span> (student, grade)
</code></pre>
<ul>
<li>تصبح الشيفرة فوضوية إذا كان لدينا الكثير من المعلومات المختلفة التي يجب تتبّعها، مثل: قائمة منفصلة لدرجات الاختبارات المصغّرة (microquiz)، وقائمة لدرجات الواجبات (pset)، وهكذا.</li>
<li>يجب صيانة قوائم كثيرة وتمريرها كوسائط.</li>
<li>يجب دائمًا الفهرسة باستخدام أعداد صحيحة.</li>
<li>يجب تذكّر تغيير عدّة قوائم عند إضافة معلومات أو تحديثها.</li>
</ul>
<h2 id="slide-4-how-to-store-and-access-student-info-كيف-نخزن-معلومات-الطلبة-ونصل-إليها"><bdi>Slide 4: <strong>how to store and access student info </bdi>(كيف نخزّن معلومات الطلبة ونصل إليها؟)</strong></h2>
<ul>
<li>البديل هو استخدام <strong>قائمة من القوائم</strong>:</li>
</ul>
<pre><code class="language-python">eric = [<span class="hljs-string">&#x27;eric&#x27;</span>, [<span class="hljs-string">&#x27;ps&#x27;</span>, [<span class="hljs-number">8</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>]], [<span class="hljs-string">&#x27;mq&#x27;</span>, [<span class="hljs-number">6</span>, <span class="hljs-number">7</span>]]]
ana = [<span class="hljs-string">&#x27;ana&#x27;</span>, [<span class="hljs-string">&#x27;ps&#x27;</span>, [<span class="hljs-number">10</span>, <span class="hljs-number">10</span>, <span class="hljs-number">10</span>]], [<span class="hljs-string">&#x27;mq&#x27;</span>, [<span class="hljs-number">9</span>, <span class="hljs-number">10</span>]]]
john = [<span class="hljs-string">&#x27;john&#x27;</span>, [<span class="hljs-string">&#x27;ps&#x27;</span>, [<span class="hljs-number">7</span>, <span class="hljs-number">6</span>, <span class="hljs-number">5</span>]], [<span class="hljs-string">&#x27;mq&#x27;</span>, [<span class="hljs-number">8</span>, <span class="hljs-number">5</span>]]]
grades = [eric, ana, john]
</code></pre>
<ul>
<li>عندئذ يمكننا الوصول بالبحث في القوائم، لكن الشيفرة تبقى فوضوية:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">get_grades</span>(<span class="hljs-params">who, what, data</span>):
    <span class="hljs-keyword">for</span> stud <span class="hljs-keyword">in</span> data:
        <span class="hljs-keyword">if</span> stud[<span class="hljs-number">0</span>] == who:
            <span class="hljs-keyword">for</span> info <span class="hljs-keyword">in</span> stud[<span class="hljs-number">1</span>:]:
                <span class="hljs-keyword">if</span> info[<span class="hljs-number">0</span>] == what:
                    <span class="hljs-keyword">return</span> who, info

<span class="hljs-built_in">print</span>(get_grades(<span class="hljs-string">&#x27;eric&#x27;</span>, <span class="hljs-string">&#x27;mq&#x27;</span>, grades))
<span class="hljs-built_in">print</span>(get_grades(<span class="hljs-string">&#x27;ana&#x27;</span>, <span class="hljs-string">&#x27;ps&#x27;</span>, grades))
</code></pre>
<h2 id="slide-5-a-better-and-cleaner-way-a-dictionary-طريقة-أفضل-وأنظف-قاموس"><bdi>Slide 5: <strong>a better and cleaner way – a dictionary </bdi>(طريقة أفضل وأنظف — قاموس)</strong></h2>
<ul>
<li>من الجيد أن نستخدم <strong>بنية بيانات واحدة</strong>، بلا قوائم منفصلة.</li>
<li>من الجيد أن نفهرس العنصر الذي يهمّنا مباشرةً.</li>
<li><strong>dictionary (قاموس)</strong> في Python يحتوي على <strong>entries (مُدخَلات)</strong> تربط <strong>key:value (مفتاحًا بقيمة)</strong>.</li>
</ul>
<p>مقارنة تخطيطية بين قائمة وقاموس:</p>
<table>
<thead>
<tr>
<th>القائمة</th>
<th>القاموس</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>0</code> → Elem 1</td>
<td>Key 1 → Val 1</td>
</tr>
<tr>
<td><code>1</code> → Elem 2</td>
<td>Key 2 → Val 2</td>
</tr>
<tr>
<td><code>2</code> → Elem 3</td>
<td>Key 3 → Val 3</td>
</tr>
<tr>
<td><code>3</code> → Elem 4</td>
<td>Key 4 → Val 4</td>
</tr>
<tr>
<td>…</td>
<td>…</td>
</tr>
</tbody>
</table>
<h2 id="slide-6-big-idea-الفكرة-الكبرى"><bdi>Slide 6: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<ul>
<li><strong>Dict value (قيمة القاموس)</strong> تشير إلى القيمة المرتبطة <strong>key (بمفتاح)</strong>.</li>
<li>قد تختلط هذه المصطلحات أحيانًا مع <strong>regular value (القيمة العادية)</strong> لمتغيّر ما.</li>
</ul>
<h2 id="slide-7-a-python-dictionary-قاموس-في-python"><bdi>Slide 7: <strong>a python dictionary </bdi>(قاموس في Python)</strong></h2>
<ul>
<li>نخزّن أزواج البيانات في مُدخَل واحد:
<ul>
<li><strong>key (مفتاح)</strong>: أي كائن غير قابل للتغيير (any immutable object):
<ul>
<li><code>str</code> و <code>int</code> و <code>float</code> و <code>bool</code> و <code>tuple</code> وغيرها.</li>
</ul>
</li>
<li><strong>value (قيمة)</strong>: أي كائن بيانات:
<ul>
<li>كل ما سبق، إضافةً إلى القوائم والقواميس الأخرى.</li>
</ul>
</li>
</ul>
</li>
</ul>
<p>مثال:</p>
<pre><code class="language-python">my_dict = {}
d = {<span class="hljs-number">4</span>:<span class="hljs-number">16</span>}

grades = {<span class="hljs-string">&#x27;Ana&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Matt&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>}
</code></pre>
<p>والتخطيط:</p>
<table>
<thead>
<tr>
<th>المفتاح</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'Ana'</code></td>
<td><code>'B'</code></td>
</tr>
<tr>
<td><code>'Matt'</code></td>
<td><code>'A'</code></td>
</tr>
<tr>
<td><code>'John'</code></td>
<td><code>'B'</code></td>
</tr>
<tr>
<td><code>'Katy'</code></td>
<td><code>'A'</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-8-dictionary-lookup-البحث-في-القاموس"><bdi>Slide 8: <strong>dictionary lookup </bdi>(البحث في القاموس)</strong></h2>
<ul>
<li>شبيهة بالفهرسة في قائمة:</li>
</ul>
<pre><code class="language-python">grades = {<span class="hljs-string">&#x27;Ana&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Matt&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>}
grades[<span class="hljs-string">&#x27;John&#x27;</span>]   <span class="hljs-comment"># → يُقوَّم إلى &#x27;B&#x27;</span>
grades[<span class="hljs-string">&#x27;Grace&#x27;</span>]  <span class="hljs-comment"># → يعطي KeyError</span>
</code></pre>
<ul>
<li>يبحث عن <strong>key (المفتاح)</strong>.</li>
<li>يُعيد <strong>value (القيمة)</strong> المرتبطة بهذا المفتاح.</li>
<li>إذا لم يُعثر على المفتاح، تحصل على خطأ.</li>
<li>لا يوجد تعبير بسيط يُعيد المفتاح انطلاقًا من قيمة ما!</li>
</ul>
<h2 id="slide-9-you-try-it-جربها-بنفسك"><bdi>Slide 9: <strong>you try it </bdi>(جربها بنفسك!)</strong></h2>
<ul>
<li>اكتب دالة وفق هذه المواصفة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">find_grades</span>(<span class="hljs-params">grades, students</span>):
    <span class="hljs-string">&quot;&quot;&quot; grades is a dict mapping student names (str) to grades (str)
    students is a list of student names
    Returns a list containing the grades for students (in same order) &quot;&quot;&quot;</span>
    <span class="hljs-comment"># for example</span>
    d = {<span class="hljs-string">&#x27;Ana&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Matt&#x27;</span>:<span class="hljs-string">&#x27;C&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>}
    <span class="hljs-built_in">print</span>(find_grades(d, [<span class="hljs-string">&#x27;Matt&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>]))  <span class="hljs-comment"># returns [&#x27;C&#x27;, &#x27;A&#x27;]</span>
</code></pre>
<h2 id="slide-10-big-idea-الفكرة-الكبرى"><bdi>Slide 10: <strong>big idea </bdi>(الفكرة الكبرى)</strong></h2>
<ul>
<li>الحصول على قيمة من القاموس مسألة <strong>indexing with a key (فهرسة بمفتاح)</strong> فقط.</li>
<li><strong>لا حاجة</strong> إلى <strong>loop (حلقة)</strong>.</li>
</ul>
<h2 id="slide-11-dictionary-operations-add-change-and-delete-الإضافة-والتغيير-والحذف"><bdi>Slide 11: <strong>dictionary operations: add, change and delete </bdi>(الإضافة والتغيير والحذف)</strong></h2>
<pre><code class="language-python">grades = {<span class="hljs-string">&#x27;Ana&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Matt&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>}
</code></pre>
<ul>
<li><strong>إضافة مُدخَل:</strong></li>
</ul>
<pre><code class="language-python">grades[<span class="hljs-string">&#x27;Grace&#x27;</span>] = <span class="hljs-string">&#x27;A&#x27;</span>
</code></pre>
<ul>
<li><strong>تغيير مُدخَل:</strong></li>
</ul>
<pre><code class="language-python">grades[<span class="hljs-string">&#x27;Grace&#x27;</span>] = <span class="hljs-string">&#x27;C&#x27;</span>
</code></pre>
<ul>
<li><strong>حذف مُدخَل:</strong></li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">del</span>(grades[<span class="hljs-string">&#x27;Ana&#x27;</span>])
</code></pre>
<h2 id="slide-12-dictionary-operations-checking-whether-a-key-exists-الاختبار-عن-وجود-مفتاح"><bdi>Slide 12: <strong>dictionary operations: checking whether a key exists </bdi>(الاختبار عن وجود مفتاح)</strong></h2>
<pre><code class="language-python">grades = {<span class="hljs-string">&#x27;Ana&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Matt&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>}
</code></pre>
<ul>
<li><strong>اختبار هل المفتاح موجود في القاموس:</strong></li>
</ul>
<pre><code class="language-python"><span class="hljs-string">&#x27;John&#x27;</span> <span class="hljs-keyword">in</span> grades    <span class="hljs-comment"># → يُعيد True</span>
<span class="hljs-string">&#x27;Daniel&#x27;</span> <span class="hljs-keyword">in</span> grades  <span class="hljs-comment"># → يُعيد False</span>
<span class="hljs-string">&#x27;B&#x27;</span> <span class="hljs-keyword">in</span> grades       <span class="hljs-comment"># → يُعيد False</span>
</code></pre>
<p>لاحظ أن <code>'B'</code> هي <strong>قيمة</strong> لا مفتاح، لذا النتيجة <code>False</code>.</p>
<h2 id="slide-13-you-try-it-جربها-بنفسك"><bdi>Slide 13: <strong>you try it </bdi>(جربها بنفسك!)</strong></h2>
<ul>
<li>اكتب دالة وفق هذه المواصفات:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">find_in_L</span>(<span class="hljs-params">Ld, k</span>):
    <span class="hljs-string">&quot;&quot;&quot; Ld is a list of dicts
    k is an int
    Returns True if k is a key in any dicts of Ld and False otherwise &quot;&quot;&quot;</span>
    <span class="hljs-comment"># for example</span>
    d1 = {<span class="hljs-number">1</span>:<span class="hljs-number">2</span>, <span class="hljs-number">3</span>:<span class="hljs-number">4</span>, <span class="hljs-number">5</span>:<span class="hljs-number">6</span>}
    d2 = {<span class="hljs-number">2</span>:<span class="hljs-number">4</span>, <span class="hljs-number">4</span>:<span class="hljs-number">6</span>}
    d3 = {<span class="hljs-number">1</span>:<span class="hljs-number">1</span>, <span class="hljs-number">3</span>:<span class="hljs-number">9</span>, <span class="hljs-number">4</span>:<span class="hljs-number">16</span>, <span class="hljs-number">5</span>:<span class="hljs-number">25</span>}
    <span class="hljs-built_in">print</span>(find_in_L([d1, d2, d3], <span class="hljs-number">2</span>)   <span class="hljs-comment"># returns True</span>
    <span class="hljs-built_in">print</span>(find_in_L([d1, d2, d3], <span class="hljs-number">25</span>)  <span class="hljs-comment"># returns False</span>
</code></pre>
<h2 id="slide-14-dictionary-operations-iterating-over-the-dictionary-المرور-على-القاموس"><bdi>Slide 14: <strong>dictionary operations: iterating over the dictionary </bdi>(المرور على القاموس)</strong></h2>
<ul>
<li>يمكن المرور على القواميس، لكن **افترض أنه <strong>no guaranteed order (لا يوجد ترتيب مضمون)</strong>.</li>
</ul>
<pre><code class="language-python">grades = {<span class="hljs-string">&#x27;Ana&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Matt&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>}
</code></pre>
<ul>
<li><strong>الحصول على <strong>iterable (كائن قابل للتكرار)</strong> يشبه مجموعة كل المفاتيح:</strong></li>
</ul>
<pre><code class="language-python">grades.keys()
<span class="hljs-comment"># → يُعيد dict_keys([&#x27;Ana&#x27;, &#x27;Matt&#x27;, &#x27;John&#x27;, &#x27;Katy&#x27;])</span>

<span class="hljs-built_in">list</span>(grades.keys())  <span class="hljs-comment"># → يُعيد [&#x27;Ana&#x27;, &#x27;Matt&#x27;, &#x27;John&#x27;, &#x27;Katy&#x27;]</span>
</code></pre>
<ul>
<li><strong>الحصول على كائن قابل للتكرار يشبه مجموعة كل قيم القاموس:</strong></li>
</ul>
<pre><code class="language-python">grades.values()
<span class="hljs-comment"># → يُعيد dict_values([&#x27;B&#x27;, &#x27;A&#x27;, &#x27;B&#x27;, &#x27;A&#x27;])</span>

<span class="hljs-built_in">list</span>(grades.values())  <span class="hljs-comment"># → يُعيد [&#x27;B&#x27;, &#x27;A&#x27;, &#x27;B&#x27;, &#x27;A&#x27;]</span>
</code></pre>
<h2 id="slide-15-dictionary-operations-iterating-over-the-entries-المرور-على-المدخلات-المفاتيح-والقيم-معا"><bdi>Slide 15: <strong>dictionary operations: iterating over the entries </bdi>(المرور على المُدخَلات، المفاتيح والقيم معًا)</strong></h2>
<p>هذه <strong>أنفع طريقة</strong> للمرور على مُدخَلات القاموس (كل من المفاتيح والقيم).</p>
<ul>
<li>يمكن المرور على القواميس، لكن افترض أنه لا يوجد ترتيب مضمون.</li>
</ul>
<pre><code class="language-python">grades = {<span class="hljs-string">&#x27;Ana&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Matt&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-string">&#x27;John&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;Katy&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>}
</code></pre>
<ul>
<li><strong>الحصول على كائن قابل للتكرار يشبه مجموعة كل المُدخَلات:</strong></li>
</ul>
<pre><code class="language-python">grades.items()
<span class="hljs-comment"># → يُعيد dict_items([(&#x27;Ana&#x27;, &#x27;B&#x27;), (&#x27;Matt&#x27;, &#x27;A&#x27;), (&#x27;John&#x27;, &#x27;B&#x27;), (&#x27;Katy&#x27;, &#x27;A&#x27;)])</span>

<span class="hljs-built_in">list</span>(grades.items())
<span class="hljs-comment"># → يُعيد [(&#x27;Ana&#x27;, &#x27;B&#x27;), (&#x27;Matt&#x27;, &#x27;A&#x27;), (&#x27;John&#x27;, &#x27;B&#x27;), (&#x27;Katy&#x27;, &#x27;A&#x27;)]</span>
</code></pre>
<ul>
<li>الاستخدام المعتاد هو المرور على زوج (مفتاح، قيمة):</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">for</span> k,v <span class="hljs-keyword">in</span> grades.items():
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;key <span class="hljs-subst">{k}</span> has value <span class="hljs-subst">{v}</span>&quot;</span>)
</code></pre>
<h2 id="slide-16-you-try-it-جربها-بنفسك"><bdi>Slide 16: <strong>you try it </bdi>(جربها بنفسك!)</strong></h2>
<ul>
<li>اكتب دالة تحقّ هذه المواصفة:</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">count_matches</span>(<span class="hljs-params">d</span>):
    <span class="hljs-string">&quot;&quot;&quot; d is a dict
    Returns how many entries in d have the key equal to its value &quot;&quot;&quot;</span>
    <span class="hljs-comment"># for example</span>
    d = {<span class="hljs-number">1</span>:<span class="hljs-number">2</span>, <span class="hljs-number">3</span>:<span class="hljs-number">4</span>, <span class="hljs-number">5</span>:<span class="hljs-number">6</span>}
    <span class="hljs-built_in">print</span>(count_matches(d))

    <span class="hljs-comment"># prints 0</span>

    d = {<span class="hljs-number">1</span>:<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;a&#x27;</span>:<span class="hljs-string">&#x27;a&#x27;</span>, <span class="hljs-number">5</span>:<span class="hljs-number">5</span>}
    <span class="hljs-built_in">print</span>(count_matches(d))

    <span class="hljs-comment"># prints 2</span>
</code></pre>
<h2 id="slide-17-dictionary-keys-amp-values-مفاتيح-القاموس-وقيمه"><bdi>Slide 17: <strong>dictionary keys &amp; values </bdi>(مفاتيح القاموس وقيمه)</strong></h2>
<ul>
<li>القواميس كائنات <strong>mutable (قابلة للتغيير)</strong>، لذا تنطبق قواعد <strong>aliasing (الأسماء المستعارة)</strong> و<strong>cloning (الاستنساخ)</strong>.</li>
<li>استخدم علامة <code>=</code> لإنشاء <strong>alias (اسم مستعار)</strong>.</li>
<li>استخدم <code>d.copy()</code> لإنشاء نسخة.</li>
<li>افترض أنه لا يوجد ترتيب للمفاتيح أو القيم!</li>
</ul>
<p><strong>Dict values (قيم القاموس)</strong>:</p>
<ul>
<li>أي نوع (غير قابل للتغيير وقابل للتغيير معًا).</li>
<li>يمكن أن تكون قيم القاموس قوائم، بل وحتى قواميس أخرى!</li>
<li><strong>Can be duplicates (يمكن أن تتكرّر)</strong>.</li>
</ul>
<p><strong>Keys (المفاتيح)</strong>:</p>
<ul>
<li>يجب أن تكون <strong>unique (فريدة)</strong>.</li>
<li>من نوع <strong>immutable (غير قابل للتغيير)</strong>: <code>int</code>، <code>float</code>، <code>string</code>، <code>tuple</code>، <code>bool</code>.</li>
<li>في الحقيقة نحتاج كائنًا يكون <strong>hashable (قابلًا للتجزئة)</strong>، لكن فكّر فيها على أنها غير قابلة للتغيير لأن كل الأنواع غير القابلة للتغيير قابلة للتجزئة.</li>
<li>كن حذرًا عند استخدام نوع <code>float</code> كمفتاح.</li>
</ul>
<h2 id="slide-18-why-immutablehashable-keys-لماذا-المفاتيح-غير-القابلة-للتغييرالقابلة-للتجزئة"><bdi>Slide 18: <strong>why immutable/hashable keys? </bdi>(لماذا المفاتيح غير القابلة للتغيير/القابلة للتجزئة؟)</strong></h2>
<ul>
<li>يُخزَّن القاموس في الذاكرة بطريقة خاصة (الشرائح التالية تعرض مثالًا).</li>
<li><strong>الخطوة 1:</strong> تُشغَّل دالة (دالة التجزئة — hash function) على مفتاح القاموس:
<ul>
<li>الدالة تُسقِط أي كائن إلى <strong>int (عدد صحيح)</strong>.</li>
<li>مثال: تُسقِط <code>&quot;a&quot;</code> إلى <code>1</code>، و<code>&quot;b&quot;</code> إلى <code>2</code>، وهكذا، فيمكن لـ <code>&quot;ab&quot;</code> أن تُسقِط إلى <code>3</code>.</li>
<li>العدد الصحيح يقابل <strong>position (موضعًا)</strong> في كتلة من عناوين الذاكرة.</li>
</ul>
</li>
<li><strong>الخطوة 2:</strong> عند عنوان الذاكرة ذلك، تُخزَّن قيمة القاموس.</li>
<li>لإجراء بحث بمفتاح، تُشغَّل الدالة نفسها:
<ul>
<li>إذا كان الكائن غير قابل للتغيير/قابل للتجزئة، تحصل على العدد الصحيح نفسه.</li>
<li>إذا تغيّر الكائن، فإن الدالة تُعيد عددًا صحيحًا مختلفًا!</li>
</ul>
</li>
</ul>
<h2 id="slide-19-hash-function-دالة-التجزئة"><bdi>Slide 19: <strong>hash function </bdi>(دالة التجزئة)</strong></h2>
<p>قواعد دالة التجزئة في هذا المثال:</p>
<ol>
<li>نجمع (نُجموع) قيم الحروف.</li>
<li>نأخذ الباقي عند القسمة على 16 (<code>mod 16</code>) (حتى يناسب كتلة ذاكرة من 16 مُدخَلًا).</li>
</ol>
<p><strong>الحساب الأول</strong> (اسمه غير ظاهر في النص المستخرَج من الملف، ولا نخمّنه):</p>
<pre><code class="language-text">1 + 14 + 1 = 16
16%16 = 0
</code></pre>
<p><strong>Ana:</strong></p>
<pre><code class="language-text">5 + 18 + 9 + 3 = 35
35%16 = 3
</code></pre>
<p><strong>Eric:</strong></p>
<pre><code class="language-text">10 + 15 + 8 + 14 = 47
47%16 = 15
</code></pre>
<p><strong>John:</strong></p>
<pre><code class="language-text">11 + 1 + 20 + 5 = 37
37%16 = 5
</code></pre>
<p><strong>[K, a, t, e]:</strong></p>
<pre><code class="language-text">11 + 1 + 20 + 5 = 37
37%16 = 5
</code></pre>
<p>ونتيجة ذلك في <strong>memory block (كتلة الذاكرة)</strong> — مثل القائمة، وتحتوي على 16 خانة (0 إلى 15):</p>
<table>
<thead>
<tr>
<th>الخانة</th>
<th>ما فيها</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>القيمة الناتجة عن الحساب الأول</td>
</tr>
<tr>
<td>3</td>
<td><code>Ana: C</code></td>
</tr>
<tr>
<td>5</td>
<td><code>John: B</code></td>
</tr>
<tr>
<td>5</td>
<td><code>[K,a,t,e]: B</code></td>
</tr>
<tr>
<td>15</td>
<td><code>Eric: A</code></td>
</tr>
</tbody>
</table>
<p><strong>ملاحظة المترجم:</strong> يلاحظ أن <code>John</code> و<code>[K, a, t, e]</code> يُسقطان إلى الموضع نفسه (5)، فتخزّنان في الخانة نفسها. هذا هو <strong>collision (التصادم)</strong> الذي تنبّه إليه الشريحة التالية.</p>
<h2 id="slide-20-hash-function-changing-the-name-تغيير-الاسم"><bdi>Slide 20: <strong>hash function: changing the name </bdi>(تغيير الاسم)</strong></h2>
<p>القواعد نفسها: اجمع قيم الحروف، ثم خذ الباقي عند القسمة على 16.</p>
<ul>
<li><strong>Kate تغيّر اسمها إلى Cate.</strong> الشخص نفسه، والاسم مختلف. كيف نجد درجتها؟</li>
</ul>
<pre><code class="language-text">3 + 1 + 20 + 5 = 29
29%16 = 13
</code></pre>
<p>أي أن <code>[C, a, t, e]</code> تُسقط إلى الموضع 13.</p>
<p>وفي <strong>memory block (كتلة الذاكرة)</strong> إلى جانب الحسابات السابقة:</p>
<table>
<thead>
<tr>
<th>الخانة</th>
<th>ما فيها</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td><code>Ana: C</code></td>
</tr>
<tr>
<td>5</td>
<td><code>[K,a,t,e]: B</code></td>
</tr>
<tr>
<td>13</td>
<td><strong>غير موجودة</strong> — الموضع الذي كانت ستوضع فيه <code>Cate</code></td>
</tr>
<tr>
<td>15</td>
<td><code>Eric: A</code></td>
</tr>
</tbody>
</table>
<p>النص الأصلي يشير إلى الموضع 13 بسهم وعلامة استفهام: <strong>not here! (ليس هنا!)</strong> أي أن البحث بالاسم الجديد لن يجد الدرجة، لأن البحث يجري على <strong>المفتاح القديم</strong> <code>[K, a, t, e]</code> لا على الاسم الجديد.</p>
<p><strong>ملاحظة المترجم:</strong> جدول الذاكرة أعلاه بيّن المواضع التي تخصّ الأمثلة؛ أما بقية الخانات (1، 2، 4، …) فهي فارغة في الشريحة.</p>
<h2 id="slide-21-a-python-dictionary-for-student-grades-قاموس-python-لدرجات-الطلبة"><bdi>Slide 21: <strong>a python dictionary for student grades </bdi>(قاموس Python لدرجات الطلبة)</strong></h2>
<ul>
<li>كل طالب منفصل هو مُدخَل منفصل في القاموس.</li>
<li>تُفصل المُدخَالات بفاصلة.</li>
</ul>
<pre><code class="language-python">grades = {<span class="hljs-string">&#x27;Ana&#x27;</span>:{<span class="hljs-string">&#x27;mq&#x27;</span>:[<span class="hljs-number">5</span>,<span class="hljs-number">4</span>,<span class="hljs-number">4</span>], <span class="hljs-string">&#x27;ps&#x27;</span>: [<span class="hljs-number">10</span>,<span class="hljs-number">9</span>,<span class="hljs-number">9</span>], <span class="hljs-string">&#x27;fin&#x27;</span>: <span class="hljs-string">&#x27;B&#x27;</span>},
<span class="hljs-string">&#x27;Bob&#x27;</span>:{<span class="hljs-string">&#x27;mq&#x27;</span>:[<span class="hljs-number">6</span>,<span class="hljs-number">7</span>,<span class="hljs-number">8</span>], <span class="hljs-string">&#x27;ps&#x27;</span>: [<span class="hljs-number">8</span>,<span class="hljs-number">9</span>,<span class="hljs-number">10</span>], <span class="hljs-string">&#x27;fin&#x27;</span>: <span class="hljs-string">&#x27;A&#x27;</span>}}
</code></pre>
<h2 id="slide-22-a-python-dictionary-for-student-grades-كل-مدخل-يربط-مفتاحا-بقيمة"><bdi>Slide 22: <strong>a Python dictionary for student grades </bdi>(كل مُدخَل يربط مفتاحًا بقيمة)</strong></h2>
<ul>
<li>كل مُدخَل في القاموس يربط مفتاحًا بقيمة.</li>
<li>يتم الربط بواسطة المحرف <code>:</code>.</li>
<li>إذن <code>grades</code> تربط <code>str</code> بـ <code>dict</code>.</li>
</ul>
<table>
<thead>
<tr>
<th><code>'Ana'</code> — المفتاح 1</th>
<th><code>'Bob'</code> — المفتاح 2</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'mq'</code></td>
<td><code>'mq'</code></td>
</tr>
<tr>
<td><code>'ps'</code></td>
<td><code>'ps'</code></td>
</tr>
<tr>
<td><code>'fin'</code></td>
<td><code>'fin'</code></td>
</tr>
<tr>
<td><code>[5,4,4]</code> — القيمة 1</td>
<td><code>[6,7,8]</code> — القيمة 2</td>
</tr>
<tr>
<td><code>[10,9,9]</code></td>
<td><code>[8,9,10]</code></td>
</tr>
<tr>
<td><code>'B'</code></td>
<td><code>'A'</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-23-a-python-dictionary-for-student-grades-قيم-grades-هي-قواميس"><bdi>Slide 23: <strong>a Python dictionary for student grades </bdi>(قيم <code>grades</code> هي قواميس)</strong></h2>
<ul>
<li>قيم <code>grades</code> هي <strong>dicts (قواميس)</strong>.</li>
<li>كل قيمة تربط… (الباقي في الشريحة على الرسم التخطيطي).</li>
</ul>
<table>
<thead>
<tr>
<th></th>
<th><code>'Ana'</code> — المفتاح 1</th>
<th><code>'Bob'</code> — المفتاح 1</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'mq'</code></td>
<td><code>str:list</code> → <code>[5,4,4]</code></td>
<td><code>str:list</code> → <code>[6,7,8]</code></td>
</tr>
<tr>
<td><code>'ps'</code></td>
<td><code>str:list</code> → <code>[10,9,9]</code></td>
<td><code>str:list</code> → <code>[8,9,10]</code></td>
</tr>
<tr>
<td><code>'fin'</code></td>
<td><code>str:str</code> → <code>'B'</code></td>
<td><code>str:str</code> → <code>'A'</code></td>
</tr>
</tbody>
</table>
<h2 id="slide-24-a-python-dictionary-for-student-grades-الوصول-عبر-مستويات-متعددة"><bdi>Slide 24: <strong>a Python dictionary for student grades </bdi>(الوصول عبر مستويات متعدّدة)</strong></h2>
<ul>
<li>قيم <code>grades</code> هي <strong>dicts (قواميس)</strong>.</li>
<li>كل قيمة تربط مفتاحًا (<code>'mq'</code>) بقائمة، ومفتاحًا (<code>'fin'</code>) بسلسلة.</li>
</ul>
<pre><code class="language-python">grades = {<span class="hljs-string">&#x27;Ana&#x27;</span>:{<span class="hljs-string">&#x27;mq&#x27;</span>:[<span class="hljs-number">5</span>,<span class="hljs-number">4</span>,<span class="hljs-number">4</span>], <span class="hljs-string">&#x27;ps&#x27;</span>: [<span class="hljs-number">10</span>,<span class="hljs-number">9</span>,<span class="hljs-number">9</span>], <span class="hljs-string">&#x27;fin&#x27;</span>: <span class="hljs-string">&#x27;B&#x27;</span>},
<span class="hljs-string">&#x27;Bob&#x27;</span>:{<span class="hljs-string">&#x27;mq&#x27;</span>:[<span class="hljs-number">6</span>,<span class="hljs-number">7</span>,<span class="hljs-number">8</span>], <span class="hljs-string">&#x27;ps&#x27;</span>: [<span class="hljs-number">8</span>,<span class="hljs-number">9</span>,<span class="hljs-number">10</span>], <span class="hljs-string">&#x27;fin&#x27;</span>: <span class="hljs-string">&#x27;A&#x27;</span>}}

grades[<span class="hljs-string">&#x27;Ana&#x27;</span>][<span class="hljs-string">&#x27;mq&#x27;</span>][<span class="hljs-number">0</span>]  <span class="hljs-comment"># يُعيد 5</span>
</code></pre>
<h2 id="slide-25-you-try-it-جربها-بنفسك"><bdi>Slide 25: <strong>you try it </bdi>(جربها بنفسك!)</strong></h2>
<pre><code class="language-python">my_d ={<span class="hljs-string">&#x27;Ana&#x27;</span>:{<span class="hljs-string">&#x27;mq&#x27;</span>:[<span class="hljs-number">10</span>], <span class="hljs-string">&#x27;ps&#x27;</span>:[<span class="hljs-number">10</span>,<span class="hljs-number">10</span>]},
<span class="hljs-string">&#x27;Bob&#x27;</span>:{<span class="hljs-string">&#x27;ps&#x27;</span>:[<span class="hljs-number">7</span>,<span class="hljs-number">8</span>], <span class="hljs-string">&#x27;mq&#x27;</span>:[<span class="hljs-number">8</span>]},
<span class="hljs-string">&#x27;Eric&#x27;</span>:{<span class="hljs-string">&#x27;mq&#x27;</span>:[<span class="hljs-number">3</span>], <span class="hljs-string">&#x27;ps&#x27;</span>:[<span class="hljs-number">0</span>]}
}
<span class="hljs-keyword">def</span> <span class="hljs-title function_">get_average</span>(<span class="hljs-params">data, what</span>):
    all_data = []
    <span class="hljs-keyword">for</span> stud <span class="hljs-keyword">in</span> data.keys():
        INSERT LINE HERE
    <span class="hljs-keyword">return</span> <span class="hljs-built_in">sum</span>(all_data)/<span class="hljs-built_in">len</span>(all_data)
</code></pre>
<p>السؤال: «بمعطى القاموس <code>my_d</code>، والهيكل الناقص لدالة تحسب متوسّطًا، أي سطر يجب أن يُدرج في الموضع المُحدَّد بحيث تكون <code>get_average(my_d, 'mq')</code> تحسب المتوسّط لكل مُدخَلات <code>'mq'</code>؟ أي: ابحث عن متوسّط كل درجات <code>mq</code> لكل الطلبة.»</p>
<ul>
<li>A) <code>all_data = all_data + data[stud][what]</code></li>
<li>B) <code>all_data.append(data[stud][what])</code></li>
<li>C) <code>all_data = all_data + data[stud[what]]</code></li>
<li>D) <code>all_data.append(data[stud[what]])</code></li>
</ul>
<h2 id="slide-26-list-vs-dict-قائمة-مقابل-قاموس"><bdi>Slide 26: <strong>list vs dict </bdi>(قائمة مقابل قاموس)</strong></h2>
<table>
<thead>
<tr>
<th>القائمة</th>
<th>القاموس</th>
</tr>
</thead>
<tbody>
<tr>
<td>تتلسل مرتَّب من العناصر</td>
<td>يطابق «المفاتيح» بـ«القيم»</td>
</tr>
<tr>
<td>تبحث عن العناصر بفهرس عدد صحيح</td>
<td>يبحث عن مُدخَل واحد بواسطة مُدخَل آخر</td>
</tr>
<tr>
<td>الفهارس لها ترتيب</td>
<td>لا ترتيب مضمون</td>
</tr>
<tr>
<td>الفهرس عدد صحيح</td>
<td>المفتاح قد يكون أي نوع غير قابل للتغيير</td>
</tr>
<tr>
<td>القيمة قد تكون أي نوع</td>
<td>القيمة قد تكون أي نوع</td>
</tr>
</tbody>
</table>
<h2 id="slide-27-example-find-most-common-words-in-a-songs-lyrics-مثال-إيجاد-الكلمات-الأكثر-تكرارا-في-كلمات-أغنية"><bdi>Slide 27: <strong>example: find most common words in a song’s lyrics </bdi>(مثال: إيجاد الكلمات الأكثر تكرارًا في كلمات أغنية)</strong></h2>
<ol>
<li>أنشئ <strong>frequency dictionary (قاموس تكرارات)</strong> يربط <code>str</code> بـ <code>int</code>.</li>
<li>ابحث عن الكلمة الأكثر تكرارًا وعدد مراتها:
<ul>
<li>استخدم <strong>قائمة</strong>، تحسّبًا لأن أكثر من كلمة قد تتساوى في التكرار.</li>
<li>أرجع <strong>tuple (مجموعة)</strong> من نوع <code>(list, int)</code> لـ <code>(words_list, highest_freq)</code>.</li>
</ul>
</li>
<li>ابحث عن الكلمات التي تتكرّر <strong>مرّة X على الأقل</strong>:
<ul>
<li>دع المستخدم يختار «مرّة X على الأقل»، فاسمح بذلك ك<strong>parameter (معامل)</strong>.</li>
<li>أرجع قائمة من المجموعات، كل مجموعة منها <code>(list, int)</code> تحتوي على قائمة الكلمات مرتّبة حسب تكرارها.</li>
<li><strong>IDEA (الفكرة)</strong>: من قاموس الأغنية، ابحث عن الكلمة الأكثر تكرارًا. احذف الكلمة الأكثر شيوعًا. كرّر. تعمل هذه الطريقة لأنك تُعدّل (mutate) قاموس الأغنية.</li>
</ul>
</li>
</ol>
<h2 id="slide-28-creating-a-dictionary-إنشاء-قاموس"><bdi>Slide 28: <strong>creating a dictionary </bdi>(إنشاء قاموس)</strong></h2>
<p>مع رابط إلى Python Tutor:</p>
<pre><code class="language-python">song = <span class="hljs-string">&quot;RAH RAH AH AH AH ROM MAH RO MAH MAH&quot;</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">generate_word_dict</span>(<span class="hljs-params">song</span>):
    song_words = song.lower()
    words_list = song_words.split()
    word_dict = {}
    <span class="hljs-keyword">for</span> w <span class="hljs-keyword">in</span> words_list:
        <span class="hljs-keyword">if</span> w <span class="hljs-keyword">in</span> word_dict:
            word_dict[w] += <span class="hljs-number">1</span>
        <span class="hljs-keyword">else</span>:
            word_dict[w] = <span class="hljs-number">1</span>
    <span class="hljs-keyword">return</span> word_dict
</code></pre>
<h2 id="slide-29-using-the-dictionary-استخدام-القاموس"><bdi>Slide 29: <strong>using the dictionary </bdi>(استخدام القاموس)</strong></h2>
<p>مع رابط إلى Python Tutor:</p>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;ah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>, <span class="hljs-string">&#x27;mah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}

<span class="hljs-keyword">def</span> <span class="hljs-title function_">find_frequent_word</span>(<span class="hljs-params">word_dict</span>):
    words = []
    highest = <span class="hljs-built_in">max</span>(word_dict.values())
    <span class="hljs-keyword">for</span> k,v <span class="hljs-keyword">in</span> word_dict.items():
        <span class="hljs-keyword">if</span> v == highest:
            words.append(k)
    <span class="hljs-keyword">return</span> (words, highest)
</code></pre>
<h2 id="slide-30-finding-words-with-frequency-greater-than-x1">Slide 30: <strong>finding words with frequency greater than x=1</strong></h2>
<ul>
<li>كرّر الخطوات التالية طالما كان أعلى تكرار أكبر من <code>x</code>.</li>
<li><strong>ابحث عن أعلى تكرار.</strong></li>
</ul>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;ah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>, <span class="hljs-string">&#x27;mah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<h2 id="slide-31-finding-words-with-frequency-greater-than-x1">Slide 31: <strong>finding words with frequency greater than x=1</strong></h2>
<ul>
<li>استخدم الدالة <code>find_frequent_word</code> للحصول على الكلمات ذات أعلى تكرار.</li>
</ul>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;ah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>, <span class="hljs-string">&#x27;mah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<h2 id="slide-32-finding-words-with-frequency-greater-than-x1">Slide 32: <strong>finding words with frequency greater than x=1</strong></h2>
<ul>
<li><strong>احذف المُدخَلات</strong> المقابلة لهذه الكلمات من القاموس <strong>by mutation (عن طريق التعديل)</strong>:</li>
</ul>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;ah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>, <span class="hljs-string">&#x27;mah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<p>بعد الحذف صارت:</p>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>,
<span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>,
<span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<ul>
<li><strong>احفظها في النتيجة:</strong></li>
</ul>
<pre><code class="language-python">freq_list = [([<span class="hljs-string">&#x27;ah&#x27;</span>,<span class="hljs-string">&#x27;mah&#x27;</span>],<span class="hljs-number">3</span>)]
</code></pre>
<h2 id="slide-33-finding-words-with-frequency-greater-than-x1">Slide 33: <strong>finding words with frequency greater than x=1</strong></h2>
<ul>
<li><strong>ابحث عن أعلى تكرار في القاموس بعد تعديله.</strong></li>
</ul>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>,
<span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>,
<span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<ul>
<li>النتيجة حتى الآن:</li>
</ul>
<pre><code class="language-python">freq_list = [([<span class="hljs-string">&#x27;ah&#x27;</span>,<span class="hljs-string">&#x27;mah&#x27;</span>],<span class="hljs-number">3</span>)]
</code></pre>
<h2 id="slide-34-finding-words-with-frequency-greater-than-x1">Slide 34: <strong>finding words with frequency greater than x=1</strong></h2>
<ul>
<li><strong>استخدم الدالة <code>find_frequent_word</code></strong> للحصول على الكلمات التي لها ذلك التكرار.</li>
</ul>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>,
<span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>,
<span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<ul>
<li>النتيجة حتى الآن:</li>
</ul>
<pre><code class="language-python">freq_list = [([<span class="hljs-string">&#x27;ah&#x27;</span>,<span class="hljs-string">&#x27;mah&#x27;</span>],<span class="hljs-number">3</span>)]
</code></pre>
<h2 id="slide-35-finding-words-with-frequency-greater-than-x1">Slide 35: <strong>finding words with frequency greater than x=1</strong></h2>
<ul>
<li><strong>احذف المُدخَلات</strong> المقابلة لهذه الكلمات من القاموس <strong>عن طريق التعديل</strong>.</li>
</ul>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>,
<span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>,
<span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<p>تصبح بعد الحذف:</p>
<pre><code class="language-python">word_dict = {
<span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>,
<span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<ul>
<li><strong>أضفها إلى النتيجة حتى الآن:</strong></li>
</ul>
<pre><code class="language-python">freq_list = [([<span class="hljs-string">&#x27;ah&#x27;</span>,<span class="hljs-string">&#x27;mah&#x27;</span>],<span class="hljs-number">3</span>), ([<span class="hljs-string">&#x27;rah&#x27;</span>],<span class="hljs-number">2</span>)]
</code></pre>
<h2 id="slide-36-finding-words-with-frequency-greater-than-x1">Slide 36: <strong>finding words with frequency greater than x=1</strong></h2>
<ul>
<li>أعلى تكرار صار الآن أصغر من <code>x=2</code>، فتوقّف.</li>
</ul>
<pre><code class="language-python">word_dict = {
<span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>,
<span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}
</code></pre>
<ul>
<li><strong>النتيجة النهائية:</strong></li>
</ul>
<pre><code class="language-python">freq_list = [([<span class="hljs-string">&#x27;ah&#x27;</span>,<span class="hljs-string">&#x27;mah&#x27;</span>],<span class="hljs-number">3</span>), ([<span class="hljs-string">&#x27;rah&#x27;</span>],<span class="hljs-number">2</span>)]
</code></pre>
<p><strong>ملاحظة المترجم:</strong> الشرائح من 30 إلى 36 تعرض حالة القاموس قبل وبعد كل خطوة؛ النص المستخرَج من الملف يضع سطور القاموس المتبقّية في نهاية الشريحة بعد رقمها، وقد رُتّبت هنا لتُقرأ في تسلسلها المنطقي.</p>
<h2 id="slide-37-leveraging-dict-properties-الاستفادة-من-خواص-القاموس"><bdi>Slide 37: <strong>leveraging dict properties </bdi>(الاستفادة من خواص القاموس)</strong></h2>
<p>مع رابط إلى Python Tutor:</p>
<pre><code class="language-python">word_dict = {<span class="hljs-string">&#x27;rah&#x27;</span>:<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;ah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;rom&#x27;</span>:<span class="hljs-number">1</span>, <span class="hljs-string">&#x27;mah&#x27;</span>:<span class="hljs-number">3</span>, <span class="hljs-string">&#x27;ro&#x27;</span>:<span class="hljs-number">1</span>}

<span class="hljs-keyword">def</span> <span class="hljs-title function_">occurs_often</span>(<span class="hljs-params">word_dict, x</span>):
    freq_list = []
    word_freq_tuple = find_frequent_word(word_dict)
    <span class="hljs-keyword">while</span> word_freq_tuple[<span class="hljs-number">1</span>] &gt; x:
        word_freq_tuple = find_frequent_word(word_dict)
        freq_list.append(word_freq_tuple)
        <span class="hljs-keyword">for</span> word <span class="hljs-keyword">in</span> word_freq_tuple[<span class="hljs-number">0</span>]:
            <span class="hljs-keyword">del</span>(word_dict[word])
    <span class="hljs-keyword">return</span> freq_list
</code></pre>
<h2 id="slide-38-some-observations-بعض-الملاحظات"><bdi>Slide 38: <strong>some observations </bdi>(بعض الملاحظات)</strong></h2>
<ul>
<li>تحويل <strong>string (السلسلة)</strong> إلى قائمة كلمات يتيح استخدام دوال القوائم:
<ul>
<li>استُخدم <code>words_list = song_words.split()</code>.</li>
</ul>
</li>
<li>المرور على القائمة يمرّ بشكل طبيعي من بنية القوائم:
<ul>
<li>استُخدم <code>for w in words_list:</code>.</li>
</ul>
</li>
<li>خزّن القاموس البيانات نفسها بطريقة أنسب:
<ul>
<li>القدرة على الوصول إلى كل قيم القاموس وكل مفاتيحه تتيح <strong>looping methods (دوال مرور)</strong> طبيعية.</li>
<li>استُخدم <code>for k,v in word_dict.items():</code>.</li>
</ul>
</li>
<li><strong>mutability (قابلية تغيير القاموس)</strong> تتيح المعالجة التكرارية:
<ul>
<li>استُخدم <code>del(word_dict[word])</code>.</li>
</ul>
</li>
<li>أعدنا استخدام دوال كتبناها من قبل!</li>
</ul>
<h2 id="slide-39-summary-الخلاصة"><bdi>Slide 39: <strong>summary </bdi>(الخلاصة)</strong></h2>
<ul>
<li>القواميس تحتوي مُدخَلات تربط مفتاحًا بقيمة.</li>
<li>المفاتيح كائنات <strong>immutable/hashable (غير قابلة للتغيير/قابلة للتجزئة)</strong> و<strong>unique (فريدة)</strong>.</li>
<li>القيم يمكن أن تكون أي كائن.</li>
<li>يمكن للقواميس أن تجعل الشيفرة أكثر كفاءة:
<ul>
<li><strong>Implementation-wise (من ناحية التنفيذ)</strong>.</li>
<li><strong>Runtime-wise (من ناحية زمن التشغيل)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-40-mit-opencourseware">Slide 40: <strong>MIT OpenCourseWare</strong></h2>
<p>شريحة الختام: شعار MIT OpenCourseWare مع الروابط الرسمية:</p>
<ul>
<li><a href="https://ocw.mit.edu">https://ocw.mit.edu</a></li>
<li>6.100L Introduction to Computer Science and Programming Using Python — Fall 2022</li>
<li>للاستفسار عن كيفية الاستشهاد بهذه المواد أو عن شروط الاستخدام، زر <a href="https://ocw.mit.edu/terms">https://ocw.mit.edu/terms</a></li>
</ul>
`,r={book:s,chapter:n,chapterTitle:a,slug:t,title:l,headings:e,html:i};export{s as book,n as chapter,a as chapterTitle,r as default,e as headings,i as html,t as slug,l as title};
