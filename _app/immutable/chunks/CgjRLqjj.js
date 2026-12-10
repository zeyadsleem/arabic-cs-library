const e="go-production",c="go",s="برمجة Go الاحترافية من الصفر",n="defer-and-reference-types",a="defer والأنواع المرجعية",o=[{depth:2,id:"switch-بلا-تعبير",text:"switch بلا تعبير"},{depth:2,id:"ما-يفعله-defer-فعلا",text:"ما يفعله defer فعلًا"},{depth:2,id:"لماذا-نحتاجه",text:"لماذا نحتاجه"},{depth:2,id:"الأنواع-المرجعية-والمؤشرات",text:"الأنواع المرجعية والمؤشرات"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="switch-بلا-تعبير">switch بلا تعبير</h2>
<p>قبل <code>defer</code>، يكمل الفيديو فكرة <code>switch</code>: حين تحذف التعبير كليًا يصبح بديلًا أنظف لسلسلة طويلة من <code>if / else if / else</code>. الشروط تُقيَّم من أعلى إلى أسفل، وأول شرط صحيح يُنفَّذ ثم يخرج التنفيذ من الكتلة، وإن لم يصحّ شيء نُفِّذت <code>default</code>. النتيجة نفسها، لكن الشكل أسهل قراءةً حين تكثر الشروط.</p>
<h2 id="ما-يفعله-defer-فعلا">ما يفعله defer فعلًا</h2>
<p><code>defer</code> لا ينفّذ السطر الذي أمامه، بل يؤجّله. التعبير يُقيَّم في مكانه ثم يُدفع إلى مكدّس (stack) خاص بالدالة، ولا يُنفَّذ حتى تعود الدالة. وحين تعود، تُفرَّغ المكدّسة بترتيب معاكس: آخر ما دُفع أول ما يُنفَّذ.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">demo</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;hello&quot;</span>)
	<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;world&quot;</span>)
	fmt.Println(<span class="hljs-string">&quot;after defer&quot;</span>)
}
</code></pre>
<p>الطباعة هنا: <code>hello</code>، ثم <code>after defer</code>، ثم <code>world</code>. ولو وضعت <code>defer</code> داخل حلقة عشر مرات، لطُبعت الأرقام من 9 إلى 0 بعد انتهاء الدالة، لأن كل نداء دُفع على المكدّس واحدًا فوق الآخر.</p>
<h2 id="لماذا-نحتاجه">لماذا نحتاجه</h2>
<p>السبب الأول بشري: من يفتح ملفًا أو اتصال قاعدة بيانات يجب أن يغلقه، والنسيان وارد. والسبب الثاني أخطر: البرنامج قد يتوقّف قبل أن يصل إلى سطر الإغلاق. Go لا تعرف الاستثناءات، لكن فيها <code>panic</code>، وهي توقّف التنفيذ وخروج غير طبيعي. فلو كان الإغلاق في آخر الدالة، لما نُفِّذ عند <code>panic</code>، ويبقى الملف أو الاتصال مفتوحًا في الذاكرة: تسريب.</p>
<p><code>defer</code> يحلّ الحالتين معًا: يُكتب سطر الإغلاق في السطر التالي للفتح مباشرة، فيقرأه القارئ كجزء من العملية نفسها، ويُنفَّذ دائمًا عند عودة الدالة، سواء عادت بنجاح أو بـ <code>panic</code>:</p>
<pre><code class="language-go">file, err := os.Open(<span class="hljs-string">&quot;data.txt&quot;</span>)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
	<span class="hljs-keyword">return</span> err
}
<span class="hljs-keyword">defer</span> file.Close()
</code></pre>
<p>وفي مشاريع الاختبار الحقيقية، كما يعرض الفيديو من <a href="https://github.com/getfider/fider">Fider</a>، يُبدأ اتصال قاعدة بيانات ثم يُؤجَّل تفكيكه في السطر التالي، فيبقى التنظيف مضمونًا مهما سار الاختبار.</p>
<h2 id="الأنواع-المرجعية-والمؤشرات">الأنواع المرجعية والمؤشرات</h2>
<p>الأنواع المرجعية لا تحمل البيانات بنفسها، بل تشير إلى بيانات في مكان آخر: المؤشرات، والقواطع، والدوال، والقنوات، والقوائم. وتشترك في أن النسخ بينها لا ينسخ المحتوى.</p>
<p>المؤشر يحمل عنوان متغيّر. يُؤخذ العنوان بالرمز <code>&amp;</code>، ويُقرأ المحتوى بالرمز <code>*</code>:</p>
<pre><code class="language-go">x := <span class="hljs-number">42</span>
p := &amp;x      <span class="hljs-comment">// p يحمل عنوان x</span>
fmt.Println(*p) <span class="hljs-comment">// 42</span>
*p = <span class="hljs-number">7</span>       <span class="hljs-comment">// تغيير x من خلال المؤشر</span>
</code></pre>
<p>ولماذا يهمّ هذا؟ لأن Go تمرّر كل شيء بالقيمة. حين تمرّر بنية إلى دالة، تصل نسخة منها؛ أي تعديل داخلها لا يظهر خارجها. أما إذا مرّرت مؤشرًا إليها، فتعدّل الأصل:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> User <span class="hljs-keyword">struct</span>{ Name <span class="hljs-type">string</span> }

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">rename</span><span class="hljs-params">(u *User, name <span class="hljs-type">string</span>)</span></span> {
	u.Name = name
}
</code></pre>
<p>و<code>u.Name</code> تعمل مع المؤشر دون <code>*</code> صريحة، لأن Go تفهمها تلقائيًا. ولذلك تكثر المؤشرات في الطرائق التي تعدّل حالة البنية، وفي تمرير البنى الكبيرة لتجنّب نسخها.</p>
<p>ويبقى سؤال دائم: متى أستخدم المؤشر ومتى أستخدم القيمة؟ القاعدة العملية أن تستخدم القيمة حين تكون البيانات صغيرة ولا تحتاج إلى تعديلها في المكان، والمؤشر حين تحتاج إلى التعديل أو حين تكون البنية كبيرة أو حين تريد أن تعني <code>nil</code> شيئًا. والتفصيل الكامل يأتي في درس البنى والطرائق.</p>
<p><img src="/arabic-cs-library/images/go-production/defer-and-reference-types.webp" alt="لقطة من الفيديو: defer والأنواع المرجعية"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=6600s">The LAST Go basics video you will ever watch</a> — قسمَا «defer» و«reference types»</li>
<li><a href="https://go.dev/tour/flowcontrol/12">A Tour of Go: Defer</a> و<a href="https://go.dev/tour/moretypes/1">Pointers</a></li>
<li><a href="https://go.dev/doc/effective_go#defer">Effective Go: Defer</a></li>
<li><a href="https://go.dev/ref/spec#Pointer_types">المواصفة: المؤشرات</a></li>
</ul>
`,t={book:e,chapter:"go",chapterTitle:s,slug:n,title:a,headings:o,html:p};export{e as book,c as chapter,s as chapterTitle,t as default,o as headings,p as html,n as slug,a as title};
