const t="kinney",n="figma",e="Figma للمطوّرين",s="styles",i="الأنماط",l=[{depth:2,id:"text-styles-and-color-styles-أنماط-النص-وأنماط-الألوان",text:"Text Styles and Color Styles (أنماط النص وأنماط الألوان)"},{depth:2,id:"naming-conventions-اصطلاحات-التسمية",text:"Naming Conventions (اصطلاحات التسمية)"},{depth:2,id:"creating-styles-at-scale-إنشاء-الأنماط-على-نطاق-واسع",text:"Creating Styles at Scale (إنشاء الأنماط على نطاق واسع)"},{depth:2,id:"generating-css-from-styles-توليد-css-من-الأنماط",text:"Generating CSS from Styles (توليد CSS من الأنماط)"},{depth:2,id:"batch-renaming-إعادة-التسمية-بالجملة",text:"Batch Renaming (إعادة التسمية بالجملة)"}],a=`<blockquote>
<p><strong><strong>styles (الأنماط)</strong> والمتغيّرات</strong></p>
<p>أدخل Figma ميزة جديدة — لا تزال في المرحلة التجريبية (beta) — تُسمّى <a href="https://stevekinney.com/courses/figma/variables">المتغيّرات</a>. وهناك قدر من التداخل بين الميزتين. ومع ذلك، لا تُغني <strong>المتغيّرات</strong> عن styles — ولا يمكنها ذلك — في الوقت الحالي. ويمكنك قراءة المزيد عن الفروق في <a href="https://stevekinney.com/courses/figma/styles-vs-variables">الأنماط مقابل المتغيّرات</a>.</p>
</blockquote>
<p>تتيح لك styles المشتركة تخزين معلومات عن اللون وخصائص النص والظلال أو التخطيطات في أنماط قابلة لإعادة الاستخدام. وهذا رائع لأنك إن حدّثت ذلك style، فسيُحدَّث تلقائيًا كل شيء يشير إليه.</p>
<p>يمكنك إنشاء أنماط مشتركة لأي ممّا يلي:</p>
<ul>
<li>الألوان</li>
<li>النص</li>
<li>التأثيرات (مثل الظلال والتمويهات)</li>
<li><a href="https://stevekinney.com/courses/figma/layout-grids">شبكات التخطيط</a></li>
</ul>
<h2 id="text-styles-and-color-styles-أنماط-النص-وأنماط-الألوان"><bdi>Text Styles and Color Styles </bdi>(أنماط النص وأنماط الألوان)</h2>
<p>من الأمور التي ينبغي ملاحظتها هنا أن <strong>text styles (أنماط النص)</strong> وأنماط الألوان منفصلة. والقصد من ذلك أن يُسهّل حياتك.</p>
<p>لا تحتاج إلى إنشاء ثلاثة أنماط لنص أحمر: واحد بمحاذاة لليمين وواحد بمحاذاة الوسط وواحد بمحاذاة اليسار. يمكنك إنشاء نمط اللون ونمط المحاذاة ثم تطبيقهما معًا بشكل منفصل على الطبقة المعنية.</p>
<h2 id="naming-conventions-اصطلاحات-التسمية"><bdi>Naming Conventions </bdi>(اصطلاحات التسمية)</h2>
<p>ستساعدك طريقة تسمية أنماطك مع تقدّم تصميمك حتمًا نحو التعقيد. ويمكنك استخدام الشرطة المائلة في اسم ملفك لإنشاء بنية شبيهة بالمجلدات لمكوّناتك بعفوية.</p>
<p>وباستخدام الشرطة المائلة في أسماء أنماطك، يمكنك تجميع ألوانك حسب السمة أو الدرجة اللونية، أو تجميع text styles حسب الحجم أو حالة الاستخدام. وقد تجمّع أنماط شبكاتك حسب منفذ العرض (viewport) للجهاز الذي وُجدت من أجله.</p>
<h2 id="creating-styles-at-scale-إنشاء-الأنماط-على-نطاق-واسع"><bdi>Creating Styles at Scale </bdi>(إنشاء الأنماط على نطاق واسع)</h2>
<ul>
<li>لننشئ نمطًا بناءً على أحد الألوان.</li>
<li>هذا أمر ممل، فلننشئها فعليًا بالجملة بإعادة تسمية عيّنات الألوان الصغيرة هذه إلى ما نريد أن تُسمّى به styles.</li>
<li>سنستخدم إضافة (plugin) تُسمّى <a href="https://www.figma.com/community/plugin/820660579767995949/Styler">Styler</a> لإنشاء styles.</li>
</ul>
<h2 id="generating-css-from-styles-توليد-css-من-الأنماط"><bdi>Generating CSS from Styles </bdi>(توليد CSS من الأنماط)</h2>
<p>إن كنت ستبذل كل هذا الجهد لإنشاء أنماط في Figma، فمن الجيد أن تستطيع تصدير بعض الأفكار الأساسية لتلك styles في صورة متغيّرات CSS أو SCSS لاستخدامها في شيفرتك. وتبيّن أنك تستطيع ذلك بإضافة تُسمّى <a href="https://www.figma.com/community/plugin/742750636238601912/CSSGen">CSSGen</a>.</p>
<h2 id="batch-renaming-إعادة-التسمية-بالجملة"><bdi>Batch Renaming </bdi>(إعادة التسمية بالجملة)</h2>
<p>قال Larry Wall، مبتكر لغة البرمجة Perl، قولته الشهيرة إن الفضائل العظيمة الثلاث للمبرمج هي الكسل وعدم الصبر والغطرسة. وتكريمًا له، لنتحدث عن طريقة لإعادة تسمية الطبقات بالجملة. وسيساعدنا هذا عندما نبدأ في إنشاء أنماط بناءً على الطبقات.</p>
<ul>
<li>حدّد صفًا من طبقات الألوان.</li>
<li>استخدم لوحة Quick Action وابحث عن Rename أو اضغط <code>Command/Control-R</code>.</li>
<li>أعد تسميتها جميعًا باستخدام Gray / n حيث n متغيّر يمثّل رقمًا يتزايد).</li>
</ul>
`,o={book:t,chapter:n,chapterTitle:e,slug:s,title:i,headings:l,html:a};export{t as book,n as chapter,e as chapterTitle,o as default,l as headings,a as html,s as slug,i as title};
