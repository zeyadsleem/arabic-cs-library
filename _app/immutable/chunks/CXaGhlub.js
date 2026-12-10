const e="backend-first-principles",s="search",n="البحث النصّي الكامل باستخدام Elasticsearch",t="indexing-and-querying",a="الفهرس المقلوب عمليًا: البناء والقياس",i=[{depth:2,id:"what-is-stored-in-the-index-ما-يخزن-في-الفهرس",text:"What is stored in the index (ما يُخزَّن في الفهرس)"},{depth:2,id:"the-structure-a-document-and-a-field-type-البنية-مستند-ونوع-حقل",text:"The structure: a document and a field type (البنية: مستند ونوع حقل)"},{depth:2,id:"the-experiment-fifty-thousand-reviews-in-two-systems-التجربة-خمسون-ألف-مراجعة-في-نظامين",text:"The experiment: fifty thousand reviews in two systems (التجربة: خمسون ألف مراجعة في نظامين)"},{depth:2,id:"the-code-the-path-that-measures-the-difference-الكود-المسار-الذي-يقيس-الفرق",text:"The code: the path that measures the difference (الكود: المسار الذي يقيس الفرق)"},{depth:2,id:"what-the-difference-means-for-the-decision-ما-يعنيه-الفرق-في-القرار",text:"What the difference means for the decision (ما يعنيه الفرق في القرار)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="what-is-stored-in-the-index-ما-يخزن-في-الفهرس"><bdi>What is stored in the index </bdi>(ما يُخزَّن في الفهرس)</h2>
<p>الفهرس المقلوب جدول من كلمة إلى قائمة: كل كلمة تحمل تحتها المستندات التي وردت فيها ومواضعها. وبناء هذا الجدول يحدث عند الإدخال لا عند البحث، وهذا هو مصدر السرعة: الثمن يُدفع مرة عند الحفظ، لا في كل استعلام.</p>
<p>والثمن الحقيقي أن الفهرس نفسه يحتاج مساحة، ويحتاج تحديثًا عند كل تعديل. فما يُفهرس هو ما تريد البحث فيه فعلًا، لا كل حقل في جدولك.</p>
<h2 id="the-structure-a-document-and-a-field-type-البنية-مستند-ونوع-حقل"><bdi>The structure: a document and a field type </bdi>(البنية: مستند ونوع حقل)</h2>
<p>وحدة التخزين في محرّك البحث تُسمّى مستندًا، وهي كائن بسيط من حقول وقيم. ولكل حقل نوع يحدّد كيف يُفهرس: نوع نصّي يُقطَّع إلى كلمات ويُفهرس للبحث، ونوع مطابق يُحفظ كما هو للمطابقة التامة أو التجميع.</p>
<p>الفارق بين النوعين هو أهم قرار في التصميم: الحقل الذي تبحث فيه داخليًا يجب أن يكون نصيًا، والحقل الذي تصفّي عليه أو تجمّع بحسبه يجب أن يكون مطابقًا.</p>
<h2 id="the-experiment-fifty-thousand-reviews-in-two-systems-التجربة-خمسون-ألف-مراجعة-في-نظامين"><bdi>The experiment: fifty thousand reviews in two systems </bdi>(التجربة: خمسون ألف مراجعة في نظامين)</h2>
<p>لتقيس الفرق بنفسك، خُذ ملفًّا فيه خمسون ألف مراجعة مع تصنيفها، وأدخلها في مكانين: جدول في قاعدة بيانات علائقية، وفهرس في محرّك بحث نصّي. ثم اجعل المسألة عادلة: النظامان في المنطقة نفسها، والشرط نفسه، والمطابقة نفسها.</p>
<p>النتيجة التي ظهرت في التجربة: الكلمة نفسها تعود من محرّك البحث في نصف ثانية تقريبًا، ومن قاعدة البيانات في ثلاث ثوانٍ، ثم سبع ثوانٍ ونصف في تشغيل آخر، مع العدد نفسه من النتائج. الفرق ليس في الإجابة بل في طريق الوصول إليها.</p>
<h2 id="the-code-the-path-that-measures-the-difference-الكود-المسار-الذي-يقيس-الفرق"><bdi>The code: the path that measures the difference </bdi>(الكود: المسار الذي يقيس الفرق)</h2>
<pre><code class="language-js"><span class="hljs-comment">// مسار واحد يشغّل الاستعلامين معًا ويبثّ كل نتيجة حين تصبح جاهزة</span>
<span class="hljs-keyword">const</span> pgStart = performance.<span class="hljs-title function_">now</span>();
<span class="hljs-keyword">const</span> pgRows = <span class="hljs-keyword">await</span> sql<span class="hljs-string">\`
  SELECT id, review, sentiment FROM reviews
  WHERE review ILIKE <span class="hljs-subst">\${<span class="hljs-string">&#x27;%&#x27;</span> + term + <span class="hljs-string">&#x27;%&#x27;</span>}</span>
\`</span>;
<span class="hljs-keyword">const</span> pgTime = performance.<span class="hljs-title function_">now</span>() - pgStart;

<span class="hljs-keyword">const</span> esStart = performance.<span class="hljs-title function_">now</span>();
<span class="hljs-keyword">const</span> esResult = <span class="hljs-keyword">await</span> es.<span class="hljs-title function_">search</span>({
  <span class="hljs-attr">index</span>: <span class="hljs-string">&#x27;reviews&#x27;</span>,
  <span class="hljs-attr">query</span>: { <span class="hljs-attr">query_string</span>: { <span class="hljs-attr">query</span>: <span class="hljs-string">\`*<span class="hljs-subst">\${term.toLowerCase()}</span>*\`</span>, <span class="hljs-attr">default_field</span>: <span class="hljs-string">&#x27;review&#x27;</span> } },
});
<span class="hljs-keyword">const</span> esTime = performance.<span class="hljs-title function_">now</span>() - esStart;
</code></pre>
<p>لاحظ تفصيلين: التوقيت يُقاس حول كل استعلام على حدة، والبثّ يجعل النتيجتين تظهران كلٌّ حين تجهز، فلا يؤخّر الأبطأُ الأسرعَ. وفي التجربة كان الفرق ظاهرًا بالعين قبل أن تقرأ الأرقام.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/search--indexing-and-querying--route.jpg" alt="لقطة من الفيديو داخل محرّر الشيفرة: المسار الذي يشغّل استعلام قاعدة البيانات واستعلام محرّك البحث معًا"></p>
<h2 id="what-the-difference-means-for-the-decision-ما-يعنيه-الفرق-في-القرار"><bdi>What the difference means for the decision </bdi>(ما يعنيه الفرق في القرار)</h2>
<p>إن كانت لديك حاجة بحث أو إكمال تلقائي، فالأداة المناسبة هي بحث نصّي كامل: إمّا البحث النصّي في قاعدتك إن كان كافيًا، وإمّا محرّك بحث مستقل إن احتجت الصلة والتحمّل للأخطاء والتوسّع.</p>
<p>لكن لا تخلط بين الأداتين في الأولويات: إتقان قاعدة البيانات ومعرفة فهارسها أمر لا بدّ منه لكل مهندس خلفية، لأنه يمسّ معظم الشيفرة. وأما محرّك البحث فأغلب حالاته تُنجز باتباع التوثيق والأمثلة، وتُترك تفاصيله الداخلية لمن يبني بديلًا له.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=7_sovzAhRSM&amp;t=1320s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.elastic.co/guide/en/elasticsearch/reference/current/index.html">دليل Elasticsearch الرسمي</a></li>
<li><a href="https://www.elastic.co/guide/en/elasticsearch/reference/current/inverted-index.html">الفهرس المقلوب في توثيق Elasticsearch</a></li>
</ul>
`,h={book:e,chapter:s,chapterTitle:n,slug:t,title:a,headings:i,html:r};export{e as book,s as chapter,n as chapterTitle,h as default,i as headings,r as html,t as slug,a as title};
