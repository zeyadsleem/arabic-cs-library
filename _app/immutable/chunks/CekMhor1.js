const s="go-production",c="go",n="برمجة Go الاحترافية من الصفر",e="effective-functions",a="الدوال والتخصيص",p=[{depth:2,id:"لماذا-تعيد-go-أكثر-من-قيمة",text:"لماذا تُعيد Go أكثر من قيمة"},{depth:2,id:"قيم-الإرجاع-المسماة",text:"قيم الإرجاع المسمّاة"},{depth:2,id:"التخصيص-new-وmake",text:"التخصيص: new وmake"},{depth:2,id:"الباني-constructor",text:"البانِي (constructor)"},{depth:2,id:"الطباعة",text:"الطباعة"},{depth:2,id:"stringer",text:"Stringer"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="لماذا-تعيد-go-أكثر-من-قيمة">لماذا تُعيد Go أكثر من قيمة</h2>
<p>في C، تُشير الدالة إلى فشلها بإرجاع <code>-1</code> أو رمز خاص، فيضطر المستدعي إلى التحقق من كل نداء بطريقة مختلفة حسب الدالة. Go حلّت ذلك بإرجاع قيمتين: القيمة والخطأ معًا. المستدعي يعرف دائمًا أين يبحث عن الخطأ، ويستطيع أن يقرّر المسار فورًا.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">readConfig</span><span class="hljs-params">(path <span class="hljs-type">string</span>)</span></span> (Config, <span class="hljs-type">error</span>)
</code></pre>
<p>التوقيع نفسه يعلن الاحتمالين. وهذا هو الفرق الجوهري عن الاستثناءات: لا شيء يحدث خلف ظهرك؛ الخطأ قيمة تُعاد وتُعالج.</p>
<h2 id="قيم-الإرجاع-المسماة">قيم الإرجاع المسمّاة</h2>
<p>يمكن تسمية قيم الإرجاع، فتُهيّأ بقيمها الصفرية قبل التنفيذ، ويمكن أن تنتهي الدالة بـ <code>return</code> وحدها:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">split</span><span class="hljs-params">(sum <span class="hljs-type">int</span>)</span></span> (x, y <span class="hljs-type">int</span>) {
	x = sum * <span class="hljs-number">4</span> / <span class="hljs-number">9</span>
	y = sum - x
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>الوثيقة تعرضها ثم ينصح الفيديو بتجنّبها، والسبب عملي: في دالة طويلة، <code>return</code> عارية تُخفي ما يُعاد، ويصبح على القارئ أن يتتبّع قيم <code>x</code> و<code>y</code> من أول الدالة. الأنواع في التوقيع و<code>return x, y</code> صريحة أوضح.</p>
<h2 id="التخصيص-new-وmake">التخصيص: new وmake</h2>
<p>هما أداتان مختلفتان، والخلط بينهما مصدر ارتباك دائم.</p>
<p><strong><code>new(T)</code></strong> تُخصّص ذاكرة لنوع <code>T</code>، وتهيّئها بقيمتها الصفرية، وتُعيد مؤشرًا:</p>
<pre><code class="language-go">b := <span class="hljs-built_in">new</span>(Book)   <span class="hljs-comment">// *Book، وb.Name == &quot;&quot;</span>
</code></pre>
<p><strong><code>make</code></strong> لا تعمل إلا على ثلاثة أنواع: القطاعات والقوائم والقنوات. والسبب أن قيمتها الصفرية <code>nil</code>، وهي غير صالحة للاستخدام، فتحتاج إلى تهيئة حقيقية داخلية:</p>
<pre><code class="language-go">s := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">10</span>, <span class="hljs-number">100</span>)  <span class="hljs-comment">// طول 10، سعة 100</span>
m := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)
ch := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>, <span class="hljs-number">5</span>)
</code></pre>
<p>فـ <code>new([]int)</code> ممكنة نحويًا لكنها عديمة الفائدة: تُعيد مؤشرًا إلى قطاع <code>nil</code>. والقاعدة التي تُحفظ: <strong><code>new</code> لأي نوع، و<code>make</code> للثلاثة فقط</strong>.</p>
<h2 id="الباني-constructor">البانِي (constructor)</h2>
<p>لأن القيمة الصفرية ليست دائمًا حالة صالحة، تُكتب دالة إنشاء:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NewFile</span><span class="hljs-params">(name <span class="hljs-type">string</span>, perm os.FileMode)</span></span> (*File, <span class="hljs-type">error</span>) {
	<span class="hljs-keyword">if</span> name == <span class="hljs-string">&quot;&quot;</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, errors.New(<span class="hljs-string">&quot;name required&quot;</span>)
	}
	<span class="hljs-keyword">return</span> &amp;File{name: name, perm: perm}, <span class="hljs-literal">nil</span>
}
</code></pre>
<p>العُرف أن تُسمّى <code>New</code> أو <code>NewX</code>، وأن تُعيد النوع والخطأ معًا، وأن ترفض المدخلات غير الصالحة قبل أن تُنشئ شيئًا. والقيمة الحرفية <code>&amp;File{...}</code> تُغني عن <code>new</code> في أغلب الحالات.</p>
<h2 id="الطباعة">الطباعة</h2>
<p><code>fmt</code> توفر أربع دوال تختلف في الوجهة لا في التنسيق: <code>Printf</code> إلى المخرج القياسي، و<code>Fprintf</code> إلى <code>io.Writer</code> (ملف أو اتصال أو سجل)، و<code>Sprintf</code> تُعيد النص دون طباعة، و<code>Println</code> تطبع القيم وتضيف سطرًا.</p>
<p>والأفعال: <code>%d</code> لعدد صحيح، و<code>%s</code> لنص، و<code>%q</code> لنص بين علامتي تنصيص، و<code>%T</code> لنوع القيمة، و<code>%v</code> فعل عام يطبع أي قيمة بصيغتها الافتراضية، و<code>%+v</code> يضيف أسماء الحقول في البنى. وهذا الأخير هو ما ستستخدمه في السجل والتشخيص.</p>
<h2 id="stringer">Stringer</h2>
<p>لتخصيص شكل الطباعة، عرّف طريقة <code>String() string</code> على نوعك، فيستخدمها <code>fmt</code> تلقائيًا:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> MyString <span class="hljs-type">string</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(m MyString)</span></span> String() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> fmt.Sprintf(<span class="hljs-string">&quot;MyString=%s&quot;</span>, <span class="hljs-type">string</span>(m))
}
</code></pre>
<p>وهذه أول مرة ترى فيها فائدة عملية للواجهات في المكتبة القياسية: <code>fmt</code> كُتبت قبل نوعك، وتستدعي طريقتك إن وجدتها.</p>
<p><img src="/arabic-cs-library/images/go-production/effective-functions.webp" alt="لقطة من الفيديو: الدوال والتخصيص"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=pstmrHZeJd4&amp;t=1683s">Effective GO</a> — أقسام «Functions and return values» و«Allocation with new» و«Constructors» و«Allocation with make» و«Printing»</li>
<li><a href="https://go.dev/doc/effective_go#functions">Effective Go: Functions</a> و<a href="https://go.dev/doc/effective_go#allocation_new">Allocation with new</a></li>
<li><a href="https://pkg.go.dev/fmt">حزمة fmt</a> — الأفعال والقواعد</li>
<li><a href="https://go.dev/wiki/CodeReviewComments#named-result-parameters">Go Code Review Comments: Named Result Parameters</a></li>
</ul>
`,t={book:s,chapter:"go",chapterTitle:n,slug:e,title:a,headings:p,html:o};export{s as book,c as chapter,n as chapterTitle,t as default,p as headings,o as html,e as slug,a as title};
