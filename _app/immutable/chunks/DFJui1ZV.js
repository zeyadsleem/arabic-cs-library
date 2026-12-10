const s="kinney",n="enterprise-ui",a="واجهات المؤسسات",t="typescript-references-exercise",p="التمرين 5: مراجع TypeScript",c=[{depth:2,id:"what-youre-doing-ما-الذي-تفعله",text:"What you're doing (ما الذي تفعله)"},{depth:2,id:"why-it-matters-لماذا-يهم",text:"Why it matters (لماذا يهمّ)"},{depth:2,id:"prerequisites-المتطلبات-المسبقة",text:"Prerequisites (المتطلبات المسبقة)"},{depth:2,id:"setup-الإعداد",text:"Setup (الإعداد)"},{depth:2,id:"measure-the-baseline-قس-خط-الأساس",text:"Measure the baseline (قِس خط الأساس)"},{depth:3,id:"checkpoint-نقطة-تحقق",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"how-project-references-work-كيف-تعمل-مراجع-المشاريع",text:"How project references work (كيف تعمل مراجع المشاريع)"},{depth:2,id:"add-composite-true-to-each-package-أضف-composite-true-إلى-كل-حزمة",text:"Add composite: true to each package (أضف composite: true إلى كل حزمة)"},{depth:2,id:"add-references-arrays-أضف-مصفوفات-references",text:"Add references arrays (أضف مصفوفات references)"},{depth:2,id:"create-a-root-build-configuration-أنشئ-تهيئة-بناء-جذرية",text:"Create a root build configuration (أنشئ تهيئة بناء جذرية)"},{depth:2,id:"run-tsc-build-شغل-tsc-build",text:"Run tsc --build (شغّل tsc --build)"},{depth:3,id:"checkpoint-نقطة-تحقق-1",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"test-incremental-rechecking-اختبر-إعادة-الفحص-التزايدي",text:"Test incremental rechecking (اختبر إعادة الفحص التزايدي)"},{depth:3,id:"checkpoint-نقطة-تحقق-2",text:"Checkpoint (نقطة تحقّق)"},{depth:2,id:"solution-الحل",text:"Solution (الحل)"},{depth:2,id:"stretch-goals-أهداف-إضافية",text:"Stretch goals (أهداف إضافية)"},{depth:2,id:"whats-next-ما-التالي",text:"What's next (ما التالي)"}],o=`<h2 id="what-youre-doing-ما-الذي-تفعله"><bdi>What you're doing </bdi>(ما الذي تفعله)</h2>
<p>يفحص TypeScript حاليًا كل حزمة باستقلال دون فحص تزايدي عبر حدود <strong>packages (الحزم)</strong>. وتغيير نوع في <code>@pulse/shared</code> يفرض إعادة فحص كاملة لكل حزمة تستوردها. وأنت ستضيف <code>composite: true</code> ومصفوفات <code>references</code> إلى ملف <code>tsconfig.json</code> لكل حزمة كي يستطيع TypeScript تتبّع الاعتمادات العابرة للحزم وتخطي إعادة فحص packages التي لم تتغيّر مدخلاتها.</p>
<h2 id="why-it-matters-لماذا-يهم"><bdi>Why it matters </bdi>(لماذا يهمّ)</h2>
<p>في مستودع أحادي بخمس حزم، يستغرق فحص الأنواع الكامل ثوانٍ. وفي مستودع بخمسين حزمة يستغرق دقائق. وميزة <strong>project references (مراجع المشاريع)</strong> في TypeScript (تركيب <code>composite</code> مع <code>references</code>) تمكّن التصريف التزايدي: فيولّد TypeScript ملفات <code>.tsbuildinfo</code> تسجّل ما فُحص وما كانت النتائج. وفي التشغيل التالي، يعيد فحص packages التي تغيّرت ملفاتها المصدرية أو ملفات تعريفاتها الأعلى فقط. وهذا هو الفرق بين فحص أنواع يعطّل سير عملك وآخر تكاد لا تلاحظه.</p>
<h2 id="prerequisites-المتطلبات-المسبقة"><bdi>Prerequisites </bdi>(المتطلبات المسبقة) <span class="content-anchor" id="prerequisites"></span></h2>
<ul>
<li>Node.js 20+</li>
<li>pnpm 9+</li>
</ul>
<h2 id="setup-الإعداد"><bdi>Setup </bdi>(الإعداد)</h2>
<p>ينبغي أن تكون مكملًا من حيث انتهى التمرين 4. وإن احتجت إلى اللحاق بالركب:</p>
<pre><code class="language-bash">git checkout 05-typescript-start
pnpm install
</code></pre>
<h2 id="measure-the-baseline-قس-خط-الأساس"><bdi>Measure the baseline </bdi>(قِس خط الأساس)</h2>
<p>شغّل فحص الأنواع لترى كم يستغرق دون project references.</p>
<p>شغّل فحص الأنواع عبر كل packages:</p>
<pre><code class="language-bash">pnpm turbo typecheck
</code></pre>
<p>لاحظ الزمن الكامل. فكل حزمة تشغّل <code>tsc --noEmit</code> باستقلال. ولا توجد حالة تزايدية — كل تشغيل يبدأ من الصفر.</p>
<blockquote>
<p><strong><code>tsc --noEmit</code> و<code>tsc --build</code></strong></p>
<p>يشغّل <code>tsc --noEmit</code> فاحص الأنواع على مشروع واحد ويبلّغ بالأخطاء، لكنه لا يُنتج ملفات مخرجات — لا <code>.js</code>، ولا <code>.d.ts</code>، ولا <code>.tsbuildinfo</code>. إنه تمرير تحقق لمرة واحدة يبدأ من الصفر في كل مرة. أما <code>tsc --build</code> (أو <code>tsc -b</code>) فواعٍ بالمشاريع وتزايدي: يقرأ مصفوفة <code>references</code> في <code>tsconfig.json</code>، ويبني المشاريع بترتيب الاعتمادات، ويولّد ملفات التعريفات وبيانات <code>.tsbuildinfo</code> الوصفية، ويتخطى في التشغيلات التالية أي مشروع لم تتغيّر مدخلاته. والفرق الجوهري أن <code>--build</code> يفهم العلاقة بين المشاريع في المستودع الأحادي، بينما يعامل <code>--noEmit</code> كل استدعاء كفحص أنواع معزول بلا ذاكرة لتشغيلات سابقة. وستنتقل من <code>--noEmit</code> إلى <code>--build</code> لاحقًا في هذا التمرين لتُفعّل فحص الأنواع التزايدي عبر packages.</p>
</blockquote>
<p>شغّله مجددًا:</p>
<pre><code class="language-bash">pnpm turbo typecheck
</code></pre>
<p>يخزّن Turborepo النتيجة مؤقتًا، فالتشغيلة الثانية سريعة. لكن هذا مخزن Turborepo المؤقت، لا مخزن TypeScript. فإن غيّرت نوعًا في <code>@pulse/shared</code>، يُبطل Turborepo المخزن المؤقت لكل حزمة أسفلها، ويعيد TypeScript فحصها كلها من الصفر.</p>
<blockquote>
<p><strong>تخزين Turborepo المؤقت مقابل بناءات TypeScript التزايدية</strong></p>
<p>هما متكاملان لا متكرران. يخزّن Turborepo النتائج على مستوى المهمة — فإن لم تتغيّر مدخلات <code>@pulse/analytics:typecheck</code>، يعيد تشغيل نتيجتها. لكن عندما <em>تتغيّر</em> المدخلات، يشغّل Turborepo أمر فحص الأنواع كاملًا من الصفر. أما بناءات TypeScript التزايدية (عبر <code>.tsbuildinfo</code>) فتخزّن على حبيبات أدقّ — معلومات أنواع على مستوى الملف الفردي. فحتى عندما يقرّر Turborepo أن فحصًا يحتاج إلى إعادة تشغيل، يستطيع TypeScript تخطي الملفات غير المتغيرة داخل تلك package. ومعًا، يقلّلان العمل على مستويين مختلفين.</p>
</blockquote>
<h3 id="checkpoint-نقطة-تحقق"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<p>قِست زمن فحص الأنواع الأساسي. وكل حزمة تُفحص باستقلال بلا حالة تزايدية.</p>
<h2 id="how-project-references-work-كيف-تعمل-مراجع-المشاريع"><bdi>How project references work </bdi>(كيف تعمل مراجع المشاريع)</h2>
<p>تنشئ مراجع مشاريع TypeScript رسمًا بيانيًا للبناء يحاكي اعتمادات حزمك. وكل حزمة تولّد ملفات تعريفات <code>.d.ts</code> تقرؤها packages الأسفل بدل إعادة تحليل المصدر. وعندما لا تتغيّر تعريفات حزمة أعلى، تتخطى packages الأسفل إعادة فحصها تمامًا.</p>
<pre><code>graph TD
    Shared[&quot;@pulse/shared\\ncomposite → .d.ts + .tsbuildinfo&quot;]
    UI[&quot;@pulse/ui\\nreferences: shared&quot;]
    Analytics[&quot;@pulse/analytics\\nreferences: ui, shared&quot;]
    Users[&quot;@pulse/users\\nreferences: ui, shared&quot;]
    Dashboard[&quot;apps/dashboard\\nreferences: all packages&quot;]

    Dashboard --&gt; Analytics
    Dashboard --&gt; Users
    Dashboard --&gt; UI
    Dashboard --&gt; Shared
    Analytics --&gt; UI
    Analytics --&gt; Shared
    Users --&gt; UI
    Users --&gt; Shared
    UI --&gt; Shared
</code></pre>
<h2 id="add-composite-true-to-each-package-أضف-composite-true-إلى-كل-حزمة"><bdi>Add <code>composite: true</code> to each package </bdi>(أضف <code>composite: true</code> إلى كل حزمة)</h2>
<p>يخبر علم <code>composite</code> TypeScript أن هذا المشروع جزء من بناء أكبر وأنه ينبغي أن يولّد البيانات الوصفية اللازمة للتصريف التزايدي.</p>
<p>افتح <code>packages/shared/tsconfig.json</code>. ينبغي أن يبدو هكذا:</p>
<p><em>packages/shared/tsconfig.json</em></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;extends&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../tsconfig.base.json&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;outDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;rootDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./src&quot;</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;include&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;src&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>أضف <code>&quot;composite&quot;: true</code> و<code>&quot;declaration&quot;: true</code> إلى <code>compilerOptions</code>:</p>
<p><em>packages/shared/tsconfig.json</em></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;extends&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../tsconfig.base.json&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;composite&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;declaration&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;outDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;rootDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./src&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;include&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;src&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p><em>ملاحظة:</em> يفعّل هذان الحقلان فحص الأنواع التزايدي عبر packages.</p>
<blockquote>
<p><strong><code>composite: true</code> تشترط <code>declaration: true</code></strong></p>
<p>عندما تكون package مركّبة (composite)، يولّد TypeScript ملفات تعريفات <code>.d.ts</code> إلى جانب مخرجاتها. وتقرأ packages الأسفل هذه التعريفات بدل إعادة تحليل ملفات المصدر. وهذا ما يجعل الفحص التزايدي عبر packages ممكنًا — يقارن TypeScript مخرَج التعريفات الحالي بـ<code>.tsbuildinfo</code> من التشغيل السابق ويعيد الفحص فقط إن تغيّرت التعريفات. وبلا <code>declaration: true</code>، لا يملك TypeScript أثرًا مستقرًا يقارن به.</p>
</blockquote>
<blockquote>
<p><strong>ملفات التعريفات</strong></p>
<p>يحتوي ملف <code>.d.ts</code> على تواقيع الأنواع لكل دالة وصنف وواجهة ومتغيّر مُصدَّر، لكن بلا شيفرة تنفيذ — لا أجساد دوال، ولا تعبيرات، ولا منطق وقت تشغيل. وعندما يفحص TypeScript ملفًا يستورد من حزمة أخرى، يقرأ ملف التعريفات بدل إعادة تحليل <strong>code (الشيفرة)</strong> المصدرية كاملة وتحليلها من جديد. وهذا أسرع كثيرًا لأن ملفات التعريفات أصغر ومحلولة بالكامل — بلا حاجة إلى استنتاج الأنواع. وفي مستودع أحادي بـ<code>composite: true</code>، يولّد TypeScript ملفات التعريفات هذه تلقائيًا ويستخدمها «عقدًا» بين المشاريع: فإن لم يتغيّر ملف تعريفات منذ آخر بناء، تستطيع المشاريع الأسفل تخطي إعادة الفحص تمامًا.</p>
</blockquote>
<p>سطرا <code>&quot;composite&quot;: true</code> و<code>&quot;declaration&quot;: true</code> هما التغييران الوحيدان—وكل ما عداهما في كل <code>tsconfig.json</code> يبقى كما هو.</p>
<p>كرّر ذلك لكل حزمة. أضف <code>&quot;composite&quot;: true</code> و<code>&quot;declaration&quot;: true</code> إلى:</p>
<ul>
<li><code>packages/ui/tsconfig.json</code></li>
<li><code>packages/analytics/tsconfig.json</code></li>
<li><code>packages/users/tsconfig.json</code></li>
<li><code>apps/dashboard/tsconfig.json</code></li>
</ul>
<blockquote>
<p><strong><code>composite</code> تفرض أيضًا نظافة مشاريع أصرم</strong></p>
<p>عند تفعيلها، يشترط TypeScript أن يكون كل ملف تطابق <code>include</code> جزءًا فعليًا من التصريف — بلا ملفات شاردة. ويشترط أيضًا ضبط <code>rootDir</code> كي تكون مسارات ملفات التعريفات متوقّعة. وإن رأيت أخطاءً عن ملفات غير مشمولة في التصريف، فافحص أنماط <code>include</code> لديك. وهذه الصرامة مقصودة: فهي تضمن أن لكل مشروع حدودًا محدّدة جيدًا، وهذا بالضبط ما تريده في مستودع أحادي.</p>
</blockquote>
<h2 id="add-references-arrays-أضف-مصفوفات-references"><bdi>Add <code>references</code> arrays </bdi>(أضف مصفوفات <code>references</code>)</h2>
<p>تخبر المراجع TypeScript أي المشاريع الأخرى تعتمد عليها package. وهذا يحاكي رسم الاعتمادات في ملفات <code>package.json</code> لديك.</p>
<p>لا يحتاج <code>packages/shared/tsconfig.json</code> إلى مراجع. فهي حزمة ورقية بلا اعتمادات داخلية:</p>
<p><em>packages/shared/tsconfig.json</em></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;extends&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../tsconfig.base.json&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;composite&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;declaration&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;outDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;rootDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./src&quot;</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;include&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;src&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>ويشير <code>packages/ui/tsconfig.json</code> إلى <code>@pulse/shared</code>:</p>
<p><em>packages/ui/tsconfig.json</em></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;extends&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../tsconfig.base.json&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;composite&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;declaration&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;outDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;rootDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./src&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;include&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;src&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;references&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../shared&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p><em>ملاحظة:</em> يعلن <strong>dependency (الاعتماد)</strong> على <code>@pulse/shared</code> على مستوى TypeScript.</p>
<p>ويشير <code>packages/analytics/tsconfig.json</code> إلى <code>@pulse/ui</code> و<code>@pulse/shared</code>:</p>
<p><em>packages/analytics/tsconfig.json</em></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;extends&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../tsconfig.base.json&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;composite&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;declaration&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;outDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;rootDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./src&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;include&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;src&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;references&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../ui&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../shared&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p><em>ملاحظة:</em> حاكِ الاعتمادات من <code>package.json</code> كي يبني tsc بالترتيب الصحيح.</p>
<p>ويحصل <code>packages/users/tsconfig.json</code> على المراجع نفسها التي في analytics:</p>
<p><em>packages/users/tsconfig.json</em></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;extends&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../tsconfig.base.json&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;composite&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;declaration&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;outDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;rootDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./src&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;include&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;src&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;references&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../ui&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../shared&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p><em>ملاحظة:</em> المراجع نفسها التي في analytics — فكلا حزمتَي الميزة تعتمدان على ui وshared.</p>
<p>ويشير <code>apps/dashboard/tsconfig.json</code> إلى كل packages:</p>
<p><em>apps/dashboard/tsconfig.json</em></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;extends&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../tsconfig.base.json&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;compilerOptions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;composite&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;declaration&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;outDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./dist&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;rootDir&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;./src&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;include&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;src&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;references&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../packages/analytics&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../packages/users&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../packages/ui&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;../../packages/shared&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<blockquote>
<p><strong>يجب أن تطابق المراجع رسم اعتماداتك الفعلي</strong></p>
<p>إن كان <code>packages/analytics/package.json</code> يدرج <code>@pulse/ui</code> كاعتماد، فيجب أن يضم <code>packages/analytics/tsconfig.json</code> المدخل <code>{ &quot;path&quot;: &quot;../ui&quot; }</code> في مراجعه. وأي عدم تطابق يعني أن TypeScript إما يفوّت اعتمادًا (ما يؤدي إلى معلومات أنواع قديمة) وإما يعلن اعتمادًا غير موجود (ما يؤدي إلى إعادة فحص غير ضرورية). ومصفوفة المراجع هي المرآة على مستوى TypeScript لاعتمادات <code>package.json</code> لديك.</p>
</blockquote>
<h2 id="create-a-root-build-configuration-أنشئ-تهيئة-بناء-جذرية"><bdi>Create a root build configuration </bdi>(أنشئ تهيئة بناء جذرية)</h2>
<p>أنشئ أو حدّث <code>tsconfig.json</code> في جذر المستودع كي يعرف <code>tsc --build</code> بكل المشاريع:</p>
<p><em>tsconfig.json</em></p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;files&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;references&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;packages/shared&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;packages/ui&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;packages/analytics&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;packages/users&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;apps/dashboard&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p><em>ملاحظة:</em> لا ملفات تُصرَّف هنا — إنها مجرد نقطة دخول لـ<code>tsc --build</code>.</p>
<blockquote>
<p><strong><code>&quot;files&quot;: []</code> مقصودة</strong></p>
<p>لا يصرّف <code>tsconfig.json</code> الجذري أي ملفات بنفسه — إنه يعمل كنقطة دخول فقط تخبر <code>tsc --build</code> أي المشاريع موجودة. و<code>files: []</code> يمنع TypeScript من محاولة تصريف أي شيء في المجلد الجذري. وملف <code>tsconfig.json</code> الخاص بكل مشروع (بنمط <code>include</code> فيه) هو ما يحدّد ما يُصرَّف.</p>
</blockquote>
<h2 id="run-tsc-build-شغل-tsc-build"><bdi>Run <code>tsc --build</code> </bdi>(شغّل <code>tsc --build</code>)</h2>
<p>شغّل بناء TypeScript من الجذر:</p>
<pre><code class="language-bash">npx tsc --build
</code></pre>
<p>يعالج TypeScript كل مشروع بترتيب الاعتمادات: <code>@pulse/shared</code> أولًا (بلا اعتمادات)، ثم <code>@pulse/ui</code>، ثم <code>@pulse/analytics</code> و<code>@pulse/users</code> (ويمكن أن يعملا بالتوازي لأن إحداهما لا تعتمد على الأخرى)، ثم <code>apps/dashboard</code> أخيرًا.</p>
<p>وتحقّق من ملفات <code>.tsbuildinfo</code>:</p>
<pre><code class="language-bash"><span class="hljs-built_in">ls</span> packages/shared/*.tsbuildinfo
<span class="hljs-built_in">ls</span> packages/ui/*.tsbuildinfo
<span class="hljs-built_in">ls</span> packages/analytics/*.tsbuildinfo
</code></pre>
<p>صار لكل حزمة الآن ملف <code>.tsbuildinfo</code> يسجّل حالة التصريف.</p>
<p>شغّل <code>tsc --build</code> مجددًا:</p>
<pre><code class="language-bash">npx tsc --build
</code></pre>
<p>وينبغي أن تكون التشغيلة الثانية أسرع بشكل ملحوظ. فيقرأ TypeScript كل ملف <code>.tsbuildinfo</code>، ويقارنه بالمصدر الحالي، ويتخطى المشاريع التي لم يتغيّر فيها شيء.</p>
<h3 id="checkpoint-نقطة-تحقق-1"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<p>يكتمل <code>tsc --build</code> بنجاح. ولكل حزمة ملف <code>.tsbuildinfo</code>. والتشغيلة الثانية أسرع لأن TypeScript يستخدم حالة تزايدية.</p>
<p><img src="/arabic-cs-library/images/kinney/60b0ceca38528002.webp" alt="أول تشغيل لـ يعالج كل المشاريع"></p>
<p><img src="/arabic-cs-library/images/kinney/cfdc7dab2b7f9f11.webp" alt="تشغيلات لاحقة لـ بفحص تزايدي"></p>
<h2 id="test-incremental-rechecking-اختبر-إعادة-الفحص-التزايدي"><bdi>Test incremental rechecking </bdi>(اختبر إعادة الفحص التزايدي)</h2>
<p>عندما تغيّر نوعًا في <code>@pulse/shared</code>، تنتشر السلسلة عبر رسم المراجع. ولا يُعاد فحص إلا packages التي لها مسار اعتماد إلى package المتغيرة — وكل ما عداها يُتخطّى.</p>
<pre><code>flowchart TD
    Change[&quot;Change User interface\\nin @pulse/shared&quot;]
    Shared[&quot;@pulse/shared\\n.d.ts output changes&quot;]
    UI[&quot;@pulse/ui\\nreads shared .d.ts&quot;]
    Analytics[&quot;@pulse/analytics\\nreads shared + ui .d.ts&quot;]
    Users[&quot;@pulse/users\\nreads shared + ui .d.ts&quot;]
    Dashboard[&quot;apps/dashboard\\nreads all .d.ts&quot;]

    Change --&gt; Shared
    Shared --&gt;|&quot;.d.ts changed&quot;| UI
    Shared --&gt;|&quot;.d.ts changed&quot;| Analytics
    Shared --&gt;|&quot;.d.ts changed&quot;| Users
    UI --&gt; Dashboard
    Analytics --&gt; Dashboard
</code></pre>
<p>افتح <code>packages/shared/src/types.ts</code> وأضف حقلًا جديدًا إلى واجهة <code>User</code>:</p>
<p><em>packages/shared/src/types.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">interface</span> <span class="hljs-title class_">User</span> {
  <span class="hljs-attr">id</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">name</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">email</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">role</span>: <span class="hljs-string">&#x27;admin&#x27;</span> | <span class="hljs-string">&#x27;member&#x27;</span> | <span class="hljs-string">&#x27;viewer&#x27;</span>;
  <span class="hljs-attr">avatar</span>?: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">createdAt</span>: <span class="hljs-built_in">string</span>;
  <span class="hljs-attr">department</span>?: <span class="hljs-built_in">string</span>;
}
</code></pre>
<p><em>ملاحظة:</em> إضافة حقل مُصدَّر جديد تغيّر مخرَج .d.ts وتُطلق إعادة فحص للحزم الأسفل.</p>
<p>شغّل <code>tsc --build</code> وراقب المخرَج:</p>
<pre><code class="language-bash">npx tsc --build --verbose
</code></pre>
<p>يعرض علم <code>--verbose</code> أي المشاريع تُفحص وأيها يُتخطّى. وينبغي أن ترى:</p>
<ul>
<li><code>@pulse/shared</code> — أُعيد فحصها (تغيّر المصدر)</li>
<li><code>@pulse/ui</code> — أُعيد فحصها (تعتمد على <code>@pulse/shared</code>، التي تغيّرت تعريفاتها)</li>
<li><code>@pulse/analytics</code> — أُعيد فحصها (السبب نفسه)</li>
<li><code>@pulse/users</code> — أُعيد فحصها (السبب نفسه)</li>
<li><code>@pulse/dashboard</code> — أُعيد فحصها (تعتمد على كل شيء)</li>
</ul>
<blockquote>
<p><strong>لماذا يُعاد فحص كل شيء عندما تغيّر نوعًا مشتركًا</strong></p>
<p>واجهة <code>User</code> مُصدَّرة من <code>@pulse/shared</code>، ما يعني أن ملف <code>.d.ts</code> المولَّد يتغيّر. وكل مشروع يشير إلى <code>@pulse/shared</code> يقرأ هذه التعريفات، فتتغيّر تجزئة مدخلاته أيضًا. وهذا صحيح — فتغيير نوع في شيفرة مشتركة قد يُدخل أخطاءً في أي مكان. لكن إن غيّرت تفصيلًا تنفيذيًا <em>غير مُصدَّر</em> في <code>@pulse/shared</code> (مثل دالة مساعدة خاصة)، فلا تتغيّر التعريفات، وتتخطى المشاريع الأسفل إعادة الفحص تمامًا.</p>
</blockquote>
<p>والآن أجرِ تغييرًا لا يؤثر في الواجهة البرمجية العامة. افتح <code>packages/ui/src/button.tsx</code> وأضف تعليقًا:</p>
<pre><code class="language-typescript"><span class="hljs-comment">// Internal styling update</span>
</code></pre>
<p>شغّل <code>tsc --build --verbose</code> مجددًا. هذه المرة، ينبغي أن يُعاد فحص <code>@pulse/ui</code> والمعتمَدات عليها فقط. أما <code>@pulse/shared</code> فتُتخطّى لأنها لم تتغيّر.</p>
<p>أعِد التغييرين عند الانتهاء.</p>
<h3 id="checkpoint-نقطة-تحقق-2"><bdi>Checkpoint </bdi>(نقطة تحقّق)</h3>
<p>تغيير نوع في <code>@pulse/shared</code> يدفع كل packages الأسفل إلى إعادة الفحص. وتغيير ملف داخلي في <code>@pulse/ui</code> يعيد فحص <code>@pulse/ui</code> والمعتمَدات عليها فقط، لا <code>@pulse/shared</code>. فالفحص التزايدي يعمل.</p>
<h2 id="solution-الحل"><bdi>Solution </bdi>(الحل)</h2>
<p>إن احتجت إلى اللحاق بالركب، فالحالة المكتملة لهذا التمرين متاحة في فرع <code>06-linting-start</code>:</p>
<pre><code class="language-bash">git checkout 06-linting-start
pnpm install
</code></pre>
<h2 id="stretch-goals-أهداف-إضافية"><bdi>Stretch goals </bdi>(أهداف إضافية)</h2>
<ul>
<li><strong>قِس التسريع:</strong> أضف 10 واجهات أخرى إلى <code>@pulse/shared/src/types.ts</code>، وشغّل <code>tsc --build</code> لملء المخزن المؤقت، ثم غيّر واجهة واحدة وشغّل <code>tsc --build --verbose</code> مجددًا. فمع مزيد من المشاريع والأنواع، يصير التسريع التزايدي أكثر وضوحًا.</li>
<li><strong><code>declarationMap</code>:</strong> أضف <code>&quot;declarationMap&quot;: true</code> إلى <code>compilerOptions</code>. يولّد هذا ملفات <code>.d.ts.map</code> تتيح لمحرّرك «الانتقال إلى التعريف» على نوع من <code>@pulse/shared</code> والقفز إلى مصدر <code>.ts</code> الفعلي، لا إلى مخرَج <code>.d.ts</code>.</li>
<li><strong>أسماء المسارات البديلة:</strong> هيّئ أسماء مسارات بديلة في <code>tsconfig.base.json</code> كي يُحلّ <code>@pulse/shared</code> بنظافة دون مسارات نسبية. وتحقّق من أن كلا الأمرين <code>tsc --build</code> وVite يحلّان الأسماء البديلة بشكل صحيح.</li>
</ul>
<h2 id="whats-next-ما-التالي"><bdi>What's next </bdi>(ما التالي)</h2>
<p>يفحص TypeScript الآن تزايديًا عبر حدود packages. لكن لا شيء يمنع code من خرق تلك الحدود — فما زال بوسعك استيراد ملفات داخلية من حزمة أخرى، ولا يوجد فرض لرسم الاعتمادات على مستوى lint. وفي التمرين التالي، ستهيّئ <code>eslint-plugin-boundaries</code> لالتقاط المخالفات المعمارية قبل وصولها إلى مراجعة code.</p>
`,e={book:s,chapter:n,chapterTitle:a,slug:t,title:p,headings:c,html:o};export{s as book,n as chapter,a as chapterTitle,e as default,c as headings,o as html,t as slug,p as title};
