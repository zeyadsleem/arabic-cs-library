const t="mit-6100l",n="recitations",i="الجلسات التطبيقية",o="index",e="جلسات التمارين — الجلسة الأولى",s=[{depth:2,id:"agenda-جدول-الأعمال",text:"Agenda (جدول الأعمال)"},{depth:2,id:"administrative-matters-problem-sets-مجموعات-المسائل",text:"Administrative matters: problem sets (مجموعات المسائل)"},{depth:2,id:"administrative-matters-finger-exercises-التمارين-القصيرة",text:"Administrative matters: finger exercises (التمارين القصيرة)"},{depth:2,id:"administrative-matters-checkoffs-مناقشات-الكود",text:"Administrative matters: checkoffs (مناقشات الكود)"},{depth:2,id:"introduction-to-python-مقدمة-إلى-بايثون",text:"Introduction to Python (مقدمة إلى بايثون)"},{depth:2,id:"lecture-1-recap-introduction-to-python-and-basic-programming-concepts-مراجعة-المحاضرة-1",text:"Lecture 1 recap: introduction to Python and basic programming concepts (مراجعة المحاضرة 1)"},{depth:3,id:"python-programs-برامج-بايثون",text:"Python programs (برامج بايثون)"},{depth:3,id:"objects-الكائنات",text:"Objects (الكائنات)"},{depth:3,id:"operations-amp-expressions-العمليات-والتعبيرات",text:"Operations &amp; Expressions (العمليات والتعبيرات)"},{depth:2,id:"example-code-مثال-كود",text:"Example Code (مثال كود)"},{depth:2,id:"source-attribution-and-licence-المصدر-والنسب-والترخيص",text:"Source, attribution and licence (المصدر والنَّسب والترخيص)"}],r=`<div class="exercises"><h1><bdi><strong>Recitations </bdi>(جلسات التمارين)</strong></h1>
<p><strong>ملاحظة المترجم:</strong> جلسات المراجعة والتمارين اختيارية في الجدول الرسمي. هذا الملف يترجم جميع محتويات شرائح الجلسة الأولى؛ الجلسات 2–10 لها حزم رسمية تتضمن أوراق مسائل وحلولًا وملخصات. عنوان «ملخص» في تلك الحزم اسم لوثيقة أصلية، وليس اختصارًا من المترجم.</p>
<h1><bdi><strong>Recitation 1 </bdi>(الجلسة 1)</strong></h1>
<p>عنوان الشريحة الأصلية: <code>6.S061: Recitation 1</code>.</p>
<p>8 سبتمبر 2022.</p>
<h2 id="agenda-جدول-الأعمال"><bdi><strong>Agenda </bdi>(جدول الأعمال)</strong></h2>
<ul>
<li><strong>Administrative Items (الأمور الإدارية)</strong>.</li>
<li><strong>Lecture Recap (مراجعة المحاضرة)</strong>: المحاضرة 1 — مقدمة إلى المعرفة المتعلقة ببايثون والمفاهيم الأساسية.</li>
</ul>
<h2 id="administrative-matters-problem-sets-مجموعات-المسائل"><bdi><strong>Administrative matters: problem sets </bdi>(مجموعات المسائل)</strong></h2>
<ul>
<li><strong>Collaboration (التعاون)</strong>: لا تنتحل عمل غيرك. اكتب كودك بنفسك.
<ul>
<li>تُقارن جميع التسليمات بعضها ببعض، وتُقارن أيضًا بتسليمات الأعوام السابقة.</li>
</ul>
</li>
<li>التسليم المرحلي <strong>Halfway Hand-in (في المنتصف)</strong>: سلّم بعض الكود قبل الموعد النهائي.</li>
<li>تتم المناقشات <strong>Checkoffs (الشفوية للكود)</strong> أثناء <strong>Office Hours (الساعات المكتبية)</strong>، ويكون موعدها النهائي عادة بعد أسبوع من موعد تسليم مجموعة المسائل.</li>
<li>سياسة <strong>Late Day Policy (أيام التأخير)</strong>:
<ul>
<li>إجمالي الرصيد 3 أيام تأخير.</li>
<li>يوم تأخير واحد = تمديد 24 ساعة.</li>
<li>أيام التأخير وحدات كاملة؛ لا توجد أنصاف أيام.</li>
<li>تنطبق على مجموعات المسائل فقط.</li>
</ul>
</li>
<li>يُستخدم آخر تسليم لمجموعة المسائل في التقييم وحساب أيام التأخير.</li>
<li>سلّم على موقع المقرر.</li>
</ul>
<h2 id="administrative-matters-finger-exercises-التمارين-القصيرة"><bdi><strong>Administrative matters: finger exercises </bdi>(التمارين القصيرة)</strong></h2>
<ul>
<li>رابطها على موقع المقرر.</li>
<li>موعد تسليمها قبل كل محاضرة.</li>
<li>هي مسائل كثيرة، صغيرة وسريعة؛ لذلك لن يكون لدرجة ضعيفة واحدة تأثير كبير.</li>
</ul>
<h2 id="administrative-matters-checkoffs-مناقشات-الكود"><bdi><strong>Administrative matters: checkoffs </bdi>(مناقشات الكود)</strong></h2>
<ul>
<li>ابتداء من PS1، تحتاج إلى مناقشة لكل مجموعة مسائل؛ وتساوي عادة 30% من إجمالي درجة المجموعة.</li>
<li>راجع كودك مع مساعد تدريس (TA) أو مساعد تعلم (LA)، وأجب عن بعض الأسئلة البسيطة عن مجموعة المسائل. تعتمد الدرجة على أسلوب كتابة الكود وعلى فهمك لكود المجموعة.</li>
<li>تحقق بعناية من موعد المناقشة النهائي لكل مجموعة.</li>
<li>لا يمكن استخدام أيام التأخير للمناقشات.</li>
<li>يطول طابور الانتظار قرب الموعد النهائي، فأنجزها مبكرًا!</li>
</ul>
<h2 id="introduction-to-python-مقدمة-إلى-بايثون"><bdi><strong>Introduction to Python </bdi>(مقدمة إلى بايثون)</strong></h2>
<ul>
<li><strong>Anaconda</strong> <strong>Python distribution</strong> (توزيعة لبايثون)، تحتوي على بايثون ومجموعة حزم بايثون ومحرر أكواد، Spyder، ومفسر/صدفة تفاعلية، IPython.</li>
<li>اسم Spyder اختصار لـ Scientific Python Development Environment، أي «بيئة تطوير بايثون العلمية».
<ul>
<li>مكان لتحرير الكود وتشغيله وتصحيح أخطائه.</li>
</ul>
</li>
<li>نشجع استخدام بيئة التطوير هذه في المقرر.</li>
<li>تأكد من تشغيل كودك قبل تسليمه.</li>
</ul>
<h2 id="lecture-1-recap-introduction-to-python-and-basic-programming-concepts-مراجعة-المحاضرة-1"><bdi><strong>Lecture 1 recap: introduction to Python and basic programming concepts </bdi>(مراجعة المحاضرة 1)</strong></h2>
<h3 id="python-programs-برامج-بايثون"><bdi><strong>Python programs</strong> </bdi>(برامج بايثون)</h3>
<ul>
<li>مجموعة تعليمات تخبر الحاسوب بالضبط بما عليه فعله.</li>
<li>يمكن تشغيلها من <strong>script (ملف برنامج)</strong>، مثل <code>script1.py</code>، أو مباشرة من <strong>console (نافذة الأوامر)</strong>.</li>
<li>يُنفّذ كل سطر كود بالترتيب الذي كُتب به.</li>
<li>من الممارسات الجيدة كتابة كود مرتب وتعليقات.</li>
</ul>
<h3 id="objects-الكائنات"><bdi><strong>Objects </bdi>(الكائنات)</strong></h3>
<ul>
<li>تعالج البرامج كائنات بيانات.</li>
<li>عادة تعرّف كائنًا باستخدام اسم متغير، مثل <code>my_name = &quot;Nicole&quot;</code>.</li>
<li>لكل <strong>type (كائن نوع)</strong>، مثل سلسلة نصية، قائمة، عدد صحيح، عدد ذي فاصلة عائمة، قيمة منطقية، وغيرها.</li>
<li><strong>Scalar Objects (الكائنات المفردة)</strong> لا يمكن تقسيمها إلى أجزاء.</li>
<li>الكائنات <strong>Non-scalar Objects (غير المفردة)</strong> لها بنية داخلية يمكن فحصها.</li>
<li>يحدد النوع ما يمكنك فعله بالكائن.</li>
</ul>
<h3 id="operations-amp-expressions-العمليات-والتعبيرات"><bdi><strong>Operations &amp; Expressions </bdi>(العمليات والتعبيرات)</strong></h3>
<ul>
<li>تُجرى العمليات على الكائنات؛ ويتحكم نوع الكائن في العمليات المسموح بها.</li>
<li>تتكون التعبيرات من مزيج من العمليات والكائنات.</li>
<li>كثيرًا ما تُقيَّم التعبيرات الطويلة والمعقدة إلى قيمة واحدة.</li>
</ul>
<h2 id="example-code-مثال-كود"><bdi><strong>Example Code </bdi>(مثال كود)</strong></h2>
<p><strong>ملاحظة المترجم:</strong> الشريحة الأصلية تحمل هذا العنوان فقط، دون كود منشور فيها. لم يُضف مثال مُختلق مكانها.</p>
<h2 id="source-attribution-and-licence-المصدر-والنسب-والترخيص"><bdi><strong>Source, attribution and licence </bdi>(المصدر والنَّسب والترخيص)</strong></h2>
<p>المصدر: <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/mit6_100l_f22_rec01_pdf/">شرائح الجلسة 1 الرسمية</a>، <code>extracted/mit6_100l_f22_rec01.layout.txt</code>. الترجمة عربية، والملاحظات الموسومة باسم المترجم إضافات توضيحية. احتُفظ برقم المقرر والتاريخ المطبوعين في الشرائح دون تصحيحهما ضمنيًا.</p>
<p>النَّسب: <strong>Ana Bell. 6.100L Introduction to CS and Programming using Python, Fall 2022. Massachusetts Institute of Technology: MIT OpenCourseWare.</strong> <a href="https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/">المقرر الأصلي</a>. المواد المملوكة لـ MIT وهذه الترجمة بموجب <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>: النَّسب، غير تجاري، المشاركة بالمثل. ترجمة غير رسمية، دون اعتماد من MIT. <a href="https://ocw.mit.edu/pages/privacy-and-terms-of-use/">شروط الاستخدام</a>.</p>
</div>`,l={book:t,chapter:n,chapterTitle:i,slug:o,title:e,headings:s,html:r};export{t as book,n as chapter,i as chapterTitle,l as default,s as headings,r as html,o as slug,e as title};
