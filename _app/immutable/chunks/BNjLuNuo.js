const s="kinney",e="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",a="secret-scanning-with-gitleaks",t="فحص الأسرار باستخدام Gitleaks",l=[{depth:2,id:"what-gitleaks-does-ما-الذي-يفعله-gitleaks",text:"What Gitleaks does (ما الذي يفعله Gitleaks)"},{depth:2,id:"installing-gitleaks-تثبيت-gitleaks",text:"Installing Gitleaks (تثبيت Gitleaks)"},{depth:2,id:"wiring-it-into-a-pre-commit-hook-وصله-بخطاف-ما-قبل-الالتزام",text:"Wiring it into a pre-commit hook (وصله بخطّاف ما قبل الالتزام)"},{depth:2,id:"running-it-on-history-once-تشغيله-على-السجل-مرة-واحدة",text:"Running it on history, once (تشغيله على السجل، مرة واحدة)"},{depth:2,id:"configuring-gitleakstoml-تهيئة-gitleakstoml",text:"Configuring .gitleaks.toml (تهيئة .gitleaks.toml)"},{depth:2,id:"the-gitleaksignore-file-ملف-gitleaksignore",text:"The .gitleaksignore file (ملف .gitleaksignore)"},{depth:2,id:"ci-as-a-safety-net-ci-كشبكة-أمان",text:"CI as a safety net (CI كشبكة أمان)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-thirty-second-version-of-this-lesson-نسخة-الثلاثين-ثانية-من-هذا-الدرس-كله",text:"The thirty-second version of this lesson (نسخة الثلاثين ثانية من هذا الدرس كله)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],i=`<p>درس قصير. درس مهم.</p>
<p>يطلب منك <a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-wire-the-static-layer-into-shelf">مختبر الطبقة الساكنة</a> إنشاء ملف <code>sample-config.json</code> يحتوي مفتاح API مزيّفًا. هذا مقصود. إنه طُعم. الطعم موجود لأن الوكيل، إذا أُعطي نصف فرصة، سينسخ سرًّا «حقيقيًا كمثال» من ملف إلى ملف آخر على وشك أن يُودَع، وأريد أن نرى حلقة التغذية الراجعة تنطلق على طعم مزيّف قبل أن تنشر إلى مشروع حقيقي أبدًا.</p>
<p>هذا ليس افتراضًا نظريًا. لقد شاهدت بنفسي Claude Code وCursor وCodex وكلّها تُودِع بيانات اعتماد خلال السنة الماضية. في كل مرة، كان الإصلاح هو نفسه: ثبّت gitleaks، وهيِّئ الخطّاف، فيصبح تكرار الخطأ مستحيلًا. وفي كل مرة، كان سبب حدوثه أصلًا أن فحص <strong>secrets (الأسرار)</strong> لم يكن مثبّتًا.</p>
<p>ثبّته الآن. قبل أن يُودِع الوكيل شيئًا تضطر فعليًا إلى تدويره.</p>
<h2 id="what-gitleaks-does-ما-الذي-يفعله-gitleaks"><bdi>What Gitleaks does </bdi>(ما الذي يفعله Gitleaks)</h2>
<p><a href="https://github.com/gitleaks/gitleaks">Gitleaks</a> ملف تنفيذي واحد. يفحص الملفات (أو سجل git) بحثًا عن أنماط تطابق صيغ secrets معروفة: مفاتيح AWS، ورموز GitHub، ورموز Slack، ومفاتيح Stripe، ومفاتيح OpenAI API، والمفاتيح الخاصة، ورموز JWT، والنصوص العامة التي «تبدو كسرّ». وعندما يجد واحدًا، يفشل بصوت عالٍ مع مسار الملف ورقم السطر ومعاينة محجوبة للنتيجة.</p>
<p>له وضعان عمليان في هذه الورشة:</p>
<ul>
<li><strong>فحص المستودع أو السجل كاملًا.</strong> تعرض إصدارات Gitleaks الحالية هذا عبر أوامر مثل <code>gitleaks git ...</code>، وتعرض الدروس الأقدم غالبًا <code>gitleaks detect ...</code>. شغّل الفحص الكامل مرة عند التثبيت، ومرة أخرى في CI كشبكة أمان.</li>
<li><strong>staged-content scan (فحص المحتوى المرحّل).</strong> في نسخة الطبقة الساكنة المكتملة من Shelf، هذا سكربت مساعد داخل المستودع يأخذ لقطة من فهرس git نفسه ويشغّل <code>gitleaks dir</code> على ذلك الدليل المؤقت. سريع. استخدمه في <strong>pre-commit hook (خطّاف ما قبل الالتزام)</strong>.</li>
</ul>
<p>المزيج يلتقط كلا الحالتين: «الوكيل على وشك إيداع سرّ» و«سرّ تسلّل بالفعل عبر مسار آخر».</p>
<p>في Shelf، يجلس هذا الموضع داخل طبقة ساكنة أوسع. المختبر نفسه الذي يصل gitleaks يطلب منك أيضًا إنشاء أو توسيع <code>eslint.config.js</code> و<code>tsconfig.json</code> و<code>knip.json</code> و<code>lefthook.yml</code> و<code>.gitleaks.toml</code> و<code>scripts/run-gitleaks-staged.ts</code>، ثم تشغيل <code>npm run lint</code> و<code>npm run typecheck</code> و<code>npm run knip</code> و<code>npm run test</code> و<code>npm run pre-push</code> وحلقة <code>npm run lint -- --quiet</code> الخفيفة. فحص الـ secrets طبقة واحدة في ذلك المكدّس، لا مهمة جانبية.</p>
<h2 id="installing-gitleaks-تثبيت-gitleaks"><bdi>Installing Gitleaks </bdi>(تثبيت Gitleaks)</h2>
<p>Gitleaks ملف تنفيذي مكتوب بـ Go، لا حزمة npm. ثبّته بمدير حزم نظامك:</p>
<pre><code class="language-bash"><span class="hljs-comment"># macOS</span>
brew install gitleaks

<span class="hljs-comment"># Linux (various)</span>
<span class="hljs-comment"># See https://github.com/gitleaks/gitleaks#installing</span>
</code></pre>
<p>هناك أيضًا صورة Docker و<a href="https://docs.github.com/en/actions">إجراء GitHub</a>. أفضّل الملف التنفيذي لأنه يعمل بسرعة محليًا. تحقق من أن gitleaks على <code>$PATH</code> لديك:</p>
<pre><code class="language-bash">gitleaks version
</code></pre>
<h2 id="wiring-it-into-a-pre-commit-hook-وصله-بخطاف-ما-قبل-الالتزام"><bdi>Wiring it into a pre-commit hook </bdi>(وصله بخطّاف ما قبل الالتزام)</h2>
<p>أضف أوامر <code>lint</code> و<code>format</code> و<code>secrets</code> إلى كتلة <code>pre-commit</code> في <code>lefthook.yml</code>:</p>
<pre><code class="language-yaml"><span class="hljs-attr">pre-commit:</span>
  <span class="hljs-attr">parallel:</span> <span class="hljs-literal">true</span>
  <span class="hljs-attr">commands:</span>
    <span class="hljs-attr">lint:</span>
      <span class="hljs-attr">glob:</span> <span class="hljs-string">&#x27;*.{ts,svelte,js,mjs,cjs}&#x27;</span>
      <span class="hljs-attr">run:</span> <span class="hljs-string">npx</span> <span class="hljs-string">eslint</span> <span class="hljs-string">--fix</span> <span class="hljs-string">--max-warnings=0</span> {<span class="hljs-string">staged_files</span>}
      <span class="hljs-attr">stage_fixed:</span> <span class="hljs-literal">true</span>
    <span class="hljs-attr">format:</span>
      <span class="hljs-attr">glob:</span> <span class="hljs-string">&#x27;*.{ts,svelte,js,mjs,cjs,json,md,yml,yaml,css}&#x27;</span>
      <span class="hljs-attr">run:</span> <span class="hljs-string">npx</span> <span class="hljs-string">prettier</span> <span class="hljs-string">--write</span> {<span class="hljs-string">staged_files</span>}
      <span class="hljs-attr">stage_fixed:</span> <span class="hljs-literal">true</span>
    <span class="hljs-attr">secrets:</span>
      <span class="hljs-attr">run:</span> <span class="hljs-string">npx</span> <span class="hljs-string">tsx</span> <span class="hljs-string">scripts/run-gitleaks-staged.ts</span>
</code></pre>
<p>في Shelf، يُجسّد ذلك السكربت لقطة المحتوى المرحّل بالضبط في دليل مؤقت ويشغّل <code>gitleaks dir</code> عليه. هذا أكثر موثوقية من الاعتماد على أي أعلام ملفات مرحّلة يدعمها إصدار Gitleaks المثبّت لديك هذا الشهر. لاحظ الغياب المتعمّد لحقل <code>glob</code> في أمر <code>secrets</code> — فسكربت الغلاف يعيد تعداد الفهرس المرحّل بنفسه، ومنحه قائمة <code>{staged_files}</code> مُفلترة مسبقًا سيفلتر مرتين.</p>
<p>اختبره:</p>
<pre><code class="language-bash"><span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;AWS_SECRET_ACCESS_KEY=AKIAIOSFODNN7EXAMPLE&quot;</span> &gt; fake.env
git add fake.env
git commit -m <span class="hljs-string">&quot;testing secret scanner&quot;</span>
</code></pre>
<p>ينبغي أن ترى تقرير gitleaks وإلغاءً للالتزام. نظّف:</p>
<pre><code class="language-bash">git reset HEAD fake.env
<span class="hljs-built_in">rm</span> fake.env
</code></pre>
<p>إذا لم ينطلق الخطّاف، فتحقق مرة أخرى من أن gitleaks مثبّت وأن أمر <code>secrets</code> موصول بشكل صحيح في <code>lefthook.yml</code>.</p>
<h2 id="running-it-on-history-once-تشغيله-على-السجل-مرة-واحدة"><bdi>Running it on history, once </bdi>(تشغيله على السجل، مرة واحدة)</h2>
<p>إذا كنت تضيف Gitleaks إلى مشروع قائم، فشغّل فحصًا كاملًا على المستودع أو سجل git أولًا. هناك دائمًا نتائج تقريبًا.</p>
<pre><code class="language-bash"><span class="hljs-comment"># Current releases usually expose this as:</span>
gitleaks git --redact

<span class="hljs-comment"># Older tutorials may show:</span>
gitleaks detect --redact
</code></pre>
<p>لكل نتيجة:</p>
<ol>
<li><strong>هل كانت حقيقية؟</strong> إذا كانت كذلك، فدوّر بيانات الاعتماد <em>فورًا</em>. هذه الخطوة الأولى، قبل أي شيء آخر. السرّ المُودَع مخترق، انتهى الأمر، حتى لو لم «يجده» أحد. دوّر المفتاح، ثم تعامل مع سجل git.</li>
<li><strong>امسح السجل.</strong> استخدم <code>git filter-repo</code> أو <code>bfg</code> لإزالة السرّ من كل التزام سابق. هذا يعيد كتابة السجل، ما يعني أن على كل فرد في الفريق إعادة استنساخ المستودع. نسّق الأمر.</li>
<li><strong>وثّق الحادث.</strong> لا اللوم. الحادث. «في هذا التاريخ، انكشفت بيانات الاعتماد هذه، ودوّرناها، ومسحناها من السجل، وهذا هو حكم gitleaks الذي كان سيلتقطها.» يصبح هذا بيانات التدريب على سبب وجود الخطّاف لديك.</li>
</ol>
<p>إذا كانت النتيجة إيجابية كاذبة — عنصر نائب مثل <code>sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx</code> — فأضف مدخلًا في قائمة السماح للنمط المحدّد حتى يتوقف gitleaks عن الإشارة إليه. المزيد عن قائمة السماح أدناه.</p>
<h2 id="configuring-gitleakstoml-تهيئة-gitleakstoml"><bdi>Configuring <code>.gitleaks.toml</code> </bdi>(تهيئة <code>.gitleaks.toml</code>)</h2>
<p>في معظم الوقت لا تحتاج إلى ملف تهيئة — افتراضيات gitleaks جيدة. لكن حالتين تستحقان واحدًا.</p>
<p><strong>السماح بالإيجابيات الكاذبة.</strong> في مختبر الطبقة الساكنة المكتمل، تنشئ ملف طُعم <code>sample-config.json</code> بمفتاح API مزيّف عمدًا حتى تثبت أن الفاحص يعمل على مدخل سيئ معروف. ثم، <em>بعد</em> أن ترى الفشل، تضيف <code>sample-config.json</code> إلى قائمة السماح كي لا يتعثر الفريق على الملف المتعمّد نفسه إلى الأبد. وإذا أردت السماح ببيانات اعتماد الورشة الأولية المزروعة أيضًا، فاستخدم <code>tests/data/</code> بدلًا من مسار fixture أقدم. التهيئة أدناه هي نسخة «ما بعد المختبر»:</p>
<pre><code class="language-toml"><span class="hljs-comment"># .gitleaks.toml</span>
<span class="hljs-section">[extend]</span>
<span class="hljs-comment"># Use gitleaks&#x27; default rules as a base.</span>
<span class="hljs-attr">useDefault</span> = <span class="hljs-literal">true</span>

<span class="hljs-section">[allowlist]</span>
<span class="hljs-attr">description</span> = <span class="hljs-string">&quot;Global allowlist&quot;</span>
<span class="hljs-attr">paths</span> = [
  <span class="hljs-string">&#x27;&#x27;&#x27;sample-config\\.json$&#x27;&#x27;&#x27;</span>,
  <span class="hljs-string">&#x27;&#x27;&#x27;tests/data/.*&#x27;&#x27;&#x27;</span>,
]
</code></pre>
<p>تتخطى قائمة <code>paths</code> الملفات المطابقة. يُستثنى <code>sample-config.json</code> <em>بعد</em> أن يبرهن المختبر أن الطعم يُلتقط. و<code>tests/data/</code> قائمة سماح اختيارية لاحقة لأن المشروع الأولي يخزّن بيانات اعتماد ورشة مزيفة هناك لمختبرات زرع البيانات.</p>
<p><strong>إضافة قواعد مخصّصة.</strong> إذا كانت مؤسستك تستخدم صيغة رمز خاصة لا تغطيها افتراضيات gitleaks، فيمكنك إضافة قاعدة:</p>
<pre><code class="language-toml"><span class="hljs-section">[[rules]]</span>
<span class="hljs-attr">id</span> = <span class="hljs-string">&quot;shelf-internal-token&quot;</span>
<span class="hljs-attr">description</span> = <span class="hljs-string">&quot;Shelf internal service token&quot;</span>
<span class="hljs-attr">regex</span> = <span class="hljs-string">&#x27;&#x27;&#x27;shelf_tok_[a-zA-Z0-9]{40}&#x27;&#x27;&#x27;</span>
<span class="hljs-attr">tags</span> = [<span class="hljs-string">&quot;token&quot;</span>, <span class="hljs-string">&quot;shelf&quot;</span>]
</code></pre>
<p>سيشير Gitleaks الآن إلى أي شيء يطابق ذلك النمط. مفيد لحالة «لدينا صيغة سرّ داخلية لا يعرفها أحد آخر».</p>
<h2 id="the-gitleaksignore-file-ملف-gitleaksignore"><bdi>The <code>.gitleaksignore</code> file </bdi>(ملف <code>.gitleaksignore</code>)</h2>
<p>أحيانًا يشير Gitleaks إلى نتيجة محدّدة تريد الاحتفاظ بها حقًا. ربما مثال في التوثيق، أو ثابت حرفي يصادف أنه يطابق نمط سرّ. للإعفاءات الفردية، استخدم <code>.gitleaksignore</code>:</p>
<pre><code># .gitleaksignore
path/to/file.md:generic-api-key:42
</code></pre>
<p>المثال أعلاه بصيغة البصمة التي يطبعها Gitleaks في مخرجاته: <code>path/to/file:rule-id:line-number</code>. انسخ المعرّف الدقيق مباشرة من التقرير بدلًا من كتابة رقم سطر مجرّد يدويًا — فالبصمة هي كيف يربط Gitleaks مدخل التجاهل بنتيجة محدّدة. أدقّ بكثير من قائمة السماح بالمسار، التي تتخطى ملفات كاملة.</p>
<p>لا تدع <code>.gitleaksignore</code> يتحول إلى مكبّ نفايات. كل سطر وعدٌ قطعته على نفسك باستمرار تجاهل نتيجة، وكل وعد ينبغي مراجعته دوريًا. راجع الملف وفق جدول.</p>
<h2 id="ci-as-a-safety-net-ci-كشبكة-أمان"><bdi>CI as a safety net </bdi>(CI كشبكة أمان)</h2>
<p>حتى مع خطّاف ما قبل التزام صلب كالصخر، شغّل gitleaks في CI أيضًا. يمكن تجاوز pre-commit hook (<code>--no-verify</code>)، ويمكن أن يفشل تثبيته (عضو فريق جديد لم يشغّل <code>bun install</code>)، ويمكن أن يُهيَّأ خطأً بطريقة تنجح محليًا ولا تنجح في CI. تشغيل CI هو الملتقط الشامل.</p>
<p>في GitHub Actions (سنعمّق الحديث عن CI في <a href="https://stevekinney.com/courses/self-testing-ai-agents/ci-as-the-loop-of-last-resort">CI كحلقة الملاذ الأخير</a>):</p>
<pre><code class="language-yaml"><span class="hljs-comment"># .github/workflows/security.yml</span>
<span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">Scan</span> <span class="hljs-string">for</span> <span class="hljs-string">secrets</span>
  <span class="hljs-attr">uses:</span> <span class="hljs-string">gitleaks/gitleaks-action@v2</span>
  <span class="hljs-attr">env:</span>
    <span class="hljs-attr">GITHUB_TOKEN:</span> <span class="hljs-string">\${{</span> <span class="hljs-string">secrets.GITHUB_TOKEN</span> <span class="hljs-string">}}</span>
    <span class="hljs-comment"># Organization repos also require a free license key since v2.0.0:</span>
    <span class="hljs-comment"># GITLEAKS_LICENSE: \${{ secrets.GITLEAKS_LICENSE }}</span>
</code></pre>
<p>الإجراء الرسمي هو المسار السهل. يشغّل Gitleaks على كل دفعة وكل طلب سحب، ويفشل البناء عند أي نتيجة، ويمنحك بوابة CI نظيفة حتى عندما يتجاوز أحدهم الخطّاف المحلي. يمكن للمستودعات الشخصية استخدام <code>GITHUB_TOKEN</code> وحده؛ أما المستودعات المملوكة لحساب مؤسسة فتحتاج إضافةً إلى ذلك <code>GITLEAKS_LICENSE</code> مضبوطًا على مفتاح ترخيص مجاني (يمكن الحصول عليه من موقع gitleaks).</p>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>تحقق من متطلبات الترخيص والإعداد الحالية لـ <code>gitleaks/gitleaks-action@v2</code> قبل أن تعتمده معياريًا للمستودعات المؤسسية. إذا كان الإجراء الرسمي غير مناسب لخطتك، فاستدعِ سطر الأوامر مباشرة في خطوة shell بدلًا منه. الجزء المهم هو بوابة CI، لا الغلاف.</p>
</blockquote>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## Secrets</span>

<span class="hljs-bullet">-</span> Never commit a real API key, access token, password, or private key
  to this repository. Real secrets live in <span class="hljs-code">\`.env.local\`</span> (gitignored)
  or in the deployment environment&#x27;s secret manager.
<span class="hljs-bullet">-</span> Sample configuration files (<span class="hljs-code">\`sample-config.json\`</span>, <span class="hljs-code">\`.env.example\`</span>)
  may contain placeholder values that look like credentials. Use
  obviously-fake values like <span class="hljs-code">\`your_api_key_here\`</span>, not values that could
  be mistaken for real keys.
<span class="hljs-bullet">-</span> Gitleaks runs in the pre-commit hook. If it flags your commit, do
  not bypass it. Remove the secret and replace it with a placeholder.
<span class="hljs-bullet">-</span> If you believe a gitleaks finding is a false positive, add an
  allowlist entry in <span class="hljs-code">\`.gitleaks.toml\`</span> with a comment explaining why.
  Do not add to <span class="hljs-code">\`.gitleaksignore\`</span> without a comment.
</code></pre>
<p>قاعدة «القيم المزيّفة بوضوح» وُضعت تحديدًا لمنع حركة الوكيل المفضّلة: نسخ <code>AKIAIOSFODNN7EXAMPLE</code> من درس وإلصاقه في ملف تهيئة حقيقي، حيث يشير إليه gitleaks لأنه يبدو حقيقيًا. استخدم قيمًا مزيّفة بوضوح لا تطابق نمط أي صيغة سرّ معروفة. <code>placeholder_value</code> و<code>replace_me</code> و<code>your_key_here</code> — كلها مقبولة، وكلها ليست حقيقية بلا لبس.</p>
<h2 id="the-thirty-second-version-of-this-lesson-نسخة-الثلاثين-ثانية-من-هذا-الدرس-كله"><bdi>The thirty-second version of this lesson </bdi>(نسخة الثلاثين ثانية من هذا الدرس كله)</h2>
<ol>
<li>ثبّت gitleaks.</li>
<li>أضف سكربت لقطة المحتوى المرحّل كأمر <code>secrets</code> في <code>lefthook.yml</code>.</li>
<li>شغّل فحص Gitleaks كاملًا مرة واحدة على سجلك القائم. دوّر أي شيء حقيقي يجده.</li>
<li>أضف إجراء gitleaks في GitHub إلى CI كشبكة أمان.</li>
<li>لا تتجاوز الخطّاف أبدًا. إذا قال gitleaks إنه وجد سرًّا، فقد وجد سرًّا.</li>
</ol>
<p>هذا كل شيء. خمس خطوات، ومعظم صباح يوم ثلاثاء، وتختفي من حياتك مشكلة «الوكيل أودع مفتاح API».</p>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>فحص الـ secrets من أرخص الأشياء وأعلاها قيمة في الطبقة الساكنة. يلتقط الخطّاف الأخطاء قبل أن تصبح علنية، ويلتقط تشغيل CI الأخطاء التي فاتت الخطّاف، وتتيح لك قائمة السماح إبعاد الإيجابيات الكاذبة عن الطريق. ثبّته بعد ظهر اليوم. اشكرني لاحقًا.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/git-hooks-with-lefthook">خطّافات Git باستخدام Lefthook</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-wire-the-static-layer-into-shelf">مختبر: وصّل الطبقة الساكنة بـ Shelf</a></li>
</ul>
`,o={book:s,chapter:e,chapterTitle:n,slug:a,title:t,headings:l,html:i};export{s as book,e as chapter,n as chapterTitle,o as default,l as headings,i as html,a as slug,t as title};
