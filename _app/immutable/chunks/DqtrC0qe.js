const s="go-production",t="go",n="برمجة Go الاحترافية من الصفر",e="range-and-maps",a="المرور على القطاعات والقوائم",o=[{depth:2,id:"range-على-القطاع",text:"range على القطاع"},{depth:2,id:"القوائم-maps",text:"القوائم (maps)"},{depth:2,id:"الحذف-وسؤال-هل-المفتاح-موجود",text:"الحذف، وسؤال «هل المفتاح موجود؟»"},{depth:2,id:"المرور-على-القائمة",text:"المرور على القائمة"},{depth:2,id:"متى-قائمة-ومتى-بنية",text:"متى قائمة ومتى بنية"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="range-على-القطاع">range على القطاع</h2>
<p>الحلقة التقليدية تعمل: <code>for i := 0; i &lt; len(s); i++</code> ثم <code>s[i]</code>. لكن Go تعطي صيغة أقصر:</p>
<pre><code class="language-go"><span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> s {
	fmt.Println(i, v)
}
</code></pre>
<p>في كل دورة تُعيد <code>range</code> قيمتين: الفهرس، و<strong>نسخة</strong> من القيمة. النسخة كلمة مهمة: تعديل <code>v</code> داخل الحلقة لا يغيّر القطاع، لأنك تعدّل نسخة. من يريد تعديل العنصر يكتب <code>s[i] = ...</code> صريحًا.</p>
<p>وإن لم تحتج الفهرس استخدم <code>_</code>، وإن احتجت الفهرس وحده فاكتب <code>for i := range s</code>. وحين لا تحتاج أيًّا منهما، <code>for range s</code> تُكرّر العدد نفسه دون قيم.</p>
<h2 id="القوائم-maps">القوائم (maps)</h2>
<p>القائمة في Go هي جدول تجزئة: مفتاح وقيمة. المفتاح يجب أن يكون قابلًا للمقارنة (منطقيًا: نوع يدعم <code>==</code>)، والقيمة أي شيء. والبنية:</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> m <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]Vertex   <span class="hljs-comment">// nil</span>
m = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]Vertex)
m[<span class="hljs-string">&quot;Bell Labs&quot;</span>] = Vertex{<span class="hljs-number">40.68433</span>, <span class="hljs-number">-74.39967</span>}
</code></pre>
<p>الصيغة الثانية، القائمة الحرفية، تُنشئ وتملأ في سطر:</p>
<pre><code class="language-go">m := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]Vertex{
	<span class="hljs-string">&quot;Bell Labs&quot;</span>: {<span class="hljs-number">40.68433</span>, <span class="hljs-number">-74.39967</span>},
}
</code></pre>
<p>والخطأ الذي يقع فيه الجميع مرة واحدة: تصريح قائمة بـ <code>var</code> ثم الكتابة فيها. القيمة الصفرية للقائمة <code>nil</code>، والكتابة في قائمة <code>nil</code> تُسبب <code>panic: assignment to entry in nil map</code>. القاعدة: إمّا <code>make</code> وإمّا قائمة حرفية. أما القراءة من قائمة <code>nil</code> فتعمل وتُعيد القيمة الصفرية، وهذا فرق يفسّر كثيرًا من الأخطاء الغامضة.</p>
<h2 id="الحذف-وسؤال-هل-المفتاح-موجود">الحذف، وسؤال «هل المفتاح موجود؟»</h2>
<pre><code class="language-go"><span class="hljs-built_in">delete</span>(m, <span class="hljs-string">&quot;answer&quot;</span>)
</code></pre>
<p>وبعد الحذف، قراءة المفتاح تُعيد القيمة الصفرية. لكن القيمة الصفرية قد تكون قيمة حقيقية مخزّنة (صفرًا فعلًا). للتفريق بين «غير موجود» و«موجود وقيمته صفر» تُستخدم صيغة القيمتين:</p>
<pre><code class="language-go">v, ok := m[<span class="hljs-string">&quot;answer&quot;</span>]
<span class="hljs-keyword">if</span> ok {
	fmt.Println(<span class="hljs-string">&quot;القيمة موجودة:&quot;</span>, v)
}
</code></pre>
<p><code>ok</code> منطقي يقول إن كان المفتاح موجودًا. وهذه الصيغة مستخدمة في Go أكثر مما تتوقّع: في قراءة القنوات، وفي تأكيد النوع، وفي فحص الأخطاء.</p>
<h2 id="المرور-على-القائمة">المرور على القائمة</h2>
<pre><code class="language-go"><span class="hljs-keyword">for</span> key, value := <span class="hljs-keyword">range</span> m {
	fmt.Println(key, value)
}
</code></pre>
<p>الترتيب <strong>غير ثابت ومقصود</strong>. Go تُعشِّئ ترتيب المرور حتى لا يعتمد أحد على ترتيب لا يضمنه. من يريد ترتيبًا يفرز المفاتيح بنفسه في قطاع ثم يمرّ عليه.</p>
<h2 id="متى-قائمة-ومتى-بنية">متى قائمة ومتى بنية</h2>
<p>الفرق ليس ذوقًا، بل خصائص:</p>
<ul>
<li>لا يمكن المرور على حقول بنية، لأن البنية نوع ثابت معروف الحقول؛ ويمكن المرور على القائمة.</li>
<li>حقل البنية له موقع ذاكرة ثابت، فيمكن أخذ مؤشر إليه. قيمة القائمة لا موقع ثابت لها، لأن الجدول يعيد ترتيب دلوه الداخلي كلما أُضيفت مفاتيح أو حُذفت.</li>
<li>ترتيب القائمة غير مضمون، وحقول البنية معروفة بالاسم.</li>
</ul>
<p>والقاعدة العملية: <strong>البنية للتخزين، والقائمة للبحث</strong>. البنية تصف شكل البيانات التي تعرف حقولها مسبقًا، وهي ما تُفكّ إليه استجابات JSON ذات الحقول المعروفة. والقائمة تُستخدم حين تكون المفاتيح غير معروفة سلفًا أو متغيّرة، مثل رؤوس HTTP، أو JSON لا تعرف مفاتيحه، أو فهرس تبحث فيه كثيرًا.</p>
<p><img src="/arabic-cs-library/images/go-production/range-and-maps.webp" alt="لقطة من الفيديو: المرور على القطاعات والقوائم"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=11853s">The LAST Go basics video you will ever watch</a> — أقسام «loop over slices» و«maps» و«when to use maps and structs»</li>
<li><a href="https://go.dev/tour/moretypes/16">A Tour of Go: Range</a> و<a href="https://go.dev/tour/moretypes/19">Maps</a></li>
<li><a href="https://go.dev/doc/effective_go#maps">Effective Go: Maps</a></li>
<li><a href="https://go.dev/ref/spec#Map_types">المواصفة: أنواع القوائم</a></li>
</ul>
`,l={book:s,chapter:"go",chapterTitle:n,slug:e,title:a,headings:o,html:p};export{s as book,t as chapter,n as chapterTitle,l as default,o as headings,p as html,e as slug,a as title};
