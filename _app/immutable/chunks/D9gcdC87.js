const s="go-production",c="go",a="برمجة Go الاحترافية من الصفر",n="closures-and-methods",p="الدوال المجهولة والإغلاقات والطرائق",e=[{depth:2,id:"الدوال-قيم",text:"الدوال قيم"},{depth:2,id:"الإغلاق",text:"الإغلاق"},{depth:2,id:"الطرائق",text:"الطرائق"},{depth:2,id:"المستقبل-قيمة-أم-مؤشر",text:"المستقبِل: قيمة أم مؤشر"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="الدوال-قيم">الدوال قيم</h2>
<p>في Go الدالة قيمة من الدرجة الأولى: تُسند إلى متغيّر، وتُمرَّر معاملًا، وتُعاد من دالة. ويمكن تعريفها بلا اسم:</p>
<pre><code class="language-go">hypot := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x, y <span class="hljs-type">float64</span>)</span></span> <span class="hljs-type">float64</span> {
	<span class="hljs-keyword">return</span> math.Sqrt(x*x + y*y)
}
fmt.Println(hypot(<span class="hljs-number">5</span>, <span class="hljs-number">12</span>)) <span class="hljs-comment">// 13</span>
</code></pre>
<p>وهذا يفتح باب التركيب: دالة تقبل دالة.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">compute</span><span class="hljs-params">(fn <span class="hljs-keyword">func</span>(<span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>)</span></span> <span class="hljs-type">float64</span>) <span class="hljs-type">float64</span> {
	<span class="hljs-keyword">return</span> fn(<span class="hljs-number">3</span>, <span class="hljs-number">4</span>)
}

compute(hypot)      <span class="hljs-comment">// 5</span>
compute(math.Pow)   <span class="hljs-comment">// 81</span>
</code></pre>
<p>لاحظ أنّ المعامل يُكتب بتوقيعه لا باسمه: <code>func(float64, float64) float64</code>. وأي دالة بهذا التوقيع تصلح، سواء كانت من كودك أو من المكتبة القياسية مثل <code>math.Pow</code>. هذا النوع من التركيب هو أساس كثير من أنماط Go: وسطاء الخادم (middleware) دوال تأخذ دالة وتُعيد دالة، ومعالجات الأخطاء، وخيارات التهيئة.</p>
<h2 id="الإغلاق">الإغلاق</h2>
<p>الإغلاق (closure) دالة داخلية تحتفظ بمتغيّرات الدالة الخارجية بعد أن تعود:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">counter</span><span class="hljs-params">()</span></span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	sum := <span class="hljs-number">0</span>
	<span class="hljs-keyword">return</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
		sum++
		<span class="hljs-keyword">return</span> sum
	}
}

next := counter()
next() <span class="hljs-comment">// 1</span>
next() <span class="hljs-comment">// 2</span>
</code></pre>
<p><code>sum</code> انتهى نطاقه حين عادت <code>counter</code>، لكن الدالة المُعادة ما زالت تحتفظ به. والمثال في الفيديو يوضّح الأثر: دالتان (<code>positive</code> و<code>negative</code>) تُنشأ كل واحدة مرة واحدة، وكل واحدة تحتفظ بمجموعها الخاص عبر الاستدعاءات، فلا تبدأ من الصفر في كل مرة.</p>
<p>الفيديو يقول صراحةً: إن كنت تعرف الإغلاقات من JavaScript فالأمر نفسه؛ وإن لم تكن تعرفها فلا تتوقّف عندها. هي موجودة في المكتبات وتُستخدم ضمنيًا أكثر مما تُستخدم صراحةً، وفهمها يصبح ضروريًا حين تبدأ بوسطاء الخادم والمهام الخلفية.</p>
<h2 id="الطرائق">الطرائق</h2>
<p>الطريقة (method) دالة لها مستقبِل (receiver): معامل خاص يُكتب قبل اسم الدالة، ويحدّد النوع الذي تنتمي إليه:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Vertex <span class="hljs-keyword">struct</span>{ X, Y <span class="hljs-type">float64</span> }

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(v Vertex)</span></span> Abs() <span class="hljs-type">float64</span> {
	<span class="hljs-keyword">return</span> math.Sqrt(v.X*v.X + v.Y*v.Y)
}

