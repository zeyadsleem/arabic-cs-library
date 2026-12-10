const e="kinney",t="self-testing-ai-agents",i="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="port-the-review-loop-beyond-bugbot-solution",o="الحل",l=[{depth:2,id:"a-walk-through-the-expected-run-جولة-على-التجربة-المتوقعة",text:"A walk through the expected run (جولة على التجربة المتوقّعة)"},{depth:3,id:"writing-the-playbook-كتابة-دليل-اللعب",text:"Writing the playbook (كتابة دليل اللعب)"},{depth:3,id:"the-rule-of-three-قاعدة-الثلاثة",text:"The rule of three (قاعدة الثلاثة)"},{depth:3,id:"choosing-an-alternative-review-surface-اختيار-سطح-مراجعة-بديل",text:"Choosing an alternative review surface (اختيار سطح مراجعة بديل)"},{depth:3,id:"the-instruction-surface-سطح-التعليمات",text:"The instruction surface (سطح التعليمات)"},{depth:3,id:"the-re-review-path-مسار-إعادة-المراجعة",text:"The re-review path (مسار إعادة المراجعة)"},{depth:2,id:"grading-criteria-معايير-الحكم",text:"Grading criteria (معايير الحكم)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],r=`<p>حلقة المراجعة هي الحلقة الوحيدة في Shelf التي تتعلّق بالعملية وحدها. فلا يوجد ملف اختبار تشغّله، ولا تهيئة تتحقّق منها، ولا مهمة CI تُطلقها. المُخرَج هو سياسة مكتوبة تجعل مراجعة الرأي الثاني قابلة للنقل بين الأدوات. وهذا أصعب مما يبدو، لأنه يعني ترميز قرارات يتركها معظم الفرق في رأس أحدهم.</p>
<h2 id="a-walk-through-the-expected-run-جولة-على-التجربة-المتوقعة"><bdi>A walk through the expected run </bdi>(جولة على التجربة المتوقّعة)</h2>
<h3 id="writing-the-playbook-كتابة-دليل-اللعب"><bdi>Writing the playbook </bdi>(كتابة دليل اللعب)</h3>
<p>ملف <code>docs/review-loop-playbook.md</code> الذي تضيفه في هذا المختبر يوزّع كل ملاحظة مراجعة ممكنة على ثلاث سلال. وإليك كيف تفكّر في كل واحدة منها.</p>
<p>الملاحظات <strong>الحاجزة</strong> أنماط يكون فيها ثمن دمج الشيفرة السيئة أعلى من ثمن إيقاف طلب السحب. وفي Shelf، هذه محدّدة وملموسة:</p>
<ul>
<li>أن يقرأ معالج API هوية المستخدم من جسم الطلب بدلًا من <code>locals.user</code>. هذا حدّ أمني حقيقي — فجسم الطلب يتحكّم فيه المهاجم، و<code>locals.user</code> يتحقّق منه الخادم.</li>
<li>أن لا يستدعي مسار إداري <code>requireAdministrator</code>. فغياب التخويل على مسار إداري ليس هفوة أسلوب.</li>
<li>أن لا يحصر استعلام Drizzle على بيانات يملكها المستخدم بالمستخدم الحالي. وهذا يعني أن مستخدمًا يستطيع رؤية مدخلات رفّ مستخدم آخر أو تعديلها.</li>
<li>أن يبتلع صندوق <code>catch</code> خطأً ويعيد 2xx. فيظنّ المستدعي أن كل شيء على ما يرام. وهو ليس كذلك.</li>
<li>أن تستخدم مواصفة Playwright <code>page.waitForTimeout</code>، أو <code>page.locator</code> خامًّا بـCSS، أو تسجيل دخول يدويًا بدلًا من حالة التخزين (حين يستقرّ مختبر تمهيد المصادقة). وهذه محظورة في <code>CLAUDE.md</code> (وكذلك بقواعد ESLint بعد مختبر الطبقة الساكنة). فإن التقطها مراجع، فالطبقة الساكنة فيها ثقب.</li>
<li>أن يحذف تغييرٌ سكربت ملفّ الفشل، أو مُبلِّغ JSON، أو تهيئة التتبّع المحتفظ بها (حين تُضاف في مختبرَي ملفّ الفشل والمُبلِّغ). فهذه هي حبل النجاة التشخيصي لكل فشل قادم.</li>
</ul>
<p>لاحظ أن لا واحدة من هذه تقول «الشيفرة تبدو مهملة» أو «يمكن إعادة هيكلة هذا». فالملاحظات الحاجزة تتعلّق بالصحة (correctness)، لا بالذوق.</p>
<p>والملاحظات التي <strong>تحتاج حكمًا</strong> هي أن يقول المراجع «هذا يبدو مريبًا لكن قد أكون مخطئًا». تسمية غير واضحة، أو رسائل خطأ كان يمكن أن تكون أدقّ، أو دوال مساعدة قد تستحقّ الاستخراج. وهذه تستحقّ القراءة. وغالبًا تستحقّ الإصلاح. لكن المؤلف يستطيع أن يعترض بحجّة، ولا بأس بذلك. ومهمة دليل اللعب أن يضمن ألّا تُعامَل ملاحظات الحكم كحاجزة <em>أو</em> كضجيج.</p>
<p>والملاحظات التي هي <strong>ضجيج</strong> هي ما كان يجب ألّا يذكره المراجع أصلًا. وفي Shelf، يشمل ذلك الملفات المولّدة تحت <code>playwright-report/</code>، وصور PNG للقطات، وتجهيزات HAR، و<code>sample-config.json</code>، وملفات القفل. فإن ظلّ المراجع يعلّم على هذه، فالمشكلة ليست في ذوقه — بل في ملف تعليماته. حدّثه.</p>
<h3 id="the-rule-of-three-قاعدة-الثلاثة"><bdi>The rule of three </bdi>(قاعدة الثلاثة)</h3>
<p>هذا هو سلّم التصعيد. فحين تظهر الملاحظة نفسها من النوع نفسه على ثلاثة طلبات سحب مختلفة:</p>
<ul>
<li>أول مرتين: أصلح طلب السحب وامضِ. فقد يكون الأمر مصادفة.</li>
<li>المرة الثالثة: أضف قاعدة إلى <code>CLAUDE.md</code> ترمّز النمط. فالآن كل وكيل يقرأ تعليمات المشروع يعرفها.</li>
<li>إن تكرّرت بعد القاعدة: أضف قاعدة فحص، أو تحقّقًا في الاختبار، أو بوابة CI. فالملاحظة تخرّجت من الاستشارة إلى الأتمتة.</li>
</ul>
<p>وقاعدة الثلاثة هي آلية التغذية الراجعة التي تحوّل ملاحظات المراجعة إلى منع مسبق في المنبع. وبدونها، ما المراجع إلا <code>grep</code> باهظ الثمن يعمل على كل طلب سحب إلى الأبد.</p>
<h3 id="choosing-an-alternative-review-surface-اختيار-سطح-مراجعة-بديل"><bdi>Choosing an alternative review surface </bdi>(اختيار سطح مراجعة بديل)</h3>
<p>يطلب منك المختبر أن تختار سطحًا واحدًا غير Bugbot. والخيارات الطبيعية الثلاثة في Shelf:</p>
<ul>
<li><strong>مراجعة GitHub Copilot:</strong> أضف <code>.github/copilot-instructions.md</code> وفيه القواعد الحاجزة نفسها من دليل اللعب. وCopilot يقرأ هذا الملف تلقائيًا عند طلبات المراجعة.</li>
<li><strong>مراجعة Codex:</strong> أضف ملف مُوجِّه في المستودع يقرأه مراجع Codex قبل مراجعة الفرق. القواعد نفسها بصيغة مختلفة.</li>
<li><strong>Claude Code مع مهارة <code>quick-review</code>:</strong> الوكيل يقرأ <code>CLAUDE.md</code> أصلًا، وفيه الأنماط الحاجزة. فسطح التعليمات هو ملف تعليمات المشروع نفسه.</li>
</ul>
<p>لا تحتاج الثلاثة. تحتاج <em>واحدًا</em> يعمل. والاختبار هو: لو اختفى Bugbot غدًا، هل يستطيع المراجع البديل أن يتولّى المهمة نفسها دون أن يشرح أحد القواعد في خيط Slack؟</p>
<h3 id="the-instruction-surface-سطح-التعليمات"><bdi>The instruction surface </bdi>(سطح التعليمات)</h3>
<p>أي أداة تختار، تحتاج ملف تعليمات في المستودع. لا في لوحة SaaS. ولا في ويكي الفريق. بل في المستودع، مُودَعًا، ومُصدَّرًا بإصدارات، وقابلًا للمراجعة. وفكرة هذا المختبر كلها أن سياسة المراجعة تصمد أمام تغيير الأداة. فإن كانت السياسة تقيم في صفحة إعدادات Bugbot، فلا تصمد أمام شيء.</p>
<p>وأحد الأسطح الدنيا الجيدة تمامًا هو مُوجِّه مراجع صغير مُودَع في المستودع:</p>
<pre><code class="language-markdown"><span class="hljs-section"># Secondary reviewer instructions</span>

<span class="hljs-bullet">-</span> Treat auth, user scoping, and banned Playwright patterns as blocking.
<span class="hljs-bullet">-</span> Ignore generated artifacts, lockfiles, snapshot PNGs, and HAR fixtures.
<span class="hljs-bullet">-</span> If you see the same issue category for the third pull request in a row,
  tell the author to promote it into <span class="hljs-code">\`CLAUDE.md\`</span>, lint, or tests.
</code></pre>
<p>ويجب أن يقول ملف التعليمات للمراجع ما يقوله دليل اللعب للإنسان:</p>
<ul>
<li>ما معنى الصحة في قاعدة الشيفرة هذه (أنماط المصادقة، وحصر البيانات، ومعالجة الأخطاء).</li>
<li>ما الأنماط المحظورة صراحةً (محظورات ESLint، وقواعد <code>CLAUDE.md</code>).</li>
<li>أي فئات الملاحظات هي الأهم (الحاجزة قبل الحكم، والحكم قبل الضجيج).</li>
<li>ما يجب تجاهله تمامًا (الملفات المولّدة، والتجهيزات، وملفات القفل).</li>
</ul>
<h3 id="the-re-review-path-مسار-إعادة-المراجعة"><bdi>The re-review path </bdi>(مسار إعادة المراجعة)</h3>
<p>بعد أن يستقرّ إصلاح، يحتاج المراجع إلى إعادة التشغيل. ويثبّت دليل اللعب ذلك صراحةً: ادفع إيداعًا جديدًا، فيُعيد المراجع التشغيل تلقائيًا عند الدفعة التالية. وفي الجولة الثانية، يطبّق المراجع القواعد الحاجزة نفسها. فإن ظلّ صامتًا عن نمط حاجز متبقٍّ، ففي ملف التعليمات فجوة — فأصلح التعليمات، لا الاختبار.</p>
<p>وهذا يبدو بديهيًا إلى أن تصبح تحت ضغط وقد وافق المراجع للتوّ على طلب سحب لا يزال فيه استعلام Drizzle بلا حصر. فإن لم يكن مسار إعادة المراجعة صريحًا، تحوّل «ادفع مرة أخرى فحسب» إلى «سأصلحه في طلب السحب التالي»، ثم إلى «آه، هذا في الإنتاج منذ ثلاثة أشهر».</p>
<h2 id="grading-criteria-معايير-الحكم"><bdi>Grading criteria </bdi>(معايير الحكم)</h2>
<p>دليل اللعب يعمل حين:</p>
<ul>
<li>يستطيع عضو جديد في الفريق أن يقرأ <code>docs/review-loop-playbook.md</code> ويعرف بالضبط أي الملاحظات خطيرة إلى حدّ إيقاف كل شيء.</li>
<li>يستطيع المراجع البديل أن يتولّى طلب سحب دون أي سياق شفهي، وأنتج ملاحظات في السلال الصحيحة.</li>
<li>تكون قاعدة الثلاثة قد أطلقت فعلًا مرة واحدة على الأقل — أي أن ملاحظة متكرّرة تخرّجت من تعليق مراجعة إلى قاعدة في <code>CLAUDE.md</code> أو قاعدة فحص.</li>
<li>تكون ملاحظات الضجيج نادرة، لأن سطح التعليمات يخبر المراجع بما يتجاوزه.</li>
<li>يكون مسار إعادة المراجعة بعد الإصلاح مملًّا ومتوقَّعًا: ادفع، وأعد التشغيل، وانتهِ.</li>
</ul>
<p>وإن لم يكن أي من ذلك صحيحًا، فدليل اللعب يحتاج تشديدًا. وأشيع نمط فشل هو قواعد حاجزة غامضة أكثر من اللازم — «مشكلات أمنية» بدلًا من «يقرأ هوية المستخدم من جسم الطلب». فالتحديد هو ما يجعل القواعد قابلة للأتمتة.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-port-the-review-loop-beyond-bugbot">مختبر: نقل حلقة المراجعة إلى ما هو أبعد من Bugbot</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/review-portability-beyond-bugbot">قابلية نقل المراجعة إلى ما هو أبعد من Bugbot</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/tuning-bugbot-for-your-codebase">ضبط Bugbot ليناسب قاعدة شيفرتك</a></li>
</ul>
`,d={book:e,chapter:t,chapterTitle:i,slug:n,title:o,headings:l,html:r};export{e as book,t as chapter,i as chapterTitle,d as default,l as headings,r as html,n as slug,o as title};
