const s="mit-6100l",n="recitations",t="الجلسات التطبيقية",e="rec6",l="الجلسة التطبيقية 6: التشارك بالاسم والاستنساخ، وقوائم الفهم",a=[{depth:2,id:"sources-attribution-and-license-المصادر-والنسبة-والترخيص",text:"Sources, attribution and license (المصادر والنسبة والترخيص)"},{depth:2,id:"related-lecture-المحاضرة-المرتبطة",text:"Related lecture (المحاضرة المرتبطة)"},{depth:2,id:"reminders-تذكيرات",text:"Reminders (تذكيرات)"},{depth:2,id:"lecture-11-aliasing-and-cloning-المحاضرة-11",text:"Lecture 11: aliasing and cloning (المحاضرة 11)"},{depth:3,id:"cloning-التشارك-بالاسم-aliasing-والاستنساخ",text:"Cloning (التشارك بالاسم (Aliasing) والاستنساخ)"},{depth:3,id:"in-immutable-vs-mutable-types-في-الأنواع-غير-القابلة-للتغيير-مقابل-القابلة-للتغيير",text:"= in immutable vs mutable types (= في الأنواع غير القابلة للتغيير مقابل القابلة للتغيير)"},{depth:3,id:"why-does-mutability-matter-لماذا-تهم-قابلية-التغيير",text:"Why does mutability matter? (لماذا تهمّ قابلية التغيير؟)"},{depth:3,id:"how-do-i-avoid-mutability-problems-كيف-أتفادى-مشكلات-قابلية-التغيير",text:"How do I avoid mutability problems? (كيف أتفادى مشكلات قابلية التغيير؟)"},{depth:3,id:"shallow-copy-vs-deep-copy-النسخ-السطحي-مقابل-النسخ-العميق",text:"Shallow copy vs deep copy (النسخ السطحي مقابل النسخ العميق)"},{depth:3,id:"sort-مقابل-sorted",text:"sort مقابل sorted"},{depth:3,id:"useful-list-methods-طرائق-القوائم-المفيدة",text:"Useful List Methods (طرائق القوائم المفيدة)"},{depth:2,id:"lecture-12-المحاضرة-12",text:"Lecture 12 (المحاضرة 12)"},{depth:3,id:"list-comprehension-إنشاء-القوائم",text:"List Comprehension (إنشاء القوائم)"},{depth:3,id:"default-parameters-in-functions-المعاملات-الافتراضية-في-الدوال",text:"Default Parameters in Functions (المعاملات الافتراضية في الدوال)"},{depth:3,id:"testing-الاختبار",text:"Testing (الاختبار)"},{depth:3,id:"debugging-تنقيح-الأخطاء",text:"Debugging (تنقيح الأخطاء)"},{depth:3,id:"common-error-messages-رسائل-الخطأ-الشائعة",text:"Common error messages (رسائل الخطأ الشائعة)"}],o=`<h1><bdi><strong>Recitation 6 </bdi>(الجلسة التطبيقية 6)</strong></h1>
<h2 id="sources-attribution-and-license-المصادر-والنسبة-والترخيص"><bdi>Sources, attribution and license </bdi>(المصادر والنسبة والترخيص)</h2>
<p>المادة الأصلية: <strong><strong>Ana Bell (آنا بيل)</strong></strong>، <strong>MIT OpenCourseWare (MIT OCW)</strong>، معهد ماساتشوستس للتكنولوجيا، مقرر <strong>6.100L: مقدمة في علوم الحاسوب والبرمجة باستخدام Python</strong>، <strong>خريف 2022 (Fall 2022)</strong>.</p>
<ul>
<li><a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_rec06_zip/">صفحة الجلسة الرسمية على OCW</a>.</li>
</ul>
<p>هذه ترجمة وتكييف عربي غير رسمي وفق <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">رخصة CC BY-NC-SA 4.0: النسبة–غير التجاري–المشاركة بالمثل</a>، ولا تعني اعتمادًا أو تأييدًا من MIT أو MIT OCW. <a href="https://ocw.mit.edu/terms/">شروط الاستخدام والاستشهاد</a>.</p>
<p><strong>منهج الترجمة:</strong> لكل عنوان في الملخّص الأصلي عنوان مستقل، وحُفظ ترتيب العناوين والمحاور والتذكيرات والأمثلة كما في الأصل. الشيفرة محفوظة بالإنجليزية، ولم تُترجَم أسماء الدوال ولا الكلمات المفتاحية ولا أسماء المتغيّرات. لم تُضمَّن صور.</p>
<p><strong>ملاحظة المترجم:</strong> المصدر ملف Word. فقد استخراج النصّ المسافات البادئة التي تدلّ على القوائم، فحُذفت، بينما حُفظت المسافات البادئة داخل الشيفرة. وعوّضت علامات التنصيص المنحنية « “ ” » و« ‘ ’ » وشرطة الطرح « – » بعلامات ASCII حتى تعمل الشيفرة كما كُتبت، وأُبقيت الأخطاء الواردة في الأصل كما هي.</p>
<h2 id="related-lecture-المحاضرة-المرتبطة"><bdi>Related lecture </bdi>(المحاضرة المرتبطة)</h2>
<p>تُرافق هذه الجلسة التطبيقية <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-12-list-comprehension-functions-as-objects-testing-debugging/">المحاضرة 12: إنشاء القوائم، والدوال ككائنات، والاختبار، وتنقيح الأخطاء (List Comprehension, Functions as Objects, Testing, Debugging)</a>. ويعرض ملخّصها <strong>Aliasing (التشارك بالاسم)</strong> <strong>Cloning (والاستنساخ)</strong> في المحاضرة 11، ثم <strong>List Comprehension (إنشاء القوائم)</strong> <strong>Default Parameters (والمعاملات الافتراضية)</strong> <strong>Testing (والاختبار)</strong> <strong>Debugging (وتنقيح الأخطاء)</strong> في المحاضرة 12.</p>
<h2 id="reminders-تذكيرات"><bdi><strong>Reminders </bdi>(تذكيرات)</strong></h2>
<p>6.100L، الجلسة التطبيقية 6 — 21 أكتوبر 2022.</p>
<ul>
<li>مسابقة MQ6 الاثنين المقبل 10/24.</li>
<li>التسليم المرحلي في منتصف مجموعة المسائل PS3 مستحقّ الأربعاء المقبل 10/26.</li>
</ul>
<h2 id="lecture-11-aliasing-and-cloning-المحاضرة-11"><bdi><strong>Lecture 11: aliasing and cloning </bdi>(المحاضرة 11)</strong></h2>
<h3 id="cloning-التشارك-بالاسم-aliasing-والاستنساخ"><bdi><strong>Cloning (التشارك بالاسم </bdi>(Aliasing) والاستنساخ)</strong></h3>
<ul>
<li>يمكن تغيير الكائنات القابلة للتغيير بعد إنشائها.</li>
<li>ما أنواع البيانات القابلة للتغيير التي نعرفها حتى الآن؟ القوائم.</li>
<li><strong>Aliasing (التشارك بالاسم)</strong>: عندما يشير اسما متغيّرين إلى الكائن نفسه.</li>
<li><strong>Cloning (الاستنساخ)</strong>: إنشاء نسخة من كائن (وهو عادةً الخيار الآمن).</li>
</ul>
<p><strong>المثال 1:</strong> هنا لا نغيّر فعليًا نسخةَ <code>word</code>. لماذا؟ لأنّ السلاسل النصية غير قابلة للتغيير.</p>
<pre><code class="language-python">word = <span class="hljs-string">&quot;the&quot;</span>
word_copy = word
word += <span class="hljs-string">&quot; bird&quot;</span>
<span class="hljs-built_in">print</span>(word) <span class="hljs-comment"># &quot;the bird&quot;</span>
<span class="hljs-built_in">print</span>(word_copy) <span class="hljs-comment"># &quot;the&quot;</span>
</code></pre>
<p><strong>المثال 2:</strong></p>
<pre><code class="language-python">a = [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>,<span class="hljs-number">4</span>]
b = a
b += [<span class="hljs-number">5</span>]
<span class="hljs-built_in">print</span>(b)  <span class="hljs-comment"># [1,2,3,4,5]</span>
<span class="hljs-built_in">print</span>(a)  <span class="hljs-comment"># [1,2,3,4,5]</span>
</code></pre>
<ul>
<li>الآن يشير <code>b</code> إلى <code>a</code>. ولأنّ القائمة قابلة للتغيير، فإنّك إذا أجريت تغييرات على <code>b</code> فستغيّر <code>a</code>.</li>
</ul>
<h3 id="in-immutable-vs-mutable-types-في-الأنواع-غير-القابلة-للتغيير-مقابل-القابلة-للتغيير"><code>=</code> in immutable vs mutable types (<code>=</code> في الأنواع غير القابلة للتغيير مقابل القابلة للتغيير)</h3>
<ul>
<li>في الأنواع غير القابلة للتغيير، ينشئ <code>=</code> كائنًا جديدًا.</li>
<li>في الأنواع القابلة للتغيير، يُسند <code>=</code> المتغيّر الجديد إلى الكائن نفسه.</li>
</ul>
<h3 id="why-does-mutability-matter-لماذا-تهم-قابلية-التغيير"><bdi>Why does mutability matter? </bdi>(لماذا تهمّ قابلية التغيير؟)</h3>
<ul>
<li>تجعل شيفرتك تفعل أمورًا غير متوقّعة. مثلًا، قد تغيّر متغيّرًا لم تقصد تغييره.</li>
</ul>
<h3 id="how-do-i-avoid-mutability-problems-كيف-أتفادى-مشكلات-قابلية-التغيير"><bdi>How do I avoid mutability problems? </bdi>(كيف أتفادى مشكلات قابلية التغيير؟)</h3>
<ul>
<li><strong>clones (اصنع نسخًا)</strong>.</li>
</ul>
<pre><code class="language-python">List_copy = <span class="hljs-built_in">list</span>[:]
List_copy = <span class="hljs-built_in">list</span>.copy()
List_copy = copy.copy(<span class="hljs-built_in">list</span>)
</code></pre>
<h3 id="shallow-copy-vs-deep-copy-النسخ-السطحي-مقابل-النسخ-العميق"><bdi>Shallow copy vs deep copy </bdi>(النسخ السطحي مقابل النسخ العميق)</h3>
<ul>
<li><strong>shallow copy (النسخ السطحي)</strong> ينشئ بنية بيانات جديدة لكنّ العناصر الفعلية مشتركة — أي نسخ من المستوى الأوّل فقط.</li>
</ul>
<pre><code class="language-python">copy.copy(example_list)  <span class="hljs-comment"># this is a shallow copy</span>
copy.deepcopy(example_list)  <span class="hljs-comment"># this is a deepcopy</span>
</code></pre>
<ul>
<li>تذكير مفيد: لا تغيّر القوائم وأنت تمرّ عليها في حلقة.</li>
</ul>
<h3 id="sort-مقابل-sorted"><code>sort</code> مقابل <code>sorted</code></h3>
<ul>
<li><code>sort</code>: يغيّر القائمة، ولا يُعيد شيئًا.</li>
<li><code>sorted</code>: لا يغيّر القائمة، ويُعيد قائمة جديدة مرتّبة.</li>
</ul>
<h3 id="useful-list-methods-طرائق-القوائم-المفيدة"><bdi><strong>Useful List Methods </bdi>(طرائق القوائم المفيدة)</strong></h3>
<pre><code class="language-python">my_list.copy()  <span class="hljs-comment"># no mutation - returns copy</span>
my_list.reverse()  <span class="hljs-comment"># mutation</span>
<span class="hljs-built_in">sorted</span>(my_list)  <span class="hljs-comment"># no mutation - returns sorted list</span>
my_list.sort()  <span class="hljs-comment"># mutation</span>
my_list.extend([x,y])  <span class="hljs-comment"># mutation</span>
my_list[:]  <span class="hljs-comment"># makes clone</span>
my_list.remove(<span class="hljs-number">2</span>) <span class="hljs-comment"># mutation</span>
my_list.pop()  <span class="hljs-comment"># pops last element - mutation</span>
my_list.pop(<span class="hljs-number">2</span>)  <span class="hljs-comment"># pops 3rd element</span>
my_list.insert(<span class="hljs-number">1</span>, <span class="hljs-number">7</span>)  <span class="hljs-comment"># inserts 7 in the 2nd position - mutation</span>
</code></pre>
<h2 id="lecture-12-المحاضرة-12"><bdi><strong>Lecture 12 </bdi>(المحاضرة 12)</strong></h2>
<h3 id="list-comprehension-إنشاء-القوائم"><bdi><strong>List Comprehension </bdi>(إنشاء القوائم)</strong></h3>
<ul>
<li>هذه طريقة أقصر لإنشاء قائمة جديدة انطلاقًا من قيم بنية بيانات موجودة.</li>
</ul>
<pre><code class="language-python"><span class="hljs-comment"># standard method</span>
fruits = [<span class="hljs-string">&quot;apple&quot;</span>, <span class="hljs-string">&quot;banana&quot;</span>, <span class="hljs-string">&quot;cherry&quot;</span>, <span class="hljs-string">&quot;kiwi&quot;</span>, <span class="hljs-string">&quot;mango&quot;</span>]
new_list = []

<span class="hljs-keyword">for</span> x <span class="hljs-keyword">in</span> fruits: <span class="hljs-comment"># standard for loop</span>
  <span class="hljs-keyword">if</span> <span class="hljs-string">&quot;a&quot;</span> <span class="hljs-keyword">in</span> x:
    newlist.append(x)

<span class="hljs-comment"># using list comprehension</span>
newlist = [x <span class="hljs-keyword">for</span> x <span class="hljs-keyword">in</span> fruits <span class="hljs-keyword">if</span> <span class="hljs-string">&quot;a&quot;</span> <span class="hljs-keyword">in</span> x]
</code></pre>
<h3 id="default-parameters-in-functions-المعاملات-الافتراضية-في-الدوال"><bdi><strong>Default Parameters in Functions </bdi>(المعاملات الافتراضية في الدوال)</strong></h3>
<p><strong>مثال:</strong> هنا <code>y</code> معامل افتراضي.</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">multiply</span>(<span class="hljs-params">x, y=<span class="hljs-number">2</span></span>):
    output = x * y
    <span class="hljs-keyword">return</span> output

<span class="hljs-built_in">print</span>(multiply(<span class="hljs-number">3</span>))  <span class="hljs-comment"># outputs 6</span>
<span class="hljs-built_in">print</span>(multiply(<span class="hljs-number">3</span>,<span class="hljs-number">4</span>))  <span class="hljs-comment"># outputs 12</span>
</code></pre>
<h3 id="testing-الاختبار"><bdi><strong>Testing </bdi>(الاختبار)</strong></h3>
<ul>
<li>اكتب شيفرة يمكن تفكيكها إلى أجزاء ويمكن اختبارها بسهولة (بما في ذلك التعليقات والافتراضات).</li>
</ul>
<p><strong>ثلاث فئات من الاختبارات:</strong></p>
<ul>
<li><strong>Unit testing (اختبار الوحدة)</strong>: اختبر كلّ دالة على حدة.</li>
<li><strong>Regression testing (اختبار الانحدار)</strong>: أضف اختبارات للأخطاء كلّما عثرت عليها.</li>
<li><strong>Integration testing (اختبار التكامل)</strong>: على المستوى الأعلى — هل يفعل البرنامج ما تريده؟</li>
</ul>
<p><strong>منهجيتا الاختبار الرئيسيتان:</strong></p>
<ul>
<li>الاختبار <strong>Black box testing (الصندوق الأسود)</strong>: يُصمَّم دون النظر في الشيفرة، ويتجنّب تحيّز المنفّذ، ويمكن إعادة استخدامه إذا تغيّر التنفيذ.</li>
<li>الاختبار <strong>Glass box testing (الصندوق الزجاجي)</strong>: استخدم الشيفرة لتوجيه تصميم حالات الاختبار.</li>
<li>تذكّر باختبار <strong>edge cases (الحالات الحديّة)</strong>.</li>
</ul>
<h3 id="debugging-تنقيح-الأخطاء"><bdi><strong>Debugging </bdi>(تنقيح الأخطاء)</strong></h3>
<p><strong>نصائح عامّة:</strong></p>
<ul>
<li>اطبع قيم متغيّراتك.</li>
<li>محرّك البحث في الويب صديقك إذا صادفت خطأً لا تفهمه.</li>
<li>يُظهر <strong>stack trace (أثر المكدّس)</strong> أيّ سطر (أو أسطر) سبّب الخطأ — فاستفد منه.</li>
</ul>
<h3 id="common-error-messages-رسائل-الخطأ-الشائعة"><bdi>Common error messages </bdi>(رسائل الخطأ الشائعة)</h3>
<pre><code class="language-python">test = [<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>]

test[<span class="hljs-number">4</span>]  <span class="hljs-comment"># will throw an IndexError since there doesn&#x27;t exist an element at index 4</span>
<span class="hljs-built_in">int</span>(test)  <span class="hljs-comment"># will throw a TypeError since lists cannot be converted into integer</span>

<span class="hljs-comment"># Any error in Python syntax will throw a SyntaxError</span>
</code></pre>
`,i={book:s,chapter:n,chapterTitle:t,slug:e,title:l,headings:a,html:o};export{s as book,n as chapter,t as chapterTitle,i as default,a as headings,o as html,e as slug,l as title};