v := Vertex{<span class="hljs-number">3</span>, <span class="hljs-number">4</span>}
fmt.Println(v.Abs()) <span class="hljs-comment">// 5</span>
</code></pre>
<p>الفرق عن الدالة العادية في الشكل صغير، وفي المعنى كبير: <code>Abs</code> سلوك على النوع، فتُقرأ <code>v.Abs()</code> كجملة واحدة، ويظهر في التوثيق تحت النوع نفسه. ويمكن تعريف الطرائق على أي نوع معرَّف في الحزمة نفسها، لا على البنى فقط:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> MyFloat <span class="hljs-type">float64</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(f MyFloat)</span></span> Abs() <span class="hljs-type">float64</span> {
	<span class="hljs-keyword">if</span> f &lt; <span class="hljs-number">0</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-type">float64</span>(-f)
	}
	<span class="hljs-keyword">return</span> <span class="hljs-type">float64</span>(f)
}
</code></pre>
<h2 id="المستقبل-قيمة-أم-مؤشر">المستقبِل: قيمة أم مؤشر</h2>
<p>هذا الفرق هو الأهم عمليًا:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(v Vertex)</span></span> Scale(f <span class="hljs-type">float64</span>) {  <span class="hljs-comment">// قيمة: التعديل يضيع</span>
	v.X = v.X * f
	v.Y = v.Y * f
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(v *Vertex)</span></span> Scale(f <span class="hljs-type">float64</span>) { <span class="hljs-comment">// مؤشر: التعديل يصل</span>
	v.X = v.X * f
	v.Y = v.Y * f
}
</code></pre>
<p>مع المستقبِل القيمي تصل نسخة، فأي إسناد داخل الطريقة لا يظهر خارجها. ومع مستقبِل المؤشر يصل العنوان، فيصل التعديل إلى الأصل. وفي المثال: <code>v.Scale(10)</code> ثم <code>v.Abs()</code> تُعيد 50 مع المؤشر، و5 مع القيمة.</p>
<p>وGo تتكفّل بالتفصيل النحوي: <code>v.Scale(10)</code> تعمل ولو كان <code>v</code> قيمة، فتحوّلها تلقائيًا إلى <code>&amp;v</code>. لكن العكس ليس صحيحًا: دالة تقبل <code>Vertex</code> لا تقبل <code>*Vertex</code>، وهو خطأ يُظهره المترجم صريحًا.</p>
<p>القاعدة العملية في المشاريع: إن كانت الطريقة تعدّل الحالة فمستقبِل مؤشر، وإن كانت تقرأ فقط فالقيمة مقبولة، والأكثر شيوعًا أن تكون كل طرائق النوع الواحد على النوع نفسه من المستقبِل حتى لا يختلط على القارئ ما يعدّل وما لا يعدّل.</p>
<p><img src="/arabic-cs-library/images/go-production/closures-and-methods.webp" alt="لقطة من الفيديو: الدوال المجهولة والإغلاقات والطرائق"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=12850s">The LAST Go basics video you will ever watch</a> — أقسام «anonymous functions» و«closure» و«methods»</li>
<li><a href="https://go.dev/tour/moretypes/24">A Tour of Go: Function values</a> و<a href="https://go.dev/tour/methods/1">Methods</a> و<a href="https://go.dev/tour/methods/4">Pointer receivers</a></li>
<li><a href="https://go.dev/doc/effective_go#methods">Effective Go: Methods</a></li>
<li><a href="https://go.dev/ref/spec#Method_declarations">المواصفة: تصريحات الطرائق</a></li>
</ul>
`,t={book:s,chapter:"go",chapterTitle:a,slug:n,title:p,headings:e,html:l};export{s as book,c as chapter,a as chapterTitle,t as default,e as headings,l as html,n as slug,p as title};
