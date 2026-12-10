const s="go-production",d="go",o="برمجة Go الاحترافية من الصفر",n="build-packages-functions",e="البناء والحزم والدوال",a=[{depth:2,id:"لماذا-كتبت-التحية-بالصينية",text:"لماذا كُتبت التحية بالصينية"},{depth:2,id:"go-build-وgo-run",text:"go build وgo run"},{depth:2,id:"أسماء-الحزم-وما-يرى-منها",text:"أسماء الحزم وما يُرى منها"},{depth:2,id:"بنية-الدالة",text:"بنية الدالة"},{depth:2,id:"إرجاع-أكثر-من-قيمة",text:"إرجاع أكثر من قيمة"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="لماذا-كتبت-التحية-بالصينية">لماذا كُتبت التحية بالصينية</h2>
<p>المثال الأول يطبع تحية فيها حرف صيني، والسبب مقصود: Go تدعم UTF-8. اللغات القديمة كانت تعمل بترميز ASCII، وهو 127 حرفًا فقط: الحروف اللاتينية والأرقام وبعض الرموز. العالم فيه لغات أكثر، فجاء Unicode، وUTF-8 أحد ترميزاته، ويغطّي آلاف الحروف من مئات اللغات. أن يطبع برنامجك نصًّا عربيًا أو صينيًا دون أي إعداد ليس تفصيلًا صغيرًا: هو أثر قرار اتُّخذ في تصميم اللغة.</p>
<h2 id="go-build-وgo-run">go build وgo run</h2>
<p><code>go run main.go</code> يبني ثم يشغّل مباشرة. <code>go build main.go</code> يُنتج ملفًا تنفيذيًا تقف إلى جانبه وتشغّله بنفسك. والفرق العملي بينهما في سرعة دورة التطوير: <code>go build</code> يعيد كل شيء من الصفر في كل مرة، أما <code>go run</code> فيحفظ نتيجة البناء ويستخدمها في المرة التالية ما دامت الملفات لم تتغيّر. لذلك يُستخدم <code>go run</code> أثناء التطوير، و<code>go build</code> حين توزّع أو تنشر.</p>
<p>والبناء نفسه يحمل ميزة Go الكبرى: ملف واحد يحتوي كل ما يحتاجه البرنامج، فلا تحتاج إلى تثبيت Go على الجهاز الذي سيعمل عليه. ويمكن البناء لنظام آخر من جهازك بتحديد نظام الهدف ومعماريته:</p>
<pre><code class="language-bash">GOOS=windows GOARCH=amd64 go build -o app.exe .
</code></pre>
<p>هكذا تبني على لينكس ملفًا لويندوز، أو على ماك ملفًا لخادم لينكس، وتنسخه ويعمل. هذه هي الميزة التي تُذكر دائمًا في قائمة أسباب اختيار Go للباك-إند.</p>
<h2 id="أسماء-الحزم-وما-يرى-منها">أسماء الحزم وما يُرى منها</h2>
<p>اسم الحزمة في Go يُكتب بحروف صغيرة، ويُفضّل أن يكون قصيرًا، ويطابق عادةً اسم المجلد الذي يحمل ملفاتها. السبب عملي: اسم الحزمة هو ما تكتبه في كل سطر تستخدم فيه شيئًا منها، فاسم من عشر حروف يُثقل كل ملف.</p>
<p>وللحزم حدّ ثابت: ما يبدأ اسمه بحرف كبير (دالة، نوع، متغيّر، ثابت) يُرى من خارج الحزمة، وما يبدأ بحرف صغير يبقى داخلها. المثال في الفيديو: استدعاء <code>math.Pi</code> يعمل، أما <code>math.pi</code> فلا وجود له من خارج <code>math</code>. هذا هو ما يسمّى في اللغات الأخرى «التغليف»، لكنه في Go قاعدة واحدة في اللغة كلها، لا كلمات مفتاحية لكل حالة.</p>
<p>وتُكتب الاستيرادات المتعددة في كتلة واحدة:</p>
<pre><code class="language-go"><span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
)
</code></pre>
<p>والجزء الذي تستخدمه في الشيفرة هو المقطع الأخير من المسار: <code>math/rand</code> يُستخدم باسم <code>rand</code>. والمشاريع الحقيقية تُظهر العُرف نفسه: في <a href="https://github.com/getfider/fider">Fider</a> تجد مجلدات <code>actions</code> و<code>handlers</code> و<code>webhooks</code>، وكل ملف داخلها يحمل اسم الحزمة المطابق للمجلد، وملفات الاختبار تحمل <code>_test</code>.</p>
<h2 id="بنية-الدالة">بنية الدالة</h2>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">add</span><span class="hljs-params">(x <span class="hljs-type">int</span>, y <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> x + y
}
</code></pre>
<p>الترتيب ثابت: كلمة <code>func</code>، ثم الاسم، ثم المعاملات بين قوسين، كل معامل باسمه ونوعه، ثم نوع الإرجاع، وهو إلزامي، ثم الجسم. ولأن Go ثابتة الأنواع، تمرير نص إلى معامل من نوع <code>int</code> خطأ يظهر عند البناء لا عند التشغيل.</p>
<p>يمكن جمع المعاملات المتشابهة في النوع: <code>func add(x, y int) int</code>. والفيديو يفضّل الصيغة الأولى لأنها تُظهر نوع كل معامل على حدة، وهي مسألة ذوق لا قاعدة.</p>
<h2 id="إرجاع-أكثر-من-قيمة">إرجاع أكثر من قيمة</h2>
<p>أهم ما يميّز الدوال في Go أنها تعيد أكثر من قيمة، وهذه هي الآلية التي تُبنى عليها معالجة الأخطاء في اللغة كلها:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">swap</span><span class="hljs-params">(x, y <span class="hljs-type">string</span>)</span></span> (<span class="hljs-type">string</span>, <span class="hljs-type">string</span>) {
	<span class="hljs-keyword">return</span> y, x
}

