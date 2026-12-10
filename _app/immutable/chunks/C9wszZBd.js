const o="ocaml-manual",e="ch14",c="النظام التفاعلي أو REPL (ocaml)",n="index",d="14 The toplevel system or REPL (ocaml) (النظام التفاعلي أو REPL (ocaml))",t=[{depth:2,id:"141-options-الخيارات",text:"14.1 Options (الخيارات)"},{depth:2,id:"142-toplevel-directives-توجيهات-النظام-التفاعلي",text:"14.2 Toplevel directives (توجيهات النظام التفاعلي)"},{depth:2,id:"143-the-toplevel-and-the-module-system-النظام-التفاعلي-ونظام-الوحدات",text:"14.3 The toplevel and the module system (النظام التفاعلي ونظام الوحدات)"},{depth:2,id:"144-common-errors-الأخطاء-الشائعة",text:"14.4 Common errors (الأخطاء الشائعة)"},{depth:2,id:"145-building-custom-toplevel-systems-ocamlmktop-بناء-أنظمة-تفاعلية-مخصصة-ocamlmktop",text:"14.5 Building custom toplevel systems: ocamlmktop (بناء أنظمة تفاعلية مخصّصة: ocamlmktop)"},{depth:3,id:"1451-options-الخيارات",text:"14.5.1 Options (الخيارات)"},{depth:2,id:"146-the-native-toplevel-ocamlnat-experimental-النظام-التفاعلي-الأصلي-ocamlnat-تجريبي",text:"14.6 The native toplevel: ocamlnat (experimental) (النظام التفاعلي الأصلي: ocamlnat (تجريبي))"}],r=`<h1><bdi>14 The toplevel system or REPL (ocaml) </bdi>(النظام التفاعلي أو REPL)</h1>
<p>يصف هذا الفصل <code>ocaml</code>، وهو النظام التفاعلي في OCaml الذي يتيح استعمال النظام عبر حلقة قراءة‑تقييم‑طباعة (REPL). وفي هذا النمط يقرأ النظام عبارات OCaml من المدخل بشكل متكرّر، ثم يفحص أنواعها ويترجمها ويقيّمها، ثم يطبع النوع المستنتج والقيمة الناتجة إن وُجدت. وتنتهي <code>ocaml</code> عند بلوغ نهاية الملف على المدخل القياسي.</p>
<p>ويمكن أن يمتدّ المدخل إلى النظام التفاعلي على عدّة أسطر. ويبدأ بعد المطالبة <code>#</code> (علامة الشبك) التي يطبعها النظام، وينتهي بـ <code>;;</code> (فاصلة منقوطة مزدوجة) تتبعها فراغات وتعليقات اختيارية ونهاية سطر. ويتألّف المدخل من عبارة تفاعلية واحدة أو أكثر، وفق التركيب التالي:</p>
<pre><code class="language-text">toplevel-input::= { definition } ;; ∣ expr ;; ∣ # ident [ directive-argument ] ;; directive-argument::= string-literal ∣ integer-literal ∣ value-path ∣ true ∣ false
</code></pre>
<p>يمكن أن تتألف العبارة من متتالية تعريفات، كتلك الموجودة في تطبيقات وحدات الترجمة أو في تعابير الوحدات <code>struct</code> … <code>end</code>. ويمكن للتعريفات أن تربط أسماء قيم أو أسماء أنواع أو استثناءات أو أسماء وحدات أو أسماء أنواع وحدات. وينفّذ النظام التفاعلي هذه الربطات، ثم يطبع الأنواع والقيم (إن وُجدت) للأسماء المعرَّفة بهذه الطريقة.</p>
<p>ويمكن أن تتألف العبارة أيضًا من تعبير قيمة (القسم 11.7). فتُقيَّم ببساطة دون إجراء أي ربطة، وتُطبع قيمتها.</p>
<p>وأخيرًا، يمكن أن تتألف العبارة من توجيه تفاعلي يبدأ بـ <code>#</code> (علامة الشبك). وتتحكّم هذه التوجيهات في سلوك النظام التفاعلي، وهي مدرجة أدناه في القسم 14.2.</p>
<blockquote>
<p><strong>Unix:</strong> يبدأ النظام التفاعلي بالأمر <code>ocaml</code> كما يلي: ocaml <em>options</em> <em>objects</em> في النمط التفاعلي، وocaml <em>options</em> <em>objects</em> <em>scriptfile</em> في نمط السكربت. وتُوصف <em>options</em> أدناه. و<em>objects</em> أسماء ملفات تنتهي بـ <code>.cmo</code> أو <code>.cma</code>، وتُحمَّل في المفسّر فورًا بعد ضبط <em>options</em>. و<em>scriptfile</em> أي اسم ملف لا ينتهي بـ <code>.cmo</code> أو <code>.cma</code>. وإذا لم يُعطَ <em>scriptfile</em> على سطر الأوامر، دخل النظام التفاعلي النمط التفاعلي: فتُقرأ العبارات من المدخل القياسي، وتُطبع النتائج على المخرج القياسي، والأخطاء على المخرج القياسي للأخطاء. وتنتهي <code>ocaml</code> عند بلوغ نهاية الملف على المدخل القياسي (انظر أيضًا التوجيه <code>#quit</code> في القسم 14.2). وعند الإقلاع (قبل قراءة العبارة الأولى)، تُقرأ محتويات ملف التهيئة متتاليةً من عبارات OCaml وتُنفَّذ على نحو ما يصفه التوجيه <code>#use</code> في القسم 14.2. ولا تُعرض نتيجة تقييم كل عبارة. وملف التهيئة هو أول ما يُعثر عليه من: <code>.ocamlinit</code> في الدليل الحالي؛ و<code>XDG_CONFIG_HOME/ocaml/init.ml</code> إذا كان <code>XDG_CONFIG_HOME</code> مسارًا مطلقًا؛ وإلا، فعلى Unix المسار <code>HOME/ocaml/init.ml</code> أو، على Windows، الملف <code>ocaml\\init.ml</code> تحت <code>LocalAppData</code> (مثل <code>C:\\Users\\Bactrian\\AppData\\Local\\ocaml\\init.ml</code>)؛ و<code>ocaml/init.ml</code> تحت أي من المسارات المطلقة في <code>XDG_CONFIG_DIRS</code>. وتفصل النقطتان بين المسارات في <code>XDG_CONFIG_DIRS</code> على Unix، وتفصل الفاصلة المنقوطة بينها على Windows؛ وإذا لم يكن في <code>XDG_CONFIG_DIRS</code> أي مسار مطلق، فـ<code>/usr/xdg/ocaml/init.ml</code> على Unix، أو <code>ocaml\\init.ml</code> تحت أي من <code>LocalAppData</code> (مثل <code>C:\\Users\\Bactrian\\AppData\\Local</code>) و<code>RoamingAppData</code> (مثل <code>C:\\Users\\Bactrian\\AppData\\Roaming</code>) و<code>ProgramData</code> (مثل <code>C:\\ProgramData</code>) على Windows؛ و<code>HOME/.ocamlinit</code> إذا كان <code>HOME</code> غير فارغ. ولا ينفّذ النظام التفاعلي تحرير الأسطر، لكن يمكن استعماله بسهولة مع محرّر أسطر خارجي مثل <code>ledit</code> أو <code>rlwrap</code>. ويتوفّر أيضًا نظام تفاعلي محسّن هو <code>utop</code>. ومن الخيارات الأخرى استعمال <code>ocaml</code> تحت Gnu Emacs، وهو يمنحك كل قدرات التحرير في Emacs (الأمر <code>run-caml</code> من المكتبة <code>inf-caml</code>). ويمكن في أي لحظة مقاطعة تحليل العبارة الحالية أو ترجمتها أو تقييمها بالضغط على <code>ctrl-C</code> (أو، على وجه الدقة، بإرسال الإشارة <code>INTR</code> إلى عملية <code>ocaml</code>). ويعود النظام التفاعلي عندئذٍ فورًا إلى المطالبة <code>#</code>. وإذا أُعطي <em>scriptfile</em> على سطر أوامر <code>ocaml</code>، دخل النظام التفاعلي نمط السكربت: فتُقرأ محتويات الملف متتاليةً من عبارات OCaml وتُنفَّذ، على نحو ما يصفه التوجيه <code>#use</code> (القسم 14.2). ولا تُطبع نتيجة التقييم. وعند بلوغ نهاية الملف، يخرج الأمر <code>ocaml</code> فورًا. ولا تُقرأ أي أوامر من المدخل القياسي. ويُحوَّل <code>Sys.argv</code> بإهمال كل وسائط OCaml، بدءًا باسم ملف السكربت في <code>Sys.argv.(0)</code>. وفي نمط السكربت يُهمل السطر الأول من السكربت إذا بدأ بـ <code>#!</code>. وبذلك ينبغي أن يكون ممكنًا جعل السكربت نفسه قابلًا للتنفيذ ووضع <code>#!/usr/local/bin/ocaml</code> سطرًا أول، فيُنادى النظام التفاعلي تلقائيًا عند تشغيل السكربت. غير أنّ <code>ocaml</code> نفسه سكربت <code>#!</code> في معظم تنصيبات OCaml، ونوى Unix لا تعالج عادةً سكربتات <code>#!</code> المتداخلة. والحل الأفضل هو وضع ما يلي سطرًا أول للسكربت: <code>#!/usr/local/bin/ocamlrun /usr/local/bin/ocaml</code>.</p>
</blockquote>
<h2 id="141-options-الخيارات"><bdi>14.1 Options </bdi>(الخيارات)</h2>
<p>يتعرّف الأمر <code>ocaml</code> على خيارات سطر الأوامر التالية.</p>
<p><strong><code>-absname</code></strong></p>
<p>أجبر رسائل الخطأ على عرض مسارات مطلقة لأسماء الملفات.</p>
<p><strong><code>-no-absname</code></strong></p>
<p>لا تحاول عرض أسماء ملفات مطلقة في رسائل الخطأ.</p>
<p><strong><code>-args</code> <em>filename</em></strong></p>
<p>اقرأ وسائط إضافية لسطر الأوامر تنتهي بمحرف سطر جديد من <em>filename</em>. ولا يمكن تمرير <em>scriptfile</em> عبر ملف إلى النظام التفاعلي.</p>
<p><strong><code>-args0</code> <em>filename</em></strong></p>
<p>اقرأ وسائط إضافية لسطر الأوامر تنتهي بمحرف عدم من <em>filename</em>. ولا يمكن تمرير <em>scriptfile</em> عبر ملف إلى النظام التفاعلي.</p>
<p><strong><code>-i-variance</code></strong></p>
<p>اجعل المترجم يطبع التغاير المحسوب لوسائط الأنواع في كل تعريف نوع. وبدون هذا الخيار لا يُطبع التغاير إلا للأنواع الخاصة أو للأنواع التي ليس لها بيان (مثل الأنواع المجرّدة).</p>
<p><strong><code>-I</code> <em>directory</em></strong></p>
<p>أضف الدليل المعطى إلى قائمة الأدلّة التي يُبحث فيها عن الملفات المصدرية والملفات المترجمة. ويُبحث افتراضيًا في الدليل الحالي أولًا، ثم في دليل المكتبة القياسية. والأدلّة المضافة بـ <code>-I</code> يُبحث فيها بعد الدليل الحالي، بالترتيب الذي أُعطيت به على سطر الأوامر، لكن قبل دليل المكتبة القياسية. انظر أيضًا الخيار <code>-nostdlib</code>. وإذا بدأ الدليل المعطى بـ <code>+</code>، عُدّ نسبيًا إلى دليل المكتبة القياسية. فمثلًا يضيف <code>-I +unix</code> الدليل الفرعي <code>unix</code> من المكتبة القياسية إلى مسار البحث. ويمكن أيضًا إضافة أدلّة إلى القائمة والنظام التفاعلي يعمل، بواسطة التوجيه <code>#directory</code> (القسم 14.2).</p>
<p><strong><code>-init</code> <em>file</em></strong></p>
<p>حمّل الملف المعطى بدل ملف التهيئة الافتراضي. وملف التهيئة الافتراضي هو أول ما يُعثر عليه من: <code>.ocamlinit</code> في الدليل الحالي؛ و<code>XDG_CONFIG_HOME/ocaml/init.ml</code> إذا كان <code>XDG_CONFIG_HOME</code> مسارًا مطلقًا؛ وإلا، فعلى Unix المسار <code>HOME/ocaml/init.ml</code> أو، على Windows، الملف <code>ocaml\\init.ml</code> تحت <code>LocalAppData</code> (مثل <code>C:\\Users\\Bactrian\\AppData\\Local\\ocaml\\init.ml</code>)؛ و<code>ocaml/init.ml</code> تحت أي من المسارات المطلقة في <code>XDG_CONFIG_DIRS</code>. وتفصل النقطتان بين المسارات في <code>XDG_CONFIG_DIRS</code> على Unix، وتفصل الفاصلة المنقوطة بينها على Windows؛ وإذا لم يكن في <code>XDG_CONFIG_DIRS</code> أي مسار مطلق، فـ<code>/usr/xdg/ocaml/init.ml</code> على Unix، أو <code>ocaml\\init.ml</code> تحت أي من <code>LocalAppData</code> (مثل <code>C:\\Users\\Bactrian\\AppData\\Local</code>) و<code>RoamingAppData</code> (مثل <code>C:\\Users\\Bactrian\\AppData\\Roaming</code>) و<code>ProgramData</code> (مثل <code>C:\\ProgramData</code>) على Windows؛ و<code>HOME/.ocamlinit</code> إذا كان <code>HOME</code> غير فارغ.</p>
<p><strong><code>-keywords</code> <em>version+list</em></strong></p>
<p>اضبط الكلمات المفتاحية وفق مواصفة <em>version+list</em>. وتبدأ هذه المواصفة برقم إصدار اختياري يحدّد مجموعة الكلمات المفتاحية الأساسية، ثم قائمة كلمات مفتاحية إضافية تُضاف إلى هذه المجموعة تفصلها علامة <code>+</code>. وبدون رقم إصدار صريح، تكون المجموعة الأساسية هي مجموعة الكلمات المفتاحية في الإصدار الحالي من OCaml. والكلمات المفتاحية الإضافية التي لا توافق أي كلمة مفتاحية معروفة في الإصدار الحالي من اللغة تُطلق خطأً كلما وُجدت في الكود المصدري.</p>
<p><strong><code>-labels</code></strong></p>
<p>لا تُهمل الوسوم في الأنواع، ويمكن استعمال الوسوم في التطبيقات، ويمكن إعطاء الوسائط الموسومة بأي ترتيب. وهذا هو الافتراضي.</p>
<p><strong><code>-no-app-funct</code></strong></p>
<p>عطّل السلوك التطبيقي للموصِّلات. وبهذا الخيار يولّد كل تطبيق موصِّل أنواعًا جديدة في نتيجته، ويؤدي تطبيق الموصِّل نفسه مرتين على الوسيط نفسه إلى بنيتين غير متوافقتين.</p>
<p><strong><code>-noassert</code></strong></p>
<p>لا تترجم فحوص التأكيدات. لاحظ أن الصيغة الخاصة <code>assert false</code> تُترجم دائمًا لأن نوعها يُفحص فحصًا خاصًا.</p>
<p><strong><code>-nolabels</code></strong></p>
<p>أهمل الوسوم غير الاختيارية في الأنواع. ولا يمكن استعمال الوسوم في التطبيقات، ويصير ترتيب الوسائط صارمًا.</p>
<p><strong><code>-noprompt</code></strong></p>
<p>لا تعرض أي مطالبة عند انتظار المدخل.</p>
<p><strong><code>-nopromptcont</code></strong></p>
<p>لا تعرض المطالبة الثانوية عند انتظار أسطر متابعة في المدخلات متعدّدة الأسطر. وينبغي استعمال ذلك مثلًا عند تشغيل <code>ocaml</code> في نافذة <code>emacs</code>.</p>
<p><strong><code>-nostdlib</code></strong></p>
<p>لا تُدرج دليل المكتبة القياسية في قائمة الأدلّة التي يُبحث فيها عن الملفات المصدرية والملفات المترجمة.</p>
<p><strong><code>-ppx</code> <em>command</em></strong></p>
<p>بعد التحليل النحوي، مرّر شجرة التركيب المجرّد عبر المعالج المسبق <em>command</em>. والوحدة <code>Ast_mapper</code>، الموصوفة في الفصل 31: <code>Ast_mapper</code>، تنفّذ الواجهة الخارجية للمعالج المسبق.</p>
<p><strong><code>-principal</code></strong></p>
<p>افحص مسارات المعلومات أثناء فحص الأنواع، لتتأكد من أن كل الأنواع مشتقّة على نحو أصلي. وعند استعمال الوسائط الموسومة و/أو الدوال متعدّدة الأشكال، يلزم هذا العلم لتضمن أن الإصدارات المستقبلية من المترجم ستستطيع استنتاج الأنواع على نحو صحيح، حتى لو تغيّرت الخوارزميات الداخلية. وكل البرامج المقبولة في نمط <code>-principal</code> مقبولة أيضًا في النمط الافتراضي بأنواع مكافئة، لكن بتوقيعات ثنائية مختلفة، وقد يبطئ ذلك فحص الأنواع؛ ومع ذلك يحسن استعماله مرة قبل نشر الكود المصدري.</p>
<p><strong><code>-rectypes</code></strong></p>
<p>اسمح بأنواع عودية عشوائية أثناء فحص الأنواع. وافتراضيًا لا تُدعم إلا الأنواع العودية التي تمر عوديتها عبر نوع كائن.</p>
<p><strong><code>-safe-string</code></strong></p>
<p>افرض الفصل بين النوعين <code>string</code> و<code>bytes</code>، فتصير السلاسل للقراءة فقط. وهذا هو الافتراضي، وهو مفروض منذ OCaml 5.0.</p>
<p><strong><code>-safer-matching</code></strong></p>
<p>لا تستعمل معلومات الأنواع لتحسين مطابقة الأنماط. وهذا يتيح كشف إخفاقات المطابقة حتى لو افتُرض خطأً أن مطابقة أنماط شاملة. ولا يؤثر ذلك إلا في ترجمة GADT والمتغيّرات متعدّدة الأشكال.</p>
<p><strong><code>-short-paths</code></strong></p>
<p>حين يظهر نوع تحت عدة مسارات وحدات، استعمل أقصرها عند طباعة اسم النوع في الواجهات المستنتجة ورسائل الخطأ والتحذيرات. والأسماء التي تبدأ بشرطة سفلية <code>_</code> أو تحتوي شرطتين سفليتين <code>__</code> تكلّف زيادة مقدارها 10 عند حساب طولها.</p>
<p><strong><code>-stdin</code></strong></p>
<p>اقرأ المدخل القياسي ملفَّ سكربت بدل بدء جلسة تفاعلية.</p>
<p><strong><code>-strict-sequence</code></strong></p>
<p>افرض أن يكون للجزء الأيسر من كل متتالية النوع unit.</p>
<p><strong><code>-strict-formats</code></strong></p>
<p>ارفض الصيغ غير الصحيحة التي كانت مقبولة في تطبيقات الصيغ القديمة. وينبغي استعمال هذا العلم لكشف هذه الصيغ غير الصحيحة وإصلاحها، لأن إصدارات OCaml المستقبلية سترفضها.</p>
<p><strong><code>-unsafe</code></strong></p>
<p>عطّل فحص الحدود في الوصول إلى المصفوفات والسلاسل (التركيبان <code>v.(i)</code> و<code>s.[i]</code>). والبرامج المترجمة بـ <code>-unsafe</code> أسرع لذلك، لكنها غير آمنة: فقد يحدث أي شيء إذا وصل البرنامج إلى مصفوفة أو سلسلة خارج حدودها.</p>
<p><strong><code>-unsafe-string</code></strong></p>
<p>وحّد النوعين <code>string</code> و<code>bytes</code>، فتصير السلاسل قابلة للكتابة. وهذا مقصود للتوافق مع الكود المصدري القديم، ولا ينبغي استعماله مع البرمجيات الجديدة. ويطلق هذا الخيار خطأً دون قيد منذ OCaml 5.0.</p>
<p><strong><code>-v</code></strong></p>
<p>اطبع رقم إصدار المترجم وموضع دليل المكتبة القياسية، ثم اخرج.</p>
<p><strong><code>-verbose</code></strong></p>
<p>اطبع كل الأوامر الخارجية قبل تنفيذها. وهذا مفيد لتنقيح مشكلات مكتبات C.</p>
<p><strong><code>-version</code></strong></p>
<p>اطبع سلسلة الإصدار ثم اخرج.</p>
<p><strong><code>-vnum</code></strong></p>
<p>اطبع رقم الإصدار القصير ثم اخرج.</p>
<p><strong><code>-no-version</code></strong></p>
<p>لا تطبع لافتة الإصدار عند الإقلاع.</p>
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
</ul>
<p><strong><code>-warn-error</code> <em>warning-list</em></strong></p>
<p>اجعل التحذيرات المحدّدة في الوسيط <em>warning-list</em> قاتلة. وسيتوقف المترجم بخطأ عندما يُطلق أحد هذه التحذيرات. و<em>warning-list</em> له المعنى نفسه في الخيار <code>-w</code>: فعلامة <code>+</code> (أو حرف كبير) تجعل التحذيرات الموافقة قاتلة، وعلامة <code>-</code> (أو حرف صغير) تعيدها تحذيرات غير قاتلة، وعلامة <code>@</code> تمكّن التحذيرات الموافقة وتجعلها قاتلة معًا. ملاحظة: لا يُنصح باستعمال مجموعات التحذيرات (أي الحروف) وسائطَ لـ <code>-warn-error</code> في كود الإنتاج، لأن ذلك قد يكسر بناءك عندما تضيف إصدارات OCaml المستقبلية تحذيرات جديدة. والإعداد الافتراضي هو <code>-warn-error -a</code> (لا تحذير قاتل).</p>
<p><strong><code>-warn-help</code></strong></p>
<p>اعرض وصف كل أرقام التحذيرات المتاحة.</p>
<p><strong><code>-</code> <em>file</em></strong></p>
<p>استعمل <em>file</em> اسم ملف سكربت، حتى لو بدأ بمحرف شرطة (<code>-</code>).</p>
<p><strong><code>-help</code> أو <code>--help</code></strong></p>
<p>اعرض ملخّص استعمال قصيرًا ثم اخرج.</p>
<blockquote>
<p><strong>Unix:</strong> تُستشار أيضًا متغيّرات البيئة التالية: <strong><code>OCAMLTOP_INCLUDE_PATH</code></strong> أدلّة إضافية يُبحث فيها عن ملفات الشيفرة الهدف المترجمة (<code>.cmi</code> و<code>.cmo</code> و<code>.cma</code>). وتُعتبر الأدلّة المعطاة من اليسار إلى اليمين، بعد البحث في أدلّة التضمين المعطاة على سطر الأوامر بـ <code>-I</code>. متاح منذ OCaml 4.08. <strong><code>OCAMLTOP_UTF_8</code></strong> عند طباعة قيم السلاسل، تُطبع البايتات غير الأسكي (أكبر من <code>\\0*x*7*E*</code>) متتالية هروب عشرية إذا كان <code>OCAMLTOP_UTF_8</code> مضبوطًا على false. وإلا طُبعت دون هروب. <strong><code>TERM</code></strong> عند طباعة رسائل الخطأ، يحاول النظام التفاعلي إبراز موضع الخطأ بصريًا. ويستشير المتغيّر <code>TERM</code> لتحديد نوع طرفية الإخراج والبحث عن قدراتها في قاعدة بيانات الطرفيات. <strong><code>XDG_CONFIG_HOME</code> و<code>HOME</code> و<code>XDG_CONFIG_DIRS</code></strong> إجراء البحث عن ملف التهيئة (انظر أعلاه).</p>
</blockquote>
<h2 id="142-toplevel-directives-توجيهات-النظام-التفاعلي"><bdi>14.2 Toplevel directives </bdi>(توجيهات النظام التفاعلي)</h2>
<p>تتحكّم التوجيهات التالية في سلوك النظام التفاعلي، وتحمّل الملفات في الذاكرة، وتتتبّع تنفيذ البرامج.</p>
<p><strong>ملاحظة:</strong> تبدأ كل التوجيهات بالرمز <code>#</code> (علامة الشبك). ويجب كتابة هذه العلامة قبل التوجيه، ولا يجوز الخلط بينها وبين المطالبة <code>#</code> التي تعرضها الحلقة التفاعلية. فمثلًا، كتابة <code>#quit;;</code> تُخرج من الحلقة التفاعلية، أما كتابة <code>quit;;</code> فتؤدي إلى الخطأ «unbound value <code>quit</code>».</p>
<p><strong>عام</strong></p>
<p><strong><code>#help;;</code></strong> اطبع قائمة بكل التوجيهات المتاحة مع نوع الوسيط الموافق إذا كان مناسبًا. <strong><code>#quit;;</code></strong> اخرج من الحلقة التفاعلية وأنهِ الأمر <code>ocaml</code>.</p>
<p><strong>تحميل الشيفرة</strong></p>
<p><strong><code>#cd &quot;</code><em>dir-name</em><code>&quot;;;</code></strong> غيّر دليل العمل الحالي. <strong><code>#directory &quot;</code><em>dir-name</em><code>&quot;;;</code></strong> أضف الدليل المعطى إلى قائمة الأدلّة التي يُبحث فيها عن الملفات المصدرية والملفات المترجمة. <strong><code>#remove_directory &quot;</code><em>dir-name</em><code>&quot;;;</code></strong> أزل الدليل المعطى من قائمة الأدلّة التي يُبحث فيها عن الملفات المصدرية والملفات المترجمة. ولا تفعل شيئًا إذا لم تكن القائمة تحتوي الدليل المعطى. <strong><code>#load &quot;</code><em>file-name</em><code>&quot;;;</code></strong> حمّل في الذاكرة ملف كائن بايتي (<code>.cmo</code>) أو ملف مكتبة (<code>.cma</code>) أنتجه المترجم الدفعي <code>ocamlc</code>. <strong><code>#load_rec &quot;</code><em>file-name</em><code>&quot;;;</code></strong> حمّل في الذاكرة ملف كائن بايتي (<code>.cmo</code>) أو ملف مكتبة (<code>.cma</code>) أنتجه المترجم الدفعي <code>ocamlc</code>. وعند تحميل ملف كائن يعتمد على وحدات أخرى لم تُحمَّل بعد، يُبحث عن ملفات <code>.cmo</code> لهذه الوحدات وتُحمَّل أيضًا بصورة عودية. وترتيب التحميل غير محدَّد. <strong><code>#use &quot;</code><em>file-name</em><code>&quot;;;</code></strong> اقرأ العبارات المصدرية من الملف المعطى وترجمها ونفّذها. وهذا تضمين نصّي: فتُعالج العبارات كما لو كُتبت على المدخل القياسي. وتتوقف قراءة الملف عند أول خطأ يُصادف. <strong><code>#use_output &quot;</code><em>command</em><code>&quot;;;</code></strong> نفّذ أمرًا وقيّم خرجه كما لو كان قد التُقط إلى ملف ومُرِّر إلى <code>#use</code>. <strong><code>#mod_use &quot;</code><em>file-name</em><code>&quot;;;</code></strong> شبيه بـ <code>#use</code> لكنه يلفّ الشيفرة أيضًا في وحدة عليا بالاسم نفسه الذي يأخذه اسم الملف بعد تكبير حرفه الأول وإزالة الامتدادات، وفق دلالات المترجم. وبالنسبة إلى التوجيهات التي تأخذ أسماء ملفات وسائطَ، إذا لم يحدّد اسم الملف المعطى أي دليل، يُبحث عن الملف في الأدلّة التالية: في نمط السكربت، الدليل الذي يحتوي السكربت الجاري تنفيذه؛ وفي النمط التفاعلي، دليل العمل الحالي. والأدلّة المضافة بالتوجيه <code>#directory</code>. والأدلّة المعطاة على سطر الأوامر بخيارات <code>-I</code>. ودليل المكتبة القياسية.</p>
<p><strong>استعلامات البيئة</strong></p>
<p><strong><code>#show_class</code></strong> <em>class-path</em> <code>;;</code> <strong><code>#show_class_type</code></strong> <em>class-path</em> <code>;;</code> <strong><code>#show_exception</code></strong> <em>ident</em> <code>;;</code> <strong><code>#show_module</code></strong> <em>module-path</em> <code>;;</code> <strong><code>#show_module_type</code></strong> <em>modtype-path</em> <code>;;</code> <strong><code>#show_type</code></strong> <em>typeconstr</em> <code>;;</code> <strong><code>#show_val</code></strong> <em>value-path</em> <code>;;</code> اطبع توقيع المكوّن الموافق. <strong><code>#show</code></strong> <em>ident</em> <code>;;</code> اطبع توقيعات المكوّنات التي تحمل الاسم <em>ident</em> في كل الفئات أعلاه.</p>
<p><strong>الطباعة الجميلة</strong></p>
<p><strong><code>#install_printer</code></strong> <em>printer-name</em> <code>;;</code> يسجّل هذا التوجيه الدالة المسماة <em>printer-name</em> (وهي مسار قيمة) طابعةً للقيم التي توافق أنواعها نوع وسيط الدالة. أي إن الحلقة التفاعلية ستنادي <em>printer-name</em> عندما تكون لديها قيمة من هذا القبيل لتطبعها. وينبغي أن تكون للدالة الطابعة <em>printer-name</em> النوع <code>Format.formatter</code> <code>-&gt;</code> <em>t</em> <code>-&gt;</code> <code>unit</code>، حيث <em>t</em> نوع القيم المطلوب طباعتها، وأن تُخرج تمثيلها النصي للقيمة من النوع <em>t</em> على المنسّق المعطى، باستعمال الدوال التي توفّرها مكتبة <code>Format</code>. ولأجل التوافق مع الإصدارات السابقة، يمكن أن يكون لـ <em>printer-name</em> أيضًا النوع <em>t</em> <code>-&gt;</code> <code>unit</code>، ثم ينبغي أن تُخرج على المنسّق القياسي، لكن استعمالها هذا مهجور. <strong><code>#print_depth</code></strong> <em>n</em> <code>;;</code> حدّد طباعة القيم بعمق أقصى قدره <em>n</em>. والأجزاء التي يتجاوز عمقها <em>n</em> تُطبع على هيئة <code>...</code> (علامة القطع). <strong><code>#print_length</code></strong> <em>n</em> <code>;;</code> حدّد عدد عقد القيم المطبوعة بـ <em>n</em> على الأكثر. وتُطبع بقية أجزاء القيم على هيئة <code>...</code> (علامة القطع). <strong><code>#remove_printer</code></strong> <em>printer-name</em> <code>;;</code> أزل الدالة المسماة من جدول طابعات النظام التفاعلي.</p>
<p><strong>التتبّع</strong></p>
<p><strong><code>#trace</code></strong> <em>function-name</em> <code>;;</code> بعد تنفيذ هذا التوجيه، تُتتبَّع كل نداءات الدالة المسماة <em>function-name</em>. أي إن الوسيط والنتيجة يُعرضان في كل نداء، وكذلك الاستثناءات الخارجة من الدالة، سواء أطلقتها الدالة نفسها أم أطلقتها دالة أخرى تناديها. وإذا كانت الدالة مكاريّة، طُبع كل وسيط عند تمريره إليها. <strong><code>#untrace</code></strong> <em>function-name</em> <code>;;</code> أوقف تتبّع الدالة المعطاة. <strong><code>#untrace_all;;</code></strong> أوقف تتبّع كل الدوال المتتبَّعة حتى الآن.</p>
<p><strong>خيارات المترجم</strong></p>
<p><strong><code>#debug</code></strong> <em>bool</em> <code>;;</code> شغّل أو أوقف إدراج أحداث التنقيح. والافتراضي <code>true</code>. <strong><code>#labels</code></strong> <em>bool</em> <code>;;</code> أهمل الوسوم في أنواع الدوال إذا كان الوسيط <code>false</code>، أو عُد إلى السلوك الافتراضي (نمط التبادل) إذا كان الوسيط <code>true</code>. <strong><code>#ppx &quot;</code><em>file-name</em><code>&quot;;;</code></strong> بعد التحليل النحوي، مرّر شجرة التركيب المجرّد عبر أمر المعالج المسبق. <strong><code>#principal</code></strong> <em>bool</em> <code>;;</code> إذا كان الوسيط <code>true</code>، فافحص مسارات المعلومات أثناء فحص الأنواع، لتتأكد من أن كل الأنواع مشتقّة على نحو أصلي. وإذا كان الوسيط <code>false</code>، فلا تفحص مسارات المعلومات. <strong><code>#rectypes;;</code></strong> اسمح بأنواع عودية عشوائية أثناء فحص الأنواع. ملاحظة: متى مُكِّن هذا الخيار لم يمكن تعطيله، لأن ذلك سيؤدي إلى عدم سلامة نظام الأنواع. <strong><code>#warn_error &quot;</code><em>warning-list</em><code>&quot;;;</code></strong> عامل التحذيرات التي يمكّنها الوسيط معاملة الأخطاء، والتحذيرات التي يعطّلها معاملة التحذيرات العادية. <strong><code>#warnings &quot;</code><em>warning-list</em><code>&quot;;;</code></strong> مكّن التحذيرات أو عطّلها وفق الوسيط.</p>
<h2 id="143-the-toplevel-and-the-module-system-النظام-التفاعلي-ونظام-الوحدات"><bdi>14.3 The toplevel and the module system </bdi>(النظام التفاعلي ونظام الوحدات)</h2>
<p>يمكن أن تشير العبارات التفاعلية إلى معرّفات معرَّفة في وحدات ترجمة بالآليات نفسها التي تُستعمل مع الوحدات المترجمة منفصلةً: إمّا باستعمال أسماء مؤهَّلة (<code>Modulename.localname</code>)، أو باستعمال التركيب <code>open</code> والأسماء غير المؤهَّلة (انظر القسم 11.3).</p>
<p>غير أنه قبل الإشارة إلى وحدة ترجمة أخرى، يجب أن يكون تطبيق تلك الوحدة حاضرًا في الذاكرة. ويحتوي النظام التفاعلي عند الإقلاع تطبيقات كل وحدات المكتبة القياسية. ويمكن إدخال تطبيقات وحدات المستخدم بالتوجيه <code>#load</code> الموصوف أعلاه. والإشارة إلى وحدة لم يُقدَّم لها تطبيق تؤدي إلى الخطأ <code>Reference to undefined global \\</code>...'\`.</p>
<p>لاحظ أن إدخال <code>open</code> <em>Mod</em> لا يصل إلا إلى الواجهة المترجمة (<code>.cmi</code>) الخاصة بـ <em>Mod</em>، لكنه لا يحمّل تطبيق <em>Mod</em>، ولا يتسبب في أي خطأ إذا لم يكن قد حُمِّل أي تطبيق لـ <em>Mod</em>. ولا يحدث الخطأ «reference to undefined global <em>Mod</em>» إلا عند تنفيذ تعريف قيمة أو وحدة يشير إلى <em>Mod</em>.</p>
<h2 id="144-common-errors-الأخطاء-الشائعة"><bdi>14.4 Common errors </bdi>(الأخطاء الشائعة)</h2>
<p>يصف هذا القسم رسائل الخطأ الأكثر تكرارًا ويشرحها.</p>
<p><strong>Cannot find file <em>filename</em></strong></p>
<p>تعذّر العثور على الملف المسمّى في الدليل الحالي، ولا في أدلّة مسار البحث. وإذا كان <em>filename</em> على الصيغة <em>mod</em><code>.cmi</code>، فهذا يعني أنك أشرت إلى وحدة الترجمة <em>mod</em> لكن واجهتها المترجمة لم تُعثر عليها. الإصلاح: ترجم <em>mod</em><code>.mli</code> أو <em>mod</em><code>.ml</code> أولًا، لإنشاء الواجهة المترجمة <em>mod</em><code>.cmi</code>. وإذا كان <em>filename</em> على الصيغة <em>mod</em><code>.cmo</code>، فهذا يعني أنك تحاول تحميل ملف كائن بايتي بـ <code>#load</code> وهو غير موجود بعد. الإصلاح: ترجم <em>mod</em><code>.ml</code> أولًا. وإذا كان برنامجك يمتد على عدة أدلّة، فقد يظهر هذا الخطأ أيضًا لأنك لم تحدّد الأدلّة التي يُبحث فيها. الإصلاح: استعمل التوجيه <code>#directory</code> لإضافة الأدلّة الصحيحة إلى مسار البحث.</p>
<p><strong>This expression has type <em>t</em>₁, but is used with type <em>t</em>₂</strong></p>
<p>انظر القسم 13.4.</p>
<p><strong>Reference to undefined global <em>mod</em></strong></p>
<p>أهملت تحميل تطبيق لوحدة في الذاكرة بالتوجيه <code>#load</code>. انظر القسم 14.3 أعلاه.</p>
<h2 id="145-building-custom-toplevel-systems-ocamlmktop-بناء-أنظمة-تفاعلية-مخصصة-ocamlmktop"><bdi>14.5 Building custom toplevel systems: ocamlmktop </bdi>(بناء أنظمة تفاعلية مخصّصة: ocamlmktop)</h2>
<p>يبني الأمر <code>ocamlmktop</code> أنظمة OCaml تفاعلية تحتوي كود المستخدم محمَّلًا مسبقًا عند الإقلاع.</p>
<p>ويأخذ الأمر <code>ocamlmktop</code> مجموعة من ملفات <code>.cmo</code> و<code>.cma</code> وسيطًا، ويربطها بملفات الكائن التي تنفّذ النظام التفاعلي لـ OCaml. والاستعمال النموذجي هو:</p>
<pre><code class="language-text">        ocamlmktop -o mytoplevel foo.cmo bar.cmo gee.cmo
</code></pre>
<p>وهذا ينشئ الملف البايتي <code>mytoplevel</code>، الذي يحتوي النظام التفاعلي لـ OCaml مع الشيفرة الآتية من ملفات <code>.cmo</code> الثلاثة. وهذا النظام التفاعلي قابل للتنفيذ مباشرةً، ويُبدأ بـ:</p>
<pre><code class="language-text">        ./mytoplevel
</code></pre>
<p>فيدخل حلقة تفاعلية عادية، إلا أن الشيفرة الآتية من <code>foo.cmo</code> و<code>bar.cmo</code> و<code>gee.cmo</code> محمَّلة سلفًا في الذاكرة، كما لو كنت قد كتبت:</p>
<pre><code class="language-text">        #load &quot;foo.cmo&quot;;;
        #load &quot;bar.cmo&quot;;;
        #load &quot;gee.cmo&quot;;;
</code></pre>
<p>عند الدخول إلى النظام التفاعلي. غير أن الوحدات <code>Foo</code> و<code>Bar</code> و<code>Gee</code> ليست مفتوحة؛ فلا يزال عليك أن تنفّذ:</p>
<pre><code class="language-text">        open Foo;;
</code></pre>
<p>بنفسك، إن كان ذلك ما تريده.</p>
<h3 id="1451-options-الخيارات"><bdi>14.5.1 Options </bdi>(الخيارات)</h3>
<p>يتعرّف الأمر <code>ocamlmktop</code> على خيارات سطر الأوامر التالية.</p>
<p><strong><code>-cclib</code> <em>libname</em></strong></p>
<p>مرّر الخيار <code>-l</code><em>libname</em> إلى رابط C عند الربط في نمط «زمن التشغيل المخصّص». انظر الخيار الموافق لـ <code>ocamlc</code> في الفصل 13.</p>
<p><strong><code>-ccopt</code> <em>option</em></strong></p>
<p>مرّر الخيار المعطى إلى مترجم C والرابط، عند الربط في نمط «زمن التشغيل المخصّص». انظر الخيار الموافق لـ <code>ocamlc</code> في الفصل 13.</p>
<p><strong><code>-custom</code></strong></p>
<p>اربط في نمط «زمن التشغيل المخصّص». انظر الخيار الموافق لـ <code>ocamlc</code> في الفصل 13.</p>
<p><strong><code>-I</code> <em>directory</em></strong></p>
<p>أضف الدليل المعطى إلى قائمة الأدلّة التي يُبحث فيها عن ملفات الشيفرة الهدف المترجمة (<code>.cmo</code> و<code>.cma</code>).</p>
<p><strong><code>-o</code> <em>exec-file</em></strong></p>
<p>حدّد اسم الملف التفاعلي الذي ينتجه الرابط. والافتراضي <code>a.out</code>.</p>
<h2 id="146-the-native-toplevel-ocamlnat-experimental-النظام-التفاعلي-الأصلي-ocamlnat-تجريبي"><bdi>14.6 The native toplevel: ocamlnat (experimental) (النظام التفاعلي الأصلي: ocamlnat </bdi>(تجريبي))</h2>
<p><strong>يصف هذا القسم أداةً غير مدعومة رسميًا بعد، لكنها قد تكون مفيدة.</strong></p>
<p>تستعمل شيفرة OCaml التي تُنفَّذ في النظام التفاعلي التقليدي مفسّر الشيفرة البايتية. وعند الحاجة إلى أداء أعلى، أو لاختبار برامج لا تعمل على نحو صحيح إلا مترجمة إلى الشيفرة الأصلية، يمكن استعمال النظام التفاعلي الأصلي بدلًا من ذلك.</p>
<p>وفي معظم التنصيبات لا يكون النظام التفاعلي الأصلي مثبَّتًا مع بقية أدوات OCaml. وفي هذه الحالات يلزم بناء توزيعة OCaml من المصدر. ومن شجرة المصدر المبنية للتوزيعة يمكنك استعمال <code>make natruntop</code> لبناء نظام تفاعلي أصلي وتنفيذه. (ويمكن بدلًا من ذلك استعمال <code>make ocamlnat</code>، الذي ينفّذ خطوة البناء فقط.)</p>
<p>وإذا نُفّذ الأمر <code>make install</code> بعد بناء النظام التفاعلي الأصلي، أمكن نداء البرنامج <code>ocamlnat</code> (سواء من المصدر أو من دليل التنصيب) مباشرةً بدل استعمال <code>make natruntop</code>.</p>
`,s={book:o,chapter:e,chapterTitle:c,slug:n,title:d,headings:t,html:r};export{o as book,e as chapter,c as chapterTitle,s as default,t as headings,r as html,n as slug,d as title};
