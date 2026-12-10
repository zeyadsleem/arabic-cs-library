const o="go-production",a="go",n="برمجة Go الاحترافية من الصفر",e="module-and-main",t="ملف go.mod وملف main.go",d=[{depth:2,id:"أول-تشغيل",text:"أول تشغيل"},{depth:2,id:"ملف-gomod",text:"ملف go.mod"},{depth:2,id:"تنفيذي-أم-مكتبة",text:"تنفيذي أم مكتبة"},{depth:2,id:"تشريح-maingo",text:"تشريح main.go"},{depth:2,id:"لماذا-هذه-البنية",text:"لماذا هذه البنية"},{depth:2,id:"المراجع",text:"المراجع"}],s=`<h2 id="أول-تشغيل">أول تشغيل</h2>
<p>يبدأ الدرس بأصغر برنامج ممكن: ملف واحد فيه <code>fmt.Println</code> يطبع تحية، ويُشغَّل بالأمر <code>go run main.go</code>. قبل أن يُشرح أي شيء، يُشغَّل البرنامج ليرى المشاهد النتيجة. بعد ذلك يُفتح ما يحيط بالبرنامج: <code>go.mod</code> و<code>main.go</code>.</p>
<h2 id="ملف-gomod">ملف go.mod</h2>
<p>الملف يحمل ثلاثة أشياء. الأول <strong>اسم الوحدة (module)</strong>: اسم مشروعك، وبالعُرف يُسبق بمكان استضافة الشيفرة، فيكون مثلًا <code>github.com/username/project</code>. العُرف ليس ترفًا: اسم الوحدة هو المسار الذي تُستورد به حزم مشروعك، فإذا نشرت مكتبة صار هذا الاسم عنوانها في العالم.</p>
<p>الثاني <strong>إصدار Go الذي يعتمد عليه المشروع</strong>. وهو ليس إصدار Go المثبَّت على جهازك بالضرورة، بل أقلّ إصدار تحتاجه الشيفرة.</p>
<p>الثالث <strong>الاعتماديات الخارجية</strong> بأرقام إصداراتها الدقيقة. تُضاف بالأمر <code>go get</code> مع اسم الحزمة، فتُسجَّل في الملف. ومن يستنسخ المشروع لا يحتاج إلى تثبيت كل حزمة يدويًا: أمر واحد <code>go mod download</code> ينزّل كل ما في الملف بالإصدارات نفسها بالضبط. ولهذا لا يُحرَّر <code>go.mod</code> يدويًا في العادة؛ الأوامر تكتبه، وأنت لا تلمسه إلا لتثبيت إصدار معيّن.</p>
<p>ويمكن توليد الملف من الصفر بالأمر:</p>
<pre><code class="language-bash">go mod init github.com/username/project
</code></pre>
<h2 id="تنفيذي-أم-مكتبة">تنفيذي أم مكتبة</h2>
<p>يقول الفيديو إنّ كل مشروع Go يقع في واحدة من فئتين. <strong>برنامج تنفيذي (executable)</strong>: ما تشغّله أنت، مثل خادم باك-إند. <strong>حزمة (package)</strong>: شيفرة يستوردها غيرك في مشروعه، مثل حزم المكتبة القياسية أو مكتبة تنشرها على GitHub. القاعدة العملية: أنت تستورد الحزم وتشغّل البرامج التنفيذية. ومن يبني الباك-إند يعمل دائمًا تقريبًا في الفئة الأولى.</p>
<p>مثال من مشروع حقيقي يستخدمه الفيديو: <a href="https://github.com/getfider/fider">Fider</a>، منصّة مفتوحة المصدر لإدارة الملاحظات. في <code>go.mod</code> عنده اسم الوحدة مسبوقًا بـ <code>github.com</code>، وإصدار Go الأدنى، وقائمة اعتماديات بأرقام إصداراتها. هذه القراءة السريعة لمشروع إنتاجي هي الفكرة المتكرّرة في السلسلة: لا تبقى في المثال الافتراضي.</p>
<h2 id="تشريح-maingo">تشريح main.go</h2>
<p>الملف الأول في أي برنامج تنفيذي يبدأ بثلاثة أجزاء:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;hello world&quot;</span>)
}
</code></pre>
<p><strong>تصريح الحزمة.</strong> كل ملف ينتهي بـ <code>.go</code> يبدأ بتصريح الحزمة التي ينتمي إليها، ولا استثناء. والحزمة هي وسيلة Go الوحيدة لتنظيم الشيفرة: بدلًا من ملف واحد يبلغ ملايين السطور، تُقسَّم الشيفرة إلى حزم لكل منها مسؤولية، وكل ملف في المجلد نفسه ينتمي إلى الحزمة نفسها. والاسم <code>main</code> ليس اختياريًا في البرامج التنفيذية: الحزمة <code>main</code> هي التي تُنتج ملفًا قابلًا للتشغيل.</p>
<p><strong>الاستيراد.</strong> <code>import &quot;fmt&quot;</code> يجلب حزمة التنسيق والإخراج من المكتبة القياسية. الحزم القياسية لا تُثبَّت؛ هي جزء من Go. وما يُثبَّت هو الحزم الخارجية، وتُسجَّل في <code>go.mod</code> كما مرّ.</p>
<p><strong>الدالة main.</strong> هي نقطة الدخول: حيث يبدأ التنفيذ. لا تُنادى من مكان، بل يستدعيها نظام التشغيل ضمن البرنامج. وداخلها نرى استدعاء <code>fmt.Println</code> وتمرير نص، فيُطبع في الطرفية.</p>
<h2 id="لماذا-هذه-البنية">لماذا هذه البنية</h2>
<p>الفصل بين الوحدة والحزمة والملف ليس شكليًا. الوحدة تحمل اسم المشروع واعتمادياته، والحزمة تجمع الشيفرة المترابطة، والملف الواحد يحمل جزءًا من حزمة. حين يبدأ المشروع يكبر، تكون هذه الطبقات هي ما يمنع أن يصبح كل شيء ملفًا واحدًا لا يُقرأ ولا يُنقَّح. وفي المشاريع الحقيقية، كما يقول الفيديو، اسم المجلد يطابق اسم الحزمة غالبًا، وهذا العُرف وحده يوفّر على القارئ وقتًا في التنقّل.</p>
<p><img src="/arabic-cs-library/images/go-production/module-and-main.webp" alt="لقطة من الفيديو: ملف go.mod وملف main.go"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=1671s">The LAST Go basics video you will ever watch</a> — قسمَا «go.mod file» و«main.go»</li>
<li><a href="https://go.dev/ref/mod">مرجع الوحدات</a> و<a href="https://go.dev/doc/code">How to Write Go Code</a></li>
<li><a href="https://go.dev/doc/install">go.dev/doc/install</a> — تثبيت Go قبل أول تشغيل</li>
<li><a href="https://github.com/getfider/fider">مشروع Fider</a> — مثال حقيقي على go.mod</li>
</ul>
`,c={book:o,chapter:"go",chapterTitle:n,slug:e,title:t,headings:d,html:s};export{o as book,a as chapter,n as chapterTitle,c as default,d as headings,s as html,e as slug,t as title};
