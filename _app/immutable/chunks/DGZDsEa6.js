const e="kinney",i="tailwind",o="Tailwind CSS",d="aria-integration",a="تكامل ARIA",t=[{depth:3,id:"arbitrary-values-with-aria-القيم-العشوائية-مع-aria",text:"Arbitrary Values with aria-* (القيم العشوائية مع aria-*)"},{depth:2,id:"styling-parent-or-sibling-elements-تنسيق-العناصر-الأم-أو-الأشقاء",text:"Styling Parent or Sibling Elements (تنسيق العناصر الأم أو الأشقاء)"},{depth:3,id:"the-group-aria-variant-صيغة-group-aria",text:"The group-aria-* Variant (صيغة group-aria-*)"},{depth:3,id:"the-peer-aria-variant-صيغة-peer-aria",text:"The peer-aria-* Variant (صيغة peer-aria-*)"},{depth:2,id:"customizing-aria-variants-تخصيص-صيغ-aria",text:"Customizing ARIA Variants (تخصيص صيغ ARIA)"},{depth:2,id:"enhancing-accessibility-with-other-utilities-تحسين-الوصولية-بأدوات-أخرى",text:"Enhancing Accessibility with Other Utilities (تحسين الوصولية بأدوات أخرى)"},{depth:2,id:"visually-hiding-elements-إخفاء-العناصر-بصريا",text:"Visually Hiding Elements (إخفاء العناصر بصريًا)"},{depth:2,id:"focus-indicators-مؤشرات-التركيز",text:"Focus Indicators (مؤشرات التركيز)"},{depth:2,id:"reduced-motion-and-forced-colors-الحركة-المخفضة-والألوان-القسرية",text:"Reduced Motion and Forced Colors (الحركة المخفّضة والألوان القسرية)"},{depth:2,id:"text-selection-and-readability-تحديد-النص-وقابلية-القراءة",text:"Text Selection and Readability (تحديد النص وقابلية القراءة)"}],c=`<p>يمكنك تنسيق العناصر شرطيًا باستخدام صيغة <code>aria-*</code>، وهي تستهدف العناصر بحسب خصائص ARIA التي تحملها. فمثلًا يمكنك تغيير لون خلفية عنصر عندما تكون الخاصية <code>aria-checked</code> مضبوطة على <code>true</code> باستخدام صنف مثل <code>aria-checked:bg-sky-700</code>. ولا تطبّق هذه الصيغة الأنماط إلا عندما يتحقق شرط ARIA المحدّد.</p>
<p>تتضمّن Tailwind صيغًا مدمجة لخصائص ARIA المنطقية الشائعة. وهذه هي:</p>
<ul>
<li><code>aria-checked</code></li>
<li><code>aria-disabled</code></li>
<li><code>aria-expanded</code></li>
<li><code>aria-hidden</code></li>
<li><code>aria-invalid</code></li>
<li><code>aria-pressed</code></li>
<li><code>aria-readonly</code></li>
<li><code>aria-required</code></li>
<li><code>aria-selected</code></li>
</ul>
<p>استخدام هذه الـ <strong>utilities (الأدوات)</strong> يعني أن يتولّى المتصفح تطبيق الأنماط المناسبة بحسب حالة العنصر، ما يقلّل الحاجة إلى منطق شرطيّ معقّد في قوالبك.</p>
<h3 id="arbitrary-values-with-aria-القيم-العشوائية-مع-aria"><bdi>Arbitrary Values with <code>aria-*</code> </bdi>(القيم العشوائية مع <code>aria-*</code>)</h3>
<p>بالنسبة إلى خصائص ARIA التي ليست حالات منطقية بسيطة أو إلى الخصائص غير المضمّنة افتراضيًا، يمكنك استخدام <strong>arbitrary values (قيم عشوائية)</strong> داخل صيغة <code>aria-*</code>. ويكون هذا نافعًا خصوصًا مع الخصائص ذات القيم المحدّدة، مثل <code>aria-sort</code>. ويمكنك توليد <strong>custom variant (صيغة مخصّصة)</strong> باستخدام أي قيمة عشوائية بين قوسين مربعين.</p>
<p>على سبيل المثال، لتدوير أيقونة بحسب قيمة الخاصية <code>aria-sort</code>، يمكنك استخدام أصناف مثل <code>aria-[sort=ascending]:rotate-0</code> و<code>aria-[sort=descending]:rotate-180</code>.</p>
<h2 id="styling-parent-or-sibling-elements-تنسيق-العناصر-الأم-أو-الأشقاء"><bdi>Styling Parent or Sibling Elements </bdi>(تنسيق العناصر الأم أو الأشقاء)</h2>
<p>أحيانًا تحتاج إلى تنسيق عنصر بحسب حالة ARIA لعنصر مرتبط به، مثل عنصر أم أو شقيق. توفّر Tailwind صيغتي <code>group-aria-*</code> و<code>peer-aria-*</code> لهذين السيناريوهين.</p>
<h3 id="the-group-aria-variant-صيغة-group-aria"><bdi>The <code>group-aria-*</code> Variant </bdi>(صيغة <code>group-aria-*</code>)</h3>
<p>مثل صيغة <code>group-hover</code> بالضبط، تتيح لك صيغة <code>group-aria-*</code> تنسيق عنصر عندما يحمل عنصر أم (مُعلَّم بصنف <code>group</code>) خاصية ARIA أو قيمة معيّنة. فمثلًا، إذا كان عنوان جدول (<code>&lt;th&gt;</code>) مُعلَّمًا بـ<code>group</code> ويحمل <code>aria-sort=&quot;ascending&quot;</code>، فيمكنك تنسيق أيقونة SVG ابنة باستخدام <code>group-aria-[sort=ascending]:rotate-0</code>.</p>
<h3 id="the-peer-aria-variant-صيغة-peer-aria"><bdi>The <code>peer-aria-*</code> Variant </bdi>(صيغة <code>peer-aria-*</code>)</h3>
<p>تتيح لك صيغة <code>peer-aria-*</code> تنسيق عنصر بحسب حالة ARIA لعنصر شقيق. تُعلِّم العنصر الشقيق بصنف <code>peer</code>، ثم تستخدم صيغ <code>peer-aria-*</code> على العنصر الهدف. وهذا مفيد لأنماط مثل تنسيق تسمية حقل إدخال بحسب حالة <code>aria-invalid</code> للحقل نفسه، أو تنسيق رسالة بحسب حالة <code>aria-disabled</code> لحقل الإدخال. ومن الأمثلة <code>peer-aria-[disabled]:opacity-50</code> لجعل نص تلميح شبه شفاف عندما يكون حقل الإدخال المرتبط معطّلًا.</p>
<h2 id="customizing-aria-variants-تخصيص-صيغ-aria"><bdi>Customizing ARIA Variants </bdi>(تخصيص صيغ ARIA)</h2>
<p>يمكنك تخصيص صيغ <code>aria-*</code> المتاحة أو إضافة صيغ جديدة تُطابِق خصائص ARIA أو قيمًا محدّدة، وذلك بإنشاء صيغة جديدة. ويمكن تنفيذ ذلك باستخدام التوجيه <code>@custom-variant</code> داخل CSS.</p>
<h2 id="enhancing-accessibility-with-other-utilities-تحسين-الوصولية-بأدوات-أخرى"><bdi>Enhancing Accessibility with Other Utilities </bdi>(تحسين الوصولية بأدوات أخرى)</h2>
<p>إلى جانب صيغ ARIA الصريحة، توفّر Tailwind عدة utilities وميزات أخرى تسهم في الوصولية الشاملة لواجهات الويب لديك.</p>
<h2 id="visually-hiding-elements-إخفاء-العناصر-بصريا"><bdi>Visually Hiding Elements </bdi>(إخفاء العناصر بصريًا)</h2>
<p>للعناصر التي يلزم وجودها في DOM لقارئات الشاشة مع وجوب إخفائها بصريًا، توفّر Tailwind utility الـ <code>sr-only</code>. وتطبّق هذه الأداة أنماطًا تُزيح العنصر خارج الشاشة مع إبقائه في متناول التقنيات المساعدة. وتعكس أداة <code>not-sr-only</code> ذلك، فتعيد العنصر إلى الظهور.</p>
<h2 id="focus-indicators-مؤشرات-التركيز"><bdi>Focus Indicators </bdi>(مؤشرات التركيز)</h2>
<p>التنسيق السليم للتركيز ضروري للتنقل بلوحة المفاتيح وللوصولية. ورغم أن المتصفحات تقدّم محيطات افتراضية للعناصر التي تحوز على التركيز، فكثيرًا ما تحتاج إلى تنسيق مخصّص لأسباب التصميم.</p>
<ul>
<li><strong>استخدام أدوات <code>outline-*</code></strong>: توفّر Tailwind أدوات مثل <code>outline-2</code> و<code>outline-blue-500</code> لضبط عرض محيط العنصر ولونه. ويمكنك تطبيقها باستخدام صيغة <code>focus:</code>.</li>
<li><strong>أداة <code>outline-hidden</code></strong>: إذا أخفتَ محيط المتصفح الافتراضي، فإن تطبيق تنسيق تركيزك الخاص لأغراض الوصولية موصى به بشدة. وتُقدَّم أداة <code>outline-hidden</code> لإخفاء المحيط الافتراضي مع الحفاظ عليه في وضع الألوان القسرية لأسباب الوصولية. وكان <code>outline-none</code> يملك هذا السلوك سابقًا، أما في Tailwind 4 فيضبط <code>outline-none</code> صراحةً <code>outline-style: none</code>.</li>
</ul>
<h2 id="reduced-motion-and-forced-colors-الحركة-المخفضة-والألوان-القسرية"><bdi>Reduced Motion and Forced Colors </bdi>(الحركة المخفّضة والألوان القسرية)</h2>
<p>تتضمّن Tailwind صيغ تستجيب لتفضيلات المستخدم المضبوطة في نظام تشغيله، ما يسهم في تجربة أكثر شمولًا.</p>
<ul>
<li><strong>الحركة المخفّضة</strong>: يوضّح استعلام الوسائط <code>prefers-reduced-motion</code> ما إذا كان المستخدم يريد أقل قدر ممكن من الحركة غير الضرورية. ويمكنك استخدام صيغة <code>motion-reduce</code> لتطبيق الأنماط شرطيًا عندما يكون هذا التفضيل نشطًا. وعلى العكس، تطبّق <code>motion-safe</code> الأنماط فقط عندما <em>لم</em> يطلب المستخدم حركة مخفّضة. وهما مفيدتان في ضبط الحركات والانتقالات.</li>
<li><strong>الألوان القسرية</strong>: يخبرك استعلام الوسائط <code>prefers-contrast</code> ما إذا كان المستخدم قد طلب تباينًا أكثر أو أقل. وتتيح لك صيغة <code>contrast-more</code> إضافة أنماط شرطيًا في هذه الحالة. وتتضمّن Tailwind كذلك أدوات <code>forced-color-adjust-auto</code> و<code>forced-color-adjust-none</code> للاختيار في الألوان القسرية أو الخروج منها. ويمكن استخدام صيغة <code>inverted-colors</code> عندما يكون المستخدم قد فعّل نظام ألوان معكوسًا.</li>
</ul>
<h2 id="text-selection-and-readability-تحديد-النص-وقابلية-القراءة"><bdi>Text Selection and Readability </bdi>(تحديد النص وقابلية القراءة)</h2>
<p>الأدوات التي تتحكم في تحديد النص (<code>user-select-none</code> و<code>select-text</code> وغيرها) وفي لفّ النص (<code>text-balance</code> و<code>text-pretty</code>) تؤثر أيضًا في قابلية القراءة وتفاعل المستخدم، ما يسهم في الوصولية. وإلى جانب ذلك، يمكن لأدوات تنعيم الخطوط (<code>antialiased</code> و<code>subpixel-antialiased</code>) أن تؤثر في تصيير النص.</p>
`,n={book:e,chapter:i,chapterTitle:o,slug:d,title:a,headings:t,html:c};export{e as book,i as chapter,o as chapterTitle,n as default,t as headings,c as html,d as slug,a as title};
