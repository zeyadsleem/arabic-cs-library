const e="kinney",t="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",o="the-static-layer-as-underlayment",i="الطبقة الساكنة كطبقة أساس",s=[{depth:2,id:"the-mental-model-النموذج-الذهني",text:"The mental model (النموذج الذهني)"},{depth:2,id:"why-the-agent-benefits-more-than-you-لماذا-يستفيد-الوكيل-أكثر-منك",text:"Why the agent benefits more than you (لماذا يستفيد الوكيل أكثر منك)"},{depth:2,id:"the-pattern-apart-from-the-tools-النمط-بمعزل-عن-الأدوات",text:"The pattern, apart from the tools (النمط، بمعزل عن الأدوات)"},{depth:2,id:"a-word-about-claude-hooks-كلمة-عن-خطافات-claude",text:"A word about Claude hooks (كلمة عن خطّافات Claude)"},{depth:2,id:"what-is-in-the-rest-of-this-section-ما-الذي-في-بقية-هذا-القسم",text:"What is in the rest of this section (ما الذي في بقية هذا القسم)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],d=`<p>نحن في منتصف النهار تقريبًا، بعد نحو ست ساعات من العمل. وهنا أشرح لماذا يظهر الآن الدرس الذي كنت تتوقع رؤيته أولًا.</p>
<p>عندما رسمت هذه الورشة في الأصل، كانت الطبقة الساكنة — <a href="https://eslint.org/">ESLint</a> و<a href="https://www.typescriptlang.org/">TypeScript</a> و<a href="https://prettier.io/">Prettier</a> و<a href="https://knip.dev/">knip</a> و<a href="https://github.com/evilmartians/lefthook">Lefthook</a> و<a href="https://github.com/gitleaks/gitleaks">Gitleaks</a> — تأتي مباشرة بعد الافتتاح. كان المنطق أن الفحوص الساكنة أرخص حلقة تغذية راجعة لدينا، وأنك تريدها في مكانها قبل أي شيء آخر، حتى يتّكئ عليها الوكيل من البداية.</p>
<p>المنطق صحيح. الترتيب كان خاطئًا.</p>
<p>لو وضعت الطبقة الساكنة في المقدمة، لكنت أمضيت ساعة أطلب منك تثبيت حزمة من الحزم وكتابة حزمة من ملفات التهيئة، ولكنت أمضيت أنت بعد الظهر تتساءل عن السبب. بدون سياق حزمة Playwright حقيقية، وسير عمل انحدار بصري، وروبوت مراجعة، وملف تقرير فشل، فإن «ثبّت ESLint وأضف قاعدة تمنع <code>page.waitForTimeout</code>» فكرة جيدة مجرّدة كنت ستتخطاها على الأرجح في مشروعك.</p>
<p>الآن، السياق موجود. أنت تعرف لماذا تريد قاعدة الـ lint تلك. تعرف لأنك أمضيت ساعة هذا الصباح تشرح المنع لنفسك، والآن تريد من الحاسوب أن يشرحه في المرة القادمة. تعرف لماذا تريد خطّاف git يمنع الالتزام إذا تغيّرت لقطات الشاشة دون تفسير. تعرف لماذا تريد كشف الكود الميت. كل فحص ساكن سأمرّ عليه هو جواب عن سؤال طرحته أنت اليوم بالفعل.</p>
<p>لهذا هذا الدرس هنا. لا كمجموعة أشياء متفرقة، بل كـ<em>أجوبة</em> على تلك المجموعة.</p>
<h2 id="the-mental-model-النموذج-الذهني"><bdi>The mental model </bdi>(النموذج الذهني)</h2>
<p>فكّر في الفحوص الساكنة كطبقة أساس تُفرش تحت كل شيء. تضعها مرة واحدة، فتعمل تحت كل ما عداها، وتلتقط فئة محدّدة من الأخطاء قبل أن تنطلق أي من الحلقات الأغلى. يلتقط الـ Lint الأنماط السيئة في لحظة الكتابة. تلتقط الأنواع عدم تطابق الأشكال في لحظة التحرير. يلتقط كشف الكود الميت الملفات اليتيمة في لحظة الاستيراد. تلتقط الخطّافات الأخطاء في لحظة الالتزام. ويلتقط فحص الأسرار بيانات الاعتماد في لحظة الدفع.</p>
<p>كل واحد منها يعمل في نطاق المللي ثانية إلى الثواني. لا شيء منها يحتاج متصفحًا. ولا شيء منها يحتاج قاعدة بيانات. إنها <em>أرخص</em> حلقة تغذية راجعة ممكنة، ولهذا ينبغي أن تعمل باستمرار في الخلفية، ولهذا ينبغي أن يكون الوكيل موصولًا بحيث يعثر عليها باستمرار.</p>
<p>في Shelf، تلك الطبقة ليست مجرّدة بمجرد أن تكمل مختبر الطبقة الساكنة. يحمل <code>eslint.config.js</code> قواعد <code>no-restricted-syntax</code> المخصّصة، ويحمل <code>tsconfig.json</code> أعلام TypeScript الصارمة، ويخبر <code>knip.json</code> كشف الكود الميت بما يُعدّ قابلًا للوصول، ويصل <code>lefthook.yml</code> بين <code>pre-commit</code> و<code>pre-push</code>، ويعرّف <code>.gitleaks.toml</code> قائمة السماح، و<code>scripts/run-gitleaks-staged.ts</code> هو الغلاف الذي يحوّل الفهرس المرحّل إلى دليل حقيقي قبل أن يفحصه Gitleaks. يبدأ المشروع الأولي أصغر بـ <code>npm run lint</code> و<code>npm run typecheck</code> و<code>npm run test</code>؛ ثم يوسّع مختبر الطبقة الساكنة ذلك السطح الملموس بـ <code>npm run knip</code> و<code>npm run pre-push</code>. وإذا أردت الحلقة الإضافية الخاصة بـ Claude فوق ذلك، فنسختها الخفيفة هي <code>npm run lint -- --quiet</code> بعد كل تعديل.</p>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>في مستودع Shelf المحلي لهذه الورشة، <code>npm</code> هو مصدر الحقيقة لأوامر التحقق. بعض مقاطع الدروس تستخدم <code>bun</code> لتثبيت الحزم لأنه افتراضي في مكان آخر. طابق المستودع الذي أنت فيه فعلًا. الشرط الحقيقي هو أن يعرض المستودع سكربتات مستقرة ومسمّاة وأن يُقال للوكيل أن يشغّلها.</p>
</blockquote>
<p>الأجزاء المحدّدة التي سنغطيها:</p>
<ul>
<li><strong>ESLint وTypeScript</strong> كحواجز ذات رأي، بما في ذلك قواعد مخصّصة لأنماط Playwright من هذا الصباح.</li>
<li><strong>كشف الكود الميت</strong> باستخدام knip وdependency-cruiser. هذا مهم جدًا لسير عمل الوكلاء — فالوكلاء يحبون ترك اليتامى خلفهم.</li>
<li><strong>خطّافات Git</strong> باستخدام lefthook، بما في ذلك ذكر «خطّافات Claude» (وهي نسخة أكثر تخصيصًا من الفكرة نفسها).</li>
<li><strong>فحص الأسرار</strong> باستخدام gitleaks. بيانات الاعتماد في fixtures الاختبار هي خطأ الوكيل الكلاسيكي.</li>
<li>ذكر خفيف لـ <strong>axe-core</strong> كطبقة إتاحة تنتمي إلى المستوى الساكن وإن كانت تقنيًا تعمل في متصفح.</li>
</ul>
<p>كل ذلك يعمل عند كل حفظ، وكل التزام، وكل دفعة، وأخيرًا في CI. الطبقات هي نفسها؛ ما يتغيّر هو الصرامة فقط.</p>
<h2 id="why-the-agent-benefits-more-than-you-لماذا-يستفيد-الوكيل-أكثر-منك"><bdi>Why the agent benefits more than you </bdi>(لماذا يستفيد الوكيل أكثر منك)</h2>
<p>الفحوص الساكنة تساعد المطوّرين البشر أيضًا. هذا ليس خبرًا. الخبر هو أن الفحوص الساكنة تساعد الوكلاء بشكل غير متناسب، والسبب يستحق التسمية.</p>
<p>الوكيل نظام نصّ إلى نص: نصّ يدخل، ونصّ يخرج. كل قطعة تغذية راجعة يتلقاها هي طلب مستقبلي. فشل اختبار طلبٌ. وخطأ lint طلبٌ. وخطأ نوع طلبٌ. وتحذير كود ميت طلبٌ. وكلما وصل الطلب <em>أسرع</em>، كان أرخص على الوكيل أن يتصرف بناءً عليه، لأن الوكيل ما زال ينظر إلى الكود الذي كتبه للتو.</p>
<p>فشل اختبار بعد خمس دقائق من التعديل مكلف — يكون الوكيل قد مضى، وتحوّل سياقه، وعليه أن يعود ويفهم من جديد ما كان يفعله. أما خطأ lint بعد ثلاثين ثانية من التعديل فمجاني تقريبًا — السياق ما زال ساخنًا، والإصلاح فوري، وتُغلق الحلقة داخل دور واحد. لهذا للطبقة الساكنة قيمة أكبر من حجمها في سير عمل الوكيل: إنها تقصّر مسافة التغذية الراجعة أكثر من أي طبقة أخرى.</p>
<p>وثمة نتيجة عملية: الوكيل الذي يملك طبقة ساكنة محكمة يبدو أذكى من الوكيل الذي لا يملكها، حتى لو كان النموذج الأساسي نفسه. الذكاء يأتي من حلقة التغذية الراجعة، لا من النموذج.</p>
<p>مثال ملموس من Shelf: قاعدة <code>no-restricted-syntax</code> واحدة تسدّد ثمنها في اللحظة التي يضع فيها أحدهم استدعاء <code>page.locator('body')</code> في ملف إعداد المصادقة. يظهر الخط المتعرّج الأحمر قبل أن يصل الالتزام إلى دور الوكيل التالي أصلًا. هذه هي مقترح القيمة كله في سطر واحد من مخرجات المحرّر.</p>
<p>وثمة تفصيل تنفيذي يستحق الذكر لأنه من السهل تقليده تقليدًا أعمى بالطريقة الخاطئة: فحص الأسرار المرحّلة في Shelf <em>لا</em> يستدعي <code>gitleaks git --staged</code> عبر shell. بحسب إصدار Gitleaks المثبّت لديك، قد يفوّت ذلك العلم الملفات المضافة حديثًا في مرحلة ما قبل الالتزام؛ وإذا كان إصدارك يتعامل مع <code>gitleaks git --staged</code> بنظافة، ففضّله. البديل في هذا المستودع ينسخ محتوى فهرس git بالضبط إلى دليل مؤقت ويشغّل <code>gitleaks dir</code> هناك. النية نفسها، وحلقة أحكم، والتباس أقل.</p>
<h2 id="the-pattern-apart-from-the-tools-النمط-بمعزل-عن-الأدوات"><bdi>The pattern, apart from the tools </bdi>(النمط، بمعزل عن الأدوات)</h2>
<p>كل أداة ساكنة تثبّتها ستتبع تقريبًا نمط الإعداد نفسه:</p>
<ol>
<li>ثبّتها.</li>
<li>هيّئها بافتراضيات شديدة بما يكفي لتكون مفيدة، لكن غير شديدة لدرجة تشير إلى كودك القائم في كل مكان.</li>
<li>وصلها في <code>package.json</code> كسكربت مسمّى.</li>
<li>أضف السكربت إلى قواعد الوكيل تحت «ماذا يعني منتهيًا».</li>
<li>شغّلها عند الحفظ (عبر تكامل المحرّر)، وعند الالتزام (عبر خطّاف git)، وفي CI.</li>
<li>اضبطها خلال الأسبوع التالي بناءً على ما تلتقطه وما تخطئ فيه.</li>
</ol>
<p>الخطوتان 3 و4 هما ما تتخطاه معظم المشاريع. «لدينا ESLint مهيأ» لا يعني شيئًا إن لم يكن على قائمة الأوامر التي يشغّلها الوكيل. الفحص الساكن الذي لا يعرفه الوكيل فحص ساكن لا يُشغَّل.</p>
<p>كذلك، الخطوة 6 هي التي تفصل طبقة ساكنة عاملة عن طبقة مُقلَّدة تقليدًا أعمى. كل قاعدة تشير إلى شيء ما كان ينبغي للوكيل ألا يفعله هي قاعدة تبقيها. وكل قاعدة تنتج ضجيجًا لأسبوع هي قاعدة تحذفها أو تضبطها. الضبط هو العمل.</p>
<h2 id="a-word-about-claude-hooks-كلمة-عن-خطافات-claude"><bdi>A word about Claude hooks </bdi>(كلمة عن خطّافات Claude)</h2>
<p>استطراد سريع عن نظام الخطّافات في Claude Code، لأنه يظهر في هذا المجال ويستحق وضعًا صحيحًا.</p>
<p>يدعم Claude Code الخطّافات — أوامر shell تنطلق عند أحداث محدّدة مثل <code>PostToolUse</code> و<code>Stop</code>. إنها قوية وخاصة بالوكيل. يمكنك، مثلًا، ضبط خطّاف <code>PostToolUse</code> يشغّل <code>bun lint</code> كلما عدّل الوكيل ملفًا، وإذا فشل الـ lint، تُغذّى النتيجة إلى الوكيل كسياق قبل الدور التالي.</p>
<p>هذه حلقة تغذية راجعة حقيقية ومفيدة. وهي أيضًا خاصة بـ Claude Code تمامًا. لـ Cursor نسخته (Rules + Agents)، ولـ Codex نسخته، ولـ Copilot نسخته.</p>
<p>رأيي: الخطّافات <em>إحدى</em> طرق وصل فحص ساكن بحلقة الوكيل، لكنها ليست الطريقة الوحيدة، وليست الطريقة الأكثر قابلية للنقل. خطّاف git عبر lefthook يعمل عند الالتزام بصرف النظر عن أي وكيل عدّل الملف. هذا افتراضي. وإذا كنت ملتزمًا بـ Claude Code وتريد الحلقة الأحكم، فأضف خطّافات Claude فوق خطّافات git — فهي متكاملة لا بديلة. سنغطي الاثنين في <a href="https://stevekinney.com/courses/self-testing-ai-agents/git-hooks-with-lefthook">درس خطّافات git</a>.</p>
<h2 id="what-is-in-the-rest-of-this-section-ما-الذي-في-بقية-هذا-القسم"><bdi>What is in the rest of this section </bdi>(ما الذي في بقية هذا القسم)</h2>
<p>سأقول ما يغطيه كل درس من الدروس التالية في سطر واحد حتى تقرر إن كنت ستقرأها بالترتيب أو تختار ما يهمّك.</p>
<ul>
<li><strong>Lint والأنواع كحواجز</strong> — لماذا لا تكفي تهيئة ESLint الموصى بها، والقواعد المحدّدة التي سأضيفها لقواعد كود يقودها الوكيل.</li>
<li><strong>كشف الكود الميت</strong> — knip والسكربت ذو السطر الواحد الذي يلتقط الملفات اليتيمة قبل أن تتعفّن.</li>
<li><strong>خطّافات Git باستخدام Lefthook</strong> — الخطّافات الصحيحة، والخطّافات الخاطئة، وكيف لا تجعل الجميع يكرهون التزامات git.</li>
<li><strong>فحص الأسرار باستخدام Gitleaks</strong> — الوكيل أودع مفتاح API مزيّفًا مرة على مرأى مني. لا تدع هذا يكون أنت.</li>
<li><strong>المختبر</strong> — وصّل المكدّس كله بـ Shelf، وتحقق من أن كل طبقة تنطلق عند الخطأ الصحيح.</li>
</ul>
<p>اختر ترتيبك بنفسك. لا تعتمد على بعضها.</p>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>الطبقة الساكنة ليست شرطًا مسبقًا لبقية اليوم. إنها <em>نتيجة</em> لبقية اليوم — كومة الملاحظات الملموسة «أرى الوكيل يفعل هذا باستمرار»، وكل واحدة منها تستحق حاجزًا آليًا. ابنِها الآن، وكل ذلك السياق في رأسك، وستكون كل قاعدة تضيفها جوابًا عن سؤال محدّد طرحته هذا الصباح.</p>
<pre><code>graph TB
  subgraph &quot;Testing Pyramid&quot;
    A[&quot;Static Layer&lt;br/&gt;Lint, Types, Dead Code,&lt;br/&gt;Hooks, Secret Scan&lt;br/&gt;(milliseconds)&quot;]
    B[&quot;Unit Tests&lt;br/&gt;(seconds)&quot;]
    C[&quot;Integration Tests&lt;br/&gt;(seconds)&quot;]
    D[&quot;End-to-End Tests&lt;br/&gt;(minutes)&quot;]
    E[&quot;Visual Regression&lt;br/&gt;(minutes)&quot;]
    F[&quot;Code Review&lt;br/&gt;(human)&quot;]
    G[&quot;CI&lt;br/&gt;Last Resort&quot;]
  end
  A --&gt; B
  B --&gt; C
  C --&gt; D
  D --&gt; E
  E --&gt; F
  F --&gt; G
</code></pre>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lint-and-types-as-guardrails">Lint والأنواع كحواجز</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/dead-code-detection">كشف الكود الميت</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/git-hooks-with-lefthook">خطّافات Git باستخدام Lefthook</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/secret-scanning-with-gitleaks">فحص الأسرار باستخدام Gitleaks</a></li>
</ul>
`,l={book:e,chapter:t,chapterTitle:n,slug:o,title:i,headings:s,html:d};export{e as book,t as chapter,n as chapterTitle,l as default,s as headings,d as html,o as slug,i as title};
