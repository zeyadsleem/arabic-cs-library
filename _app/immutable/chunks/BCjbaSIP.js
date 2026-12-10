const e="backend-first-principles",a="testing",t="الاختبار لمهندسي الخلفية: البدائل والتطوير المدفوع بالاختبار والتغطية",n="injection-db-and-time",s="حقن التبعيات وقاعدة البيانات والزمن",i=[{depth:2,id:"what-you-lose-when-you-replace-the-database-ما-تخسره-حين-تستبدل-قاعدة-البيانات",text:"What you lose when you replace the database (ما تخسره حين تستبدل قاعدة البيانات)"},{depth:2,id:"the-fix-a-real-but-cheap-database-الحل-قاعدة-بيانات-حقيقية-لكن-رخيصة",text:"The fix: a real but cheap database (الحل: قاعدة بيانات حقيقية لكن رخيصة)"},{depth:2,id:"time-is-a-dependency-too-الزمن-أيضا-تبعية",text:"Time is a dependency too (الزمن أيضًا تبعية)"},{depth:2,id:"a-tool-that-runs-a-real-database-أداة-تشغيل-قاعدة-حقيقية",text:"A tool that runs a real database (أداة تشغيل قاعدة حقيقية)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],d=`<h2 id="what-you-lose-when-you-replace-the-database-ما-تخسره-حين-تستبدل-قاعدة-البيانات"><bdi>What you lose when you replace the database </bdi>(ما تخسره حين تستبدل قاعدة البيانات)</h2>
<p>الغريزة الأولى أن تُستبدل قاعدة البيانات بطبقة في الذاكرة، فتصير الاختبارات سريعة بلا تأخير. والمكسب حقيقي: سرعة وسهولة صيانة.</p>
<p>والخسارة أن الأخطاء التي تعيش في طبقة البيانات تختفي من الاختبارات: اسم عمود خاطئ، فهرس ناقص، قيد تفرّد منسيّ، معاملة لا تفعل ما تتوقّع. كلها في الطبقة التي استبدلتها.</p>
<h2 id="the-fix-a-real-but-cheap-database-الحل-قاعدة-بيانات-حقيقية-لكن-رخيصة"><bdi>The fix: a real but cheap database </bdi>(الحل: قاعدة بيانات حقيقية لكن رخيصة)</h2>
<p>الطريقان في الفيديو: معاملة لكل اختبار تُفتح ثم تُرجَع في النهاية، فتعود القاعدة نظيفة؛ وقاعدة قالب تُنسخ منها قاعدة لكل اختبار في أجزاء من الثانية، فتستطيع الاختبارات أن تعمل بالتوازي.</p>
<p>وشرط الأول أن تقبل دالّتك مقبض معاملة لا مقبض قاعدة، وهذا يردّك إلى حقن التبعيات: الدالّة تستقبل ما تحتاجه ولا تصنعه.</p>
<pre><code class="language-go"><span class="hljs-comment">// معاملة لكل اختبار: ابدأ، ثم ارجع في النهاية</span>
tx, err := db.Begin(ctx)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { t.Fatal(err) }
<span class="hljs-keyword">defer</span> tx.Rollback(ctx)

<span class="hljs-comment">// قاعدة قالب: كل اختبار ينسخ قاعدته</span>
<span class="hljs-comment">// CREATE DATABASE test_1 TEMPLATE board_template;</span>
</code></pre>
<h2 id="time-is-a-dependency-too-الزمن-أيضا-تبعية"><bdi>Time is a dependency too </bdi>(الزمن أيضًا تبعية)</h2>
<p>الزمن يبدو خارج السيطرة لأنه دائمًا يتغيّر، لكنه ليس كذلك إن لم تقرأه من الساعة مباشرة. مرّر الساعة كما تمرّر أي تبعية، فيصير «الآن» قيمة يحدّدها الاختبار.</p>
<p>وبدون ذلك تصير الاختبارات المتعلّقة بالصلاحية والمهل متذبذبة: تنجح صباحًا وتسقط ليلًا، لا لأن كودك تغيّر بل لأن الساعة تحرّكت.</p>
<h2 id="a-tool-that-runs-a-real-database-أداة-تشغيل-قاعدة-حقيقية"><bdi>A tool that runs a real database </bdi>(أداة تشغيل قاعدة حقيقية)</h2>
<p>المكتبة التي يعرضها الفيديو تُشغّل حاوية قاعدة بيانات حقيقية من داخل الاختبار، وتنتظرها حتى تقبل اتصالًا، ثم تعطيك عنوانها. والحاوية تُشغّل مرّة لكل حزمة لا لكل اختبار، فتبقى الكلفة معقولة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/testing--injection-db-and-time--template-db.jpg" alt="لقطة من الفيديو تظهر قاعدة القالب وأربع نسخ تعمل بالتوازي، وتحتها أزمنة الانتظار القصيرة لكل نسخة"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=HgVrfHX92y4&amp;t=2520s">الفيديو على يوتيوب</a></li>
<li><a href="https://go.dev/doc/tutorial/add-a-test">إضافة اختبار في توثيق جو</a></li>
</ul>
`,p={book:e,chapter:a,chapterTitle:t,slug:n,title:s,headings:i,html:d};export{e as book,a as chapter,t as chapterTitle,p as default,i as headings,d as html,n as slug,s as title};
