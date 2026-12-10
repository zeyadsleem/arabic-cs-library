const e="kinney",t="ai-development-setup",n="تهيئة بيئة التطوير بالذكاء الاصطناعي",r="jev",s="Jev: نموذج القرارات السريع",i=[{depth:2,id:"the-three-question-types-أنواع-الأسئلة-الثلاثة",text:"The three question types (أنواع الأسئلة الثلاثة)"},{depth:2,id:"pricing-and-limits-التسعير-والحدود",text:"Pricing and limits (التسعير والحدود)"},{depth:2,id:"where-jev-fits-in-agentic-coding-أين-يقع-jev-في-البرمجة-بالوكلاء",text:"Where Jev fits in agentic coding (أين يقع Jev في البرمجة بالوكلاء)"},{depth:2,id:"setting-up-jev-تهيئة-jev",text:"Setting up Jev (تهيئة Jev)"},{depth:2,id:"best-practices-أفضل-الممارسات",text:"Best practices (أفضل الممارسات)"},{depth:2,id:"anti-patterns-الأنماط-المضادة",text:"Anti-patterns (الأنماط المضادة)"},{depth:2,id:"known-weaknesses-نقاط-ضعف-معروفة",text:"Known weaknesses (نقاط ضعف معروفة)"},{depth:2,id:"advanced-techniques-تقنيات-متقدمة",text:"Advanced techniques (تقنيات متقدمة)"},{depth:2,id:"where-to-start-من-أين-تبدأ",text:"Where to start (من أين تبدأ)"},{depth:2,id:"check-the-numbers-yourself-تحقق-من-الأرقام-بنفسك",text:"Check the numbers yourself (تحقق من الأرقام بنفسك)"}],o=`<p>معظم ما يفعله وكيل البرمجة ليس الكتابة، بل القرار. أي مهارة تنطبق؟ هل هذا الأمر آمن؟ هل العمل متحقَّق منه؟ هل نضغط الآن؟ واليوم نتخذ هذه القرارات بأن نطلب من نموذج كبير كتابة فقرة ثم نأمل أن تكون الإجابة قابلة للتحليل. وهذا بطيء ومكلف وسخيف قليلًا لسؤال له ثلاثة أجوبة ممكنة.</p>
<p><strong>Jev</strong> أول نموذج «System One» من TypeSafe AI، <a href="https://typesafe.ai/blog/introducing-system-one-models-and-jev">أُطلق في 15 سبتمبر 2026</a>. والاسم مستعار من تفكير «النظام 1» السريع الحدسي عند Kahneman، وتستخدمه TypeSafe لنماذج تتخذ قرارات سريعة منظّمة بدلًا من توليد النص. و Jev لا يكتب نصًا ولا شيفرة أبدًا. تعطيه حالة وأسئلة مُنمَّطة (typed)، فيعيد اختيارات أو درجات أو احتمالات «نعم» بثقة مُعايَرة، أي أن ثقته المعلنة يجب أن تطابق معدّل صوابه.</p>
<p>الخلاصة: النموذج اللغوي يكتب، و Jev يقرر، والشيفرة تتصرف.</p>
<h2 id="the-three-question-types-أنواع-الأسئلة-الثلاثة"><bdi>The three question types </bdi>(أنواع الأسئلة الثلاثة)</h2>
<ul>
<li><strong>Choice (اختيار)</strong>: ينتقي خيارًا واحدًا من 255 كحد أقصى.</li>
<li><strong>Score (درجة)</strong>: يضع الحالة على سلّم مرتّب من مستويين إلى 10.</li>
<li><strong>Noul</strong>: سؤال بنعم/لا. ويعيد احتمال «نعم»، من 0 إلى 1.</li>
</ul>
<h2 id="pricing-and-limits-التسعير-والحدود"><bdi>Pricing and limits </bdi>(التسعير والحدود)</h2>
<p>يكلّف 0.042 دولار لكل مليون رمز (token) مدخل، ورموز المخرَج مجانية. ويستغرق النداء من 70 إلى 500 مللي ثانية. ويمكن أن يصل الطلب إلى 64,000 رمز. وهو نصي فقط، وأقواه في الإنجليزية.</p>
<p>هذه الأرقام كما كانت في أكتوبر 2026. والشكل أهم من الأرقام: فالنداء رخيص وسريع بما يكفي ليستقر داخل الحلقة.</p>
<h2 id="where-jev-fits-in-agentic-coding-أين-يقع-jev-في-البرمجة-بالوكلاء"><bdi>Where Jev fits in agentic coding </bdi>(أين يقع Jev في البرمجة بالوكلاء)</h2>
<p>إنه ليس نموذج برمجة، ولا يحوّل أي إعداد وكيلك إلى «وكيل Jev». وتستخدمه بإحدى طريقتين. إما أن يبني وكيلك تطبيقات تنادي Jev، أو أن يستقر Jev داخل منصة الوكيل نفسه عبر الـ <strong>hooks (الخطّافات)</strong>، وهي سكربتات تشغّلها المنصة عند أحداث دورة الحياة، أو الـ <strong>gateways (البوابات)</strong>، وسطاء بين وكيلك ومزوّدي النماذج، أو الـ <strong>plugins (الإضافات)</strong>.</p>
<p>وداخل المنصة تبدو نقاط القرار هكذا، بترتيب الحلقة:</p>
<ol>
<li>توجيه طلب إلى نموذج أو وكيل.</li>
<li>اختيار مهارة ومجموعة فرعية من الأدوات.</li>
<li>تقييد كل نداء أداة قبل تنفيذه، عبر الحدث <code>PreToolUse</code> <a href="https://stevekinney.com/courses/ai-development-setup/hooks">الخطّاف</a> الذي يستطيع حجبه.</li>
<li>فحص مخرَج الأدوات بحثًا عن تعليمات محقونة. وهي إشارة أولى رخيصة، لا حدّ أمني، لأن النص المحقون قد يوجّه Jev أيضًا. وتقرنه <a href="#best-practices">أفضل الممارسات</a> بفحص صارم حتى يرفع Jev مستوى الخطر لكن لا يخفضه أبدًا.</li>
<li>تقرير موعد الـ <strong>compaction (الضغط)</strong>، أي تلخيص المحادثة لتحرير السياق. انظر <a href="https://stevekinney.com/courses/ai-development-setup/managing-a-long-session">إدارة جلسة طويلة</a>.</li>
<li>التحقق من أن العمل متحقَّق منه قبل أن يتوقف الوكيل.</li>
</ol>
<p>ولا يستحق سؤال Jev إلا حين تستطيع تسمية الأجوبة الممكنة <em>قبل</em> النداء. وإن لم تستطع سرد الخيارات، فأنت تريد نموذجًا يكتب، لا نموذجًا ينتقي.</p>
<h2 id="setting-up-jev-تهيئة-jev"><bdi>Setting up Jev </bdi>(تهيئة Jev)</h2>
<p>هناك ثلاث طرق للدخول:</p>
<ul>
<li>واجهة TypeSafe API، بمفتاح <code>TYPESAFE_API_KEY</code>.</li>
<li><a href="https://vercel.com/ai-gateway">بوابة Vercel AI</a>، بوصفها <code>typesafe-ai/jev</code> عبر <code>experimental_evaluate</code>.</li>
<li><a href="https://openrouter.ai/">OpenRouter</a>.</li>
</ul>
<p>ثبّت مهارة الوكلاء من TypeSafe حتى يكتب Claude Code عمليات التكامل مقابل الواجهة <em>الحقيقية</em> بدلًا من التخمين. (<a href="https://stevekinney.com/courses/ai-development-setup/skills">المهارات</a> تعليمات محزومة يحمّلها الوكيل عند الطلب.) وبعد أن تضبط عتباتك، أي حدود الثقة أو الاحتمال التي تقرر متى تتصرف شيفرتك بناءً على جواب، ثبّت <code>jev-1.13.0</code> وسجّل إصدار النموذج الذي يبلّغ به كل استجابة. عندئذٍ لا يستطيع تحديث صامت للنموذج أن يغيّر سلوكك دون أن تلاحظ.</p>
<p>والمشاريع المجتمعية مثل jev-gateway وjev-kit وjev-for-all كلها غير رسمية وعمرها أسابيع. فافحصها قبل أن تثبّت أي شيء.</p>
<p>Jev رخيص بما يكفي ليكون الإغراء هو وصله في كل مكان من اليوم الأول. قاوم ذلك. فأي مصنّف يخطئ في بعض الأحيان، ومهمتك أن تقرر كلفة الجواب الخاطئ.</p>
<h2 id="best-practices-أفضل-الممارسات"><bdi>Best practices </bdi>(أفضل الممارسات) <span class="content-anchor" id="best-practices"></span></h2>
<ul>
<li><strong>الأسئلة</strong>: امنح كل خيار وصفًا مميّزًا، وأدرج القائمة الكاملة مع مخرج «أخرى»، وقل <em>بالضبط</em> ما تعنيه. فـ Jev يقرأ حرفيًا.</li>
<li><strong>الحالة</strong>: أرسل أدلة لا ملخصات، ورشّح التفاصيل غير ذات الصلة، وامحُ الأسرار قبل إرسال أي شيء.</li>
<li><strong>Batching (التجميع)</strong>: اطرح كل سؤال يتشارك الحالة نفسها في نداء واحد: طلب واحد، لا تفريع. وتفيد <a href="https://docs.typesafe.ai/cookbooks/parallel_questions">تجارب منشورة</a> بأنه أرخص بنحو 12 ضعفًا وأسرع 10 أضعاف من النداءات المنفصلة.</li>
<li><strong>Thresholds (العتبات)</strong>: اضبطها لكل إجراء، بناءً على كلفة الجواب الخاطئ. فرقم واحد لكل شيء لا ينجح.</li>
<li><strong>Rollout (الإطلاق التدريجي)</strong>: سر بهذا الترتيب. الـ <strong>shadow (الظل)</strong>، أي شغّل Jev إلى جانب القرار الحقيقي وسجّل فقط ما كان سيقوله)، ثم التصنيف (تحقق من تلك الأجوبة مقابل الحقيقة)، ثم اضبط العتبات، ثم أضف بديلًا احتياطيًا، ثم افرض، ثم راقب.</li>
<li><strong>Failure modes (أنماط الفشل)</strong>: يجب أن تفشل أحكام Jev <em>مفتوحة</em>، فلا يغيّر شيء انتهاء مهلة أو ثقة منخفضة. أما فحوص الأمان الصارمة، مثل التعبيرات النمطية وقوائم السماح، فيجب أن تفشل <em>مغلقة</em>. واجمعها كـ <code>max(floor, jev)</code>: فالفحص الصارم يضع الحد الأدنى، ويستطيع Jev رفع الخطر فوقه لكن لا خفضه أبدًا.</li>
</ul>
<h2 id="anti-patterns-الأنماط-المضادة"><bdi>Anti-patterns </bdi>(الأنماط المضادة) <span class="content-anchor" id="anti-patterns"></span></h2>
<ul>
<li><strong>معاملة انتقاء Jev كإذن بالتصرف</strong>: فاختيار إجراء ليس تخويلًا.</li>
<li><strong>استخدام عتبة الثقة كشبكة أمان</strong>: فالثقة إشارة، لا جدار.</li>
<li><strong>الطلب منه إجراء حسابات أو عدّ أو مقارنات تواريخ</strong>: افعل ذلك في الشيفرة. ولا تطلب منه كتابة أي شيء.</li>
<li><strong>خيارات قديمة وحالة منتفخة</strong>: إبقاء قائمة خيارات ثابتة واحدة لكل تشغيل، أو تمرير النص الكامل كحالة.</li>
<li><strong>قياس الكلفة لكل نداء</strong>: قِس الكلفة لكل مهمة مكتملة بدلًا من ذلك. انظر <a href="https://stevekinney.com/courses/ai-development-setup/why-systems#measuring-whether-it-works">قياس ما إذا كان ينجح</a>.</li>
<li><strong>الاعتقاد بأنه «لا يستطيع الهلوسة»</strong>: فمخرَجه دائمًا بالـ<em>نمط</em> الصحيح. ومع ذلك يمكن أن يكون مخطئًا بثقة.</li>
</ul>
<h2 id="known-weaknesses-نقاط-ضعف-معروفة"><bdi>Known weaknesses </bdi>(نقاط ضعف معروفة)</h2>
<p>قائمة TypeSafe نفسها لـ Jev 1.13:</p>
<ul>
<li>يقرأ الأسئلة حرفيًا ويعاني مع الإحالات غير المباشرة والنفي المزدوج.</li>
<li>ضعيف في الأرقام والتواريخ والقيم مثل الألوان السداسية (hex) أو RGB.</li>
<li>تنخفض الدقة عندما تُحشى الحالة بتفاصيل غير ذات صلة.</li>
<li>لا يعامل المحتوى العدائي كعدو، لذا قد توجّهه التعليمات المحقونة. (وهذا هو <a href="https://stevekinney.com/courses/ai-development-setup/the-enforcement-ladder#blast-radius"><strong>prompt injection (حقن الطلبات)</strong></a>، وهو ينطبق على Jev أيضًا.)</li>
<li>يميل أحيانًا إلى الخيار الأول في القائمة، ولهذا تخلط ترتيب الخيارات.</li>
</ul>
<h2 id="advanced-techniques-تقنيات-متقدمة"><bdi>Advanced techniques </bdi>(تقنيات متقدمة) <span class="content-anchor" id="advanced-techniques"></span></h2>
<ul>
<li><strong>Compaction decisions (قرارات الضغط)</strong>: بعد كل دور، اطرح أربعة أسئلة في نداء واحد: هل غيّر الطلب مساره؟ هل أنهى الدور الأخير وحدة عمل؟ كم من العمل السابق تحتاج إليه الخطوة التالية؟ هل الوكيل في منتصف تحرير متعدد الخطوات؟ ويبقى حجم السياق في الشيفرة، والشيفرة تقرر متى تضغط.</li>
<li><strong>Cheap reads (قراءات رخيصة)</strong>: يجيب Jev عن سؤال <em>حول</em> ملف فلا يحمّله الوكيل أبدًا. وكان <a href="https://github.com/disler/ten-levels-of-jev">أحد التشغيلات المنشورة</a> أرخص 187 ضعفًا من قراءة نموذج مكلف للملف نفسه.</li>
<li><strong>Files at scale (الملفات على نطاق واسع)</strong>: استخدم Glob (مطابقة أسماء الملفات بنمط)، وقلّم في الشيفرة، واحكم على كل ملف على التوازي، ثم افتح المطابق وحده.</li>
<li><strong>Skill routing (توجيه المهارات)</strong>: ينتقي نداءان مهارة واحدة على الأكثر. الأول يرتّب المرشحات، والثاني يعيد فحص الأعلى قليلًا. وفي <a href="https://docs.typesafe.ai/cookbooks/skill_suggestion">اختبار TypeSafe</a> هبطت تحميلات المهارات الخاطئة من 16.8% إلى 7.3%.</li>
<li><strong>Cascades (الشلالات)</strong>: يكتب نموذج رخيص مسودة، ويفحص Jev كل جزء، ولا يذهب العمل إلى نموذج مكلف إلا إذا أُطلق مؤشر.</li>
<li><strong>Tier guard (حارس الطبقات)</strong>: احجب الإرسالات التي توجّه <a href="https://stevekinney.com/courses/ai-development-setup/subagents"><strong>subagent (وكيلًا فرعيًا)</strong></a>، وهو وكيل مساعد بسياقه الجديد الخاص، إلى طبقة نموذج أعلى بكثير مما تحتاجه المهمة.</li>
<li><strong>Agentic Jev (Jev الوكيلي)</strong>: امنح الوكيل أداة <code>ask_jev</code> ودعه يكتب أسئلته بنفسه.</li>
<li><strong>Observability (الرصدية)</strong>: أعد تشغيل الأسئلة واخلط ترتيب الخيارات للتحقق من الاتساق، وسجّل إيصالًا لكل قرار.</li>
</ul>
<h2 id="where-to-start-من-أين-تبدأ"><bdi>Where to start </bdi>(من أين تبدأ)</h2>
<p>اختر قرارًا متكررًا قابلًا للعكس. وبوابة أوامر Bash مرشّح جيد. شغّلها في نمط الظل خلف <a href="https://stevekinney.com/courses/ai-development-setup/hooks">خطّاف</a> <code>PreToolUse</code> يفشل مفتوحًا، وعاير على حالات مصنّفة، و<em>بعد ذلك</em> افرض. وحينها فقط انتقل إلى القرار التالي.</p>
<h2 id="check-the-numbers-yourself-تحقق-من-الأرقام-بنفسك"><bdi>Check the numbers yourself </bdi>(تحقق من الأرقام بنفسك)</h2>
<p>معظم أرقام السرعة والكلفة أعلاه تأتي من TypeSafe أو من المؤلفين أنفسهم. وفي <a href="https://dev.to/gde/jev-after-eight-days-of-independent-tests-level-with-mid-price-llms-behind-the-frontier-1kln">اختبارات مستقلة</a>، تخلف Jev عن النماذج الرائدة في المهام الأصعب: 61.8% مقابل 79.1% في معالجة الفواتير، واكتشف ست عيوب مزروعة من سبعة مقابل سبعة من سبعة.</p>
<p>Jev مخصّص للقرارات التي تستطيع تعدادها. فعامله كرأي أول سريع رخيص، وأبقِ الكلمة الأخيرة لإنسان أو لفحص حتمي تثق به أكثر.</p>
`,l={book:e,chapter:t,chapterTitle:n,slug:"jev",title:s,headings:i,html:o};export{e as book,t as chapter,n as chapterTitle,l as default,i as headings,o as html,r as slug,s as title};
