const s="mit-6100l",a="lecture-26",n="المحاضرة 26: الوصول إلى عناصر القائمة، والتجزئة، والمحاكاة، والختام",t="notes",e="المحاضرة 26: الوصول إلى عناصر القائمة، والتجزئة (Hashing)، والمحاكاة، والختام",l=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"slide-1-list-access-hashing-simulations-and-wrap-up-الوصول-إلى-عناصر-القائمة-والتجزئة-والمحاكاة-والختام",text:"Slide 1: list access, hashing, simulations and wrap-up (الوصول إلى عناصر القائمة، والتجزئة، والمحاكاة، والختام)"},{depth:2,id:"slide-2-today-اليوم",text:"Slide 2: today (اليوم)"},{depth:2,id:"slide-3-lists-القوائم",text:"Slide 3: lists (القوائم)"},{depth:2,id:"slide-4-complexity-of-some-python-operations-تعقيد-بعض-عمليات-python",text:"Slide 4: complexity of some Python operations (تعقيد بعض عمليات Python)"},{depth:2,id:"slide-5-accessing-a-list-element-in-constant-time-الوصول-إلى-عنصر-القائمة-في-زمن-ثابت",text:"Slide 5: accessing a list element in constant time (الوصول إلى عنصر القائمة في زمن ثابت)"},{depth:2,id:"slide-6-accessing-a-list-element-in-constant-time-a-heterogeneous-list-قائمة-غير-متجانسة",text:"Slide 6: accessing a list element in constant time, a heterogeneous list (قائمة غير متجانسة)"},{depth:2,id:"slide-7-a-naive-dictionary-implementation-تنفيذ-ساذج-للقاموس",text:"Slide 7: a naive dictionary implementation (تنفيذ ساذج للقاموس)"},{depth:2,id:"slide-8-complexity-of-some-python-operations-lists-and-dictionaries-القوائم-والقواميس",text:"Slide 8: complexity of some Python operations: lists and dictionaries (القوائم والقواميس)"},{depth:2,id:"slide-9-hashing-التجزئة",text:"Slide 9: hashing (التجزئة)"},{depth:2,id:"slide-10-implementing-dictionaries-تنفيذ-القواميس",text:"Slide 10: implementing dictionaries (تنفيذ القواميس)"},{depth:2,id:"slide-11-querying-the-hash-function-الاستعلام-عن-دالة-التجزئة",text:"Slide 11: querying the hash function (الاستعلام عن دالة التجزئة)"},{depth:2,id:"slide-12-the-hash-table-جدول-التجزئة",text:"Slide 12: the hash table (جدول التجزئة)"},{depth:2,id:"slide-13-names-to-indices-الأسماء-إلى-الفهارس",text:"Slide 13: names to indices (الأسماء إلى الفهارس)"},{depth:2,id:"slide-14-a-better-idea-collisions-فكرة-أفضل-نسمح-بالتصادم",text:"Slide 14: a better idea: collisions (فكرة أفضل: نسمح بالتصادم)"},{depth:2,id:"slide-15-the-hash-function-دالة-التجزئة",text:"Slide 15: the hash function (دالة التجزئة)"},{depth:2,id:"slide-16-properties-of-a-good-hash-function-خصائص-دالة-تجزئة-جيدة",text:"Slide 16: properties of a good hash function (خصائص دالة تجزئة جيّدة)"},{depth:2,id:"slide-17-the-hash-function-with-an-extra-name-مع-اسم-إضافي",text:"Slide 17: the hash function, with an extra name (مع اسم إضافي)"},{depth:2,id:"slide-18-the-hash-function-changing-the-name-تغير-الاسم",text:"Slide 18: the hash function, changing the name (تغيّر الاسم)"},{depth:2,id:"slide-19-complexity-of-some-python-operations-dictionaries-القواميس",text:"Slide 19: complexity of some Python operations: dictionaries (القواميس)"},{depth:2,id:"slide-20-simulations-المحاكاة",text:"Slide 20: simulations (المحاكاة)"},{depth:2,id:"slide-21-a-topic-useful-for-many-fields-موضوع-مفيد-للميادين-الكثيرة",text:"Slide 21: a topic useful for many fields (موضوع مفيد للميادين الكثيرة)"},{depth:2,id:"slide-22-rolling-a-die-رمي-حجر-النرد",text:"Slide 22: rolling a die (رمي حجر النرد)"},{depth:2,id:"slide-23-the-simulation-code-شيفرة-المحاكاة",text:"Slide 23: the simulation code (شيفرة المحاكاة)"},{depth:2,id:"slide-24-that-is-an-easy-simulation-تلك-محاكاة-سهلة",text:"Slide 24: that is an easy simulation (تلك محاكاة سهلة)"},{depth:2,id:"slide-25-a-new-question-not-as-easy-mathematically-سؤال-جديد-ليس-سهلا-حسابيا",text:"Slide 25: a new question, not as easy mathematically (سؤال جديد ليس سهلًا حسابيًا)"},{depth:2,id:"slide-26-an-easy-change-to-existing-code-تعديل-سهل-على-شيفرة-موجودة",text:"Slide 26: an easy change to existing code (تعديل سهل على شيفرة موجودة)"},{depth:2,id:"slide-27-a-question-from-the-real-world-سؤال-من-العالم-الحقيقي",text:"Slide 27: a question from the real world (سؤال من العالم الحقيقي)"},{depth:2,id:"slide-28-the-code-for-filling-the-tub-شيفرة-ملء-الحوض",text:"Slide 28: the code for filling the tub (شيفرة ملء الحوض)"},{depth:2,id:"slide-29-plotting-random-fill-rates-against-the-time-to-fill-رسم-معدلات-الملء-العشوائية-والزمن-المقابل-لملء-الحوض",text:"Slide 29: plotting random fill rates against the time to fill (رسم معدلات الملء العشوائية والزمن المقابل لملء الحوض)"},{depth:2,id:"slide-30-plotting-random-fill-rates-against-the-time-to-fill-sorted-مرتبة",text:"Slide 30: plotting random fill rates against the time to fill, sorted (مرتّبة)"},{depth:2,id:"slide-31-the-results-النتائج",text:"Slide 31: the results (النتائج)"},{depth:2,id:"slide-32-wrapping-up-6100l-ختام-6100l",text:"Slide 32: wrapping up 6.100L (ختام 6.100L)"},{depth:2,id:"slide-33-what-did-you-learn-ماذا-تعلمت",text:"Slide 33: what did you learn? (ماذا تعلّمت؟)"},{depth:2,id:"slide-34-your-experience-تجربتك",text:"Slide 34: your experience (تجربتك)"},{depth:2,id:"slide-35-what-is-next-ما-التالي",text:"Slide 35: what is next (ما التالي)"},{depth:2,id:"slide-36-what-is-next-continued-ما-التالي-تابع",text:"Slide 36: what is next, continued (ما التالي، تابع)"},{depth:2,id:"slide-37-what-is-next-continued-ما-التالي-تابع",text:"Slide 37: what is next, continued (ما التالي، تابع)"},{depth:2,id:"slide-38-what-is-next-continued-ما-التالي-تابع",text:"Slide 38: what is next, continued (ما التالي، تابع)"},{depth:2,id:"slide-39-it-is-easy-to-forget-without-practice-من-السهل-أن-تنسى-دون-ممارسة",text:"Slide 39: it is easy to forget without practice! (من السهل أن تنسى دون ممارسة!)"},{depth:2,id:"slide-40-mit-opencourseware",text:"Slide 40: MIT OpenCourseWare"}],i=`<h1><bdi>List Access, Hashing, Simulations, and Wrap-Up </bdi>(الوصول إلى عناصر القائمة والتجزئة والمحاكاة والختام)</h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<blockquote>
<p>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare, https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/. License: CC BY-NC-SA 4.0.</p>
</blockquote>
<ul>
<li>صفحة المحاضرة على MIT OpenCourseWare: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-26-list-access-hashing-simulations-and-wrap-up/</li>
<li>ملف الشرائح (صفحة الوصف): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec26_pdf/</li>
<li>ملف الشرائح (PDF مباشر): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/mit6_100l_f22_lec26.pdf</li>
<li>ملف الشيفرة: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec26_code_py/</li>
<li>تفريغ المحاضرة على MIT OpenCourseWare (بالإنجليزية): https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_lec26/</li>
<li>الترخيص: CC BY-NC-SA 4.0 — https://creativecommons.org/licenses/by-nc-sa/4.0/</li>
<li>شروط الاستخدام في MIT OpenCourseWare: https://ocw.mit.edu/terms/</li>
</ul>
<p><strong>منهج الترجمة:</strong> نُقلت هذه المحاضرة ترجمةً عربية كاملة أمينة لمحتوى ملف الشرائح الأصلي في MIT OpenCourseWare، تحت رخصة CC BY-NC-SA 4.0 التي تسمح بإعادة التوزيع مع الإبقاء على الإسناد والتأهيل والإشارة إلى التغيير، وبشرط أن يكون الاستخدام غير تجاري وأن تُوزَّع كل ترجمة مشتقّة تحت الرخصة نفسها. أُبقيت الشيفرة وأسماء دوال <code>random</code> و <code>plt</code> كما هي بالإنجليزية. ولكل شريحة من الشرائح الأربعين عنوانها الخاص. في الشرائح 13 و15 و17 و18 رسم مخطّطات الذاكرة، ونُقلت أرقام الحسابات كما هي في النصّ المستخرَج مع جداول توضّح مواقع كل مفتاح.</p>
<h2 id="slide-1-list-access-hashing-simulations-and-wrap-up-الوصول-إلى-عناصر-القائمة-والتجزئة-والمحاكاة-والختام"><bdi>Slide 1: <strong>list access, hashing, simulations and wrap-up </bdi>(الوصول إلى عناصر القائمة، والتجزئة، والمحاكاة، والختام)</strong></h2>
<p>يُرفق ملف الشرائح وملفات <code>.py</code> للمتابعة الجانبيًا.</p>
<h2 id="slide-2-today-اليوم"><bdi>Slide 2: <strong>today </bdi>(اليوم)</strong></h2>
<ul>
<li><strong>Lists (القوائم)</strong> بعض الشيء.</li>
<li><strong>Hashing (التجزئة)</strong>.</li>
<li><strong>Simulations (المحاكاة)</strong>.</li>
</ul>
<h2 id="slide-3-lists-القوائم"><bdi>Slide 3: <strong>lists </bdi>(القوائم)</strong></h2>
<p>شريحة فاصلة.</p>
<h2 id="slide-4-complexity-of-some-python-operations-تعقيد-بعض-عمليات-python"><bdi>Slide 4: <strong>complexity of some Python operations </bdi>(تعقيد بعض عمليات Python)</strong></h2>
<p><strong>القوائم: حيث <code>n</code> هو <code>len(L)</code></strong></p>
<table>
<thead>
<tr>
<th>العملية</th>
<th>التعقيد</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>access</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>store</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>length</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>append</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>==</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>delete</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>copy</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>reverse</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>iteration</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>in list</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
</tbody>
</table>
<h2 id="slide-5-accessing-a-list-element-in-constant-time-الوصول-إلى-عنصر-القائمة-في-زمن-ثابت"><bdi>Slide 5: <strong>accessing a list element in constant time </bdi>(الوصول إلى عنصر القائمة في زمن ثابت)</strong></h2>
<p>رسم يوضّح قائمة <code>[1234, …, 5295]</code> في الذاكرة: مواقع ذاكرة متتالية، واسم القائمة يشير إلى موقع الذاكرة الأول، والقيمة الفعلية (<code>actual value</code>) هي <code>5295</code> في الموقع الأخير.</p>
<ul>
<li>إذا كانت القائمة كلها أعداد صحيحة، وطولها <code>len(L)</code>:
<ul>
<li>خصّص <code>4*len(L)</code> بايت.</li>
<li>خزّن القيم مباشرة.</li>
<li>مجموعة متتالية من مواقع الذاكرة.</li>
</ul>
</li>
<li>يشير اسم القائمة إلى موقع الذاكرة الأول.</li>
<li>للوصول إلى العنصر رقم <code>i</code>:
<ul>
<li>أضف <code>32*i</code> إلى الموقع الأول.</li>
<li>استدعِ ذلك الموقع في الذاكرة.</li>
</ul>
</li>
<li>تعقيد <strong>constant time complexity (زمن ثابت)</strong>.</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> الرسم في الشريحة يبيّن القيمة <code>5295</code> في آخر موقع والمربّعات المتتالية قبلها؛ وخطوط الربط بين المواقع لا تنجو من طبقة النصّ المستخرَجة.</p>
</blockquote>
<h2 id="slide-6-accessing-a-list-element-in-constant-time-a-heterogeneous-list-قائمة-غير-متجانسة"><bdi>Slide 6: <strong>accessing a list element in constant time, a heterogeneous list </bdi>(قائمة غير متجانسة)</strong></h2>
<ul>
<li>إذا كانت القائمة <strong>heterogeneous (غير متجانسة)</strong>:
<ul>
<li>لا يمكن تخزين القيم مباشرة (فلا تتّسع كلها في 32 بت).</li>
<li>استخدمالإشارة <strong>indirection (غير المباشرة)</strong> للإشارة إلى كائنات أخرى.</li>
<li><strong>pointers (خزّن مؤشرات)</strong> إلى القيم (لا القيمة نفسها).</li>
<li>ما زلنا نستخدم مجموعة متتالية من مواقع الذاكرة.</li>
<li>ما زلنا نخصّص <code>4*len(L)</code> بايت.</li>
<li>ما زلنا نضيف <code>32*i</code> إلى الموقع الأول، و <code>+1</code> للوصول إلى ذلك الموقع في الذاكرة.</li>
<li>وما زال التعقيد ثابت الزمن.</li>
</ul>
</li>
</ul>
<p>الرسم يوضّح: <strong>pointer to a list (مؤشر إلى قائمة)</strong>، والقيمة المخزَّنة هي <strong>pointer to the actual object in memory (مؤشر إلى الكائن الفعلي في الذاكرة)</strong>، والقيمة <code>5295</code>.</p>
<h2 id="slide-7-a-naive-dictionary-implementation-تنفيذ-ساذج-للقاموس"><bdi>Slide 7: <strong>a naive dictionary implementation </bdi>(تنفيذ ساذج للقاموس)</strong></h2>
<ul>
<li>استخدم قائمة من الأزواج: مفتاح، قيمة:</li>
</ul>
<pre><code class="language-python">[[<span class="hljs-string">&#x27;Ana&#x27;</span>, <span class="hljs-literal">True</span>], [<span class="hljs-string">&#x27;John&#x27;</span>, <span class="hljs-literal">False</span>], [<span class="hljs-string">&#x27;Eric&#x27;</span>, <span class="hljs-literal">False</span>], [<span class="hljs-string">&#x27;Sam&#x27;</span>, <span class="hljs-literal">False</span>]]
</code></pre>
<ul>
<li>ما التعقيد الزمني للفهرسة في هذا القاموس الساذج؟
<ul>
<li>لا نعرف ترتيب المدخلات.</li>
<li>علينا إجراء بحث خطّي للعثور على المدخل.</li>
</ul>
</li>
</ul>
<h2 id="slide-8-complexity-of-some-python-operations-lists-and-dictionaries-القوائم-والقواميس"><bdi>Slide 8: <strong>complexity of some Python operations: lists and dictionaries </bdi>(القوائم والقواميس)</strong></h2>
<p><strong>القوائم: حيث <code>n</code> هو <code>len(L)</code></strong></p>
<table>
<thead>
<tr>
<th>العملية</th>
<th>التعقيد</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>access</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>store</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>length</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>append</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>==</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>delete</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>copy</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>reverse</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>iteration</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td><code>in list</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
</tbody>
</table>
<p><strong>القواميس: حيث <code>n</code> هو <code>len(d)</code></strong></p>
<table>
<thead>
<tr>
<th>الحالة</th>
<th>العملية</th>
<th>التعقيد</th>
</tr>
</thead>
<tbody>
<tr>
<td>أسوأ حالة (نادرة جدًّا)</td>
<td><code>length</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>access</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>store</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>delete</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>iteration</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td>الحالة المتوسطة</td>
<td><code>access</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>store</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>delete</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>in</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>iteration</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
</tbody>
</table>
<h2 id="slide-9-hashing-التجزئة"><bdi>Slide 9: <strong>hashing </bdi>(التجزئة)</strong></h2>
<p>شريحة فاصلة.</p>
<h2 id="slide-10-implementing-dictionaries-تنفيذ-القواميس"><bdi>Slide 10: <strong>implementing dictionaries </bdi>(تنفيذ القواميس)</strong></h2>
<ul>
<li>يستخدم <strong>hash table (جدول تجزئة)</strong>.</li>
<li>كيف يفعل ذلك:
<ul>
<li><strong>تحويل المفتاح إلى عدد صحيح</strong>، باستخدام <strong>hash function (دالة تجزئة)</strong>.</li>
<li><strong>استخدام ذلك العدد الصحيح كفهرس</strong> في قائمة.</li>
<li>هذا يتم في زمن ثابت.</li>
<li><strong>العثور على القيمة المرتبطة بالمفتاح</strong> يتم في زمن ثابت.</li>
</ul>
</li>
<li>البحث في القاموس له تعقيد زمن ثابت، إذا:
<ul>
<li>كانت دالة التجزئة سريعة بما يكفي.</li>
<li>وكان الفهرسة في القائمة ثابتة الزمن.</li>
</ul>
</li>
</ul>
<h2 id="slide-11-querying-the-hash-function-الاستعلام-عن-دالة-التجزئة"><bdi>Slide 11: <strong>querying the hash function </bdi>(الاستعلام عن دالة التجزئة)</strong></h2>
<p>لمجرد كشف ما يجري تحت الكبوت، إليك الدالة <code>hash()</code>.</p>
<h2 id="slide-12-the-hash-table-جدول-التجزئة"><bdi>Slide 12: <strong>the hash table </bdi>(جدول التجزئة)</strong></h2>
<ul>
<li>ما الحجم المناسب لجدول التجزئة؟</li>
<li>لتفادي أن تتجزأ مفاتيح كثيرة إلى القيمة نفسها، اجعل كل مفتاح يتجزأ إلى قيمة منفصلة.</li>
<li>إذا كنّا <strong>strings (نجزّئ نصوصًا)</strong>:
<ul>
<li>مثّل كل محرف <strong>binary code (بشيفرة ثنائية)</strong>.</li>
<li>ألصق البتات معًا، وحوّلها إلى عدد صحيح.</li>
</ul>
</li>
</ul>
<h2 id="slide-13-names-to-indices-الأسماء-إلى-الفهارس"><bdi>Slide 13: <strong>names to indices </bdi>(الأسماء إلى الفهارس)</strong></h2>
<p>مثال: <code>'Ana Bell'</code></p>
<pre><code class="language-text">= 01000001 01101110 01100001 00100000 01000010 01100101 01101100 01101100
= 4,714,812,651,084,278,892
</code></pre>
<ul>
<li><strong>الميزة:</strong> أسماء فريدة تُقابل فهارس فريدة.</li>
<li><strong>العيب:</strong> غير كفّئ للمساحة إلى <strong>very space inefficient (مُهدر للمساحة حدّ بعيد)</strong>.</li>
<li>فكّر في جدول يحتوي على نحو 4000 طالب جامعي في MIT:
<ul>
<li>نفترض أن أطول اسم 20 محرفًا.</li>
<li>كل محرف 8 بتات، أي 160 بت لكل اسم.</li>
<li>كم مدخلًا سيحتويه الجدول؟</li>
</ul>
</li>
</ul>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msup><mn>2</mn><mn>160</mn></msup><mo>=</mo><mn>1</mn><mo separator="true">,</mo><mn>461</mn><mo separator="true">,</mo><mn>501</mn><mo separator="true">,</mo><mn>637</mn><mo separator="true">,</mo><mn>330</mn><mo separator="true">,</mo><mn>902</mn><mo separator="true">,</mo><mn>918</mn><mo separator="true">,</mo><mn>203</mn><mo separator="true">,</mo><mn>684</mn><mo separator="true">,</mo><mn>832</mn><mo separator="true">,</mo><mn>716</mn><mo separator="true">,</mo><mn>283</mn><mo separator="true">,</mo><mn>019</mn><mo separator="true">,</mo><mn>655</mn><mo separator="true">,</mo><mn>932</mn><mo separator="true">,</mo><mn>542</mn><mo separator="true">,</mo><mn>976</mn></mrow><annotation encoding="application/x-tex">2^{160} = 1,461,501,637,330,902,918,203,684,832,716,283,019,655,932,542,976</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">160</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8389em;vertical-align:-0.1944em;"></span><span class="mord">1</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">461</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">501</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">637</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">330</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">902</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">918</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">203</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">684</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">832</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">716</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">283</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">019</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">655</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">932</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">542</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">976</span></span></span></span></span>
<h2 id="slide-14-a-better-idea-collisions-فكرة-أفضل-نسمح-بالتصادم"><bdi>Slide 14: <strong>a better idea: collisions </bdi>(فكرة أفضل: نسمح بالتصادم)</strong></h2>
<p>شريحة فاصلة.</p>
<h2 id="slide-15-the-hash-function-دالة-التجزئة"><bdi>Slide 15: <strong>the hash function </bdi>(دالة التجزئة)</strong></h2>
<p>دالة التجزئة:</p>
<ol>
<li>اجمع قيم الحروف.</li>
<li>خذ الباقي عند القسمة على 16 (لتملأ جدول تجزئة بـ 16 مدخلًا).</li>
</ol>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>جمع قيم الحروف</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Ana</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>+</mo><mn>14</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>16</mn></mrow><annotation encoding="application/x-tex">1 + 14 + 1 = 16</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">14</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">16</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>16</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">16 \\% 16 = 0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">16%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span></td>
</tr>
<tr>
<td><code>Eric</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>5</mn><mo>+</mo><mn>18</mn><mo>+</mo><mn>9</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>35</mn></mrow><annotation encoding="application/x-tex">5 + 18 + 9 + 3 = 35</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">18</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">9</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">3</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">35</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>35</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>3</mn></mrow><annotation encoding="application/x-tex">35 \\% 16 = 3</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">35%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">3</span></span></span></span></td>
</tr>
<tr>
<td><code>John</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>10</mn><mo>+</mo><mn>15</mn><mo>+</mo><mn>8</mn><mo>+</mo><mn>14</mn><mo>=</mo><mn>47</mn></mrow><annotation encoding="application/x-tex">10 + 15 + 8 + 14 = 47</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">10</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">15</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">8</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">14</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">47</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>47</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>15</mn></mrow><annotation encoding="application/x-tex">47 \\% 16 = 15</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">47%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">15</span></span></span></span></td>
</tr>
<tr>
<td><code>Eve</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>5</mn><mo>+</mo><mn>22</mn><mo>+</mo><mn>5</mn><mo>=</mo><mn>32</mn></mrow><annotation encoding="application/x-tex">5 + 22 + 5 = 32</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">22</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">32</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>32</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">32 \\% 16 = 0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">32%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span></td>
</tr>
</tbody>
</table>
<p><strong>جدول التجزئة (مثل القائمة):</strong></p>
<table>
<thead>
<tr>
<th>الفهرس</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td><code>C</code></td>
</tr>
<tr>
<td>1</td>
<td></td>
</tr>
<tr>
<td>2</td>
<td></td>
</tr>
<tr>
<td>3</td>
<td><code>A</code></td>
</tr>
<tr>
<td>4</td>
<td></td>
</tr>
<tr>
<td>5</td>
<td></td>
</tr>
<tr>
<td>6</td>
<td></td>
</tr>
<tr>
<td>7</td>
<td></td>
</tr>
<tr>
<td>8</td>
<td></td>
</tr>
<tr>
<td>9</td>
<td></td>
</tr>
<tr>
<td>10</td>
<td></td>
</tr>
<tr>
<td>11</td>
<td></td>
</tr>
<tr>
<td>12</td>
<td></td>
</tr>
<tr>
<td>13</td>
<td></td>
</tr>
<tr>
<td>14</td>
<td></td>
</tr>
<tr>
<td>15</td>
<td><code>B</code></td>
</tr>
</tbody>
</table>
<p>أماكن المفاتيح: <code>Ana: C</code>، <code>Eric: A</code>، <code>John: B</code>، <code>Eve: B</code></p>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> القيمة الأولى في العمود الأيسر من جدول الشريحة تُلخّص بالحرف <code>C</code> في الموقع صفر، والجدول أعلاه مبنيّ على الأرقام المحسوبة (0، 3، 15، 0) وهو مطابق لما يظهر في الشريحة.</p>
</blockquote>
<h2 id="slide-16-properties-of-a-good-hash-function-خصائص-دالة-تجزئة-جيدة"><bdi>Slide 16: <strong>properties of a good hash function </bdi>(خصائص دالة تجزئة جيّدة)</strong></h2>
<ul>
<li>تُسقط <strong>domain of interest (مجال اهتمامك)</strong> على أعداد صحيحة بين 0 وحجم جدول التجزئة.</li>
<li>قيمة التجزئة تحدّدها القيمة المُجزَّأة تمامًا (لا شيء عشوائي).</li>
<li>دالة التجزئة تستخدم كامل المدخل المُجزَّأ.</li>
<li><strong>Fewer collisions (تصادمات أقلّ)</strong>.</li>
<li>توزيع <strong>uniform (القيم منتظم)</strong>، أي احتمال landing على أيّ مدخل في جدول التجزئة متساوٍ.</li>
<li><strong>تذكير جانبي:</strong> يجب أن تكون مفاتيح القاموس <strong>hashable (قابلة للتجزئة)</strong>، أي <strong>immutable (غير قابلة للتغيير)</strong>، وأن تتجزّأ دائمًا إلى القيمة نفسها.</li>
<li>ماذا يحدث إن لم تكن قابلة للتجزئة؟</li>
</ul>
<h2 id="slide-17-the-hash-function-with-an-extra-name-مع-اسم-إضافي"><bdi>Slide 17: <strong>the hash function, with an extra name </bdi>(مع اسم إضافي)</strong></h2>
<p>دالة التجزئة:</p>
<ol>
<li>اجمع قيم الحروف.</li>
<li>خذ الباقي عند القسمة على 16 (لتملأ كتلة ذاكرة بـ 16 مدخلًا).</li>
</ol>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>جمع قيم الحروف</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Ana</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>+</mo><mn>14</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>16</mn></mrow><annotation encoding="application/x-tex">1 + 14 + 1 = 16</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">14</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">16</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>16</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">16 \\% 16 = 0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">16%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span></td>
</tr>
<tr>
<td><code>Eric</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>5</mn><mo>+</mo><mn>18</mn><mo>+</mo><mn>9</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>35</mn></mrow><annotation encoding="application/x-tex">5 + 18 + 9 + 3 = 35</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">18</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">9</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">3</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">35</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>35</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>3</mn></mrow><annotation encoding="application/x-tex">35 \\% 16 = 3</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">35%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">3</span></span></span></span></td>
</tr>
<tr>
<td><code>John</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>10</mn><mo>+</mo><mn>15</mn><mo>+</mo><mn>8</mn><mo>+</mo><mn>14</mn><mo>=</mo><mn>47</mn></mrow><annotation encoding="application/x-tex">10 + 15 + 8 + 14 = 47</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">10</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">15</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">8</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">14</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">47</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>47</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>15</mn></mrow><annotation encoding="application/x-tex">47 \\% 16 = 15</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">47%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">15</span></span></span></span></td>
</tr>
<tr>
<td><code>Eve</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>5</mn><mo>+</mo><mn>22</mn><mo>+</mo><mn>5</mn><mo>=</mo><mn>32</mn></mrow><annotation encoding="application/x-tex">5 + 22 + 5 = 32</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">22</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">32</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>32</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">32 \\% 16 = 0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">32%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span></td>
</tr>
<tr>
<td><code>[K, a, t, e]</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>11</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>20</mn><mo>+</mo><mn>5</mn><mo>=</mo><mn>37</mn></mrow><annotation encoding="application/x-tex">11 + 1 + 20 + 5 = 37</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">11</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">37</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>37</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>5</mn></mrow><annotation encoding="application/x-tex">37 \\% 16 = 5</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">37%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span></span></span></span></td>
</tr>
</tbody>
</table>
<p><strong>جدول التجزئة:</strong></p>
<table>
<thead>
<tr>
<th>الفهرس</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td><code>C</code></td>
</tr>
<tr>
<td>1</td>
<td></td>
</tr>
<tr>
<td>2</td>
<td></td>
</tr>
<tr>
<td>3</td>
<td><code>A</code></td>
</tr>
<tr>
<td>4</td>
<td></td>
</tr>
<tr>
<td>5</td>
<td><code>B</code></td>
</tr>
<tr>
<td>6</td>
<td></td>
</tr>
<tr>
<td>7</td>
<td></td>
</tr>
<tr>
<td>8</td>
<td></td>
</tr>
<tr>
<td>9</td>
<td></td>
</tr>
<tr>
<td>10</td>
<td></td>
</tr>
<tr>
<td>11</td>
<td></td>
</tr>
<tr>
<td>12</td>
<td></td>
</tr>
<tr>
<td>13</td>
<td></td>
</tr>
<tr>
<td>14</td>
<td></td>
</tr>
<tr>
<td>15</td>
<td><code>B</code></td>
</tr>
</tbody>
</table>
<p>أماكن المفاتيح: <code>Ana: C</code>، <code>Eric: A</code>، <code>[K,a,t,e]: B</code>، <code>John: B</code>، <code>Eve: B</code></p>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> أرقام الجدول أعلاه مشتقّة من عمود «النتيجة» أعلاه (0، 3، 15، 0، 5)، وهي مطابقة لمواقع الحروف كما في الشريحة.</p>
</blockquote>
<h2 id="slide-18-the-hash-function-changing-the-name-تغير-الاسم"><bdi>Slide 18: <strong>the hash function, changing the name </bdi>(تغيّر الاسم)</strong></h2>
<p>تغيّرت Kate اسمها إلى Cate. الشخص نفسه، والاسم مختلف. هل تبحث عن درجتها؟</p>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>جمع قيم الحروف</th>
<th>النتيجة</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>[C, a, t, e]</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>3</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>20</mn><mo>+</mo><mn>5</mn><mo>=</mo><mn>29</mn></mrow><annotation encoding="application/x-tex">3 + 1 + 20 + 5 = 29</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">3</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">20</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">5</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">29</span></span></span></span></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>29</mn><mi mathvariant="normal">%</mi><mn>16</mn><mo>=</mo><mn>13</mn></mrow><annotation encoding="application/x-tex">29 \\% 16 = 13</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">29%16</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">13</span></span></span></span></td>
</tr>
</tbody>
</table>
<p><strong>جدول التجزئة:</strong></p>
<table>
<thead>
<tr>
<th>الفهرس</th>
<th>القيمة</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td><code>C</code></td>
</tr>
<tr>
<td>1</td>
<td></td>
</tr>
<tr>
<td>2</td>
<td></td>
</tr>
<tr>
<td>3</td>
<td><code>A</code></td>
</tr>
<tr>
<td>4</td>
<td></td>
</tr>
<tr>
<td>5</td>
<td><code>B</code></td>
</tr>
<tr>
<td>6</td>
<td></td>
</tr>
<tr>
<td>7</td>
<td></td>
</tr>
<tr>
<td>8</td>
<td></td>
</tr>
<tr>
<td>9</td>
<td></td>
</tr>
<tr>
<td>10</td>
<td></td>
</tr>
<tr>
<td>11</td>
<td></td>
</tr>
<tr>
<td>12</td>
<td></td>
</tr>
<tr>
<td>13</td>
<td></td>
</tr>
<tr>
<td>14</td>
<td></td>
</tr>
<tr>
<td>15</td>
<td><code>B</code></td>
</tr>
</tbody>
</table>
<p>أماكن المفاتيح: <code>Ana: C</code>، <code>Eric: A</code>، <code>[K,a,t,e]: B</code>، ثم سهم يشير إلى <strong>«؟؟؟ ليس هنا!»</strong> عند <code>[C,a,t,e]</code> لأن الفهرس 13 فارغ، و <code>John: B</code>، <code>Eve: B</code>.</p>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> هذا هو مثال «التصادم» في الخاتمة: شخص واحد له اسمان مختلفان، في situación-site مختلفين في الجدول. لم يُضَف أيّ استنتاج من عندي خارج ما صُرّح به في الشريحة.</p>
</blockquote>
<h2 id="slide-19-complexity-of-some-python-operations-dictionaries-القواميس"><bdi>Slide 19: <strong>complexity of some Python operations: dictionaries </bdi>(القواميس)</strong></h2>
<p><strong>القواميس: حيث <code>n</code> هو <code>len(d)</code></strong></p>
<table>
<thead>
<tr>
<th>الحالة</th>
<th>العملية</th>
<th>التعقيد</th>
</tr>
</thead>
<tbody>
<tr>
<td>أسوأ حالة (نادرة جدًّا)</td>
<td><code>length</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>access</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>store</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>delete</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>iteration</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td>الحالة المتوسطة</td>
<td><code>access</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>store</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>delete</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>in</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(1)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord">1</span><span class="mclose">)</span></span></span></span></td>
</tr>
<tr>
<td></td>
<td><code>iteration</code></td>
<td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\theta(n)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">θ</span><span class="mopen">(</span><span class="mord mathnormal">n</span><span class="mclose">)</span></span></span></span></td>
</tr>
</tbody>
</table>
<h2 id="slide-20-simulations-المحاكاة"><bdi>Slide 20: <strong>simulations </bdi>(المحاكاة)</strong></h2>
<p>شريحة فاصلة.</p>
<h2 id="slide-21-a-topic-useful-for-many-fields-موضوع-مفيد-للميادين-الكثيرة"><bdi>Slide 21: <strong>a topic useful for many fields </bdi>(موضوع مفيد للميادين الكثيرة)</strong></h2>
<ul>
<li>صف العالم حسابيًا باستخدام العشوائية.</li>
<li>موضوع مهمّ جدًّا يتّصل بالميادين الدراسية الكثيرة:
<ul>
<li>نمذجة <strong>risk modeling and analysis (المخاطر وتحليلها)</strong>.</li>
<li>تبسيط النماذج المعقّدة.</li>
</ul>
</li>
<li><strong>الفكرة:</strong>
<ul>
<li>لاحظ حدثًا وتريد حساب شيء عنه.</li>
<li>باستخدام الحوسبة، <strong>experiment (صمِّم تجربة)</strong> لذلك الحدث.</li>
<li>كرِّر التجربة <code>K</code> مرّات كثيرة (أوْجِد محاكاة = simulation).</li>
<li>تتبَّع نتيجة الحدث.</li>
<li>بعد <code>K</code> تكرار، اذكر القيمة محلّ الاهتمام.</li>
</ul>
</li>
</ul>
<h2 id="slide-22-rolling-a-die-رمي-حجر-النرد"><bdi>Slide 22: <strong>rolling a die </bdi>(رمي حجر النرد)</strong></h2>
<ul>
<li>لاحظ حدثًا وتريد حساب شيء عنه: ارمِ نردًا، فما احتمال الحصول على <code>::</code>؟ وكيف على <code>.</code>؟</li>
<li>باستخدام الحوسبة، صمِّم تجربة لذلك الحدث:
<ul>
<li>أنشئ قائمة تمثّل أوجه النرد واختر واحدة عشوائيًا:</li>
</ul>
</li>
</ul>
<pre><code class="language-python">random.choice([<span class="hljs-string">&#x27;.&#x27;</span>,<span class="hljs-string">&#x27;:&#x27;</span>,<span class="hljs-string">&#x27;:.&#x27;</span>,<span class="hljs-string">&#x27;::&#x27;</span>,<span class="hljs-string">&#x27;::.&#x27;</span>,<span class="hljs-string">&#x27;:::&#x27;</span>])
</code></pre>
<ul>
<li>كرِّر التجربة <code>K</code> مرّات كثيرة (حاكِمها!):
<ul>
<li>اختر وجه نرد عشوائيًا من قائمة، تكرارًا 10000 مرّة.</li>
<li>كيف؟ لفّ المحاكاة في حلقة!</li>
</ul>
</li>
</ul>
<pre><code class="language-python"><span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">10000</span>):
    roll=random.choice([<span class="hljs-string">&#x27;.&#x27;</span>,<span class="hljs-string">&#x27;:&#x27;</span>,<span class="hljs-string">&#x27;:.&#x27;</span>,<span class="hljs-string">&#x27;::&#x27;</span>,<span class="hljs-string">&#x27;::.&#x27;</span>,<span class="hljs-string">&#x27;:::&#x27;</span>])
</code></pre>
<ul>
<li>تتبَّع نتيجة الحدث:
<ul>
<li>عُدّ كم مرّة من أصل 10000 كانت الرمية يساوي <code>::</code>.</li>
</ul>
</li>
<li>بعد <code>K</code> تكرار، اذكر القيمة محلّ الاهتمام: اقسم العدد على 10000.</li>
</ul>
<h2 id="slide-23-the-simulation-code-شيفرة-المحاكاة"><bdi>Slide 23: <strong>the simulation code </bdi>(شيفرة المحاكاة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">prob_dice</span>(<span class="hljs-params">side</span>):
    dice = [<span class="hljs-string">&#x27;.&#x27;</span>,<span class="hljs-string">&#x27;:&#x27;</span>,<span class="hljs-string">&#x27;:.&#x27;</span>,<span class="hljs-string">&#x27;::&#x27;</span>,<span class="hljs-string">&#x27;::.&#x27;</span>,<span class="hljs-string">&#x27;:::&#x27;</span>]
    Nsims = <span class="hljs-number">10000</span>
    count = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(Nsims):
        roll = random.choice(dice)
        <span class="hljs-keyword">if</span> roll == side:
            count += <span class="hljs-number">1</span>
    <span class="hljs-built_in">print</span>(count/Nsims)

prob_dice(<span class="hljs-string">&#x27;.&#x27;</span>)
prob_dice(<span class="hljs-string">&#x27;::&#x27;</span>)
</code></pre>
<h2 id="slide-24-that-is-an-easy-simulation-تلك-محاكاة-سهلة"><bdi>Slide 24: <strong>that is an easy simulation </bdi>(تلك محاكاة سهلة)</strong></h2>
<ul>
<li>يمكننا حساب احتمال رمية <strong>mathematically (النرد حسابيًا)</strong>.</li>
<li>فلمَ نكتب الشيفرة؟ لأننا نستطيع الإجابة عن تنويعات السؤال الأصلي، وطرح أسئلة أصعب!</li>
<li>تعديلات صغيرة في الشيفرة.</li>
<li>سهل تغيير الشيفرة.</li>
<li>سريع في التشغيل.</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> ظهرت حروف دخيلة عند استخراج جملة «فلمَ… الشيفرة؟»، وأصلحتُها إلى: «فلمَ نكتب الشيفرة؟». المعنى واضح من السياق.</p>
</blockquote>
<h2 id="slide-25-a-new-question-not-as-easy-mathematically-سؤال-جديد-ليس-سهلا-حسابيا"><bdi>Slide 25: <strong>a new question, not as easy mathematically </bdi>(سؤال جديد ليس سهلًا حسابيًا)</strong></h2>
<ul>
<li>لاحظ حدثًا وتريد حساب شيء عنه: ارمِ نردًا 7 مرّات، فما احتمال الحصول على <code>::</code> ثلاث مرّات على الأقل من أصل 7 رميات؟</li>
<li>باستخدام الحوسبة، صمِّم تجربة لذلك الحدث:
<ul>
<li>أنشئ قائمة تمثّل أوجه النرد واختر واحدة عشوائيًا 7 مرّات متتالية.</li>
<li>عدّاد الأوجه يزداد عندما تختار <code>::</code> (تتبَّع هذا العدد).</li>
</ul>
</li>
<li>كرِّر التجربة <code>K</code> مرّات كثيرة:
<ul>
<li>كرِّر الخطوة السابقة 10000 مرّة. كيف؟ لفّ المحاكاة في حلقة!</li>
</ul>
</li>
<li>تتبَّع نتيجة الحدث: عُدّ كم مرّة من أصل 10000 كان عدّاد <code>::</code> يساوي 3 أو أكثر.</li>
<li>بعد <code>K</code> تكرار، اذكر القيمة محلّ الاهتمام: اقسم عدد النتائج على 10000.</li>
</ul>
<h2 id="slide-26-an-easy-change-to-existing-code-تعديل-سهل-على-شيفرة-موجودة"><bdi>Slide 26: <strong>an easy change to existing code </bdi>(تعديل سهل على شيفرة موجودة)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">prob_dice_atleast</span>(<span class="hljs-params">Nrolls, n_at_least</span>):
    dice = [<span class="hljs-string">&#x27;.&#x27;</span>,<span class="hljs-string">&#x27;:&#x27;</span>,<span class="hljs-string">&#x27;:.&#x27;</span>,<span class="hljs-string">&#x27;::&#x27;</span>,<span class="hljs-string">&#x27;::.&#x27;</span>,<span class="hljs-string">&#x27;:::&#x27;</span>]
    Nsims = <span class="hljs-number">10000</span>
    how_many_matched = []
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(Nsims):
        matched = <span class="hljs-number">0</span>
        <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(Nrolls):
            roll = random.choice(dice)
            <span class="hljs-keyword">if</span> roll == <span class="hljs-string">&#x27;::&#x27;</span>:
                matched += <span class="hljs-number">1</span>
        how_many_matched.append(matched)
    count = <span class="hljs-number">0</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> how_many_matched:
        <span class="hljs-keyword">if</span> i &gt;= n_at_least:
            count += <span class="hljs-number">1</span>
    <span class="hljs-built_in">print</span>(count/<span class="hljs-built_in">len</span>(how_many_matched))

prob_dice_atleast(<span class="hljs-number">7</span>, <span class="hljs-number">3</span>)
prob_dice_atleast(<span class="hljs-number">1</span>, <span class="hljs-number">1</span>)
</code></pre>
<h2 id="slide-27-a-question-from-the-real-world-سؤال-من-العالم-الحقيقي"><bdi>Slide 27: <strong>a question from the real world </bdi>(سؤال من العالم الحقيقي)</strong></h2>
<p>مثال شائع جدًّا على مدى نفع المحاكاة:</p>
<ul>
<li>الماء يجري عبر حنفية بمعدل يتراوح بين 1 غالون في الدقيقة و3 غالونات في الدقيقة.</li>
<li>كم من الوقت يلزم لملء حوض سعة 600 غالون؟</li>
<li><strong>حدسك؟</strong>
<ul>
<li>ليس 300 دقيقة (600/2).</li>
<li>وليس 400 دقيقة ((600/1 + 600/3)/2).</li>
</ul>
</li>
<li><strong>في الشيفرة:</strong>
<ul>
<li>خُذ حزمة من القيم العشوائية بين 1 و3.</li>
<li>حاكِ الزمن اللازم لملء حوض 600 غالون، مستخدمًا كل قيمة عشوائية مختارة.</li>
<li>اطبع الزمن المتوسّط اللازم لملء الحوض عبر كل هذه القيم العشوائية.</li>
</ul>
</li>
</ul>
<blockquote>
<p><strong>ملاحظة المترجم:</strong> جملة «بمعدل… بين …» كانت تالفة في نصّ الاستخراج (ظهرت فيها كلمة إنجليزية زائدة)، وأصلحتُها إلى: «بمعدل يتراوح بين 1 غالون في الدقيقة و3 غالونات في الدقيقة». المعنى واضح من السياق.</p>
</blockquote>
<h2 id="slide-28-the-code-for-filling-the-tub-شيفرة-ملء-الحوض"><bdi>Slide 28: <strong>the code for filling the tub </bdi>(شيفرة ملء الحوض)</strong></h2>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">fill_pool</span>(<span class="hljs-params">size</span>):
    flow_rate = []
    fill_time = []
    Npoints = <span class="hljs-number">10000</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(Npoints):
        r = <span class="hljs-number">1</span>+<span class="hljs-number">2</span>*random.random()
        flow_rate.append(r)
        fill_time.append(size/r)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;avg flow_rate:&#x27;</span>, <span class="hljs-built_in">sum</span>(flow_rate)/<span class="hljs-built_in">len</span>(flow_rate))
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&#x27;avg fill_time&#x27;</span>, <span class="hljs-built_in">sum</span>(fill_time)/<span class="hljs-built_in">len</span>(fill_time))

plt.figure()
plt.scatter(<span class="hljs-built_in">range</span>(Npoints),flow_rate,s=<span class="hljs-number">1</span>)
plt.figure()
plt.scatter(<span class="hljs-built_in">range</span>(Npoints),fill_time,s=<span class="hljs-number">1</span>)

fill_pool(<span class="hljs-number">600</span>)
</code></pre>
<h2 id="slide-29-plotting-random-fill-rates-against-the-time-to-fill-رسم-معدلات-الملء-العشوائية-والزمن-المقابل-لملء-الحوض"><bdi>Slide 29: <strong>plotting random fill rates against the time to fill </bdi>(رسم معدلات الملء العشوائية والزمن المقابل لملء الحوض)</strong></h2>
<ul>
<li>قيم عشوائية لمعدل الجريان.</li>
<li>الزمن اللازم للملء بالمعادلة <code>pool_size/rate</code>.</li>
</ul>
<h2 id="slide-30-plotting-random-fill-rates-against-the-time-to-fill-sorted-مرتبة"><bdi>Slide 30: <strong>plotting random fill rates against the time to fill, sorted </bdi>(مرتّبة)</strong></h2>
<ul>
<li>قيم عشوائية لمعدل الجريان (مرتّبة sort).</li>
<li>زمن الملء (مرتّب) بالمعادلة <code>pool_size/rate</code>.</li>
</ul>
<h2 id="slide-31-the-results-النتائج"><bdi>Slide 31: <strong>the results </bdi>(النتائج)</strong></h2>
<ul>
<li>
<p><code>avg flow_rate:</code> = 1.992586945871106 ≈ 2 غالون/دقيقة (المتوسّط للقيم العشوائية بين 1 و3).</p>
</li>
<li>
<p><code>avg fill_time</code> = 330.6879477596955 ≈ 331 دقيقة (ليس ما توقّعناه!).</p>
</li>
<li>
<p>ليس 300 وليس 400.</p>
</li>
<li>
<p>هناك <strong>inverse relationship (علاقة عكسية)</strong> بين زمن الملء ومعدل الجريان.</p>
</li>
<li>
<p>حسابيًا كان عليك أن <strong>integral (تعمل تكاملًا)</strong>.</p>
</li>
<li>
<p>حاسوبيًا تكتب بضعة أسطر من الشيفرة فقط!</p>
</li>
</ul>
<h2 id="slide-32-wrapping-up-6100l-ختام-6100l"><bdi>Slide 32: <strong>wrapping up 6.100L </bdi>(ختام 6.100L)</strong></h2>
<p><strong>شكرًا لأنكم كنتم في هذا الصف!</strong></p>
<h2 id="slide-33-what-did-you-learn-ماذا-تعلمت"><bdi>Slide 33: <strong>what did you learn? </bdi>(ماذا تعلّمت؟)</strong></h2>
<table>
<thead>
<tr>
<th>المحور</th>
<th>الموضوعات</th>
</tr>
</thead>
<tbody>
<tr>
<td>صياغة Python (Python syntax)</td>
<td></td>
</tr>
<tr>
<td><strong>Flow of control (سير التنفيذ)</strong></td>
<td><strong>branching (الحلقات، التفريع)</strong>، الاستثناءات</td>
</tr>
<tr>
<td><strong>Data structures (هياكل البيانات)</strong></td>
<td><strong>Tuples (الصفوف)</strong>، <strong>Lists (القوائم)</strong>، <strong>Dictionaries (القواميس)</strong></td>
</tr>
<tr>
<td>التنظيم والتفكيك والتجريد</td>
<td><strong>Functions (الدوال)</strong>، <strong>Classes (الأصناف)</strong></td>
</tr>
<tr>
<td><strong>Algorithms (الخوارزميات)</strong></td>
<td>الثنائي / البحث بالتنصيف، التعقيد الحاسوبي، رمز <strong>Big Theta notation (ثيتا الكبير)</strong>، البحث والترتيب</td>
</tr>
</tbody>
</table>
<h2 id="slide-34-your-experience-تجربتك"><bdi>Slide 34: <strong>your experience </bdi>(تجربتك)</strong></h2>
<ul>
<li>هل كنت «طبيعيًا الموهبة» (a &quot;natural&quot;)؟</li>
<li>هل انضممت إلى الصف متأخّرًا؟</li>
<li>هل اجتهدت؟</li>
</ul>
<p>انظر إلى أول <strong>pset (مجموعة تمارين)</strong> — ستبدو سهلة جدًّا الآن! لقد تعلّمت الكثير في كل الأحوال!</p>
<h2 id="slide-35-what-is-next-ما-التالي"><bdi>Slide 35: <strong>what is next </bdi>(ما التالي)</strong></h2>
<ul>
<li><strong>6.100B</strong> — لمحة عامة عن مواضيع مثيرة في علوم الحاسوب <strong>Python</strong> (لعلوم البيانات):
<ul>
<li><strong>optimization problems (مسائل التحسين)</strong>.</li>
<li><strong>simulations (المحاكاة)</strong>.</li>
<li><strong>experimental data (البيانات التجريبية)</strong>.</li>
<li><strong>machine learning (تعلّم الآلة)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-36-what-is-next-continued-ما-التالي-تابع"><bdi>Slide 36: <strong>what is next, continued </bdi>(ما التالي، تابع)</strong></h2>
<ul>
<li><strong>6.101</strong> — <strong>Python</strong> (لأساسيات البرمجة):
<ul>
<li>تنفيذ خوارزميات فعّالة.</li>
<li><strong>debugging (تصحيح الأخطاء)</strong>.</li>
</ul>
</li>
</ul>
<h2 id="slide-37-what-is-next-continued-ما-التالي-تابع"><bdi>Slide 37: <strong>what is next, continued </bdi>(ما التالي، تابع)</strong></h2>
<ul>
<li><strong>6.102</strong> — <strong>TypeScript</strong> (لهندسة البرمجيات):
<ul>
<li>كتابة شيفرة آمنة من الأخطاء، سهلة الفهم، جاهزة للتغيير.</li>
</ul>
</li>
</ul>
<h2 id="slide-38-what-is-next-continued-ما-التالي-تابع"><bdi>Slide 38: <strong>what is next, continued </bdi>(ما التالي، تابع)</strong></h2>
<ul>
<li>مقرّرات أخرى (تعلّم الآلة، الخوارزميات، إلخ).</li>
</ul>
<h2 id="slide-39-it-is-easy-to-forget-without-practice-من-السهل-أن-تنسى-دون-ممارسة"><bdi>Slide 39: <strong>it is easy to forget without practice! </bdi>(من السهل أن تنسى دون ممارسة!)</strong></h2>
<p><strong>برمجة سعيدة!</strong></p>
<h2 id="slide-40-mit-opencourseware">Slide 40: <strong>MIT OpenCourseWare</strong></h2>
<pre><code>MITOpenCourseWare
https://ocw.mit.edu

6.100L Introduction to Computer Science and Programming Using Python
Fall 2022

For information about citing these materials or our Terms of Use, visit: https://ocw.mit.edu/terms.
</code></pre>
`,m={book:s,chapter:a,chapterTitle:n,slug:t,title:e,headings:l,html:i};export{s as book,a as chapter,n as chapterTitle,m as default,l as headings,i as html,t as slug,e as title};
