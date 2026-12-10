const s="go-production",l="go",n="برمجة Go الاحترافية من الصفر",a="slices-and-append",e="القطاعات ودالة append",p=[{depth:2,id:"القطاع-يشير-ولا-يملك",text:"القطاع يشير ولا يملك"},{depth:2,id:"صياغة-القطاع",text:"صياغة القطاع"},{depth:2,id:"الطول-والسعة",text:"الطول والسعة"},{depth:2,id:"append",text:"append"},{depth:2,id:"في-المشاريع-الحقيقية",text:"في المشاريع الحقيقية"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="القطاع-يشير-ولا-يملك">القطاع يشير ولا يملك</h2>
<p>المصفوفة حجمها في نوعها، فلا تتغيّر. القطاع (slice) ليس مصفوفة، بل وصفٌ لمقطع من مصفوفة خلفية: له طول (length)، وسعة (capacity)، ومؤشر إلى أول عنصر فيه. الطول عدد العناصر التي تراها، والسعة عدد العناصر من موضع البداية حتى نهاية المصفوفة الخلفية.</p>
<pre><code class="language-go">names := [<span class="hljs-number">4</span>]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;John&quot;</span>, <span class="hljs-string">&quot;Paul&quot;</span>, <span class="hljs-string">&quot;George&quot;</span>, <span class="hljs-string">&quot;Ringo&quot;</span>}
a := names[<span class="hljs-number">0</span>:<span class="hljs-number">2</span>]
b := names[<span class="hljs-number">1</span>:<span class="hljs-number">3</span>]
</code></pre>
<p><code>a</code> طوله 2 وسعته 4، لأنه يبدأ من أول المصفوفة. <code>b</code> طوله 2 وسعته 3، لأنه يبدأ من العنصر الثاني. والمثال الأهم في الفيديو: تعديل <code>b[0]</code> يغيّر <code>Paul</code> في المصفوفة نفسها، فيظهر التغيير في <code>names</code> وفي <code>a</code> أيضًا. هذا معنى «نوع مرجعي»: الأطراف الثلاثة تشير إلى البيانات نفسها، ولا أحد منها يملك نسخة.</p>
<p>ولهذا يكثر في Go سؤال «لماذا تغيّر متغيّري؟» وجوابه دائمًا قطاعان يتشاركان مصفوفة خلفية واحدة.</p>
<h2 id="صياغة-القطاع">صياغة القطاع</h2>
<pre><code class="language-go">s := []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>, <span class="hljs-number">13</span>}
</code></pre>
<p>غياب الرقم بين القوسين هو ما يفرّق القطاع عن المصفوفة: <code>[6]int</code> مصفوفة، و<code>[]int</code> قطاع. والقطاع الحرفي (slice literal) يُنشئ مصفوفة خلفية بطول يساوي طوله وسعة تساويه.</p>
<p>والتقطيع يعمل على المصفوفات وعلى القطاعات معًا، والحدّ الأعلى مستبعد دائمًا، ويمكن حذف أحد الطرفين ليكون مفهومًا ضمنًا:</p>
<pre><code class="language-go">fmt.Println(s[<span class="hljs-number">1</span>:<span class="hljs-number">4</span>]) <span class="hljs-comment">// 3 5 7</span>
fmt.Println(s[:<span class="hljs-number">2</span>])  <span class="hljs-comment">// 2 3</span>
fmt.Println(s[<span class="hljs-number">2</span>:])  <span class="hljs-comment">// 5 7 11 13</span>
</code></pre>
<p>ويمكن أن يكون القطاع من نوع بنية: <code>[]Item</code> حيث <code>Item</code> بنية بحقلين. القاعدة نفسها: عناصر من نوع واحد، لكن النوع هنا بنية تحمل أنواعًا مختلفة داخلها.</p>
<h2 id="الطول-والسعة">الطول والسعة</h2>
<p>الفيديو يبني دالة صغيرة تطبع الثلاثة معًا، لأن الفهم الحقيقي للقطاع يقوم على التفريق بين الطول والسعة:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">describe</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	fmt.Printf(<span class="hljs-string">&quot;len=%d cap=%d %v\\n&quot;</span>, <span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s), s)
}
</code></pre>
<p><code>len(s)</code> ما تستطيع قراءته الآن، و<code>cap(s)</code> ما تستطيع أن تتمدد إليه دون إعادة تخصيص. <code>s[:0]</code> طوله صفر لكن سعته كما هي، وهذا فرق مهم: قطاع فارغ ليس بالضرورة قطاعًا بلا ذاكرة.</p>
<h2 id="append">append</h2>
<p><code>append</code> تضيف عناصر إلى نهاية القطاع وتُعيد قطاعًا جديدًا:</p>
<pre><code class="language-go">s = <span class="hljs-built_in">append</span>(s, <span class="hljs-number">17</span>)
</code></pre>
<p>لماذا الإسناد؟ لأن <code>append</code> قد لا تعدّل القطاع الأصلي. إن كانت السعة تكفي، تُكتب العناصر في المصفوفة الخلفية ويُعاد قطاع أطول يشير إليها. وإن لم تكفِ، تُخصَّص مصفوفة أكبر، وتُنسخ العناصر، ويُعاد قطاع يشير إلى الجديدة. لذلك القاعدة التي لا استثناء لها: <strong>خذ القيمة التي تُعيدها <code>append</code></strong>.</p>
<p>ومن هنا تأتي أخطاء شائعة يفصّلها الفيديو: قطاعان يشتركان في مصفوفة خلفية، ثم <code>append</code> على أحدهما يكتب فوق بيانات الآخر حين تتوفر السعة. وعلاج ذلك أن تعرف السعة قبل الإضافة، أو أن تنسخ نسخة مستقلة:</p>
<pre><code class="language-go">fresh := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-built_in">len</span>(s))
<span class="hljs-built_in">copy</span>(fresh, s)
</code></pre>
<p>و<code>make</code> تُنشئ قطاعًا بطول وسعة محدّدين مسبقًا، وهي الطريقة الصحيحة حين تعرف الحجم التقريبي وتريد تجنّب إعادة التخصيص المتكرّرة:</p>
<pre><code class="language-go">out := <span class="hljs-built_in">make</span>([]<span class="hljs-type">string</span>, <span class="hljs-number">0</span>, <span class="hljs-built_in">len</span>(rows))
</code></pre>
<p>هذا السطر يعطي قطاعًا فارغًا بطول صفر وسعة تساوي عدد الصفوف، فتبقى كل عمليات <code>append</code> التالية داخل السعة نفسها، ويُخصَّص مرة واحدة.</p>
<h2 id="في-المشاريع-الحقيقية">في المشاريع الحقيقية</h2>
<p>القطاع هو البنية التي تحمل قوائم الصفوف والنتائج في أي خادم. وقراءة مشروع مثل <a href="https://github.com/getfider/fider">Fider</a> تُظهر النمط نفسه: قطاع يُنشأ بـ <code>make</code> بسعة معروفة، ثم يُملأ بحلقة أو بـ <code>append</code>، ثم يُعاد كاستجابة. ومن يفهم الطول والسعة يقرأ هذه الشيفرة بسرعة، ومن لا يفهمهما يظنّ أن <code>append</code> عملية بسيطة بلا أثر.</p>
<p><img src="/arabic-cs-library/images/go-production/slices-and-append.webp" alt="لقطة من الفيديو: القطاعات ودالة append"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=8734s">The LAST Go basics video you will ever watch</a> — قسمَا «slices» و«append on slices»</li>
<li><a href="https://go.dev/tour/moretypes/7">A Tour of Go: Slices</a> و<a href="https://go.dev/tour/moretypes/15">Appending to a slice</a></li>
<li><a href="https://go.dev/blog/slices-intro">Go Slices: usage and internals</a> — شرح رسمي للقطاع ومصفوفته الخلفية</li>
<li><a href="https://go.dev/ref/spec#Slice_types">المواصفة: أنواع القطاعات</a></li>
</ul>
`,o={book:s,chapter:"go",chapterTitle:n,slug:a,title:e,headings:p,html:c};export{s as book,l as chapter,n as chapterTitle,o as default,p as headings,c as html,a as slug,e as title};
