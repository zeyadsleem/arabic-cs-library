const s="go-production",p="go",n="برمجة Go الاحترافية من الصفر",a="concurrency",e="التزامن",o=[{depth:2,id:"goroutine",text:"goroutine"},{depth:2,id:"القنوات",text:"القنوات"},{depth:2,id:"إغلاق-القناة-والمرور-عليها",text:"إغلاق القناة والمرور عليها"},{depth:2,id:"المزامنة-التقليدية",text:"المزامنة التقليدية"},{depth:2,id:"أخطاء-التزامن-لا-تختفي",text:"أخطاء التزامن لا تختفي"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="goroutine">goroutine</h2>
<p>كل برنامج Go يبدأ بـ goroutine واحدة اسمها <code>main</code>. والكلمة <code>go</code> قبل أي نداء دالة تُشغّل تلك الدالة في goroutine جديدة تعمل بالتوازي مع غيرها:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">say</span><span class="hljs-params">(s <span class="hljs-type">string</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">5</span>; i++ {
		time.Sleep(<span class="hljs-number">100</span> * time.Millisecond)
		fmt.Println(s)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">go</span> say(<span class="hljs-string">&quot;world&quot;</span>)
	say(<span class="hljs-string">&quot;hello&quot;</span>)
}
</code></pre>
<p>الناتج يخلط <code>hello</code> و<code>world</code> بلا ترتيب ثابت. وهذا ليس عيبًا بل تعريف التزامن: تنفيذ مهام متعددة بكفاءة، دون وعد بترتيب. أما التوازي (parallelism) فميزة عتاد: تنفيذ فعلي في اللحظة نفسها على أنوية مختلفة. التزامن قرار برمجي، والتوازي نتيجة يعطيها المعالج.</p>
<p>الـ goroutine ليست خيط نظام تشغيل. هي كائن يديره مجدول Go (scheduler) داخل العملية، وحجمها الابتدائي 2 إلى 4 كيلوبايت ويكبر وينكمش حسب الحاجة، بينما خيط نظام التشغيل يبدأ من مئات الكيلوبايت إلى ميغابايت. الفرق هو ما يسمح بآلاف الـ goroutines في خدمة واحدة.</p>
<p>وقاعدة قاتلة ينساها المبتدئ: حين تعود <code>main</code>، ينتهي البرنامج وتموت كل الـ goroutines الأخرى، سواء أنجزت عملها أو لا. ولا ضمان أن goroutine بدأت قبل السطر التالي. من أراد نتيجة من goroutine فعليه أن ينتظرها صراحةً.</p>
<h2 id="القنوات">القنوات</h2>
<p>فلسفة Go في التزامن ليست مشاركة الذاكرة، بل تمرير الرسائل: «لا تتواصل بمشاركة الذاكرة، بل شارك الذاكرة بالتواصل». والأداة هي القناة (channel)، وهي نوع يحمل قيمًا بين goroutines:</p>
<pre><code class="language-go">ch := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> { ch &lt;- <span class="hljs-number">42</span> }()  <span class="hljs-comment">// إرسال</span>
v := &lt;-ch                 <span class="hljs-comment">// استقبال</span>
</code></pre>
<p>الإرسال والاستقبال يتزامنان: قناة بلا سعة (unbuffered) تُوقف المُرسل حتى يصل مستلم، وتُوقف المستلم حتى يصل مُرسل. هذا التزامن هو ما يجعل القناة أداة تنسيق لا مجرد صندوق.</p>
<p>وللقناة سعة:</p>
<pre><code class="language-go">buf := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>, <span class="hljs-number">3</span>)
</code></pre>
<p>قناة بسعة 3 تقبل ثلاث قيم دون أن ينتظر المُرسل. وبعد امتلائها يتوقّف الإرسال حتى يُفرَّغ مكان. والسعة أداة ضبط للضغط، لا مجرد تحسين.</p>
<h2 id="إغلاق-القناة-والمرور-عليها">إغلاق القناة والمرور عليها</h2>
<pre><code class="language-go"><span class="hljs-built_in">close</span>(ch)

<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> ch {
	fmt.Println(v)
}
</code></pre>
<p><code>range</code> على قناة تستقبل القيم واحدة واحدة حتى تُغلق. وإغلاق القناة إشارة إلى «انتهى الإرسال»، لا إلى «انتهى الاستقبال». ومن يرسل على قناة مغلقة يُسبب <code>panic</code>؛ والقاعدة أن المُرسل هو من يُغلق، لا المستلم.</p>
<p>والاستقبال بصيغة القيمتين يخبرك إن كانت القناة مغلقة:</p>
<pre><code class="language-go">v, ok := &lt;-ch   <span class="hljs-comment">// ok == false بعد الإغلاق وفراغ القناة</span>
</code></pre>
<h2 id="المزامنة-التقليدية">المزامنة التقليدية</h2>
<p>Go لا تمنع أدوات التزامن الكلاسيكية. <code>sync.WaitGroup</code> للانتظار حتى تنتهي مجموعة goroutines:</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> wg sync.WaitGroup
<span class="hljs-keyword">for</span> _, url := <span class="hljs-keyword">range</span> urls {
	wg.Add(<span class="hljs-number">1</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(u <span class="hljs-type">string</span>)</span></span> {
		<span class="hljs-keyword">defer</span> wg.Done()
		fetch(u)
	}(url)
}
wg.Wait()
</code></pre>
<p>و<code>sync.Mutex</code> لحماية حالة مشتركة حين يكون التمرير بالرسائل غير مناسب. والفيديو يقول إنّ القنوات هي الخيار الأول الذي يستحق التجربة، لكن <code>Mutex</code> ليست خطأً؛ هي أداة صحيحة في مواضعها، ومنها حماية عدّاد أو خريطة يكتب فيها عدة goroutines.</p>
<h2 id="أخطاء-التزامن-لا-تختفي">أخطاء التزامن لا تختفي</h2>
<p>الفيديو صريح: القنوات تقلّل الأخطاء الكلاسيكية (الجمود، والتجويع، والقراءة المتسابقة) لأنها تُجبرك على تصميم التواصل، لكنها لا تُزيلها. الجمود يبقى ممكنًا: قناتان تنتظر كل منهما الأخرى، أو goroutine تُرسل على قناة لا يقرأ منها أحد. ولهذا فإنّ أهم مهارة هنا ليست حفظ الصياغة، بل رسم من ينتظر من.</p>
<p><img src="/arabic-cs-library/images/go-production/concurrency.webp" alt="لقطة من الفيديو: التزامن"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=17637s">The LAST Go basics video you will ever watch</a> — قسم «concurrency»</li>
<li><a href="https://go.dev/tour/concurrency/1">A Tour of Go: Goroutines</a> و<a href="https://go.dev/tour/concurrency/2">Channels</a></li>
<li><a href="https://go.dev/doc/effective_go#concurrency">Effective Go: Concurrency</a></li>
<li><a href="https://go.dev/blog/concurrency-patterns">Go Concurrency Patterns</a> و<a href="https://go.dev/blog/codelab-share">Share Memory By Communicating</a></li>
</ul>
`,l={book:s,chapter:"go",chapterTitle:n,slug:a,title:e,headings:o,html:c};export{s as book,p as chapter,n as chapterTitle,l as default,o as headings,c as html,a as slug,e as title};
