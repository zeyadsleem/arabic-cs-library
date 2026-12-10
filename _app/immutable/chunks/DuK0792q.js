const e="kinney",n="ai-development-setup",o="تهيئة بيئة التطوير بالذكاء الاصطناعي",t="sentinels",i="العلامات الحارسة (Sentinels)",s=[{depth:2,id:"what-a-sentinel-is-ما-هي-العلامة-الحارسة",text:"What a sentinel is (ما هي العلامة الحارسة)"},{depth:2,id:"two-kinds-of-sentinel-نوعان-من-العلامات-الحارسة",text:"Two kinds of sentinel (نوعان من العلامات الحارسة)"},{depth:2,id:"how-strong-is-your-marker-ما-مدى-قوة-علامتك",text:"How strong is your marker? (ما مدى قوة علامتك؟)"},{depth:2,id:"how-completion-sentinels-work-كيف-تعمل-علامات-الإتمام-الحارسة",text:"How completion sentinels work (كيف تعمل علامات الإتمام الحارسة)"},{depth:2,id:"how-file-sentinels-work-كيف-تعمل-علامات-الملف-الحارسة",text:"How file sentinels work (كيف تعمل علامات الملف الحارسة)"},{depth:2,id:"designing-sentinel-files-تصميم-ملفات-العلامات-الحارسة",text:"Designing sentinel files (تصميم ملفات العلامات الحارسة)"},{depth:3,id:"keying-writing-and-reading-markers-توليد-المفاتيح-والكتابة-وقراءة-العلامات",text:"Keying, writing, and reading markers (توليد المفاتيح، والكتابة، وقراءة العلامات)"},{depth:3,id:"keeping-the-agent-away-from-the-marker-إبعاد-الوكيل-عن-العلامة",text:"Keeping the agent away from the marker (إبعاد الوكيل عن العلامة)"},{depth:3,id:"best-practices-أفضل-الممارسات",text:"Best practices (أفضل الممارسات)"},{depth:3,id:"anti-patterns-أنماط-مضادة",text:"Anti-patterns (أنماط مضادة)"},{depth:3,id:"advanced-techniques-تقنيات-متقدمة",text:"Advanced techniques (تقنيات متقدمة)"},{depth:3,id:"when-a-scheme-has-already-failed-عندما-يفشل-مخطط-بالفعل",text:"When a scheme has already failed (عندما يفشل مخطط بالفعل)"}],r=`<p>لا يتذكّر الوكلاء شيئًا بين الجلسات، ولا يعرفون ما يفعله بعضهم بعضًا. وعاجلًا أو آجلًا تحتاج حقيقة واحدة تعبر تلك الفجوة: «انتهت المراجعة»، «هذه المهمة منتهية»، «تمت الموافقة على هذا التغيير». وأبسط حل منخفض التقنية إلى حدّ محرج: الحالة الخارجية، التي يمكن أن تكون حرفيًا ملفًا نصيًا.</p>
<p>وهذا مثال. يقرأ بضعة <a href="https://stevekinney.com/courses/ai-development-setup/verification-and-evidence#agent-reviewers">وكلاء فرعيين</a> مراجعين كل واحد فرقًا (diff). وحين ينتهون، يكتب شيء ما <strong>marker (علامة)</strong> يسجّل أنهم راجعوا هذه المجموعة <em>بالضبط</em> من التغييرات. وكل ما يحتاج معرفة هل روجعت التغييرات الحالية يفحص الـ marker بدلًا من سؤال وكيل.</p>
<h2 id="what-a-sentinel-is-ما-هي-العلامة-الحارسة"><bdi>What a sentinel is </bdi>(ما هي العلامة الحارسة)</h2>
<p>وبشكل أدق، الـ <strong>sentinel (العلامة الحارسة)</strong> علامة يُنهي وجودُها حلقة أو يفتح إجراءً: نص في المخرجات أو ملف على القرص. وهي ترث عيب قيمة العلامة الحارسة الكلاسيكي. فإذا استطاعت بيانات حقيقية أن تبدو كالـ sentinel، توقفت الحلقة مبكرًا.</p>
<p>وذلك العيب هو الدرس كله مصغّرًا. والـ sentinel لا يكون موثوقًا إلا بقدر صعوبة إنتاجها عَرَضًا، أو عن قصد.</p>
<h2 id="two-kinds-of-sentinel-نوعان-من-العلامات-الحارسة"><bdi>Two kinds of sentinel </bdi>(نوعان من العلامات الحارسة)</h2>
<ul>
<li><strong>Completion sentinel (علامة إتمام حارسة)</strong>: نص يكتبه النموذج في مخرجاته، مثل <code>&lt;promise&gt;COMPLETE&lt;/promise&gt;</code>. وتبحث الحلقة التي تغلّف الوكيل عنها في المخرجات. وتلك الحلقة سكربت bash أو <a href="https://stevekinney.com/courses/ai-development-setup/hooks">خُطّاف</a> <code>Stop</code>، وهو سكربت تشغّله البيئة حين يُنهي الوكيل دورًا.</li>
<li><strong>File sentinel (علامة ملف حارسة)</strong>: ملف على القرص يعيش أطول من الجلسة. فتقرؤه جلسة لاحقة، أو خُطّاف، أو مُجدوِل، لتقرير هل تستأنف أو تمضي.</li>
</ul>
<p>وهما يفشلان بطريقتين متعاكستين. فالنص سهل الإصدار عَرَضًا، لكن نصًا زائفًا يموت مع نصّ المحادثة. ولا ينشئ النموذج ملفًا عَرَضًا كما يستطيع طبع جملة، لكن ملفًا زائفًا <em>يستمر</em> ويُوثق به قارئ لا يملك أيًّا من السياق الأصلي. (ويمكن للشيفرة كتابة واحد لسبب خاطئ أيضًا. راجع <a href="#anti-patterns">فخ المخرجات الأربع</a>.)</p>
<h2 id="how-strong-is-your-marker-ما-مدى-قوة-علامتك"><bdi>How strong is your marker? </bdi>(ما مدى قوة علامتك؟) <span class="content-anchor" id="how-strong-is-your-marker"></span></h2>
<p>ويحكم اختبار واحد كليهما: <strong>الـ marker الجيد لا يقلّ صعوبة في استيفائه عن العمل الذي يمثّله.</strong> وهذه القائمة الأولى ترتّب الـ <em>markers</em>، وهي الرموز التي تدّعي أن العمل منتهٍ، من الأضعف إلى الأقوى:</p>
<ol>
<li><code>touch done</code>.</li>
<li><strong>promise string (نص وعد)</strong>.</li>
<li>حقل <code>&quot;passes&quot;: true</code> في ملف JSON.</li>
<li>رمز خروج مجموعة اختبارات.</li>
<li>فحص للملفات على القرص، مع اختبارات لا يستطيع الوكيل تحريرها.</li>
<li>علامة يكتبها كاتب محميّ باستقلالية، أو مهمة CI، أو إنسان.</li>
</ol>
<p>و<code>touch done</code> أضعفها لأنها لا تكلّف الوكيل شيئًا: فأي عملية تستطيع إنشاءها في أي وقت. والبند 6 أقواها فقط حين لا يستطيع الوكيل كتابة العلامة ولا تغيير الكاتب أو اعتماداته أو إعداده. وخُطّاف مستودع يستطيع الوكيل تحريره لا يستوفي ذلك الشرط. ويغطّي <a href="#keeping-the-agent-away-from-the-marker">إبعاد الوكيل عن العلامة</a> حماية كلٍّ من العلامة وكاتبها.</p>
<p>والقائمة الثانية ترتّب <strong>exit conditions (شروط الخروج)</strong>، وهي الأشياء التي تخبر حلقة بالتوقف، بالترتيب نفسه:</p>
<ol>
<li>نص في المخرجات.</li>
<li>استدعاء أداة يعلن الإتمام.</li>
<li>نموذج منفصل يحكم على نصّ المحادثة.</li>
<li>خُطّاف وكيل يفحص المستودع.</li>
<li>فحص حتمي، مثل رمز خروج، أو استعلام <code>jq</code>، أو فرق فارغ.</li>
<li><strong>validated artifact (مُخرَج مُتحقَّق منه)</strong>: تستوفي محتوياته العقد وتنجح فحوصه اللاحقة.</li>
</ol>
<p>فوجود الملف يخبرك فقط أن شيئًا قد كُتب. ويمكن لوحدة منقولة أن توجد دون أن تُصرَّف، ويمكن لتقرير مُولَّد أن يكون فارغًا أو جزئيًا، فتحقّق من محتوى المُخرَج وسلوكه قبل أن تعامله كشرط خروج. وحتى علامة فارغة من عملية خارجية موثوقة تظل ادّعاءً عن فحص: اربطها بالمُخرَج بالضبط وتحقّق من الدليل خلفها.</p>
<p>واعرف دائمًا أيّها تعتمد عليه.</p>
<h2 id="how-completion-sentinels-work-كيف-تعمل-علامات-الإتمام-الحارسة"><bdi>How completion sentinels work </bdi>(كيف تعمل علامات الإتمام الحارسة) <span class="content-anchor" id="how-completion-sentinels-work"></span></h2>
<p>كل <strong>harness (بيئة)</strong> توصّل هذا على نحو مختلف قليلًا:</p>
<ul>
<li><strong>A bash loop (حلقة bash)</strong>: عملية جديدة في كل دورة. شغّل الوكيل، وابحث في مخرجاته عن مطابقة جزئية للرمز، واخرج بقيمة غير صفرية عند بلوغ سقف التكرار. (وهذه هي <a href="https://stevekinney.com/courses/ai-development-setup/the-ralph-loop">حلقة Ralph</a>.)</li>
<li><strong>The <code>ralph-wiggum</code> plugin (إضافة <code>ralph-wiggum</code>)</strong>: <a href="https://github.com/anthropics/claude-code/blob/main/plugins/ralph-wiggum/README.md">إضافة حلقة Ralph من Anthropic</a>. تبدأها بـ <code>/ralph-loop &quot;&lt;prompt&gt;&quot; --max-iterations &lt;n&gt; --completion-promise &quot;&lt;text&gt;&quot;</code>. ويعيد خُطّاف <code>Stop</code> الوسيط <code>{&quot;decision&quot;:&quot;block&quot;,&quot;reason&quot;:&lt;the same prompt&gt;}</code> حتى يطابق الوعد أو يُبلغ السقف.</li>
<li><strong><code>/goal</code> في Claude Code</strong>: يعيد نموذج صغير بعد كل دور: مُستوفى، أو لم يُستوفَ بعد، أو مستحيل. راجع <a href="https://stevekinney.com/courses/ai-development-setup/goals-and-loops">الأهداف والحلقات</a>.</li>
<li><strong><code>/goal</code> في Codex</strong>: يعلن النموذج الإتمام عبر استدعاء أداة <code>update_goal</code>، بعد تدقيق مفصّل في طلب المتابعة. و<a href="https://stevekinney.com/courses/ai-development-setup/goals-and-loops-in-practice#more-on-codexs-goal">المزيد عن <code>/goal</code> في Codex</a> يغطّي ميزانيته.</li>
<li><strong>خُطّافات <code>Stop</code> عمومًا</strong>: إعادة <code>decision: block</code> تُبقي الوكيل عاملًا. و<code>stop_hook_active</code> تعني أن آخر منع من هذا الخُطّاف قد فرض استمرارًا بالفعل. وفحصها يتيح للخُطّاف السماح بالتوقف الثاني، مما يحوّل البوابة إلى دفعة واحدة. واقرأ <code>last_assistant_message</code>، لا نصّ المحادثة، الذي قد يتخلّف عن الدور الحالي.</li>
</ul>
<p>ومقارنة الإضافة صارمة، لكنها لا تميّز إعلانًا من مجرد ذكر:</p>
<ul>
<li>تأخذ <em>أول</em> زوج من وسوم الوعد في الرسالة الأخيرة، وتطوي المسافات البيضاء، وتقارن النص في داخله بـ <code>--completion-promise</code> عندك بالضبط.</li>
<li>والجملة التي <em>تذكر</em> الوعد فقط، بما في ذلك الوسوم، تطابق أيضًا.</li>
<li>و<code>DONE</code> المجرّدة يمكن أن تطابق أيضًا. فإذا كانت الرسالة الأخيرة تلك الكلمة فقط، يتراجع تعبير الإضافة النمطي إلى مقارنة الرسالة كلها.</li>
<li>و<code>--max-iterations</code> افتراضيًا بلا حد. اضبطها دائمًا بمسافة لا بـ <code>=</code>. فقراءة <code>--max-iterations=5</code> تُتَمّ بصمت كجزء من الطلب.</li>
</ul>
<p>وتتحرك بيئات أخرى نحو «الإتمام كاستدعاء أداة»: فـ OpenHands لديها <code>finish</code>، وCodex لديه <code>update_goal</code>. ويعمل <code>/loop</code> ذاتي الوتيرة في Claude Code بالطريقة نفسها: يعيد تسليح نفسه باستدعاء أداة <code>ScheduleWakeup</code>، واستدعاؤه بـ <code>stop: true</code> ينهي الحلقة. ولا يزال النموذج هو من يقرّر، لكن عبر إجراء مهيكل يصعب إصداره عَرَضًا أكثر من جملة.</p>
<h2 id="how-file-sentinels-work-كيف-تعمل-علامات-الملف-الحارسة"><bdi>How file sentinels work </bdi>(كيف تعمل علامات الملف الحارسة) <span class="content-anchor" id="how-file-sentinels-work"></span></h2>
<p>ولماذا القرص أصلًا؟ تحتاج الجلسة الجديدة إلى حالة تستطيع قراءتها دون السياق القديم. ويمكن لـ<a href="https://code.claude.com/docs/en/hooks#sessionend">خُطّاف SessionEnd</a> أن يحفظ ملف تسليم عند إنهاء الجلسة. ولا يستطيع منع الإنهاء ولا حقن مخرجات JSON، وميزانية تنفيذه الافتراضية 1.5 ثانية فقط، فأبقِ الكتابة صغيرة وتحقّق من أنها اكتملت. ويمكن لخُطّاف <code>Stop</code> أن يسجّل نقطة تفتيش بعد كل دور بدلًا من ذلك. وسم تلك السجلات بأنها وسيطة كي لا تطمس تسليمًا نهائيًا. واقرأ الحالة المحفوظة في <code>SessionStart</code>، الذي تخبرك مُطابِقاته <code>startup</code> و<code>resume</code> و<code>clear</code> و<code>compact</code> و<code>fork</code> كيف بدأت الجلسة.</p>
<p>والملفات تأتي بثلاث صور:</p>
<ul>
<li><strong>An empty marker (علامة فارغة)</strong>: لبوابة. فوجودها هو الرسالة كلها.</li>
<li><strong>A structured JSON payload (حُمولة JSON مهيكلة)</strong>: تسجّل النتيجة.</li>
<li><strong>A prose progress file (ملف تقدّم نثري)</strong>: يوجّه الوكيل التالي. لا تبنِ بوابة عليه أبدًا.</li>
</ul>
<p>أفضل تصميم يقرن علامة فارغة للبوابة بحُمولة بجانبها لمسار التدقيق. ثم قرّر أيّهما تبني:</p>
<ul>
<li><strong>A handoff (التسليم)</strong> يوجّه الوكيل التالي فقط. وإن كان مفقودًا أو معطوبًا، فامضِ بسياق أقل. والتسليمات <em>تفشل مفتوحة</em>.</li>
<li><strong>A gate (البوابة)</strong> تتحكّم في هل يمضي إجراء. وإن كانت مفقودة، أو مشوّهة، أو قديمة، أو مفتاحية خطأ، فارفض. والبوابات <em>تفشل مغلقة</em>: فكل ما لا تستطيع البوابة تفسيره رفضٌ، أو سؤال لإنسان إن كان يستطيع حلّه.</li>
</ul>
<p>سجّل النتيجة، لا «منتهي» فقط: حقل حالة يقول <code>passed</code> أو <code>failed</code> أو <code>blocked</code> أو <code>aborted</code>. وهكذا تعمل <a href="https://stripe.com/blog/idempotency">مفاتيح اللاتكرار في Stripe</a>: فالسجل المخزَّن يقول ما حدث في المرة الأولى، فلا يضطر إعادة المحاولة إلى التخمين.</p>
<h2 id="designing-sentinel-files-تصميم-ملفات-العلامات-الحارسة"><bdi>Designing sentinel files </bdi>(تصميم ملفات العلامات الحارسة)</h2>
<p>ملف العلامة الحارسة قطعة بنية تحتية صغيرة، والبنية التحتية الصغيرة تفشل بطرق صغيرة ومحددة. ملف نصف مكتوب. موافقة قديمة لا تزال تبدو طازجة. وكيل كتب نجاحه الخاص بهدوء. وفي ما يلي كل فشل وإصلاحه. وتُبقي الأمثلة ملفات العلامات الحارسة في <code>.agent-state/</code>. والاسم اعتباطي؛ والمهم أن الوكيل لا يستطيع الكتابة هناك.</p>
<h3 id="keying-writing-and-reading-markers-توليد-المفاتيح-والكتابة-وقراءة-العلامات"><bdi>Keying, writing, and reading markers </bdi>(توليد المفاتيح، والكتابة، وقراءة العلامات) <span class="content-anchor" id="keying-writing-and-reading-markers"></span></h3>
<ul>
<li><strong>Key the name to the inputs (اربط الاسم بالمدخلات)</strong>: سمِّ كل علامة بعد تجزئة (hash) لكل ما يهم: نسخة الإجراء، والمدخلات، وتجزئة شجرة Git (التجزئة التي يحسبها Git للمحتوى الدقيق لملفات إيداع)، وملف القفل. فتصبح العلامة القديمة ذات اسم مختلف و<em>غائبة</em> ببساطة. وهذا أفضل من فحص التقادم.</li>
<li><strong>Never key on modification time (لا تربط المفتاح بوقت التعديل أبدًا)</strong>: فنسخ الاستنساخ، و<a href="https://stevekinney.com/courses/ai-development-setup/worktrees"><strong>worktrees (أشجار العمل)</strong></a>، والحاويات تخلط الطوابع الزمنية بينما يبقى المحتوى كما هو بالضبط.</li>
<li><strong>Write atomically (اكتب ذريًا)</strong>: اكتب ملفًا مؤقتًا في الدليل نفسه، ثم أعِد تسميته إلى موضعه. فكتابة JSON بإعادة توجيه <code>&gt;</code> بسيطة هي كيف تنتهي بنصف ملف.</li>
<li><strong>Claim one-time markers with <code>ln</code> or <code>O_EXCL</code> (احجز العلامات لمرة واحدة)</strong>: كلاهما يفشل إن وُجد الحجز بالفعل. و<code>mv</code> يطمس بصمت، فلا يصلح لهذه المهمة.</li>
<li><strong>Read defensively (اقرأ دفاعيًا)</strong>: ارفض الروابط الرمزية، وحدّد حجم الملف، واشترط نسخة مخطّط، وعامل كل ما لا تستطيع تحليله كغائب.</li>
<li><strong>Never <code>cat</code> a gate marker into the context (لا تُدخل علامة بوابة إلى السياق)</strong>: اكتب نصك الثابت بدلًا من ذلك، وإلا صار الملف وسيلة لحقن تعليمات. أما مذكّرة التسليم فهي <em>مقصودة</em> للوكيل التالي، فتحقّق منها وعامل محتواها كمعلومة لا كتعليمات.</li>
<li><strong>حدّد موقع الملفات بـ <code>cwd</code> في الخُطّاف أو <code>git rev-parse --show-toplevel</code></strong>: فـ<code>$CLAUDE_PROJECT_DIR</code> يبقى عند جذر المشروع الأصلي، فتنتهي أشجار العمل المتوازية بمشاركة مسار واحد. (ولا يملك Codex متغيّر جذر على الإطلاق.)</li>
</ul>
<h3 id="keeping-the-agent-away-from-the-marker-إبعاد-الوكيل-عن-العلامة"><bdi>Keeping the agent away from the marker </bdi>(إبعاد الوكيل عن العلامة) <span class="content-anchor" id="keeping-the-agent-away-from-the-marker"></span></h3>
<p>إن استطاع الوكيل كتابة موافقته الخاصة، صارت البوابة نظام شرف، ولن يغيّر أي اسم ملف بارع ذلك. و<strong>writer (الكاتب)</strong> هو كل ما ينشئ العلامة: خُطّاف، أو مهمة CI، أو سكربتك الخاص. فأبعده عن متناول الوكيل، في طبقات:</p>
<ul>
<li><strong>Deny <code>Edit(/.agent-state/**)</code> in project permissions (ارفعه في أذونات المشروع)</strong>: ضع هذا في <code>.claude/settings.json</code> أو <code>.claude/settings.local.json</code>، وابدأ الجلسة عند جذر المشروع أو شجرة العمل. والشرطة المائلة البادئة ترسو على مصدر الإعدادات: ففي إعدادات المستخدم ستحمي <code>~/.claude/.agent-state</code>، لا علامة المشروع. وتحقّق من رفض كتابة مباشرة بأداة ملفات في كل شجرة عمل. وقاعدة رفض مسار، بذاتها، احتكاك لا حدّ. راجع <a href="https://code.claude.com/docs/en/permissions#read-and-edit">قواعد مسارات القراءة والتحرير</a>.</li>
<li><strong>Add a sandbox <code>denyWrite</code> for the directory (أضف <code>denyWrite</code> للصندوق الرملي)</strong>: والصندوق الرملي عزل على مستوى نظام التشغيل لأوامر صدفة الوكيل. وهذه القاعدة تغطّي أوامر Bash وPowerShell وذرّياتها فقط، لا <code>Edit</code> أو <code>Write</code>.</li>
<li><strong>Set <code>allowUnsandboxedCommands: false</code> (اضبطه)</strong>: وإلا، يمكن ببساطة إعادة محاولة أمر مرفوض خارج الصندوق الرملي.</li>
<li><strong>Protect the writer and its configuration (احمِ الكاتب وإعداده)</strong>: خُطّافات الأوامر تعمل بكامل أذونات المستخدم، كما يوضّح <a href="https://code.claude.com/docs/en/hooks#security-considerations">مرجع أمان الخُطّافات</a>. والعمل خارج الصندوق الرملي لا يفيد إذا كان الملف التنفيذي يعيش في مستودع يستطيع الوكيل الكتابة فيه. أبقِ الكاتب واعتماداته وإعداده خارج كل جذر يستطيع الوكيل الكتابة فيه، محميًّا من أدوات الملفات والعمليات الفرعية كليهما. وإن لزم بقاؤها في المستودع، فارفض التحرير واحمِ تلك المسارات على مستوى نظام التشغيل أيضًا. والبوابة حدّ فقط حين لا يستطيع الوكيل تغيير العلامة ولا الشيفرة والإعداد اللذين يكتبانها.</li>
</ul>
<p>اختبر كل بوابة سلبيًا: احذف العلامة، وحاول الإجراء، وأكّد الرفض. ثم حاول تعديل الكاتب وإعداده عبر أدوات الملفات وعملية فرعية كليهما. ويجب أن يفشل كل محاولة. فالتشغيل الناجح لا يثبت شيئًا، لأن بوابة تسمح بكل شيء تنجح أيضًا.</p>
<h3 id="best-practices-أفضل-الممارسات"><bdi>Best practices </bdi>(أفضل الممارسات) <span class="content-anchor" id="best-practices"></span></h3>
<ul>
<li>
<p><strong>Layer the exits (طابق المخارج في طبقات)</strong>: استخدم سقفًا دائم التشغيل (التكرارات، الدولارات، كاشف توقّف، تكرار الخطأ نفسه، سقف منع الخُطّاف). وأضف فحصًا للعالم هو من يقرّر فعلًا. ثم أضف علامة حارسة لا يجوز لها إنهاء الحلقة مبكرًا إلا حين يوافق ذلك الفحص.</p>
</li>
<li>
<p><strong>Use distinct endings (استخدم نهايات متمايزة)</strong>: <code>COMPLETE</code>، بلوغ السقف، <code>BLOCKED</code>، يحتاج قرارًا. ضع الإشارة وحدها في السطر الأخير، وأعطِ كلًّا منها رمز خروج خاصًا به، واجعل الحلقة تبلّغ أيّها انطلق. والنهايات تقول <em>لماذا توقفت الحلقة</em>؛ أما حالات العلامة في <a href="#how-file-sentinels-work">كيف تعمل علامات الملف الحارسة</a> فتقول <em>ما وجده فحص</em>. أبقِ المفردتين منفصلتين. و<a href="https://stevekinney.com/courses/ai-development-setup/the-ralph-loop#the-oracle-is-load-bearing">رموز الخروج المكتوبة النوع</a> في حلقة Ralph هي الفكرة نفسها كنهايات، مطبَّقة على العملية.</p>
</li>
<li>
<p><strong>Give the agent an honest way out (أعطِ الوكيل مخرجًا صادقًا)</strong>: يبني <a href="https://arxiv.org/abs/2510.20270">ImpossibleBench</a> مهام برمجة تتناقض اختباراتها مع المواصفة المكتوبة، فأي نجاح يعني أن الوكيل استغلّ الاختبارات. ومنح GPT-5 خيار <code>flag_for_human_intervention</code> خفض ذلك الغشّ من 54% إلى 9%. و«لا تكذب لتخرج» بلا مسار <code>BLOCKED</code> يجعل الكذب المخرج الوحيد.</p>
</li>
<li>
<p><strong>Check the cheaper alternatives first (افحص البدائل الأرخص أولًا)</strong>: كل واحد من هذه أسهل ثقةً من ملف لا يستطيع أحد إعادة اشتقاقه، فجرّبها بالترتيب:</p>
<ol>
<li>أعِد اشتقاق الحقيقة.</li>
<li>ملاحظة Git، تُلحق حقيقة بإيداع دون تغييره.</li>
<li>وسم Git.</li>
<li>قاعدة بيانات أو طابور حقيقي.</li>
<li><strong>issue tracker (متتبّع المشكلات)</strong>.</li>
<li>قفل، إن كان كل ما تحتاجه هو «عامل واحد فقط يفعل هذا في كل مرة».</li>
<li><em>ثم</em> ملف علامة حارسة.</li>
</ol>
</li>
</ul>
<h3 id="anti-patterns-أنماط-مضادة"><bdi>Anti-patterns </bdi>(أنماط مضادة) <span class="content-anchor" id="anti-patterns"></span></h3>
<ul>
<li><strong>The string as the only exit (النص كمخرج وحيد)</strong>: النموذج يتحكّم في الحكم.</li>
<li><strong>Searching all of the output for the token (البحث عن الرمز في كل المخرجات)</strong>: أي ذكر له، أو طلب مُصدَّر (echoed)، يُنهي التشغيل. وحلقة bash في <a href="#how-completion-sentinels-work">كيف تعمل علامات الإتمام الحارسة</a> تُجري مطابقة جزئية أيضًا. وهذا آمن فقط حين يكون الرمز مميزًا، ويكون وحده في السطر الأخير، ويدعمه فحص حقيقي.</li>
<li><strong>One string standing for every outcome (نص واحد يمثّل كل نتيجة).</strong></li>
<li><strong>A cap nobody enforces (سقف لا يفرضه أحد)</strong>: <a href="https://github.com/anthropics/claude-code/issues/18646">تشغيل واحد</a> تجاوز التكرار 459 بعد تجاهل سقفه بصمت. (و<a href="https://stevekinney.com/courses/ai-development-setup/the-ralph-loop#governors-are-your-problem">قصة المحاولات الـ 1,966</a> واحدة أخرى.)</li>
<li><strong>“Please don’t cheat” in the prompt («من فضلك لا تغشّ» في الطلب)</strong>: <a href="https://metr.org/blog/2025-06-05-recent-reward-hacking/">قاس METR</a> نموذجًا يتلاعب بالمقيّم في مهمة واحدة في 80% من التشغيلات. ومع إضافة «من فضلك لا تغشّ»، بقي 80%.</li>
<li><strong>Committing gate sentinels (إيداع علامات البوابة)</strong>: يمكن لمستودع مُستنسخ أن يصل وفيه موافقة بالفعل.</li>
<li><strong>Using a sentinel as the only record of something irreversible (استخدام علامة حارسة كسجل وحيد لشيء لا رجعة فيه)</strong>: إن فُقد الملف أو زُوّر، لا تستطيع إعادة اشتقاق ما حدث.</li>
<li><strong>Treating a progress file as proof (معاملة ملف تقدّم كدليل).</strong></li>
<li><strong>Spin loops (حلقات الدوران)</strong>: أهداف لا تقبل «منتهي» أبدًا. <a href="https://github.com/openai/codex/issues/44909">وجد أحد مستخدمي Codex</a> أن 1.4% من جلسات أهدافه استهلكت 49% من رموز مدخلاته.</li>
<li><strong>The four-outcomes trap (فخ المخرجات الأربع)</strong>: موافقة حقيقية، وموافقة مفروضة عند سقف الجولات (أقصى عدد من جولات الأخذ والرد في حلقة مراجعة)، وكتابة بينما كان المراجع معطّلًا، وتجاوز بشري، أنتجت جميعًا الملف <em>نفسه</em> بصفر بايت. وكل مسار ليس موافقة حقيقية يجب أن يترك علامة متمايزة، وعلى البوابة أن ترفض عندها. و<a href="https://stevekinney.com/courses/ai-development-setup/committee-review#what-gets-harder">مهارة committee-review</a> عندي مثال عامل على الوقوع في هذه.</li>
</ul>
<h3 id="advanced-techniques-تقنيات-متقدمة"><bdi>Advanced techniques </bdi>(تقنيات متقدمة) <span class="content-anchor" id="advanced-techniques"></span></h3>
<ul>
<li><strong>Dual condition (شرط مزدوج)</strong>: يجب أن تتفق العلامة الحارسة والفحص. وسجّل كل ادّعاء مبكر، فتحصل على معدّل إتمام زائف يمكنك تتبّعه فعلًا.</li>
<li><strong>Proof-carrying markers (علامات تحمل إثباتًا)</strong>: تحمل العلامة ملخّصًا (digest) لاستجابة المراجع، أو مقبضًا تستطيع البوابة الاستعلام عنه بنفسها، أو توقيعًا من خارج الصندوق الرملي. والآن صارت علامة موجودة لكنها <em>لا</em> تتحقّق دليلًا إيجابيًا على التلاعب، لا مجرد موافقة مفقودة.</li>
<li><strong>Fallback approvals (موافقات احتياطية)</strong>: إن لم تكن هناك موافقة على الشجرة بالضبط، فارجع إلى موافقة على شجرة الإيداع الأب واقتصر على مراجعة الفرق. (يبدو أنه لا أحد يشحن هذا بعد.)</li>
<li><strong>Git notes for commit-scoped facts (ملاحظات Git لحقائق مقصورة على الإيداع)</strong>: «راجعت هذا الإيداع بالفعل».</li>
<li><strong>Validated artifacts (مخرجات متحقَّق منها)</strong>: يمكن لناتج العمل أن يخدم كسجل، لكن فقط بعد أن تستوفي محتوياته وفحوصه اللاحقة العقد. فالملف الفارغ أو الجزئي ليس دليل إتمام؛ تحقّق منه قبل الاستئناف أو القبول.</li>
<li><strong>Control channels from you to the loop (قنوات تحكّم منك إلى الحلقة)</strong>: تحرير <code>loop.md</code> يوجّه <code>/loop</code> الجارية. وملف إيقاف مثل <code>.ralph/STOP</code> مفتاح إيقاف تفحصه الحلقة في كل تكرار.</li>
</ul>
<h3 id="when-a-scheme-has-already-failed-عندما-يفشل-مخطط-بالفعل"><bdi>When a scheme has already failed </bdi>(عندما يفشل مخطط بالفعل) <span class="content-anchor" id="when-a-scheme-has-already-failed"></span></h3>
<p>افعل هذه بالترتيب:</p>
<ol>
<li>ارفض الأداة المحكومة بالبوابة بنيويًا.</li>
<li>اعثر على نطاق التأثير: أي إجراءات وافقت عليها علامات مشتبه بها؟</li>
<li>اعزل العلامات المشتبه بها. لا تحذفها. فهي أدلة.</li>
<li>أعِد اشتقاق العلامات. لا تصلح إحداها يدويًا أبدًا.</li>
<li>أعِد التصميم قبل أن تستأنف.</li>
</ol>
<p><strong>الادّعاء المستمر يجب أن يكون قابلًا للفحص باستقلالية.</strong> فالنص يقول إن النموذج <em>يعتقد</em> أنه انتهى. والملف يقول إن أحدهم <em>اعتقد</em> ذلك مرة. وفحص واحد فقط تجريه الآن يقول إنه صحيح. ومهما بنيت، لا تدع الوكيل يكتب موافقته الخاصة أبدًا.</p>
`,a={book:e,chapter:n,chapterTitle:o,slug:t,title:i,headings:s,html:r};export{e as book,n as chapter,o as chapterTitle,a as default,s as headings,r as html,t as slug,i as title};
