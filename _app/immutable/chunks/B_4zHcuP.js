const s="go-production",t="go",n="برمجة Go الاحترافية من الصفر",a="generics",e="الأجناس (Generics)",p=[{depth:2,id:"المشكلة-التي-جاءت-الأجناس-لحلها",text:"المشكلة التي جاءت الأجناس لحلّها"},{depth:2,id:"معاملات-النوع",text:"معاملات النوع"},{depth:2,id:"الاستدلال",text:"الاستدلال"},{depth:2,id:"القيود",text:"القيود"},{depth:2,id:"متى-تستخدمها",text:"متى تستخدمها"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="المشكلة-التي-جاءت-الأجناس-لحلها">المشكلة التي جاءت الأجناس لحلّها</h2>
<p>تخيّل دالتين: واحدة تبحث عن عدد في قطاع أعداد وتُعيد فهرسه أو <code>-1</code>، وأخرى تبحث عن نص في قطاع نصوص وتُعيد فهرسه أو <code>-1</code>. الجسم واحد حرفًا بحرف تقريبًا؛ الفرق الوحيد هو النوع.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">indexInt</span><span class="hljs-params">(s []<span class="hljs-type">int</span>, x <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> { ... }
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">indexString</span><span class="hljs-params">(s []<span class="hljs-type">string</span>, x <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">int</span> { ... }
</code></pre>
<p>قبل الأجناس كان الحلّان المتاحان سيئين: تكرار الشيفرة لكل نوع، أو استخدام <code>any</code> والتحويل في كل عنصر. الأول يضاعف الشيفرة مع كل نوع جديد، والثاني يفقد أمان الأنواع الذي هو سبب اختيار Go أصلًا.</p>
<h2 id="معاملات-النوع">معاملات النوع</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">index</span>[<span class="hljs-title">T</span> <span class="hljs-title">comparable</span>]<span class="hljs-params">(s []T, x T)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> s {
		<span class="hljs-keyword">if</span> v == x {
			<span class="hljs-keyword">return</span> i
		}
	}
	<span class="hljs-keyword">return</span> <span class="hljs-number">-1</span>
}
</code></pre>
<p><code>[T comparable]</code> تصريح بمعامل نوع اسمه <code>T</code> مع قيد (constraint) يقول إنّ <code>T</code> يجب أن يدعم <code>==</code>. بعد هذا التصريح يصبح <code>T</code> نوعًا يمكن استخدامه في المعاملات وفي نوع الإرجاع. الدالة الواحدة تخدم <code>[]int</code> و<code>[]string</code> وأي نوع قابل للمقارنة.</p>
<h2 id="الاستدلال">الاستدلال</h2>
<pre><code class="language-go">index([]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">15</span>}, <span class="hljs-number">15</span>)       <span class="hljs-comment">// 3</span>
index([]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;a&quot;</span>, <span class="hljs-string">&quot;b&quot;</span>}, <span class="hljs-string">&quot;hello&quot;</span>) <span class="hljs-comment">// -1</span>
</code></pre>
<p>لم نكتب <code>index[int](...)</code> ولا <code>index[string](...)</code>. المترجم يستنتج <code>T</code> من الوسائط: القطاع <code>[]int</code> والهدف <code>int</code> يعنيان <code>T = int</code>. والكتابة الصريحة <code>index[int](s, 15)</code> مسموحة حين لا يكفي الاستدلال، وهي الحالة الأقل شيوعًا.</p>
<h2 id="القيود">القيود</h2>
<p>القيد هو ما يُسمح للنوع به. <code>comparable</code> هو الأكثر استخدامًا، لأنه يسمح بـ <code>==</code>. وهناك قيود أخرى من المكتبة مثل <code>any</code> (بلا شرط)، و<code>cmp.Ordered</code> (الأعداد والنصوص القابلة للترتيب)، وقيود تُبنى من واجهات، وقيود تُكتب كاتحاد أنواع:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Number <span class="hljs-keyword">interface</span> {
	<span class="hljs-type">int</span> | <span class="hljs-type">int64</span> | <span class="hljs-type">float64</span>
}
</code></pre>
<p>بدون قيد، لا يمكنك أن تفترض في النوع أي عملية؛ القيد هو ما يمنحك العمليات المسموحة داخل الجسم.</p>
<h2 id="متى-تستخدمها">متى تستخدمها</h2>
<p>الفيديو واضح في هذا: الأجناس أُضيفت إلى اللغة في الإصدار 1.18، ولم تكن موجودة من البداية، ولن تستخدمها كثيرًا في البداية. القاعدة التي يعطيها: استخدمها حين يكون <strong>الجسم نفسه</strong> لعدة أنواع. إن اختلف المنطق بين الأنواع فالأجناس ليست الحل، والواجهات هي الحل.</p>
<p>وهذا هو الفرق العملي بين الأداة والأخرى: الواجهة تفصل السلوك وتسمح لكل نوع أن ينفّذه بطريقته؛ والجنس يوحّد التنفيذ حين يكون التنفيذ واحدًا والنوع مختلفًا. ومن يخلط بينهما يكتب أجناسًا لا لزوم لها، أو واجهات تُجبره على تكرار شيفرة متطابقة.</p>
<p><img src="/arabic-cs-library/images/go-production/generics.webp" alt="لقطة من الفيديو: الأجناس (Generics)"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=17200s">The LAST Go basics video you will ever watch</a> — قسم «generics»</li>
<li><a href="https://go.dev/tour/generics/1">A Tour of Go: Generics</a></li>
<li><a href="https://go.dev/ref/spec#Type_parameter_declarations">المواصفة: تصريحات الأنواع والقيود</a></li>
<li><a href="https://go.dev/blog/when-generics">When To Use Generics</a> — مقال رسمي من فريق Go</li>
</ul>
`,l={book:s,chapter:"go",chapterTitle:n,slug:a,title:e,headings:p,html:c};export{s as book,t as chapter,n as chapterTitle,l as default,p as headings,c as html,a as slug,e as title};
