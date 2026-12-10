const n="go-production",a="go",e="برمجة Go الاحترافية من الصفر",o="errors-and-structure",r="معالجة الأخطاء وبنية المشروع",t=[{depth:2,id:"معالجة-الأخطاء-الثمن-المعلن",text:"معالجة الأخطاء: الثمن المعلن"},{depth:2,id:"بنية-المشروع-أسبوعان-من-البحث-بلا-نتيجة",text:"بنية المشروع: أسبوعان من البحث بلا نتيجة"},{depth:2,id:"لماذا-البنية-المسطحة",text:"لماذا البنية المسطّحة"},{depth:2,id:"ما-لا-يجب-فعله",text:"ما لا يجب فعله"},{depth:2,id:"المراجع",text:"المراجع"}],s=`<h2 id="معالجة-الأخطاء-الثمن-المعلن">معالجة الأخطاء: الثمن المعلن</h2>
<p>أكثر ما يُنتقد في Go هو إسهاب معالجة الأخطاء. في لغات <code>try/catch</code> ترمي الخطأ ويُلتقط في مكان ما أعلى، وإن لم يُلتقط فسيتصاعد حتى يُسقط البرنامج. أما في Go فستكتب هذا النمط ألف مرة:</p>
<pre><code class="language-go">user, err := h.repo.FindByID(ctx, id)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;find user %s: %w&quot;</span>, id, err)
}
</code></pre>
<p>الانتقاد عادل: النمط مطوّل. والفيديو لا يدافع عنه بالشرح، بل يقول ما يقوله كل من عمل باللغة: تقبّله، لأنه في مصلحتك، ولأن اللغة لن تسمح لك بتجاهله. وبعد وقت كافٍ ستفهم لماذا هو أفضل: كل موضع يمكن أن يفشل فيه الخطأ مكتوب أمامك، ولا يوجد خطأ يتصاعد بصمت ثم يظهر في مكان لا علاقة له بسببه.</p>
<p>والقيمة العملية التي تُستخرج من النمط مباشرة:</p>
<ul>
<li>أضف سياقًا حين تُمرّر الخطأ: <code>fmt.Errorf(&quot;...: %w&quot;, err)</code>، ولا تُعِد الخطأ عاريًا.</li>
<li>لا تُسجّل الخطأ وتُعيده في الوقت نفسه؛ اختر أحدهما في كل طبقة.</li>
<li>الأخطاء المتوقّعة تُعاد كقيمة، والبرمجية فقط تُرفع بـ <code>panic</code>.</li>
</ul>
<h2 id="بنية-المشروع-أسبوعان-من-البحث-بلا-نتيجة">بنية المشروع: أسبوعان من البحث بلا نتيجة</h2>
<p>هذه العقبة الثانية، وقد كلّفت الفيديو أسبوعين من البحث قبل أن يبدأ. السؤال «ما أفضل بنية مشروع Go؟» بلا جواب واحد، والبحث فيه يُنتج قوائم متعارضة.</p>
<p>البداية العملية موجودة في مستودع <code>golang-standards/project-layout</code>، وهي بنية صغيرة:</p>
<pre><code class="language-text">myapp/
  cmd/
    server/
      main.go
  internal/
    user/
    order/
  pkg/
    httperr/
  api/
  web/
  configs/
  scripts/
</code></pre>
<p>والقاعدة التي تفصل المجلدات:</p>
<ul>
<li><strong><code>cmd/</code></strong>: نقطة الدخول. ملف <code>main.go</code> يبني الاعتماديات ويشغّل الخادم، ولا منطق عمل فيه.</li>
<li><strong><code>internal/</code></strong>: كل منطق تطبيقك. لا يستطيع أي كود خارج المستودع استيراده، وهذا حماية لا قيد.</li>
<li><strong><code>pkg/</code></strong>: ما يمكن نسخه إلى مشروع آخر بلا تعديل، مثل حزمة أخطاء HTTP أو حزمة تحقق.</li>
<li><strong><code>api/</code> و<code>web/</code> و<code>configs/</code> و<code>scripts/</code></strong>: مواصفات OpenAPI، والقوالب والأصول الثابتة، والإعدادات، وسكربتات البناء.</li>
</ul>
<h2 id="لماذا-البنية-المسطحة">لماذا البنية المسطّحة</h2>
<p>أهم سبب لتفضيل بنية بسيطة ومسطّحة هو الاعتماديات الدائرية. من يبدأ في Go ويخترع بنية عميقة يلتقي سريعًا بخطأ ترجمة يقول إن حزمتين تستوردان بعضهما. البنية المسطّحة القائمة على نطاقات العمل (<code>internal/user</code>، <code>internal/order</code>) تجعل اتجاه الاعتماد واضحًا: الطبقة الأعلى تستورد الأدنى، ولا العكس.</p>
<p>وفي مشروع القالب الذي نبنيه في هذا الكورس ستجد هذا الشكل بالضبط:</p>
<pre><code class="language-text">cmd/api/main.go
internal/config
internal/database
internal/user
static/openapi.json
templates/
</code></pre>
<h2 id="ما-لا-يجب-فعله">ما لا يجب فعله</h2>
<p>لا تبحث عن «البنية الصحيحة» قبل أن تكتب أول سطر. اقرأ مستودعات مفتوحة المصدر وتعلّم منها، لكن اعلم أن تلك المشاريع مرّت بسنوات وترحيلات كثيرة، ولا سبيل لمعرفة سبب كل ملف في مكانه. ابحث عن القاسم المشترك، طبّقه، وابدأ. البنية تُعدّل لاحقًا بسهولة؛ الوقت الذي ينفد في البحث عنها لا يعود.</p>
<p><img src="/arabic-cs-library/images/go-production/errors-and-structure.webp" alt="لقطة من الفيديو: معالجة الأخطاء وبنية المشروع"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=wqL6h5n0tq0&amp;t=1381s">Why Learning Go Feels Slow?</a> — قسمَا «Error handling» و«Project structure»</li>
<li><a href="https://github.com/golang-standards/project-layout">golang-standards/project-layout</a></li>
<li><a href="https://go.dev/doc/modules/layout">Go: Organizing a Go module</a></li>
<li><a href="https://go.dev/blog/go1.13-errors">Working with Errors in Go 1.13</a> — <code>%w</code> و<code>errors.Is/As</code></li>
</ul>
`,c={book:n,chapter:"go",chapterTitle:e,slug:o,title:r,headings:t,html:s};export{n as book,a as chapter,e as chapterTitle,c as default,t as headings,s as html,o as slug,r as title};
