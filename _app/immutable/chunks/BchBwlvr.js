const s="go-production",t="go",e="برمجة Go الاحترافية من الصفر",n="interfaces",o="الواجهات",a=[{depth:2,id:"الواجهة-عقد-سلوك",text:"الواجهة عقد سلوك"},{depth:2,id:"التحقيق-ضمني",text:"التحقيق ضمني"},{depth:2,id:"مستقبل-القيمة-ومستقبل-المؤشر",text:"مستقبِل القيمة ومستقبِل المؤشر"},{depth:2,id:"الواجهة-حاوية",text:"الواجهة حاوية"},{depth:2,id:"الواجهة-الفارغة-وany",text:"الواجهة الفارغة وany"},{depth:2,id:"تأكيد-النوع",text:"تأكيد النوع"},{depth:2,id:"لماذا-تكثر-الواجهات-في-go",text:"لماذا تكثر الواجهات في Go"},{depth:2,id:"مفاتيح-النوع",text:"مفاتيح النوع"},{depth:2,id:"stringer",text:"Stringer"},{depth:2,id:"واجهة-error",text:"واجهة error"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="الواجهة-عقد-سلوك">الواجهة عقد سلوك</h2>
<p>الواجهة (interface) في Go ليست بنية ولا نوعًا بدائيًا؛ هي <strong>مجموعة توقيعات طرائق</strong>. تقول: أي نوع يملك هذه الطرائق بهذه التوقيعات «يُحقّق» هذه الواجهة.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Abser <span class="hljs-keyword">interface</span> {
	Abs() <span class="hljs-type">float64</span>
}
</code></pre>
<p>لا حقول، ولا حالة، ولا شيء غير التوقيعات. والواجهة إذن عقد: تعِد بأنّ من يُحقّقها يمكن أن يُطلب منه هذا السلوك، دون أن تعرف من هو.</p>
<h2 id="التحقيق-ضمني">التحقيق ضمني</h2>
<p>هنا الفرق الكبير عن اللغات الأخرى. لا يوجد <code>implements</code> ولا <code>extends</code>. النوع يُحقّق الواجهة بمجرد أن يملك طرائقها:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> MyFloat <span class="hljs-type">float64</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(f MyFloat)</span></span> Abs() <span class="hljs-type">float64</span> { ... }
</code></pre>
<p>بعد هذا التعريف يُمكن إسناد <code>MyFloat</code> إلى متغيّر من نوع <code>Abser</code>، لأن التوقيع مطابق. لا إعلان، ولا ربط صريح. والنتيجة أن الواجهة يمكن أن تُعرَّف <strong>بعد</strong> النوع، وفي حزمة أخرى، دون أن يعرف النوع أنها موجودة. هذا ما يجعل Go تسمح بأنواع من مكتبات خارجية تُحقّق واجهاتك أنت.</p>
<h2 id="مستقبل-القيمة-ومستقبل-المؤشر">مستقبِل القيمة ومستقبِل المؤشر</h2>
<p>المثال في الفيديو يكشف تفصيلًا يُخطئ فيه المبتدئ:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(v *Vertex)</span></span> Abs() <span class="hljs-type">float64</span> { ... }

<span class="hljs-keyword">var</span> a Abser
a = &amp;v   <span class="hljs-comment">// يعمل</span>
a = v    <span class="hljs-comment">// خطأ: Vertex does not implement Abser</span>
</code></pre>
<p>السبب: مجموعة الطرائق التي يملكها <code>Vertex</code> (القيمة) لا تتضمن <code>Abs</code>، لأن <code>Abs</code> معرَّفة على <code>*Vertex</code>. المؤشر يملك طرائق المؤشر وطرائق القيمة معًا، فـ <code>*Vertex</code> يُحقّق <code>Abser</code>. ولهذا حين تُعرَّف طريقة بمستقبِل مؤشر، يجب تمرير المؤشر إلى الواجهة.</p>
<h2 id="الواجهة-حاوية">الواجهة حاوية</h2>
<p>في التنفيذ، متغيّر الواجهة يحمل شيئين: النوع الديناميكي والقيمة الديناميكية. قبل الإسناد، المتغيّر <code>nil</code>، والحاوية فارغة. ومتغيّر واجهة <code>nil</code> يمكن أن تُستدعى عليه الطريقة من حيث النوع (المترجم يعرف التوقيع)، لكن التنفيذ يفشل عند التشغيل بـ <code>nil pointer dereference</code>، لأنه لا يوجد نوع ولا قيمة ليُنفَّذ عليها.</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> i I
i.M()      <span class="hljs-comment">// panic: nil pointer dereference</span>

i = T{<span class="hljs-string">&quot;hello&quot;</span>}
i.M()      <span class="hljs-comment">// يعمل</span>
</code></pre>
<h2 id="الواجهة-الفارغة-وany">الواجهة الفارغة وany</h2>
<p><code>interface{}</code> واجهة بلا طرائق، وكل نوع في Go يُحقّقها، لأن شرط التحقيق (امتلاك كل الطرائق) محقَّق تلقائيًا حين لا توجد طرائق. و<code>any</code> اسم مستعار لها أُضيف في Go 1.18 للقراءة فقط.</p>
<p>ولهذا تقبل <code>fmt.Printf</code> أي عدد من الوسائط من أي نوع: توقيعها <code>func Printf(format string, a ...any)</code>. وأي واجهة فارغة تفقد المعلومة النوعية: المترجم لا يعرف ما داخلها، فتحتاج إلى استخراج النوع.</p>
<h2 id="تأكيد-النوع">تأكيد النوع</h2>
<pre><code class="language-go"><span class="hljs-keyword">var</span> x any = <span class="hljs-string">&quot;hello&quot;</span>
s, ok := x.(<span class="hljs-type">string</span>)   <span class="hljs-comment">// s = &quot;hello&quot;, ok = true</span>
n, ok := x.(<span class="hljs-type">int</span>)      <span class="hljs-comment">// n = 0, ok = false</span>
</code></pre>
<p><code>x.(T)</code> يسأل: هل النوع الديناميكي في <code>x</code> هو <code>T</code>؟ وبصيغة القيمتين لا يُسبب <code>panic</code> عند الفشل، بل يعيد <code>false</code>. وبصيغة القيمة الواحدة <code>x.(string)</code> يُسبب <code>panic</code> إن لم يكن النوع مطابقًا، فتُستخدم حين تكون واثقًا.</p>
<p>هذه الصيغة هي المدخل إلى «مفاتيح النوع» (<code>type switch</code>) التي تفرّع على النوع الديناميكي، وإلى الواجهات الشائعة في المكتبة القياسية مثل <code>error</code> و<code>io.Reader</code> و<code>io.Writer</code> و<code>fmt.Stringer</code>.</p>
<h2 id="لماذا-تكثر-الواجهات-في-go">لماذا تكثر الواجهات في Go</h2>
<p>لأنها الطريقة التي تُفصل بها الشيفرة عن التنفيذ. الدالة التي تقبل <code>io.Writer</code> تكتب إلى ملف أو إلى اتصال شبكي أو إلى مخزن مؤقت للاختبار، دون أن تعرف أيها. والدالة التي تقبل <code>error</code> تتعامل مع كل الأخطاء دون أن تعرف مصادرها. وهذا هو أساس الاختبار في Go: واجهة صغيرة تُحقّقها بنية وهمية، فتُختبر الشيفرة بلا قاعدة بيانات ولا شبكة.</p>
<p>والمبدأ الذي تتكرّر به النصيحة في مجتمع Go: عرّف الواجهة عند المستهلك لا عند المزوّد، واجعلها صغيرة. واجهة من طريقة واحدة أقوى من واجهة من عشر.</p>
<h2 id="مفاتيح-النوع">مفاتيح النوع</h2>
<p>تأكيد النوع المتكرّر مرهق، فتعطي Go صيغة <code>switch</code> على النوع الديناميكي:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">describe</span><span class="hljs-params">(i any)</span></span> {
	<span class="hljs-keyword">switch</span> v := i.(<span class="hljs-keyword">type</span>) {
	<span class="hljs-keyword">case</span> <span class="hljs-type">int</span>:
		fmt.Println(<span class="hljs-string">&quot;عدد:&quot;</span>, v+<span class="hljs-number">2</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-type">string</span>:
		fmt.Println(<span class="hljs-string">&quot;نص:&quot;</span>, <span class="hljs-built_in">len</span>(v))
	<span class="hljs-keyword">default</span>:
		fmt.Printf(<span class="hljs-string">&quot;نوع آخر: %T\\n&quot;</span>, v)
	}
}
</code></pre>
<p>داخل كل حالة يصبح <code>v</code> من نوع الحالة، فتعمل عليه عمليات ذلك النوع: الجمع في حالة <code>int</code>، و<code>len</code> في حالة <code>string</code>. خارج الحالات لا يمكن فعل شيء بـ <code>i</code>، لأن المترجم لا يعرف نوعه بعد. وهذا هو ثمن الواجهة الفارغة: تقبل كل شيء، ولا تسمح بشيء حتى تستخرج النوع.</p>
<h2 id="stringer">Stringer</h2>
<p><code>fmt</code> لا تطبع كل شيء بالطريقة نفسها. حين تمرّر قيمة إلى <code>Println</code> أو <code>Printf</code>، تفحص المكتبة إن كان نوعها يُحقّق الواجهة:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Stringer <span class="hljs-keyword">interface</span> {
	String() <span class="hljs-type">string</span>
}
</code></pre>
<p>إن كانت تُحقّقها، يُستدعى <code>String()</code> ويُطبع ما يعيده. وإن لم تُحقّقها، يُطبع التمثيل الافتراضي للبنية. المثال في الفيديو يوضّح الفرق: بنية لها <code>String()</code> تُطبع بصيغة يكتبها صاحبها (<code>Name</code>, <code>Age</code>)، وبعد حذف الطريقة تعود إلى الصيغة الافتراضية <code>{...}</code>. هذا أول مثال عملي على قوة الواجهات: مكتبة <code>fmt</code> كُتبت قبل نوعك، ومع ذلك تستطيع نوعك أن يشارك في سلوكها.</p>
<p>واللاحقة <code>-er</code> عُرف في Go: الواجهة تُسمّى بسلوكها، <code>Stringer</code>، <code>Reader</code>، <code>Writer</code>، <code>Closer</code>، <code>Downloader</code>.</p>
<h2 id="واجهة-error">واجهة error</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> <span class="hljs-type">error</span> <span class="hljs-keyword">interface</span> {
	Error() <span class="hljs-type">string</span>
}
</code></pre>
<p>هذا كل شيء. أي نوع يملك <code>Error() string</code> هو خطأ. ولهذا يمكن تعريف خطأ مخصّص ببنية تحمل وقت الحدوث ووصفه:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> MyError <span class="hljs-keyword">struct</span> {
	When time.Time
	What <span class="hljs-type">string</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(e *MyError)</span></span> Error() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> fmt.Sprintf(<span class="hljs-string">&quot;at %v, %s&quot;</span>, e.When, e.What)
}
</code></pre>
<p>والدالة تُعلن في توقيعها أنها تعيد <code>error</code> (الواجهة) وتُعيد في الواقع <code>*MyError</code> (النوع). وهذا ممكن لأن <code>*MyError</code> يُحقّق الواجهة.</p>
<p>ولماذا تُعلن الواجهة لا النوع؟ لأن المستدعي يريد فحصًا واحدًا: <code>if err != nil</code>. القيمة الصفرية للواجهة <code>nil</code>، فإن نجحت الدالة أعادت <code>nil</code>، وإن فشلت أعادت قيمة تُحقّق <code>error</code>. المستدعي لا يحتاج أن يعرف نوع الخطأ ليعرف أنه فشل؛ ومن يحتاج التفصيل يستخرج النوع بتأكيد أو بـ <code>errors.As</code>.</p>
<p>وهذه هي القاعدة التي بُنيت عليها معالجة الأخطاء كلها في Go، وسنعود إليها في دروس المشروع.</p>
<p><img src="/arabic-cs-library/images/go-production/interfaces.webp" alt="لقطة من الفيديو: الواجهات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=14534s">The LAST Go basics video you will ever watch</a> — قسم «interface»</li>
<li><a href="https://go.dev/tour/methods/9">A Tour of Go: Interfaces</a> و<a href="https://go.dev/tour/methods/15">Type assertions</a></li>
<li><a href="https://go.dev/doc/effective_go#interfaces">Effective Go: Interfaces</a></li>
<li><a href="https://go.dev/wiki/CodeReviewComments#interfaces">Go Code Review Comments: interfaces</a></li>
<li><a href="https://pkg.go.dev/fmt#Stringer">حزمة fmt: Stringer</a> و<a href="https://go.dev/ref/spec#Errors">المواصفة: واجهة error</a></li>
</ul>
`,p={book:s,chapter:"go",chapterTitle:e,slug:n,title:o,headings:a,html:c};export{s as book,t as chapter,e as chapterTitle,p as default,a as headings,c as html,n as slug,o as title};
