const e="ocaml-manual",o="ch13",c="الترجمة الدفعية (ocamlc)",n="index",d="13 Batch compilation (ocamlc) (الترجمة الدفعية (ocamlc))",t=[{depth:2,id:"131-overview-of-the-compiler-نظرة-عامة-على-المترجم",text:"13.1 Overview of the compiler (نظرة عامة على المترجم)"},{depth:2,id:"132-options-الخيارات",text:"13.2 Options (الخيارات)"},{depth:2,id:"133-modules-and-the-file-system-الوحدات-ونظام-الملفات",text:"13.3 Modules and the file system (الوحدات ونظام الملفات)"},{depth:2,id:"134-common-errors-الأخطاء-الشائعة",text:"13.4 Common errors (الأخطاء الشائعة)"},{depth:2,id:"135-warning-reference-مرجع-التحذيرات",text:"13.5 Warning reference (مرجع التحذيرات)"},{depth:3,id:"1351-warning-6-label-omitted-in-function-application-التحذير-6-وسم-محذوف-في-تطبيق-دالة",text:"13.5.1 Warning 6: Label omitted in function application (التحذير 6: وسم محذوف في تطبيق دالة)"},{depth:3,id:"1352-warning-9-missing-fields-in-a-record-pattern-التحذير-9-حقول-ناقصة-في-نمط-سجل",text:"13.5.2 Warning 9: missing fields in a record pattern (التحذير 9: حقول ناقصة في نمط سجل)"},{depth:3,id:"1353-warning-52-fragile-constant-pattern-التحذير-52-نمط-ثابت-هش",text:"13.5.3 Warning 52: fragile constant pattern (التحذير 52: نمط ثابت هشّ)"},{depth:3,id:"1354-warning-57-ambiguous-or-pattern-variables-under-guard-التحذير-57-متغيرات-أنماط-أو-ملتبسة-تحت-حارس",text:"13.5.4 Warning 57: Ambiguous or-pattern variables under guard (التحذير 57: متغيّرات أنماط «أو» ملتبسة تحت حارس)"},{depth:3,id:"1355-warning-74-pattern-matching-degraded-to-partial-التحذير-74-مطابقة-الأنماط-منحدرة-إلى-جزئية",text:"13.5.5 Warning 74: Pattern matching degraded to partial. (التحذير 74: مطابقة الأنماط منحدرة إلى جزئية)"}],s=`<h1><bdi>13 Batch compilation (ocamlc) </bdi>(الترجمة الدفعية)</h1>
<p>يصف هذا الفصل المترجم الدفعي <code>ocamlc</code> في OCaml، وهو يترجم ملفات مصدر OCaml إلى ملفات كائن الشيفرة البايتية، ثم يربط ملفات الكائن هذه لإنتاج ملفات تنفيذية مستقلة بالشيفرة البايتية. وتُشغَّل هذه الملفات التنفيذية بعد ذلك بواسطة مفسّر الشيفرة البايتية <code>ocamlrun</code>.</p>
<h2 id="131-overview-of-the-compiler-نظرة-عامة-على-المترجم"><bdi>13.1 Overview of the compiler </bdi>(نظرة عامة على المترجم)</h2>
<p>يمتلك الأمر <code>ocamlc</code> واجهة سطر أوامر شبيهة بواجهة معظم مترجمات C. وهو يقبل عدة أنواع من الوسائط ويعالجها بالتتابع، بعد معالجة جميع الخيارات:</p>
<ul>
<li>
<p>الوسائط المنتهية بـ <code>.mli</code> تُعدّ ملفات مصدر لواجهات وحدات الترجمة. تحدّد الواجهات الأسماء التي تصدّرها وحدات الترجمة: فهي تعلن أسماء القيم مع أنواعها، وتعرّف أنواع البيانات العامة، وتعلن أنواع البيانات المجرّدة، وما إلى ذلك. من الملف <em>x</em><code>.mli</code> ينتج المترجم <code>ocamlc</code> واجهة مترجمة في الملف <em>x</em><code>.cmi</code>.</p>
</li>
<li>
<p>الوسائط المنتهية بـ <code>.ml</code> تُعدّ ملفات مصدر لتنفيذات وحدات الترجمة. توفّر التنفيذات تعريفات الأسماء التي تصدّرها الوحدة، وتحتوي أيضًا تعابير تُقيَّم من أجل آثارها الجانبية. من الملف <em>x</em><code>.ml</code> ينتج المترجم <code>ocamlc</code> شيفرة بايتية للكائن المترجم في الملف <em>x</em><code>.cmo</code>.</p>
</li>
</ul>
<p>إذا كان ملف الواجهة <em>x</em><code>.mli</code> موجودًا، فإن التنفيذ <em>x</em><code>.ml</code> يُفحص مقابل الواجهة المترجمة الموافقة <em>x</em><code>.cmi</code>، التي يجب أن تكون موجودة. وإذا لم تُقدَّم واجهة <em>x</em><code>.mli</code>، فإن ترجمة <em>x</em><code>.ml</code> تنتج ملف واجهة مترجمة <em>x</em><code>.cmi</code> إضافةً إلى ملف الشيفرة البايتية للكائن المترجم <em>x</em><code>.cmo</code>. والملف <em>x</em><code>.cmi</code> الناتج يوافق واجهة تصدّر كل ما هو معرَّف في التنفيذ <em>x</em><code>.ml</code>.</p>
<ul>
<li>
<p>الوسائط المنتهية بـ <code>.cmo</code> تُعدّ شيفرة بايتية لكائنات مترجمة. وتُربط هذه الملفات بعضها ببعض، مع ملفات الكائن الناتجة عن ترجمة وسائط <code>.ml</code> (إن وُجدت)، ومع المكتبة القياسية لـ OCaml، لإنتاج برنامج تنفيذي مستقل. وترتيب ظهور وسائط <code>.cmo</code> و<code>.ml</code> على سطر الأوامر مهم: إذ تُهيَّأ وحدات الترجمة بذلك الترتيب وقت التشغيل، ومن أخطاء وقت الربط استعمال مكوّن من وحدة قبل تهيئتها. لذلك يجب أن يسبق ملف <em>x</em><code>.cmo</code> المعطى جميع ملفات <code>.cmo</code> التي تشير إلى الوحدة <em>x</em>.</p>
</li>
<li>
<p>الوسائط المنتهية بـ <code>.cma</code> تُعدّ مكتبات من كائنات الشيفرة البايتية. ومكتبة كائنات الشيفرة البايتية تجمع في ملف واحد مجموعة من ملفات كائنات الشيفرة البايتية (ملفات <code>.cmo</code>). وتُبنى المكتبات بـ <code>ocamlc -a</code> (انظر وصف الخيار <code>-a</code> أدناه). وتُربط ملفات الكائن الموجودة في المكتبة كملفات <code>.cmo</code> عادية (انظر أعلاه)، بالترتيب المحدّد عند بناء ملف <code>.cma</code>. والفرق الوحيد أن ملف كائن موجودًا في مكتبة لا يُربط إذا لم يُشَر إليه في أي مكان من البرنامج.</p>
</li>
<li>
<p>الوسائط المنتهية بـ <code>.c</code> تُمرَّر إلى مترجم C، الذي ينتج ملف كائن <code>.o</code> (و<code>.obj</code> في ويندوز). ويُربط ملف الكائن هذا بالبرنامج إذا ضُبط العلم <code>-custom</code> (انظر وصف <code>-custom</code> أدناه).</p>
</li>
<li>
<p>الوسائط المنتهية بـ <code>.o</code> أو <code>.a</code> (و<code>.obj</code> أو <code>.lib</code> في ويندوز) تُفترض ملفات ومكتبات كائنات C. وتُمرَّر إلى رابط C عند الربط في نمط <code>-custom</code> (انظر وصف <code>-custom</code> أدناه).</p>
</li>
<li>
<p>الوسائط المنتهية بـ <code>.so</code> (و<code>.dll</code> في ويندوز) تُفترض مكتبات C مشتركة (DLLs). وعند الربط يُبحث فيها عن دوال C خارجية يُشير إليها كود OCaml، وتُكتب أسماؤها في الملف التنفيذي بالشيفرة البايتية الناتج. ثم يحمّلها نظام وقت التشغيل <code>ocamlrun</code> ديناميكيًا عند بدء تشغيل البرنامج.</p>
</li>
</ul>
<p>ناتج مرحلة الربط ملف يحتوي شيفرة بايتية مترجمة يمكن تنفيذها بواسطة مفسّر الشيفرة البايتية في OCaml: الأمر المسمّى <code>ocamlrun</code>. فإذا كان <code>a.out</code> اسم الملف الناتج عن مرحلة الربط، فإن الأمر</p>
<pre><code class="language-text">        ocamlrun a.out arg₁ arg₂ … argₙ
</code></pre>
<p>ينفّذ الشيفرة المترجمة الموجودة في <code>a.out</code>، ويمرّر إليها كوسائط سلاسل المحارف <em>arg</em>₁ إلى <em>arg</em>ₙ. (انظر الفصل 15 لمزيد من التفاصيل.)</p>
<p>وفي معظم الأنظمة يمكن تشغيل الملف الناتج عن مرحلة الربط مباشرةً، كما في:</p>
<pre><code class="language-text">        ./a.out arg₁ arg₂ … argₙ
</code></pre>
<p>فالملف الناتج تكون لديه بتة التنفيذ مضبوطة، وهو يتولّى بنفسه إطلاق مفسّر الشيفرة البايتية.</p>
<p>ويستطيع المترجم إصدار بعض المعلومات عن مراحله الداخلية. ويمكنه إخراج ملفات <code>.cmt</code> لتنفيذ وحدة الترجمة و<code>.cmti</code> للتوقيعات إذا مُرِّر إليه الخيار <code>-bin-annot</code> (انظر وصف <code>-bin-annot</code> أدناه). وكل ملف من هذا النوع يحتوي شجرة صياغة مجرّدة مصنّفة الأنواع (AST) تُنتَج أثناء إجراء فحص الأنواع. وتحتوي هذه الشجرة كل المعلومات المتاحة عن موضع كل حدّ ونوعه المحدّد في ملف المصدر. وتكون الشجرة جزئية إذا فشل فحص الأنواع.</p>
<p>وهذه الملفات <code>.cmt</code> و<code>.cmti</code> مفيدة عادةً لأدوات فحص الكود.</p>
<h2 id="132-options-الخيارات"><bdi>13.2 Options </bdi>(الخيارات)</h2>
<p>يتعرّف <code>ocamlc</code> على خيارات سطر الأوامر التالية. والخيارات <code>-pack</code> و<code>-a</code> و<code>-c</code> و<code>-output-obj</code> و<code>-output-complete-obj</code> متنافية فيما بينها.</p>
<p><strong><code>-a</code></strong></p>
<p>ابنِ مكتبة (ملف <code>.cma</code>) من ملفات الكائن (ملفات <code>.cmo</code>) المعطاة على سطر الأوامر، بدلًا من ربطها في ملف تنفيذي. ويجب ضبط اسم المكتبة بالخيار <code>-o</code>. وإذا مُرِّرت الخيارات <code>-custom</code> أو <code>-cclib</code> أو <code>-ccopt</code> على سطر الأوامر، فإن هذه الخيارات تُخزَّن في مكتبة <code>.cma</code> الناتجة. وحينئذٍ يضيف الربط بهذه المكتبة الخيارات <code>-custom</code> و<code>-cclib</code> و<code>-ccopt</code> تلقائيًا كما لو كانت قد قُدِّمت على سطر الأوامر، ما لم يُعطَ الخيار <code>-noautolink</code>.</p>
<p><strong><code>-absname</code></strong></p>
<p>أجبر رسائل الخطأ على إظهار مسارات مطلقة لأسماء الملفات.</p>
<p><strong><code>-no-absname</code></strong></p>
<p>لا تحاول إظهار أسماء ملفات مطلقة في رسائل الخطأ.</p>
<p><strong><code>-annot</code></strong></p>
<p>مهجور منذ OCaml 4.11. استعمل <code>-bin-annot</code> بدلًا منه.</p>
<p><strong><code>-args</code> <em>filename</em></strong></p>
<p>اقرأ وسائط سطر أوامر إضافية منتهية بمحرف سطر جديد من <em>filename</em>.</p>
<p><strong><code>-args0</code> <em>filename</em></strong></p>
<p>اقرأ وسائط سطر أوامر إضافية منتهية بمحرف عدم من <em>filename</em>.</p>
<p><strong><code>-bin-annot</code></strong></p>
<p>أفرغ معلومات مفصّلة عن الترجمة (الأنواع، الروابط، النداءات الذيلية، إلخ) بصيغة ثنائية. وتُوضع معلومات الملف <em>src</em><code>.ml</code> (أو <em>src</em><code>.mli</code>) في الملف <em>src</em><code>.cmt</code> (أو <em>src</em><code>.cmti</code>). وفي حال خطأ في الأنواع، أفرغ كل المعلومات التي استنتجها فاحص الأنواع قبل الخطأ. والملفات <code>*.cmt</code> و<code>*.cmti</code> الناتجة عن <code>-bin-annot</code> تحتوي معلومات أكثر وهي أكثر إحكامًا بكثير من الملفات الناتجة عن <code>-annot</code>.</p>
<p><strong><code>-c</code></strong></p>
<p>ترجم فقط. أوقف مرحلة الربط من الترجمة. فملفات الكود المصدري تتحوّل إلى ملفات مترجمة، لكن لا يُنتج أي ملف تنفيذي. وهذا الخيار مفيد لترجمة الوحدات كلًّا على حدة.</p>
<p><strong><code>-cc</code> <em>ccomp</em></strong></p>
<p>استعمل <em>ccomp</em> رابطًا لـ C عند الربط في نمط «زمن التشغيل المخصّص» (انظر الخيار <code>-custom</code>)، ومترجمًا لـ C عند ترجمة ملفات مصدر <code>.c</code>. وعند ربط ملفات كائن ناتجة عن مترجم C++ (مثل <code>g++</code> أو <code>clang++</code>)، يُنصح باستعمال <code>-cc c++</code>.</p>
<p><strong><code>-cclib</code> <code>-l</code><em>libname</em></strong></p>
<p>مرّر الخيار <code>-l</code><em>libname</em> إلى رابط C عند الربط في نمط «زمن التشغيل المخصّص» (انظر الخيار <code>-custom</code>). ويؤدي هذا إلى ربط مكتبة C المعطاة بالبرنامج.</p>
<p><strong><code>-ccopt</code> <em>option</em></strong></p>
<p>مرّر الخيار المعطى إلى مترجم C والرابط. وعند الربط في نمط «زمن التشغيل المخصّص»، مثلًا يجعل <code>-ccopt -L</code><em>dir</em> رابط C يبحث عن مكتبات C في المجلد <em>dir</em>. (انظر الخيار <code>-custom</code>.)</p>
<p><strong><code>-cmi-file</code> <em>filename</em></strong></p>
<p>استعمل ملف الواجهة المعطى لفحص أنواع ملف مصدر ML المطلوب ترجمته. وعندما لا يُحدَّد هذا الخيار، يبحث المترجم عن ملف <em>.mli</em> له الاسم الأساسي نفسه الذي للتنفيذ المترجم وفي المجلد نفسه. وإذا وُجد ملف كهذا، بحث المترجم عن ملف <em>.cmi</em> موافق في المجلدات المشمولة، وأبلغ عن خطأ إذا أخفق في إيجاده.</p>
<p><strong><code>-color</code> <em>mode</em></strong></p>
<p>مكّن الألوان في رسائل المترجم أو عطّلها (وخصوصًا التحذيرات والأخطاء). وتُدعم الأنماط التالية: **<code>auto</code>**استعمل استدلالات لتمكين الألوان فقط إذا كان الخرج يدعمها (طرفية tty متوافقة مع ANSI)؛ **<code>always</code>**مكّن الألوان دون شرط؛ **<code>never</code>**عطّل خرج الألوان. ويُؤخذ متغيّر البيئة <code>OCAML_COLOR</code> في الحسبان إذا لم يُعطَ <code>-color</code>. وقيمه auto/always/never كما أعلاه. وإذا لم يُعطَ <code>-color</code>، ولم يُضبط <code>OCAML_COLOR</code>، وضُبط متغيّر البيئة <code>NO_COLOR</code>، فإن خرج الألوان يُعطَّل. وإلا فإن الإعداد الافتراضي هو ’auto’، والاستدلال الحالي يتحقق من وجود متغيّر البيئة <code>TERM</code> وأنه غير فارغ وغير <code>dumb</code>، ومن تحقق ’isatty(stderr)’.</p>
<p><strong><code>-error-style</code> <em>mode</em></strong></p>
<p>تحكّم في طريقة طباعة رسائل الخطأ والتحذيرات. وتُدعم الأنماط التالية: **<code>short</code>**اطبع الخطأ وموضعه فقط؛ **<code>contextual</code>**مثل <code>short</code>، لكن اعرض أيضًا مقتطف الكود المصدري الموافق لموضع الخطأ. والإعداد الافتراضي هو <code>contextual</code>. ويُؤخذ متغيّر البيئة <code>OCAML_ERROR_STYLE</code> في الحسبان إذا لم يُعطَ <code>-error-style</code>. وقيمه short/contextual كما أعلاه.</p>
<p><strong><code>-compat-32</code></strong></p>
<p>تحقّق من أن الملف التنفيذي الناتج بالشيفرة البايتية يمكن تشغيله على منصات 32 بتة، وأشر إلى خطأ إذا تعذّر ذلك. وهذا مفيد عند ترجمة الشيفرة البايتية على آلة 64 بتة.</p>
<p><strong><code>-config</code></strong></p>
<p>اطبع رقم إصدار <code>ocamlc</code> وملخّصًا مفصّلًا لإعداده، ثم اخرج.</p>
<p><strong><code>-config-var</code> <em>var</em></strong></p>
<p>اطبع قيمة متغيّر إعداد محدّد من خرج <code>-config</code>، ثم اخرج. وإذا لم يوجد المتغيّر، كان رمز الخروج غير صفري. وهذا الخيار متاح فقط منذ OCaml 4.08، لذا ينبغي لكاتبي السكربتات توفير بديل للإصدارات الأقدم.</p>
<p><strong><code>-custom</code></strong></p>
<p>اربط في نمط «زمن التشغيل المخصّص». في نمط الربط الافتراضي ينتج الرابط شيفرة بايتية يُقصد تنفيذها بنظام وقت التشغيل المشترك <code>ocamlrun</code>. أما في نمط زمن التشغيل المخصّص فينتج الرابط ملف خرج يحتوي نظام وقت التشغيل وشيفرة البرنامج البايتية معًا. والملف الناتج أكبر، لكنه يمكن تنفيذه مباشرةً حتى لو لم يكن الأمر <code>ocamlrun</code> مثبَّتًا. علاوةً على ذلك، يمكّن نمط «زمن التشغيل المخصّص» من الربط الساكن لكود OCaml بدوال C يعرّفها المستخدم، كما هو موضّح في الفصل 23. يونكس: لا تستعمل أبدًا الأمر <code>strip</code> على ملفات تنفيذية ينتجها <code>ocamlc -custom</code>، فذلك يحذف جزء الشيفرة البايتية من الملف التنفيذي. يونكس: تحذير أمني: لا تضبط أبدًا بتات «setuid» أو «setgid» على ملفات تنفيذية ينتجها <code>ocamlc -custom</code>، فذلك يجعلها عرضة للهجمات.</p>
<p><strong><code>-depend</code> <em>ocamldep-args</em></strong></p>
<p>احسب التبعيات كما يفعل الأمر <code>ocamldep</code>. وتُفسَّر الوسائط المتبقية كما لو أُعطيت للأمر <code>ocamldep</code>.</p>
<p><strong><code>-dllib</code> <code>-l</code><em>libname</em></strong></p>
<p>رتّب لأن يحمّل نظام وقت التشغيل <code>ocamlrun</code> مكتبة C المشتركة <code>dll</code><em>libname</em><code>.so</code> (<code>dll</code><em>libname</em><code>.dll</code> في ويندوز) ديناميكيًا عند بدء تشغيل البرنامج.</p>
<p><strong><code>-dllib-suffixed</code> <code>-l</code><em>libname</em></strong></p>
<p>كما في <code>-dllib</code>، لكن الاسم المسجَّل يُشوَّه بمعرِّف وقت التشغيل ومضيف المفسّر قبل أن يحمّله نظام وقت التشغيل <code>ocamlrun</code> عند بدء تشغيل البرنامج. ويُستعمل هذا لمكتبات C الوسيطة (stub)، مثلًا بواسطة ملفات DLL الناتجة عن <code>ocamlmklib -suffixed</code>.</p>
<p><strong><code>-dllpath</code> <em>dir</em></strong></p>
<p>أضف المجلد <em>dir</em> إلى مسار البحث وقت التشغيل عن مكتبات C المشتركة. وعند الربط تُبحث المكتبات المشتركة في مسار البحث القياسي (المقابل للخيار <code>-I</code>). والخيار <code>-dllpath</code> يخزّن <em>dir</em> ببساطة في الملف التنفيذي الناتج، حيث يمكن لـ <code>ocamlrun</code> أن يجده ويستعمله كما هو موضّح في القسم 15.3.</p>
<p><strong><code>-for-pack</code> <em>module-path</em></strong></p>
<p>أصدر ملف كائن (<code>.cmo</code>) يمكن تضمينه لاحقًا كوحدة فرعية (بمسار الوصول المعطى) في وحدة ترجمة مبنية بـ <code>-pack</code>. فمثلًا <code>ocamlc -for-pack P -c A.ml</code> ينتج <code>a.cmo</code> التي يمكن استعمالها لاحقًا مع <code>ocamlc -pack -o P.cmo a.cmo</code>. ملاحظة: لا يزال بإمكانك تجميع وحدة رُجمت دون <code>-for-pack</code>، لكن في هذه الحالة تُطبع الاستثناءات بأسماء خاطئة.</p>
<p><strong><code>-g</code></strong></p>
<p>أضف معلومات التنقيح أثناء الترجمة والربط. وهذا الخيار مطلوب لتتمكّن من تنقيح البرنامج بـ <code>ocamldebug</code> (انظر الفصل 20)، ولإنتاج تتبّعات مكدّس عندما ينتهي البرنامج باستثناء غير ملتقط (انظر القسم 15.2).</p>
<p><strong><code>-no-g</code></strong></p>
<p>لا تسجّل معلومات التنقيح (الافتراضي).</p>
<p><strong><code>-i</code></strong></p>
<p>اجعل المترجم يطبع كل الأسماء المعرَّفة (مع أنواعها المستنتجة أو تعريفاتها) عند ترجمة تنفيذ (ملف <code>.ml</code>). ولا تُنتج أي ملفات مترجمة (ملفات <code>.cmo</code> و<code>.cmi</code>). وهذا مفيد للتحقق من الأنواع التي يستنتجها المترجم. ولأن الخرج يتبع صياغة الواجهات، فإنه يساعد أيضًا في كتابة واجهة صريحة (ملف <code>.mli</code>) لملف: أعد توجيه الخرج القياسي للمترجم إلى ملف <code>.mli</code>، ثم حرّر ذلك الملف لحذف كل إعلانات الأسماء غير المصدَّرة.</p>
<p><strong><code>-i-variance</code></strong></p>
<p>اجعل المترجم يطبع التغاير المحسوب لمعاملات الأنواع في كل تعريف نوع. وبدون هذا الخيار، لا يُطبع التغاير إلا للأنواع الخاصة أو الأنواع التي لا بيان لها (مثل الأنواع المجرّدة).</p>
<p><strong><code>-I</code> <em>directory</em></strong></p>
<p>أضف المجلد المعطى إلى قائمة المجلدات التي يُبحث فيها عن ملفات الواجهات المترجمة (<code>.cmi</code>) وملفات كود الكائن المترجم (<code>.cmo</code>) والمكتبات (<code>.cma</code>) ومكتبات C المحدّدة بـ <code>-cclib -lxxx</code>. ويُبحث افتراضيًا في المجلد الحالي أولًا، ثم في مجلد المكتبة القياسية. والمجلدات المضافة بـ <code>-I</code> يُبحث فيها بعد المجلد الحالي، بالترتيب الذي أُعطيت به على سطر الأوامر، لكن قبل مجلد المكتبة القياسية. انظر أيضًا الخيار <code>-nostdlib</code>. وإذا بدأ المجلد المعطى بـ <code>+</code>، عُدّ نسبيًا إلى مجلد المكتبة القياسية. فمثلًا <code>-I +unix</code> يضيف المجلد الفرعي <code>unix</code> من المكتبة القياسية إلى مسار البحث.</p>
<p><strong><code>-H</code> <em>directory</em></strong></p>
<p>يتصرّف تمامًا كـ <code>-I</code>، إلا أن (أ) البرامج لا يجوز أن تشير مباشرةً إلى وحدات أُضيفت إلى مسار البحث بهذه الطريقة، و(ب) يُبحث في هذه المجلدات بعد كل مجلدات <code>-I</code>. وهذا يتيح تزويد المترجم بملفات الواجهات المترجمة وكود الكائن للتبعيات العابرة للبرنامج الحالي (تبعيات تبعياته) دون السماح لها بأن تصير تبعيات مباشرة من حيث لا يُنتبه.</p>
<p><strong><code>-impl</code> <em>filename</em></strong></p>
<p>ترجم الملف <em>filename</em> ملفًا للتنفيذ، حتى لو لم يكن امتداده <code>.ml</code>.</p>
<p><strong><code>-intf</code> <em>filename</em></strong></p>
<p>ترجم الملف <em>filename</em> ملفًا للواجهة، حتى لو لم يكن امتداده <code>.mli</code>.</p>
<p><strong><code>-intf-suffix</code> <em>string</em></strong></p>
<p>تعرّف على أسماء الملفات المنتهية بـ <em>string</em> ملفات للواجهة (بدلًا من <code>.mli</code> الافتراضي).</p>
<p><strong><code>-keywords</code> <em>version+list</em></strong></p>
<p>اضبط الكلمات المحجوزة وفق مواصفة <em>version+list</em>. وتبدأ هذه المواصفة برقم إصدار اختياري يحدّد مجموعة الكلمات المحجوزة الأساسية، يتبعه قائمة يفصل بينها <em>+</em> من كلمات محجوزة إضافية تُضاف إلى هذه المجموعة الأساسية. وبدون رقم إصدار صريح، تكون مجموعة الأساس هي مجموعة الكلمات المحجوزة في الإصدار الحالي من OCaml. والكلمات المحجوزة الإضافية التي لا تطابق أي كلمة محجوزة معروفة في الإصدار الحالي من اللغة تُحدث خطأ كلما وُجدت في الكود المصدري.</p>
<p><strong><code>-labels</code></strong></p>
<p>لا تُهمَل الوسوم في الأنواع، ويجوز استعمال الوسوم في التطبيقات، ويمكن إعطاء المعاملات الموسومة بأي ترتيب. وهذا هو الافتراضي.</p>
<p><strong><code>-launch-method</code> <em>method</em></strong></p>
<p>يحدّد الآلية التي تستعملها الملفات التنفيذية العادية بالشيفرة البايتية لإيجاد المفسّر. وتُدعم الطرق التالية: **<code>exe</code><strong>تُضاف إلى صورة الشيفرة البايتية مُطلِقة تنفيذية صغيرة (stub) موجودة في ملف معلومات إطلاق وقت التشغيل.</strong><code>sh</code><strong>يُستعمل ترويسة <code>#!</code>. وإذا لم يكن المسار الكامل إلى المفسّر المطلوب ملائمًا لسطر <code>#!</code>، يُولَّد بدلًا منه سكربت شل صغير، باستعمال مفسّر <code>sh</code> الموجود في <code>PATH</code>.</strong><code>/path/interpreter</code>**كما في <code>sh</code>، لكن إذا تعذّر استعمال المفسّر في سطر <code>#!</code> يُستعمل <code>/path/intepreter</code> بدلًا من البحث عن <code>sh</code> في <code>PATH</code>.</p>
<p><strong><code>-linkall</code></strong></p>
<p>اجبر كل الوحدات الموجودة في المكتبات على أن تُربط. وإذا لم يُعطَ هذا العلم، لم تُربط الوحدات غير المشار إليها. وعند بناء مكتبة (الخيار <code>-a</code>)، فإن ضبط الخيار <code>-linkall</code> يجبر كل عمليات الربط اللاحقة للبرامج التي تشمل تلك المكتبة على ربط كل الوحدات الموجودة فيها. وعند ترجمة وحدة (الخيار <code>-c</code>)، فإن ضبط الخيار <code>-linkall</code> يضمن أن هذه الوحدة ستُربط دائمًا إذا وُضعت في مكتبة ورُبطت تلك المكتبة.</p>
<p><strong><code>-make-runtime</code></strong></p>
<p>ابنِ نظام وقت تشغيل مخصّصًا (في الملف المحدّد بالخيار <code>-o</code>) يضمّ ملفات كائنات C والمكتبات المعطاة على سطر الأوامر. ويمكن استعمال نظام وقت التشغيل المخصّص هذا لاحقًا لتنفيذ ملفات تنفيذية بالشيفرة البايتية ناتجة عن الخيار <code>ocamlc -use-runtime</code> <em>runtime-name</em>. انظر القسم 23.1.6 لمزيد من المعلومات.</p>
<p><strong><code>-match-context-rows</code> <em>number</em></strong></p>
<p>اضبط عدد صفوف السياق المستعملة في التحسين أثناء ترجمة مطابقة الأنماط. والقيمة الافتراضية 32. والقيم الأصغر تجعل الترجمة أسرع لكن الكود أقل تحسينًا. وهذا الخيار متقدّم ويُقصد استعماله في حال أدّى برنامج كثير مطابقات الأنماط إلى زيادات كبيرة في زمن الترجمة.</p>
<p><strong><code>-no-alias-deps</code></strong></p>
<p>لا تسجّل التبعيات من أجل أسماء الوحدات المستعارة. انظر القسم 12.8 لمزيد من المعلومات.</p>
<p><strong><code>-no-app-funct</code></strong></p>
<p>عطّل السلوك التطبيقي للموصِّلات. وبهذا الخيار، يولّد كل تطبيق موصِّل أنواعًا جديدة في نتيجته، ويؤدي تطبيق الموصِّل نفسه مرتين على الوسيط نفسه إلى بنيتين غير متوافقتين.</p>
<p><strong><code>-noassert</code></strong></p>
<p>لا ترجم فحوص التأكيدات. لاحظ أن الصيغة الخاصة <code>assert false</code> تُترجم دائمًا لأنها تُصنَّف أنواعها على نحو خاص. وليس لهذا العلم أثر عند ربط ملفات مترجمة سابقًا.</p>
<p><strong><code>-noautolink</code></strong></p>
<p>عند ربط مكتبات <code>.cma</code>، تجاهل الخيارات <code>-custom</code> و<code>-cclib</code> و<code>-ccopt</code> التي قد تحتويها المكتبات (إذا أُعطيت هذه الخيارات عند بناء المكتبات). وهذا مفيد إذا احتوت مكتبة على مواصفات خاطئة لمكتبات C أو خيارات C؛ وفي هذه الحالة اضبط <code>-noautolink</code> أثناء الربط ومرّر مكتبات C والخيارات الصحيحة على سطر الأوامر.</p>
<p><strong><code>-nolabels</code></strong></p>
<p>تجاهل الوسوم غير الاختيارية في الأنواع. ولا يمكن استعمال الوسوم في التطبيقات، ويصير ترتيب المعاملات صارمًا.</p>
<p><strong><code>-nostdlib</code></strong></p>
<p>لا تُدرج مجلد المكتبة القياسية في قائمة المجلدات التي يُبحث فيها عن ملفات الواجهات المترجمة (<code>.cmi</code>) وملفات كود الكائن المترجم (<code>.cmo</code>) والمكتبات (<code>.cma</code>) ومكتبات C المحدّدة بـ <code>-cclib -lxxx</code>. انظر أيضًا الخيار <code>-I</code>.</p>
<p><strong><code>-o</code> <em>filename</em></strong></p>
<p>حدّد اسم ملف الخرج النهائي، سواء أكان ملفًا تنفيذيًا أم كائنًا مترجمًا (الخيار <code>-c</code>) أم مكتبة (الخيار <code>-a</code>) أم كائنًا مجمَّعًا (الخيار <code>-pack</code>) أم ملف مصدر C أو ملف كائن C (الخياران <code>-output-obj</code> و<code>-output-complete-obj</code>). واسم الخرج الافتراضي للملف التنفيذي يعتمد على المنصة، فهو <code>a.out</code> في يونكس و<code>camlprog.exe</code> في ويندوز. ويمكن استعماله أيضًا عند ترجمة ملف واجهة أو تنفيذ دون ربطه (الخيار <code>-c</code>)، وفي هذه الحالة يضبط اسم ملف <code>cmi</code> أو <code>.cmo</code>، واسم وحدة الترجمة، إلى <em>filename</em> حتى أول نقطة.</p>
<p><strong><code>-opaque</code></strong></p>
<p>عندما يترجم المترجم الأصلي تنفيذًا، فإنه ينتج افتراضيًا ملف <code>.cmx</code> يحتوي معلومات للتحسين العابر للوحدات. ويتوقع أيضًا وجود ملفات <code>.cmx</code> لتبعيات المصدر المترجم حاليًا، ويستعملها في التحسين. ومنذ OCaml 4.03 يصدر المترجم تحذيرًا إذا عجز عن إيجاد ملف <code>.cmx</code> لإحدى تلك التبعيات. والخيار <code>-opaque</code>، المتاح منذ 4.04، يعطّل معلومات التحسين العابر للوحدات للوحدة المترجمة حاليًا. وعند ترجمة واجهة <code>.mli</code>، فإن استعمال <code>-opaque</code> يوسم الواجهة المترجمة <code>.cmi</code> بحيث لا تعتمد الترجمات اللاحقة للوحدات التي تعتمد عليها على ملف <code>.cmx</code> الموافق، ولا تحذّر عند غيابه. وعندما يترجم المترجم الأصلي تنفيذًا <code>.ml</code>، فإن استعمال <code>-opaque</code> يولّد ملف <code>.cmx</code> لا يحتوي أي معلومات للتحسين العابر للوحدات. واستعمال هذا الخيار قد يخفض جودة الكود الناتج، لكنه يقلّل زمن الترجمة، في البناء النظيف والبناء التزايدي معًا. فمع المترجم الأصلي، عندما يتغيّر تنفيذ وحدة ترجمة، قد تحتاج كل الوحدات التي تعتمد عليها إلى إعادة الترجمة، لأن المعلومات العابرة للوحدات قد تكون تغيّرت. وإذا كانت وحدة الترجمة التي تغيّر تنفيذها قد رُجمت بـ <code>-opaque</code>، لم تلزم إعادة ترجمة كهذه. ويمكن بالتالي استعمال هذا الخيار، مثلًا، للحصول على دورات تحرير-ترجمة-اختبار أسرع.</p>
<p><strong><code>-open</code> <em>Module</em></strong></p>
<p>افتح الوحدة المعطاة قبل معالجة ملفات الواجهة أو التنفيذ. وإذا أُعطيت عدة خيارات <code>-open</code>، عُولجت بالترتيب، كما لو أُضيفت العبارات <code>open!</code> <em>Module1</em><code>;;</code> <code>...</code> <code>open!</code> <em>ModuleN</em><code>;;</code> في أعلى كل ملف.</p>
<p><strong><code>-output-obj</code></strong></p>
<p>اجعل الرابط ينتج ملف كائن C بدلًا من ملف تنفيذي بالشيفرة البايتية. وهذا مفيد لتغليف كود OCaml في مكتبة C قابلة للنداء من أي برنامج C. انظر الفصل 23، القسم 23.7.6. ويجب ضبط اسم ملف الكائن الناتج بالخيار <code>-o</code>. ويمكن استعمال هذا الخيار أيضًا لإنتاج ملف مصدر C (بامتداد <code>.c</code>) أو مكتبة مشتركة/ديناميكية مترجمة (بامتداد <code>.so</code>، و<code>.dll</code> في ويندوز).</p>
<p><strong><code>-output-complete-exe</code></strong></p>
<p>ابنِ ملفًا تنفيذيًا مستقلًا بربط ملف كائن C يحتوي برنامج الشيفرة البايتية ونظام وقت تشغيل OCaml وأي كود C ساكن آخر مُعطى إلى <code>ocamlc</code>. والأثر الناتج شبيه بـ <code>-custom</code>، إلا أن الشيفرة البايتية مضمّنة في كود C فلم تعد متاحة لأدوات مثل <code>ocamldebug</code>. وفي المقابل، فإن الملف الثنائي الناتج يقاوم <code>strip</code>.</p>
<p><strong><code>-output-complete-obj</code></strong></p>
<p>كما في الخيار <code>-output-obj</code>، إلا أن ملف الكائن الناتج يضمّ زمن التشغيل ومكتبات الربط التلقائي.</p>
<p><strong><code>-pack</code></strong></p>
<p>ابنِ ملف كائن بالشيفرة البايتية (ملف <code>.cmo</code>) وواجهته المترجمة الموافقة (<code>.cmi</code>) يجمع ملفات الكائن المعطاة على سطر الأوامر، ويجعلها تظهر كوحدات فرعية لملف <code>.cmo</code> الناتج. ويجب إعطاء اسم ملف <code>.cmo</code> الناتج بالخيار <code>-o</code>. فمثلًا، <code>ocamlc -pack -o p.cmo a.cmo b.cmo c.cmo</code> يولّد الملفين المترجمين <code>p.cmo</code> و<code>p.cmi</code> اللذين يصفان وحدة ترجمة لها ثلاث وحدات فرعية <code>A</code> و<code>B</code> و<code>C</code>، توافق محتويات ملفات الكائن <code>a.cmo</code> و<code>b.cmo</code> و<code>c.cmo</code>. ويمكن الإشارة إلى هذه المحتويات بـ <code>P.A</code> و<code>P.B</code> و<code>P.C</code> في بقية البرنامج.</p>
<p><strong><code>-pp</code> <em>command</em></strong></p>
<p>اجعل المترجم ينادي الأمر المعطى <em>command</em> معالجًا سابقًا لكل ملف مصدر. ويُعاد توجيه خرج <em>command</em> إلى ملف وسيط يُترجم. وإذا لم تكن هناك أخطاء ترجمة، حُذف الملف الوسيط بعد ذلك.</p>
<p><strong><code>-ppx</code> <em>command</em></strong></p>
<p>بعد التحليل النحوي، مرّر شجرة الصياغة المجرّدة عبر المعالج السابق <em>command</em>. والوحدة <code>Ast_mapper</code>، الموصوفة في الفصل 31: <code>Ast_mapper</code>، تطبّق الواجهة الخارجية لمعالج سابق.</p>
<p><strong><code>-principal</code></strong></p>
<p>تحقّق من مسار المعلومات أثناء فحص الأنواع، لتتأكد من أن كل الأنواع مشتقّة على نحو أصلي. وعند استعمال المعاملات الموسومة و/أو الدوال متعدّدة الأشكال، فإن هذا العلم مطلوب لضمان أن إصدارات المترجم المستقبلية ستتمكّن من استنتاج الأنواع على نحو صحيح، حتى لو تغيّرت الخوارزميات الداخلية. وكل البرامج المقبولة في نمط <code>-principal</code> مقبولة أيضًا في النمط الافتراضي بأنواع مكافئة، لكن بتوقيعات ثنائية مختلفة، وقد يبطئ ذلك فحص الأنواع؛ ومع ذلك فمن الجيد استعماله مرة قبل نشر الكود المصدري.</p>
<p><strong><code>-rectypes</code></strong></p>
<p>اسمح بأنواع عودية اعتباطية أثناء فحص الأنواع. وافتراضيًا لا تُدعم إلا الأنواع العودية التي تمرّ عوديتها عبر نوع كائن. لاحظ أنه بعد إنشاء واجهة بهذا العلم، يجب استعماله مجددًا لكل التبعيات.</p>
<p><strong><code>-runtime-search</code> <em>method</em></strong></p>
<p>تحكّم في ما إذا كانت الترويسة التي تستعملها الملفات التنفيذية العادية بالشيفرة البايتية مسموحًا لها بالبحث عن المفسّر، أم يُشترط أن يكون في موضع ثابت. وتُدعم الطرق التالية: **<code>disable</code><strong>يُستعمل مسار مطلق ثابت إلى المفسّر، ولن يُطلق الملف التنفيذي إذا لم يوجد المفسّر في هذا الموضع.</strong><code>fallback</code><strong>يُستعمل مسار مطلق ثابت إلى المفسّر، لكن إذا لم يجد الملف التنفيذي المفسّر في هذا الموضع، فسيبحث أولًا في المجلد الذي يحتوي الملف التنفيذي ثم في <code>PATH</code>.</strong><code>enable</code>**يبحث الملف التنفيذي عن المفسّر أولًا في المجلد الذي يحتويه ثم في <code>PATH</code>. ولا يُسجَّل أي مسار مطلق إلى المفسّر.</p>
<p><strong><code>-runtime-variant</code> <em>suffix</em></strong></p>
<p>أضف السلسلة <em>suffix</em> إلى اسم مكتبة وقت التشغيل التي يستعملها البرنامج. وحاليًا تُدعم لاحقة واحدة كهذه: <code>d</code>، وذلك فقط إذا كان مترجم OCaml قد أُعدّ بالخيار <code>-with-debug-runtime</code>. وهذه اللاحقة تعطي نسخة التنقيح من زمن التشغيل، وهي مفيدة لتنقيح مشكلات المؤشرات في الكود منخفض المستوى مثل وسائط C.</p>
<p><strong><code>-safe-string</code></strong></p>
<p>افرص الفصل بين النوعين <code>string</code> و<code>bytes</code>، فتصير السلاسل للقراءة فقط. وهذا هو الافتراضي، وهو مفروض منذ OCaml 5.0.</p>
<p><strong><code>-safer-matching</code></strong></p>
<p>لا تستعمل معلومات الأنواع لتحسين مطابقة الأنماط. وهذا يتيح كشف إخفاقات المطابقة حتى لو فُترض خطأً أن مطابقة أنماط شاملة. ولا يؤثر هذا إلا في ترجمة GADT والمتغيّرات متعدّدة الأشكال.</p>
<p><strong><code>-set-runtime-default</code> <em>name=value</em></strong></p>
<p>عند ربط ملف تنفيذي، تجاوز القيمة الافتراضية لإعداد من إعدادات وقت التشغيل. والإعدادات المدعومة حاليًا هي: **<code>standard_library_default</code>**يحدّد الموضع الافتراضي الذي يستعمله الملف التنفيذي لإيجاد المكتبة القياسية. وهو افتراضيًا المسار المطلق إلى المكتبة القياسية التي أُعدّ بها المترجم نفسه.</p>
<p><strong><code>-short-paths</code></strong></p>
<p>عندما يكون نوع ما مرئيًا تحت عدة مسارات وحدات، استعمل أقصرها عند طباعة اسم النوع في الواجهات المستنتجة وفي رسائل الخطأ والتحذير. وأسماء المعرّفات التي تبدأ بشرطة سفلية <code>_</code> أو تحتوي شرطتين سفليتين <code>__</code> تُكلَّف عقوبة +10 عند حساب طولها.</p>
<p><strong><code>-stop-after</code> <em>pass</em></strong></p>
<p>أوقف الترجمة بعد مرحلة الترجمة المعطاة. والمراحل المدعومة حاليًا هي: <code>parsing</code> و<code>typing</code>.</p>
<p><strong><code>-strict-sequence</code></strong></p>
<p>افرص أن يكون للجزء الأيسر من كل متتالية النوع unit.</p>
<p><strong><code>-strict-formats</code></strong></p>
<p>ارفض الصيغ غير الصحيحة التي كانت مقبولة في تطبيقات الصيغ القديمة. وينبغي استعمال هذا العلم لكشف هذه الصيغ غير الصحيحة وإصلاحها، لأن إصدارات OCaml المستقبلية سترفضها.</p>
<p><strong><code>-unboxed-types</code></strong></p>
<p>عندما يكون نوع ما قابلًا لنزع الصندوق (أي سجل بمعامل واحد أو نوع بيانات ملموس بباني واحد بمعامل واحد)، فإنه يُنزع من صندوقه ما لم يُوسم بـ <code>[@@ocaml.boxed]</code>.</p>
<p><strong><code>-no-unboxed-types</code></strong></p>
<p>عندما يكون نوع ما قابلًا لنزع الصندوق، فإنه يُوضع في صندوق ما لم يُوسم بـ <code>[@@ocaml.unboxed]</code>. وهذا هو الافتراضي.</p>
<p><strong><code>-unsafe</code></strong></p>
<p>أوقف فحص الحدود في الوصول إلى المصفوفات والسلاسل (التركيبان <code>v.(i)</code> و<code>s.[i]</code>). والبرامج المترجمة بـ <code>-unsafe</code> أسرع قليلًا، لكنها غير آمنة: فقد يحدث أي شيء إذا وصل البرنامج إلى مصفوفة أو سلسلة خارج حدودها. علاوةً على ذلك، أوقف فحص المقسوم عليه الصفري في عمليات القسمة الصحيحة والباقي. ومع <code>-unsafe</code>، قد توقف قسمة صحيحة (أو باقي) على صفر البرنامج أو تستمر بنتيجة غير محدّدة بدلًا من رفع الاستثناء <code>Division_by_zero</code>.</p>
<p><strong><code>-unsafe-string</code></strong></p>
<p>اعتبر النوعين <code>string</code> و<code>bytes</code> نوعًا واحدًا، فتصير السلاسل قابلة للكتابة. وهذا مقصود للتوافق مع الكود المصدري القديم ولا ينبغي استعماله مع البرمجيات الجديدة. وهذا الخيار يرفع خطأً دون شرط منذ OCaml 5.0.</p>
<p><strong><code>-use-runtime</code> <em>runtime-name</em></strong></p>
<p>أصدر ملفًا تنفيذيًا بالشيفرة البايتية يمكن تنفيذه على نظام وقت التشغيل المخصّص <em>runtime-name</em>، المبني سابقًا بـ <code>ocamlc -make-runtime</code> <em>runtime-name</em>. انظر القسم 23.1.6 لمزيد من المعلومات.</p>
<p><strong><code>-v</code></strong></p>
<p>اطبع رقم إصدار المترجم وموضع مجلد المكتبة القياسية، ثم اخرج.</p>
<p><strong><code>-verbose</code></strong></p>
<p>اطبع كل الأوامر الخارجية قبل تنفيذها، وخصوصًا نداءات مترجم C والرابط في نمط <code>-custom</code>. وهذا مفيد لتنقيح مشكلات مكتبات C.</p>
<p><strong><code>-version</code> أو <code>-vnum</code></strong></p>
<p>اطبع رقم إصدار المترجم بصيغة قصيرة (مثل <code>3.11.0</code>)، ثم اخرج.</p>
<p><strong><code>-w</code> <em>warning-list</em></strong></p>
<p>مكّن التحذيرات المحدّدة بالوسيط <em>warning-list</em> أو عطّلها أو اجعلها قاتلة. ويمكن تمكين كل تحذير أو تعطيله، ويمكن أن يكون كل تحذير قاتلًا أو غير قاتل. وإذا عُطّل تحذير، فإنه لا يُعرض ولا يؤثر في الترجمة بأي شكل (حتى لو كان قاتلًا). وإذا مُكِّن تحذير، عرضه المترجم عادةً كلما أطلقه الكود المصدري. وإذا مُكِّن وكان قاتلًا، توقف المترجم أيضًا بخطأ بعد عرضه. والوسيط <em>warning-list</em> متتالية من محدّدات التحذيرات، دون فواصل بينها. ومحدّد التحذير واحد مما يلي: <strong><code>+</code><em>num</em></strong>مكّن التحذير رقم <em>num</em>.<strong><code>-</code><em>num</em></strong>عطّل التحذير رقم <em>num</em>.<strong><code>@</code><em>num</em></strong>مكّن التحذير رقم <em>num</em> واجعله قاتلًا.<strong><code>+</code><em>num1</em>..<em>num2</em></strong>مكّن التحذيرات في المدى المعطى.<strong><code>-</code><em>num1</em>..<em>num2</em></strong>عطّل التحذيرات في المدى المعطى.<strong><code>@</code><em>num1</em>..<em>num2</em></strong>مكّن التحذيرات في المدى المعطى واجعلها قاتلة.<strong><code>+</code><em>letter</em></strong>مكّن مجموعة التحذيرات الموافقة لـ <em>letter</em>. ويمكن أن يكون الحرف كبيرًا أو صغيرًا.<strong><code>-</code><em>letter</em></strong>عطّل مجموعة التحذيرات الموافقة لـ <em>letter</em>. ويمكن أن يكون الحرف كبيرًا أو صغيرًا.<strong><code>@</code><em>letter</em></strong>مكّن مجموعة التحذيرات الموافقة لـ <em>letter</em> واجعلها قاتلة. ويمكن أن يكون الحرف كبيرًا أو صغيرًا.<em><strong>uppercase-letter</strong></em>مكّن مجموعة التحذيرات الموافقة لـ <em>uppercase-letter</em>.<em><strong>lowercase-letter</strong></em>عطّل مجموعة التحذيرات الموافقة لـ <em>lowercase-letter</em>. وبدلًا من ذلك، يمكن لـ <em>warning-list</em> أن تحدّد تحذيرًا واحدًا باسمه التذكّري (انظر أدناه)، كما يلي: <strong><code>+</code><em>name</em></strong>مكّن التحذير <em>name</em>.<strong><code>-</code><em>name</em></strong>عطّل التحذير <em>name</em>.<strong><code>@</code><em>name</em></strong>مكّن التحذير <em>name</em> واجعله قاتلًا. وتُهمَل أرقام التحذيرات وحروفها وأسماؤها غير المعرَّفة حاليًا. والتحذيرات هي التالية (والاسم الذي يلي كل رقم يحدّد الاسم التذكّري لذلك التحذير).</p>
<ul>
<li><strong>1 <code>comment-start</code></strong>: علامة بداية تعليق مريبة.</li>
<li><strong>2 <code>comment-not-end</code></strong>: علامة نهاية تعليق مريبة.</li>
<li><strong>3</strong>: مرادف مهجور للتنبيه ’deprecated’.</li>
<li><strong>4 <code>fragile-match</code></strong>: مطابقة أنماط هشّة: مطابقة تبقى شاملة حتى لو أُضيفت بوانٍ إضافية إلى أحد أنواع المتغيّرات المطابقة.</li>
<li><strong>5 <code>ignored-partial-application</code></strong>: دالة مطبَّقة جزئيًا: تعبير نتيجته من نوع دالة ويُهمَل.</li>
<li><strong>6 <code>labels-omitted</code></strong>: وسم محذوف في تطبيق دالة.</li>
<li><strong>7 <code>method-override</code></strong>: دالة أُعيد تعريفها.</li>
<li><strong>8 <code>partial-match</code></strong>: مطابقة جزئية: حالات ناقصة في مطابقة الأنماط.</li>
<li><strong>9 <code>missing-record-field-pattern</code></strong>: حقول ناقصة في نمط سجل.</li>
<li><strong>10 <code>non-unit-statement</code></strong>: تعبير في الطرف الأيسر من متتالية ليس نوعه <code>unit</code> (وليس دالة، انظر التحذير 5).</li>
<li><strong>11 <code>redundant-case</code></strong>: حالة زائدة في مطابقة أنماط (حالة مطابقة غير مستعملة).</li>
<li><strong>12 <code>redundant-subpat</code></strong>: نمط فرعي زائد في مطابقة أنماط.</li>
<li><strong>13 <code>instance-variable-override</code></strong>: متغيّر نسخة أُعيد تعريفه.</li>
<li><strong>14 <code>illegal-backslash</code></strong>: محرف هروب خلفي غير صحيح في ثابت سلسلة.</li>
<li><strong>15 <code>implicit-public-methods</code></strong>: دالة خاصة صارت عامة ضمنًا.</li>
<li><strong>16 <code>unerasable-optional-argument</code></strong>: معامل اختياري لا يمكن محوه.</li>
<li><strong>17 <code>undeclared-virtual-method</code></strong>: دالة مجرّدة غير معلنة.</li>
<li><strong>18 <code>not-principal</code></strong>: نوع غير أصلي.</li>
<li><strong>19 <code>non-principal-labels</code></strong>: نوع بلا أصلية.</li>
<li><strong>20 <code>ignored-extra-argument</code></strong>: معامل دالة غير مستعمل.</li>
<li><strong>21 <code>nonreturning-statement</code></strong>: عبارة لا تعود.</li>
<li><strong>22 <code>preprocessor</code></strong>: تحذير المعالج السابق.</li>
<li><strong>23 <code>useless-record-with</code></strong>: عبارة <code>with</code> زائدة في سجل.</li>
<li><strong>24 <code>bad-module-name</code></strong>: اسم وحدة سيئ: اسم ملف المصدر ليس اسم وحدة OCaml صحيحًا.</li>
<li><strong>25</strong>: مُهمَل: صار جزءًا من التحذير 8.</li>
<li><strong>26 <code>unused-var</code></strong>: متغيّر غير مستعمل مريب: متغيّر غير مستعمل مربوط بـ <code>let</code> أو <code>as</code>، ولا يبدأ بشرطة سفلية (<code>_</code>).</li>
<li><strong>27 <code>unused-var-strict</code></strong>: متغيّر غير مستعمل غير ضار: متغيّر غير مستعمل غير مربوط بـ <code>let</code> ولا <code>as</code>، ولا يبدأ بشرطة سفلية (<code>_</code>).</li>
<li><strong>28 <code>wildcard-arg-to-constant-constr</code></strong>: نمط بديل معطى وسيطًا لباني ثابت.</li>
<li><strong>29 <code>eol-in-string</code></strong>: نهاية سطر غير مهروبة في ثابت سلسلة (كود غير محمول).</li>
<li><strong>30 <code>duplicate-definitions</code></strong>: وسمان أو بانيان بالاسم نفسه معرَّفان في نوعين عوديين متبادلين.</li>
<li><strong>31 <code>module-linked-twice</code></strong>: وحدة تُربط مرتين في الملف التنفيذي نفسه. مُهمَل: صار خطأً صارمًا (منذ 5.1).</li>
<li><strong>32 <code>unused-value-declaration</code></strong>: إعلان قيمة غير مستعمل. (منذ 4.00)</li>
<li><strong>33 <code>unused-open</code></strong>: عبارة open غير مستعملة. (منذ 4.00)</li>
<li><strong>34 <code>unused-type-declaration</code></strong>: إعلان نوع غير مستعمل. (منذ 4.00)</li>
<li><strong>35 <code>unused-for-index</code></strong>: فهرس حلقة for غير مستعمل. (منذ 4.00)</li>
<li><strong>36 <code>unused-ancestor</code></strong>: متغيّر سلف غير مستعمل. (منذ 4.00)</li>
<li><strong>37 <code>unused-constructor</code></strong>: باني غير مستعمل. (منذ 4.00)</li>
<li><strong>38 <code>unused-extension</code></strong>: باني امتداد غير مستعمل. (منذ 4.00)</li>
<li><strong>39 <code>unused-rec-flag</code></strong>: علم rec غير مستعمل. (منذ 4.00)</li>
<li><strong>40 <code>name-out-of-scope</code></strong>: اسم باني أو وسم مستعمل خارج نطاقه. (منذ 4.01)</li>
<li><strong>41 <code>ambiguous-name</code></strong>: اسم باني أو وسم ملتبس. (منذ 4.01)</li>
<li><strong>42 <code>disambiguated-name</code></strong>: اسم باني أو وسم أُزيل التباسه (تحذير توافق). (منذ 4.01)</li>
<li><strong>43 <code>nonoptional-label</code></strong>: وسم غير اختياري مطبَّق كاختياري. (منذ 4.01)</li>
<li><strong>44 <code>open-shadow-identifier</code></strong>: عبارة open تحجب معرّفًا معرَّفًا سابقًا. (منذ 4.01)</li>
<li><strong>45 <code>open-shadow-label-constructor</code></strong>: عبارة open تحجب وسمًا أو بانيًا معرَّفًا سابقًا. (منذ 4.01)</li>
<li><strong>46 <code>bad-env-variable</code></strong>: خطأ في متغيّر بيئة. (منذ 4.01)</li>
<li><strong>47 <code>attribute-payload</code></strong>: حمولة سمة غير صحيحة. (منذ 4.02)</li>
<li><strong>48 <code>eliminated-optional-arguments</code></strong>: حذف ضمني لمعاملات اختيارية. (منذ 4.02)</li>
<li><strong>49 <code>no-cmi-file</code></strong>: ملف cmi غائب عند البحث عن اسم وحدة مستعار. (منذ 4.02)</li>
<li><strong>50 <code>unexpected-docstring</code></strong>: تعليق توثيق غير متوقّع. (منذ 4.03)</li>
<li><strong>51 <code>wrong-tailcall-expectation</code></strong>: نداء دالة موسوم بسمة <code>@tailcall</code> غير صحيحة. (منذ 4.03)</li>
<li><strong>52 <code>fragile-literal-pattern</code></strong> (انظر <strong>13.5.3</strong>): نمط ثابت هشّ. (منذ 4.03)</li>
<li><strong>53 <code>misplaced-attribute</code></strong>: سمة لا يمكن أن تظهر في هذا السياق. (منذ 4.03)</li>
<li><strong>54 <code>duplicated-attribute</code></strong>: سمة مستعملة أكثر من مرة على تعبير. (منذ 4.03)</li>
<li><strong>55 <code>inlining-impossible</code></strong>: الإدراج المضمَّن مستحيل. (منذ 4.03)</li>
<li><strong>56 <code>unreachable-case</code></strong>: حالة لا يمكن الوصول إليها في مطابقة أنماط (بالاعتماد على معلومات الأنواع). (منذ 4.03)</li>
<li><strong>57 <code>ambiguous-var-in-pattern-guard</code></strong> (انظر <strong>13.5.4</strong>): متغيّرات أنماط «أو» ملتبسة تحت حارس. (منذ 4.03)</li>
<li><strong>58 <code>no-cmx-file</code></strong>: ملف cmx مفقود. (منذ 4.03)</li>
<li><strong>59 <code>flambda-assignment-to-non-mutable-value</code></strong>: إسناد إلى قيمة غير قابلة للتغيير. (منذ 4.03)</li>
<li><strong>60 <code>unused-module</code></strong>: إعلان وحدة غير مستعمل. (منذ 4.04)</li>
<li><strong>61 <code>unboxable-type-in-prim-decl</code></strong>: نوع قابل لنزع الصندوق في إعلان أولي. (منذ 4.04)</li>
<li><strong>62 <code>constraint-on-gadt</code></strong>: قيد نوع على إعلان نوع GADT. (منذ 4.06)</li>
<li><strong>63 <code>erroneous-printed-signature</code></strong>: توقيع مطبوع خاطئ. (منذ 4.08)</li>
<li><strong>64 <code>unsafe-array-syntax-without-parsing</code></strong>: استعمال <code>-unsafe</code> مع معالج سابق يعيد شجرة صياغة. (منذ 4.08)</li>
<li><strong>65 <code>redefining-unit</code></strong>: إعلان نوع يعرّف باني ’()’ جديدًا. (منذ 4.08)</li>
<li><strong>66 <code>unused-open-bang</code></strong>: عبارة open! غير مستعملة. (منذ 4.08)</li>
<li><strong>67 <code>unused-functor-parameter</code></strong>: معامل موصِّل غير مستعمل. (منذ 4.10)</li>
<li><strong>68 <code>match-on-mutable-state-prevent-uncurry</code></strong>: مطابقة أنماط تعتمد على حالة قابلة للتغيير تمنع تنفيذ المعاملات المتبقية بلا كَري. (منذ 4.12)</li>
<li><strong>69 <code>unused-field</code></strong>: حقل سجل غير مستعمل. (منذ 4.13)</li>
<li><strong>70 <code>missing-mli</code></strong>: ملف واجهة مفقود. (منذ 4.13)</li>
<li><strong>71 <code>unused-tmc-attribute</code></strong>: سمة <code>@tail_mod_cons</code> غير مستعملة. (منذ 4.14)</li>
<li><strong>72 <code>tmc-breaks-tailcall</code></strong>: نداء ذيلي يتحوّل إلى نداء غير ذيلي بتحويل <code>@tail_mod_cons</code>. (منذ 4.14)</li>
<li><strong>73 <code>generative-application-expects-unit</code></strong>: موصِّل توليدي مطبَّق على بنية فارغة (<code>struct end</code>) بدلًا من <code>()</code>. (منذ 5.1)</li>
<li><strong>74 <code>degraded-to-partial-match</code></strong>: مطابقة أنماط تُترجم جزئية حتى لو بدت شاملة. (منذ 5.3)</li>
<li><strong>75 <code>unnecessarily-partial-tuple-pattern</code></strong>: نمط صفّ ينتهي بـ <code>..</code> لكنه يطابق نوعه المتوقع بالكامل. (منذ 5.4)</li>
<li><strong>A</strong>: كل التحذيرات.</li>
<li><strong>C</strong>: التحذيران 1 و2.</li>
<li><strong>D</strong>: مرادف للتحذير 3.</li>
<li><strong>E</strong>: مرادف للتحذير 4.</li>
<li><strong>F</strong>: مرادف للتحذير 5.</li>
<li><strong>K</strong>: التحذيرات 32 و33 و34 و35 و36 و37 و38 و39.</li>
<li><strong>L</strong>: مرادف للتحذير 6.</li>
<li><strong>M</strong>: مرادف للتحذير 7.</li>
<li><strong>P</strong>: مرادف للتحذير 8.</li>
<li><strong>R</strong>: مرادف للتحذير 9.</li>
<li><strong>S</strong>: مرادف للتحذير 10.</li>
<li><strong>U</strong>: التحذيران 11 و12.</li>
<li><strong>V</strong>: مرادف للتحذير 13.</li>
<li><strong>X</strong>: التحذيرات 14 و15 و16 و17 و18 و19 و20 و21 و22 و23 و24 و30.</li>
<li><strong>Y</strong>: مرادف للتحذير 26.</li>
<li><strong>Z</strong>: مرادف للتحذير 27.</li>
</ul>
<p>والإعداد الافتراضي هو <code>-w +a-4-7-9-27-29-30-32..42-44-45-48-50-60-66..70-74</code>. ويعرضه <code>ocamlc -help</code>. لاحظ أن التحذيرين 5 و10 لا يُطلقان دائمًا، حسب تفاصيل فاحص الأنواع الداخلية.</p>
<p><strong><code>-warn-error</code> <em>warning-list</em></strong></p>
<p>اجعل التحذيرات المحدّدة في الوسيط <em>warning-list</em> قاتلة. وسيتوقف المترجم بخطأ عندما يُطلق أحد هذه التحذيرات. و<em>warning-list</em> له المعنى نفسه في الخيار <code>-w</code>: فعلامة <code>+</code> (أو حرف كبير) تجعل التحذيرات الموافقة قاتلة، وعلامة <code>-</code> (أو حرف صغير) تعيدها تحذيرات غير قاتلة، وعلامة <code>@</code> تمكّن التحذيرات الموافقة وتجعلها قاتلة معًا. ملاحظة: لا يُنصح باستعمال مجموعات التحذيرات (أي الحروف) وسائطَ لـ <code>-warn-error</code> في كود الإنتاج، لأن ذلك قد يكسر بناءك عندما تضيف إصدارات OCaml المستقبلية تحذيرات جديدة. والإعداد الافتراضي هو <code>-warn-error -a</code> (لا تحذير قاتل).</p>
<p><strong><code>-warn-help</code></strong></p>
<p>اعرض وصف كل أرقام التحذيرات المتاحة.</p>
<p><strong><code>-where</code></strong></p>
<p>اطبع موضع المكتبة القياسية، ثم اخرج.</p>
<p><strong><code>-with-runtime</code></strong></p>
<p>يمنح الزوجان <code>-with-runtime</code> و<code>-without-runtime</code> تحكّمًا دقيقًا في طريقة ربط زمن التشغيل. و<code>-with-runtime</code> هو الافتراضي. وبإيجاز، فإنه يأمر بإدراج نظام وقت التشغيل، أو إشارة إلى المسار الافتراضي لنظام وقت التشغيل، في البرنامج أو الملف التنفيذي أو ملف الكائن الناتج. ويعتمد السلوك المفصّل على المترجم والخيارات المستعملة: فبالنسبة إلى ocamlc، في نمط الربط الافتراضي (دون استعمال <code>-custom</code> أو <code>-output-*</code>)، ينشئ <code>-with-runtime</code> ملفًا يمكن تنفيذه، بينما ينشئ <code>-without-runtime</code> صورة شيفرة بايتية صافية يجب تمريرها صراحةً إلى زمن تشغيل (أي <code>./foo</code> مقابل <code>ocamlrun ./foo</code>). وفي كل الاستعمالات الأخرى لـ ocamlc وocamlopt، يتحكّم <code>-with-runtime</code> و<code>-without-runtime</code> في ما إذا كان المترجم يمرّر أعلامًا للربط بزمن التشغيل المثبَّت (<code>-with-runtime</code>) أم يُشترط على المستخدم تمريرها (<code>-without-runtime</code>). ولمزيد من المعلومات عن الخيارين <code>-custom</code> و<code>-output-*</code>، انظر وثائقهما والقسم 23.7.6 من الدليل.</p>
<p><strong><code>-without-runtime</code></strong></p>
<p>لا يُدرج المترجم نظام وقت التشغيل (ولا إشارة إليه) في البرنامج أو الملف التنفيذي أو ملف الكائن الناتج؛ بل يجب توفيره على حدة. انظر الخيار <code>-with-runtime</code> للتفاصيل.</p>
<p><strong><code>-</code> <em>file</em></strong></p>
<p>عالج <em>file</em> اسم ملف، حتى لو بدأ بمحرف شرطة (<code>-</code>).</p>
<p><strong><code>-help</code> أو <code>--help</code></strong></p>
<p>اعرض ملخّص استعمال قصيرًا ثم اخرج.</p>
<h5>contextual-cli-control</h5>
<p>التحكّم السياقي في خيارات سطر الأوامر</p>
<p>يمكن تعديل سطر أوامر المترجم «من الخارج» بالآليات التالية. وهي تجريبية وقابلة للتغيير. وينبغي استعمالها فقط في العمل التجريبي والتطويري، لا في الحزم المنشورة.</p>
<p><strong><code>OCAMLPARAM</code> (متغيّر بيئة)</strong></p>
<p>مجموعة من الوسائط تُدرَج قبل الوسائط القادمة من سطر الأوامر أو بعده. وتُحدَّد الوسائط في قائمة يفصل بينها فاصلة من أزواج <code>name=value</code>. وتُستعمل <code>_</code> لتحديد موضع وسائط سطر الأوامر، أي إن <code>a=x,_,b=y</code> تعني أن <code>a=x</code> ينبغي تنفيذه قبل تحليل الوسائط، و<code>b=y</code> بعده. وأخيرًا، يمكن تحديد فاصل بديل بوصفه المحرف الأول من السلسلة، ضمن المجموعة <code>:|; ,</code>.</p>
<p><strong><code>ocaml_compiler_internal_params</code> (ملف في مجلد المكتبة القياسية)</strong></p>
<p>تعيين من أسماء الملفات إلى قوائم وسائط تُضاف إلى سطر الأوامر (وإلى وسائط <code>OCAMLPARAM</code>).</p>
<h2 id="133-modules-and-the-file-system-الوحدات-ونظام-الملفات"><bdi>13.3 Modules and the file system </bdi>(الوحدات ونظام الملفات)</h2>
<p>يهدف هذا القسم القصير إلى توضيح العلاقة بين أسماء الوحدات الموافقة لوحدات الترجمة وأسماء الملفات التي تحتوي واجهاتها المترجمة وتنفيذها المترجم.</p>
<p>يشتق المترجم دائمًا اسم الوحدة بأخذ الاسم الأساسي المبدوء بحرف كبير من ملف المصدر (ملف <code>.ml</code> أو <code>.mli</code>). أي إنه يحذف اسم المجلد البادئ، إن وُجد، وكذلك اللاحقة <code>.ml</code> أو <code>.mli</code>؛ ثم يجعل الحرف الأول كبيرًا، امتثالًا لاشتراط أن تكون أسماء الوحدات مبدوءة بحرف كبير. فمثلًا، ترجمة الملف <code>mylib/misc.ml</code> توفّر تنفيذًا للوحدة المسمّاة <code>Misc</code>. ويمكن لوحدات ترجمة أخرى أن تشير إلى مكوّنات معرَّفة في <code>mylib/misc.ml</code> بالأسماء <code>Misc.</code><em>name</em>؛ ويمكنها أيضًا أن تفعل <code>open Misc</code>، ثم تستعمل أسماء غير مؤهّلة <em>name</em>.</p>
<p>والملفان <code>.cmi</code> و<code>.cmo</code> الناتجان عن المترجم لهما الاسم الأساسي نفسه الذي لملف المصدر. ولذلك يكون الاسم الأساسي للملفات المترجمة دائمًا مساويًا (باستثناء كتابة الحرف الأول بحرف كبير) لاسم الوحدة التي تصفها (بالنسبة إلى ملفات <code>.cmi</code>) أو تنفّذها (بالنسبة إلى ملفات <code>.cmo</code>).</p>
<p>وعندما يصادف المترجم إشارة إلى معرّف وحدة حرّ <code>Mod</code>، فإنه يبحث في مسار البحث عن ملف مسمّى <code>Mod.cmi</code> أو <code>mod.cmi</code> ويحمّل الواجهة المترجمة الموجودة في ذلك الملف. وبالتالي لا يُنصح بإعادة تسمية ملفات <code>.cmi</code>: فيجب أن يوافق اسم ملف <code>.cmi</code> دائمًا اسم وحدة الترجمة التي ينفّذها. ويجوز نقلها إلى مجلد آخر، إذا حُفظ اسمها الأساسي وأُعطيت للمترجم خيارات <code>-I</code> الصحيحة. وسيشير المترجم إلى خطأ إذا حمّل ملف <code>.cmi</code> أُعيدت تسميته.</p>
<p>أما ملفات الشيفرة البايتية المترجمة (ملفات <code>.cmo</code>)، فيمكن إعادة تسميتها بحرّية بعد إنشائها. وذلك لأن الرابط لا يحاول أبدًا أن يجد بنفسه ملف <code>.cmo</code> الذي ينفّذ وحدة باسم معيّن: بل يعتمد على المستخدم في تقديم قائمة ملفات <code>.cmo</code> يدويًا.</p>
<h2 id="134-common-errors-الأخطاء-الشائعة"><bdi>13.4 Common errors </bdi>(الأخطاء الشائعة)</h2>
<p>يصف هذا القسم رسائل الخطأ الأكثر تكرارًا ويشرحها.</p>
<p><strong>Cannot find file <em>filename</em></strong></p>
<p>تعذّر إيجاد الملف المسمّى في المجلد الحالي ولا في مجلدات مسار البحث. و<em>filename</em> إما ملف واجهة مترجمة (ملف <code>.cmi</code>)، وإما ملف شيفرة بايتية مترجمة (ملف <code>.cmo</code>). فإذا كان لـ <em>filename</em> الشكل <em>mod</em><code>.cmi</code>، فهذا يعني أنك تحاول ترجمة ملف يشير إلى معرّفات من الوحدة <em>mod</em>، لكنك لم تترجم بعد واجهة للوحدة <em>mod</em>. الإصلاح: ترجم <em>mod</em><code>.mli</code> أو <em>mod</em><code>.ml</code> أولًا، لإنشاء الواجهة المترجمة <em>mod</em><code>.cmi</code>. وإذا كان لـ <em>filename</em> الشكل <em>mod</em><code>.cmo</code>، فهذا يعني أنك تحاول ربط ملف كائن بالشيفرة البايتية غير موجود بعد. الإصلاح: ترجم <em>mod</em><code>.ml</code> أولًا. وإذا كان برنامجك يمتد على عدة مجلدات، فقد يظهر هذا الخطأ أيضًا لأنك لم تحدّد المجلدات التي يُبحث فيها. الإصلاح: أضف خيارات <code>-I</code> الصحيحة إلى سطر الأوامر.</p>
<p><strong>Corrupted compiled interface <em>filename</em></strong></p>
<p>ينتج المترجم هذا الخطأ عندما يحاول قراءة ملف واجهة مترجمة (ملف <code>.cmi</code>) ذي بنية خاطئة. وهذا يعني أن شيئًا ما أخفق عند كتابة ملف <code>.cmi</code> هذا: امتلأ القرص، أو قُوطع المترجم في منتصف إنشاء الملف، وما إلى ذلك. وقد يظهر هذا الخطأ أيضًا إذا عُدّل ملف <code>.cmi</code> بعد إنشائه بواسطة المترجم. الإصلاح: احذف ملف <code>.cmi</code> التالف وأعد بناءه.</p>
<p><strong>This expression has type <em>t</em>₁, but is used with type <em>t</em>₂</strong></p>
<p>هذا هو بفارق كبير أكثر أخطاء الأنواع شيوعًا في البرامج. النوع <em>t</em>₁ هو النوع المستنتج للتعبير (الجزء من البرنامج المعروض في رسالة الخطأ)، بالنظر إلى التعبير نفسه. والنوع <em>t</em>₂ هو النوع المتوقّع من سياق التعبير؛ ويُستدل عليه بالنظر إلى كيفية استعمال قيمة هذا التعبير في بقية البرنامج. فإذا لم يكونا متوافقين (<em>t</em>₁ و<em>t</em>₂)، أُنتج الخطأ أعلاه. وفي بعض الحالات يصعب فهم سبب عدم توافق النوعين <em>t</em>₁ و<em>t</em>₂. فمثلًا قد يبلّغ المترجم أن «expression of type <code>foo</code> cannot be used with type <code>foo</code>»، ويبدو فعلًا أن النوعين <code>foo</code> متوافقان. وهذا ليس صحيحًا دائمًا. فقد يكون لبانيَي أنواع الاسم نفسه، لكنهما يمثّلان في الواقع نوعين مختلفين. وقد يحدث هذا إذا أُعيد تعريف باني نوع. مثال: <code>type foo = A | B</code> ثم <code>let f = function A -&gt; 0 | B -&gt; 1</code> ثم <code>type foo = C | D</code> ثم <code>f C</code>.</p>
<p>وينتج عن هذا رسالة الخطأ «expression <code>C</code> of type <code>foo</code> cannot be used with type <code>foo</code>».</p>
<p><strong>The type of this expression, <em>t</em>, contains type variables that cannot be generalized</strong></p>
<p>يمكن أن تكون متغيّرات الأنواع (<code>'a</code>، <code>'b</code>، …) في نوع <em>t</em> في إحدى حالتين: معمَّمة (أي إن النوع <em>t</em> صالح لكل تجسيدات المتغيّرات الممكنة) وغير معمَّمة (أي إن النوع <em>t</em> صالح لتجسيد واحد فقط من المتغيّرات). وفي ربط <code>let</code> بصيغة <code>let</code><em>name</em><code>=</code><em>expr</em>، يعمّم فاحص الأنواع عادةً أكبر عدد ممكن من متغيّرات الأنواع في نوع <em>expr</em>. غير أن هذا يؤدي إلى فقدان السلامة (قد ينهار برنامج صحيح الأنواع) بالاقتران مع بنى بيانات قابلة للتغيير ومتعدّدة الأشكال. ولتجنّب ذلك، لا يُجري التعميم عند روابط <code>let</code> إلا إذا كان التعبير المربوط <em>expr</em> ينتمي إلى صنف «القيم الصياغية»، الذي يشمل الثوابت والمعرّفات والدوال وصفوف القيم الصياغية، وغيرها. وفي كل الحالات الأخرى (مثلًا إذا كان <em>expr</em> تطبيق دالة)، فقد تكون قيمة متغيّرة متعدّدة الأشكال قد أُنشئت، ولذلك يُعطَّل التعميم لكل المتغيّرات الواقعة في فروع النوع المتغايرة عكسيًا أو غير المتغايرة. فمثلًا، إذا كان نوع قيمة غير صياغية هو <code>'a list</code>، كان المتغيّر قابلًا للتعميم (فـ <code>list</code> باني نوع متغاير طرديًا)، لكنه ليس كذلك في <code>'a list -&gt; 'a list</code> (فالفرع الأيسر من <code>-&gt;</code> متغاير عكسيًا) ولا في <code>'a ref</code> (<code>ref</code> غير متغاير). ولا تسبب متغيّرات الأنواع غير المعمَّمة في نوع أي صعوبات داخل بنية أو وحدة ترجمة معيّنة (محتويات ملف <code>.ml</code>، أو جلسة تفاعلية)، لكن لا يمكن السماح بها في التوقيعات ولا في الواجهات المترجمة (ملف <code>.cmi</code>)، لأنها قد تُستعمل على نحو غير متسق لاحقًا. ولذلك يشير المترجم إلى خطأ عندما تعرّف بنية أو وحدة ترجمة قيمة <em>name</em> يحتوي نوعها متغيّرات أنواع غير معمَّمة. وهناك طريقتان لإصلاح هذا الخطأ: أضف قيد نوع أو ملف <code>.mli</code> لإعطاء <em>name</em> نوعًا وحيد الشكل (بلا متغيّرات أنواع). فمثلًا، بدلًا من كتابة <code>let sort_int_list = List.sort Stdlib.compare</code> (والنوع المستنتج <code>'a list -&gt; 'a list</code>، مع <code>'a</code> غير معمَّم)، اكتب <code>let sort_int_list : int list -&gt; int list = List.sort Stdlib.compare</code>.</p>
<p>والطريقة الثانية: أعد بناء <em>expr</em> تعبيرًا صياغيًا، مثلًا بتوسيع إيتا له.</p>
<p><strong>Reference to undefined global <em>mod</em></strong></p>
<p>يظهر هذا الخطأ عند محاولة ربط مجموعة ملفات ناقصة أو خاطئة الترتيب. فإما أنك نسيت توفير تنفيذ لوحدة الترجمة المسمّاة <em>mod</em> على سطر الأوامر (عادةً الملف المسمّى <em>mod</em><code>.cmo</code>، أو مكتبة تحتوي ذلك الملف). الإصلاح: أضف ملف <code>.ml</code> أو <code>.cmo</code> المفقود إلى سطر الأوامر. وإما أنك وفّرت تنفيذًا للوحدة المسمّاة <em>mod</em>، لكنه يأتي متأخرًا جدًا على سطر الأوامر: فيجب أن يسبق تنفيذ <em>mod</em> كل ملفات كائنات الشيفرة البايتية التي تشير إلى <em>mod</em>. الإصلاح: غيّر ترتيب ملفات <code>.ml</code> و<code>.cmo</code> على سطر الأوامر. وبالطبع ستواجه هذا الخطأ دائمًا إذا كانت لديك دوال عودية متبادلة بين الوحدات. أي إذا كانت الدالة <code>Mod1.f</code> تنادي الدالة <code>Mod2.g</code>، والدالة <code>Mod2.g</code> تنادي الدالة <code>Mod1.f</code>. وفي هذه الحالة، أيًّا كانت التبديلات التي تجريها على سطر الأوامر، سيُرفض البرنامج وقت الربط. الإصلاحات: ضع <code>f</code> و<code>g</code> في الوحدة نفسها؛ أو اجعل إحدى الدالتين معاملًا للأخرى، أي بدلًا من <code>mod1.ml: let f x = ... Mod2.g ...</code> و<code>mod2.ml: let g y = ... Mod1.f ...</code>، اكتب <code>mod1.ml: let f g x = ... g ...</code> و<code>mod2.ml: let rec g y = ... Mod1.f g ...</code>، ثم اربط <code>mod1.cmo</code> قبل <code>mod2.cmo</code>؛ أو استعمل مرجعًا لحفظ إحدى الدالتين، كما في: <code>mod1.ml: let forward_g = ref ((fun x -&gt; failwith &quot;forward_g&quot;) : &lt;type&gt;)</code> و<code>let f x = ... !forward_g ...</code>، و<code>mod2.ml: let g y = ... Mod1.f ...</code> و<code>let _ = Mod1.forward_g := g</code>.</p>
<p><strong>The external function <em>f</em> is not available</strong></p>
<p>يظهر هذا الخطأ عند محاولة ربط كود ينادي دوال خارجية مكتوبة بلغة C. وكما هو موضّح في الفصل 23، يجب ربط هذا الكود بمكتبات C التي تنفّذ دالة C المطلوبة <em>f</em>. وإذا لم تكن مكتبات C هذه مكتبات مشتركة (DLLs)، وجب ربط الكود في نمط «زمن التشغيل المخصّص». الإصلاح: أضف مكتبات C المطلوبة إلى سطر الأوامر، وربما الخيار <code>-custom</code>.</p>
<h2 id="135-warning-reference-مرجع-التحذيرات"><bdi>13.5 Warning reference </bdi>(مرجع التحذيرات)</h2>
<p>يصف هذا القسم بعض التحذيرات ويشرحها بالتفصيل:</p>
<h3 id="1351-warning-6-label-omitted-in-function-application-التحذير-6-وسم-محذوف-في-تطبيق-دالة"><bdi>13.5.1 Warning 6: Label omitted in function application </bdi>(التحذير 6: وسم محذوف في تطبيق دالة)</h3>
<p>يدعم OCaml التطبيقات الكاملة <code>labels-omitted</code>: فإذا كانت للدالة رتبة معروفة، وكانت كل المعاملات بلا وسوم، وكان عددها يطابق عدد المعاملات غير الاختيارية، فإن الوسوم تُهمَل وتُطابَق المعاملات غير الاختيارية بترتيب تعريفها. وتُعطى المعاملات الاختيارية قيمها الافتراضية.</p>
<pre><code class="language-text">let f ~x ~y = x + y
let test = f 2 3

&gt; let test = f 2 3
&gt;            ^
&gt; Warning 6 [labels-omitted]: labels x, y were omitted in the application of this function.
</code></pre>
<p>أُدعم هذا التطبيق من نوع <code>labels-omitted</code> عندما أُضيفت الوسوم إلى OCaml، لتسهيل إدخال الوسوم تدريجيًا في قاعدة كود. غير أن له عيب إضعاف انضباط الوسم: فإذا كنت تستعمل الوسوم لمنع المستدعين من إعادة ترتيب معاملين من النوع نفسه عن طريق الخطأ، فإن <code>labels-omitted</code> تجعل هذا الخطأ ممكنًا مجددًا.</p>
<p>يحذّر التحذير 6 عند استعمال التطبيقات من نوع <code>labels-omitted</code>، ليثني عن استعمالها. وعندما أُدخلت الوسوم، لم يكن هذا التحذير ممكَّنًا افتراضيًا، فكان المستخدمون يستعملون تطبيقات <code>labels-omitted</code>، وفي كثير من الأحيان دون أن ينتبهوا.</p>
<p>ومع الوقت صار من الاصطلاح تمكين هذا التحذير لتجنّب أخطاء ترتيب المعاملات. والتحذير الآن ممكَّن افتراضيًا، منذ OCaml 4.13. ولم تعد تطبيقات <code>labels-omitted</code> موصى بها، لكن المستخدمين الذين يريدون الحفاظ على هذا الأسلوب الانتقالي يمكنهم تعطيل التحذير صراحةً.</p>
<h3 id="1352-warning-9-missing-fields-in-a-record-pattern-التحذير-9-حقول-ناقصة-في-نمط-سجل"><bdi>13.5.2 Warning 9: missing fields in a record pattern </bdi>(التحذير 9: حقول ناقصة في نمط سجل)</h3>
<p>عند مطابقة الأنماط على السجلات، قد يكون من المفيد مطابقة حقول قليلة فقط من سجل. ويمكن حذف الحقول ضمنًا أو صراحةً بإنهاء نمط السجل بـ <code>; _</code>. غير أن الحذف الضمني للحقول يتنافر مع فحوص شمول مطابقة الأنماط. وتمكين التحذير 9 يعطي الأولوية لفحوص الشمول على سهولة الحذف الضمني للحقول، ويحذّر عند الحذف الضمني للحقول في أنماط السجلات. وخصوصًا، يمكن لهذا التحذير أن يساعد في كشف نمط سجل شامل قد يحتاج إلى تحديث بعد إضافة حقول جديدة إلى نوع سجل.</p>
<pre><code class="language-text">type &#x27;a point = {x : &#x27;a; y : &#x27;a}
let dx { x } = x (* implicit field elision: trigger warning 9 *)
let dy { y; _ } = y (* explicit field elision: do not trigger warning 9 *)
</code></pre>
<h3 id="1353-warning-52-fragile-constant-pattern-التحذير-52-نمط-ثابت-هش"><bdi>13.5.3 Warning 52: fragile constant pattern </bdi>(التحذير 52: نمط ثابت هشّ)</h3>
<p>بعض البواني، مثل بواني الاستثناءين <code>Failure</code> و<code>Invalid_argument</code>، تأخذ معاملًا قيمة <code>string</code> تحتوي رسالة نصية موجّهة إلى المستخدم.</p>
<p>وهذه الرسائل النصية ليست عادةً مستقرّة مع الوقت: فقد تُنقّح مواضع البناء لهذه البواني الرسالة في إصدار مستقبلي لتكون أوضح، وما إلى ذلك. ولذلك فمن الخطر مطابقة القيمة الدقيقة للرسالة. فمثلًا، حتى OCaml 4.02 كان <code>Array.iter2</code> يرفع الاستثناء</p>
<pre><code class="language-text">  Invalid_argument &quot;arrays must have the same length&quot;
</code></pre>
<p>ومنذ 4.03 يرفع الرسالة الأكثر إفادة</p>
<pre><code class="language-text">  Invalid_argument &quot;Array.iter2: arrays must have the same length&quot;
</code></pre>
<p>لكن هذا يعني أن أي كود من الشكل</p>
<pre><code class="language-text">  try ...
  with Invalid_argument &quot;arrays must have the same length&quot; -&gt; ...
</code></pre>
<p>صار الآن معطوبًا وقد يعاني استثناءات غير ملتقطة.</p>
<p>والتحذير 52 موجود لمنع المستخدمين من كتابة كود هشّ كهذا أصلًا. وهو لا يظهر عند كل مطابقة على سلسلة حرفية، بل في الحالة التي يعبّر فيها مؤلفو المكتبة عن نيتهم في تغيير قيمة معامل الباني في المستقبل، باستعمال السمة <code>ocaml.warn_on_literal_pattern</code> (انظر قسم الدليل عن السمات المدمجة في 12.12.1):</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t =
  | <span class="hljs-type">Foo</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> [@ocaml.warn_on_literal_pattern]
  | <span class="hljs-type">Bar</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>

<span class="hljs-keyword">let</span> no_warning = <span class="hljs-keyword">function</span>
  | <span class="hljs-type">Bar</span> <span class="hljs-string">&quot;specific value&quot;</span> -&gt; <span class="hljs-number">0</span>
  | _ -&gt; <span class="hljs-number">1</span>

<span class="hljs-keyword">let</span> warning = <span class="hljs-keyword">function</span>
  | <span class="hljs-type">Foo</span> <span class="hljs-string">&quot;specific value&quot;</span> -&gt; <span class="hljs-number">0</span>
  | _ -&gt; <span class="hljs-number">1</span>

<span class="hljs-type">Warning</span> <span class="hljs-number">52</span> [fragile-literal-pattern]: <span class="hljs-type">Code</span> should not depend on the actual
  values <span class="hljs-keyword">of</span> this constructor&#x27;s arguments.
  <span class="hljs-type">They</span> are only <span class="hljs-keyword">for</span> information <span class="hljs-keyword">and</span> may change <span class="hljs-keyword">in</span> future versions.
  (see manual section <span class="hljs-number">13.5</span>.<span class="hljs-number">3</span>)
</code></pre>
<p>وخصوصًا، فإن كل الاستثناءات المدمجة التي تأخذ معاملًا من نوع سلسلة مضبوطة عليها هذه السمة: <code>Invalid_argument</code> و<code>Failure</code> و<code>Sys_error</code> كلها ستطلق هذا التحذير إذا طابقت معامل سلسلة محدّدًا.</p>
<p>علاوةً على ذلك، فإن الاستثناءات المدمجة التي تأخذ معاملًا بنيويًا يشمل سلسلة مضبوطة عليها السمة أيضًا: <code>Assert_failure</code> و<code>Match_failure</code> ستطلقان التحذير لنمط يستعمل سلسلة حرفية لمطابقة العنصر الأول من معامل الصفّ الخاص بهما.</p>
<p>وإذا أطلق كودك هذا التحذير، فإنه يجب <em>ألا</em> تغيّر طريقة اختبارك للسلسلة المحدّدة تجنّبًا للتحذير (مثلًا باستعمال مساواة السلاسل في الطرف الأيمن بدلًا من نمط حرفي)، لأن كودك سيبقى هشًّا. بل ينبغي عليك توسيع نطاق النمط بمطابقة كل القيم الممكنة.</p>
<pre><code class="language-text">let warning = function
  | Foo _ -&gt; 0
  | _ -&gt; 1
</code></pre>
<p>وقد يستلزم هذا بعض الحذر: فإذا كان المفحوص قد يعيد حالات مختلفة من النمط نفسه، أو يرفع تجسيدات متمايزة من الاستثناء نفسه، فقد تحتاج إلى تعديل كودك لفصل تلك الحالات المتعددة.</p>
<p>فمثلًا،</p>
<pre><code class="language-text">try (int_of_string count_str, bool_of_string choice_str) with
  | Failure &quot;int_of_string&quot; -&gt; (0, true)
  | Failure &quot;bool_of_string&quot; -&gt; (-1, false)
</code></pre>
<p>ينبغي إعادة كتابته في اختبارات أكثر ذرّية. فمثلًا، باستعمال أنماط <code>exception</code> الموثّقة في القسم 11.6، يمكن كتابة:</p>
<pre><code class="language-text">match int_of_string count_str with
  | exception (Failure _) -&gt; (0, true)
  | count -&gt;
    begin match bool_of_string choice_str with
    | exception (Failure _) -&gt; (-1, false)
    | choice -&gt; (count, choice)
    end
</code></pre>
<p>والحالة الوحيدة التي لا يمكن فيها هذا التحويل هي إذا كان نداء دالة معيّن قد يرفع استثناءات متمايزة بالباني نفسه لكن بقيم سلاسل مختلفة. وفي هذه الحالة سيكون عليك فحص قيم سلاسل محدّدة. وهذا تصميم واجهة برمجية خطر وينبغي الثني عنه: فالأفضل تعريف بواني استثناءات أكثر دقة بدلًا من تخزين معلومات مفيدة في سلاسل.</p>
<h3 id="1354-warning-57-ambiguous-or-pattern-variables-under-guard-التحذير-57-متغيرات-أنماط-أو-ملتبسة-تحت-حارس"><bdi>13.5.4 Warning 57: Ambiguous or-pattern variables under guard </bdi>(التحذير 57: متغيّرات أنماط «أو» ملتبسة تحت حارس)</h3>
<p>تُحدَّد دلالة أنماط «أو» في OCaml بانحياز من اليسار إلى اليمين: فالقيمة <em>v</em> تطابق النمط <em>p</em> <code>|</code> <em>q</em> إذا طابقته <em>p</em> أو <em>q</em>، لكن إذا طابقتهما معًا، فإن البيئة الملتقطة بالمطابقة هي البيئة التي التقطتها <em>p</em>، وليست التي التقطتها <em>q</em> أبدًا.</p>
<p>ومع أن هذه الخصيصة بديهية عمومًا، فهناك حالة محدّدة على الأقل قد يُتوقّع فيها دلالة مختلفة. اعتبر نمطًا يتبعه حارس <code>when</code>: <code>|</code> <em>p</em> <code>when</code> <em>g</em> <code>-&gt;</code> <em>e</em>، فمثلًا:</p>
<pre><code class="language-text">     | ((Const x, _) | (_, Const x)) when is_neutral x -&gt; branch
</code></pre>
<p>الدلالة واضحة: طابق المفحوص بالنمط، وإذا طابقه فاختبر الحارس، وإذا نجح الحارس فخذ الفرع. وخصوصًا، اعتبر الدخل <code>(Const</code> <em>a</em><code>, Const</code> <em>b</em><code>)</code>، حيث تفشل <em>a</em> في الاختبار <code>is_neutral</code> <em>a</em>، بينما تنجح <em>b</em> في الاختبار <code>is_neutral</code> <em>b</em>. فبالدلالة من اليسار إلى اليمين، لا يأخذ الدخلُ البندَ أعلاه: إذ تنجح مطابقة <code>(Const</code> <em>a</em><code>, Const</code> <em>b</em><code>)</code> مع نمط «أو» في الفرع الأيسر، فتعيد البيئة <em>x</em> <code>-&gt;</code> <em>a</em>، ثم يُختبر الحارس <code>is_neutral</code> <em>a</em> فيفشل، فلا يُؤخذ الفرع.</p>
<p>غير أن دلالة أخرى قد تُعدّ أكثر بداهة هنا: أي صفّ يكون أحد طرفيه ناجحًا في الاختبار سيأخذ الفرع. وبهذه الدلالة يكون المقتطف السابق مكافئًا لـ</p>
<pre><code class="language-text">     | (Const x, _) when is_neutral x -&gt; branch
     | (_, Const x) when is_neutral x -&gt; branch
</code></pre>
<p>وهذه <em>ليست</em> الدلالة التي يتبنّاها OCaml.</p>
<p>والتحذير 57 مخصّص لهذه الحالات الملبسة حيث لا تكافئ الدلالة المحدّدة من اليسار إلى اليمين دلالة غير حتمية (يمكن أخذ أي فرع) بالنسبة إلى حارس معيّن. وبالأدق، يحذّر عندما يستعمل الحارس متغيّرات «ملتبسة»، أي مربوطة بأجزاء مختلفة من المفحوصات بواسطة طرفين مختلفين من نمط «أو».</p>
<h3 id="1355-warning-74-pattern-matching-degraded-to-partial-التحذير-74-مطابقة-الأنماط-منحدرة-إلى-جزئية"><bdi>13.5.5 Warning 74: Pattern matching degraded to partial. </bdi>(التحذير 74: مطابقة الأنماط منحدرة إلى جزئية)</h3>
<p>يُجري فاحص الأنواع في OCaml تحليل شمول ليميّز المطابقات «الشاملة»، التي تُعالَج فيها كل قيم الدخل الممكنة ببند، من المطابقات «الجزئية»، التي قد لا تطابق فيها بعض القيم أي بند فترفع استثناء <code>Match_failure</code>. والمطابقات الشاملة تولّد كودًا أفضل قليلًا.</p>
<p>وهناك حالات نادرة قد يخطئ فيها تحليل الشمول هذا: فيعتقد فاحص الأنواع أن مطابقة الأنماط شاملة، لكن بعض القيم قد تجرّب البنود بالترتيب وتفشل في مطابقة أي منها. وعندما يكشف مترجم مطابقة الأنماط أنه قد يكون في هذه الحالة، فإنه يترجم مطابقة الأنماط جزئية على نحو تحوّطي، ويصدر هذا التحذير. وفي بعض الحالات يكون هذا الافتراض التحوّطي لازمًا (فالمطابقة كانت جزئية)، وفي حالات أخرى يكون في الواقع تحوّطيًا أكثر من اللازم (فالتحليل الأدق يرى أنها شاملة فعلًا).</p>
<p>وهذه الحالة تحدث نادرًا: فالحالة الوحيدة المعروفة تشترط مطابقة على حقول قابلة للتغيير. علاوةً على ذلك، فإن الغالبية العظمى من البرامج لن ترى أي فرق في الأداء إن حدث ذلك. ولهذه الأسباب، فإن التحذير معطّل افتراضيًا: فنحن نعتقد أن النهج الصحيح عند حدوث هذه الحالة هو ألا نفعل شيئًا على الإطلاق.</p>
<p>غير أن بعض المستخدمين الخبراء قد يكونون مع ذلك مهتمين بمعرفة ما إذا كانت بعض مطابقات الأنماط في قاعدة كودهم قد تتأثر بهذه المشكلة، لسببين:</p>
<ol>
<li>
<p>قد يريد المستخدمون أن يستدلوا بيقين على الأجزاء من الكود التي قد ترفع استثناء <code>Match_failure</code>.</p>
</li>
<li>
<p>قد يريد المستخدمون الخبراء الحريصون على الأداء فحص الكود المولَّد بـ <code>-dlambda</code> إذا كانت مطابقة الأنماط المتأثرة في قسم حرج من حيث الأداء.</p>
</li>
</ol>
<p>وفي بقية هذا القسم نشرح الحالة الوحيدة المعروفة التي يحدث فيها هذا التبؤس.</p>
<h5><bdi>Repeated matches in mutable positions </bdi>(تكرار المطابقات في مواضع قابلة للتغيير)</h5>
<p>عندما تحتوي مطابقة أنماط على أنماط على حقول قابلة للتغيير، فمن الممكن نظريًا أن تتغيّر قيمة هذه الحقول على نحو متزامن مع منطق المطابقة، فيؤدي هذا التغيير إلى إخفاق البنود المتبقية في المطابقة، حتى لو بدت مطابقة الأنماط شاملة، فهي لا تطلق التحذير 8.</p>
<p>اعتبر مثلًا:</p>
<pre><code class="language-text">let f : bool * bool ref -&gt; unit = function
| (true, {contents = true}) -&gt; ()
| (_, r) when (r.contents &lt;- true; false) -&gt; assert false
| (false, _) -&gt; ()
| (_, {contents = false}) -&gt; ()

let () = f (true, ref false)
(* Exception: Match_failure(...) *)
</code></pre>
<p>يُجري فاحص الأنواع في OCaml تحليل الشمول دون اعتبار احتمال تغييرات متزامنة للمفحوص، ويعتقد أن الدالة <code>f</code> شاملة. والدالة <code>f</code> <em>جزئية</em> فعلًا بسبب الآثار الجانبية على حقول قابلة للتغيير.</p>
<p>لاحظ أن النسخة التالية قد تتأثر أيضًا:</p>
<pre><code class="language-text">let g : bool * bool ref -&gt; unit = function
| (true, {contents = true}) -&gt; ()
| (false, _) -&gt; ()
| (_, {contents = false}) -&gt; ()
</code></pre>
<p>في هذا المثال لا يوجد حارس <code>when</code> يغيّر المفحوص، لكن من الممكن أن يغيّر تسابق بيانات آتٍ من نطاق آخر الحقلَ الثاني من الدخل في اللحظة الخطأ بالضبط، فيؤدي إلى سلوك <code>Match_failure</code> نفسه. وبعبارة أخرى، قد تكون الدالة <code>g</code> <em>جزئية</em> في وجود آثار جانبية على حقول قابلة للتغيير.</p>
<p>ومعظم الأنماط ذات الحقول القابلة للتغيير <em>غير</em> متأثرة بهذه المشكلة، لأن حقلها القابل للتغيير يُقرأ مرة واحدة فقط بواسطة كود تدفّق التحكّم المولَّد بمترجم مطابقة الأنماط. فمثلًا، التبسيط التالي لمثالنا <em>لا</em> يعاني هذه المشكلة:</p>
<pre><code class="language-text">let h : bool ref -&gt; unit = function
| ({contents = true}) -&gt; ()
| r when (r.contents &lt;- true; false) -&gt; assert false
| ({contents = false}) -&gt; ()
</code></pre>
<p>وكون الحقل القابل للتغيير يُقرأ مرة أو عدة مرات يعتمد على تنفيذ مترجم مطابقة الأنماط، وليس على خصيصة من مطابقة الأنماط على مستوى المصدر.</p>
<p>وعندما يكشف المترجم أن هذه الحالة ممكنة — أي أن النمط <em>جزئي</em> أو أنه <em>قد يكون</em> جزئيًا كما في الأمثلة أعلاه — فإنه يطلق التحذير 74 إذا كان ممكَّنًا.</p>
<p>ملاحظة: أُدخل هذا التحذير في OCaml 5.3؛ والإصدارات الأقدم من مترجم OCaml لم تكن تحذّر، ولم تكن تضمن توليد حالة <code>Match_failure</code> في مثل هذه الحالات: بل كانت تولّد كودًا (أكثر كفاءة قليلًا لكنه) غير صحيح، وقد ينتهك سلامة الأنواع والذاكرة في حالة تغيير متزامن أثناء المطابقة.</p>
`,r={book:e,chapter:o,chapterTitle:c,slug:n,title:d,headings:t,html:s};export{e as book,o as chapter,c as chapterTitle,r as default,t as headings,s as html,n as slug,d as title};
