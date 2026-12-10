const s="go-production",o="go",n="برمجة Go الاحترافية من الصفر",a="structs-and-arrays",e="البنى والمصفوفات",p=[{depth:2,id:"تعريف-البنية",text:"تعريف البنية"},{depth:2,id:"أربع-طرق-للتهيئة",text:"أربع طرق للتهيئة"},{depth:2,id:"لماذا-المؤشر-إلى-بنية",text:"لماذا المؤشر إلى بنية"},{depth:2,id:"الحقول-المصدرة-ووسوم-json",text:"الحقول المصدَّرة ووسوم JSON"},{depth:2,id:"المصفوفات-وحدها",text:"المصفوفات وحدّها"},{depth:2,id:"المراجع",text:"المراجع"}],t=`<h2 id="تعريف-البنية">تعريف البنية</h2>
<p>البنية (struct) نوع تجميعي يجمع حقولًا من أنواع مختلفة تحت اسم واحد:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Vertex <span class="hljs-keyword">struct</span> {
	X, Y <span class="hljs-type">int</span>
}
</code></pre>
<p>الحقول المتشابهة في النوع تُكتب في سطر واحد. والبنية هي النوع الذي ستستخدمه أكثر من أي نوع آخر في الباك-إند: كل طلب من الواجهة يُفكّ إلى بنية، وكل صف من قاعدة البيانات يُقرأ في بنية، وكل استجابة تُبنى من بنية.</p>
<h2 id="أربع-طرق-للتهيئة">أربع طرق للتهيئة</h2>
<pre><code class="language-go">v1 := Vertex{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>}              <span class="hljs-comment">// بالترتيب</span>
v2 := Vertex{X: <span class="hljs-number">1</span>}              <span class="hljs-comment">// بالاسم، وY تبقى صفرًا</span>
v3 := Vertex{}                  <span class="hljs-comment">// كل الحقول صفرية</span>
p := &amp;Vertex{X: <span class="hljs-number">1</span>, Y: <span class="hljs-number">2</span>}        <span class="hljs-comment">// مؤشر إلى بنية</span>
</code></pre>
<p>الطريقة الأولى تعتمد على الترتيب، فتتغيّر مع أي تعديل في ترتيب الحقول، ولهذا تُفضَّل التهيئة بالأسماء في المشاريع الكبيرة. والحقول غير المذكورة تأخذ قيمتها الصفرية تلقائيًا، وهي القاعدة نفسها التي تحكم المتغيّرات. والطريقة الرابعة تُعيد مؤشرًا (<code>*Vertex</code>)، وهذا فرق في النوع لا في القيمة: <code>v1</code> بنية، و<code>p</code> مؤشر إليها.</p>
<p>الوصول إلى الحقول بنقطة: <code>v1.X</code>. والتعديل كذلك: <code>v1.X = 4</code>. ومع المؤشر تعمل النقطة نفسها دون كتابة <code>*</code>، فـ <code>p.X</code> تعدّل البنية الأصلية.</p>
<h2 id="لماذا-المؤشر-إلى-بنية">لماذا المؤشر إلى بنية</h2>
<p>لأن Go تمرّر بالقيمة. تمرير بنية إلى دالة يعني نسخها، وأي تعديل يبقى داخل النسخة. تمرير مؤشر يعني أن الدالة تعمل على الأصل:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">move</span><span class="hljs-params">(v *Vertex, dx <span class="hljs-type">int</span>)</span></span> {
	v.X += dx
}
</code></pre>
<p>وهذا النمط هو ما ستراه في كل مشروع Go تقريبًا، لأن البنى الكبيرة تُنسخ غالية، ولأن بعض الحقول قد تحتاج إلى <code>nil</code> للتعبير عن الغياب.</p>
<h2 id="الحقول-المصدرة-ووسوم-json">الحقول المصدَّرة ووسوم JSON</h2>
<p>قاعدة الحرف الكبير تسري على الحقول أيضًا: الحقل الذي يبدأ بحرف كبير يُرى من خارج الحزمة، والصغير يبقى داخلها. ولهذا تكون حقول البنى الموجّهة للخارج مبدوءة بحرف كبير. وتغيير حرف واحد من كبير إلى صغير يُعطّل كل شيفرة في الحزم الأخرى تصل إلى ذلك الحقل.</p>
<p>ولأن أسماء حقول Go لا تطابق عادةً أسماء الحقول في JSON، تُستخدم وسوم البنية (struct tags):</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Plan <span class="hljs-keyword">struct</span> {
	PlanID <span class="hljs-type">string</span> <span class="hljs-string">\`json:&quot;plan_id&quot;\`</span>
}
</code></pre>
<p>الوسم نصٌّ يقرأه <code>encoding/json</code> وحده: يقول إنّ المفتاح <code>plan_id</code> في الطلب يُسكَب في الحقل <code>PlanID</code>. هذا هو الجسر بين عالم JSON الذي يأتي من الواجهة أو من واجهة برمجية خارجية، وعالم الأنواع في Go.</p>
<h2 id="المصفوفات-وحدها">المصفوفات وحدّها</h2>
<p>المصفوفة تجمع عناصر من نوع واحد، وحجمها جزء من نوعها:</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> a [<span class="hljs-number">2</span>]<span class="hljs-type">string</span>
a[<span class="hljs-number">0</span>] = <span class="hljs-string">&quot;hello&quot;</span>
a[<span class="hljs-number">1</span>] = <span class="hljs-string">&quot;world&quot;</span>

b := [<span class="hljs-number">6</span>]<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>, <span class="hljs-number">13</span>}
</code></pre>
<p><code>[2]string</code> و<code>[3]string</code> نوعان مختلفان، لا يمكن إسناد أحدهما إلى الآخر. ولهذا لا يمكن تغيير حجم المصفوفة ولا الإضافة إليها: الحجم مكتوب في نوعها. تصلح المصفوفة حين تعرف عدد العناصر مسبقًا وتثبت عليه، وهي حالة أقل شيوعًا ممّا تتوقّع. أما الاستخدام اليومي فيعتمد على القطاعات (slices)، وهي موضوع الدرس التالي.</p>
<p><img src="/arabic-cs-library/images/go-production/structs-and-arrays.webp" alt="لقطة من الفيديو: البنى والمصفوفات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=7800s">The LAST Go basics video you will ever watch</a> — قسمَا «struct» و«arrays»</li>
<li><a href="https://go.dev/tour/moretypes/2">A Tour of Go: Structs</a> و<a href="https://go.dev/tour/moretypes/4">Pointers to structs</a> و<a href="https://go.dev/tour/moretypes/6">Arrays</a></li>
<li><a href="https://go.dev/doc/effective_go#composite_literals">Effective Go: Composite literals</a></li>
<li><a href="https://pkg.go.dev/encoding/json">حزمة encoding/json</a> — وسوم الحقول</li>
</ul>
`,c={book:s,chapter:"go",chapterTitle:n,slug:a,title:e,headings:p,html:t};export{s as book,o as chapter,n as chapterTitle,c as default,p as headings,t as html,a as slug,e as title};
