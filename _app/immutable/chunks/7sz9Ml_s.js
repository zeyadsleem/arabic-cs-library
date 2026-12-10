const s="backend-first-principles",n="configuration",a="إدارة الإعدادات بمستوى الإنتاج",e="files-formats-and-precedence",t="الملفات وصيغها وأي قيمة تفوز عند التعارض",p=[{depth:2,id:"the-path-from-storage-to-the-application-الطريق-من-المخزن-إلى-التطبيق",text:"The path from storage to the application (الطريق من المخزن إلى التطبيق)"},{depth:2,id:"file-formats-and-why-you-pick-one-صيغ-الملفات-ولماذا-تختار-واحدة",text:"File formats: and why you pick one (صيغ الملفات: ولماذا تختار واحدة)"},{depth:2,id:"an-example-from-a-real-project-مثال-من-مشروع-حقيقي",text:"An example from a real project (مثال من مشروع حقيقي)"},{depth:2,id:"when-one-value-wins-over-another-متى-تفوز-قيمة-على-أخرى",text:"When one value wins over another (متى تفوز قيمة على أخرى)"},{depth:2,id:"why-values-differ-between-environments-لماذا-تختلف-القيم-بين-البيئات",text:"Why values differ between environments (لماذا تختلف القيم بين البيئات)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h2 id="the-path-from-storage-to-the-application-الطريق-من-المخزن-إلى-التطبيق"><bdi>The path from storage to the application </bdi>(الطريق من المخزن إلى التطبيق)</h2>
<p>قبل أن تسأل أين تُخزَّن القيم، افهم الطريق الذي تسلكه. عند النشر يبدأ المسار: عملية النشر تجلب القيم من خدمة إدارة الأسرار أو من مخزن المعاملات، ثم تُحمّلها في بيئة التشغيل، ثم يقرأها التطبيق عند إقلاعه. وفي جهازك المحلي يفعل ملف صغير الشيء نفسه بدل أن تصدّر كل قيمة بيدك.</p>
<p>هذا الطريق هو الفرق بين إعداد يُدار وإعداد يُنسى في مكان ما من الشيفرة.</p>
<h2 id="file-formats-and-why-you-pick-one-صيغ-الملفات-ولماذا-تختار-واحدة"><bdi>File formats: and why you pick one </bdi>(صيغ الملفات: ولماذا تختار واحدة)</h2>
<p>الملفات تأتي بصيغ عدة. صيغة جيسون صارمة وقابلة للقراءة آليًّا، لكنها لا تقبل التعليقات، وهذه ثغرة حقيقية في الإعدادات: أنت تريد أن تكتب بجانب القيمة لماذا اختيرت. ولهذا انتشرت يامِل: تقبل التعليقات، وتنظّم القيم في شجرة واضحة، فتصير مشاركة المعرفة داخل الفريق ممكنة داخل الملف نفسه. وهناك صيغة أحدث هي تومل، تُستخدم كثيرًا في إعدادات المشاريع الحديثة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/configuration--files-formats-and-precedence--yaml.jpg" alt="لقطة من محرّر الشيفرة تعرض ملف إعدادات يامِل لمزوّد مصادقة مفتوح المصدر، وفيه قسم الخادم ومستوى التسجيل والتخزين والإشعارات والجلسة"></p>
<h2 id="an-example-from-a-real-project-مثال-من-مشروع-حقيقي"><bdi>An example from a real project </bdi>(مثال من مشروع حقيقي)</h2>
<p>المؤلف يفتح مستودع مزوّد مصادقة مفتوح المصدر مكتوبًا بلغة جو، ويُريك ملف إعداد واحدًا يجمع كل شيء: عنوان الخادم وشهاداته، ومستوى التسجيل، والتخزين، والإشعارات بالبريد، وإعدادات التحقّق من الهوية، وحدود المحاولات، والجلسة. ثم يبحث في المستودع نفسه فيجد ملفات إعداد موزّعة على وحدات كثيرة، وفي مستودع أباتشي آخر يجد ملفًا مشابهًا يحدّد المنفذ وقاعدة بيانات محلية خفيفة وإعدادات واجهة التوثيق.</p>
<p>الدرس العملي: الملف الواحد يجمع الإعدادات ويجعلها مقروءة، لكنه لا يحلّ وحده سؤال الأولوية ولا سؤال الأسرار.</p>
<pre><code class="language-yaml"><span class="hljs-attr">server:</span>
  <span class="hljs-attr">address:</span> <span class="hljs-string">&#x27;tcp://:9091&#x27;</span>
  <span class="hljs-attr">tls:</span>
    <span class="hljs-attr">certificate:</span> <span class="hljs-string">&#x27;/pki/public.crt&#x27;</span>
    <span class="hljs-attr">key:</span> <span class="hljs-string">&#x27;/pki/private.key&#x27;</span>

<span class="hljs-attr">log:</span>
  <span class="hljs-attr">level:</span> <span class="hljs-string">&#x27;debug&#x27;</span>

<span class="hljs-attr">storage:</span>
  <span class="hljs-attr">encryption_key:</span> <span class="hljs-string">&#x27;change-me&#x27;</span>
  <span class="hljs-attr">local:</span>
    <span class="hljs-attr">path:</span> <span class="hljs-string">&#x27;/config/db.sqlite&#x27;</span>

<span class="hljs-attr">session:</span>
  <span class="hljs-attr">secret:</span> <span class="hljs-string">&#x27;change-me&#x27;</span>
  <span class="hljs-attr">cookies:</span>
    <span class="hljs-attr">expiration:</span> <span class="hljs-string">&#x27;1 hour&#x27;</span>
    <span class="hljs-attr">inactivity:</span> <span class="hljs-string">&#x27;5 minutes&#x27;</span>
</code></pre>
<h2 id="when-one-value-wins-over-another-متى-تفوز-قيمة-على-أخرى"><bdi>When one value wins over another </bdi>(متى تفوز قيمة على أخرى)</h2>
<p>مع تعدّد المصادر ينشأ سؤال لا مفرّ منه: إذا وُجدت القيمة في مكانين، أيّهما يُقرأ؟ الجواب أن تقرّر الأولوية مقدّمًا، لا أن تتركها للحظّ. فمثلًا: أولًا من مخزن المعاملات السحابي، ثم من ملف الإعدادات، ثم من متغيّرات البيئة، ويُبنى من ذلك كائن إعدادات واحد عند الإقلاع. ولكل بيئة ترتيبها وقيمها.</p>
<pre><code class="language-js"><span class="hljs-keyword">const</span> settings = {
  ...defaults,
  ...<span class="hljs-title function_">fromFile</span>(<span class="hljs-string">&#x27;config.yaml&#x27;</span>),
  ...<span class="hljs-title function_">fromEnv</span>(process.<span class="hljs-property">env</span>),
};

<span class="hljs-keyword">if</span> (!settings.<span class="hljs-property">databaseUrl</span>) {
  <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Error</span>(<span class="hljs-string">&#x27;databaseUrl is required&#x27;</span>);
}
</code></pre>
<h2 id="why-values-differ-between-environments-لماذا-تختلف-القيم-بين-البيئات"><bdi>Why values differ between environments </bdi>(لماذا تختلف القيم بين البيئات)</h2>
<p>لأن لكل بيئة أولوية تخصّها. في جهازك المحلي الأولوية لسرعة التطوير وقدرتك على تتبّع الخطأ، وفي بيئة الاختبار الأولوية للتحقّق الآلي وضمان الجودة، وفي بيئة ما قبل الإنتاج الأولوية لمحاكاة الإنتاج بأقرب صورة، وفي الإنتاج الأولوية للاعتمادية والأمان والأداء. وبيئة ما قبل الإنتاج تُخفّض ما يمكن تخفيضه من موارد لأن كلفتها تُحسب ككلفة الإنتاج، وهذا قرار مقصود لا سهو.</p>
<p>والشيفرة نفسها لا تتغيّر بين البيئات؛ الذي يتغيّر هو الإعدادات، وهذا هو المكسب كله: سلوك مختلف بلا لمس سطر من الكود.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=GR9NtirPXyc&amp;t=1260s">الفيديو على يوتيوب</a></li>
<li><a href="https://nodejs.org/api/environment_variables.html">متغيّرات البيئة في توثيق نود</a></li>
</ul>
`,r={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:p,html:l};export{s as book,n as chapter,a as chapterTitle,r as default,p as headings,l as html,e as slug,t as title};
