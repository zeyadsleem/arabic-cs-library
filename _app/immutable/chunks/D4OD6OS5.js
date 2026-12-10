const n="ocaml-manual",e="ch24",o="التحسين باستخدام Flambda",t="index",d="24 Optimisation with Flambda (التحسين باستخدام Flambda)",i=[{depth:2,id:"241-overview-نظرة-عامة",text:"24.1 Overview (نظرة عامة)"},{depth:2,id:"242-command-line-flags-خيارات-سطر-الأوامر",text:"24.2 Command-line flags (خيارات سطر الأوامر)"},{depth:3,id:"2421-specification-of-optimisation-parameters-by-round-تحديد-معاملات-التحسين-حسب-الجولة",text:"24.2.1 Specification of optimisation parameters by round (تحديد معاملات التحسين حسب الجولة)"},{depth:2,id:"243-inlining-التضمين",text:"24.3 Inlining (التضمين)"},{depth:3,id:"2431-classic-inlining-heuristic-إرشادة-التضمين-الكلاسيكية",text:"24.3.1 Classic inlining heuristic (إرشادة التضمين الكلاسيكية)"},{depth:3,id:"2432-overview-of-flambda-inlining-heuristics-نظرة-عامة-على-إرشادات-التضمين-في-flambda",text:"24.3.2 Overview of “Flambda” inlining heuristics (نظرة عامة على إرشادات التضمين في «Flambda»)"},{depth:3,id:"2433-handling-of-specific-language-constructs-التعامل-مع-بنى-لغوية-معينة",text:"24.3.3 Handling of specific language constructs (التعامل مع بنى لغوية معيّنة)"},{depth:3,id:"2434-inlining-reports-تقارير-التضمين",text:"24.3.4 Inlining reports (تقارير التضمين)"},{depth:3,id:"2435-assessment-of-inlining-benefit-تقدير-منفعة-التضمين",text:"24.3.5 Assessment of inlining benefit (تقدير منفعة التضمين)"},{depth:3,id:"2436-control-of-speculation-التحكم-في-التخمين",text:"24.3.6 Control of speculation (التحكّم في التخمين)"},{depth:2,id:"244-specialisation-التخصيص",text:"24.4 Specialisation (التخصيص)"},{depth:3,id:"2441-assessment-of-specialisation-benefit-تقدير-منفعة-التخصيص",text:"24.4.1 Assessment of specialisation benefit (تقدير منفعة التخصيص)"},{depth:2,id:"245-default-settings-of-parameters-الإعدادات-الافتراضية-للمعاملات",text:"24.5 Default settings of parameters (الإعدادات الافتراضية للمعاملات)"},{depth:3,id:"2451-settings-at-o2-optimisation-level-الإعدادات-عند-مستوى-التحسين-o2",text:"24.5.1 Settings at -O2 optimisation level (الإعدادات عند مستوى التحسين -O2)"},{depth:3,id:"2452-settings-at-o3-optimisation-level-الإعدادات-عند-مستوى-التحسين-o3",text:"24.5.2 Settings at -O3 optimisation level (الإعدادات عند مستوى التحسين -O3)"},{depth:2,id:"246-manual-control-of-inlining-and-specialisation-التحكم-اليدوي-في-التضمين-والتخصيص",text:"24.6 Manual control of inlining and specialisation (التحكّم اليدوي في التضمين والتخصيص)"},{depth:2,id:"247-simplification-التبسيط",text:"24.7 Simplification (التبسيط)"},{depth:2,id:"248-other-code-motion-transformations-تحويلات-أخرى-لحركة-الشيفرة",text:"24.8 Other code motion transformations (تحويلات أخرى لحركة الشيفرة)"},{depth:3,id:"2481-lifting-of-constants-رفع-الثوابت",text:"24.8.1 Lifting of constants (رفع الثوابت)"},{depth:3,id:"2482-lifting-of-toplevel-let-bindings-رفع-روابط-let-على-المستوى-الأعلى",text:"24.8.2 Lifting of toplevel let bindings (رفع روابط let على المستوى الأعلى)"},{depth:2,id:"249-unboxing-transformations-تحويلات-إلغاء-التعليب",text:"24.9 Unboxing transformations (تحويلات إلغاء التعليب)"},{depth:3,id:"2491-unboxing-of-closure-variables-إلغاء-تعليب-متغيرات-الإغلاقات",text:"24.9.1 Unboxing of closure variables (إلغاء تعليب متغيّرات الإغلاقات)"},{depth:3,id:"2492-unboxing-of-specialised-arguments-إلغاء-تعليب-الوسائط-المتخصصة",text:"24.9.2 Unboxing of specialised arguments (إلغاء تعليب الوسائط المتخصّصة)"},{depth:3,id:"2493-unboxing-of-closures-إلغاء-تعليب-الإغلاقات",text:"24.9.3 Unboxing of closures (إلغاء تعليب الإغلاقات)"},{depth:2,id:"2410-removal-of-unused-code-and-values-إزالة-الشيفرة-والقيم-غير-المستعملة",text:"24.10 Removal of unused code and values (إزالة الشيفرة والقيم غير المستعملة)"},{depth:3,id:"24101-removal-of-redundant-let-expressions-إزالة-تعابير-let-الزائدة",text:"24.10.1 Removal of redundant let expressions (إزالة تعابير let الزائدة)"},{depth:3,id:"24102-removal-of-redundant-program-constructs-إزالة-بنى-البرنامج-الزائدة",text:"24.10.2 Removal of redundant program constructs (إزالة بنى البرنامج الزائدة)"},{depth:3,id:"24103-removal-of-unused-arguments-إزالة-الوسائط-غير-المستعملة",text:"24.10.3 Removal of unused arguments (إزالة الوسائط غير المستعملة)"},{depth:3,id:"24104-removal-of-unused-closure-variables-إزالة-متغيرات-الإغلاق-غير-المستعملة",text:"24.10.4 Removal of unused closure variables (إزالة متغيّرات الإغلاق غير المستعملة)"},{depth:2,id:"2411-other-code-transformations-تحويلات-أخرى-للشيفرة",text:"24.11 Other code transformations (تحويلات أخرى للشيفرة)"},{depth:3,id:"24111-transformation-of-non-escaping-references-into-mutable-variables-تحويل-المراجع-غير-الهاربة-إلى-متغيرات-قابلة-للتغيير",text:"24.11.1 Transformation of non-escaping references into mutable variables (تحويل المراجع غير الهاربة إلى متغيّرات قابلة للتغيير)"},{depth:3,id:"24112-substitution-of-closure-variables-for-specialised-arguments-استبدال-متغيرات-الإغلاق-بالوسائط-المتخصصة",text:"24.11.2 Substitution of closure variables for specialised arguments (استبدال متغيّرات الإغلاق بالوسائط المتخصّصة)"},{depth:2,id:"2412-treatment-of-effects-معالجة-الآثار",text:"24.12 Treatment of effects (معالجة الآثار)"},{depth:2,id:"2413-compilation-of-statically-allocated-modules-ترجمة-الوحدات-المخصصة-ساكنا",text:"24.13 Compilation of statically-allocated modules (ترجمة الوحدات المخصَّصة ساكنًا)"},{depth:2,id:"2414-inhibition-of-optimisation-تعطيل-التحسين",text:"24.14 Inhibition of optimisation (تعطيل التحسين)"},{depth:2,id:"2415-use-of-unsafe-operations-استعمال-العمليات-غير-الآمنة",text:"24.15 Use of unsafe operations (استعمال العمليات غير الآمنة)"},{depth:2,id:"2416-glossary-المعجم",text:"24.16 Glossary (المعجم)"}],c=`<h1><bdi>24 Optimisation with Flambda </bdi>(التحسين باستخدام Flambda)</h1>
<h2 id="241-overview-نظرة-عامة"><bdi>24.1 Overview </bdi>(نظرة عامة)</h2>
<p><em>Flambda</em> هو المصطلح المستعمل لوصف سلسلة من تمريرات التحسين التي توفّرها مترجمات الشيفرة الأصلية بدءًا من OCaml 4.03.</p>
<p>يهدف Flambda إلى تسهيل كتابة شيفرة OCaml على النمط الاصطلاحي من دون الوقوع في جزاءات في الأداء.</p>
<p>لاستعمال محسّنات Flambda يلزم تمرير الخيار <code>-flambda</code> إلى سكربت <code>configure</code> الخاص بـ OCaml. (لا يوجد دعم لمترجم واحد يعمل في النمطين، نمط Flambda وغير Flambda.) ولا يمكن ربط شيفرة مُترجمة باستعمال Flambda في البرنامج نفسه مع شيفرة مُترجمة من دونه؛ فمحاولة ذلك تؤدي إلى خطأ في المترجم.</p>
<p>ويمكن تحديد ما إذا كان <code>ocamlopt</code> معيّن يستعمل Flambda أم لا باستدعائه بالخيار <code>-config</code> والبحث عن أي سطر يبدأ بـ <code>\`flambda:\`</code>. فإن وُجد سطر من هذا القبيل وقال <code>\`true\`</code> فإن Flambda مدعوم، وإلا فلا.</p>
<p>يوفّر Flambda تحسينًا كاملًا عبر وحدات الترجمة المختلفة، ما دامت ملفات <code>.cmx</code> الخاصة بتبعيات الوحدة التي تُترجم الآن متوفّرة. (وحدة الترجمة تقابل ملف مصدر <code>.ml</code> واحدًا.) لكنه لا يعمل بعد عملًا كاملًا كأنه مترجم للبرنامج بأكمله: فمثلًا إزالة الشيفرة الميتة عبر مجموعة كاملة من وحدات الترجمة غير مدعومة.</p>
<p>والتحسين باستعمال Flambda غير مدعوم حاليًا عند توليد الشيفرة البايتية.</p>
<p>ولا ينبغي أن يؤثّر Flambda عمومًا في دلالة البرامج القائمة، وهناك استثناءان لهذه القاعدة: احتمال إزالة شيفرة صافية يجري قياس أدائها (انظر القسم 24.14)، وتغيّر سلوك الشيفرة التي تستعمل عمليات غير آمنة (انظر القسم 24.15).</p>
<p>ولا يحسّن Flambda بعد فحوص حدود المصفوفات والسلاسل، ولا يأخذ تلميحات للتحسين من أي تأكيدات يكتبها المستعمل في الشيفرة.</p>
<p>راجع <em>المعجم</em> في نهاية هذا الفصل لتعريفات المصطلحات التقنية المستعملة أدناه.</p>
<h2 id="242-command-line-flags-خيارات-سطر-الأوامر"><bdi>24.2 Command-line flags </bdi>(خيارات سطر الأوامر)</h2>
<p>توفّر محسّنات Flambda طائفة متنوّعة من خيارات سطر الأوامر التي يمكن استعمالها للتحكّم في سلوكها. وتُعطى أوصاف مفصّلة لكل خيار في الأقسام المشار إليها، وتصف تلك الأقسام أيضًا أي وسائط يأخذها الخيار المعني.</p>
<p>الخيارات الشائعة الاستعمال:</p>
<p><strong><code>-O2</code></strong></p>
<p>إجراء تحسين أكثر من المعتاد. قد تطول أزمنة الترجمة. (هذا الخيار اختصار لمجموعة معيّنة من المعاملات موصوفة في القسم 24.5.)</p>
<p><strong><code>-O3</code></strong></p>
<p>إجراء تحسين أكثر من المعتاد كذلك، بما في ذلك احتمال فكّ حلقات الدوال العودية. قد تطول أزمنة الترجمة طويلًا.</p>
<p><strong><code>-Oclassic</code></strong></p>
<p>اتخاذ قرارات التضمين عند موضع تعريف الدالة لا عند مواضع استدعائها. وهذا يحاكي سلوك مترجمات OCaml التي لا تستعمل Flambda. ومقارنةً بالترجمة باستعمال إرشادات التضمين الجديدة في Flambda (مثلًا عند <code>-O2</code>) فإنه ينتج ملفات <code>.cmx</code> أصغر وأزمنة ترجمة أقصر وشيفرة تعمل على الأرجح ببطء أكبر. وعند استعمال <code>-Oclassic</code> لا تكون ذات صلة من بين الخيارات الموصوفة في هذا القسم إلا <code>-inlining-report</code> و<code>-inline</code>. وأما استعمال أي خيار آخر من الخيارات الموصوفة هنا فسلوكه غير محدَّد وقد يسبّب خطأً في إصدارات المترجم المقبلة.</p>
<p><strong><code>-inlining-report</code></strong></p>
<p>إصدار ملفات <code>.inlining</code> (واحد لكل جولة تحسين) تعرض جميع قرارات المضمِّن.</p>
<p>الخيارات الأقلّ استعمالًا:</p>
<p><strong><code>-remove-unused-arguments</code></strong></p>
<p>إزالة وسائط الدوال غير المستعملة حتى حين لا تكون الوسيطة متخصّصة. قد يكون لهذا جزاء صغير في الأداء. انظر القسم 24.10.3.</p>
<p><strong><code>-unbox-closures</code></strong></p>
<p>تمرير المتغيّرات الحرّة عبر وسائط متخصّصة بدلًا من الإغلاقات (وهو تحسين لتقليل التخصيص). انظر القسم 24.9.3. قد يكون لهذا جزاء صغير في الأداء.</p>
<p>خيارات متقدّمة، لا تُحتاج إلا للضبط الدقيق:</p>
<p><strong><code>-inline</code></strong></p>
<p>يتوقّف السلوك على ما إذا كان <code>-Oclassic</code> مستعملًا. فحين لا نكون في نمط <code>-Oclassic</code>، يحدّ <code>-inline</code> الحجم الكلي للدوال التي تُعتبر للتضمين خلال أي بحث تخميني عن التضمين. (انظر القسم 24.3.6.) ولاحظ أن هذا المعامل <strong>لا</strong> يتحكّم في تقدير ما إذا كانت دالة معيّنة قابلة للتضمين. ورفعه إلى مقادير مفرطة لن يؤدّي بالضرورة إلى تضمين دوال أكثر. وأمّا في نمط <code>-Oclassic</code> فيتصرّف <code>-inline</code> كما في إصدارات المترجم السابقة: فهو الحجم الأقصى للدالة التي تُعتبر للتضمين. انظر القسم 24.3.1.</p>
<p><strong><code>-inline-toplevel</code></strong></p>
<p>مكافئ <code>-inline</code> لكنه يُستعمل حين يبدأ التضمين التخميني من المستوى الأعلى. انظر القسم 24.3.6. ولا يُستعمل في نمط <code>-Oclassic</code>.</p>
<p><strong><code>-inline-branch-factor</code></strong></p>
<p>يتحكّم في كيفية تقدير المضمِّن لاحتمال أن يكون مسار شيفرة ما ساخنًا أو باردًا. انظر القسم 24.3.5.</p>
<p><strong><code>-inline-alloc-cost</code>، <code>-inline-branch-cost</code>، <code>-inline-call-cost</code></strong></p>
<p>يتحكّم في كيفية تقدير المضمِّن لجزاءات الأداء وقت التشغيل المرتبطة بعمليات مختلفة. انظر القسم 24.3.5.</p>
<p><strong><code>-inline-indirect-cost</code>، <code>-inline-prim-cost</code></strong></p>
<p>كذلك.</p>
<p><strong><code>-inline-lifting-benefit</code></strong></p>
<p>يتحكّم في تضمين الموصِّلات على المستوى الأعلى. انظر القسم 24.3.5.</p>
<p><strong><code>-inline-max-depth</code></strong></p>
<p>العمق الأقصى لأي بحث تخميني عن التضمين. انظر القسم 24.3.6.</p>
<p><strong><code>-inline-max-unroll</code></strong></p>
<p>العمق الأقصى لأي فكّ حلقات للدوال العودية خلال أي بحث تخميني عن التضمين. انظر القسم 24.3.6.</p>
<p><strong><code>-no-unbox-free-vars-of-closures</code></strong></p>
<p>عدم إلغاء تعليب متغيّرات الإغلاقات. انظر القسم 24.9.1.</p>
<p><strong><code>-no-unbox-specialised-args</code></strong></p>
<p>عدم إلغاء تعليب الوسائط التي تخصّصت لها الدوال. انظر القسم 24.9.2.</p>
<p><strong><code>-rounds</code></strong></p>
<p>عدد جولات التحسين التي تُجرى. انظر القسم 24.2.1.</p>
<p><strong><code>-unbox-closures-factor</code></strong></p>
<p>معامل تحجيم لحساب المنفعة عند استعمال <code>-unbox-closures</code>. انظر القسم 24.9.3.</p>
<h5><bdi>Notes </bdi>(ملاحظات)</h5>
<ul>
<li>
<p>من المتوقّع عادةً أن تكون مجموعة خيارات سطر الأوامر المتعلّقة بالتحسين واحدة في المشروع بأكمله. ولا يسجّل Flambda حاليًا الخيارات المطلوبة في ملفات <code>.cmx</code>. ومن ثمّ فإن تضمين دوالّ من وحدات مُترجمة سابقًا سيُخضع شيفرتها لمعاملات التحسين الخاصة بالوحدة التي تُترجم الآن، لا لتلك المحدَّدة حين ترجمت سابقًا. ويُؤمل تدارك هذا النقص في المستقبل.</p>
</li>
<li>
<p>لا تؤثّر الخيارات الخاصة بـ Flambda في الربط، باستثناء تأثيرها في تحسين الشيفرة في ملف البدء (الذي يحتوي دوالً مولَّدة مثل مساعدات الكَري). وعادةً لا يكون هذا التحسين مهمًّا، فقد يكون إغفال هذه الخيارات وقت الربط معقولًا.</p>
</li>
<li>
<p>تُقبل الخيارات الخاصة بـ Flambda بصمت حتى حين لا يكون الخيار <code>-flambda</code> قد مُرّر إلى سكربت <code>configure</code>. (ولا توجد وسيلة لتغيير هذا السلوك.) والمقصود من ذلك تسهيل إجراء قياسات الأداء مع محسّنات Flambda ومن دونها.</p>
</li>
<li>
<p>بعض خيارات Flambda قد تكون عرضة للتغيير في إصدارات مقبلة.</p>
</li>
</ul>
<h3 id="2421-specification-of-optimisation-parameters-by-round-تحديد-معاملات-التحسين-حسب-الجولة"><bdi>24.2.1 Specification of optimisation parameters by round </bdi>(تحديد معاملات التحسين حسب الجولة)</h3>
<p>يعمل Flambda في <em>جولات</em>: تتكوّن الجولة الواحدة من متتالية معيّنة من التحويلات التي يمكن بعدها تكرارها لتحقيق نتائج أرضى. ويمكن ضبط عدد الجولات يدويًا باستعمال المعامل <code>-rounds</code> (وإن لم يكن ذلك لازمًا عند استعمال مستويات تحسين محدَّدة سلفًا كـ <code>-O2</code> و<code>-O3</code>). وللتحسين العالي يمكن ضبط عدد الجولات على 3 أو 4.</p>
<p>أما خيارات سطر الأوامر التي قد تنطبق على كل جولة، ومثلها تلك التي تحمل <code>-cost</code> في اسمها، فتقبل وسائط بالشكل:</p>
<p><em>n</em></p>
<p>أو</p>
<p><em>round</em> <code>=</code> <em>n</em> [ <code>,</code> … ]</p>
<ul>
<li>
<p>إذا استُعمل الشكل الأول، بعدد صحيح واحد، انطبق المقدار على جميع الجولات.</p>
</li>
<li>
<p>وإذا استُعمل الشكل الثاني، حدّدت الأعداد الصحيحة <em>round</em>، المبدوءة من الصفر، مقادير تُستعمل لتلك الجولات فقط.</p>
</li>
</ul>
<p>والخيارات <code>-Oclassic</code> و<code>-O2</code> و<code>-O3</code> تُطبَّق قبل جميع الخيارات الأخرى، بمعنى أن بعض المعاملات قد تُلغى قيمتها من دون الحاجة إلى تحديد كل معامل يستدعيه مستوى التحسين المعطى عادةً.</p>
<h2 id="243-inlining-التضمين"><bdi>24.3 Inlining </bdi>(التضمين)</h2>
<p>يشير <em>التضمين</em> إلى نسخ شيفرة دالة إلى موضع تُستدعى فيه الدالة، وتُحاط شيفرة الدالة بربط وسائطها بالوسائط المقابلة.</p>
<p>وأهداف التضمين هي:</p>
<ul>
<li>
<p>تقليل الكلفة الزمنية التي تسبّبها استدعاءات الدوال (بما في ذلك التهيئة لمثل هذه الاستدعاءات والعودة بعدها)؛</p>
</li>
<li>
<p>تقليل إخفاقات مخبأ التعليمات بالتعبير عن المسارات التي تُسلك كثيرًا في البرنامج بعدد أقلّ من تعليمات الآلة؛ و</p>
</li>
<li>
<p>تقليل مقدار التخصيص (ولا سيّما تخصيص الإغلاقات).</p>
</li>
</ul>
<p>وغالبًا ما تُبلَغ هذه الأهداف لا بالتضمين وحده بل بتحسينات أخرى يستطيع المترجم إجراءها نتيجةً للتضمين.</p>
<p>وحين يُضمَّن استدعاء عودي لدالة (داخل تعريف تلك الدالة أو دالة أخرى في المجموعة العودية المشتركة نفسها)، تُسمّى العملية أيضًا <em>فكّ حلقات</em>. وهذا شبيه إلى حدّ ما بتقشير الحلقات. فمثلًا، بالشيفرة الآتية:</p>
<pre><code class="language-text">let rec fact x =
  if x = 0 then
    1
  else
    x * fact (x - 1)

let n = fact 4
</code></pre>
<p>ينتج فكّ الحلقات مرة واحدة عند موضع الاستدعاء <code>fact 4</code> (وجسم <code>fact</code> على حاله):</p>
<pre><code class="language-text">let n =
  if 4 = 0 then
    1
  else
    4 * fact (4 - 1)
</code></pre>
<p>وهذا يبسّط إلى:</p>
<pre><code class="language-text">let n = 4 * fact 3
</code></pre>
<p>ويوفّر Flambda قدرات تضمين أفضل بكثير من إصدارات المترجم السابقة.</p>
<h4><bdi>Aside: when inlining is performed </bdi>(استطراد: متى يُجرى التضمين)</h4>
<p>يُجرى التضمين مع جميع تمريرات التحسين الأخرى في Flambda، أي بعد تحويل الإغلاقات. ولهذا ثلاثة مزايا خاصة على تنفيذ قد يكون أبسط لو جرى قبل تحويل الإغلاقات:</p>
<ul>
<li>
<p>أنه يسمح بتضمين الرتب العالية، مثلًا حين تُعيد دالة غير قابلة للتضمين الدالة نفسها دائمًا لكن ببيئات تعريف مختلفة. وليست كل هذه الحالات مدعومة بعد، لكن يُقصد تحسين هذا الدعم في المستقبل.</p>
</li>
<li>
<p>أنه أيسر تكاملًا مع التحسين عبر الوحدات، لأن المعلومات المستوردة عن الوحدات الأخرى تكون أصلا في اللغة الوسيطة الصحيحة.</p>
</li>
<li>
<p>أنه يصبح أيسر تحسين تخصيصات الإغلاقات، إذ لا يلزم تقدير تخطيط الإغلاقات بأي طريقة: فهو معلوم. وبالمثل يصبح أيسر التحكّم في المتغيّرات التي تنتهي في أي إغلاق، مما يساعد على تجنّب تضخّم الإغلاقات.</p>
</li>
</ul>
<h3 id="2431-classic-inlining-heuristic-إرشادة-التضمين-الكلاسيكية"><bdi>24.3.1 Classic inlining heuristic </bdi>(إرشادة التضمين الكلاسيكية)</h3>
<p>في نمط <code>-Oclassic</code> يحاكي سلوك مضمِّن Flambda إصدارات المترجم السابقة. (وقد تبقى الشيفرة عرضة لتحسينات أخرى لا تجريها الإصدارات السابقة: فقد تُضمَّن الموصِّلات، وتُرفع الثوابت، وتُزال الشيفرة غير المستعملة، كما هو موصوف في مواضع أخرى من هذا الفصل. انظر الأقسام 24.3.3 و24.8.1 و24.10. وعند موضع تعريف الدالة يُقاس جسم الدالة، ثم يُعلَّم أهلًا للتضمين (ومن ثمّ يُضمَّن عند كل موضع استدعاء مباشر) إذا:</p>
<ul>
<li>
<p>كان الحجم المقيس (بوحدات غير محدَّدة) أصغر من حجم استدعاء دالة مضافًا إليه وسيط الخيار <code>-inline</code>؛ و</p>
</li>
<li>
<p>لم تكن الدالة عودية.</p>
</li>
</ul>
<p>ولا تستطيع إصدارات المترجم غير Flambda تضمين دوال تحتوي تعريف دالة أخرى. لكن <code>-Oclassic</code> يسمح بذلك. كذلك لا تستطيع إصدارات غير Flambda تضمين دوال لا تظهر إلا نتيجة تمريرة تضمين سابقة، وهذا أيضًا يسمح به <code>-Oclassic</code>. فمثلًا:</p>
<pre><code class="language-text">module M : sig
  val i : int
end = struct
  let f x =
    let g y = x + y in
    g
  let h = f 3
  let i = h 4  (* h is correctly discovered to be g and inlined *)
end
</code></pre>
<p>وكل ذلك يناقض نمط Flambda العادي، أي من دون <code>-Oclassic</code>، حيث:</p>
<ul>
<li>
<p>يُتّخذ قرار التضمين عند <strong>موضع الاستدعاء</strong>؛ و</p>
</li>
<li>
<p>يمكن التعامل مع الدوال العودية عن طريق <em>التخصيص</em> (انظر أدناه).</p>
</li>
</ul>
<p>ويُوصف نمط Flambda في القسم التالي.</p>
<h3 id="2432-overview-of-flambda-inlining-heuristics-نظرة-عامة-على-إرشادات-التضمين-في-flambda"><bdi>24.3.2 Overview of “Flambda” inlining heuristics </bdi>(نظرة عامة على إرشادات التضمين في «Flambda»)</h3>
<p>تُتّخذ إرشادات التضمين في Flambda، المستعملة كلما كان المترجم مهيّأً لـ Flambda ولم يُحدَّد <code>-Oclassic</code>، قرارات التضمين عند مواضع الاستدعاء. وهذا يساعد في الحالات التي يكون فيها السياق مهمًّا. فمثلًا:</p>
<pre><code class="language-text">let f b x =
  if b then
    x
  else
    ... big expression ...

let g x = f true x
</code></pre>
<p>في هذه الحالة نريد تضمين <code>f</code> في <code>g</code>، لأن قفزة شرطية يمكن إزالتها وينبغي أن ينقص حجم الشيفرة. ولو اتُّخذ قرار التضمين بعد تعريف <code>f</code> من دون رؤية الاستعمال لكان حجمه على الأرجح قد جعله غير أهل للتضمين؛ أما عند موضع الاستدعاء فيمكن معرفة حجمه النهائي. ثم إن هذه الدالة ينبغي على الأرجح ألّا تُضمَّن بانتظام: فإن كان <code>b</code> مجهولًا، أو كان <code>false</code> في الواقع، فليس هناك منفعة تُوازن زيادة كبيرة في حجم الشيفرة. وليس هذا بمشكلة كبيرة في المضمِّن القائم غير Flambda لأن سلاسل التضمين كانت تُقطع بسرعة نسبيًا. لكنه أدّى إلى استعمال مفرط لمعاملات تضمين مفرطة الكبر مثل <code>-inline 10000</code>.</p>
<p>وبتفصيل أكثر، يُتّبع عند كل موضع استدعاء الإجراء الآتي:</p>
<ul>
<li>
<p>تحديد ما إذا كان واضحًا أن التضمين سيكون مفيدًا من دون إجراء أي تضمين داخل الدالة نفسها، في الوقت الحاضر. (ويُوصف التقدير الدقيق للمنفعة أدناه.) فإن كان الأمر كذلك ضُمّنت الدالة.</p>
</li>
<li>
<p>وإن لم يكن تضمين الدالة مفيدًا بوضوح فسيُجرى التضمين <em>تخمينيًا</em> داخل الدالة نفسها. ويُتحكَّم في البحث عن إمكانات التضمين التخميني بمعاملين: <em>عتبة التضمين</em> و<em>عمق التضمين</em>. (وهما موصوفان بمزيد من التفصيل أدناه.)</p>
</li>
<li>
<p>وإن أظهر هذا التخمين أن إجراء بعض التضمين داخل الدالة سيكون مفيدًا، أُجري ذلك التضمين وضُمّنت الدالة الناتجة عند موضع الاستدعاء الأصلي.</p>
</li>
<li>
<p>وإلا لم يحدث شيء.</p>
</li>
</ul>
<p>ويُضبط التضمين داخل الدوال العودية لاستدعاءات دوال أخرى في المجموعة العودية المشتركة نفسها بواسطة <em>عمق فكّ الحلقات</em> الموصوف أدناه. وهذا يضمن ألّا تُفكّ حلقات الدوال بإفراط. (ولا يُفعَّل فكّ الحلقات إلا إذا اختير مستوى التحسين <code>-O3</code> و/أو مُرّر الخيار <code>-inline-max-unroll</code> بوسيط أكبر من صفر.)</p>
<h3 id="2433-handling-of-specific-language-constructs-التعامل-مع-بنى-لغوية-معينة"><bdi>24.3.3 Handling of specific language constructs </bdi>(التعامل مع بنى لغوية معيّنة)</h3>
<h4><bdi>Functors </bdi>(الموصِّلات)</h4>
<p>لا شيء خاص في الموصِّلات يمنع تضمينها مقارنةً بالدوال العادية. فكلتاهما تبدو للمضمِّن متشابهة، إلا أن الموصِّلات تُعلَّم على أنها كذلك.</p>
<p>وتُرجَّح تطبيقات الموصِّلات على المستوى الأعلى لصالح التضمين. (ويمكن تعديل هذا الترجيح: انظر توثيق <code>-inline-lifting-benefit</code> أدناه.)</p>
<p>أما تطبيقات الموصِّلات خارج المستوى الأعلى، مثلًا في وحدة محلية داخل تعبير آخر، فيعاملها المضمِّن معاملة مطابقة لاستدعاءات الدوال العادية.</p>
<h4><bdi>First-class modules </bdi>(الوحدات من المرتبة الأولى)</h4>
<p>يستطيع المضمِّن أن ينظر في تضمين استدعاء دالة في وحدة من المرتبة الأولى إذا عرف أي دالة بعينها ستُستدعى. ووجود سجل الوحدة من المرتبة الأولى الذي يغلّف مجموعة الدوال في الوحدة لا يمنع التضمين بحدّ ذاته.</p>
<h4><bdi>Objects </bdi>(الكائنات)</h4>
<p>استدعاءات الدوال على الكائنات لا يضمّنها Flambda في الوقت الحاضر.</p>
<h3 id="2434-inlining-reports-تقارير-التضمين"><bdi>24.3.4 Inlining reports </bdi>(تقارير التضمين)</h3>
<p>إذا مُرّر الخيار <code>-inlining-report</code> إلى المترجم أُصدر ملف يقابل كل جولة تحسين. ولملف المصدر OCaml <em>basename</em><code>.ml</code> تُسمّى الملفات <em>basename</em><code>.</code><em>round</em><code>.inlining.org</code>، حيث <em>round</em> عدد صحيح مبدوء من الصفر. وداخل الملفات، المنسّقة على نمط «org»، يوجد نص إنجليزي يصف القرارات التي اتخذها المضمِّن.</p>
<h3 id="2435-assessment-of-inlining-benefit-تقدير-منفعة-التضمين"><bdi>24.3.5 Assessment of inlining benefit </bdi>(تقدير منفعة التضمين)</h3>
<p>يؤدّي التضمين عادةً إلى زيادة في حجم الشيفرة، وهي إن تركت من دون ضبط قد لا تؤدّي فقط إلى ملفات تنفيذية كبيرة الإفراط وإلى أزمنة ترجمة مفرطة، بل إلى نقص في الأداء بسبب محلّية أسوأ. ومن ثمّ يوازن مضمِّن Flambda بين تغيّر حجم الشيفرة والمنفعة المتوقّعة في الأداء وقت التشغيل، وتُحسب المنفعة على أساس عدد العمليات التي يلاحظ المترجم إمكان إزالتها نتيجةً للتضمين.</p>
<p>فمثلًا، بالشيفرة الآتية:</p>
<pre><code class="language-text">let f b x =
  if b then
    x
  else
    ... big expression ...

let g x = f true x
</code></pre>
<p>يُلاحَظ أن تضمين <code>f</code> يزيل:</p>
<ul>
<li>
<p>استدعاءً مباشرًا واحدًا؛</p>
</li>
<li>
<p>وفرعًا شرطيًا واحدًا.</p>
</li>
</ul>
<p>وصوريًا، يُحسب تقدير للمنفعة في الأداء وقت التشغيل بجمع كلفة العمليات المعروف إزالتها نتيجةً للتضمين وما يتبعه من تبسيط للجسم المضمَّن. ويمكن تعديل الكلف الفردية لأنواع العمليات المختلفة بالخيارات <code>-inline-…-cost</code> على النحو الآتي. وتُحدَّد الكلف بأعداد صحيحة، وكل هذه الخيارات تقبل وسيطًا واحدًا يصف هذه الأعداد وفق الاصطلاحات المفصّلة في القسم 24.2.1.</p>
<p><strong><code>-inline-alloc-cost</code></strong></p>
<p>كلفة التخصيص.</p>
<p><strong><code>-inline-branch-cost</code></strong></p>
<p>كلفة الفرع.</p>
<p><strong><code>-inline-call-cost</code></strong></p>
<p>كلفة استدعاء دالة مباشر.</p>
<p><strong><code>-inline-indirect-cost</code></strong></p>
<p>كلفة استدعاء دالة غير مباشر.</p>
<p><strong><code>-inline-prim-cost</code></strong></p>
<p>كلفة <em>عملية أوّلية</em>. وتشمل العمليات الأوّلية عمليات مثل الحساب والوصول إلى الذاكرة.</p>
<p>(والقيم الافتراضية موصوفة في القسم 24.5 أدناه.)</p>
<p>ثم يُحجَّم مقدار المنفعة الابتدائي بمعامل يحاول التعويض عن كون الموضع الحالي في الشيفرة قد يكون باردًا إذا كان تحت عدد من الفروع الشرطية. (ولا يحسب Flambda حاليًا المسارات الساخنة والباردة.) ويُحسب المعامل، وهو الاحتمال المقدَّر لأن يكون المضمِّن فعلًا على مسار <em>ساخن</em>، على الشكل 1/(1+<em>f</em>) مرفوعًا إلى القوة <em>d</em>، حيث <em>f</em> يضبطه <code>-inline-branch-factor</code> و<em>d</em> عمق تعشيش الفروع عند الموضع الحالي. وكلما نزل المضمِّن في فروع أعمق تعشيشًا ضعفت منفعة التضمين.</p>
<p>ويُسمّى مقدار المنفعة الناتج <em>المنفعة المقدَّرة</em>.</p>
<p>ويُقدَّر أيضًا تغيّر حجم الشيفرة: فمن حيث المبدأ ينبغي أن يكون تغيّر حجم شيفرة الآلة، لكن بما أن ذلك غير متاح للمضمِّن يُستعمل تقريب.</p>
<p>وإذا تجاوزت المنفعة المقدَّرة الزيادة في حجم الشيفرة أُبقيت النسخة المضمَّنة من الدالة، وإلا لم تُضمَّن الدالة.
وتُعطى تطبيقات الموصِّلات على المستوى الأعلى منفعة إضافية (يمكن ضبطها بالخيار <code>-inline-lifting-benefit</code>) لترجيح التضمين في تلك الحالات صوب إبقاء النسخة المضمَّنة.</p>
<h3 id="2436-control-of-speculation-التحكم-في-التخمين"><bdi>24.3.6 Control of speculation </bdi>(التحكّم في التخمين)</h3>
<p>كما ذُكر أعلاه، ثمة ثلاثة معاملات تحدّ من البحث عن فرص التضمين خلال التخمين:</p>
<ul>
<li>
<p><em>عتبة التضمين</em>؛</p>
</li>
<li>
<p><em>عمق التضمين</em>؛</p>
</li>
<li>
<p><em>عمق فكّ الحلقات</em>.</p>
</li>
</ul>
<p>وهذه المعاملات محدودة في النهاية بالوسائط الممرَّرة إلى خيارات سطر الأوامر المقابلة (أو بقيمها الافتراضية):</p>
<ul>
<li>
<p><code>-inline</code> (أو <code>-inline-toplevel</code> إذا كان موضع الاستدعاء الذي أثار التخمين على المستوى الأعلى)؛</p>
</li>
<li>
<p><code>-inline-max-depth</code>؛</p>
</li>
<li>
<p><code>-inline-max-unroll</code>.</p>
</li>
</ul>
<p><strong>ولاحظ خصوصًا</strong> أن <code>-inline</code> ليس له المعنى الذي كان له في المترجم السابق أو في نمط <code>-Oclassic</code>. ففي الحالتين كان <code>-inline</code> في الواقع نوعًا من تقدير أساسي لمنفعة التضمين، أما في نمط التضمين في Flambda فهو يقابل قيدًا على البحث؛ وتقدير المنفعة مستقلّ كما وصفنا أعلاه.</p>
<p>وحين يبدأ التخمين تبدأ عتبة التضمين من القيمة التي يضبطها <code>-inline</code> (أو <code>-inline-toplevel</code> عند الاقتضاء، انظر أعلاه). وكلما اتُّخذ قرار تضمين تخميني نُقصت العتبة بمقدار حجم شيفرة الدالة المضمَّنة. فإن نفدت العتبة، عند الصفر أو دونه، لم يُجرَ أي تخمين آخر.</p>
<p>ويبدأ عمق التضمين من الصفر ويزيد واحدًا كلما نزل المضمِّن في دالة أخرى، ثم ينقص واحدًا كلما خرج منها. فإن تجاوز العمق القيمة التي يضبطها <code>-inline-max-depth</code> توقّف التخمين. وهذا المعامل مقصود ليكون شبكة أمان عامة في الحالات التي لا تتحكّم فيها عتبة التضمين في البحث تحكّمًا كافيًا.</p>
<p>وينطبق عمق فكّ الحلقات على الاستدعاءات داخل المجموعة العودية المشتركة نفسها من الدوال. وكلما أُجري تضمين لاستدعاء من هذا القبيل زاد العمق واحدًا عند فحص الجسم الناتج. فإن بلغ العمق الحدّ الذي يضبطه <code>-inline-max-unroll</code> توقّف التخمين.</p>
<h2 id="244-specialisation-التخصيص"><bdi>24.4 Specialisation </bdi>(التخصيص)</h2>
<p>قد يكتشف المضمِّن موضع استدعاء لدالة عودية يُعرف فيه شيء عن الوسائط: مثلًا قد تكون مساوية لمتغيّرات أخرى في النطاق الحالي. وفي هذه الحالة قد يكون من المفيد <em>تخصيص</em> الدالة لتلك الوسائط. ويُفعل ذلك بنسخ تعريف الدالة (وكل دالة أخرى مشمولة في أي تعريف عودي مشترك) وتدوين المعلومات الإضافية عن الوسائط. وتُعرف الوسائط المعزَّزة بهذه المعلومات باسم <em>الوسائط المتخصّصة</em>. وللحرص على ألّا يُجرى التخصيص بلا جدوى، لا تُخصَّص الوسائط إلا إذا أمكن إثبات أنها <em>ثابتة</em>: أي إنها لا تتغيّر أبدًا خلال تنفيذ الدوال العودية نفسها.</p>
<p>وما لم يلغِ ذلك سمةٌ (انظر أدناه)، لا يُحاول تخصيص الدالة إذا:</p>
<ul>
<li>
<p>كان المترجم في نمط <code>-Oclassic</code>؛</p>
</li>
<li>
<p>لم تكن الدالة عودية بوضوح؛</p>
</li>
<li>
<p>لم تكن الدالة مغلقة.</p>
</li>
</ul>
<p>ويستطيع المترجم إثبات ثبات وسائط الدوال عبر دوال متعدّدة داخل مجموعة عودية (وإن كان في ذلك بعض القيود، كما يبيّن المثال أدناه).</p>
<p>وينبغي ملاحظة أن تمريرة <em>إلغاء تعليب الإغلاقات</em> (انظر أدناه) قد تُدخل وسائط متخصّصة على دوال غير عودية. (ولا يفعل ذلك أي موضع آخر في المترجم حاليًا.)</p>
<h5><bdi>Example: the well-known List.iter function </bdi>(مثال: الدالة الشهيرة List.iter)</h5>
<p>قد تُكتب هذه الدالة هكذا:</p>
<pre><code class="language-text">let rec iter f l =
  match l with
  | [] -&gt; ()
  | h :: t -&gt;
    f h;
    iter f t
</code></pre>
<p>وتُستعمل هكذا:</p>
<pre><code class="language-text">let print_int x =
  print_endline (Int.to_string x)

let run xs =
  iter print_int (List.rev xs)
</code></pre>
<p>والوسيطة <code>f</code> للدالة <code>iter</code> ثابتة، فيمكن تخصيص الدالة:</p>
<pre><code class="language-text">let run xs =
  let rec iter&#x27; f l =
    (* The compiler knows: f holds the same value as foo throughout iter&#x27;. *)
    match l with
    | [] -&gt; ()
    | h :: t -&gt;
      f h;
      iter&#x27; f t
  in
  iter&#x27; print_int (List.rev xs)
</code></pre>
<p>يدوّن المترجم أن الوسيطة <code>f</code> للدالة <code>iter’</code> متخصّصة إلى الإغلاق الثابت <code>print_int</code>. وهذا يعني أن جسم <code>iter’</code> قد يُبسَّط:</p>
<pre><code class="language-text">let run xs =
  let rec iter&#x27; f l =
    (* The compiler knows: f holds the same value as foo throughout iter&#x27;. *)
    match l with
    | [] -&gt; ()
    | h :: t -&gt;
      print_int h;  (* this is now a direct call *)
      iter&#x27; f t
  in
  iter&#x27; print_int (List.rev xs)
</code></pre>
<p>والاستدعاء إلى <code>print_int</code> قابل فعلًا للتضمين:</p>
<pre><code class="language-text">let run xs =
  let rec iter&#x27; f l =
    (* The compiler knows: f holds the same value as foo throughout iter&#x27;. *)
    match l with
    | [] -&gt; ()
    | h :: t -&gt;
      print_endline (Int.to_string h);
      iter&#x27; f t
  in
  iter&#x27; print_int (List.rev xs)
</code></pre>
<p>والوسيطة المتخصّصة غير المستعملة <code>f</code> يمكن الآن إزالتها، فيبقى:</p>
<pre><code class="language-text">let run xs =
  let rec iter&#x27; l =
    match l with
    | [] -&gt; ()
    | h :: t -&gt;
      print_endline (Int.to_string h);
      iter&#x27; t
  in
  iter&#x27; (List.rev xs)
</code></pre>
<h5><bdi>Aside on invariant parameters. </bdi>(استطراد حول المعاملات الثابتة.)</h5>
<p>لا يستطيع المترجم حاليًا كشف الثبات في حالات مثل الآتية.</p>
<pre><code class="language-text">let rec iter_swap f g l =
  match l with
  | [] -&gt; ()
  | 0 :: t -&gt;
    iter_swap g f l
  | h :: t -&gt;
    f h;
    iter_swap f g t
</code></pre>
<h3 id="2441-assessment-of-specialisation-benefit-تقدير-منفعة-التخصيص"><bdi>24.4.1 Assessment of specialisation benefit </bdi>(تقدير منفعة التخصيص)</h3>
<p>يُقدَّر منفعة التخصيص بطريقة مشابهة لتقدير منفعة التضمين. فمعلومات الوسائط المتخصّصة قد تعني أن جسم الدالة التي تُخصَّص قابل للتبسيط: وتُجمع العمليات المُزالة في منفعة. ثم يُقدَّر ذلك، مع حجم تعريف الدالة المنسوخ (المتخصّص)، مقابل حجم الاستدعاء إلى الدالة الأصلية.</p>
<h2 id="245-default-settings-of-parameters-الإعدادات-الافتراضية-للمعاملات"><bdi>24.5 Default settings of parameters </bdi>(الإعدادات الافتراضية للمعاملات)</h2>
<p>الإعدادات الافتراضية (حين لا يُستعمل <code>-Oclassic</code>) هي جولة تحسين واحدة بالمعاملات الآتية.</p>
<table>
<thead>
<tr>
<th><strong>المعامل</strong></th>
<th><strong>الإعداد</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>-inline</code></td>
<td>10</td>
</tr>
<tr>
<td><code>-inline-branch-factor</code></td>
<td>0.1</td>
</tr>
<tr>
<td><code>-inline-alloc-cost</code></td>
<td>7</td>
</tr>
<tr>
<td><code>-inline-branch-cost</code></td>
<td>5</td>
</tr>
<tr>
<td><code>-inline-call-cost</code></td>
<td>5</td>
</tr>
<tr>
<td><code>-inline-indirect-cost</code></td>
<td>4</td>
</tr>
<tr>
<td><code>-inline-prim-cost</code></td>
<td>3</td>
</tr>
<tr>
<td><code>-inline-lifting-benefit</code></td>
<td>1300</td>
</tr>
<tr>
<td><code>-inline-toplevel</code></td>
<td>160</td>
</tr>
<tr>
<td><code>-inline-max-depth</code></td>
<td>1</td>
</tr>
<tr>
<td><code>-inline-max-unroll</code></td>
<td>0</td>
</tr>
<tr>
<td><code>-unbox-closures-factor</code></td>
<td>10</td>
</tr>
</tbody>
</table>
<h3 id="2451-settings-at-o2-optimisation-level-الإعدادات-عند-مستوى-التحسين-o2"><bdi>24.5.1 Settings at -O2 optimisation level </bdi>(الإعدادات عند مستوى التحسين -O2)</h3>
<p>عند تحديد <code>-O2</code> تُجرى جولتا تحسين. تستعمل الجولة الأولى المعاملات الافتراضية (انظر أعلاه)، وتستعمل الثانية المعاملات الآتية.</p>
<table>
<thead>
<tr>
<th><strong>المعامل</strong></th>
<th><strong>الإعداد</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>-inline</code></td>
<td>25</td>
</tr>
<tr>
<td><code>-inline-branch-factor</code></td>
<td>كالافتراضي</td>
</tr>
<tr>
<td><code>-inline-alloc-cost</code></td>
<td>ضعف الافتراضي</td>
</tr>
<tr>
<td><code>-inline-branch-cost</code></td>
<td>ضعف الافتراضي</td>
</tr>
<tr>
<td><code>-inline-call-cost</code></td>
<td>ضعف الافتراضي</td>
</tr>
<tr>
<td><code>-inline-indirect-cost</code></td>
<td>ضعف الافتراضي</td>
</tr>
<tr>
<td><code>-inline-prim-cost</code></td>
<td>ضعف الافتراضي</td>
</tr>
<tr>
<td><code>-inline-lifting-benefit</code></td>
<td>كالافتراضي</td>
</tr>
<tr>
<td><code>-inline-toplevel</code></td>
<td>400</td>
</tr>
<tr>
<td><code>-inline-max-depth</code></td>
<td>2</td>
</tr>
<tr>
<td><code>-inline-max-unroll</code></td>
<td>كالافتراضي</td>
</tr>
<tr>
<td><code>-unbox-closures-factor</code></td>
<td>كالافتراضي</td>
</tr>
</tbody>
</table>
<h3 id="2452-settings-at-o3-optimisation-level-الإعدادات-عند-مستوى-التحسين-o3"><bdi>24.5.2 Settings at -O3 optimisation level </bdi>(الإعدادات عند مستوى التحسين -O3)</h3>
<p>عند تحديد <code>-O3</code> تُجرى ثلاث جولات تحسين. الجولتان الأولى والثانية كما في <code>-O2</code>، وتستعمل الجولة الثالثة المعاملات الآتية.</p>
<table>
<thead>
<tr>
<th><strong>المعامل</strong></th>
<th><strong>الإعداد</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>-inline</code></td>
<td>50</td>
</tr>
<tr>
<td><code>-inline-branch-factor</code></td>
<td>كالافتراضي</td>
</tr>
<tr>
<td><code>-inline-alloc-cost</code></td>
<td>ثلاثة أمثال الافتراضي</td>
</tr>
<tr>
<td><code>-inline-branch-cost</code></td>
<td>ثلاثة أمثال الافتراضي</td>
</tr>
<tr>
<td><code>-inline-call-cost</code></td>
<td>ثلاثة أمثال الافتراضي</td>
</tr>
<tr>
<td><code>-inline-indirect-cost</code></td>
<td>ثلاثة أمثال الافتراضي</td>
</tr>
<tr>
<td><code>-inline-prim-cost</code></td>
<td>ثلاثة أمثال الافتراضي</td>
</tr>
<tr>
<td><code>-inline-lifting-benefit</code></td>
<td>كالافتراضي</td>
</tr>
<tr>
<td><code>-inline-toplevel</code></td>
<td>800</td>
</tr>
<tr>
<td><code>-inline-max-depth</code></td>
<td>3</td>
</tr>
<tr>
<td><code>-inline-max-unroll</code></td>
<td>1</td>
</tr>
<tr>
<td><code>-unbox-closures-factor</code></td>
<td>كالافتراضي</td>
</tr>
</tbody>
</table>
<h2 id="246-manual-control-of-inlining-and-specialisation-التحكم-اليدوي-في-التضمين-والتخصيص"><bdi>24.6 Manual control of inlining and specialisation </bdi>(التحكّم اليدوي في التضمين والتخصيص)</h2>
<p>إن ثبت عناد المضمِّن ورفض تضمين دالة معيّنة، أو إن لم تكن قرارات التضمين الملاحَظة مُرضية للمبرمج لسبب آخر، أمكن للمبرمج أن يفرض سلوك التضمين مباشرةً في الشيفرة المصدرية. ومن الأمثلة التي قد يكون هذا ملائمًا فيها أن يعرف المبرمج، لا المترجم، أن استدعاء دالة معيّن على مسار شيفرة بارد. وقد يكون مرغوبًا منع تضمين الدالة حتى يبقى حجم الشيفرة على المسار الساخن أصغر، فترتفع المحلّية.</p>
<p>ويُوجَّه المضمِّن بالسمات. وللدوال غير العودية (وفكّ الحلقات خطوة واحدة للدوال العودية، وإن كانت <code>@unroll</code> أوضح لهذا الغرض) يُدعم ما يأتي:</p>
<p><strong><code>@@inline always</code> أو <code>@@inline never</code></strong></p>
<p>تعلق هذه السمات بـ<em>تعريف</em> دالة أو موصِّل، وهي توجّه المضمِّن إلى التضمين دائمًا أو عدم التضمين أبدًا، بصرف النظر عن حساب الحجم/المنفعة. (وإن كانت الدالة عودية فُيستبدل الجسم ولا يُتّخذ أي إجراء خاص لموضع/مواضع الاستدعاء العودي.) و<code>@@inline</code> من دون وسيط مكافئ لـ <code>@@inline always</code>.</p>
<p><strong><code>@inlined always</code> أو <code>@inlined never</code></strong></p>
<p>تعلق هذه السمات بـ<em>تطبيق</em> دالة، وتوجّه المضمِّن بالمثل. وتتجاوز هذه السمات عند مواضع الاستدعاء أي سمة أخرى قد تكون موجودة على التعريف المقابل. و<code>@inlined</code> من دون وسيط مكافئ لـ <code>@inlined always</code>. أما <code>@@inlined hint</code> فمكافئ لـ <code>@@inline always</code> إلا أنه لا يثير التحذير 55 إذا لم يكن تطبيق الدالة قابلًا للتضمين.</p>
<p>وللدوال العودية فالسمات ذات الصلة هي:</p>
<p><strong><code>@@specialise always</code> أو <code>@@specialise never</code></strong></p>
<p>تعلق هذه السمة بتعريف دالة أو موصِّل، وهي توجّه المضمِّن إلى تخصيص الدالة دائمًا أو عدم تخصيصها أبدًا ما دامت لديه معرفة سياقية ملائمة، بصرف النظر عن حساب الحجم/المنفعة. و<code>@@specialise</code> من دون وسيط مكافئ لـ <code>@@specialise always</code>.</p>
<p><strong><code>@specialised always</code> أو <code>@specialised never</code></strong></p>
<p>تعلق هذه السمة بتطبيق دالة، وتوجّه المضمِّن بالمثل. وتتجاوز هذه السمة عند موضع الاستدعاء أي سمة أخرى قد تكون موجودة على التعريف المقابل. (ولاحظ أن الدالة لن تُخصَّص إلا إذا وُجد معامل ثابت واحد أو أكثر قيمته معلومة.) و<code>@specialised</code> من دون وسيط مكافئ لـ <code>@specialised always</code>.</p>
<p><strong><code>@unrolled</code></strong> <em>n</em></p>
<p>تعلق هذه السمة بتطبيق دالة وتأخذ دائمًا وسيطًا صحيحًا. وفي كل مرة يرى المضمِّن السمة يتصرّف كالآتي: إن كان <em>n</em> صفرًا أو أقلّ لم يحدث شيء. وإلا فإن الدالة المستدعاة تُستبدل عند موضع الاستدعاء بجسمها بعد إعادة كتابته بحيث تُوسم أي استدعاءات عودية لتلك الدالة <em>أو لأي دالة أخرى في المجموعة العودية المشتركة نفسها</em> بالسمة <code>unrolled(</code><em>n</em> − 1<code>)</code>. وقد يستمر التضمين على ذلك الجسم. ومن ثمّ يتصرّف <em>n</em> بوصفه «العمق الأقصى لفكّ الحلقات».</p>
<p>وسيصدر تحذير من المترجم إذا تبيّن استحالة إطاعة تعليمة من سمة <code>@inlined</code> أو <code>@specialised</code>.</p>
<h5><bdi>Example showing correct placement of attributes </bdi>(مثال يبيّن الوضع الصحيح للسمات)</h5>
<pre><code class="language-text">module F (M : sig type t end) = struct
  let[@inline never] bar x =
    x * 3

  let foo x =
    (bar [@inlined]) (42 + x)
end [@@inline never]

module X = F [@inlined] (struct type t = int end)
</code></pre>
<h2 id="247-simplification-التبسيط"><bdi>24.7 Simplification </bdi>(التبسيط)</h2>
<p>التبسيط، الذي يُجرى مقترنًا بالتضمين، ينشر معلومات (تُعرف باسم <em>التقريبات</em>) عمّا تحمله المتغيّرات من قيم وقت التشغيل. وتُتتبَّع أيضًا علاقات معيّنة بين المتغيّرات والرموز: فقد يُعرف مثلًا أن متغيّرًا ما يحمل دائمًا القيمة نفسها التي يحملها متغيّر آخر، أو قد يُعرف أن متغيّرًا ما يحمل دائمًا القيمة التي يشير إليها رمز ما.</p>
<p>وقد يساعد النشر في إزالة التخصيصات في حالات مثل:</p>
<pre><code class="language-text">let f x y =
  ...
  let p = x, y in
  ...
  ... (fst p) ... (snd p) ...
</code></pre>
<p>فالإسقاطان من <code>p</code> قد يُستبدلان باستعمالات للمتغيّرين <code>x</code> و<code>y</code>، مما قد يعني أن <code>p</code> يصبح غير مستعمل.</p>
<p>والنشر الذي تجريه تمريرة التبسيط مهم أيضًا لاكتشاف الدوال التي تتدفّق إلى مواضع الاستدعاء غير المباشر. وهذا قد يمكّن من تحويل تلك المواضع إلى مواضع استدعاء مباشر، فتصبح أهلًا لتحويل التضمين.</p>
<p>ولاحظ أنه لا تُنشر أي معلومات عن محتويات السلاسل، حتى في نمط <code>safe-string</code>، لأنه لا يمكن بعد ضمان أنها غير قابلة للتغيير في البرنامج بأكمله.</p>
<h2 id="248-other-code-motion-transformations-تحويلات-أخرى-لحركة-الشيفرة"><bdi>24.8 Other code motion transformations </bdi>(تحويلات أخرى لحركة الشيفرة)</h2>
<h3 id="2481-lifting-of-constants-رفع-الثوابت"><bdi>24.8.1 Lifting of constants </bdi>(رفع الثوابت)</h3>
<p>التعابير التي تتبيّن ثابتة تُرفع إلى روابط رموز، أي تُخصَّص ساكنًا في ملف الهدف، إذا كانت تُقيَّم إلى قيم معلَّبة. وقد تكون هذه الثوابت أعدادًا رقمية مباشرة، مثل عدد الفاصلة العائمة <code>42.0</code>، أو قيمًا أعقد مثل الإغلاقات الثابتة.</p>
<p>ورفع الثوابت إلى المستوى الأعلى يقلّل التخصيص وقت التشغيل.</p>
<p>ويهدف المترجم إلى مشاركة الثوابت المرفوعة إلى المستوى الأعلى بحيث لا تكون هناك تعريفات مكرّرة. لكن إذا كانت ملفات <code>.cmx</code> محجوبة عن المترجم فقد لا تكون المشاركة القصوى ممكنة.</p>
<h5><bdi>Notes about float arrays </bdi>(ملاحظات عن مصفوفات العوائم)</h5>
<p>تنطبق دلالات اللغة الآتية خصوصًا على مصفوفات العوائم الثابتة. (والمقصود بـ«مصفوفة عوائم ثابتة» مصفوفة تتكوّن كليًّا من أعداد فاصلة عائمة معلومة وقت الترجمة. والحالة الشائعة هي مكوّن حرفي مثل <code>[| 42.0; 43.0; |]</code>.)</p>
<ul>
<li>
<p>مصفوفات العوائم الثابتة على المستوى الأعلى قابلة للتغيير ولا تُشارَك أبدًا. (أي إنه لكل تعريف من هذا القبيل رمز متميّز في قسم البيانات من ملف الهدف يشير إلى المصفوفة.)</p>
</li>
<li>
<p>مصفوفات العوائم الثابتة خارج المستوى الأعلى قابلة للتغيير وتُنشأ في كل مرة يُقيَّم فيها التعبير. ويمكن التفكير في ذلك كعملية تأخذ مصفوفة غير قابلة للتغيير (لا اسم لها في الشيفرة المصدرية؛ ولنسمّها <em>المصفوفة المهيّئة</em>) وتنسخها إلى مصفوفة جديدة قابلة للتغيير.</p>
</li>
<li>
<p>إذا كان حجم المصفوفة أربعة أو أقلّ أنشأ التعبير كتلة جديدة وكتب القيم فيها واحدة واحدة، من دون أي إشارة إلى المصفوفة المهيّئة ككلّ.</p>
</li>
<li>
<p>وإلا رُفعت المصفوفة المهيّئة وأُخضعت لإجراء مشاركة الثوابت العادي؛ ويتكوّن إنشاء المصفوفة من نسخ المصفوفة المهيّئة جملةً إلى قيمة جديدة على كومة OCaml.</p>
</li>
</ul>
<h3 id="2482-lifting-of-toplevel-let-bindings-رفع-روابط-let-على-المستوى-الأعلى"><bdi>24.8.2 Lifting of toplevel let bindings </bdi>(رفع روابط let على المستوى الأعلى)</h3>
<p>قد تُرفع تعابير <code>let</code> على المستوى الأعلى إلى روابط رموز لضمان ألّا تُلتقط المتغيّرات المربوطة المقابلة بالإغلاقات. فإن تبيّن أن تعبير التعريف لربط معيّن ثابت رُبط بوصفه كذلك (والمصطلح التقني ربط <em>رمز-let</em>).</p>
<p>وإلا رُبط الرمز بكتلة <em>مخصَّصة سلفًا</em> (مخصَّصة ساكنًا) تحتوي حقلًا واحدًا. ووقت التشغيل يُقيَّم تعبير التعريف ويُملأ الحقل الأول من الكتلة بالقيمة الناتجة. وربط <em>رمز-تهيئة</em> هذا يسبّب إحالة غير مباشرة إضافية واحدة، لكنه يضمن، بفضل كون عنوان الرمز معلومًا وقت الترجمة، ألّا تُلتقط استعمالات القيمة بالإغلاقات.</p>
<p>وينبغي ملاحظة أن الكتل المقابلة لروابط رمز-تهيئة تبقى حيّة إلى الأبد، بفضل ورودها في جدول ساكن لجذور جامع القمامة داخل ملف الهدف. وهذا العمر الممدَّد للتعابير قد يكون مفاجئًا أحيانًا. فإن رُغب في إنشاء قيمة غير ثابتة (مثلًا عند كتابة اختبارات جامع القمامة) لا يكون لها هذا العمر الممدَّد، أمكن إنشاؤها واستعمالها داخل دالة، مع وسم موضع تطبيق تلك الدالة (وربما على المستوى الأعلى) أو تعريف الدالة نفسه بأنه غير قابل للتضمين أبدًا. وتمنع هذه التقنية رفع تعريف القيمة المعنية (بافتراض طبعًا أنها غير ثابتة).</p>
<h2 id="249-unboxing-transformations-تحويلات-إلغاء-التعليب"><bdi>24.9 Unboxing transformations </bdi>(تحويلات إلغاء التعليب)</h2>
<p>تتعلّق التحويلات في هذا القسم بتفكيك القيم <em>المعلَّبة</em> (أي غير المباشرة). وهي مقصودة في معظمها لتقليل التخصيص، وهو ما ينزع إلى إنتاج أداء وقت تشغيل أقلّ تباينًا وأصغر ذيولًا.</p>
<h3 id="2491-unboxing-of-closure-variables-إلغاء-تعليب-متغيرات-الإغلاقات"><bdi>24.9.1 Unboxing of closure variables </bdi>(إلغاء تعليب متغيّرات الإغلاقات)</h3>
<p>هذا التحويل مفعَّل ما لم يُمرَّر <code>-no-unbox-free-vars-of-closures</code>.</p>
<p>قد تكون المتغيّرات التي تظهر في بيئات الإغلاقات قيمًا معلَّبة هي نفسها. ومن ثمّ قد تُفكَّك إلى متغيّرات إغلاق أخرى، كل واحد منها يقابل إسقاطًا من المتغيّر أو المتغيّرات الأصلية. ويُسمّى هذا التحويل <em>إلغاء تعليب متغيّرات الإغلاقات</em> أو <em>إلغاء تعليب المتغيّرات الحرّة للإغلاقات</em>. ولا يُطبَّق إلا حين يكون هناك يقين معقول بأنه لا توجد استعمالات للمتغيّر الحرّ المعلَّب نفسه داخل أجسام الدوال المقابلة.</p>
<h5><bdi>Example: </bdi>(مثال:)</h5>
<p>في الشيفرة الآتية يلاحظ المترجم أن الإغلاق المُعاد من الدالة <code>f</code> يحتوي متغيّرًا <code>pair</code> (حرًّا في جسم <code>f</code>) يمكن تفكيكه إلى متغيّرين منفصلين.</p>
<pre><code class="language-text">let f x0 x1 =
  let pair = x0, x1 in
  Printf.printf &quot;foo\\n&quot;;
  fun y -&gt;
    fst pair + snd pair + y
</code></pre>
<p>وبعد بعض التبسيط نحصل على:</p>
<pre><code class="language-text">let f x0 x1 =
  let pair_0 = x0 in
  let pair_1 = x1 in
  Printf.printf &quot;foo\\n&quot;;
  fun y -&gt;
    pair_0 + pair_1 + y
</code></pre>
<p>ثم على:</p>
<pre><code class="language-text">let f x0 x1 =
  Printf.printf &quot;foo\\n&quot;;
  fun y -&gt;
    x0 + x1 + y
</code></pre>
<p>وهكذا أُزيل تخصيص الزوج.</p>
<p>ولا يعمل هذا التحويل إذا كان سيؤدّي إلى أن يحتوي الإغلاق على أكثر من ضعف عدد متغيّرات الإغلاق التي كان يحتويها قبل ذلك.</p>
<h3 id="2492-unboxing-of-specialised-arguments-إلغاء-تعليب-الوسائط-المتخصصة"><bdi>24.9.2 Unboxing of specialised arguments </bdi>(إلغاء تعليب الوسائط المتخصّصة)</h3>
<p>هذا التحويل مفعَّل ما لم يُمرَّر <code>-no-unbox-specialised-args</code>.</p>
<p>وقد يحدث أثناء الترجمة أن تصبح وسيطة ثابتة واحدة أو أكثر لدالة متخصّصة إلى قيمة معيّنة. وحين تكون هذه القيم معلَّبة هي نفسها فقد تُفكَّك الوسائط المتخصّصة المقابلة إلى وسائط أكثر تخصّصًا تقابل الإسقاطات من القيمة المعلَّبة التي تحدث داخل جسم الدالة. ويُسمّى هذا التحويل <em>إلغاء تعليب الوسائط المتخصّصة</em>. ولا يُطبَّق إلا حين يكون هناك يقين معقول بأن الوسيطة المعلَّبة نفسها غير مستعملة داخل الدالة.</p>
<p>وإن كانت الدالة المعنية مشمولة في مجموعة عودية فقد يُكرَّر إلغاء تعليب الوسائط المتخصّصة فورًا عبر المجموعة بناءً على تدفّق البيانات بين الوسائط الثابتة.</p>
<h5><bdi>Example: </bdi>(مثال:)</h5>
<p>بعد إعطاء الشيفرة الآتية سيضمّن المترجم <code>loop</code> في <code>f</code>، ثم يلاحظ أن <code>inv</code> ثابت وأنه دائمًا الزوج المتكوّن بإضافة <code>42</code> و<code>43</code> إلى الوسيطة <code>x</code> للدالة <code>f</code>.</p>
<pre><code class="language-text">let rec loop inv xs =
  match xs with
  | [] -&gt; fst inv + snd inv
  | x::xs -&gt; x + loop2 xs inv
and loop2 ys inv =
  match ys with
  | [] -&gt; 4
  | y::ys -&gt; y - loop inv ys

let f x =
  Printf.printf &quot;%d\\n&quot; (loop (x + 42, x + 43) [1; 2; 3])
</code></pre>
<p>وبما أن للدوال وسائط قليلة بما يكفي فستُضاف وسائط أكثر تخصّصًا. وبعد بعض التبسيط نحصل على:</p>
<pre><code class="language-text">let f x =
  let rec loop&#x27; xs inv_0 inv_1 =
    match xs with
    | [] -&gt; inv_0 + inv_1
    | x::xs -&gt; x + loop2&#x27; xs inv_0 inv_1
  and loop2&#x27; ys inv_0 inv_1 =
    match ys with
    | [] -&gt; 4
    | y::ys -&gt; y - loop&#x27; ys inv_0 inv_1
  in
  Printf.printf &quot;%d\\n&quot; (loop&#x27; [1; 2; 3] (x + 42) (x + 43))
</code></pre>
<p>وقد أُزيل تخصيص الزوج داخل <code>f</code>. (وبما أن الإغلاقين للدالتين <code>loop’</code> و<code>loop2’</code> ثابتان فسيُرفعان أيضًا إلى المستوى الأعلى من دون جزاء تخصيص وقت التشغيل. وكان ذلك سيحدث أيضًا من دون إجراء تحويل إلغاء تعليب الوسائط المتخصّصة.)</p>
<p>ولا يُدخل تحويل إلغاء تعليب الوسائط المتخصّصة تخصيصًا إضافيًّا أبدًا.</p>
<p>ولن يلغي التحويل تعليب الوسائط إذا كان سيؤدّي إلى أن تصبح للدالة الأصلية وسائط كثيرة بما يكفي لتعطيل تحسين الاستدعاء الذَّيْلي.</p>
<p>ويُنفَّذ التحويل بإنشاء دالة غلاف تقبل الوسائط الأصلية. وفي أثناء ذلك تُعاد تسمية الدالة الأصلية وتُضاف وسائط إضافية تقابل الوسائط المتخصّصة غير المعلَّبة؛ وتُستدعى هذه الدالة الجديدة من الغلاف. ثم يُضمَّن الغلاف عند مواضع الاستدعاء المباشر. بل إن جميع مواضع الاستدعاء ستكون مباشرة ما لم يكن <code>-unbox-closures</code> مستعملًا، لأن المترجم سيكون قد ولّدها حين خصّص الدالة أصلًا. (وفي حالة <code>-unbox-closures</code> قد تظهر دوال أخرى بوسائط متخصّصة؛ وفي هذه الحالة قد تكون هناك استدعاءات غير مباشرة، وستتحمّل جزاءً صغيرًا بسبب ارتدادها عبر الغلاف. وتقنية <em>بدائل الاستدعاء المباشر</em> المستعملة في <code>-unbox-closures</code> لا يستعملها تحويل إلغاء تعليب الوسائط المتخصّصة.)</p>
<h3 id="2493-unboxing-of-closures-إلغاء-تعليب-الإغلاقات"><bdi>24.9.3 Unboxing of closures </bdi>(إلغاء تعليب الإغلاقات)</h3>
<p>هذا التحويل <em>غير</em> مفعَّل افتراضيًا. ويمكن تفعيله بالخيار <code>-unbox-closures</code>.</p>
<p>يستبدل التحويل متغيّرات الإغلاق بوسائط متخصّصة، والهدف أن تصبح إغلاقات أكثر مغلقة. وهو ينطبق خصوصًا، بوصفه وسيلة لتقليل التخصيص، حيث لا يمكن تضمين الدالة المعنية أو تخصيصها. فمثلًا قد تكون دالة غير عودية أكبر من أن تُضمَّن؛ أو قد لا تعرض دالة عودية أي فرص للتخصيص لأن وسيطتها الوحيدة من النوع <code>unit</code> مثلًا.</p>
<p>وفي الوقت الحاضر قد يكون هناك جزاء صغير في أداء وقت التشغيل الفعلي حين يُفعَّل هذا التحويل، وإن كان قد يُحصل على أداء أكثر استقرارًا بسبب قلّة التخصيص. ويُنصح المطوّرون بالتجريب لتحديد ما إذا كان الخيار مفيدًا لشيفرتهم. (ويُتوقّع أن يصبح تدارك تدهور الأداء ممكنًا في المستقبل.)</p>
<h5><bdi>Simple example: </bdi>(مثال بسيط:)</h5>
<p>في الشيفرة الآتية (التي قد تحدث عادةً حين تكون <code>g</code> أكبر من أن تُضمَّن) تُبلَّغ قيمة <code>x</code> عادةً إلى تطبيق الدالة <code>+</code> عبر إغلاق <code>g</code>.</p>
<pre><code class="language-text">let f x =
  let g y =
    x + y
  in
  (g [@inlined never]) 42
</code></pre>
<p>يؤدّي إلغاء تعليب الإغلاق إلى تمرير قيمة <code>x</code> داخل <code>g</code> بوصفها وسيطة إلى <code>g</code> بدلًا من تمريرها عبر إغلاقها. وهذا يعني أن إغلاق <code>g</code> يصبح ثابتًا ويمكن رفعه إلى المستوى الأعلى، فيُزال التخصيص وقت التشغيل.</p>
<p>ويُنفَّذ التحويل بإضافة دالة غلاف جديدة على النمط المستعمل عند إلغاء تعليب الوسائط المتخصّصة. فمتغيّرات الإغلاق تبقى حرّة في الغلاف، لكن المقصود أن تُمرَّر القيم ذات الصلة مباشرةً إلى الدالة الرئيسية عبر الوسائط المتخصّصة الجديدة حين يُضمَّن الغلاف عند مواضع الاستدعاء المباشر.</p>
<p>وإضافة مثل هذا الغلاف ستُضرّ بالاستدعاءات غير المباشرة إلى الدالة (التي قد توجد في مواضع اعتباطية؛ وتذكّر أن هذا التحويل لا يُطبَّق مثلًا على الدوال التي ولّدها المترجم نتيجةً للتخصيص وحدها) لأن هذه الاستدعاءات سترتدّ عبر الغلاف. وللتخفيف من ذلك، إن كانت الدالة صغيرة بما يكفي مقارنةً بعدد المتغيّرات الحرّة المُزالة، فسيُنسخها التحويل للحصول على نسختين: الأصلية (المستعملة للاستدعاءات غير المباشرة، إذ لا يمكننا فعل أفضل) وزوج الغلاف/الدالة المعاد كتابتها كما وصف في الفقرة السابقة. ولن يُستعمل زوج الغلاف/الدالة المعاد كتابتها إلا عند مواضع الاستدعاء المباشر للدالة. (ويعرف الغلاف في هذه الحالة باسم <em>بديل الاستدعاء المباشر</em>، لأنه يحلّ محلّ دالة أخرى، هي النسخة غير المتغيّرة المستعملة للاستدعاءات غير المباشرة، عند مواضع الاستدعاء المباشر.)</p>
<p>ويمكن استعمال خيار سطر الأوامر <code>-unbox-closures-factor</code>، الذي يأخذ عددًا صحيحًا، لتعديل النقطة التي تُعدّ عندها الدالة كبيرة بما يكفي لتكون غير أهل للنسخ. وتُحجَّم منفعة النسخ بالعدد الصحيح قبل تقييمها مقابل الحجم.</p>
<h5><bdi>Harder example: </bdi>(مثال أعقد:)</h5>
<p>في الشيفرة الآتية يوجد متغيّران إغلاق من شأنهما عادةً إحداث تخصيصات إغلاق. أحدهما اسمه <code>fv</code> ويظهر داخل الدالة <code>baz</code>؛ والآخر اسمه <code>z</code> ويظهر داخل الدالة <code>bar</code>. وفي هذا المثال اللعبي (والمتطوّر مع ذلك) نستعمل السمة مرة أخرى لمحاكاة الحالة النمطية التي تكون فيها الوسيطة الأولى للدالة <code>baz</code> أكبر من أن تُضمَّن.</p>
<pre><code class="language-text">let foo c =
  let rec bar zs fv =
    match zs with
    | [] -&gt; []
    | z::zs -&gt;
      let rec baz f = function
        | [] -&gt; []
        | a::l -&gt; let r = fv + ((f [@inlined never]) a) in r :: baz f l
      in
      (map2 (fun y -&gt; z + y) [z; 2; 3; 4]) @ bar zs fv
  in
  Printf.printf &quot;%d&quot; (List.length (bar [1; 2; 3; 4] c))
</code></pre>
<p>والشيفرة الناتجة من تطبيق <code>-O3 -unbox-closures</code> على هذه الشيفرة تمرّر المتغيّرات الحرّة عبر وسائط الدوال لإزالة كل تخصيص الإغلاقات في هذا المثال (فيما عدا أي تخصيص قد يحدث داخل <code>printf</code>).</p>
<h2 id="2410-removal-of-unused-code-and-values-إزالة-الشيفرة-والقيم-غير-المستعملة"><bdi>24.10 Removal of unused code and values </bdi>(إزالة الشيفرة والقيم غير المستعملة)</h2>
<h3 id="24101-removal-of-redundant-let-expressions-إزالة-تعابير-let-الزائدة"><bdi>24.10.1 Removal of redundant let expressions </bdi>(إزالة تعابير let الزائدة)</h3>
<p>تزيل تمريرة التبسيط روابط <code>let</code> غير المستعملة ما دامت تعابير التعريف المقابلة لها «بلا آثار». وانظر قسم «معالجة الآثار» أدناه للتعريف الدقيق لهذا المصطلح.</p>
<h3 id="24102-removal-of-redundant-program-constructs-إزالة-بنى-البرنامج-الزائدة"><bdi>24.10.2 Removal of redundant program constructs </bdi>(إزالة بنى البرنامج الزائدة)</h3>
<p>هذا التحويل مشابه لإزالة تعابير <code>let</code> التي تكون تعابير تعريفها بلا آثار. لكنه يعمل على روابط الرموز بدلًا من ذلك، فيزيل منها ما لا آثار له.</p>
<h3 id="24103-removal-of-unused-arguments-إزالة-الوسائط-غير-المستعملة"><bdi>24.10.3 Removal of unused arguments </bdi>(إزالة الوسائط غير المستعملة)</h3>
<p>هذا التحويل مفعَّل افتراضيًا للوسائط المتخصّصة وحدها. ويمكن تفعيله لجميع الوسائط بالخيار <code>-remove-unused-arguments</code>.</p>
<p>وتحلّل التمريرة الدوال لتحديد الوسائط غير المستعملة. ويُنفَّذ الإزالة بإنشاء دالة غلاف، تُضمَّن عند كل موضع استدعاء مباشر، تقبل الوسائط الأصلية ثم تتخلّص من غير المستعملة منها قبل استدعاء الدالة الأصلية. ومن ثمّ قد يكون هذا التحويل ضارًّا إذا كانت الدالة الأصلية تُستدعى عادةً استدعاءً غير مباشر، لأن هذه الاستدعاءات سترتدّ الآن عبر الغلاف. (وتقنية <em>بدائل الاستدعاء المباشر</em> المستعملة لتقليل هذا الجزاء أثناء إلغاء تعليب متغيّرات الإغلاقات (انظر أعلاه) لا تنطبق بعد على التمريرة التي تزيل الوسائط غير المستعملة.)</p>
<h3 id="24104-removal-of-unused-closure-variables-إزالة-متغيرات-الإغلاق-غير-المستعملة"><bdi>24.10.4 Removal of unused closure variables </bdi>(إزالة متغيّرات الإغلاق غير المستعملة)</h3>
<p>يُجري هذا التحويل تحليلًا عبر وحدة الترجمة بأكملها لتحديد ما إذا كانت توجد متغيّرات إغلاق لا تُستعمل أبدًا، ثم تُزال تلك المتغيّرات. (ولاحظ أن ذلك لا بدّ أن يكون تحليلًا للوحدة بأكملها لأن إسقاط متغيّر إغلاق من إغلاق معيّن قد يكون انتشر إلى موضع اعتباطي في الشيفرة بسبب التضمين.)</p>
<h2 id="2411-other-code-transformations-تحويلات-أخرى-للشيفرة"><bdi>24.11 Other code transformations </bdi>(تحويلات أخرى للشيفرة)</h2>
<h3 id="24111-transformation-of-non-escaping-references-into-mutable-variables-تحويل-المراجع-غير-الهاربة-إلى-متغيرات-قابلة-للتغيير"><bdi>24.11.1 Transformation of non-escaping references into mutable variables </bdi>(تحويل المراجع غير الهاربة إلى متغيّرات قابلة للتغيير)</h3>
<p>يُجري Flambda تحليلًا بسيطًا مشابهًا لما يُجرى في مواضع أخرى من المترجم، يمكنه تحويل المراجع <code>ref</code> إلى متغيّرات قابلة للتغيير قد تُحفظ بعدها في السجلات (أو على المكدّس عند الاقتضاء) بدلًا من تخصيصها على كومة OCaml. ولا يحدث ذلك إلا ما دام يمكن إثبات أن المرجع المعني لا يهرب من نطاق تعريفه.</p>
<h3 id="24112-substitution-of-closure-variables-for-specialised-arguments-استبدال-متغيرات-الإغلاق-بالوسائط-المتخصصة"><bdi>24.11.2 Substitution of closure variables for specialised arguments </bdi>(استبدال متغيّرات الإغلاق بالوسائط المتخصّصة)</h3>
<p>يكتشف هذا التحويل متغيّرات إغلاق يُعرف أنها مساوية لوسائط متخصّصة. فتُستبدل تلك المتغيّرات بالوسائط المتخصّصة؛ وبعدها يمكن إزالة متغيّرات الإغلاق بتمريرة «إزالة متغيّرات الإغلاق غير المستعملة» (انظر أدناه).</p>
<h2 id="2412-treatment-of-effects-معالجة-الآثار"><bdi>24.12 Treatment of effects </bdi>(معالجة الآثار)</h2>
<p>تصنّف محسّنات Flambda التعابير لتحديد ما إذا كان التعبير:</p>
<ul>
<li>
<p>لا يحتاج إلى تقييم أصلًا؛ و/أو</p>
</li>
<li>
<p>يجوز نسخه.</p>
</li>
</ul>
<p>ويُفعل ذلك بتكوين أحكام على <em>الآثار</em> و<em>الآثار المشتركة</em> التي قد تُجرى لو نُفّذ التعبير. فالآثار تتحدّث عن كيفية تأثير التعبير في العالم؛ والآثار المشتركة تتحدّث عن كيفية تأثير العالم في التعبير.</p>
<p>وتُصنّف الآثار كما يأتي:</p>
<p><strong>بلا آثار:</strong></p>
<p>لا يغيّر التعبير الحالة الملاحَظة للعالم. فمثلًا يجب ألّا يكتب إلى أي مخزن قابل للتغيير، ولا يستدعي دوالً خارجية اعتباطية، ولا يغيّر تدفّق التحكّم (مثلًا بإثارة استثناء). ولاحظ أن التخصيص <em>لا</em> يُصنَّف «بلا آثار» (انظر أدناه). ويُفترض في المترجم أن التعابير بلا آثار، التي لا تُستعمل نتائجها، يجوز إزالتها. (ويحدث ذلك عادةً حين يكون التعبير المعني تعبير تعريف لـ<code>let</code>؛ وفي هذه الحالات يُزال تعبير <code>let</code>.) ويُفترض كذلك أن هذه التعابير بلا آثار يجوز نسخها (ومن ثمّ قد تُنفَّذ أكثر من مرة). والاستثناءات الناشئة عند نقاط التخصيص، مثل «نفاد الذاكرة» أو الاستثناءات المنشورة من المنهيات أو معالجات الإشارات، تُعامل معاملة «آثار من الأثير» ومن ثمّ تُهمَل في تحديدنا هنا لوجود الأثر. وكذلك العمليات على الفاصلة العائمة التي قد تسبّب مصائد عتاد على بعض المنصّات.</p>
<p><strong>آثار توليدية فقط:</strong></p>
<p>لا يغيّر التعبير الحالة الملاحَظة للعالم إلا بما قد يؤثّر في حالة جامع القمامة بإجراء تخصيص. والتعابير التي لها آثار توليدية فقط ولا تُستعمل نتائجها يجوز للمترجم إزالتها. لكنها، بخلاف التعابير «بلا آثار»، لن تكون أهلًا للنسخ أبدًا.</p>
<p><strong>آثار اعتباطية:</strong></p>
<p>كل التعابير الأخرى.</p>
<p>وهناك تصنيف واحد للآثار المشتركة:</p>
<p><strong>بلا آثار مشتركة:</strong></p>
<p>لا يلاحظ التعبير آثار التعابير الأخرى (بالمعنى الموصوف أعلاه). فمثلًا يجب ألّا يقرأ من أي مخزن قابل للتغيير ولا يستدعي دوالً خارجية اعتباطية.</p>
<p>ويُفترض في المترجم أن التعابير التي لا آثار لها ولا آثار مشتركة يجوز إعادة ترتيبها بالنسبة إلى تعابير أخرى، رهنًا بتبعيات البيانات.</p>
<h2 id="2413-compilation-of-statically-allocated-modules-ترجمة-الوحدات-المخصصة-ساكنا"><bdi>24.13 Compilation of statically-allocated modules </bdi>(ترجمة الوحدات المخصَّصة ساكنًا)</h2>
<p>تترجمة الوحدات القابلة للتخصيص الساكن (مثلًا الوحدة المقابلة لوحدة ترجمة كاملة، بخلاف وحدة من المرتبة الأولى تعتمد على قيم تُحسب وقت التشغيل) تتبع مبدئيًا الاستراتيجية المستعملة للشيفرة البايتية: متتالية من روابط <code>let</code>، قد تتخلّلها آثار اعتباطية، تحيط بإنشاء سجلّ يصبح كتلة الوحدة. ثم يتبع ذلك التحويل الخاص بـ Flambda: تُرفع هذه الروابط إلى رموز على المستوى الأعلى، كما وصف أعلاه.</p>
<h2 id="2414-inhibition-of-optimisation-تعطيل-التحسين"><bdi>24.14 Inhibition of optimisation </bdi>(تعطيل التحسين)</h2>
<p>خصوصًا عند كتابة أجنحة قياس أداء تشغّل خوارزميات بلا آثار جانبية في حلقات، قد يُلاحَظ أن المحسّن يُغفل الشيفرة التي تُقاس تمامًا. ويمكن منع هذا السلوك باستعمال الدالة <code>Sys.opaque_identity</code> (التي تتصرّف فعلًا كدالة OCaml عادية ولا تملك أي دلالة «سحرية»). وينبغي مراجعة توثيق الوحدة <code>Sys</code> لمزيد من التفصيل.</p>
<h2 id="2415-use-of-unsafe-operations-استعمال-العمليات-غير-الآمنة"><bdi>24.15 Use of unsafe operations </bdi>(استعمال العمليات غير الآمنة)</h2>
<p>يعني سلوك تمريرة التبسيط في Flambda أن عمليات غير آمنة معيّنة، قد تكون آمنة من دون Flambda أو مع إصدارات سابقة من المترجم، لا يجوز استعمالها. والمقصود بذلك خصوصًا الدوال الموجودة في الوحدة <code>Obj</code>.</p>
<p>وعلى وجه الخصوص يُحرَّم تغيير أي قيمة (مثلًا باستعمال <code>Obj.set_field</code> أو <code>Obj.set_tag</code>) غير قابلة للتغيير. (والقيم المُعادة من وصلات C تُعامل دائمًا كقابلة للتغيير.) وسيصدر المترجم التحذير 59 إذا كشف كتابة من هذا القبيل، لكنه لا يستطيع التحذير في جميع الحالات. وهذا مثال على شيفرة ستثير التحذير:</p>
<pre><code class="language-text">let f x =
  let a = 42, x in
  (Obj.magic a : int ref) := 1;
  fst a
</code></pre>
<p>وسبب كون هذا غير آمن أن تمريرة التبسيط تعتقد أن <code>fst a</code> يحمل القيمة <code>42</code>؛ ولا بدّ أن يكون كذلك فعلًا، ما لم تكن سلامة الأنواع قد خُرقت بعمليات غير آمنة.</p>
<p>وإذا لزم أن تُكتب شيفرة تثير التحذير 59، وكانت الشيفرة معروفة بأنها صحيحة فعلًا (بأي تعريف للصحة)، أمكن استعمال <code>Sys.opaque_identity</code> لتغليف القيمة قبل إجراء العمليات غير الآمنة عليها. ويجب توخّي حذر شديد عند فعل ذلك لضمان إضافة العتامة في الموضع الصحيح. ويجب التأكيد على أن هذا الاستعمال لـ <code>Sys.opaque_identity</code> مخصّص للحالات <strong>الاستثنائية</strong> فقط، ولا ينبغي استعماله في الشيفرة العادية ولا لمحاولة توجيه المحسّن.</p>
<p>فمثلًا، هذه الشيفرة ستعيد العدد الصحيح <code>1</code>:</p>
<pre><code class="language-text">let f x =
  let a = Sys.opaque_identity (42, x) in
  (Obj.magic a : int ref) := 1;
  fst a
</code></pre>
<p>لكن الشيفرة الآتية ستعيد <code>42</code> مع ذلك:</p>
<pre><code class="language-text">let f x =
  let a = 42, x in
  Sys.opaque_identity (Obj.magic a : int ref) := 1;
  fst a
</code></pre>
<p>وقد تكشف مستويات التضمين العالية التي يجريها Flambda أخطاءً في شيفرة كان يُظنّ سابقًا أنها صحيحة. فاحترس مثلًا من إضافة تعليقات أنواع تدّعي أن قيمة قابلة للتغيير ما هي دائمًا مباشرة، إن كان ممكنًا لعملية غير آمنة أن تحدّثها إلى قيمة معلَّبة.</p>
<h2 id="2416-glossary-المعجم"><bdi>24.16 Glossary </bdi>(المعجم)</h2>
<p>يُستعمل المصطلح الآتي في هذا الفصل من الدليل.</p>
<p><strong>موضع الاستدعاء</strong></p>
<p>انظر <em>موضع الاستدعاء المباشر</em> و<em>موضع الاستدعاء غير المباشر</em> أدناه.</p>
<p><strong>دالة مغلقة</strong></p>
<p>دالة لا يحتوي جسمها متغيّرات حرّة إلا وسائطها وأي متغيّرات مربوطة بدوال أخرى في التعريف نفسه (الذي قد يكون عوديًا مشتركًا).</p>
<p><strong>إغلاق</strong></p>
<p>التمثيل وقت التشغيل لدالة، ويشمل مؤشرات إلى شيفرة الدالة مع قيم أي متغيّرات تُستعمل في جسم الدالة لكنها معرَّفة فعلًا خارجها في النطاق المحيط. وقيم هذه المتغيّرات، التي تُعرف مجتمعةً باسم <em>البيئة</em>، لازمة لأن الدالة قد تُستدعى من موضع لم تعد فيه الربوط الأصلية لهذه المتغيّرات في النطاق. ومجموعة دوالّ قد تكون عودية مشتركة معرَّفة بـ <em>let rec</em> تتشارك إغلاقًا واحدًا. (ملاحظة للمطوّرين: في الشيفرة المصدرية لـ Flambda يقابل <em>الإغلاق</em> دالة واحدة دائمًا؛ ويشير <em>طقم الإغلاقات</em> إلى مجموعة منها.)</p>
<p><strong>متغيّر إغلاق</strong></p>
<p>عضو من البيئة المحفوظة داخل إغلاق دالة معيّنة.</p>
<p><strong>ثابت</strong></p>
<p>كيان ما (عادةً تعبير) قيمته معلومة للمترجم وقت الترجمة. وقد تكون الثباتية صريحة في الشيفرة المصدرية أو مستنتجة من محسّنات Flambda.</p>
<p><strong>إغلاق ثابت</strong></p>
<p>إغلاق مخصَّص ساكنًا في ملف هدف. ويكاد يكون من المؤكد دائمًا أن جزء البيئة في مثل هذا الإغلاق فارغ.</p>
<p><strong>تعبير التعريف</strong></p>
<p>التعبير <code>e</code> في <code>let x = e in e’</code>.</p>
<p><strong>موضع استدعاء مباشر</strong></p>
<p>موضع في شيفرة برنامج تُستدعى فيه دالة ومن المعلوم وقت الترجمة أي دالة ستكون دائمًا.</p>
<p><strong>موضع استدعاء غير مباشر</strong></p>
<p>موضع في شيفرة برنامج تُستدعى فيه دالة ولا يُعرف أنه <em>موضع استدعاء مباشر</em>.</p>
<p><strong>برنامج</strong></p>
<p>مجموعة من <em>روابط الرموز</em> تكوّن تعريف وحدة ترجمة واحدة (أي ملف <code>.cmx</code>).</p>
<p><strong>وسيطة متخصّصة</strong></p>
<p>وسيطة لدالة يُعرف أنها تحمل دائمًا قيمة معيّنة وقت التشغيل. ويُدخلها المضمِّن عند تخصيص الدوال العودية، وتمريرة <code>unbox-closures</code>. (انظر القسم 24.4.)</p>
<p><strong>رمز</strong></p>
<p>اسم يشير إلى موضع معيّن في ملف هدف أو صورة تنفيذية. وفي ذلك الموضع تكون هناك قيمة ثابتة ما. ويمكن فحص الرموز بأدوات خاصة بنظام التشغيل (مثل <code>objdump</code> على لينكس).</p>
<p><strong>ربط رمز</strong></p>
<p>مشابه لتعبير <code>let</code> لكنه يعمل على مستوى الرموز المعرَّفة في ملف الهدف. وعنوان الرمز ثابت، لكنه قد يُربط بتعابير ثابتة وغير ثابتة.</p>
<p><strong>المستوى الأعلى</strong></p>
<p>تعبير في البرنامج الحالي غير محاط بأي تعريف دالة.</p>
<p><strong>متغيّر</strong></p>
<p>كيان مسمّى يُربط به بعض قيم OCaml بتعبير <code>let</code> أو ببنية مطابقة أنماط أو ما شابه.</p>
`,p={book:n,chapter:e,chapterTitle:o,slug:t,title:d,headings:i,html:c};export{n as book,e as chapter,o as chapterTitle,p as default,i as headings,c as html,t as slug,d as title};
