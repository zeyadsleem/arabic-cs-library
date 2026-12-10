const n="kinney",a="figma",i="Figma للمطوّرين",t="variants",e="الأنماط البديلة (Variants)",r=[{depth:2,id:"what-are-variants-ما-هي-الأنماط-البديلة",text:"What Are Variants? (ما هي الأنماط البديلة؟)"},{depth:2,id:"creating-and-using-variants-إنشاء-الأنماط-البديلة-واستخدامها",text:"Creating and Using Variants (إنشاء الأنماط البديلة واستخدامها)"},{depth:3,id:"adding-a-variant-to-a-component-إضافة-نمط-بديل-إلى-مكون",text:"Adding a Variant to a Component (إضافة نمط بديل إلى مكوّن)"},{depth:3,id:"creating-variants-for-existing-components-إنشاء-أنماط-بديلة-لمكونات-موجودة",text:"Creating Variants for Existing Components (إنشاء أنماط بديلة لمكوّنات موجودة)"},{depth:2,id:"swapping-variants-with-the-instance-swap-component-property-تبديل-الأنماط-البديلة-بخاصية-تبديل-النسخة-في-المكون",text:"Swapping Variants with the Instance Swap Component Property (تبديل الأنماط البديلة بخاصية تبديل النسخة في المكوّن)"},{depth:3,id:"conditional-nested-variants-الأنماط-البديلة-المتداخلة-الشرطية",text:"Conditional Nested Variants (الأنماط البديلة المتداخلة الشرطية)"}],s=`<p><img src="/arabic-cs-library/images/kinney/ae03dc996bfe4806.webp" alt="Loki وأنماطه البديلة"></p>
<p>نعلم جميعًا أنه لا يوجد عادةً زر <em>واحد</em> فقط. فالأزرار تأتي بأشكال وأحجام كثيرة.</p>
<p><strong>باختصار</strong>: <strong>variant (النمط البديل)</strong> (variant) ليس إلا نسخة مختلفة من مكوّن. ويمكن أن يكون لديك <strong>طقم مكوّنات (component set)</strong> يتكوّن من عدة أنماط بديلة.</p>
<p>variants في Figma مفيدة جدًا للتعامل مع إصدارات مختلفة من <strong>components (المكوّنات)</strong>. فهي تجمع الاختلافات معًا، ما يسهّل اختيار النمط الصحيح.</p>
<p>وهي <em>مفيدة بشكل خاص</em> عند <a href="https://stevekinney.com/courses/figma/prototyping">النمذجة الأولية (prototyping)</a>. لكننا سنتحدّث عن ذلك أكثر بعد قليل.</p>
<blockquote>
<p><strong>variants مقابل تبديل النسخ</strong></p>
<p>لا يدعم Figma variants فحسب، بل يدعم أيضًا فكرة تسهيل استبدال مكوّن بآخر — مشابه — له. وقد يكون تحديد متى تستخدم كل مقاربة دقيقًا بعض الشيء. لكننا سنتناول ذلك بعد قليل.</p>
</blockquote>
<h2 id="what-are-variants-ما-هي-الأنماط-البديلة"><bdi>What Are Variants? </bdi>(ما هي الأنماط البديلة؟)</h2>
<p>لا تريد أن يكون لديك مليون نسخة من مكوّن الزر. بل تريد زرًا واحدًا (أو نحو ذلك من الأزرار) والقدرة على التبديل بين أنماطه البديلة — أمم — المختلفة.</p>
<p>تقلّل variants الفوضى بجمع components المترابطة معًا. وهي تبسّط عملية تطبيق تغييرات متسقة وتسهّل التجربة بحالات أو أنماط components المختلفة.</p>
<ol>
<li><strong>تنظيم أبسط:</strong> بدمج components المترابطة، تقلّل variants الفوضى في لوحة Assets لديك، ما يسهّل الوصول إليها ويجعله أسرع.</li>
<li><strong>تكرارات فعّالة:</strong> تتيح variants اختبار حالات أو أنماط components المختلفة بسرعة داخل تصميماتك، ما يعزّز عملية تكرار أكثر ديناميكية وسلاسة.</li>
<li><strong>اتساق عبر التصميمات:</strong> تساعد variants على الحفاظ على لغة تصميم متماسكة في مشروعك بضمان استخدام متسق لإصدارات components المختلفة.</li>
<li><strong>تعاون معزّز:</strong> بالنسبة إلى الفرق، تقدّم variants خيارات واضحة ومنظّمة لحالات أو أنماط components المختلفة، ما يحسّن قابلية استخدام أنظمة التصميم.</li>
</ol>
<h2 id="creating-and-using-variants-إنشاء-الأنماط-البديلة-واستخدامها"><bdi>Creating and Using Variants </bdi>(إنشاء الأنماط البديلة واستخدامها)</h2>
<h3 id="adding-a-variant-to-a-component-إضافة-نمط-بديل-إلى-مكون"><bdi>Adding a Variant to a Component </bdi>(إضافة نمط بديل إلى مكوّن)</h3>
<p>أسهل طريقة لفعل ذلك مشابهة لما رأيناه عند استخدام <a href="https://stevekinney.com/courses/figma/component-properties">خصائص المكوّن</a>.</p>
<p><img src="/arabic-cs-library/images/kinney/e3b465fecab2f8a6.webp" alt="خاصية نمط بديل في مكوّن داخل Figma"></p>
<p>أنماطك البديلة هي في جوهرها مخازن مفتاح/قيمة (key/value). فكلها تحتاج إلى الأسماء نفسها بالنسبة إلى طبيعة variant المعنية، ثم يمكن أن يكون لديك مجموعة من الأسماء للتكرارات الفعلية.</p>
<p><img src="/arabic-cs-library/images/kinney/1d0ff366f13706be.webp" alt="نمط بديل افتراضي وآخر صغير لمكوّن الشارة"></p>
<p>لن أُضجرك بتفاصيل تنفيذ كل مكوّن. لكن يمكنك أن تخمّن بسهولة. فـ variant «Small» له حشو أقل وحجم خط أصغر قليلًا.</p>
<p><img src="/arabic-cs-library/images/kinney/b3d0e3b49ab7b192.gif" alt="مثال على متغيّر مكوّن في Figma"></p>
<h3 id="creating-variants-for-existing-components-إنشاء-أنماط-بديلة-لمكونات-موجودة"><bdi>Creating Variants for Existing Components </bdi>(إنشاء أنماط بديلة لمكوّنات موجودة)</h3>
<p>تأمّل هذه المجموعة من الأيقونات العشوائية. أريد إنشاء مكوّن <strong>Icon</strong> بمجموعة من variants المختلفة.</p>
<p><img src="/arabic-cs-library/images/kinney/11436e96a5b337cf.webp" alt="أيقونات نريد تحويلها إلى أنماط بديلة"></p>
<p>أستطيع فعل ذلك كما يلي:</p>
<ol>
<li>حوّل كل عنصر إلى مكوّن.</li>
<li>حدّد components التي تريد تجميعها كأنماط بديلة.</li>
<li>انقر بالزر الأيمن واختر «Combine as Variants».</li>
<li>سيضع Figma مكوّناتك في إطار جديد، فيحوّلها إلى أنماط بديلة.</li>
<li>أعطِ خاصيتك الجديدة اسمًا.</li>
<li>سمِّ component المركّب الجديد تسمية مناسبة.</li>
</ol>
<p><img src="/arabic-cs-library/images/kinney/9dca211c4bee00ef.gif" alt="إنشاء متغيّرات من مكوّنات في Figma"></p>
<h4><bdi>Streamlining Variant Creation with Names </bdi>(تبسيط إنشاء الأنماط البديلة بالأسماء)</h4>
<p>إذا كنت تريد التباهي حقًا، فيمكنك حذف خطوة صغيرة واحدة على الأقل من هذه العملية كلها بتسمية أنماطك البديلة كما يلي: <code>Property=Value</code>. وسيمنحها ذلك اسم خاصية variant الصحيح بدلًا من <code>Property 1</code> أو ما شابه.</p>
<h2 id="swapping-variants-with-the-instance-swap-component-property-تبديل-الأنماط-البديلة-بخاصية-تبديل-النسخة-في-المكون"><bdi>Swapping Variants with the Instance Swap Component Property </bdi>(تبديل الأنماط البديلة بخاصية تبديل النسخة في المكوّن)</h2>
<p><img src="/arabic-cs-library/images/kinney/7ea1b8110361f3a0.webp" alt="زر في Figma مع أيقونة"></p>
<p>تأمّل هذا الزر الذي يحتوي أيقونة. لنفترض أننا أردنا أن نتيح لمستخدم هذا الزر استبدال الأيقونة بأيقونة أخرى — لكن <em>بأيقونة أخرى فقط</em>. فكيف نفعل ذلك؟</p>
<p>ما دامت Icon مكوّنًا، يمكننا استخدام خيار «Expose properties from Nested Instances» لإظهار variants لـ Icon في الأعلى.</p>
<p><img src="/arabic-cs-library/images/kinney/82c3d1907db297e1.webp" alt="إظهار نسخ المكوّنات المتداخلة"></p>
<p>الآن، عندما تكون لدينا نسخة من component، يمكننا التبديل بسهولة بين variants للمكوّنات الأساسية.</p>
<p><img src="/arabic-cs-library/images/kinney/d45f43d0438386a2.gif" alt="التبديل بين المتغيّرات المتداخلة"></p>
<h3 id="conditional-nested-variants-الأنماط-البديلة-المتداخلة-الشرطية"><bdi>Conditional Nested Variants </bdi>(الأنماط البديلة المتداخلة الشرطية)</h3>
<p>لمزيد من المتعة، يمكنك دمج التقنية أعلاه مع <a href="https://stevekinney.com/courses/figma/component-properties#boolean-properties">خصائص المكوّن</a> لعرض variant المتداخل عرضًا شرطيًا.</p>
<p><img src="/arabic-cs-library/images/kinney/dde2624ff8d72b1c.gif" alt="خصائص منطقية مع متغيّرات متداخلة"></p>
`,o={book:n,chapter:a,chapterTitle:i,slug:t,title:e,headings:r,html:s};export{n as book,a as chapter,i as chapterTitle,o as default,r as headings,s as html,t as slug,e as title};
