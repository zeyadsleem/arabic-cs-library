const s="mooc",n="part-5",a="الجزء 5: هياكل البيانات",t="3-dictionary",o="القاموس",e=[{depth:2,id:"using-a-dictionary-استخدام-القاموس",text:"Using a dictionary (استخدام القاموس)"},{depth:2,id:"what-can-be-stored-in-a-dictionary-ما-الذي-يمكن-تخزينه-في-القاموس",text:"What can be stored in a dictionary? (ما الذي يمكن تخزينه في القاموس؟)"},{depth:2,id:"how-keys-and-values-work-كيف-تعمل-المفاتيح-والقيم",text:"How keys and values work (كيف تعمل المفاتيح والقيم)"},{depth:2,id:"traversing-a-dictionary-المرور-على-القاموس",text:"Traversing a dictionary (المرور على القاموس)"},{depth:2,id:"some-more-advanced-ways-to-use-dictionaries-بعض-الطرق-الأكثر-تقدما-لاستخدام-القواميس",text:"Some more advanced ways to use dictionaries (بعض الطرق الأكثر تقدّمًا لاستخدام القواميس)"},{depth:2,id:"removing-keys-and-values-from-a-dictionary-إزالة-المفاتيح-والقيم-من-القاموس",text:"Removing keys and values from a dictionary (إزالة المفاتيح والقيم من القاموس)"},{depth:2,id:"using-dictionaries-for-structured-data-استخدام-القواميس-للبيانات-المهيكلة",text:"Using dictionaries for structured data (استخدام القواميس للبيانات المهيكلة)"}],p=`<blockquote>
<p><strong>أهداف التعلّم</strong></p>
<p>بعد إتمام هذا القسم</p>
<ul>
<li>ستألف هيكل بيانات القاموس</li>
<li>ستكون قادرًا على استخدام قاموس بمفاتيح وقيم من أنواع مختلفة</li>
<li>ستعرف كيف تمرّ على محتويات القاموس</li>
<li>ستكون قادرًا على ذكر بعض حالات الاستخدام النموذجية للقواميس</li>
</ul>
</blockquote>
<p>قد تكون القوائم عملية في مواقف كثيرة، لكنها محدودة لأن عناصرها يُوصَل إليها عبر الفهارس؛ 0 و1 و2 وهكذا. فإذا أردت العثور على عنصر ما في قائمة، فسيتعيّن عليك إما معرفة فهرسه، أو في أسوأ الأحوال المرور على القائمة كلها.</p>
<p>ثمة هيكل بيانات محوري آخر في Python هو <strong>dictionary (القاموس)</strong>. وفي القاموس تُفهرَس العناصر بـ<strong>keys (المفاتيح)</strong>. ويقابل كل مفتاح <strong>value (قيمة)</strong>. ويمكن الوصول إلى القيم المخزّنة في القاموس وتغييرها باستخدام المفتاح.</p>
<h2 id="using-a-dictionary-استخدام-القاموس"><bdi>Using a dictionary </bdi>(استخدام القاموس)</h2>
<p>يوضّح المثال التالي كيف يعمل هيكل بيانات القاموس. وهذا قاموس بسيط من الفنلندية إلى الإنجليزية:</p>
<pre><code class="language-python">my_dictionary = {}

my_dictionary[<span class="hljs-string">&quot;apina&quot;</span>] = <span class="hljs-string">&quot;monkey&quot;</span>
my_dictionary[<span class="hljs-string">&quot;banaani&quot;</span>] = <span class="hljs-string">&quot;banana&quot;</span>
my_dictionary[<span class="hljs-string">&quot;cembalo&quot;</span>] = <span class="hljs-string">&quot;harpsichord&quot;</span>

<span class="hljs-built_in">print</span>(<span class="hljs-built_in">len</span>(my_dictionary))
<span class="hljs-built_in">print</span>(my_dictionary)
<span class="hljs-built_in">print</span>(my_dictionary[<span class="hljs-string">&quot;apina&quot;</span>])
</code></pre>
<pre><code>3
{'apina': 'monkey', 'banaani': 'banana', 'cembalo': 'harpsichord'}
monkey
</code></pre>
<p>يُنشئ الرمز <code>{}</code> قاموسًا فارغًا يمكننا الآن إضافة محتوى إليه. وقد أُضيفت ثلاثة أزواج من مفتاح وقيمة: فالمفتاح <code>&quot;apina&quot;</code> يقابل <code>&quot;monkey&quot;</code>، والمفتاح <code>&quot;banaani&quot;</code> يقابل <code>&quot;banana&quot;</code>، والمفتاح <code>&quot;cembalo&quot;</code> يقابل <code>&quot;harpsichord&quot;</code>. وأخيرًا يُطبع عدد أزواج المفتاح والقيمة في القاموس، مع القاموس بأكمله، والقيمة المقابلة للمفتاح <code>&quot;apina&quot;</code>.</p>
<p>وبعد تعريف القاموس يمكننا أيضًا استخدامه مع مُدخَل المستخدم:</p>
<pre><code class="language-python">word = <span class="hljs-built_in">input</span>(<span class="hljs-string">&quot;Please type in a word: &quot;</span>)
<span class="hljs-keyword">if</span> word <span class="hljs-keyword">in</span> my_dictionary:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Translation: &quot;</span>, my_dictionary[word])
<span class="hljs-keyword">else</span>:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Word not found&quot;</span>)
</code></pre>
<p>لاحظ استخدام المعامل <code>in</code> أعلاه. فعند استخدامه على متغيّر من نوع القاموس يتحقّق مما إذا كان المعامل الأول من بين المفاتيح المخزّنة في القاموس. وبحسب المُدخَلات المختلفة قد يطبع هذا البرنامج ما يلي:</p>
<pre><code>Please type in a word: **apina**
Translation: monkey
</code></pre>
<pre><code>Please type in a word: **pöllö**
Word not found
</code></pre>
<h2 id="what-can-be-stored-in-a-dictionary-ما-الذي-يمكن-تخزينه-في-القاموس"><bdi>What can be stored in a dictionary? </bdi>(ما الذي يمكن تخزينه في القاموس؟)</h2>
<p>يُسمّى نوع البيانات قاموسًا، لكنه ليس مضطرًّا لأن يحتوي على السلاسل النصية وحدها. فمثلًا، في القاموس التالي المفاتيح سلاسل نصية أما القيم فهي أعداد صحيحة:</p>
<pre><code class="language-python">results = {}
results[<span class="hljs-string">&quot;Mary&quot;</span>] = <span class="hljs-number">4</span>
results[<span class="hljs-string">&quot;Alice&quot;</span>] = <span class="hljs-number">5</span>
results[<span class="hljs-string">&quot;Larry&quot;</span>] = <span class="hljs-number">2</span>
</code></pre>
<p>وهنا المفاتيح أعداد صحيحة والقيم قوائم:</p>
<pre><code class="language-python">lists = {}
lists[<span class="hljs-number">5</span>] = [<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>]
lists[<span class="hljs-number">42</span>] = [<span class="hljs-number">5</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>]
lists[<span class="hljs-number">100</span>] = [<span class="hljs-number">5</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>]
</code></pre>
<h2 id="how-keys-and-values-work-كيف-تعمل-المفاتيح-والقيم"><bdi>How keys and values work </bdi>(كيف تعمل المفاتيح والقيم)</h2>
<p>لا يمكن أن يظهر أي مفتاح في القاموس أكثر من مرة واحدة. وإذا أضفت مدخلًا بمفتاح موجود أصلًا في القاموس، فستُستبدل القيمة الأصلية المقابلة لذلك المفتاح بالقيمة الجديدة:</p>
<pre><code class="language-python">my_dictionary[<span class="hljs-string">&quot;suuri&quot;</span>] = <span class="hljs-string">&quot;big&quot;</span>
my_dictionary[<span class="hljs-string">&quot;suuri&quot;</span>] = <span class="hljs-string">&quot;large&quot;</span>
<span class="hljs-built_in">print</span>(my_dictionary[<span class="hljs-string">&quot;suuri&quot;</span>])
</code></pre>
<pre><code>large
</code></pre>
<p>يجب أن تكون كل المفاتيح في القاموس <strong>immutable (غير قابلة للتغيير)</strong>. لذا لا يمكن استخدام قائمة مفتاحًا، لأنها قابلة للتغيير. ومثلًا، يؤدي تنفيذ الشيفرة التالية إلى خطأ:</p>
<pre><code class="language-python">my_dictionary[[<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>]] = <span class="hljs-number">5</span>
</code></pre>
<pre><code>TypeError: unhashable type: 'list'
</code></pre>
<blockquote>
<p><strong>جدول التجزئة</strong></p>
<p>لاحظ كلمة 'unhashable' في رسالة الخطأ أعلاه. وهي إشارة إلى طريقة العمل الداخلية لنوع البيانات قاموس. فتخزّن Python محتويات القاموس في <strong>hash table (جدول تجزئة)</strong>. ويُختزل كل مفتاح إلى <strong>hash value (قيمة تجزئة)</strong> تحدّد مكان تخزين المفتاح في ذاكرة الحاسوب. وتشير رسالة الخطأ أعلاه إلى أن القائمة لا يمكن تحويلها إلى قيمة تجزئة، لذا لا يمكن استخدامها مفتاحًا في قاموس.</p>
<p>وستستكشف مقررات <em>هياكل البيانات والخوارزميات</em> جداول التجزئة بمزيد من التفصيل.</p>
</blockquote>
<p>وخلافًا للمفاتيح، يمكن أن تتغيّر <em>القيم</em> المخزّنة في القاموس، لذا يُقبل أي نوع من البيانات قيمةً. ويمكن أيضًا أن تقابل القيمة الواحدة أكثر من مفتاح في القاموس نفسه.</p>
<blockquote>
<p><strong>تمرين برمجي: مضروبة في عشرة</strong></p>
<p>يُرجى كتابة دالة اسمها <code>times_ten(start_index: int, end_index: int)</code>، تُنشئ قاموسًا جديدًا وتعيده. وينبغي أن تكون مفاتيح القاموس هي الأعداد بين <code>start_index</code> و<code>end_index</code> ضمنا</p>
</blockquote>
<p>ينبغي أن تكون القيمة المقابلة لكل مفتاح هي المفتاح مضروبًا في عشرة.</p>
<p>على سبيل المثال:</p>
<pre><code class="language-python">d = times_ten(<span class="hljs-number">3</span>, <span class="hljs-number">6</span>)
<span class="hljs-built_in">print</span>(d)
</code></pre>
<pre><code>{3: 30, 4: 40, 5: 50, 6: 60}
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: المضاريب</strong></p>
<p>يُرجى كتابة دالة اسمها <code>factorials(n: int)</code>، تُعيد مضاريب الأعداد من 1 إلى <code>n</code> في قاموس. فالعدد هو المفتاح، ومضروب ذلك العدد هو القيمة المقابلة له.</p>
</blockquote>
<p>تذكير: يُكتب مضروب العدد <code>n</code> على الصورة <code>n</code>! ويُحسب بضرب العدد في كل عدد صحيح أصغر منه. فمثلًا، مضروب العدد 4 هو 4 * 3 * 2 * 1 = 24.</p>
<p>مثال على الدالة أثناء عملها:</p>
<pre><code class="language-python">k = factorials(<span class="hljs-number">5</span>)
<span class="hljs-built_in">print</span>(k[<span class="hljs-number">1</span>])
<span class="hljs-built_in">print</span>(k[<span class="hljs-number">3</span>])
<span class="hljs-built_in">print</span>(k[<span class="hljs-number">5</span>])
</code></pre>
<pre><code>1
6
120
</code></pre>
<h2 id="traversing-a-dictionary-المرور-على-القاموس"><bdi>Traversing a dictionary </bdi>(المرور على القاموس)</h2>
<p>يمكن استخدام الحلقة المألوفة <code>for item in collection</code> للمرور على القاموس أيضًا. وعند استخدامها على القاموس مباشرة تمرّ الحلقة على المفاتيح المخزّنة فيه واحدًا واحدًا. وفي المثال التالي تُطبع كل المفاتيح والقيم المخزّنة في القاموس:</p>
<pre><code class="language-python">my_dictionary = {}

my_dictionary[<span class="hljs-string">&quot;apina&quot;</span>] = <span class="hljs-string">&quot;monkey&quot;</span>
my_dictionary[<span class="hljs-string">&quot;banaani&quot;</span>] = <span class="hljs-string">&quot;banana&quot;</span>
my_dictionary[<span class="hljs-string">&quot;cembalo&quot;</span>] = <span class="hljs-string">&quot;harpsichord&quot;</span>

<span class="hljs-keyword">for</span> key <span class="hljs-keyword">in</span> my_dictionary:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;key:&quot;</span>, key)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;value:&quot;</span>, my_dictionary[key])
</code></pre>
<pre><code>key: apina
value: monkey
key: banaani
value: banana
key: cembalo
value: harpsichord
</code></pre>
<p>تحتاج أحيانًا إلى المرور على محتويات القاموس بأكملها. ويُعيد التابع <code>items</code> كل المفاتيح والقيم المخزّنة في القاموس، زوجًا واحدًا في كل مرة:</p>
<pre><code class="language-python">
<span class="hljs-keyword">for</span> key, value <span class="hljs-keyword">in</span> my_dictionary.items():
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;key:&quot;</span>, key)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;value:&quot;</span>, value)
</code></pre>
<p>لعلك لاحظت في الأمثلة أعلاه أن المفاتيح تُعالَج بالترتيب نفسه الذي أُضيفت به إلى القاموس. وبما أن المفاتيح تُعالَج استنادًا إلى قيمة تجزئة، فلا ينبغي عادةً أن يهمّ الترتيب في التطبيقات. بل إن الترتيب في كثير من إصدارات Python الأقدم ليس مضمونًا أن يتبع زمن الإدراج.</p>
<h2 id="some-more-advanced-ways-to-use-dictionaries-بعض-الطرق-الأكثر-تقدما-لاستخدام-القواميس"><bdi>Some more advanced ways to use dictionaries </bdi>(بعض الطرق الأكثر تقدّمًا لاستخدام القواميس)</h2>
<p>لنلقِ نظرة على قائمة كلمات:</p>
<pre><code class="language-python">word_list = [
  <span class="hljs-string">&quot;banana&quot;</span>, <span class="hljs-string">&quot;milk&quot;</span>, <span class="hljs-string">&quot;beer&quot;</span>, <span class="hljs-string">&quot;cheese&quot;</span>, <span class="hljs-string">&quot;sourmilk&quot;</span>, <span class="hljs-string">&quot;juice&quot;</span>, <span class="hljs-string">&quot;sausage&quot;</span>,
  <span class="hljs-string">&quot;tomato&quot;</span>, <span class="hljs-string">&quot;cucumber&quot;</span>, <span class="hljs-string">&quot;butter&quot;</span>, <span class="hljs-string">&quot;margarine&quot;</span>, <span class="hljs-string">&quot;cheese&quot;</span>, <span class="hljs-string">&quot;sausage&quot;</span>,
  <span class="hljs-string">&quot;beer&quot;</span>, <span class="hljs-string">&quot;sourmilk&quot;</span>, <span class="hljs-string">&quot;sourmilk&quot;</span>, <span class="hljs-string">&quot;butter&quot;</span>, <span class="hljs-string">&quot;beer&quot;</span>, <span class="hljs-string">&quot;chocolate&quot;</span>
]
</code></pre>
<p>نودّ تحليل قائمة الكلمات هذه بطرق مختلفة. فمثلًا نودّ معرفة عدد مرات ظهور كل كلمة في القائمة.</p>
<p>قد يكون القاموس أداة مفيدة في إدارة هذا النوع من المعلومات. وفي المثال أدناه نمرّ على عناصر القائمة واحدًا واحدًا. وباستخدام كلمات القائمة مفاتيحَ في قاموس جديد، تكون القيمة المقابلة لكل مفتاح هي عدد مرات ظهور الكلمة:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">counts</span>(<span class="hljs-params">my_list</span>):
    words = {}
    <span class="hljs-keyword">for</span> word <span class="hljs-keyword">in</span> my_list:
        <span class="hljs-comment"># if the word is not yet in the dictionary, initialize the value to zero</span>
        <span class="hljs-keyword">if</span> word <span class="hljs-keyword">not</span> <span class="hljs-keyword">in</span> words:
            words[word] = <span class="hljs-number">0</span>
        <span class="hljs-comment"># increment the value</span>
        words[word] += <span class="hljs-number">1</span>
    <span class="hljs-keyword">return</span> words

<span class="hljs-comment"># call the function</span>
<span class="hljs-built_in">print</span>(counts(word_list))
</code></pre>
<p>يطبع البرنامج ما يلي:</p>
<pre><code>{'banana': 1, 'milk': 1, 'beer': 3, 'cheese': 2, 'sourmilk': 3, 'juice': 1, 'sausage': 2, 'tomato': 1, 'cucumber': 1, 'butter': 2, 'margarine': 1, 'chocolate': 1}
</code></pre>
<p>ماذا لو أردنا تصنيف الكلمات بحسب الحرف الأول في كل كلمة؟ إحدى طرق تحقيق ذلك استخدام القواميس:</p>
<pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">categorize_by_initial</span>(<span class="hljs-params">my_list</span>):
    groups = {}
    <span class="hljs-keyword">for</span> word <span class="hljs-keyword">in</span> my_list:
        initial = word[<span class="hljs-number">0</span>]
        <span class="hljs-comment"># initialize a new list when the letter is first encountered</span>
        <span class="hljs-keyword">if</span> initial <span class="hljs-keyword">not</span> <span class="hljs-keyword">in</span> groups:
            groups[initial] = []
        <span class="hljs-comment"># add the word to the appropriate list</span>
        groups[initial].append(word)
    <span class="hljs-keyword">return</span> groups

groups = categorize_by_initial(word_list)

<span class="hljs-keyword">for</span> key, value <span class="hljs-keyword">in</span> groups.items():
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;words beginning with <span class="hljs-subst">{key}</span>:&quot;</span>)
    <span class="hljs-keyword">for</span> word <span class="hljs-keyword">in</span> value:
        <span class="hljs-built_in">print</span>(word)
</code></pre>
<p>بنية الدالة شبيهة جدًّا بالتمرين السابق، لكن القيم المقابلة للمفاتيح هذه المرة قوائم. ويطبع البرنامج ما يلي:</p>
<pre><code>words beginning with b:
banana
beer
butter
beer
butter
beer
words beginning with m:
milk
margarine
words beginning with c:
cheese
cucumber
cheese
chocolate
words beginning with s:
sourmilk
sausage
sausage
sourmilk
sourmilk
words beginning with j:
juice
words beginning with t:
tomato
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: مدرّج تكرار</strong></p>
<p>يُرجى كتابة دالة اسمها <code>histogram</code>، تأخذ سلسلة نصية وسيطًا لها. وينبغي للدالة أن تطبع <strong>histogram (مخطّطًا تكرارًا)</strong> يمثّل عدد مرات ظهور كل حرف في السلسلة النصية. وينبغي تمثيل كل ظهور لحرف بنجمة على السطر الخاص بذلك الحرف.</p>
</blockquote>
<p>فمثلًا، ينبغي أن يطبع استدعاء الدالة <code>histogram(&quot;abba&quot;)</code> ما يلي</p>
<pre><code>a **
b **
</code></pre>
<p>بينما ينبغي أن يطبع <code>histogram(&quot;statistically&quot;)</code> ما يلي</p>
<pre><code>s **
t ***
a **
i **
c *
l **
y *
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: دفتر الهاتف، الإصدار 1</strong></p>
<p>يُرجى كتابة تطبيق دفتر هاتف. وينبغي أن يعمل كما يلي:</p>
</blockquote>
<pre><code>command (1 search, 2 add, 3 quit): **2**
name: **peter**
number: **040-5466745**
ok!
command (1 search, 2 add, 3 quit): **2**
name: **emily**
number: **045-1212344**
ok!
command (1 search, 2 add, 3 quit): **1**
name: **peter**
040-5466745
command (1 search, 2 add, 3 quit): **1**
name: **mary**
no number
command (1 search, 2 add, 3 quit): **2**
name: **peter**
number: **09-22223333**
ok!
command (1 search, 2 add, 3 quit): **1**
name: **peter**
09-22223333
command (1 search, 2 add, 3 quit): **3**
quitting...
</code></pre>
<p>كما ترى أعلاه، لا يمكن ربط كل اسم إلا برقم واحد فقط. فإذا أُضيف مدخل جديد بالاسم نفسه، فسيُستبدل الرقم المرتبط بالمدخل القديم بالرقم الجديد.</p>
<p><strong>ملاحظة:</strong> لا يطلب منك هذا التمرين كتابة أي دوال، لذا يجب أن <strong>لا</strong> تضع أي شيفرة داخل كتلة <code>if __name__ == &quot;__main__&quot;</code>.</p>
<blockquote>
<p><strong>تمرين برمجي: دفتر الهاتف، الإصدار 2</strong> <span class="content-anchor" id="programming-exercise-phone-book-version-2"></span></p>
<p>يُرجى كتابة نسخة محسّنة من تطبيق دفتر الهاتف. وينبغي أن يستوعب كل مدخل الآن عدة أرقام هاتف. وينبغي أن يعمل التطبيق فيما عدا ذلك تمامًا كما سبق، لكن ينبغي هذه المرة طباعة <em>كل</em> الأرقام المرتبطة بالاسم.</p>
</blockquote>
<pre><code>command (1 search, 2 add, 3 quit): **2**
name: **peter**
number: **040-5466745**
ok!
command (1 search, 2 add, 3 quit): **2**
name: **emily**
number: **045-1212344**
ok!
command (1 search, 2 add, 3 quit): **1**
name: **peter**
040-5466745
command (1 search, 2 add, 3 quit): **1**
name: **mary**
no number
command (1 search, 2 add, 3 quit): **2**
name: **peter**
number: **09-22223333**
ok!
command (1 search, 2 add, 3 quit): **1**
name: **peter**
040-5466745
09-22223333
command (1 search, 2 add, 3 quit): **3**
quitting...
</code></pre>
<h2 id="removing-keys-and-values-from-a-dictionary-إزالة-المفاتيح-والقيم-من-القاموس"><bdi>Removing keys and values from a dictionary </bdi>(إزالة المفاتيح والقيم من القاموس)</h2>
<p>يمكنك بالطبع إزالة أزواج المفتاح والقيمة من القاموس أيضًا. ثمة طريقتان لتحقيق ذلك. والأولى هي الأمر <code>del</code>:</p>
<pre><code class="language-python">staff = {<span class="hljs-string">&quot;Alan&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>, <span class="hljs-string">&quot;Emily&quot;</span>: <span class="hljs-string">&quot;professor&quot;</span>, <span class="hljs-string">&quot;David&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>}
<span class="hljs-keyword">del</span> staff[<span class="hljs-string">&quot;David&quot;</span>]
<span class="hljs-built_in">print</span>(staff)
</code></pre>
<pre><code>{'Alan': 'lecturer', 'Emily': 'professor'}
</code></pre>
<p>إذا حاولت استخدام أمر <code>del</code> لحذف مفتاح غير موجود في القاموس، فسيحدث خطأ:</p>
<pre><code class="language-python">staff = {<span class="hljs-string">&quot;Alan&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>, <span class="hljs-string">&quot;Emily&quot;</span>: <span class="hljs-string">&quot;professor&quot;</span>, <span class="hljs-string">&quot;David&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>}
<span class="hljs-keyword">del</span> staff[<span class="hljs-string">&quot;Paul&quot;</span>]
</code></pre>
<pre><code>&gt;&gt;&gt; del staff[&quot;Paul&quot;]
Traceback (most recent call last):
  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;
KeyError: 'Paul'
</code></pre>
<p>لذا، قبل حذف مفتاح ينبغي أن تتحقّق من أنه موجود في القاموس:</p>
<pre><code class="language-python">staff = {<span class="hljs-string">&quot;Alan&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>, <span class="hljs-string">&quot;Emily&quot;</span>: <span class="hljs-string">&quot;professor&quot;</span>, <span class="hljs-string">&quot;David&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>}
<span class="hljs-keyword">if</span> <span class="hljs-string">&quot;Paul&quot;</span> <span class="hljs-keyword">in</span> staff:
  <span class="hljs-keyword">del</span> staff[<span class="hljs-string">&quot;Paul&quot;</span>]
  <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Deleted&quot;</span>)
<span class="hljs-keyword">else</span>:
  <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;This person is not a staff member&quot;</span>)
</code></pre>
<p>الطريقة الأخرى لحذف المدخلات في القاموس هي التابع <code>pop</code>:</p>
<pre><code class="language-python">staff = {<span class="hljs-string">&quot;Alan&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>, <span class="hljs-string">&quot;Emily&quot;</span>: <span class="hljs-string">&quot;professor&quot;</span>, <span class="hljs-string">&quot;David&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>}
deleted = staff.pop(<span class="hljs-string">&quot;David&quot;</span>)
<span class="hljs-built_in">print</span>(staff)
<span class="hljs-built_in">print</span>(deleted, <span class="hljs-string">&quot;deleted&quot;</span>)
</code></pre>
<pre><code>{'Alan': 'lecturer', 'Emily': 'professor'}
lecturer deleted
</code></pre>
<p>كما ترى أعلاه، يُعيد <code>pop</code> أيضًا القيمة من المدخل المحذوف.</p>
<p>افتراضيًّا، سيتسبّب <code>pop</code> أيضًا في خطأ إذا حاولت حذف مفتاح غير موجود في القاموس. ويمكن تجنّب ذلك بإعطاء التابع وسيطًا ثانيًا يحوي <em>قيمة إرجاع افتراضية</em>. وتُعاد هذه القيمة في حال عدم العثور على المفتاح في القاموس. وستفي القيمة الخاصة في Python وهي <code>None</code> بالغرض هنا:</p>
<pre><code class="language-python">staff = {<span class="hljs-string">&quot;Alan&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>, <span class="hljs-string">&quot;Emily&quot;</span>: <span class="hljs-string">&quot;professor&quot;</span>, <span class="hljs-string">&quot;David&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>}
deleted = staff.pop(<span class="hljs-string">&quot;Paul&quot;</span>, <span class="hljs-literal">None</span>)
<span class="hljs-keyword">if</span> deleted == <span class="hljs-literal">None</span>:
  <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;This person is not a staff member&quot;</span>)
<span class="hljs-keyword">else</span>:
  <span class="hljs-built_in">print</span>(deleted, <span class="hljs-string">&quot;deleted&quot;</span>)
</code></pre>
<pre><code>This person is not a staff member
</code></pre>
<p>ملاحظة: إذا احتجت إلى حذف محتويات القاموس بأكمله، وحاولت فعل ذلك بحلقة for، هكذا</p>
<pre><code class="language-python">staff = {<span class="hljs-string">&quot;Alan&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>, <span class="hljs-string">&quot;Emily&quot;</span>: <span class="hljs-string">&quot;professor&quot;</span>, <span class="hljs-string">&quot;David&quot;</span>: <span class="hljs-string">&quot;lecturer&quot;</span>}
<span class="hljs-keyword">for</span> key <span class="hljs-keyword">in</span> staff:
  <span class="hljs-keyword">del</span> staff[key]
</code></pre>
<p>فستتلقّى رسالة خطأ:</p>
<pre><code>RuntimeError: dictionary changed size during iteration
</code></pre>
<p>عند المرور على مجموعة بحلقة <code>for</code>، لا يجوز أن تتغيّر المحتويات أثناء تنفيذ الحلقة.</p>
<p>لحسن الحظ، هناك تابع في القاموس مخصّص لهذا الغرض تحديدًا:</p>
<pre><code class="language-python">staff.clear()
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: قلب قاموس</strong></p>
<p>يُرجى كتابة دالة اسمها <code>invert(dictionary: dict)</code>، تأخذ قاموسًا وسيطًا لها. وينبغي قلب القاموس في مكانه بحيث تصبح القيم مفاتيح والمفاتيح قيمًا.</p>
</blockquote>
<p>مثال على استخدامه:</p>
<pre><code class="language-python">s = {<span class="hljs-number">1</span>: <span class="hljs-string">&quot;first&quot;</span>, <span class="hljs-number">2</span>: <span class="hljs-string">&quot;second&quot;</span>, <span class="hljs-number">3</span>: <span class="hljs-string">&quot;third&quot;</span>, <span class="hljs-number">4</span>: <span class="hljs-string">&quot;fourth&quot;</span>}
invert(s)
<span class="hljs-built_in">print</span>(s)
</code></pre>
<pre><code>{&quot;first&quot;: 1, &quot;second&quot;: 2, &quot;third&quot;: 3, &quot;fourth&quot;: 4}
</code></pre>
<p><strong>ملاحظة:</strong> تنطبق المبادئ المتعلّقة بالقوائم المشروحة <a href="/arabic-cs-library/book/mooc/part-5/2-references#using-lists-as-parameters-in-functions">هنا</a> على القواميس التي تُمرَّر وسائط أيضًا.</p>
<p>إذا واجهت صعوبة في إتمام هذا التمرين، فقد تساعدك <a href="http://www.pythontutor.com/visualize.html#mode=edit">أداة التصوير المرئي</a> على فهم ما تفعله شيفرتك وما لا تفعله.</p>
<blockquote>
<p><strong>تمرين برمجي: الأرقام مكتوبة بالحروف</strong></p>
<p>يُرجى كتابة دالة اسمها <code>dict_of_numbers()</code>، تُعيد قاموسًا جديدًا. وينبغي أن تكون الأعداد من 0 إلى 99 مفاتيحه. وينبغي أن تكون القيمة المرتبطة بكل مفتاح هي العدد مكتوبًا بالكلمات. يُرجى الاطلاع على المثال أدناه:</p>
</blockquote>
<pre><code class="language-python">numbers = dict_of_numbers()
<span class="hljs-built_in">print</span>(numbers[<span class="hljs-number">2</span>])
<span class="hljs-built_in">print</span>(numbers[<span class="hljs-number">11</span>])
<span class="hljs-built_in">print</span>(numbers[<span class="hljs-number">45</span>])
<span class="hljs-built_in">print</span>(numbers[<span class="hljs-number">99</span>])
<span class="hljs-built_in">print</span>(numbers[<span class="hljs-number">0</span>])
</code></pre>
<pre><code>two
eleven
forty-five
ninety-nine
zero
</code></pre>
<p>ملاحظة: يُرجى ألا تصوغ كل عدد مكتوب بالكلمات يدويًّا. فكّر كيف يمكنك استخدام الحلقات والقواميس في حلك.</p>
<h2 id="using-dictionaries-for-structured-data-استخدام-القواميس-للبيانات-المهيكلة"><bdi>Using dictionaries for structured data </bdi>(استخدام القواميس للبيانات المهيكلة)</h2>
<p>القواميس مفيدة جدًّا لتنظيم البيانات. وستُنشئ الشيفرة التالية قاموسًا يحوي بعض البيانات الشخصية:</p>
<pre><code class="language-python">person = {<span class="hljs-string">&quot;name&quot;</span>: <span class="hljs-string">&quot;Pippa Python&quot;</span>, <span class="hljs-string">&quot;height&quot;</span>: <span class="hljs-number">154</span>, <span class="hljs-string">&quot;weight&quot;</span>: <span class="hljs-number">61</span>, <span class="hljs-string">&quot;age&quot;</span>: <span class="hljs-number">44</span>}
</code></pre>
<p>وهذا يعني أن لدينا هنا شخصًا اسمه Pippa Python، طوله 154، ووزنه 61، وعمره 44. ويمكن تخزين المعلومات نفسها في متغيّرات بالقدر نفسه من السهولة:</p>
<pre><code class="language-python">name = <span class="hljs-string">&quot;Pippa Python&quot;</span>
height = <span class="hljs-number">154</span>
weight = <span class="hljs-number">61</span>
age = <span class="hljs-number">44</span>
</code></pre>
<p>ميزة القاموس أنه مجموعة. فهو يجمع بيانات مترابطة تحت متغيّر واحد، لذا يسهل الوصول إلى مكوّناته المختلفة. وتوفّر القائمة الميزة نفسها:</p>
<pre><code class="language-python">person = [<span class="hljs-string">&quot;Pippa Python&quot;</span>, <span class="hljs-number">153</span>, <span class="hljs-number">61</span>, <span class="hljs-number">44</span>]
</code></pre>
<p>مع القوائم سيكون على المبرمج أن يتذكّر ما هو مخزّن عند كل فهرس في القائمة. فليس هناك ما يشير إلى أن <code>person[2]</code> يحتوي على الوزن و<code>person[3]</code> على عمر الشخص. وعند استخدام قاموس تُتجنّب هذه المشكلة، إذ يُوصَل إلى كل جزء من البيانات عبر مفتاح مسمّى.</p>
<p>وبافتراض أننا عرّفنا عدة أشخاص بالصيغة نفسها، يمكننا الوصول إلى بياناتهم على النحو التالي:</p>
<pre><code class="language-python">person1 = {<span class="hljs-string">&quot;name&quot;</span>: <span class="hljs-string">&quot;Pippa Python&quot;</span>, <span class="hljs-string">&quot;height&quot;</span>: <span class="hljs-number">154</span>, <span class="hljs-string">&quot;weight&quot;</span>: <span class="hljs-number">61</span>, <span class="hljs-string">&quot;age&quot;</span>: <span class="hljs-number">44</span>}
person2 = {<span class="hljs-string">&quot;name&quot;</span>: <span class="hljs-string">&quot;Peter Pythons&quot;</span>, <span class="hljs-string">&quot;height&quot;</span>: <span class="hljs-number">174</span>, <span class="hljs-string">&quot;weight&quot;</span>: <span class="hljs-number">103</span>, <span class="hljs-string">&quot;age&quot;</span>: <span class="hljs-number">31</span>}
person3 = {<span class="hljs-string">&quot;name&quot;</span>: <span class="hljs-string">&quot;Pedro Python&quot;</span>, <span class="hljs-string">&quot;height&quot;</span>: <span class="hljs-number">191</span>, <span class="hljs-string">&quot;weight&quot;</span>: <span class="hljs-number">71</span>, <span class="hljs-string">&quot;age&quot;</span>: <span class="hljs-number">14</span>}

people = [person1, person2, person3]

<span class="hljs-keyword">for</span> person <span class="hljs-keyword">in</span> people:
    <span class="hljs-built_in">print</span>(person[<span class="hljs-string">&quot;name&quot;</span>])

combined_height = <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> person <span class="hljs-keyword">in</span> people:
    combined_height += person[<span class="hljs-string">&quot;height&quot;</span>]

<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;The average height is&quot;</span>, combined_height / <span class="hljs-built_in">len</span>(people))
</code></pre>
<pre><code>Pippa Python
Peter Pythons
Pedro Python
The average height is 173.0
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: قاعدة بيانات الأفلام</strong></p>
<p>يُرجى كتابة دالة اسمها <code>add_movie(database: list, name: str, director: str, year: int, runtime: int)</code>، تضيف كائن فيلم جديد إلى قاعدة بيانات أفلام.</p>
</blockquote>
<p>قاعدة البيانات قائمة، وكل كائن فيلم في القائمة قاموس. وينبغي أن يحوي القاموس المفاتيح التالية.</p>
<ul>
<li>name</li>
<li>director</li>
<li>year</li>
<li>runtime</li>
</ul>
<p>وتُعطى القيم المرتبطة بهذه المفاتيح وسائط للدالة.</p>
<p>مثال على استخدامه:</p>
<pre><code class="language-python">database = []
add_movie(database, <span class="hljs-string">&quot;Gone with the Python&quot;</span>, <span class="hljs-string">&quot;Victor Pything&quot;</span>, <span class="hljs-number">2017</span>, <span class="hljs-number">116</span>)
add_movie(database, <span class="hljs-string">&quot;Pythons on a Plane&quot;</span>, <span class="hljs-string">&quot;Renny Pytholin&quot;</span>, <span class="hljs-number">2001</span>, <span class="hljs-number">94</span>)
<span class="hljs-built_in">print</span>(database)
</code></pre>
<pre><code>[{&quot;name&quot;: &quot;Gone with the Python&quot;, &quot;director&quot;: &quot;Victor Pything&quot;, &quot;year&quot;: 2017, &quot;runtime&quot;: 116}, {&quot;name&quot;: &quot;Pythons on a Plane&quot;, &quot;director&quot;: &quot;Renny Pytholin&quot;, &quot;year&quot;: 2001, &quot;runtime&quot;: 94}]
</code></pre>
<blockquote>
<p><strong>تمرين برمجي: البحث عن الأفلام</strong></p>
<p>يُرجى كتابة دالة اسمها <code>find_movies(database: list, search_term: str)</code>، تعالج قاعدة بيانات الأفلام المنشأة في التمرين السابق. وينبغي للدالة أن تصوغ قائمة جديدة تحوي فقط الأفلام التي يشمل عنوانها الكلمة المبحوث عنها. ولا تهمّ هنا حالة الأحرف. فالبحث عن <code>ana</code> ينبغي أن يعيد قائمة تحوي كلًّا من <code>Anaconda</code> و<code>Management</code>.</p>
</blockquote>
<p>مثال على استخدامه:</p>
<pre><code class="language-python">database = [{<span class="hljs-string">&quot;name&quot;</span>: <span class="hljs-string">&quot;Gone with the Python&quot;</span>, <span class="hljs-string">&quot;director&quot;</span>: <span class="hljs-string">&quot;Victor Pything&quot;</span>, <span class="hljs-string">&quot;year&quot;</span>: <span class="hljs-number">2017</span>, <span class="hljs-string">&quot;runtime&quot;</span>: <span class="hljs-number">116</span>},
{<span class="hljs-string">&quot;name&quot;</span>: <span class="hljs-string">&quot;Pythons on a Plane&quot;</span>, <span class="hljs-string">&quot;director&quot;</span>: <span class="hljs-string">&quot;Renny Pytholin&quot;</span>, <span class="hljs-string">&quot;year&quot;</span>: <span class="hljs-number">2001</span>, <span class="hljs-string">&quot;runtime&quot;</span>: <span class="hljs-number">94</span>},
{<span class="hljs-string">&quot;name&quot;</span>: <span class="hljs-string">&quot;Dawn of the Dead Programmers&quot;</span>, <span class="hljs-string">&quot;director&quot;</span>: <span class="hljs-string">&quot;M. Night Python&quot;</span>, <span class="hljs-string">&quot;year&quot;</span>: <span class="hljs-number">2011</span>, <span class="hljs-string">&quot;runtime&quot;</span>: <span class="hljs-number">101</span>}]

my_movies = find_movies(database, <span class="hljs-string">&quot;python&quot;</span>)
<span class="hljs-built_in">print</span>(my_movies)
</code></pre>
<pre><code>[{&quot;name&quot;: &quot;Gone with the Python&quot;, &quot;director&quot;: &quot;Victor Pything&quot;, &quot;year&quot;: 2017, &quot;runtime&quot;: 116}, {&quot;name&quot;: &quot;Pythons on a Plane&quot;, &quot;director&quot;: &quot;Renny Pytholin&quot;, &quot;year&quot;: 2001, &quot;runtime&quot;: 94}]
</code></pre>
<p>في هذه المرحلة من الدورة، يمكنك اختيار المشاركة في دراسة بحثية متعلّقة بتعلّم البرمجة. والمشاركة طوعية، ولا يمكن التعرّف على المشاركين الأفراد من البيانات المجموعة في الدراسة. ويمكنك الانسحاب من التجربة في أي وقت بحرية. <a href="https://runestone.academy/ns/books/published/p3pt/index.html">اضغط هنا لبدء الدراسة!</a></p>
<!---
اختبار لمراجعة محتويات هذا القسم:

> **اختبار:** (مكون تفاعلي غير متاح في النسخة الثابتة - ID: 6361eeca-a2e2-5577-892c-749706d754f0)

-->
`,l={book:s,chapter:n,chapterTitle:a,slug:t,title:o,headings:e,html:p};export{s as book,n as chapter,a as chapterTitle,l as default,e as headings,p as html,t as slug,o as title};