a, b := swap(<span class="hljs-string">&quot;hello&quot;</span>, <span class="hljs-string">&quot;world&quot;</span>)
</code></pre>
<p>لاحظ القوسين حول أنواع الإرجاع حين تكون أكثر من واحد. والاستدعاء يستقبل القيم في متغيّرين بالترتيب.</p>
<p>وهناك صيغة أخرى: تسمية قيم الإرجاع في التوقيع، فتُهيَّأ تلقائيًا بقيمها الصفرية، ثم تكتب <code>return</code> وحدها في النهاية. الفيديو يعرضها ثم ينصح بعدم استخدامها: في دالة طويلة، من يقرأ <code>return</code> المجرّدة يضطر إلى الرجوع إلى أول الدالة ليعرف ماذا تُعيد، ثم يتتبّع القيم في كل الجسم. الأوضح أن تُعلن الأنواع في التوقيع وتكتب <code>return x, y</code> صريحة.</p>
<p><img src="/arabic-cs-library/images/go-production/build-packages-functions.webp" alt="لقطة من الفيديو: البناء والحزم والدوال"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=2683s">The LAST Go basics video you will ever watch</a> — أقسام «UTF-8» و«go build» و«packages» و«functions»</li>
<li><a href="https://go.dev/tour/basics/4">A Tour of Go: Functions</a> و<a href="https://go.dev/tour/basics/6">Multiple results</a></li>
<li><a href="https://go.dev/doc/code">How to Write Go Code</a> — تنظيم الحزم واسم الوحدة</li>
<li><a href="https://go.dev/ref/mod">Go Modules Reference</a> — <code>go build</code> و<code>go run</code> و<code>go mod download</code></li>
</ul>
`,t={book:s,chapter:"go",chapterTitle:o,slug:n,title:e,headings:a,html:c};export{s as book,d as chapter,o as chapterTitle,t as default,a as headings,c as html,n as slug,e as title};
