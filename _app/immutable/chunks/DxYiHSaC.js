const a="kinney",e="figma",i="Figma للمطوّرين",n="variables",s="المتغيّرات",r=[{depth:2,id:"setting-up-variables-إعداد-المتغيرات",text:"Setting Up Variables (إعداد المتغيّرات)"},{depth:3,id:"scoping-your-variable-to-particular-properties-حصر-نطاق-متغيرك-على-خصائص-معينة",text:"Scoping Your Variable to Particular Properties (حصر نطاق متغيّرك على خصائص معيّنة)"},{depth:2,id:"grouping-variables-تجميع-المتغيرات",text:"Grouping Variables (تجميع المتغيّرات)"},{depth:2,id:"what-are-the-difference-between-styles-and-variables-ما-الفرق-بين-الأنماط-والمتغيرات",text:"What Are the Difference between Styles and Variables? (ما الفرق بين الأنماط والمتغيّرات؟)"},{depth:2,id:"modes-and-theming-الأوضاع-والسمات",text:"Modes and Theming (الأوضاع والسمات)"},{depth:3,id:"dark-mode-الوضع-الداكن",text:"Dark Mode (الوضع الداكن)"},{depth:2,id:"boolean-variables-المتغيرات-المنطقية",text:"Boolean Variables (المتغيّرات المنطقية)"},{depth:2,id:"variables-modes-and-inheritance-المتغيرات-والأوضاع-والوراثة",text:"Variables, Modes, and Inheritance (المتغيّرات والأوضاع والوراثة)"},{depth:2,id:"aliasing-variables-إنشاء-مراجع-بديلة-للمتغيرات",text:"Aliasing Variables (إنشاء مراجع بديلة للمتغيّرات)"},{depth:2,id:"some-limitations-بعض-القيود",text:"Some Limitations (بعض القيود)"},{depth:2,id:"importing-and-exporting-variables-استيراد-المتغيرات-وتصديرها",text:"Importing and Exporting Variables (استيراد المتغيّرات وتصديرها)"}],t=`<p>تمامًا كما في JavaScript، تعمل <strong>variables (المتغيّرات)</strong> (variables) في Figma كعناصر نائبة تخزّن قيمًا محدّدة وقابلة لإعادة الاستخدام. ويمكن أن تكون هذه القيم أي شيء من شيفرات الألوان وأحجام الخطوط وقياسات التباعد إلى سلاسل النص. وبمجرد تعريفها، يمكن تطبيق هذه variables على خصائص عناصر تصميم مختلفة داخل ملفات Figma لديك.</p>
<blockquote>
<p><strong>حالة الإصدار</strong></p>
<p>حتى وقت كتابة هذا النص، ما تزال variables في المرحلة التجريبية (beta). فـ variables ليست متاحة لكل شيء بعد. لكن قائمة الأشياء التي تدعم variables مرشّحة للزيادة مع الوقت.</p>
<p>وهناك أيضًا بعض التداخل مع <a href="https://stevekinney.com/courses/figma/styles">الأنماط</a>، ويمكنك قراءة المزيد عن الفروق <a href="https://stevekinney.com/courses/figma/styles-vs-variables">هنا</a>.</p>
</blockquote>
<ul>
<li>variables محلية بالنسبة إلى الملف الذي تعمل فيه حاليًا.</li>
<li>يمكنك نشر متغيّراتك كـ <a href="https://stevekinney.com/courses/figma/libraries">مكتبة</a> كما تنشر المكوّنات.</li>
<li>يمكن أن يكون لديك مجموعة واحدة أو أكثر من مجموعات variables.</li>
<li>يمكنك تنظيم متغيّراتك في مجموعات.</li>
</ul>
<h2 id="setting-up-variables-إعداد-المتغيرات"><bdi>Setting Up Variables </bdi>(إعداد المتغيّرات)</h2>
<p>إنشاء variables في Figma أمر مباشر. تُعرّف متغيّرًا وتُسنِد إليه قيمة، مثل شيفرة HEX للون أو قيمة رقمية للتباعد. ثم تصبح هذه variables متاحة لتُطبَّق على أي خاصية ذات صلة في تصميمك، مثل لون التعبئة (fill color) أو الحشو (padding).</p>
<p>يمكنك إنشاء متغيّر ورؤية جدول بكل متغيّراتك المحلية بالنقر على لوحة الرسم (Canvas) ثم اختيار <strong>Local Variables</strong> من لوحة <strong>Design</strong>.</p>
<p><img src="/arabic-cs-library/images/kinney/759df059eaf60b38.webp" alt="إنشاء متغيّر جديد"></p>
<p>يجب أن تكون متغيّراتك من أحد الأنواع التالية من القيم:</p>
<ul>
<li>الألوان</li>
<li>الأرقام</li>
<li>السلاسل النصية</li>
<li>القيم المنطقية (Boolean)</li>
</ul>
<blockquote>
<p><strong>المزيد من أنواع variables قادمة قريبًا</strong></p>
<p>وفقًا لـ Figma، فإن الدعم للتدرّجات (gradients) والصور والطباعة هو <a href="https://help.figma.com/hc/en-us/articles/4406787442711-Figma-beta-features#Coming_soon">قادم قريبًا</a>.</p>
</blockquote>
<p><img src="/arabic-cs-library/images/kinney/12b9c1be7610ce65.webp" alt="أنواع متغيّرات Figma"></p>
<p>بمجرد إنشائه، سيصبح متغيّرك متاحًا في جدول لتعدّله حسب الحاجة.</p>
<p><img src="/arabic-cs-library/images/kinney/915ff5e5f0720d2d.webp" alt="جدول متغيّرات Figma"></p>
<p>الآن، وبالنسبة إلى القيم التي تقبل نوع variable الذي تستخدمه، يمكنك أن تختار استخدام متغيّرك الجديد بدلًا من قيمة مكتوبة مباشرة (hard-coded).</p>
<p><img src="/arabic-cs-library/images/kinney/e18dfa711f15eddf.webp" alt="استخدام متغيّر Figma"></p>
<p>الآن، عندما تعدّل ذلك variable، سيتحدّث كل شيء يشير إليه تبعًا لذلك.</p>
<p><img src="/arabic-cs-library/images/kinney/9a8d54b318f1e603.gif" alt="تحديث متغيّر في Figma"></p>
<blockquote>
<p><strong>تكرار variables</strong></p>
<p>ستُنشئ <strong>Shift+Return</strong> متغيّرًا جديدًا بالخصائص نفسها.</p>
</blockquote>
<h3 id="scoping-your-variable-to-particular-properties-حصر-نطاق-متغيرك-على-خصائص-معينة"><bdi>Scoping Your Variable to Particular Properties </bdi>(حصر نطاق متغيّرك على خصائص معيّنة)</h3>
<p>إذا لم تكن تريد أن يكون متغيّرك متاحًا لخصائص معيّنة فحسب — أو كنت تريد ورقة مرجعية سريعة لمعرفة الخصائص التي تدعمها متغيّراتك، فيمكنك الاطّلاع على حصر النطاق (scoping) للمتغيّر.</p>
<p><img src="/arabic-cs-library/images/kinney/d885814d4e9d8bad.webp" alt="حصر نطاق المتغيّر"></p>
<p>يمكنك أيضًا تعديل اسم variable في <a href="https://stevekinney.com/courses/figma/dev-mode">Dev Mode</a>.</p>
<p><img src="/arabic-cs-library/images/kinney/64696760459594a5.webp" alt="تعديل اسم متغيّر Figma"></p>
<p>لنفترض أنك استخدمت شيئًا كاللقطة أعلاه، فسيبدو ناتج CSS في Dev Mode الآن على نحو ما يلي.</p>
<pre><code class="language-css"><span class="hljs-attribute">border-radius</span>: <span class="hljs-built_in">var</span>(--rounded);
<span class="hljs-attribute">border</span>: <span class="hljs-number">1px</span> solid <span class="hljs-number">#000</span>;
<span class="hljs-attribute">background</span>: <span class="hljs-number">#fff</span>;
</code></pre>
<p>والأفضل من ذلك أنك تستطيع الآن استخدام إضافة (plugin) — مثل <a href="https://www.figma.com/community/plugin/1271829798610738782">مولّد متغيّرات CSS</a> هذا على سبيل المثال — لإنشاء قائمة بكل متغيّرات CSS المستخدمة في التصميم. ويبدو ناتج الإضافة هكذا:</p>
<pre><code class="language-css"><span class="hljs-selector-pseudo">:root</span> {
  <span class="hljs-attr">--rounded</span>: <span class="hljs-number">16px</span>;
  <span class="hljs-attr">--rounded-rem</span>: <span class="hljs-number">3.125rem</span>;
}
</code></pre>
<blockquote>
<p><strong>تحرير variables دفعة واحدة</strong></p>
<p>يمكنك تغيير خصائص عدة متغيّرات بتحديدها والنقر بالزر الأيمن.</p>
</blockquote>
<h2 id="grouping-variables-تجميع-المتغيرات"><bdi>Grouping Variables </bdi>(تجميع المتغيّرات)</h2>
<p>من الممكن <em>فعلًا</em> وضع variables في مجموعات. ما عليك سوى تحديد بعض متغيّراتك والنقر بالزر الأيمن على التحديد.</p>
<p><img src="/arabic-cs-library/images/kinney/487c0c5d83149e20.webp" alt="انقر بالزر الأيمن على متغيّراتك لإنشاء مجموعة جديدة"></p>
<p>والآن ستصبح متغيّراتك مجموعة صغيرة مرتّبة.</p>
<p><img src="/arabic-cs-library/images/kinney/01e9294eab72b089.webp" alt="مجموعات المتغيّرات في Figma"></p>
<blockquote>
<p><strong>تسمية الأشياء أمر صعب</strong></p>
<p>في فريقي، عانينا كثيرًا في اختيار أسماء متغيّراتنا. ووجود الأنماط الفاتحة والداكنة يضيف بالتأكيد قدرًا كبيرًا من التعقيد الإضافي. فمثلًا، يصعب تسمية متغيّر لون بـ <code>red-light</code> إذا كان في الواقع <em>أغمق</em> عند <strong>dark mode (الوضع الداكن)</strong>. لا أكره اصطلاحات التسمية التي <a href="https://paste.twilio.design/tokens/list">يستخدمها Twilio لرموز التصميم في نظام تصميمهم Paste</a>.</p>
</blockquote>
<h2 id="what-are-the-difference-between-styles-and-variables-ما-الفرق-بين-الأنماط-والمتغيرات"><bdi>What Are the Difference between Styles and Variables? </bdi>(ما الفرق بين الأنماط والمتغيّرات؟)</h2>
<p>في الماضي — أي قبل إدخال variables — كان من الشائع استخدام <a href="https://stevekinney.com/courses/figma/styles">الأنماط</a> لمشاركة الألوان — وخصائص أخرى — بين العناصر. فكيف تختلف variables عن الأنماط، وأيّهما ينبغي أن تستخدم ومتى؟</p>
<p>فكّر في variables كوحدة واحدة أو عنصر أولي (primitive)، بينما يمكن أن يكون النمط مركّبًا من ألوان متعددة أو حتى صور. ويمكن أن يتكوّن النمط من عدة متغيّرات.</p>
<p>وأبرز نقطة هي أن variables تسهّل إنشاء <strong>theming (السمات)</strong> (theming). وسنتحدّث عن ذلك أكثر أدناه.</p>
<h2 id="modes-and-theming-الأوضاع-والسمات"><bdi>Modes and Theming </bdi>(الأوضاع والسمات)</h2>
<p>يمكن تقسيم قيم متغيّر معيّن إلى وضع واحد أو أكثر. وأكثر حالات الاستخدام شيوعًا هي الوضعان الفاتح والداكن، لكن يمكن استخدام هذه <strong>modes (الأوضاع)</strong> لأي عدد من theming المختلفة. ويمكنك أيضًا إنشاء وضع «مريح» ووضع «مضغوط» كما في Gmail.</p>
<p><img src="/arabic-cs-library/images/kinney/1a1e559e63105840.webp" alt="سمات التباعد كما تظهر في Gmail"></p>
<h3 id="dark-mode-الوضع-الداكن"><bdi>Dark Mode </bdi>(الوضع الداكن)</h3>
<p>لكن أكثر حالة شيوعًا قد نصادفها هي إضافة القدرة على سَمة مكوّن (theming) — وبشكل أدق تهيئته ليدعم وضعًا فاتحًا ووضعًا داكنًا. ويمكنك فعل ذلك بإعداد وضعين مختلفين لمتغيّرات الألوان لديك. وبمجرد إعداد ذلك، يمكنك التبديل بسهولة بين الوضعين في لوحة Layers في الشريط الجانبي الأيمن.</p>
<p><img src="/arabic-cs-library/images/kinney/9947b73dce3bf7ea.gif" alt="التبديل بين الوضعين الفاتح والداكن"></p>
<p>والرائع حقًا في هذا أن كل الكائنات المتداخلة سترث وضع العنصر الأب — إلا إذا تجاوزته عن قصد.</p>
<p><img src="/arabic-cs-library/images/kinney/4d9d9843f90ad6a1.gif" alt="وراثة المتغيّرات"></p>
<h2 id="boolean-variables-المتغيرات-المنطقية"><bdi>Boolean Variables </bdi>(المتغيّرات المنطقية)</h2>
<p>variables المنطقية مفيدة عندما تريد إظهار شيء أو إخفاءه. لنبدأ بإنشاء متغيّر منطقي. ثم يمكننا استخدام modes المرتبطة بهذا variable المنطقي بحسب mode الذي نحن فيه.</p>
<h2 id="variables-modes-and-inheritance-المتغيرات-والأوضاع-والوراثة"><bdi>Variables, Modes, and Inheritance </bdi>(المتغيّرات والأوضاع والوراثة)</h2>
<p>تُورَث modes من العنصر الأب. أما المكوّنات المضبوطة على <code>auto</code> فترث mode الذي تكون عليه طبقة العنصر الأب.</p>
<h2 id="aliasing-variables-إنشاء-مراجع-بديلة-للمتغيرات"><bdi>Aliasing Variables </bdi>(إنشاء مراجع بديلة للمتغيّرات)</h2>
<p>يمكنك أيضًا جعل متغيّرات تشير إلى متغيّرات أخرى. وهذا مفيد في الغالب عندما تريد أن يكون لديك نطاق واسع من القيم الأولية (primitive) ثم بضعة متغيّرات دلالية (semantic) مبنية على تلك القيم الأولية.</p>
<p><img src="/arabic-cs-library/images/kinney/01026f347e6b0ee6.webp" alt="إعداد اسم بديل لمتغيّر"></p>
<p>بمجرد إعداد الاستعارة، سترى مؤشرًا بصريًا واضحًا للرابط في الواجهة. وما زال بإمكانك ضبط كل الإعدادات المتعلقة بأماكن استخدام variable وكذلك المخرجات كما تظهر في Dev Mode.</p>
<p><img src="/arabic-cs-library/images/kinney/b210d2a6c4114dc9.webp" alt="الاستعارة في متغيّرات Figma"></p>
<h2 id="some-limitations-بعض-القيود"><bdi>Some Limitations </bdi>(بعض القيود)</h2>
<p>إليك بعض القيود التي لاحظتها أثناء استخدام variables في Figma. وكما ذكرت أعلاه، ما تزال variables في المرحلة التجريبية، لذا ستتقادم هذه القائمة <em>على أمل</em> أن يصبح ذلك في وقت ما.</p>
<ul>
<li>لا يمكنك استخدام التعابير الرياضية سواء مع variables أو عند تعريفها. فمثلًا يمكنك كتابة «300-32» في مربع العرض، وسيحسبها Figma لتصل إلى 268، لكن لا يمكنك — على سبيل المثال — إدخال «300 - <code>spacing-4</code> * 2» أو إنشاء مجموعة متغيّرات تأخذ قيمة REM أساسية وتضربها عند تعريف متغيّر جديد. وهناك <a href="https://forum.figma.com/t/using-expression-as-a-variables-value/45743">نقاش مفتوح</a> أو <a href="https://forum.figma.com/t/using-expression-as-a-variables-value/45743">اثنان</a> يطالبان بهذه الميزة.</li>
</ul>
<h2 id="importing-and-exporting-variables-استيراد-المتغيرات-وتصديرها"><bdi>Importing and Exporting Variables </bdi>(استيراد المتغيّرات وتصديرها)</h2>
<p>لا يدعم Figma استيراد variables أو تصديرها جاهزًا، لكن هناك إضافة يمكنك استخدامها تُسمّى <a href="https://www.figma.com/community/plugin/1256972111705530093/export-import-variables">Export/Import Variables</a>.</p>
<blockquote>
<p><strong>قد تختار استخدام هذا مع <a href="https://www.figma.com/@honzatmn">ملف المُؤلِّف</a> <a href="https://www.figma.com/community/file/1255212493834031845">Tailwind CSS Variables</a> التصميمي.</strong></p>
</blockquote>
`,p={book:a,chapter:e,chapterTitle:i,slug:n,title:s,headings:r,html:t};export{a as book,e as chapter,i as chapterTitle,p as default,r as headings,t as html,n as slug,s as title};
