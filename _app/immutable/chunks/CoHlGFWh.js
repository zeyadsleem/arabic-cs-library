const s="go-production",c="go",n="برمجة Go الاحترافية من الصفر",o="control-flow",e="الحلقات والشروط والمفاتيح",a=[{depth:2,id:"حلقة-واحدة-تكفي",text:"حلقة واحدة تكفي"},{depth:2,id:"الشروط-ونطاق-صغير-مفيد",text:"الشروط، ونطاق صغير مفيد"},{depth:2,id:"switch",text:"switch"},{depth:2,id:"في-مشروع-حقيقي",text:"في مشروع حقيقي"},{depth:2,id:"المراجع",text:"المراجع"}],t=`<h2 id="حلقة-واحدة-تكفي">حلقة واحدة تكفي</h2>
<p>في Go حلقة واحدة: <code>for</code>. لا <code>while</code> ولا <code>do while</code>. وكل الأنماط تُبنى منها بتغيير الأجزاء الثلاثة:</p>
<pre><code class="language-go">sum := <span class="hljs-number">0</span>
<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">10</span>; i++ {
	sum += i
}
</code></pre>
<p>الترتيب هو ما تعرفه من لغات أخرى: التهيئة، ثم الشرط، ثم الزيادة بعد كل دورة. والفرق المهم أنّ المتغيّر <code>i</code> يُعلَن في نطاق الحلقة فقط: بعد انتهائها لا وجود له. هذا ما يسمّيه الفيديو النطاق المعجمي (lexical scope)، وهو قاعدة تسري على كل كتلة في Go.</p>
<p>وبإسقاط التهيئة والزيادة يبقى <code>for sum &lt; 1000 { ... }</code>، وهو <code>while</code> بلغة أخرى. وبإسقاط الشرط أيضًا تصبح حلقة لا تنتهي:</p>
<pre><code class="language-go"><span class="hljs-keyword">for</span> {
	<span class="hljs-keyword">if</span> sum &gt; <span class="hljs-number">100</span> {
		<span class="hljs-keyword">break</span>
	}
	sum *= <span class="hljs-number">2</span>
}
</code></pre>
<p>الحلقة اللانهائية ليست خطأً في Go؛ ستكون أساس أنماط التزامن لاحقًا، حيث تنتظر goroutine إشارة في قناة وتخرج بـ <code>break</code> أو <code>return</code> حين تصلها.</p>
<p>والفيديو يعرض تشغيل الحلقة داخل المنقّح (debugger) في VS Code، خطوةً بخطوة، ليرى المشاهد كيف تتغيّر <code>i</code> و<code>sum</code> في كل دورة. القراءة وحدها لا تعطي الإحساس بالزمن، والمنقّح يعطيه.</p>
<h2 id="الشروط-ونطاق-صغير-مفيد">الشروط، ونطاق صغير مفيد</h2>
<pre><code class="language-go"><span class="hljs-keyword">if</span> v := compute(); v &gt; <span class="hljs-number">10</span> {
	fmt.Println(v)
} <span class="hljs-keyword">else</span> {
	fmt.Println(<span class="hljs-string">&quot;small&quot;</span>)
}
</code></pre>
<p>يمكن للشرط أن يبدأ بعبارة تنفيذ، ومتغيّرها (<code>v</code>) موجود داخل <code>if</code> و<code>else</code> فقط. هذه الميزة تُستخدم كثيرًا مع الأخطاء: تعلن الخطأ وتفحصه في سطر واحد، فلا يتسرّب المتغيّر إلى بقية الدالة.</p>
<h2 id="switch">switch</h2>
<p>المفتاح في Go (<code>switch</code>) يأخذ تعبيرًا اختياريًا، ويمكن أن يبدأ بعبارة تنفيذ كما في <code>if</code>:</p>
<pre><code class="language-go"><span class="hljs-keyword">switch</span> os := runtime.GOOS; os {
<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;darwin&quot;</span>:
	fmt.Println(<span class="hljs-string">&quot;macOS&quot;</span>)
<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;linux&quot;</span>:
	fmt.Println(<span class="hljs-string">&quot;Linux&quot;</span>)
<span class="hljs-keyword">default</span>:
	fmt.Printf(<span class="hljs-string">&quot;%s\\n&quot;</span>, os)
}
</code></pre>
<p>ثلاثة فروق عن لغات أخرى: لا حاجة إلى <code>break</code> بعد كل حالة، لأن الخروج تلقائي؛ والحالات تُقيَّم بالترتيب، فأول حالة صحيحة تُنفَّذ ويُخرج منها؛ و<code>default</code> تُنفَّذ حين لا تصحّ حالة.</p>
<p>ويمكن حذف التعبير كليًا ليصبح <code>switch</code> بديلًا أنظف لسلسلة <code>if/else if</code>:</p>
<pre><code class="language-go"><span class="hljs-keyword">switch</span> {
<span class="hljs-keyword">case</span> score &gt;= <span class="hljs-number">90</span>:
	grade = <span class="hljs-string">&quot;A&quot;</span>
<span class="hljs-keyword">case</span> score &gt;= <span class="hljs-number">75</span>:
	grade = <span class="hljs-string">&quot;B&quot;</span>
<span class="hljs-keyword">default</span>:
	grade = <span class="hljs-string">&quot;C&quot;</span>
}
</code></pre>
<h2 id="في-مشروع-حقيقي">في مشروع حقيقي</h2>
<p>الأمثلة في الفيديو تُقرأ من <a href="https://github.com/getfider/fider">Fider</a> ومن المكتبة القياسية: حلقة تمرّ على عدد أنوية المعالج (<code>runtime.NumCPU</code>) وتفتح goroutine لكل نواة، وحلقة أخرى تبدأ من طول قائمة محسوب وقت التشغيل، وسلاسل <code>if/else if</code> لتصنيف المدخلات. القاعدة التي يكرّرها الفيديو أنّ هذه المفاهيم لا تتغيّر حين تنتقل من المثال إلى مشروع إنتاجي؛ الذي يتغيّر هو الأسماء والسياق.</p>
<p><img src="/arabic-cs-library/images/go-production/control-flow.webp" alt="لقطة من الفيديو: الحلقات والشروط والمفاتيح"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=5824s">The LAST Go basics video you will ever watch</a> — أقسام «loops» و«conditions» و«switches»</li>
<li><a href="https://go.dev/tour/flowcontrol/1">A Tour of Go: For</a> و<a href="https://go.dev/tour/flowcontrol/5">If</a> و<a href="https://go.dev/tour/flowcontrol/9">Switch</a></li>
<li><a href="https://go.dev/ref/spec#Statements">المواصفة: جمل التحكّم</a></li>
<li><a href="https://go.dev/doc/effective_go#control-structures">Effective Go: Control structures</a></li>
</ul>
`,l={book:s,chapter:"go",chapterTitle:n,slug:o,title:e,headings:a,html:t};export{s as book,c as chapter,n as chapterTitle,l as default,a as headings,t as html,o as slug,e as title};
