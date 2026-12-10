const t="kinney",n="figma",i="Figma للمطوّرين",e="creating-a-button-component",a="إنشاء مكوّن زرّ",r=[{depth:2,id:"getting-started-البدء",text:"Getting started (البدء)"},{depth:2,id:"creating-variants-إنشاء-الأنماط-البديلة",text:"Creating variants (إنشاء الأنماط البديلة)"},{depth:2,id:"setting-up-interactions-إعداد-التفاعلات",text:"Setting up interactions (إعداد التفاعلات)"},{depth:2,id:"creating-the-other-buttons-إنشاء-الأزرار-الأخرى",text:"Creating the other buttons (إنشاء الأزرار الأخرى)"},{depth:2,id:"next-steps-الخطوات-التالية",text:"Next steps (الخطوات التالية)"}],o=`<p>لنمضِ عبر خطوات إنشاء مكوّن زرّ في Figma. ومن الأمور التي تجعل العمل على مكوّن الزرّ مثيرًا للاهتمام بشكل خاص كثرة أنواعه المتاحة.</p>
<p>سنحظى على الأرجح ببضعة أنواع رئيسية من الأزرار في نظام التصميم لدينا.</p>
<ul>
<li>Primary</li>
<li>Secondary</li>
<li>Destructive</li>
<li>Ghost</li>
</ul>
<p>سيكون لكل من هذه الأزرار بعض الحالات المختلفة التي يمكن أن يكون فيها.</p>
<ul>
<li>Default</li>
<li>Hover</li>
<li>Active</li>
<li>Disabled</li>
</ul>
<p>هذا يعني 16 زرًا بالفعل، ولم نبدأ بعد في النظر في أنها قد تأتي بأحجام متنوّعة.</p>
<ul>
<li>Extra Small</li>
<li>Small</li>
<li>Medium</li>
<li>Large</li>
<li>Extra Large</li>
</ul>
<h2 id="getting-started-البدء"><bdi>Getting started </bdi>(البدء)</h2>
<p>أول وأسهل شيء نفعله هو البدء ببعض النص لتسمية الزرّ.</p>
<p><img src="/arabic-cs-library/images/kinney/1f89b5597d423d26.webp" alt="مجرد نص كنقطة بداية لزرّ"></p>
<p>بعد ذلك، سنحوّله إلى طبقة <a href="https://stevekinney.com/courses/figma/auto-layout">تخطيط تلقائي</a> بالضغط على <strong>Shift-A</strong>. ستبذل Figma قصارى جهدها لضبط بعض الحشو، لكننا سنحتاج إلى إجراء بعض التعديلات.</p>
<p>سنعطي القيم التالية:</p>
<ul>
<li>الحشو الأفقي: <code>10px</code> أو رمز التباعد <code>2.5</code>.</li>
<li>الحشو الرأسي: <code>6px</code> أو رمز التباعد <code>1.5</code>.</li>
</ul>
<p>هذا بالطبع للزرّ الافتراضي فقط، وهو في حالتنا سيكون الحجم medium.</p>
<p>سنستخدم <strong>variant (النمط البديل)</strong> <strong>primary</strong> كافتراضي أيضًا. أستطيع أن أتخيّل حجة بأننا ينبغي أن نستخدم variant <strong>secondary</strong> أيضًا. ولك مطلق الحرية في أن تسلك ذلك المسار إن أردت.</p>
<blockquote>
<p><strong>أنشئ متغيّرات خاصة بلون المكوّن</strong></p>
<p>يمكنني الإشارة إلى لوني مباشرة، لكن ما أحبّ فعله هنا هو إنشاء متغيّر جديد يشير إلى رمز اللون لديّ. وتفكيري هنا أنني قد أمتلك نوعًا آخر من الأزرار ليس تنويعة من هذا الزرّ <em>و</em> إذا احتجت إلى الانتقال إلى درجة لون مختلفة، فلا أريد أن أضطر إلى تغييرها كلها. وبالنسبة إليّ، يتوافق هذا أيضًا مع الطريقة التي قد أفكّر بها في الشيفرة.</p>
</blockquote>
<p><img src="/arabic-cs-library/images/kinney/2d74a2115a6387d9.webp" alt="ألوان خاصة بمكوّن الزرّ"></p>
<blockquote>
<p><strong>هل يمكنني أن أذهب إلى حدّ توسيع هذا ليشمل التباعد وأنصاف أقطار الحدود؟</strong></p>
<p>يمكنني على الأرجح، وربما ينبغي لي ذلك. والشيء الوحيد الذي يمنعني هو أن لديّ عددًا من الأحجام الأخرى التي قد أضطر إلى التعامل معها، ويساورني بعض الخوف من أن الأمور ستخرج عن السيطرة.</p>
<p>إحساسي العام أنني أفضل أن أنتظر لأرى إن كان بإمكاني تقليص القائمة الأكبر من الرموز والاكتفاء بمجموعة أكثر تحديدًا يمكنني الاعتماد عليها وتغييرها في كل أنحاء تصميمي.</p>
</blockquote>
<p>بعض التعديلات الصغيرة الأخرى:</p>
<ul>
<li>سأستخدم المتغيّر <code>rounded</code> لإعطائه بعض الحواف المستديرة.</li>
<li>سأستخدم <code>shadow-sm</code> لإعطائه ظلًّا خفيفًا.</li>
<li>سأستخدم وزن خط semi-bold للتسمية.</li>
</ul>
<p><img src="/arabic-cs-library/images/kinney/05d72bba334e67b5.webp" alt="مكوّن الزرّ الأساسي لدينا"></p>
<h2 id="creating-variants-إنشاء-الأنماط-البديلة"><bdi>Creating variants </bdi>(إنشاء الأنماط البديلة)</h2>
<p>سأنشئ مكوّنًا ثم أعطيه ثلاثة أنماط بديلة للحالة. وسأسمّي الطبقات كما يلي:</p>
<ul>
<li><strong>Primary Button/State=Default</strong></li>
<li><strong>Primary Button/State=Hover</strong></li>
<li><strong>Primary Button/State=Active</strong></li>
<li><strong>Primary Button/State=Disabled</strong></li>
</ul>
<p>وعندما أنشئ مجموعة المكوّنات، ستعرف تلقائيًا الأسماء والقيم الصحيحة للخصائص.</p>
<h2 id="setting-up-interactions-إعداد-التفاعلات"><bdi>Setting up interactions </bdi>(إعداد التفاعلات)</h2>
<p>لنُعِدّ <strong>interactions (التفاعلات)</strong> الآن حتى يصبح الأمر أسهل عندما أبدأ في إنشاء نسخ من المكوّن.</p>
<p>أثناء التحويم، سننتقل إلى حالة التحويم، وأثناء التحويم، سننتقل إلى الحالة النشطة.</p>
<p><img src="/arabic-cs-library/images/kinney/25c15a0fbfd46f82.webp" alt="إعداد الانتقالات بين حالات الزرّ"></p>
<h2 id="creating-the-other-buttons-إنشاء-الأزرار-الأخرى"><bdi>Creating the other buttons </bdi>(إنشاء الأزرار الأخرى)</h2>
<p>إنشاء زرّ ثانوي ليس مختلفًا كثيرًا. أضفت متغيّرًا للحدّ أيضًا. ويمكن القول إنه كان بإمكاني/ينبغي لي فعل ذلك للزرّ الأساسي أيضًا لكن بحدّ شفاف. لكنه على الأرجح ليس ضروريًا — باستثناء حاجة غريبة إلى الاتساق.</p>
<p><img src="/arabic-cs-library/images/kinney/a027475faf2234c7.webp" alt="زرّ ثانوي"></p>
<p>ينبغي أن تؤدي العملية نفسها الغرض للتنويعات الأخرى أيضًا. وللقيام بذلك، سأكرّر مجموعات المتغيّرات ثم أكرّر المكوّنات أيضًا.</p>
<h2 id="next-steps-الخطوات-التالية"><bdi>Next steps </bdi>(الخطوات التالية)</h2>
<p>هناك أمران تاليان يمكننا فعلهما:</p>
<ul>
<li><a href="https://stevekinney.com/courses/figma/adding-a-dark-theme-to-the-button">دعم سمة داكنة بالأوضاع</a></li>
<li><a href="https://stevekinney.com/courses/figma/generating-an-icon-library">توليد مكتبة أيقونات</a></li>
</ul>
`,s={book:t,chapter:n,chapterTitle:i,slug:e,title:a,headings:r,html:o};export{t as book,n as chapter,i as chapterTitle,s as default,r as headings,o as html,e as slug,a as title};
