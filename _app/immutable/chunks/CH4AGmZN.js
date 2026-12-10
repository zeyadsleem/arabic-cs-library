const s="go-production",o="go",n="برمجة Go الاحترافية من الصفر",e="spec-expressions",a="التعبيرات والجمل",p=[{depth:2,id:"من-القيم-إلى-التعبيرات",text:"من القيم إلى التعبيرات"},{depth:2,id:"المحدد-selector",text:"المحدِّد (selector)"},{depth:2,id:"الفهرسة-والتقطيع",text:"الفهرسة والتقطيع"},{depth:2,id:"تأكيد-النوع-والنداء",text:"تأكيد النوع والنداء"},{depth:2,id:"المعاملات",text:"المعاملات"},{depth:2,id:"التحويلات",text:"التحويلات"},{depth:2,id:"تفاصيل-تمنع-أخطاء-صامتة",text:"تفاصيل تمنع أخطاء صامتة"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="من-القيم-إلى-التعبيرات">من القيم إلى التعبيرات</h2>
<p>بعد الأنواع والتصريحات، تقرأ المواصفة كيف تُبنى التعبيرات. والبداية من القيم الحرفية:</p>
<pre><code class="language-go">a := [<span class="hljs-number">2</span>]<span class="hljs-type">int</span>{<span class="hljs-number">3</span>, <span class="hljs-number">4</span>}                  <span class="hljs-comment">// مصفوفة</span>
s := []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}                <span class="hljs-comment">// قطاع</span>
m := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">float64</span>{<span class="hljs-string">&quot;pi&quot;</span>: <span class="hljs-number">3.14</span>} <span class="hljs-comment">// قائمة</span>
f := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> { <span class="hljs-keyword">return</span> x }   <span class="hljs-comment">// دالة</span>
</code></pre>
<p>والقيم الحرفية للبنى والقطاعات والقوائم يمكن أن تحذف نوع العنصر المتكرّر، فيصير <code>[]Point{{1,2}, {3,4}}</code> صحيحًا.</p>
<h2 id="المحدد-selector">المحدِّد (selector)</h2>
<p>النقطة هي أداة الوصول: <code>t.Field</code>، و<code>t.Method()</code>، و<code>pkg.Name</code>. ومع التضمين (embedding) تُرقّى الحقول والطرائق من النوع المُضمَّن إلى النوع الحاوي، فتصل إليها مباشرةً:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> T1 <span class="hljs-keyword">struct</span>{ Y <span class="hljs-type">int</span> }
<span class="hljs-keyword">type</span> T2 <span class="hljs-keyword">struct</span> {
	T1
	Z <span class="hljs-type">int</span>
}

<span class="hljs-keyword">var</span> t T2
t.Z      <span class="hljs-comment">// حقل مباشر</span>
t.Y      <span class="hljs-comment">// مُرقّى من T1</span>
t.T1.Y   <span class="hljs-comment">// المسار الكامل</span>
</code></pre>
<p>هذا الترقّي هو بديل Go عن الوراثة، وسنراه في Effective Go.</p>
<h2 id="الفهرسة-والتقطيع">الفهرسة والتقطيع</h2>
<p><code>a[i]</code> فهرسة. والقاعدة: الفهرس الثابت يجب أن يكون داخل المدى، وإلا رفض المترجم؛ والفهرس المحسوب وقت التشغيل إن خرج عن المدى يُسبب <code>panic</code>. وعلى مصفوفة عبر مؤشر، <code>p[i]</code> اختصار لـ <code>(*p)[i]</code>.</p>
<p><code>a[low:high]</code> تقطيع، والحدّ الأعلى مستبعد. والقطاع الناتج يشير إلى المصفوفة نفسها، فتعديله يعدّلها.</p>
<h2 id="تأكيد-النوع-والنداء">تأكيد النوع والنداء</h2>
<pre><code class="language-go"><span class="hljs-keyword">var</span> x any = <span class="hljs-number">7</span>
i := x.(<span class="hljs-type">int</span>)      <span class="hljs-comment">// 7، ويُسبب panic إن لم يكن النوع int</span>
i, ok := x.(<span class="hljs-type">int</span>)  <span class="hljs-comment">// الصيغة الآمنة</span>
</code></pre>
<p>والنداء <code>f(a, b)</code> مباشر. والوسائط المتغيّرة (<code>...</code>) تجمع ما يُمرَّر في قطاع:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">greeting</span><span class="hljs-params">(prefix <span class="hljs-type">string</span>, who ...<span class="hljs-type">string</span>)</span></span> {
	<span class="hljs-comment">// who قطاع من كل الأسماء الممرَّرة</span>
}

