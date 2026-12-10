const t="kinney",e="visual-studio-code",i="Visual Studio Code",s="vscode-emmet-exercises",a="تمارين",n=[{depth:2,id:"guided-practice-تدريب-موجه",text:"Guided Practice (تدريب موجّه)"},{depth:3,id:"basic-html5-template-قالب-html5-الأساسي",text:"Basic HTML5 Template (قالب HTML5 الأساسي)"},{depth:3,id:"simple-nesting-تداخل-بسيط",text:"Simple Nesting (تداخل بسيط)"},{depth:3,id:"sibling-multiplication-with-dynamic-text-ضرب-العناصر-الشقيقة-مع-نص-ديناميكي",text:"Sibling Multiplication with Dynamic Text (ضرب العناصر الشقيقة مع نص ديناميكي)"},{depth:3,id:"grouping-and-complex-structures-التجميع-والبنى-المعقدة",text:"Grouping and Complex Structures (التجميع والبنى المعقّدة)"},{depth:3,id:"attributes-and-customization-الخصائص-والتخصيص",text:"Attributes and Customization (الخصائص والتخصيص)"},{depth:2,id:"challange-time-وقت-التحدي",text:"Challange Time (وقت التحدي)"},{depth:3,id:"basic-paragraph-فقرة-أساسية",text:"Basic Paragraph (فقرة أساسية)"},{depth:3,id:"simple-unordered-list-قائمة-غير-مرتبة-بسيطة",text:"Simple Unordered List (قائمة غير مرتّبة بسيطة)"},{depth:3,id:"image-element-with-attributes-عنصر-صورة-بخصائص",text:"Image Element with Attributes (عنصر صورة بخصائص)"},{depth:3,id:"nested-div-structure-بنية-div-متداخلة",text:"Nested Div Structure (بنية div متداخلة)"},{depth:3,id:"header-with-navigation-ترويسة-مع-تنقل",text:"Header with Navigation (ترويسة مع تنقّل)"},{depth:2,id:"solutions-الحلول",text:"Solutions (الحلول)"}],d=`<p>ليست لدينا فرص كثيرة للتطبيق العملي في هذه الدورة، فلنغتنم الفرصة المتاحة لنا.</p>
<h2 id="guided-practice-تدريب-موجه"><bdi>Guided Practice </bdi>(تدريب موجّه)</h2>
<p>جرّب هذه التمارين. وسأعطيك الإجابات في الجولة الأولى.</p>
<h3 id="basic-html5-template-قالب-html5-الأساسي"><bdi>Basic HTML5 Template </bdi>(قالب HTML5 الأساسي)</h3>
<p>اكتب <code>html:5</code> لتوليد هيكل HTML5 كامل.</p>
<p>لا زخرفة هنا، بل الأساسيات فقط. وإن لم تتقن هذا، فستظل تعيد كتابة الأساسيات إلى الأبد، أو تنسخها وتلصقها مثلنا جميعًا.</p>
<h3 id="simple-nesting-تداخل-بسيط"><bdi>Simple Nesting </bdi>(تداخل بسيط)</h3>
<p>أنشئ ترويسة فيها قائمة تنقّل باستخدام: <code>header&gt;nav&gt;ul&gt;li*3</code></p>
<p>حان وقت التداخل باحتراف. يقدّم لك هذا التحدي التسلسلات الهرمية بلطف، فاعتبره بناء شجرة عائلة صغيرة بلغة HTML.</p>
<h3 id="sibling-multiplication-with-dynamic-text-ضرب-العناصر-الشقيقة-مع-نص-ديناميكي"><bdi>Sibling Multiplication with Dynamic Text </bdi>(ضرب العناصر الشقيقة مع نص ديناميكي)</h3>
<p>ولّد قائمة غير مرتّبة بعناصر مرقّمة بكتابة: <code>ul&gt;li.item$*5{Item $}</code></p>
<p>هنا يظهر دور ذلك الرمز الغامض_ <em>$</em> _وهو تذكرتك للترقيم التلقائي للأشياء، فمن لديه وقت لكتابة «Item 1» و«Item 2» وهكذا؟</p>
<h3 id="grouping-and-complex-structures-التجميع-والبنى-المعقدة"><bdi>Grouping and Complex Structures </bdi>(التجميع والبنى المعقّدة)</h3>
<p>ابنِ تخطيطًا بعناصر شقيقة مجمّعة:</p>
<pre><code class="language-css"><span class="hljs-selector-tag">div</span>&gt;(<span class="hljs-selector-tag">header</span>&gt;<span class="hljs-selector-tag">nav</span>&gt;<span class="hljs-selector-tag">ul</span>&gt;<span class="hljs-selector-tag">li</span>*<span class="hljs-number">3</span>)+(<span class="hljs-selector-tag">section</span>&gt;<span class="hljs-selector-tag">article</span>*<span class="hljs-number">2</span>)+<span class="hljs-selector-tag">footer</span>
</code></pre>
<p>الآن أنت تتعامل مع مجموعات متعددة في وقت واحد. الأمر أشبه بالأوريغامي في HTML: تطوي وتجمّع وتتوسّع دون أي عناء.</p>
<h3 id="attributes-and-customization-الخصائص-والتخصيص"><bdi>Attributes and Customization </bdi>(الخصائص والتخصيص)</h3>
<p>أنشئ روابط متعددة منسّقة بخصائص:</p>
<pre><code class="language-css"><span class="hljs-selector-tag">ul</span>&gt;<span class="hljs-selector-tag">li</span>*<span class="hljs-number">3</span>&gt;<span class="hljs-selector-tag">a</span><span class="hljs-selector-attr">[href=<span class="hljs-string">&quot;https://example.com&quot;</span>]</span><span class="hljs-selector-attr">[title=<span class="hljs-string">&quot;Visit Example&quot;</span>]</span>{Link $}
</code></pre>
<p>حان وقت إضافة لمسة شخصية إلى وسومك. يمزج هذا التحدي بين الخصائص والمحتوى الديناميكي ليضمن أن HTML لديك ليس وظيفيًا فحسب، بل أنيقًا أيضًا.</p>
<h2 id="challange-time-وقت-التحدي"><bdi>Challange Time </bdi>(وقت التحدي)</h2>
<p>نعم، هذه أبسط قليلًا، لكنك تتدبّر أمرك بنفسك هذه المرة.</p>
<h3 id="basic-paragraph-فقرة-أساسية"><bdi>Basic Paragraph </bdi>(فقرة أساسية)</h3>
<p>أنشئ اختصار Emmet يولّد عنصر <code>&lt;p&gt;</code> بأي نص بديل تختاره.</p>
<h3 id="simple-unordered-list-قائمة-غير-مرتبة-بسيطة"><bdi>Simple Unordered List </bdi>(قائمة غير مرتّبة بسيطة)</h3>
<p>اكتب اختصار Emmet يولّد قائمة غير مرتّبة (<code>&lt;ul&gt;</code>) بثلاثة عناصر قائمة (<code>&lt;li&gt;</code>) يقول كل منها «Item».</p>
<h3 id="image-element-with-attributes-عنصر-صورة-بخصائص"><bdi>Image Element with Attributes </bdi>(عنصر صورة بخصائص)</h3>
<p>ابنِ اختصار Emmet ينتج وسم <code>&lt;img&gt;</code> بخاصية src مضبوطة على «image.jpg» وخاصية alt بقيمة «Placeholder Image».</p>
<h3 id="nested-div-structure-بنية-div-متداخلة"><bdi>Nested Div Structure </bdi>(بنية div متداخلة)</h3>
<p>ابتكر اختصار Emmet ينشئ عنصر <code>&lt;div&gt;</code> أبًا يحتوي على <code>&lt;div&gt;</code> ابنًا.</p>
<h3 id="header-with-navigation-ترويسة-مع-تنقل"><bdi>Header with Navigation </bdi>(ترويسة مع تنقّل)</h3>
<p>صُغ اختصار Emmet يولّد <code>&lt;header&gt;</code> يحتوي على <code>&lt;nav&gt;</code> فيه قائمة غير مرتّبة (<code>&lt;ul&gt;</code>) بعنصرَي قائمة (<code>&lt;li&gt;</code>).</p>
<h2 id="solutions-الحلول"><bdi>Solutions </bdi>(الحلول)</h2>
<p>تجد الحلول <a href="https://stevekinney.com/courses/visual-studio-code/vscode-emmet-solutions">هنا</a>.</p>
`,l={book:t,chapter:e,chapterTitle:i,slug:s,title:a,headings:n,html:d};export{t as book,e as chapter,i as chapterTitle,l as default,n as headings,d as html,s as slug,a as title};
