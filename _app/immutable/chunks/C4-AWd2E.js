const s="ocaml-manual",a="ch01",n="اللغة الأساسية",l="index",p="1 The core language (اللغة الأساسية)",e=[{depth:2,id:"11-basics-الأساسيات",text:"1.1 Basics (الأساسيات)"},{depth:2,id:"12-data-types-أنواع-البيانات",text:"1.2 Data types (أنواع البيانات)"},{depth:2,id:"13-functions-as-values-الدوال-كقيم",text:"1.3 Functions as values (الدوال كقيم)"},{depth:2,id:"14-records-and-variants-السجلات-والمتغيرات",text:"1.4 Records and variants (السجلات والمتغيّرات)"},{depth:3,id:"141-record-and-variant-disambiguation-إزالة-الالتباس-بين-السجلات-والمتغيرات",text:"1.4.1 Record and variant disambiguation (إزالة الالتباس بين السجلات والمتغيّرات)"},{depth:2,id:"15-imperative-features-الميزات-الأمرية",text:"1.5 Imperative features (الميزات الأمرية)"},{depth:2,id:"16-exceptions-الاستثناءات",text:"1.6 Exceptions (الاستثناءات)"},{depth:2,id:"17-lazy-expressions-التعابير-الكسولة",text:"1.7 Lazy expressions (التعابير الكسولة)"},{depth:2,id:"18-symbolic-processing-of-expressions-المعالجة-الرمزية-للتعبيرات",text:"1.8 Symbolic processing of expressions (المعالجة الرمزية للتعبيرات)"},{depth:2,id:"19-pretty-printing-الطباعة-الجميلة",text:"1.9 Pretty-printing (الطباعة الجميلة)"},{depth:2,id:"110-printf-formats-صيغ-printf",text:"1.10 Printf formats (صيغ Printf)"},{depth:2,id:"111-standalone-ocaml-programs-برامج-ocaml-المستقلة",text:"1.11 Standalone OCaml programs (برامج OCaml المستقلة)"}],t=`<h1><bdi>1 The core language </bdi>(اللغة الأساسية)</h1>
<p>هذا الجزء من الدليل مقدّمة تعليمية إلى لغة OCaml. نفترض فيه إلمامًا جيدًا بالبرمجة بلغة تقليدية (كـ C أو Java مثلًا)، لكن لا نطلب أي خبرة سابقة بلغات البرمجة الوظيفية. يعرّفنا هذا الفصل باللغة الأساسية، ويعالج الفصل 2 نظام الوحدات، والفصل 3 الميزات الكائنية، والفصل 4 الوسائط المُعنونة، والفصل 5 المتغيّرات متعدّدة الأشكال، والفصل 6 حدود تعدّد الأشكال، ويقدّم الفصل 8 بعض الأمثلة المتقدّمة.</p>
<h2 id="11-basics-الأساسيات"><bdi>1.1 Basics </bdi>(الأساسيات)</h2>
<p>نستعمل في هذه النظرة العامة إلى OCaml النظام التفاعلي، الذي يُشغَّل بتنفيذ <code>ocaml</code> من صدفة Unix أو من موجّه أوامر Windows. ويُعرض هذا الدرس على هيئة نسخة حرفية من جلسة مع النظام التفاعلي: الأسطر التي تبدأ بـ <code>#</code> تمثّل ما يدخله المستخدم، وردود النظام تُطبع تحتها دون علامة <code>#</code> بادئة.</p>
<p>يكتب المستخدم في النظام التفاعلي عبارات OCaml منتهية بـ <code>;;</code> استجابةً لمحثّ <code>#</code>، فيترجمها النظام فورًا وينفّذها ويطبع ناتج التقييم. والعبارات إمّا تعابير بسيطة، وإمّا تعريفات <code>let</code> لمعرّفات (قيمًا كانت أو دوالًّا).</p>
<pre><code class="language-ocaml"># <span class="hljs-number">1</span> + <span class="hljs-number">2</span> * <span class="hljs-number">3</span>;;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">7</span>

# <span class="hljs-keyword">let</span> pi = <span class="hljs-number">4.0</span> *. atan <span class="hljs-number">1.0</span>;;

<span class="hljs-keyword">val</span> pi : <span class="hljs-built_in">float</span> = <span class="hljs-number">3.14159265358979312</span>

# <span class="hljs-keyword">let</span> square x = x *. x;;

<span class="hljs-keyword">val</span> square : <span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">float</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# square (sin pi) +. square (cos pi);;

- : <span class="hljs-built_in">float</span> = <span class="hljs-number">1.</span>
</code></pre>
<p>يحسب نظام OCaml القيمة والنوع معًا لكل عبارة. ولا تحتاج وسائط الدوال نفسها إلى تصريح صريح بأنواعها: إذ يستنتج النظام أنواعها من طريقة استعمالها داخل الدالة. ولاحظ أيضًا أنّ الأعداد الصحيحة وأعداد الفاصلة العائمة نوعان مختلفان لهما معاملات مختلفة: فالمعاملان <code>+</code> و<code>*</code> يعملان على الأعداد الصحيحة، بينما يعمل <code>+.</code> و<code>*.</code> على أعداد الفاصلة العائمة.</p>
<pre><code class="language-ocaml"># <span class="hljs-number">1.0</span> * <span class="hljs-number">2</span>;;

<span class="hljs-type">Error</span>: <span class="hljs-type">The</span> constant <span class="hljs-number">1.0</span> has <span class="hljs-keyword">type</span> <span class="hljs-built_in">float</span> but an expression was expected <span class="hljs-keyword">of</span> <span class="hljs-keyword">type</span>
         <span class="hljs-built_in">int</span>
</code></pre>
<p>وتُعرَّف الدوال التعاودية بالربط <code>let rec</code>:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> fib n =
    <span class="hljs-keyword">if</span> n &lt; <span class="hljs-number">2</span> <span class="hljs-keyword">then</span> n <span class="hljs-keyword">else</span> fib (n - <span class="hljs-number">1</span>) + fib (n - <span class="hljs-number">2</span>);;

<span class="hljs-keyword">val</span> fib : <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# fib <span class="hljs-number">10</span>;;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">55</span>
</code></pre>
<h2 id="12-data-types-أنواع-البيانات"><bdi>1.2 Data types </bdi>(أنواع البيانات)</h2>
<p>إلى جانب الأعداد الصحيحة وأعداد الفاصلة العائمة، يوفّر OCaml أنواع البيانات الأساسية المعتادة:</p>
<ul>
<li>القيم المنطقية</li>
</ul>
<pre><code class="language-ocaml"># (<span class="hljs-number">1</span> &lt; <span class="hljs-number">2</span>) = <span class="hljs-literal">false</span>;;

- : <span class="hljs-built_in">bool</span> = <span class="hljs-literal">false</span>

# <span class="hljs-keyword">let</span> one = <span class="hljs-keyword">if</span> <span class="hljs-literal">true</span> <span class="hljs-keyword">then</span> <span class="hljs-number">1</span> <span class="hljs-keyword">else</span> <span class="hljs-number">2</span>;;

<span class="hljs-keyword">val</span> one : <span class="hljs-built_in">int</span> = <span class="hljs-number">1</span>
</code></pre>
<ul>
<li>المحارف</li>
</ul>
<pre><code class="language-ocaml">#  <span class="hljs-string">&#x27;a&#x27;</span>;;

- : <span class="hljs-built_in">char</span> = <span class="hljs-string">&#x27;a&#x27;</span>

#  int_of_char <span class="hljs-string">&#x27;\\n&#x27;</span>;;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">10</span>
</code></pre>
<ul>
<li>سلاسل المحارف غير القابلة للتعديل</li>
</ul>
<pre><code class="language-ocaml"># <span class="hljs-string">&quot;Hello&quot;</span> ^ <span class="hljs-string">&quot; &quot;</span> ^ <span class="hljs-string">&quot;world&quot;</span>;;

- : <span class="hljs-built_in">string</span> = <span class="hljs-string">&quot;Hello world&quot;</span>

# {|<span class="hljs-type">This</span> is a quoted <span class="hljs-built_in">string</span>, here, neither \\ nor <span class="hljs-string">&quot; are special characters|};;

- : string =
&quot;</span><span class="hljs-type">This</span> is a quoted <span class="hljs-built_in">string</span>, here, neither \\\\ nor \\<span class="hljs-string">&quot; are special characters&quot;</span>

# {|<span class="hljs-string">&quot;\\\\&quot;</span>|}=<span class="hljs-string">&quot;\\&quot;\\\\\\\\\\&quot;&quot;</span>;;

- : <span class="hljs-built_in">bool</span> = <span class="hljs-literal">true</span>

#   {delimiter|the <span class="hljs-keyword">end</span> <span class="hljs-keyword">of</span> this|}quoted <span class="hljs-built_in">string</span> is here|delimiter}
  =           <span class="hljs-string">&quot;the end of this|}quoted string is here&quot;</span>;;

- : <span class="hljs-built_in">bool</span> = <span class="hljs-literal">true</span>
</code></pre>
<p>تشمل بنى البيانات المعرَّفة مسبقًا الأزواج والمصفوفات والقوائم. وهناك أيضًا آليات عامة لتعريف بنى بياناتك الخاصة، كالسجلات والمتغيّرات، وسنغطّيها بمزيد من التفصيل لاحقًا؛ أمّا الآن فنركّز على القوائم. تُعطى القوائم إمّا بالامتداد كقائمة محصورة بين قوسين من عناصر يفصل بينها فاصلة منقوطة، وإمّا تُبنى من القائمة الفارغة <code>[]</code> (وتُلفظ «nil») بإضافة عناصر إلى مقدّمتها باستعمال المعامل <code>::</code> (ويُلفظ «cons»).</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> l = [<span class="hljs-string">&quot;is&quot;</span>; <span class="hljs-string">&quot;a&quot;</span>; <span class="hljs-string">&quot;tale&quot;</span>; <span class="hljs-string">&quot;told&quot;</span>; <span class="hljs-string">&quot;etc.&quot;</span>];;

<span class="hljs-keyword">val</span> l : <span class="hljs-built_in">string</span> <span class="hljs-built_in">list</span> = [<span class="hljs-string">&quot;is&quot;</span>; <span class="hljs-string">&quot;a&quot;</span>; <span class="hljs-string">&quot;tale&quot;</span>; <span class="hljs-string">&quot;told&quot;</span>; <span class="hljs-string">&quot;etc.&quot;</span>]

# <span class="hljs-string">&quot;Life&quot;</span> :: l;;

- : <span class="hljs-built_in">string</span> <span class="hljs-built_in">list</span> = [<span class="hljs-string">&quot;Life&quot;</span>; <span class="hljs-string">&quot;is&quot;</span>; <span class="hljs-string">&quot;a&quot;</span>; <span class="hljs-string">&quot;tale&quot;</span>; <span class="hljs-string">&quot;told&quot;</span>; <span class="hljs-string">&quot;etc.&quot;</span>]
</code></pre>
<p>وكما هي الحال مع سائر بنى بيانات OCaml، لا تحتاج القوائم إلى تخصيص صريح في الذاكرة ولا إلى تحرير منها: فإدارة الذاكرة كلها تلقائية تمامًا في OCaml. وبالمثل، لا يوجد تعامل صريح مع المؤشّرات: بل يُدخل مترجم OCaml المؤشّرات ضمنًا حيثما لزم الأمر.</p>
<p>وكما هي الحال مع معظم بنى بيانات OCaml، يتم فحص القوائم وتفكيكها بمطابقة الأنماط. وأنماط القوائم تتّخذ الشكل نفسه تمامًا الذي تتّخذه تعابير القوائم، مع معرّفات تمثّل الأجزاء غير المحدّدة من القائمة. ومثالًا على ذلك، هذا فرز بالإدراج على قائمة:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> sort lst =
    <span class="hljs-keyword">match</span> lst <span class="hljs-keyword">with</span>
      <span class="hljs-literal">[]</span> -&gt; <span class="hljs-literal">[]</span>
    | head :: tail -&gt; insert head (sort tail)
  <span class="hljs-keyword">and</span> insert elt lst =
    <span class="hljs-keyword">match</span> lst <span class="hljs-keyword">with</span>
      <span class="hljs-literal">[]</span> -&gt; [elt]
    | head :: tail -&gt; <span class="hljs-keyword">if</span> elt &lt;= head <span class="hljs-keyword">then</span> elt :: lst <span class="hljs-keyword">else</span> head :: insert elt tail
  ;;

<span class="hljs-keyword">val</span> sort : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
<span class="hljs-keyword">val</span> insert : <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# sort l;;

- : <span class="hljs-built_in">string</span> <span class="hljs-built_in">list</span> = [<span class="hljs-string">&quot;a&quot;</span>; <span class="hljs-string">&quot;etc.&quot;</span>; <span class="hljs-string">&quot;is&quot;</span>; <span class="hljs-string">&quot;tale&quot;</span>; <span class="hljs-string">&quot;told&quot;</span>]
</code></pre>
<p>النوع المستنتج لـ <code>sort</code>، وهو <code>'a list -&gt; 'a list</code>، يعني أنّ <code>sort</code> يمكن أن تُطبَّق فعليًا على قوائم من أي نوع، وأنها تُعيد قائمة من النوع نفسه. والنوع <code>'a</code> هو <em>متغيّر نوع</em>، ويدلّ على أي نوع كان. وسبب قدرة <code>sort</code> على العمل على قوائم من أي نوع هو أنّ المقارنات (<code>=</code>، <code>&lt;=</code>، وما إليهما) <em>متعدّدة الأشكال</em> في OCaml: فهي تعمل بين أي قيمتين من النوع نفسه. وهذا ما يجعل <code>sort</code> نفسها متعدّدة الأشكال على جميع أنواع القوائم.</p>
<pre><code class="language-ocaml"># sort [<span class="hljs-number">6</span>; <span class="hljs-number">2</span>; <span class="hljs-number">5</span>; <span class="hljs-number">3</span>];;

- : <span class="hljs-built_in">int</span> <span class="hljs-built_in">list</span> = [<span class="hljs-number">2</span>; <span class="hljs-number">3</span>; <span class="hljs-number">5</span>; <span class="hljs-number">6</span>]

# sort [<span class="hljs-number">3.14</span>; <span class="hljs-number">2.718</span>];;

- : <span class="hljs-built_in">float</span> <span class="hljs-built_in">list</span> = [<span class="hljs-number">2.718</span>; <span class="hljs-number">3.14</span>]
</code></pre>
<p>لا تعدّل دالة <code>sort</code> أعلاه قائمة الإدخال، بل تبني وتُعيد قائمة جديدة تحوي العناصر نفسها التي في قائمة الإدخال مرتّبة تصاعديًا. وفي الحقيقة لا سبيل في OCaml إلى تعديل قائمة في مكانها بعد بنائها: فنقول إنّ القوائم بنى بيانات <em>غير قابلة للتعديل</em>. ومعظم بنى بيانات OCaml غير قابلة للتعديل، لكن قلّة منها (أبرزها المصفوفات) <em>قابلة للتعديل</em>، أي يمكن تعديلها في مكانها في أي وقت.</p>
<p>صيغة OCaml لنوع دالة ذات وسائط متعدّدة هي <code>arg1_type -&gt; arg2_type -&gt; ... -&gt; return_type</code>. فمثلًا، النوع المستنتج لـ <code>insert</code>، وهو <code>'a -&gt; 'a list -&gt; 'a list</code>، يعني أنّ <code>insert</code> تأخذ وسيطين: عنصرًا من أي نوع <code>'a</code>، وقائمة عناصرها من النوع نفسه <code>'a</code>، وتُعيد قائمة من النوع نفسه.</p>
<h2 id="13-functions-as-values-الدوال-كقيم"><bdi>1.3 Functions as values </bdi>(الدوال كقيم)</h2>
<p>OCaml لغة وظيفية: فهي تدعم الدوال بالمعنى الرياضي الكامل، ويمكن تمريرها بحرّية كما تُمرَّر أي قطعة بيانات أخرى. فمثلًا، هذه دالة <code>deriv</code> تأخذ أي دالة على أعداد الفاصلة العائمة وسيطًا، وتُعيد تقريبًا لدالتها المشتقّة:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> deriv f dx = <span class="hljs-keyword">fun</span> x -&gt; (f (x +. dx) -. f x) /. dx;;

<span class="hljs-keyword">val</span> deriv : (<span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">float</span>) -&gt; <span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">float</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-keyword">let</span> sin&#x27; = deriv sin <span class="hljs-number">1e-6</span>;;

<span class="hljs-keyword">val</span> sin&#x27; : <span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">float</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# sin&#x27; pi;;

- : <span class="hljs-built_in">float</span> = -<span class="hljs-number">1.00000000013961143</span>
</code></pre>
<p>بل إنّ تركيب الدوال نفسه قابل للتعريف:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> compose f g = <span class="hljs-keyword">fun</span> x -&gt; f (g x);;

<span class="hljs-keyword">val</span> compose : (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span>) -&gt; (<span class="hljs-symbol">&#x27;c</span> -&gt; <span class="hljs-symbol">&#x27;a</span>) -&gt; <span class="hljs-symbol">&#x27;c</span> -&gt; <span class="hljs-symbol">&#x27;b</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-keyword">let</span> cos2 = compose square cos;;

<span class="hljs-keyword">val</span> cos2 : <span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">float</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>تُسمّى الدوال التي تأخذ دوالًّا أخرى وسائط «دوالًا وظيفية» أو «دوالًا عالية الرتبة». وهي مفيدة بوجه خاص لتوفير مكرّرات أو عمليات عامة مماثلة على بنية بيانات. فمثلًا، توفّر مكتبة OCaml القياسية الدالة الوظيفية <code>List.map</code> التي تطبّق دالة معيّنة على كل عنصر من عناصر قائمة، وتُعيد قائمة النتائج:</p>
<pre><code class="language-ocaml"># <span class="hljs-type">List</span>.map (<span class="hljs-keyword">fun</span> n -&gt; n * <span class="hljs-number">2</span> + <span class="hljs-number">1</span>) [<span class="hljs-number">0</span>;<span class="hljs-number">1</span>;<span class="hljs-number">2</span>;<span class="hljs-number">3</span>;<span class="hljs-number">4</span>];;

- : <span class="hljs-built_in">int</span> <span class="hljs-built_in">list</span> = [<span class="hljs-number">1</span>; <span class="hljs-number">3</span>; <span class="hljs-number">5</span>; <span class="hljs-number">7</span>; <span class="hljs-number">9</span>]
</code></pre>
<p>هذه الدالة الوظيفية، ومعها عدد من الدوال الوظيفية الأخرى على القوائم والمصفوفات، معرَّفة مسبقًا لأنها كثيرة الاستعمال، لكن ليس فيها شيء سحري: فيمكن تعريفها بسهولة كما يأتي.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> map f l =
    <span class="hljs-keyword">match</span> l <span class="hljs-keyword">with</span>
      <span class="hljs-literal">[]</span> -&gt; <span class="hljs-literal">[]</span>
    | hd :: tl -&gt; f hd :: map f tl;;

<span class="hljs-keyword">val</span> map : (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span>) -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;b</span> <span class="hljs-built_in">list</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<h2 id="14-records-and-variants-السجلات-والمتغيرات"><bdi>1.4 Records and variants </bdi>(السجلات والمتغيّرات)</h2>
<p>تشمل بنى البيانات المعرَّفة من المستخدم السجلات والمتغيّرات، وكلتاهما تُعرَّف بالتصريح <code>type</code>. وهنا نصرّح بنوع سجل لتمثيل الأعداد النسبية.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> ratio = {num: <span class="hljs-built_in">int</span>; denom: <span class="hljs-built_in">int</span>};;

<span class="hljs-keyword">type</span> ratio = { num : <span class="hljs-built_in">int</span>; denom : <span class="hljs-built_in">int</span>; }

# <span class="hljs-keyword">let</span> add_ratio r1 r2 =
    {num = r1.num * r2.denom + r2.num * r1.denom;
     denom = r1.denom * r2.denom};;

<span class="hljs-keyword">val</span> add_ratio : ratio -&gt; ratio -&gt; ratio = &lt;<span class="hljs-keyword">fun</span>&gt;

# add_ratio {num=<span class="hljs-number">1</span>; denom=<span class="hljs-number">3</span>} {num=<span class="hljs-number">2</span>; denom=<span class="hljs-number">5</span>};;

- : ratio = {num = <span class="hljs-number">11</span>; denom = <span class="hljs-number">15</span>}
</code></pre>
<p>ويمكن أيضًا الوصول إلى حقول السجل عبر مطابقة الأنماط:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> integer_part r =
    <span class="hljs-keyword">match</span> r <span class="hljs-keyword">with</span>
      {num=num; denom=denom} -&gt; num / denom;;

<span class="hljs-keyword">val</span> integer_part : ratio -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ولأنّ مطابقة الأنماط هذه لا تحوي إلا حالة واحدة، فمن الآمن تفكيك الوسيط <code>r</code> مباشرةً في نمط سجل:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> integer_part {num=num; denom=denom} = num / denom;;

<span class="hljs-keyword">val</span> integer_part : ratio -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ويمكن إغفال الحقول غير اللازمة:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> get_denom {denom=denom} = denom;;

<span class="hljs-keyword">val</span> get_denom : ratio -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ويمكن، اختياريًا، جعل الحقول الناقصة صريحة بإنهاء قائمة الحقول بمحرف بدل <code>_</code> في آخرها:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> get_num {num=num; _ } = num;;

<span class="hljs-keyword">val</span> get_num : ratio -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وعندما يكون طرفا علامة <code>=</code> متماثلين، يمكن تجنّب تكرار اسم الحقل بحذف جزء <code>=field</code>:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> integer_part {num; denom} = num / denom;;

<span class="hljs-keyword">val</span> integer_part : ratio -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وتعمل هذه الصيغة المختصرة للحقول أيضًا عند بناء السجلات:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> ratio num denom = {num; denom};;

<span class="hljs-keyword">val</span> ratio : <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">int</span> -&gt; ratio = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وأخيرًا، يمكن تحديث بضعة حقول من سجل دفعةً واحدة:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> integer_product integer ratio = { ratio <span class="hljs-keyword">with</span> num = integer * ratio.num };;

<span class="hljs-keyword">val</span> integer_product : <span class="hljs-built_in">int</span> -&gt; ratio -&gt; ratio = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وبهذه الصيغة الوظيفية للتحديث، يُنسخ السجل الواقع على يسار <code>with</code> باستثناء الحقول الواقعة على يمينها، فهي التي تُحدَّث.</p>
<p>يُدرج تصريح النوع المتغيّر جميع الصور الممكنة لقيم ذلك النوع. وتُعرَّف كل حالة باسم يُسمّى بانيًا، وهو يخدم في بناء قيم النوع المتغيّر وفي فحصها بمطابقة الأنماط معًا. وتبدأ أسماء البانين بحرف كبير لتمييزها من أسماء المتغيّرات (التي يجب أن تبدأ بحرف صغير). فمثلًا، هذا نوع متغيّر لإجراء حساب مختلط (أعداد صحيحة وأعداد فاصلة عائمة):</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> number = <span class="hljs-type">Int</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span> | <span class="hljs-type">Float</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">float</span> | <span class="hljs-type">Error</span>;;

<span class="hljs-keyword">type</span> number = <span class="hljs-type">Int</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span> | <span class="hljs-type">Float</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">float</span> | <span class="hljs-type">Error</span>
</code></pre>
<p>يعبّر هذا التصريح عن أنّ قيمة من النوع <code>number</code> إمّا عدد صحيح، وإمّا عدد بفاصلة عائمة، وإمّا الثابت <code>Error</code> الذي يمثّل نتيجة عملية غير صحيحة (كالقسمة على صفر مثلًا).</p>
<p>والأنواع التعدادية حالة خاصة من الأنواع المتغيّرة، تكون فيها جميع البدائل ثوابت:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> sign = <span class="hljs-type">Positive</span> | <span class="hljs-type">Negative</span>;;

<span class="hljs-keyword">type</span> sign = <span class="hljs-type">Positive</span> | <span class="hljs-type">Negative</span>

# <span class="hljs-keyword">let</span> sign_int n = <span class="hljs-keyword">if</span> n &gt;= <span class="hljs-number">0</span> <span class="hljs-keyword">then</span> <span class="hljs-type">Positive</span> <span class="hljs-keyword">else</span> <span class="hljs-type">Negative</span>;;

<span class="hljs-keyword">val</span> sign_int : <span class="hljs-built_in">int</span> -&gt; sign = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ولتعريف عمليات حسابية للنوع <code>number</code>، نستعمل مطابقة الأنماط على العددين المعنيّين:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> add_num n1 n2 =
    <span class="hljs-keyword">match</span> (n1, n2) <span class="hljs-keyword">with</span>
      (<span class="hljs-type">Int</span> i1, <span class="hljs-type">Int</span> i2) -&gt;
        <span class="hljs-comment">(* Check for overflow of integer addition *)</span>
        <span class="hljs-keyword">if</span> sign_int i1 = sign_int i2 &amp;&amp; sign_int (i1 + i2) &lt;&gt; sign_int i1
        <span class="hljs-keyword">then</span> <span class="hljs-type">Float</span>(<span class="hljs-built_in">float</span> i1 +. <span class="hljs-built_in">float</span> i2)
        <span class="hljs-keyword">else</span> <span class="hljs-type">Int</span>(i1 + i2)
    | (<span class="hljs-type">Int</span> i1, <span class="hljs-type">Float</span> f2) -&gt; <span class="hljs-type">Float</span>(<span class="hljs-built_in">float</span> i1 +. f2)
    | (<span class="hljs-type">Float</span> f1, <span class="hljs-type">Int</span> i2) -&gt; <span class="hljs-type">Float</span>(f1 +. <span class="hljs-built_in">float</span> i2)
    | (<span class="hljs-type">Float</span> f1, <span class="hljs-type">Float</span> f2) -&gt; <span class="hljs-type">Float</span>(f1 +. f2)
    | (<span class="hljs-type">Error</span>, _) -&gt; <span class="hljs-type">Error</span>
    | (_, <span class="hljs-type">Error</span>) -&gt; <span class="hljs-type">Error</span>;;

<span class="hljs-keyword">val</span> add_num : number -&gt; number -&gt; number = &lt;<span class="hljs-keyword">fun</span>&gt;

# add_num (<span class="hljs-type">Int</span> <span class="hljs-number">123</span>) (<span class="hljs-type">Float</span> <span class="hljs-number">3.14159</span>);;

- : number = <span class="hljs-type">Float</span> <span class="hljs-number">126.14159</span>
</code></pre>
<p>وثمّة مثال آخر مثير للاهتمام على النوع المتغيّر، وهو النوع المدمج <code>'a option</code> الذي يمثّل إمّا قيمة من النوع <code>'a</code> وإمّا غياب قيمة:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> option = <span class="hljs-type">Some</span> <span class="hljs-keyword">of</span> <span class="hljs-symbol">&#x27;a</span> | <span class="hljs-type">None</span>;;

<span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> option = <span class="hljs-type">Some</span> <span class="hljs-keyword">of</span> <span class="hljs-symbol">&#x27;a</span> | <span class="hljs-type">None</span>
</code></pre>
<p>وهذا النوع نافع بوجه خاص عند تعريف دالة قد تفشل في حالات شائعة، مثلًا</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> safe_square_root x = <span class="hljs-keyword">if</span> x &gt;= <span class="hljs-number">0.</span> <span class="hljs-keyword">then</span> <span class="hljs-type">Some</span>(sqrt x) <span class="hljs-keyword">else</span> <span class="hljs-type">None</span>;;

<span class="hljs-keyword">val</span> safe_square_root : <span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">float</span> option = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وأكثر استعمالات الأنواع المتغيّرة شيوعًا وصف بنى بيانات تعاودية. خُذ مثلًا نوع الأشجار الثنائية:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> btree = <span class="hljs-type">Empty</span> | <span class="hljs-type">Node</span> <span class="hljs-keyword">of</span> <span class="hljs-symbol">&#x27;a</span> * <span class="hljs-symbol">&#x27;a</span> btree * <span class="hljs-symbol">&#x27;a</span> btree;;

<span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> btree = <span class="hljs-type">Empty</span> | <span class="hljs-type">Node</span> <span class="hljs-keyword">of</span> <span class="hljs-symbol">&#x27;a</span> * <span class="hljs-symbol">&#x27;a</span> btree * <span class="hljs-symbol">&#x27;a</span> btree
</code></pre>
<p>يُقرأ هذا التعريف كما يأتي: الشجرة الثنائية التي تحوي قيمًا من النوع <code>'a</code> (أي نوع كان) إمّا فارغة، وإمّا عقدة تحوي قيمة واحدة من النوع <code>'a</code> وشجرتين فرعيتين تحويان أيضًا قيمًا من النوع <code>'a</code>، أي شجرتين من النوع <code>'a btree</code>.</p>
<p>وتُعبَّر العمليات على الأشجار الثنائية طبيعيًا بدوال تعاودية تتبع البنية نفسها التي يتبعها تعريف النوع. فمثلًا، هذه دوال تنفّذ البحث والإدراج في أشجار ثنائية مرتّبة (تتزايد العناصر من اليسار إلى اليمين):</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> member x btree =
    <span class="hljs-keyword">match</span> btree <span class="hljs-keyword">with</span>
      <span class="hljs-type">Empty</span> -&gt; <span class="hljs-literal">false</span>
    | <span class="hljs-type">Node</span>(y, left, right) -&gt;
        <span class="hljs-keyword">if</span> x = y <span class="hljs-keyword">then</span> <span class="hljs-literal">true</span> <span class="hljs-keyword">else</span>
        <span class="hljs-keyword">if</span> x &lt; y <span class="hljs-keyword">then</span> member x left <span class="hljs-keyword">else</span> member x right;;

<span class="hljs-keyword">val</span> member : <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> btree -&gt; <span class="hljs-built_in">bool</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> insert x btree =
    <span class="hljs-keyword">match</span> btree <span class="hljs-keyword">with</span>
      <span class="hljs-type">Empty</span> -&gt; <span class="hljs-type">Node</span>(x, <span class="hljs-type">Empty</span>, <span class="hljs-type">Empty</span>)
    | <span class="hljs-type">Node</span>(y, left, right) -&gt;
        <span class="hljs-keyword">if</span> x &lt;= y <span class="hljs-keyword">then</span> <span class="hljs-type">Node</span>(y, insert x left, right)
                  <span class="hljs-keyword">else</span> <span class="hljs-type">Node</span>(y, left, insert x right);;

<span class="hljs-keyword">val</span> insert : <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> btree -&gt; <span class="hljs-symbol">&#x27;a</span> btree = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<h3 id="141-record-and-variant-disambiguation-إزالة-الالتباس-بين-السجلات-والمتغيرات"><bdi>1.4.1 Record and variant disambiguation </bdi>(إزالة الالتباس بين السجلات والمتغيّرات)</h3>
<p>(يمكن تجاوز هذا القسم الفرعي في القراءة الأولى)</p>
<p>ربما تساءل القارئ الفطن عمّا يحدث عندما يشترك حقلان من حقول السجل أو بانيان أو أكثر في الاسم نفسه</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> first_record  = { x:<span class="hljs-built_in">int</span>; y:<span class="hljs-built_in">int</span>; z:<span class="hljs-built_in">int</span> }
  <span class="hljs-keyword">type</span> middle_record = { x:<span class="hljs-built_in">int</span>; z:<span class="hljs-built_in">int</span> }
  <span class="hljs-keyword">type</span> last_record   = { x:<span class="hljs-built_in">int</span> };;

# <span class="hljs-keyword">type</span> first_variant = <span class="hljs-type">A</span> | <span class="hljs-type">B</span> | <span class="hljs-type">C</span>
  <span class="hljs-keyword">type</span> last_variant  = <span class="hljs-type">A</span>;;
</code></pre>
<p>والجواب أنّ OCaml، عند مواجهة خيارات متعدّدة، يحاول استعمال المعلومات المتاحة محليًا لرفع الالتباس بين الحقول والبانين المختلفة. فأولًا، إذا كان نوع السجل أو النوع المتغيّر معروفًا، استطاع OCaml اختيار الحقل أو الباني المقابل دون لبس. مثلًا:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> look_at_x_then_z (r:first_record) =
    <span class="hljs-keyword">let</span> x = r.x <span class="hljs-keyword">in</span>
    x + r.z;;

<span class="hljs-keyword">val</span> look_at_x_then_z : first_record -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-keyword">let</span> permute (x:first_variant) = <span class="hljs-keyword">match</span> x <span class="hljs-keyword">with</span>
    | <span class="hljs-type">A</span> -&gt; (<span class="hljs-type">B</span>:first_variant)
    | <span class="hljs-type">B</span> -&gt; <span class="hljs-type">A</span>
    | <span class="hljs-type">C</span> -&gt; <span class="hljs-type">C</span>;;

<span class="hljs-keyword">val</span> permute : first_variant -&gt; first_variant = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-keyword">type</span> wrapped = <span class="hljs-type">First</span> <span class="hljs-keyword">of</span> first_record
  <span class="hljs-keyword">let</span> f (<span class="hljs-type">First</span> r) = r, r.x;;

<span class="hljs-keyword">type</span> wrapped = <span class="hljs-type">First</span> <span class="hljs-keyword">of</span> first_record
<span class="hljs-keyword">val</span> f : wrapped -&gt; first_record * <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>في المثال الأول، التعليق النوعي <code>(r:first_record)</code> تصريح صريح يخبر OCaml بأنّ نوع <code>r</code> هو <code>first_record</code>. وبهذا التصريح يعرف OCaml أنّ <code>r.x</code> يشير إلى الحقل <code>x</code> من نوع السجل الأول. وبالمثل، يوضّح التعليق النوعي في المثال الثاني لـ OCaml أنّ البانين <code>A</code> و<code>B</code> و<code>C</code> من النوع المتغيّر الأول. وعلى العكس، استنتج OCaml في المثال الأخير بنفسه أنّ نوع <code>r</code> لا يمكن أن يكون إلا <code>first_record</code>، فلا حاجة إلى تعليقات نوعية صريحة.</p>
<p>وهذه التعليقات النوعية الصريحة يمكن استعمالها في الواقع في أي موضع. وهي غير لازمة في معظم الأحيان، لكنها نافعة لتوجيه رفع الالتباس، أو لتنقيح أخطاء نوعية غير متوقّعة، أو للاقتران ببعض ميزات OCaml الأكثر تقدمًا التي تُوصف في فصول لاحقة.</p>
<p>ثانيًا، يمكن OCaml في السجلات أن يستنتج نوع السجل الصحيح أيضًا بالنظر إلى مجموعة الحقول كاملةً المستعملة في تعبير أو نمط:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> project_and_rotate {x; y; _} = { x= - y; y = x; z = <span class="hljs-number">0</span>} ;;

<span class="hljs-keyword">val</span> project_and_rotate : first_record -&gt; first_record = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ولأنّ الحقلين <code>x</code> و<code>y</code> لا يظهران معًا إلا في نوع السجل الأول، يستنتج OCaml أنّ نوع <code>project_and_rotate</code> هو <code>first_record -&gt; first_record</code>.</p>
<p>وكملاذ أخير، إذا لم تتوفّر معلومات كافية لرفع الالتباس بين حقول أو بانين مختلفين، يختار OCaml آخر نوع معرَّف من بين جميع الخيارات الصحيحة محليًا:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> look_at_xz {x; z} = x;;

<span class="hljs-keyword">val</span> look_at_xz : middle_record -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>هنا استنتج OCaml أنّ الخيارين الممكنين لنوع <code>{x;z}</code> هما <code>first_record</code> و<code>middle_record</code>، لأنّ النوع <code>last_record</code> لا يحوي الحقل <code>z</code>. ثم اختار النوع <code>middle_record</code> لأنه آخر نوع معرَّف بين الاحتمالين.</p>
<p>واحذر: فرفع الالتباس بهذا الملاذ الأخير محلي، فبعد أن يختار OCaml رفع التباس معيّنًا يتشبّث بهذا الاختيار، حتى لو أدّى إلى خطأ نوعي لاحق:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> look_at_x_then_y r =
    <span class="hljs-keyword">let</span> x = r.x <span class="hljs-keyword">in</span> <span class="hljs-comment">(* Ocaml deduces [r: last_record] *)</span>
    x + r.y;;

<span class="hljs-type">Error</span>: <span class="hljs-type">This</span> expression has <span class="hljs-keyword">type</span> last_record
       <span class="hljs-type">There</span> is no field y within <span class="hljs-keyword">type</span> last_record

# <span class="hljs-keyword">let</span> is_a_or_b x = <span class="hljs-keyword">match</span> x <span class="hljs-keyword">with</span>
    | <span class="hljs-type">A</span> -&gt; <span class="hljs-literal">true</span> <span class="hljs-comment">(* OCaml infers [x: last_variant] *)</span>
    | <span class="hljs-type">B</span> -&gt; <span class="hljs-literal">true</span>;;

<span class="hljs-type">Error</span>: <span class="hljs-type">This</span> variant pattern is expected <span class="hljs-keyword">to</span> have <span class="hljs-keyword">type</span> last_variant
       <span class="hljs-type">There</span> is no constructor <span class="hljs-type">B</span> within <span class="hljs-keyword">type</span> last_variant
</code></pre>
<p>يُضاف إلى ذلك أنّ كون النوع آخرَ نوع معرَّف مركز غير مستقرّ البتة، فقد يتغيّر خفيةً بعد إضافة تعريف نوع أو تحريكه، أو بعد فتح وحدة (انظر الفصل 2). لذلك فإنّ إضافة تعليقات نوعية صريحة لتوجيه رفع الالتباس أمتن من الاعتماد على رفع الالتباس بآخر نوع معرَّف.</p>
<h2 id="15-imperative-features-الميزات-الأمرية"><bdi>1.5 Imperative features </bdi>(الميزات الأمرية)</h2>
<p>مع أنّ جميع الأمثلة حتى الآن كُتبت بالأسلوب التطبيقي المحض، فإنّ OCaml مجهّز أيضًا بميزات أمرية كاملة، تشمل حلقتَي <code>while</code> و<code>for</code> المعتادتين، وبنى بيانات قابلة للتعديل كالمصفوفات. وتُنشأ المصفوفات إمّا بإدراج قيم عناصرها مفصولةً بفواصل منقوطة بين القوسين <code>[|</code> و<code>|]</code>، وإمّا بتخصيصها وتهيئتها بالدالة <code>Array.make</code> ثم ملئها لاحقًا بالإسناد. فمثلًا، تجمع الدالة التالية متجهين (ممثَّلين بمصفوفتين من أعداد الفاصلة العائمة) عنصرًا بعنصر.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> add_vect v1 v2 =
    <span class="hljs-keyword">let</span> len = min (<span class="hljs-type">Array</span>.length v1) (<span class="hljs-type">Array</span>.length v2) <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">let</span> res = <span class="hljs-type">Array</span>.make len <span class="hljs-number">0.0</span> <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">for</span> i = <span class="hljs-number">0</span> <span class="hljs-keyword">to</span> len - <span class="hljs-number">1</span> <span class="hljs-keyword">do</span>
      res.(i) &lt;- v1.(i) +. v2.(i)
    <span class="hljs-keyword">done</span>;
    res;;

<span class="hljs-keyword">val</span> add_vect : <span class="hljs-built_in">float</span> <span class="hljs-built_in">array</span> -&gt; <span class="hljs-built_in">float</span> <span class="hljs-built_in">array</span> -&gt; <span class="hljs-built_in">float</span> <span class="hljs-built_in">array</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# add_vect [| <span class="hljs-number">1.0</span>; <span class="hljs-number">2.0</span> |] [| <span class="hljs-number">3.0</span>; <span class="hljs-number">4.0</span> |];;

- : <span class="hljs-built_in">float</span> <span class="hljs-built_in">array</span> = [|<span class="hljs-number">4.</span>; <span class="hljs-number">6.</span>|]
</code></pre>
<p>ويمكن تعديل حقول السجلات أيضًا بالإسناد، بشرط أن تُصرَّح <code>mutable</code> في تعريف نوع السجل:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> mutable_point = { <span class="hljs-keyword">mutable</span> x: <span class="hljs-built_in">float</span>; <span class="hljs-keyword">mutable</span> y: <span class="hljs-built_in">float</span> };;

<span class="hljs-keyword">type</span> mutable_point = { <span class="hljs-keyword">mutable</span> x : <span class="hljs-built_in">float</span>; <span class="hljs-keyword">mutable</span> y : <span class="hljs-built_in">float</span>; }

# <span class="hljs-keyword">let</span> translate p dx dy =
    p.x &lt;- p.x +. dx; p.y &lt;- p.y +. dy;;

<span class="hljs-keyword">val</span> translate : mutable_point -&gt; <span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">float</span> -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-keyword">let</span> mypoint = { x = <span class="hljs-number">0.0</span>; y = <span class="hljs-number">0.0</span> };;

<span class="hljs-keyword">val</span> mypoint : mutable_point = {x = <span class="hljs-number">0.</span>; y = <span class="hljs-number">0.</span>}

# translate mypoint <span class="hljs-number">1.0</span> <span class="hljs-number">2.0</span>;;

- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>

# mypoint;;

- : mutable_point = {x = <span class="hljs-number">1.</span>; y = <span class="hljs-number">2.</span>}
</code></pre>
<p>لا يملك OCaml مفهومًا مدمجًا للمتغيّر، أي معرّف يمكن تغيير قيمته الحالية بالإسناد. (فالربط <code>let</code> ليس إسنادًا، بل يُدخل معرّفًا جديدًا بنطاق جديد.) غير أنّ المكتبة القياسية توفّر المراجع، وهي خلايا إحالة غير مباشرة قابلة للتعديل، مع المعامل <code>!</code> لجلب محتوى المرجع الحالي والمعامل <code>:=</code> لإسناد محتواه. ويمكن عندئذ محاكاة المتغيّرات بربط مرجع بـ <code>let</code>. فمثلًا، هذا فرز بالإدراج في المكان على المصفوفات:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> insertion_sort a =
    <span class="hljs-keyword">for</span> i = <span class="hljs-number">1</span> <span class="hljs-keyword">to</span> <span class="hljs-type">Array</span>.length a - <span class="hljs-number">1</span> <span class="hljs-keyword">do</span>
      <span class="hljs-keyword">let</span> val_i = a.(i) <span class="hljs-keyword">in</span>
      <span class="hljs-keyword">let</span> j = <span class="hljs-built_in">ref</span> i <span class="hljs-keyword">in</span>
      <span class="hljs-keyword">while</span> !j &gt; <span class="hljs-number">0</span> &amp;&amp; val_i &lt; a.(!j - <span class="hljs-number">1</span>) <span class="hljs-keyword">do</span>
        a.(!j) &lt;- a.(!j - <span class="hljs-number">1</span>);
        j := !j - <span class="hljs-number">1</span>
      <span class="hljs-keyword">done</span>;
      a.(!j) &lt;- val_i
    <span class="hljs-keyword">done</span>;;

<span class="hljs-keyword">val</span> insertion_sort : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">array</span> -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>والمراجع نافعة أيضًا لكتابة دوال تحفظ حالة حالية بين نداءين متتاليين للدالة. فمثلًا، يحفظ مولّد الأعداد العشوائية الزائفة التالي آخر عدد أعاده في مرجع:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> current_rand = <span class="hljs-built_in">ref</span> <span class="hljs-number">0</span>;;

<span class="hljs-keyword">val</span> current_rand : <span class="hljs-built_in">int</span> <span class="hljs-built_in">ref</span> = {contents = <span class="hljs-number">0</span>}

# <span class="hljs-keyword">let</span> random <span class="hljs-literal">()</span> =
    current_rand := !current_rand * <span class="hljs-number">25713</span> + <span class="hljs-number">1345</span>;
    !current_rand;;

<span class="hljs-keyword">val</span> random : <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ومرة أخرى، ليس في المراجع شيء سحري: فهي منفَّذة كسجل قابل للتعديل ذي حقل واحد، كما يأتي.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">ref</span> = { <span class="hljs-keyword">mutable</span> contents: <span class="hljs-symbol">&#x27;a</span> };;

<span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">ref</span> = { <span class="hljs-keyword">mutable</span> contents : <span class="hljs-symbol">&#x27;a</span>; }

# <span class="hljs-keyword">let</span> ( ! ) r = r.contents;;

<span class="hljs-keyword">val</span> ( ! ) : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">ref</span> -&gt; <span class="hljs-symbol">&#x27;a</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-keyword">let</span> ( := ) r newval = r.contents &lt;- newval;;

<span class="hljs-keyword">val</span> ( := ) : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">ref</span> -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>قد تحتاج في بعض الحالات الخاصة إلى تخزين دالة متعدّدة الأشكال في بنية بيانات مع الحفاظ على تعدّد أشكالها. وهذا يتطلّب تعليقات نوعية يوفّرها المستخدم، لأنّ تعدّد الأشكال لا يُدخل تلقائيًا إلا في التعريفات العامة. غير أنّك تستطيع أن تُعطي حقول السجلات أنواعًا متعدّدة الأشكال صراحةً.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> idref = { <span class="hljs-keyword">mutable</span> id: <span class="hljs-symbol">&#x27;a</span>. <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> };;

<span class="hljs-keyword">type</span> idref = { <span class="hljs-keyword">mutable</span> id : <span class="hljs-symbol">&#x27;a</span>. <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span>; }

# <span class="hljs-keyword">let</span> r = {id = <span class="hljs-keyword">fun</span> x -&gt; x};;

<span class="hljs-keyword">val</span> r : idref = {id = &lt;<span class="hljs-keyword">fun</span>&gt;}

# <span class="hljs-keyword">let</span> g s = (s.id <span class="hljs-number">1</span>, s.id <span class="hljs-literal">true</span>);;

<span class="hljs-keyword">val</span> g : idref -&gt; <span class="hljs-built_in">int</span> * <span class="hljs-built_in">bool</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# r.id &lt;- (<span class="hljs-keyword">fun</span> x -&gt; print_string <span class="hljs-string">&quot;called id\\n&quot;</span>; x);;

- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>

# g r;;

called id
called id
- : <span class="hljs-built_in">int</span> * <span class="hljs-built_in">bool</span> = (<span class="hljs-number">1</span>, <span class="hljs-literal">true</span>)
</code></pre>
<h2 id="16-exceptions-الاستثناءات"><bdi>1.6 Exceptions </bdi>(الاستثناءات)</h2>
<p>يوفّر OCaml الاستثناءات للإبلاغ عن الأحوال الاستثنائية ومعالجتها. ويمكن استعمال الاستثناءات أيضًا كبنية تحكّم عامة غير محلية، غير أنه لا ينبغي الإكثار من ذلك لأنه قد يجعل الشيفرة أصعب فهمًا. وتُصرَّح الاستثناءات بالبنية <code>exception</code>، ويُبلَّغ عنها بالمعامل <code>raise</code>. فمثلًا، تستعمل دالة أخذ رأس القائمة التالية استثناءً للإبلاغ عن حالة تمرير قائمة فارغة.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">exception</span> <span class="hljs-type">Empty_list</span>;;

<span class="hljs-keyword">exception</span> <span class="hljs-type">Empty_list</span>

# <span class="hljs-keyword">let</span> head l =
    <span class="hljs-keyword">match</span> l <span class="hljs-keyword">with</span>
      <span class="hljs-literal">[]</span> -&gt; raise <span class="hljs-type">Empty_list</span>
    | hd :: tl -&gt; hd;;

<span class="hljs-keyword">val</span> head : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;a</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# head [<span class="hljs-number">1</span>; <span class="hljs-number">2</span>];;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">1</span>

# head <span class="hljs-literal">[]</span>;;

<span class="hljs-type">Exception</span>: <span class="hljs-type">Empty_list</span>.
</code></pre>
<p>تُستعمل الاستثناءات في المكتبة القياسية كلها للإبلاغ عن الحالات التي لا تستطيع فيها دوال المكتبة أن تكتمل على نحو طبيعي. فمثلًا، ترفع الدالة <code>List.assoc</code>، التي تُعيد البيانات المقترنة بمفتاح معيّن في قائمة من أزواج (المفتاح، البيانات)، الاستثناء المعرَّف مسبقًا <code>Not_found</code> عندما لا يظهر المفتاح في القائمة:</p>
<pre><code class="language-ocaml"># <span class="hljs-type">List</span>.assoc <span class="hljs-number">1</span> [(<span class="hljs-number">0</span>, <span class="hljs-string">&quot;zero&quot;</span>); (<span class="hljs-number">1</span>, <span class="hljs-string">&quot;one&quot;</span>)];;

- : <span class="hljs-built_in">string</span> = <span class="hljs-string">&quot;one&quot;</span>

# <span class="hljs-type">List</span>.assoc <span class="hljs-number">2</span> [(<span class="hljs-number">0</span>, <span class="hljs-string">&quot;zero&quot;</span>); (<span class="hljs-number">1</span>, <span class="hljs-string">&quot;one&quot;</span>)];;

<span class="hljs-type">Exception</span>: <span class="hljs-type">Not_found</span>.
</code></pre>
<p>ويمكن اعتراض الاستثناءات بالبنية <code>try</code>…<code>with</code>:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> name_of_binary_digit digit =
    <span class="hljs-keyword">try</span>
      <span class="hljs-type">List</span>.assoc digit [<span class="hljs-number">0</span>, <span class="hljs-string">&quot;zero&quot;</span>; <span class="hljs-number">1</span>, <span class="hljs-string">&quot;one&quot;</span>]
    <span class="hljs-keyword">with</span> <span class="hljs-type">Not_found</span> -&gt;
      <span class="hljs-string">&quot;not a binary digit&quot;</span>;;

<span class="hljs-keyword">val</span> name_of_binary_digit : <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">string</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# name_of_binary_digit <span class="hljs-number">0</span>;;

- : <span class="hljs-built_in">string</span> = <span class="hljs-string">&quot;zero&quot;</span>

# name_of_binary_digit (-<span class="hljs-number">1</span>);;

- : <span class="hljs-built_in">string</span> = <span class="hljs-string">&quot;not a binary digit&quot;</span>
</code></pre>
<p>ويجري الجزء <code>with</code> مطابقة الأنماط على قيمة الاستثناء بالصيغة والسلوك نفسيهما اللذين يجري بهما <code>match</code>. وبذلك يمكن اعتراض عدّة استثناءات ببنية <code>try</code>…<code>with</code> واحدة:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> first_named_value values names =
    <span class="hljs-keyword">try</span>
      <span class="hljs-type">List</span>.assoc (head values) names
    <span class="hljs-keyword">with</span>
    | <span class="hljs-type">Empty_list</span> -&gt; <span class="hljs-string">&quot;no named value&quot;</span>
    | <span class="hljs-type">Not_found</span> -&gt; first_named_value (<span class="hljs-type">List</span>.tl values) names;;

<span class="hljs-keyword">val</span> first_named_value : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> -&gt; (<span class="hljs-symbol">&#x27;a</span> * <span class="hljs-built_in">string</span>) <span class="hljs-built_in">list</span> -&gt; <span class="hljs-built_in">string</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# first_named_value [<span class="hljs-number">0</span>; <span class="hljs-number">10</span>] [<span class="hljs-number">1</span>, <span class="hljs-string">&quot;one&quot;</span>; <span class="hljs-number">10</span>, <span class="hljs-string">&quot;ten&quot;</span>];;

- : <span class="hljs-built_in">string</span> = <span class="hljs-string">&quot;ten&quot;</span>
</code></pre>
<p>ويمكن أيضًا إجراء أعمال إنهاء باعتراض جميع الاستثناءات، ثم إجراء الإنهاء، ثم إعادة رفع الاستثناء:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> temporarily_set_reference <span class="hljs-built_in">ref</span> newval funct =
    <span class="hljs-keyword">let</span> oldval = !<span class="hljs-built_in">ref</span> <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">try</span>
      <span class="hljs-built_in">ref</span> := newval;
      <span class="hljs-keyword">let</span> res = funct <span class="hljs-literal">()</span> <span class="hljs-keyword">in</span>
      <span class="hljs-built_in">ref</span> := oldval;
      res
    <span class="hljs-keyword">with</span> x -&gt;
      <span class="hljs-built_in">ref</span> := oldval;
      raise x;;

<span class="hljs-keyword">val</span> temporarily_set_reference : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">ref</span> -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; (<span class="hljs-built_in">unit</span> -&gt; <span class="hljs-symbol">&#x27;b</span>) -&gt; <span class="hljs-symbol">&#x27;b</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وبديل عن <code>try</code>…<code>with</code> اعتراضُ الاستثناء أثناء مطابقة الأنماط:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> assoc_may_map f x l =
    <span class="hljs-keyword">match</span> <span class="hljs-type">List</span>.assoc x l <span class="hljs-keyword">with</span>
    | <span class="hljs-keyword">exception</span> <span class="hljs-type">Not_found</span> -&gt; <span class="hljs-type">None</span>
    | y -&gt; f y;;

<span class="hljs-keyword">val</span> assoc_may_map : (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span> option) -&gt; <span class="hljs-symbol">&#x27;c</span> -&gt; (<span class="hljs-symbol">&#x27;c</span> * <span class="hljs-symbol">&#x27;a</span>) <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;b</span> option =
  &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ولاحظ أنّ هذه البنية لا تكون نافعة إلا إذا رُفع الاستثناء بين <code>match</code>…<code>with</code>. ويمكن جمع أنماط الاستثناءات مع الأنماط العادية على المستوى الأعلى،</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> flat_assoc_opt x l =
    <span class="hljs-keyword">match</span> <span class="hljs-type">List</span>.assoc x l <span class="hljs-keyword">with</span>
    | <span class="hljs-type">None</span> | <span class="hljs-keyword">exception</span> <span class="hljs-type">Not_found</span> -&gt; <span class="hljs-type">None</span>
    | <span class="hljs-type">Some</span> _ <span class="hljs-keyword">as</span> v -&gt; v;;

<span class="hljs-keyword">val</span> flat_assoc_opt : <span class="hljs-symbol">&#x27;a</span> -&gt; (<span class="hljs-symbol">&#x27;a</span> * <span class="hljs-symbol">&#x27;b</span> option) <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;b</span> option = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>لكنها لا يمكن أن تُضمَّن داخل أنماط أخرى. فمثلًا، النمط <code>Some (exception A)</code> غير صالح.</p>
<p>وعند استعمال الاستثناءات كبنية تحكّم، قد يفيد جعلها محلية قدر الإمكان باستعمال استثناء معرَّف محليًا. فمثلًا، مع الشيفرة</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> fixpoint f x =
    <span class="hljs-keyword">let</span> <span class="hljs-keyword">exception</span> <span class="hljs-type">Done</span> <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">let</span> x = <span class="hljs-built_in">ref</span> x <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">try</span> <span class="hljs-keyword">while</span> <span class="hljs-literal">true</span> <span class="hljs-keyword">do</span>
        <span class="hljs-keyword">let</span> y = f !x <span class="hljs-keyword">in</span>
        <span class="hljs-keyword">if</span> !x = y <span class="hljs-keyword">then</span> raise <span class="hljs-type">Done</span> <span class="hljs-keyword">else</span> x := y
      <span class="hljs-keyword">done</span>
    <span class="hljs-keyword">with</span> <span class="hljs-type">Done</span> -&gt; !x;;

<span class="hljs-keyword">val</span> fixpoint : (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span>) -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>لا تستطيع الدالة <code>f</code> أن ترفع الاستثناء <code>Done</code>، وهذا يزيل صنفًا كاملًا من الدوال سيئة السلوك.</p>
<h2 id="17-lazy-expressions-التعابير-الكسولة"><bdi>1.7 Lazy expressions </bdi>(التعابير الكسولة)</h2>
<p>يتيح لنا OCaml تأجيل بعض الحساب إلى وقت لاحق عندما نحتاج نتيجة ذلك الحساب.</p>
<p>نستعمل <code>lazy (expr)</code> لتأخير تقييم تعبير ما <code>expr</code>. فمثلًا، يمكن تأجيل حساب <code>1+1</code> إلى أن نحتاج نتيجة ذلك التعبير، وهي <code>2</code>. ولنرَ كيف نهيّئ تعبيرًا كسولًا.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> lazy_two = <span class="hljs-keyword">lazy</span> (print_endline <span class="hljs-string">&quot;lazy_two evaluation&quot;</span>; <span class="hljs-number">1</span> + <span class="hljs-number">1</span>);;

<span class="hljs-keyword">val</span> lazy_two : <span class="hljs-built_in">int</span> <span class="hljs-built_in">lazy_t</span> = &lt;<span class="hljs-keyword">lazy</span>&gt;
</code></pre>
<p>أضفنا <code>print_endline &quot;lazy_two evaluation&quot;</code> لنرى متى يُقيَّم التعبير الكسول.</p>
<p>تُعرض قيمة <code>lazy_two</code> على هيئة <code>&lt;lazy&gt;</code>، وهذا يعني أنّ التعبير لم يُقيَّم بعد، وأنّ قيمته النهائية غير معروفة.</p>
<p>لاحظ أنّ نوع <code>lazy_two</code> هو <code>int lazy_t</code>. غير أنّ النوع <code>'a lazy_t</code> اسم نوع داخلي، لذا يُفضَّل النوع <code>'a Lazy.t</code> حيثما أمكن.</p>
<p>وعندما نحتاج أخيرًا نتيجة تعبير كسول، يمكننا نداء <code>Lazy.force</code> عليه لإجبار تقييمه. والدالة <code>force</code> مأخوذة من الوحدة <code>Lazy</code> في المكتبة القياسية.</p>
<pre><code class="language-ocaml"># <span class="hljs-type">Lazy</span>.force lazy_two;;

lazy_two evaluation
- : <span class="hljs-built_in">int</span> = <span class="hljs-number">2</span>
</code></pre>
<p>لاحظ أنّ نداء الدالة أعلاه يطبع «lazy_two evaluation» ثم يُعيد القيمة الصريحة للحساب.</p>
<p>والآن إذا نظرنا إلى قيمة <code>lazy_two</code> نجد أنها لم تعد تُعرض على هيئة <code>&lt;lazy&gt;</code> بل على هيئة <code>lazy 2</code>.</p>
<pre><code class="language-ocaml"># lazy_two;;

- : <span class="hljs-built_in">int</span> <span class="hljs-built_in">lazy_t</span> = <span class="hljs-keyword">lazy</span> <span class="hljs-number">2</span>
</code></pre>
<p>والسبب أنّ <code>Lazy.force</code> تحفظ نتيجة التعبير المُجبَر في الذاكرة. بعبارة أخرى، كل نداء لاحق لـ <code>Lazy.force</code> على ذلك التعبير يُعيد نتيجة الحساب الأول دون إعادة حساب التعبير الكسول. ولنجبر <code>lazy_two</code> مرة أخرى.</p>
<pre><code class="language-ocaml"># <span class="hljs-type">Lazy</span>.force lazy_two;;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">2</span>
</code></pre>
<p>لا يُقيَّم التعبير هذه المرة؛ ولاحظ أنّ «lazy_two evaluation» لم تُطبع. بل تُعاد ببساطة نتيجة الحساب الأول.</p>
<p>وتوفّر أنماط الكسل طريقة أخرى لإجبار تعبير كسول.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> lazy_l = <span class="hljs-keyword">lazy</span> ([<span class="hljs-number">1</span>; <span class="hljs-number">2</span>] @ [<span class="hljs-number">3</span>; <span class="hljs-number">4</span>]);;

<span class="hljs-keyword">val</span> lazy_l : <span class="hljs-built_in">int</span> <span class="hljs-built_in">list</span> <span class="hljs-built_in">lazy_t</span> = &lt;<span class="hljs-keyword">lazy</span>&gt;

# <span class="hljs-keyword">let</span> <span class="hljs-keyword">lazy</span> l = lazy_l;;

<span class="hljs-keyword">val</span> l : <span class="hljs-built_in">int</span> <span class="hljs-built_in">list</span> = [<span class="hljs-number">1</span>; <span class="hljs-number">2</span>; <span class="hljs-number">3</span>; <span class="hljs-number">4</span>]
</code></pre>
<p>ويمكننا أيضًا استعمال أنماط الكسل في مطابقة الأنماط.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> maybe_eval lazy_guard lazy_expr =
    <span class="hljs-keyword">match</span> lazy_guard, lazy_expr <span class="hljs-keyword">with</span>
    | <span class="hljs-keyword">lazy</span> <span class="hljs-literal">false</span>, _ -&gt; <span class="hljs-string">&quot;matches if (Lazy.force lazy_guard = false); lazy_expr not forced&quot;</span>
    | <span class="hljs-keyword">lazy</span> <span class="hljs-literal">true</span>, <span class="hljs-keyword">lazy</span> _ -&gt; <span class="hljs-string">&quot;matches if (Lazy.force lazy_guard = true); lazy_expr forced&quot;</span>;;

<span class="hljs-keyword">val</span> maybe_eval : <span class="hljs-built_in">bool</span> <span class="hljs-built_in">lazy_t</span> -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">lazy_t</span> -&gt; <span class="hljs-built_in">string</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>لا يُجبَر التعبير الكسول <code>lazy_expr</code> إلا إذا أعطت قيمة <code>lazy_guard</code> القيمة <code>true</code> بعد حسابها. فالواقع أنّ نمط محرف البدل البسيط (غير الكسول) لا يجبر تقييم التعبير الكسول أبدًا، أمّا النمط الذي يحوي الكلمة المفتاحية <code>lazy</code>، حتى لو كان محرف بدل، فيجبر دائمًا تقييم الحساب المؤجَّل.</p>
<h2 id="18-symbolic-processing-of-expressions-المعالجة-الرمزية-للتعبيرات"><bdi>1.8 Symbolic processing of expressions </bdi>(المعالجة الرمزية للتعبيرات)</h2>
<p>نختم هذه المقدّمة بمثال أكمل يمثّل استعمال OCaml في المعالجة الرمزية: التلاعب الصوري بتعبيرات حسابية تحوي متغيّرات. ويصف النوع المتغيّر التالي التعبيرات التي سنتلاعب بها:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">type</span> expression =
      <span class="hljs-type">Const</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">float</span>
    | <span class="hljs-type">Var</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>
    | <span class="hljs-type">Sum</span> <span class="hljs-keyword">of</span> expression * expression    <span class="hljs-comment">(* e1 + e2 *)</span>
    | <span class="hljs-type">Diff</span> <span class="hljs-keyword">of</span> expression * expression   <span class="hljs-comment">(* e1 - e2 *)</span>
    | <span class="hljs-type">Prod</span> <span class="hljs-keyword">of</span> expression * expression   <span class="hljs-comment">(* e1 * e2 *)</span>
    | <span class="hljs-type">Quot</span> <span class="hljs-keyword">of</span> expression * expression   <span class="hljs-comment">(* e1 / e2 *)</span>
  ;;

<span class="hljs-keyword">type</span> expression =
    <span class="hljs-type">Const</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">float</span>
  | <span class="hljs-type">Var</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>
  | <span class="hljs-type">Sum</span> <span class="hljs-keyword">of</span> expression * expression
  | <span class="hljs-type">Diff</span> <span class="hljs-keyword">of</span> expression * expression
  | <span class="hljs-type">Prod</span> <span class="hljs-keyword">of</span> expression * expression
  | <span class="hljs-type">Quot</span> <span class="hljs-keyword">of</span> expression * expression
</code></pre>
<p>نعرّف أولًا دالة لتقييم تعبير بمعلومية بيئة تربط أسماء المتغيّرات بقيمها. وللتبسيط، نمثّل البيئة بقائمة اقتران.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">exception</span> <span class="hljs-type">Unbound_variable</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>;;

<span class="hljs-keyword">exception</span> <span class="hljs-type">Unbound_variable</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>

# <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> eval env exp =
    <span class="hljs-keyword">match</span> exp <span class="hljs-keyword">with</span>
      <span class="hljs-type">Const</span> c -&gt; c
    | <span class="hljs-type">Var</span> v -&gt;
        (<span class="hljs-keyword">try</span> <span class="hljs-type">List</span>.assoc v env <span class="hljs-keyword">with</span> <span class="hljs-type">Not_found</span> -&gt; raise (<span class="hljs-type">Unbound_variable</span> v))
    | <span class="hljs-type">Sum</span>(f, g) -&gt; eval env f +. eval env g
    | <span class="hljs-type">Diff</span>(f, g) -&gt; eval env f -. eval env g
    | <span class="hljs-type">Prod</span>(f, g) -&gt; eval env f *. eval env g
    | <span class="hljs-type">Quot</span>(f, g) -&gt; eval env f /. eval env g;;

<span class="hljs-keyword">val</span> eval : (<span class="hljs-built_in">string</span> * <span class="hljs-built_in">float</span>) <span class="hljs-built_in">list</span> -&gt; expression -&gt; <span class="hljs-built_in">float</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# eval [(<span class="hljs-string">&quot;x&quot;</span>, <span class="hljs-number">1.0</span>); (<span class="hljs-string">&quot;y&quot;</span>, <span class="hljs-number">3.14</span>)] (<span class="hljs-type">Prod</span>(<span class="hljs-type">Sum</span>(<span class="hljs-type">Var</span> <span class="hljs-string">&quot;x&quot;</span>, <span class="hljs-type">Const</span> <span class="hljs-number">2.0</span>), <span class="hljs-type">Var</span> <span class="hljs-string">&quot;y&quot;</span>));;

- : <span class="hljs-built_in">float</span> = <span class="hljs-number">9.42</span>
</code></pre>
<p>والآن، في معالجة رمزية حقيقية، نعرّف مشتقّة تعبير بالنسبة إلى متغيّر <code>dv</code>:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> deriv exp dv =
    <span class="hljs-keyword">match</span> exp <span class="hljs-keyword">with</span>
      <span class="hljs-type">Const</span> c -&gt; <span class="hljs-type">Const</span> <span class="hljs-number">0.0</span>
    | <span class="hljs-type">Var</span> v -&gt; <span class="hljs-keyword">if</span> v = dv <span class="hljs-keyword">then</span> <span class="hljs-type">Const</span> <span class="hljs-number">1.0</span> <span class="hljs-keyword">else</span> <span class="hljs-type">Const</span> <span class="hljs-number">0.0</span>
    | <span class="hljs-type">Sum</span>(f, g) -&gt; <span class="hljs-type">Sum</span>(deriv f dv, deriv g dv)
    | <span class="hljs-type">Diff</span>(f, g) -&gt; <span class="hljs-type">Diff</span>(deriv f dv, deriv g dv)
    | <span class="hljs-type">Prod</span>(f, g) -&gt; <span class="hljs-type">Sum</span>(<span class="hljs-type">Prod</span>(f, deriv g dv), <span class="hljs-type">Prod</span>(deriv f dv, g))
    | <span class="hljs-type">Quot</span>(f, g) -&gt; <span class="hljs-type">Quot</span>(<span class="hljs-type">Diff</span>(<span class="hljs-type">Prod</span>(deriv f dv, g), <span class="hljs-type">Prod</span>(f, deriv g dv)),
                         <span class="hljs-type">Prod</span>(g, g))
  ;;

<span class="hljs-keyword">val</span> deriv : expression -&gt; <span class="hljs-built_in">string</span> -&gt; expression = &lt;<span class="hljs-keyword">fun</span>&gt;

# deriv (<span class="hljs-type">Quot</span>(<span class="hljs-type">Const</span> <span class="hljs-number">1.0</span>, <span class="hljs-type">Var</span> <span class="hljs-string">&quot;x&quot;</span>)) <span class="hljs-string">&quot;x&quot;</span>;;

- : expression =
<span class="hljs-type">Quot</span> (<span class="hljs-type">Diff</span> (<span class="hljs-type">Prod</span> (<span class="hljs-type">Const</span> <span class="hljs-number">0.</span>, <span class="hljs-type">Var</span> <span class="hljs-string">&quot;x&quot;</span>), <span class="hljs-type">Prod</span> (<span class="hljs-type">Const</span> <span class="hljs-number">1.</span>, <span class="hljs-type">Const</span> <span class="hljs-number">1.</span>)),
 <span class="hljs-type">Prod</span> (<span class="hljs-type">Var</span> <span class="hljs-string">&quot;x&quot;</span>, <span class="hljs-type">Var</span> <span class="hljs-string">&quot;x&quot;</span>))
</code></pre>
<h2 id="19-pretty-printing-الطباعة-الجميلة"><bdi>1.9 Pretty-printing </bdi>(الطباعة الجميلة)</h2>
<p>كما تُظهر الأمثلة أعلاه، يصير التمثيل الداخلي للتعبيرات (ويُسمّى أيضًا <em>البنية النحوية المجرّدة</em>) عسير القراءة والكتابة سريعًا كلما كبرت التعبيرات. فنحتاج إلى طابعة ومحلّل نحوي للانتقال ذهابًا وإيابًا بين البنية النحوية المجرّدة و<em>البنية النحوية الملموسة</em>، وهي في حالة التعبيرات التدوين الجبري المألوف (مثل <code>2*x+1</code>).</p>
<p>نراعي في دالة الطباعة قواعد الأولوية المعتادة (أي أنّ <code>*</code> أقوى ربطًا من <code>+</code>) لتجنّب طباعة أقواس لا لزوم لها. ولهذا نحتفظ بأولوية المعامل الحالية، ولا نطبع الأقواس حول معامل إلا إذا كانت أولويته أدنى من الأولوية الحالية.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> print_expr exp =
    <span class="hljs-comment">(* Local function definitions *)</span>
    <span class="hljs-keyword">let</span> open_paren prec op_prec =
      <span class="hljs-keyword">if</span> prec &gt; op_prec <span class="hljs-keyword">then</span> print_string <span class="hljs-string">&quot;(&quot;</span> <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">let</span> close_paren prec op_prec =
      <span class="hljs-keyword">if</span> prec &gt; op_prec <span class="hljs-keyword">then</span> print_string <span class="hljs-string">&quot;)&quot;</span> <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> print prec exp =     <span class="hljs-comment">(* prec is the current precedence *)</span>
      <span class="hljs-keyword">match</span> exp <span class="hljs-keyword">with</span>
        <span class="hljs-type">Const</span> c -&gt; print_float c
      | <span class="hljs-type">Var</span> v -&gt; print_string v
      | <span class="hljs-type">Sum</span>(f, g) -&gt;
          open_paren prec <span class="hljs-number">0</span>;
          print <span class="hljs-number">0</span> f; print_string <span class="hljs-string">&quot; + &quot;</span>; print <span class="hljs-number">0</span> g;
          close_paren prec <span class="hljs-number">0</span>
      | <span class="hljs-type">Diff</span>(f, g) -&gt;
          open_paren prec <span class="hljs-number">0</span>;
          print <span class="hljs-number">0</span> f; print_string <span class="hljs-string">&quot; - &quot;</span>; print <span class="hljs-number">1</span> g;
          close_paren prec <span class="hljs-number">0</span>
      | <span class="hljs-type">Prod</span>(f, g) -&gt;
          open_paren prec <span class="hljs-number">2</span>;
          print <span class="hljs-number">2</span> f; print_string <span class="hljs-string">&quot; * &quot;</span>; print <span class="hljs-number">2</span> g;
          close_paren prec <span class="hljs-number">2</span>
      | <span class="hljs-type">Quot</span>(f, g) -&gt;
          open_paren prec <span class="hljs-number">2</span>;
          print <span class="hljs-number">2</span> f; print_string <span class="hljs-string">&quot; / &quot;</span>; print <span class="hljs-number">3</span> g;
          close_paren prec <span class="hljs-number">2</span>
    <span class="hljs-keyword">in</span> print <span class="hljs-number">0</span> exp;;

<span class="hljs-keyword">val</span> print_expr : expression -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-keyword">let</span> e = <span class="hljs-type">Sum</span>(<span class="hljs-type">Prod</span>(<span class="hljs-type">Const</span> <span class="hljs-number">2.0</span>, <span class="hljs-type">Var</span> <span class="hljs-string">&quot;x&quot;</span>), <span class="hljs-type">Const</span> <span class="hljs-number">1.0</span>);;

<span class="hljs-keyword">val</span> e : expression = <span class="hljs-type">Sum</span> (<span class="hljs-type">Prod</span> (<span class="hljs-type">Const</span> <span class="hljs-number">2.</span>, <span class="hljs-type">Var</span> <span class="hljs-string">&quot;x&quot;</span>), <span class="hljs-type">Const</span> <span class="hljs-number">1.</span>)

# print_expr e; print_newline <span class="hljs-literal">()</span>;;

<span class="hljs-number">2.</span> * x + <span class="hljs-number">1.</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>

# print_expr (deriv e <span class="hljs-string">&quot;x&quot;</span>); print_newline <span class="hljs-literal">()</span>;;

<span class="hljs-number">2.</span> * <span class="hljs-number">1.</span> + <span class="hljs-number">0.</span> * x + <span class="hljs-number">0.</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>
</code></pre>
<h2 id="110-printf-formats-صيغ-printf"><bdi>1.10 Printf formats </bdi>(صيغ Printf)</h2>
<p>توجد دالة <code>printf</code> في الوحدة <code>Printf</code> (انظر الفصل 2) تتيح لك إنتاج مخرجات منسَّقة بإيجاز أكبر. وهي تتبع سلوك الدالة <code>printf</code> في مكتبة C القياسية. تأخذ الدالة <code>printf</code> سلسلة صيغة تصف المخرجات المطلوبة نصًّا تتخلّله محدِّدات (مثل <code>%d</code> و<code>%f</code>). ثم تُستبدل المحدِّدات بالوسائط التالية حسب ترتيب ظهورها في سلسلة الصيغة:</p>
<pre><code class="language-ocaml"># <span class="hljs-type">Printf</span>.printf <span class="hljs-string">&quot;%i + %i is an integer value, %F * %F is a float, %S\\n&quot;</span>
  <span class="hljs-number">3</span> <span class="hljs-number">2</span> <span class="hljs-number">4.5</span> <span class="hljs-number">1.</span> <span class="hljs-string">&quot;this is a string&quot;</span>;;

<span class="hljs-number">3</span> + <span class="hljs-number">2</span> is an integer <span class="hljs-keyword">value</span>, <span class="hljs-number">4.5</span> * <span class="hljs-number">1.</span> is a <span class="hljs-built_in">float</span>, <span class="hljs-string">&quot;this is a string&quot;</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>
</code></pre>
<p>يتحقّق نظام أنواع OCaml من توافق أنواع الوسائط مع المحدِّدات. وإذا مرّرت وسيطًا من نوع لا يوافق محدِّد الصيغة، عرض المترجم رسالة خطأ:</p>
<pre><code class="language-ocaml"># <span class="hljs-type">Printf</span>.printf <span class="hljs-string">&quot;Float value: %F&quot;</span> <span class="hljs-number">42</span>;;

<span class="hljs-type">Error</span>: <span class="hljs-type">The</span> constant <span class="hljs-number">42</span> has <span class="hljs-keyword">type</span> <span class="hljs-built_in">int</span> but an expression was expected <span class="hljs-keyword">of</span> <span class="hljs-keyword">type</span>
         <span class="hljs-built_in">float</span>
<span class="hljs-type">Hint</span>: <span class="hljs-type">Did</span> you mean <span class="hljs-number">42.</span>?
</code></pre>
<p>والدالة <code>fprintf</code> مثل <code>printf</code> إلا أنها تأخذ قناة إخراج وسيطًا أول. وقد يكون المحدِّد <code>%a</code> نافعًا لتعريف طابعات مخصّصة (للأنواع المخصّصة). فمثلًا، يمكننا إنشاء قالب طباعة يحوّل وسيطًا صحيحًا إلى تمثيل عشري مُوقَّع:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> pp_int ppf n = <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;%d&quot;</span> n;;

<span class="hljs-keyword">val</span> pp_int : <span class="hljs-built_in">out_channel</span> -&gt; <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-type">Printf</span>.printf <span class="hljs-string">&quot;Outputting an integer using a custom printer: %a &quot;</span> pp_int <span class="hljs-number">42</span>;;

<span class="hljs-type">Outputting</span> an integer using a custom printer: <span class="hljs-number">42</span> - : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>
</code></pre>
<p>وميزة هذه الطابعات القائمة على المحدِّد <code>%a</code> أنها قابلة للتركيب معًا لإنشاء طابعات أعقد خطوةً بخطوة. ويمكننا تعريف مُركِّب يحوّل طابعة للنوع <code>'a</code> إلى طابعة لقيمة اختيارية من النوع <code>'a</code>:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> pp_option printer ppf = <span class="hljs-keyword">function</span>
    | <span class="hljs-type">None</span> -&gt; <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;None&quot;</span>
    | <span class="hljs-type">Some</span> v -&gt; <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;Some(%a)&quot;</span> printer v;;

<span class="hljs-keyword">val</span> pp_option :
  (<span class="hljs-built_in">out_channel</span> -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-built_in">unit</span>) -&gt; <span class="hljs-built_in">out_channel</span> -&gt; <span class="hljs-symbol">&#x27;a</span> option -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# <span class="hljs-type">Printf</span>.fprintf stdout
    <span class="hljs-string">&quot;The current setting is %a. \\nThere is only %a\\n&quot;</span>
    (pp_option pp_int) (<span class="hljs-type">Some</span> <span class="hljs-number">3</span>)
    (pp_option pp_int) <span class="hljs-type">None</span>
  ;;

<span class="hljs-type">The</span> current setting is <span class="hljs-type">Some</span>(<span class="hljs-number">3</span>).
<span class="hljs-type">There</span> is only <span class="hljs-type">None</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>
</code></pre>
<p>إذا كانت قيمة وسيطها <code>None</code>، طبعت الطابعة التي تُعيدها <code>pp_option printer</code> النص <code>None</code>، وإلّا استعملت الطابعة المزوّدة لطباعة <code>Some</code>.</p>
<p>وهذه طريقة إعادة كتابة الطابعة الجميلة باستعمال <code>fprintf</code>:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> pp_expr ppf expr =
    <span class="hljs-keyword">let</span> open_paren prec op_prec output =
      <span class="hljs-keyword">if</span> prec &gt; op_prec <span class="hljs-keyword">then</span> <span class="hljs-type">Printf</span>.fprintf output <span class="hljs-string">&quot;%s&quot;</span> <span class="hljs-string">&quot;(&quot;</span> <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">let</span> close_paren prec op_prec output =
      <span class="hljs-keyword">if</span> prec &gt; op_prec <span class="hljs-keyword">then</span> <span class="hljs-type">Printf</span>.fprintf output <span class="hljs-string">&quot;%s&quot;</span> <span class="hljs-string">&quot;)&quot;</span> <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> print prec ppf expr =
        <span class="hljs-keyword">match</span> expr <span class="hljs-keyword">with</span>
        | <span class="hljs-type">Const</span> c -&gt; <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;%F&quot;</span> c
        | <span class="hljs-type">Var</span> v -&gt; <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;%s&quot;</span> v
        | <span class="hljs-type">Sum</span>(f, g) -&gt;
            open_paren prec <span class="hljs-number">0</span> ppf;
            <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;%a + %a&quot;</span> (print <span class="hljs-number">0</span>) f (print <span class="hljs-number">0</span>) g;
            close_paren prec <span class="hljs-number">0</span> ppf
        | <span class="hljs-type">Diff</span>(f, g) -&gt;
            open_paren prec <span class="hljs-number">0</span> ppf;
            <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;%a - %a&quot;</span> (print <span class="hljs-number">0</span>) f (print <span class="hljs-number">1</span>) g;
            close_paren prec <span class="hljs-number">0</span> ppf
        | <span class="hljs-type">Prod</span>(f, g) -&gt;
            open_paren prec <span class="hljs-number">2</span> ppf;
            <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;%a * %a&quot;</span> (print <span class="hljs-number">2</span>) f (print <span class="hljs-number">2</span>) g;
            close_paren prec <span class="hljs-number">2</span> ppf
        | <span class="hljs-type">Quot</span>(f, g) -&gt;
            open_paren prec <span class="hljs-number">2</span> ppf;
            <span class="hljs-type">Printf</span>.fprintf ppf <span class="hljs-string">&quot;%a / %a&quot;</span> (print <span class="hljs-number">2</span>) f (print <span class="hljs-number">3</span>) g;
            close_paren prec <span class="hljs-number">2</span> ppf
    <span class="hljs-keyword">in</span> print <span class="hljs-number">0</span> ppf expr;;

<span class="hljs-keyword">val</span> pp_expr : <span class="hljs-built_in">out_channel</span> -&gt; expression -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;

# pp_expr stdout e; print_newline <span class="hljs-literal">()</span>;;

<span class="hljs-number">2.</span> * x + <span class="hljs-number">1.</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>

# pp_expr stdout (deriv e <span class="hljs-string">&quot;x&quot;</span>); print_newline <span class="hljs-literal">()</span>;;

<span class="hljs-number">2.</span> * <span class="hljs-number">1.</span> + <span class="hljs-number">0.</span> * x + <span class="hljs-number">0.</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>
</code></pre>
<p>نظرًا إلى طريقة بناء سلاسل الصيغ، يتطلّب تخزين سلسلة صيغة تعليقًا نوعيًا صريحًا:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> str : _ format =
      <span class="hljs-string">&quot;%i is an integer value, %F is a float, %S\\n&quot;</span>;;
</code></pre>
<pre><code class="language-ocaml"># <span class="hljs-type">Printf</span>.printf str <span class="hljs-number">3</span> <span class="hljs-number">4.5</span> <span class="hljs-string">&quot;string value&quot;</span>;;

<span class="hljs-number">3</span> is an integer <span class="hljs-keyword">value</span>, <span class="hljs-number">4.5</span> is a <span class="hljs-built_in">float</span>, <span class="hljs-string">&quot;string value&quot;</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>
</code></pre>
<h2 id="111-standalone-ocaml-programs-برامج-ocaml-المستقلة"><bdi>1.11 Standalone OCaml programs </bdi>(برامج OCaml المستقلة)</h2>
<p>نُفِّذت جميع الأمثلة المعروضة حتى الآن في النظام التفاعلي. ويمكن أيضًا ترجمة شيفرة OCaml على نحو منفصل وتنفيذها بغير تفاعل باستعمال المترجمين الدفعيين <code>ocamlc</code> و<code>ocamlopt</code>. ويجب وضع الشيفرة المصدرية في ملف بامتداد <code>.ml</code>، وهو يتكوّن من متتالية من العبارات تُقيَّم وقت التشغيل حسب ترتيب ظهورها في الملف المصدري. وعلى خلاف الوضع في النمط التفاعلي، لا تُطبع الأنواع والقيم تلقائيًا؛ بل يجب أن ينادي البرنامج دوال الطباعة صراحةً لإنتاج مخرجات. ولا يُشترط <code>;;</code> المستعمل في الأمثلة التفاعلية في الملفات المصدرية المعدّة للاستعمال مع مترجمات OCaml، لكنه قد يفيد في تعليم نهاية تعبير على المستوى الأعلى دون لبس حتى عند وجود أخطاء نحوية. وهذا برنامج مستقل نموذجي لطباعة القاسم المشترك الأكبر لعددين:</p>
<pre><code class="language-text">(* File gcd.ml *)
let rec gcd a b =
  if b = 0 then a
  else gcd b (a mod b);;

let main () =
  let a = int_of_string Sys.argv.(1) in
  let b = int_of_string Sys.argv.(2) in
  Printf.printf &quot;%d\\n&quot; (gcd a b);
  exit 0;;
main ();;
</code></pre>
<p>‏<code>Sys.argv</code> مصفوفة سلاسل تحوي وسائط سطر الأوامر؛ لذا <code>Sys.argv.(1)</code> هو الوسيط الأول في سطر الأوامر. ويُترجم البرنامج أعلاه ويُنفَّذ بأوامر الصدفة الآتية:</p>
<pre><code class="language-text">$ ocamlc -o gcd gcd.ml
$ ./gcd 6 9
3
$ ./gcd 7 11
1
</code></pre>
<p>البرامج المستقلة الأعقد في OCaml تتكوّن عادةً من عدّة ملفات مصدرية، ويمكنها الربط بمكتبات مترجمة مسبقًا. ويشرح الفصلان 13 و16 كيفية استعمال المترجمين الدفعيين <code>ocamlc</code> و<code>ocamlopt</code>. ويمكن أتمتة إعادة ترجمة مشاريع OCaml متعدّدة الملفات باستعمال أنظمة بناء خارجية، مثل <a href="https://github.com/ocaml/dune">dune</a>.</p>
`,c={book:s,chapter:a,chapterTitle:n,slug:l,title:p,headings:e,html:t};export{s as book,a as chapter,n as chapterTitle,c as default,e as headings,t as html,l as slug,p as title};