greeting(<span class="hljs-string">&quot;hello&quot;</span>, <span class="hljs-string">&quot;Joe&quot;</span>, <span class="hljs-string">&quot;Ann&quot;</span>, <span class="hljs-string">&quot;Ellen&quot;</span>)
</code></pre>
<p>وحين لا يُمرَّر شيء يكون <code>who</code> قطاعًا فارغًا لا <code>nil</code> بالضرورة في كل الحالات، لكن الطول صفر دائمًا.</p>
<h2 id="المعاملات">المعاملات</h2>
<p>المعاملات الحسابية معروفة، ومعها <code>%</code> للباقي، وإزاحة البتات <code>&lt;&lt;</code> و<code>&gt;&gt;</code>، ومعاملات البت <code>&amp;</code>, <code>|</code>, <code>^</code>, <code>&amp;^</code>. والقسمة بين عددين صحيحين تُرجع الجزء الصحيح، و<code>%</code> تُرجع الباقي، والعلاقة بينهما تنصّ عليها المواصفة.</p>
<p>والمقارنة: البوليان متساويان أو لا؛ والأعداد مقارنة رياضية؛ والعشرية تتبع IEEE 754، ولهذا لا تُقارن الكسور بـ <code>==</code>؛ والنصوص تُقارن محرفًا محرفًا بحسب ترميز البايتات، فترتيبها أبجدي بحسب البايت لا بحسب المعنى اللغوي.</p>
<p>والمعاملات المنطقية <code>&amp;&amp;</code>, <code>||</code>, <code>!</code>، ومعاملات العنوان <code>&amp;</code> و<code>*</code>، ومعامل الاستقبال <code>&lt;-</code> للقنوات.</p>
<h2 id="التحويلات">التحويلات</h2>
<p>لا تحويل خفي بين الأنواع، ولو كان النوع الأساسي واحدًا:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Celsius <span class="hljs-type">float64</span>
<span class="hljs-keyword">var</span> c Celsius = <span class="hljs-number">36.6</span>
f := <span class="hljs-type">float64</span>(c) * <span class="hljs-number">9</span> / <span class="hljs-number">5</span> + <span class="hljs-number">32</span>
</code></pre>
<p>هذا الصراحة مقصودة. التحويل يجعل النية مكتوبة، ويمنع خلط الوحدات الذي ينتج أخطاء صامتة.</p>
<h2 id="تفاصيل-تمنع-أخطاء-صامتة">تفاصيل تمنع أخطاء صامتة</h2>
<p>ثلاث قواعد صغيرة تُوفّر وقتًا كبيرًا. الأولى: <code>++</code> و<code>--</code> جملتان لا تعبيران، فلا يمكن كتابة <code>x = i++</code> ولا استخدامها داخل تعبير آخر؛ تُكتب في سطر مستقل.</p>
<p>الثانية: أسبقية المعاملات تُقرأ من جدول المواصفة، ومن أشهر مفاجآتها أن <code>&amp;&amp;</code> تسبق <code>||</code>، وأن معاملات البت لها أسبقية أعلى من المقارنة في مواضع تُربك القارئ. عند الشك ضع الأقواس؛ القوس الواضح أفضل من قاعدة محفوظة خطأً.</p>
<p>الثالثة: التحويل بين الأعداد قد يفقد بيانات. تحويل عدد عشري إلى صحيح يحذف الكسر ولا يقرّبه، وتحويل عدد صحيح كبير إلى نوع أصغر يقتطع البتات الزائدة. والمواصفة تحذّر من هذا صراحةً، والمترجم لا يمنعك.</p>
<p><img src="/arabic-cs-library/images/go-production/spec-expressions.webp" alt="لقطة من الفيديو: التعبيرات والجمل"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=DlRXQNOK4m8&amp;t=3718s">The GO programming language specification</a> — أقسام «Selectors and expressions» و«Type assertions and calls» و«Operators and conversions»</li>
<li><a href="https://go.dev/ref/spec#Selectors">المواصفة: Selectors</a> و<a href="https://go.dev/ref/spec#Method_expressions">Method expressions</a></li>
<li><a href="https://go.dev/ref/spec#Operators">المواصفة: Operators</a> و<a href="https://go.dev/ref/spec#Conversions">Conversions</a></li>
<li><a href="https://go.dev/doc/effective_go#embedding">Effective Go: Embedding</a></li>
</ul>
`,l={book:s,chapter:"go",chapterTitle:n,slug:e,title:a,headings:p,html:c};export{s as book,o as chapter,n as chapterTitle,l as default,p as headings,c as html,e as slug,a as title};
