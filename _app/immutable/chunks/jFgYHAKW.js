const e="go-production",a="go",s="برمجة Go الاحترافية من الصفر",o="effective-control-flow",n="بنى التحكّم في Go الفعّالة",t=[{depth:2,id:"الأسماء-تفصيل-أخير",text:"الأسماء: تفصيل أخير"},{depth:2,id:"الفاصلة-المنقوطة-والقوس",text:"الفاصلة المنقوطة والقوس"},{depth:2,id:"if-بلا-أقواس-لكن-بأقواس-معقوفة",text:"if بلا أقواس، لكن بأقواس معقوفة"},{depth:2,id:"معالجة-الأخطاء-أولا-ثم-المسار-السعيد",text:"معالجة الأخطاء أولًا، ثم المسار السعيد"},{depth:2,id:"إعادة-التصريح-والإسناد",text:"إعادة التصريح والإسناد"},{depth:2,id:"الحلقات-والمفاتيح",text:"الحلقات والمفاتيح"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="الأسماء-تفصيل-أخير">الأسماء: تفصيل أخير</h2>
<p>Go تستخدم <code>mixedCaps</code> أو <code>MixedCaps</code>، ولا تستخدم الشرطة السفلية. والاختيار بين الصيغتين ليس ذوقًا: الحرف الأول الكبير يعني التصدير، فما كان داخليًا بدأ صغيرًا، وما كان مصدَّرًا بدأ كبيرًا. ولا يوجد في Go اسم مثل <code>user_name</code>؛ تُكتب <code>userName</code>.</p>
<h2 id="الفاصلة-المنقوطة-والقوس">الفاصلة المنقوطة والقوس</h2>
<p>لا تكتب فواصل منقوطة، والمترجم يُدخلها تلقائيًا عند نهاية السطر حسب قواعد المواصفة. والقاعدة العملية الوحيدة التي تنتج عنها: لا تضع <code>{</code> في سطر جديد، لأن المترجم يُدخل فاصلة منقوطة قبلها فيرى جملة منتهية ثم قوسًا لا معنى له.</p>
<h2 id="if-بلا-أقواس-لكن-بأقواس-معقوفة">if بلا أقواس، لكن بأقواس معقوفة</h2>
<pre><code class="language-go"><span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
	<span class="hljs-keyword">return</span> err
}
</code></pre>
<p>لا أقواس حول الشرط، والأقواس المعقوفة إلزامية ولو كانت الجملة واحدة. السبب معلن في الوثيقة: الشكل الذي يجبر على الأقواس يبقى مقروءًا حين يُضاف سطر ثانٍ لاحقًا، بخلاف السطر الواحد الذي يُضاف إليه سطر فيفسد الشكل.</p>
<p>ويمكن أن يبدأ الشرط بعبارة تنفيذ، ونطاق متغيّرها هو الكتلة وما يليها من <code>else if</code> و<code>else</code>.</p>
<h2 id="معالجة-الأخطاء-أولا-ثم-المسار-السعيد">معالجة الأخطاء أولًا، ثم المسار السعيد</h2>
<p>هذا أهم عُرف في القسم كله. الشكل المعتاد في Go ليس «إن نجح فافعل، وإلا فافعل»، بل:</p>
<pre><code class="language-go">value, err := doWork()
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
	<span class="hljs-keyword">return</span> err
}
<span class="hljs-comment">// المسار السعيد هنا، بلا else</span>
</code></pre>
<p>الأخطاء تُعالج في الأعلى وتُعاد، ثم يمضي التنفيذ في الحالة الطبيعية بلا تعشيش. والنتيجة أن الجسم الرئيسي للدالة يبقى في العمود الأيسر من الشاشة، لا في عمق خمسة مستويات من <code>if</code>.</p>
<p>والوثيقة تضيف: لا تُستخدم <code>if/else</code> حين يكون في الفرعين إرجاع، ولا حين تكون القيمة الابتدائية صحيحة ولا تحتاج تغييرًا إلا عند الفشل. أما إذا كان الفرعان يُسنِدان قيمة مختلفة إلى المتغيّر نفسه، فـ <code>if/else</code> هو الشكل الصحيح.</p>
<h2 id="إعادة-التصريح-والإسناد">إعادة التصريح والإسناد</h2>
<pre><code class="language-go">data, err := loadA()
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { <span class="hljs-keyword">return</span> err }

other, err := loadB()   <span class="hljs-comment">// err جديدة؟ لا، إسناد</span>
</code></pre>
<p>في السطر الثاني، <code>:=</code> لا تُنشئ <code>err</code> جديدة، لأن <code>err</code> موجودة في النطاق نفسه؛ تُنشئ <code>other</code> وتُسند إلى <code>err</code> القيمة الجديدة. هذه القاعدة مقصودة، وتسمح بإعادة استخدام متغيّر خطأ واحد في دالة طويلة بدل تسمية <code>err1</code>, <code>err2</code>. الشرط: أن يكون أحد المتغيّرات على يسار <code>:=</code> جديدًا، وإلا رفض المترجم.</p>
<h2 id="الحلقات-والمفاتيح">الحلقات والمفاتيح</h2>
<p><code>for</code> بثلاث صور: بالتهيئة والشرط والزيادة، وبشرط وحده (وهو <code>while</code>)، وبلا شيء (لانهائية تحتاج <code>break</code> أو <code>return</code>). و<code>range</code> للمرور على القطاعات والقوائم والقنوات والنصوص.</p>
<p>و<code>switch</code> لا تنفّذ الحالة التالية تلقائيًا، فلا حاجة إلى <code>break</code>. ولتجميع عدة قيم في حالة واحدة تُفصل بفواصل: <code>case 'a', 'e', 'i', 'o', 'u':</code>. وحذف التعبير يجعلها سلسلة شروط مقروءة.</p>
<p>و<code>type switch</code> تُفحص بها الأنواع الديناميكية لقيمة واجهة:</p>
<pre><code class="language-go"><span class="hljs-keyword">switch</span> v := x.(<span class="hljs-keyword">type</span>) {
<span class="hljs-keyword">case</span> <span class="hljs-type">bool</span>:
	fmt.Println(<span class="hljs-string">&quot;bool&quot;</span>, v)
<span class="hljs-keyword">case</span> <span class="hljs-type">int</span>:
	fmt.Println(<span class="hljs-string">&quot;int&quot;</span>, v)
<span class="hljs-keyword">default</span>:
	fmt.Printf(<span class="hljs-string">&quot;other %T\\n&quot;</span>, v)
}
</code></pre>
<p><img src="/arabic-cs-library/images/go-production/effective-control-flow.webp" alt="لقطة من الفيديو: بنى التحكّم في Go الفعّالة"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=pstmrHZeJd4&amp;t=1144s">Effective GO</a> — أقسام «Semicolon insertion» و«Control structures» و«Redeclaration and reassignment» و«For loop variants» و«Switch and type switch»</li>
<li><a href="https://go.dev/doc/effective_go#control-structures">Effective Go: Control structures</a></li>
<li><a href="https://go.dev/wiki/CodeReviewComments#indent-error-flow">Go Code Review Comments: Indent Error Flow</a></li>
<li><a href="https://go.dev/ref/spec#For_statements">المواصفة: For statements</a> و<a href="https://go.dev/ref/spec#Switch_statements">Switch statements</a></li>
</ul>
`,r={book:e,chapter:"go",chapterTitle:s,slug:o,title:n,headings:t,html:c};export{e as book,a as chapter,s as chapterTitle,r as default,t as headings,c as html,o as slug,n as title};
