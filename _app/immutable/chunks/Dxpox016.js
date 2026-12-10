const t="kinney",n="figma",s="Figma للمطوّرين",i="constraints",o="القيود",r=[{depth:2,id:"setting-up-constraints-إعداد-القيود",text:"Setting up constraints (إعداد القيود)"},{depth:2,id:"some-practical-applications-بعض-التطبيقات-العملية",text:"Some practical applications (بعض التطبيقات العملية)"},{depth:2,id:"best-practices-and-other-assorted-tips-أفضل-الممارسات-ونصائح-متنوعة-أخرى",text:"Best practices and other assorted tips (أفضل الممارسات ونصائح متنوّعة أخرى)"}],a=`<p>تتحكّم <strong>constraints (القيود)</strong> في كيفية تصرّف الطبقات داخل إطار عند تغيّر حجم الإطار. فافتراضيًا، تُضبط قيود الطبقة على الأعلى واليسار.</p>
<p><strong>نصيحة احترافية</strong>: لا تظهر constraints <em>إلا</em> عندما يكون الكائن داخل إطار.</p>
<p>في Figma، يمكنك استخدام constraints لضبط كيفية تحجيم العناصر أو إزاحتها أو بقائها في مكانها استنادًا إلى حواف الإطار. وتساعد هذه الميزة المصمّمين على الحفاظ على الحشو والمسافات والمحاذاة نفسها في كل أحجام الشاشات، ما يجعل تجربة المستخدم أفضل.</p>
<p>إذا عدّلنا حجم الإطار إلى اليمين، سترى أن المربّع يبقى في موضعه الأوّلي. لكن يمكننا تغيير هذا السلوك.</p>
<h2 id="setting-up-constraints-إعداد-القيود"><bdi>Setting up constraints </bdi>(إعداد القيود)</h2>
<p>حسنًا، لنفترض أنك تريد إعداد بعض constraints:</p>
<ol>
<li>
<p><strong>حدّد عنصرًا:</strong> انقر على العنصر الذي تريد تطبيق constraints عليه داخل إطارك.</p>
</li>
<li>
<p><strong>افتح لوحة constraints:</strong> في اللوحة الجانبية اليمنى ضمن تبويب <strong>Design</strong>، اعثر على قسم <strong>Constraints</strong>.</p>
</li>
<li>
<p><strong>اضبط constraints:</strong> اختر كيف ينبغي أن يتصرّف عنصرك أفقيًا ورأسيًا. تشمل الخيارات:</p>
<ul>
<li><strong>Top/Left:</strong> يبقى العنصر مثبّتًا على الحافة العلوية أو اليسرى للإطار.</li>
<li><strong>Bottom/Right:</strong> يبقى العنصر مرسوًّا على الحافة السفلية أو اليمنى.</li>
<li><strong>Center:</strong> يبقى العنصر في الوسط عند تغيير حجم الإطار.</li>
<li><strong>Scale:</strong> يتحجّم العنصر بالتناسب مع الإطار.</li>
</ul>
</li>
</ol>
<p><img src="/arabic-cs-library/images/kinney/a47f1edf3ef6fa75.gif" alt="قيود Figma"></p>
<h2 id="some-practical-applications-بعض-التطبيقات-العملية"><bdi>Some practical applications </bdi>(بعض التطبيقات العملية)</h2>
<ul>
<li><strong>تصميم الويب المتجاوب</strong>: constraints لا تُقدّر بثمن في تصميم الويب المتجاوب، إذ تتيح لمكوّنات واجهة المستخدم أن تتكيّف بلطف عند تغيير حجم نافذة المتصفّح. فمثلًا، ضبط التنقّل الجانبي على «Left &amp; Scale» يضمن تمدّده بشكل صحيح، بينما يمكن ضبط منطقة المحتوى الرئيسية على «Scale» لاستغلال المساحة المتاحة بكفاءة.</li>
<li><strong>المكوّنات التكيّفية</strong>: تصميم مكوّنات مثل الأزرار وحقول الإدخال مع constraints يعني أنها تستطيع التكيّف مع تغيّرات المحتوى دون ضبط يدوي. فمثلًا، يمكن ضبط زر بحيث يحافظ على حشو متّسق حول تسميته النصية بضبط النص على «Center» والخلفية على «Scale».</li>
<li><strong>الحفاظ على نسب الأبعاد</strong>: بالنسبة إلى العناصر التي يجب أن تحافظ على نسبة أبعادها (مثل الشعارات والأيقونات)، يضمن تطبيق constraints بشكل مناسب تحجّمها دون تشوّه. وهذا أمر بالغ الأهمية للحفاظ على اتّساق العلامة التجارية عبر الأجهزة.</li>
</ul>
<h2 id="best-practices-and-other-assorted-tips-أفضل-الممارسات-ونصائح-متنوعة-أخرى"><bdi>Best practices and other assorted tips </bdi>(أفضل الممارسات ونصائح متنوّعة أخرى)</h2>
<ul>
<li><strong>تداخل الإطارات:</strong> لإنشاء تصاميم متجاوبة معقّدة، استخدم إطارات متداخلة. وطبّق constraints داخل هذه الإطارات لتحكّم دقيق في كيفية تصرّف كل مكوّن.</li>
<li><strong>النماذج الأوّلية والاختبار:</strong> استخدم ميزات النماذج الأوّلية في Figma لاختبار كيفية تكيّف تصاميمك مع أحجام الشاشات المختلفة. فهذه الملاحظات الفورية أساسية لضبط تصاميمك المتجاوبة بدقة.</li>
<li><strong>استفد من Auto Layout:</strong> يمكن الجمع بين constraints وميزة Auto Layout في Figma أن يزيد من تبسيط تجاوب تصاميمك، خصوصًا لتغيير الحجم رأسيًا وضبط المسافات.</li>
</ul>
`,e={book:t,chapter:n,chapterTitle:s,slug:i,title:o,headings:r,html:a};export{t as book,n as chapter,s as chapterTitle,e as default,r as headings,a as html,i as slug,o as title};
