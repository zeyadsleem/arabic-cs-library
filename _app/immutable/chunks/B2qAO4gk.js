const e="kinney",t="self-testing-ai-agents",o="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="lab-add-post-deploy-smoke-checks-to-shelf",s="مختبر",l=[{depth:2,id:"the-task-المهمة",text:"The task (المهمة)"},{depth:2,id:"what-you-can-verify-locally-ما-يمكنك-التحقق-منه-محليا",text:"What you can verify locally (ما يمكنك التحقق منه محليًا)"},{depth:2,id:"what-stays-manual-or-external-ما-يبقى-يدويا-أو-خارجيا",text:"What stays manual or external (ما يبقى يدويًا أو خارجيًا)"},{depth:2,id:"step-1-check-the-smoke-spec-for-the-deployed-url-الخطوة-1-افحص-مواصفة-الدخان-الخاصة-بعنوان-url-المنشور",text:"Step 1: check the smoke spec for the deployed URL (الخطوة 1: افحص مواصفة الدخان الخاصة بعنوان URL المنشور)"},{depth:2,id:"step-2-check-the-named-smoke-test-command-الخطوة-2-افحص-أمر-اختبار-الدخان-المسمى",text:"Step 2: check the named smoke-test command (الخطوة 2: افحص أمر اختبار الدخان المسمّى)"},{depth:2,id:"step-3-check-the-rollback-guide-الخطوة-3-افحص-دليل-التراجع",text:"Step 3: check the rollback guide (الخطوة 3: افحص دليل التراجع)"},{depth:2,id:"step-4-check-the-workflow-wiring-الخطوة-4-افحص-وصل-سير-العمل",text:"Step 4: check the workflow wiring (الخطوة 4: افحص وصل سير العمل)"},{depth:2,id:"step-5-verify-the-failure-path-الخطوة-5-تحقق-من-مسار-الفشل",text:"Step 5: verify the failure path (الخطوة 5: تحقّق من مسار الفشل)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"troubleshooting-استكشاف-الأخطاء",text:"Troubleshooting (استكشاف الأخطاء)"},{depth:2,id:"extra-goals-أهداف-إضافية",text:"Extra goals (أهداف إضافية)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],i=`<p>هذا المختبر هو الجزء من الورشة الذي يتوقّف فيه «CI الأخضر» عن كونه خط النهاية.</p>
<p>ستضيف فحص الدخان الصغير بعد النشر الذي كان Shelf يشحنه، وتُثبت أنك تفهم كل جزء متحرك منه محليًا، ثم تسمّي الفجوة المستضافة بصدق إن لم يكن لديك هدف نشر حقيقي بعد.</p>
<blockquote>
<p><strong>متطلب مسبق</strong></p>
<p>أكمل <a href="https://stevekinney.com/courses/self-testing-ai-agents/post-merge-and-post-deploy-validation">التحقّق بعد الدمج وبعد النشر</a> أولًا. ويفترض هذا المختبر أيضًا أن سير عمل CI من <a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-write-the-ci-workflow-from-scratch">مختبر: اكتب سير عمل CI من الصفر</a> موجود، أو مرسوم على الأقل.</p>
</blockquote>
<blockquote>
<p><strong>في البادئ الحالي</strong></p>
<p>لم يبقَ Shelf يشحن إلا <code>playwright.config.ts</code> الرئيسي وحلقة <code>npm run test</code> الدنيا. وهذا المختبر هو حيث تضيف <code>tests/smoke/post-deploy.spec.ts</code>، وسكربت <code>test:smoke</code>، و<code>docs/post-deploy-playbook.md</code>، وشكل سير عمل النشر.</p>
</blockquote>
<h2 id="the-task-المهمة"><bdi>The task </bdi>(المهمة)</h2>
<p>أنشئ اختبار الدخان، والسكربت، ودليل التشغيل، وسير العمل. واحرص على أن تستطيع تفسير سبب وجود كل واحد منها، ثم شغّل البديل المحلي لتعرف ما يُفترض أن يُثبته الإصدار المستضاف.</p>
<h2 id="what-you-can-verify-locally-ما-يمكنك-التحقق-منه-محليا"><bdi>What you can verify locally </bdi>(ما يمكنك التحقق منه محليًا)</h2>
<p>يمكنك إنجاز الجولة الأولى كلها محليًا: أنشئ <code>tests/smoke/post-deploy.spec.ts</code>، وأضف <code>npm run test:smoke</code>، واكتب <code>docs/post-deploy-playbook.md</code>، وارسم <code>.github/workflows/deploy.yml</code>. وإن لم يكن لديك هدف مستضاف، فاستخدم بديلًا محليًا للمعاينة واحرص على أن مواصفة الدخان ما زالت تفشل بصوت عالٍ عندما تكسرها عمدًا.</p>
<h2 id="what-stays-manual-or-external-ما-يبقى-يدويا-أو-خارجيا"><bdi>What stays manual or external </bdi>(ما يبقى يدويًا أو خارجيًا)</h2>
<p>لا تبدأ حلقة ما بعد النشر الحقيقية إلا حين توجد معاينة موصولة أو عنوان URL يشبه الإنتاج. فالتقاط عنوان URL المنشور من المستضيف، وتشغيل مهمة الدخان مقابل ذلك العنوان، ومعاملة الفشل كإشارة حقيقية لإيقاف الشحن — كلها شؤون استضافة. وإن لم تكن تلك البيئة موجودة بعد، فوثّق الفجوة بدلًا من التظاهر بأن المعاينة المحلية هي الحلقة الكاملة.</p>
<h2 id="step-1-check-the-smoke-spec-for-the-deployed-url-الخطوة-1-افحص-مواصفة-الدخان-الخاصة-بعنوان-url-المنشور"><bdi>Step 1: check the smoke spec for the deployed URL </bdi>(الخطوة 1: افحص مواصفة الدخان الخاصة بعنوان URL المنشور)</h2>
<p>أنشئ <code>tests/smoke/post-deploy.spec.ts</code> في مستودع Shelf.</p>
<p>أبقِها صغيرة. ينبغي للاختبار ألا يُثبت إلا أهم مسار:</p>
<ul>
<li>أن عنوان URL يُحمَّل</li>
<li>أن المسار الرئيسي يُصيَّر</li>
<li>أن عنصر واجهة حرجًا واحدًا موجود</li>
</ul>
<p>وإن كانت المصادقة مطلوبة، فأعد استخدام حالة التخزين أو تمهيد تسجيل الدخول الموجود. لا تبنِ قصة مصادقة ثانية لهذا المختبر فقط.</p>
<p>وينبغي أن تقرأ المواصفة من متغيّر بيئة مثل <code>SMOKE_BASE_URL</code> كي يعمل الاختبار نفسه مقابل معاينة أو بيئة اختبار تمهيدي أو الإنتاج.</p>
<p>يعرض الدرس شكل المواصفة الدقيق في قسم <strong>كيف تبدو مواصفة الدخان فعلًا</strong> من <a href="https://stevekinney.com/courses/self-testing-ai-agents/post-merge-and-post-deploy-validation">التحقّق بعد الدمج وبعد النشر</a>. قارن ملفك بذلك الهيكل ذي التحقّقين واحرص على أن تستطيع الدفاع عن سبب بقائه بهذا الصغر.</p>
<h2 id="step-2-check-the-named-smoke-test-command-الخطوة-2-افحص-أمر-اختبار-الدخان-المسمى"><bdi>Step 2: check the named smoke-test command </bdi>(الخطوة 2: افحص أمر اختبار الدخان المسمّى)</h2>
<p>افتح <code>package.json</code> واعثر على أمر اختبار الدخان:</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;scripts&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;test:smoke&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;playwright test tests/smoke/post-deploy.spec.ts&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>ينبغي لسير العمل أن يضبط <code>SMOKE_BASE_URL</code>. وينبغي لأمر الاختبار أن يبقى مملًّا.</p>
<blockquote>
<p><strong>السكربت بالصيغة العادية يرث كتلة <code>webServer</code> الرئيسية</strong></p>
<p>تستخدم هذه الصيغة الأقصر <code>playwright.config.ts</code> الرئيسي ضمنًا، ما يعني أن Playwright سيحاول مع ذلك تشغيل <code>npm run build &amp;&amp; npm run preview</code> قبل الوصول إلى هدفك. وهذا ليس ما تريده تقريبًا أبدًا حين يشير <code>SMOKE_BASE_URL</code> إلى عنوان URL منشور حقيقي — إذ ينتهي تشغيل الدخان إلى إقلاع معاينة محلية لا يحتاجها. فإن كنت توجّه هذا إلى أي شيء غير <code>127.0.0.1:4173</code>، ففضّل صيغة الإعداد المنفصل المعروضة في الملاحظة أدناه.</p>
</blockquote>
<blockquote>
<p><strong>أحد الأشكال النهائية الجيدة يستخدم إعدادًا منفصلًا</strong></p>
<p>من الصيغ النهائية الشائعة لهذا السكربت <code>&quot;test:smoke&quot;: &quot;playwright test --config=playwright.smoke.config.ts&quot;</code> — أي إعداد Playwright منفصل مقصور على مجموعة الدخان. ووُجد هذا الانفصال كي لا يرث تشغيل الدخان كتلة <code>webServer</code> المحلية في الإعداد الرئيسي، ولا أي مشاريع موثَّقة أو خاصة بمتصفح أضفتها لاحقًا. والشكلان يعملان. فأنشئ نسخة الإعداد المنفصل إن أردت عزل حلقة الدخان عن حلقة التطوير المحلية عزلًا كاملًا.</p>
</blockquote>
<h2 id="step-3-check-the-rollback-guide-الخطوة-3-افحص-دليل-التراجع"><bdi>Step 3: check the rollback guide </bdi>(الخطوة 3: افحص دليل التراجع)</h2>
<p>أنشئ <code>docs/post-deploy-playbook.md</code>.</p>
<p>وثّق فيه:</p>
<ul>
<li>أي عنوان URL يستهدفه اختبار الدخان</li>
<li>ما يُحتسب فشلًا يوقف الشحن</li>
<li>من أو ما الذي يتراجع عن النشر</li>
<li>أي إشارات صحة تراقبها في الدقائق الأولى بعد النشر</li>
</ul>
<p>هذا الملف موجود كي يستطيع الوكيل تقديم توصية حاسمة بدلًا من سرد مشكلة بشكل مبهم.</p>
<h2 id="step-4-check-the-workflow-wiring-الخطوة-4-افحص-وصل-سير-العمل"><bdi>Step 4: check the workflow wiring </bdi>(الخطوة 4: افحص وصل سير العمل)</h2>
<p>أنشئ <code>.github/workflows/deploy.yml</code>. وفي قسم <strong>سير عمل النشر الذي يشغّل فحص الدخان بعد النشر</strong> من الدرس الشكل نفسه ذو المهمتين (النشر + الدخان). احرص على أن تستطيع الإشارة إلى الخطوة التي تلتقط عنوان URL والخطوة التي تستهلكه.</p>
<p>والشكل الأدنى:</p>
<ul>
<li>يُشتغَل عند <code>push</code> إلى <code>main</code> أو عند <code>workflow_dispatch</code></li>
<li>ينشر إلى هدف المعاينة أو بيئة الاختبار التمهيدي أو معاينة الإنتاج</li>
<li>يلتقط عنوان URL المنشور</li>
<li>يشغّل <code>npm run test:smoke</code> مع ضبط <code>SMOKE_BASE_URL</code> على ذلك العنوان</li>
<li>يرفع تقرير Playwright عند الفشل</li>
</ul>
<p>وإن <strong>لم</strong> يكن لديك هدف مستضاف حقيقي بعد، فاستخدم بديلًا محليًا للبناء والمعاينة، وشغّل اختبار الدخان مقابل <code>http://127.0.0.1:4173</code>، ووثّق الفجوة المستضافة بصدق في <code>docs/post-deploy-playbook.md</code>.</p>
<p>فذلك ما زال يعلّمك الحلقة.</p>
<h2 id="step-5-verify-the-failure-path-الخطوة-5-تحقق-من-مسار-الفشل"><bdi>Step 5: verify the failure path </bdi>(الخطوة 5: تحقّق من مسار الفشل)</h2>
<p>اكسر اختبار الدخان عمدًا مرة واحدة.</p>
<p>أمثلة:</p>
<ul>
<li>تحقّق من عنوان خاطئ</li>
<li>وجّه <code>SMOKE_BASE_URL</code> إلى مسار خاطئ</li>
<li>احذف العنصر المتوقع مؤقتًا</li>
</ul>
<p>ثم أكّد أن سير العمل أو تشغيل المعاينة المحلية:</p>
<ul>
<li>يفشل بصوت عالٍ</li>
<li>يكتب أثرًا للتقرير</li>
<li>يعطيك أدلة كافية لتوصية بالتراجع أو بإيقاف الشحن</li>
</ul>
<p>فإن كان مسار الفشل رخوًا، فالحلقة لم تكتمل.</p>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<ul>
<li><code>tests/smoke/post-deploy.spec.ts</code> موجود</li>
<li>يقرأ اختبار الدخان عنوان URL الأساسي المنشور من <code>SMOKE_BASE_URL</code> أو متغيّر بيئة مكافئ</li>
<li><code>package.json</code> يعرض أمر اختبار دخان مسمّى</li>
<li><code>docs/post-deploy-playbook.md</code> موجود ويتضمن محفّزات التراجع</li>
<li><code>.github/workflows/deploy.yml</code> موجود، أو سير عمل النشر الحالي يشغّل اختبار الدخان بعد النشر</li>
<li>عند الفشل، يرفع سير العمل تقرير Playwright أو أثرًا مكافئًا</li>
<li>هدف النشر الأخضر الحالي أو هدف المعاينة ينجح في اختبار الدخان</li>
<li>الفشل المتعمّد يُنتج تشغيلًا أحمر وأثر فشل مقروءًا</li>
</ul>
<h2 id="troubleshooting-استكشاف-الأخطاء"><bdi>Troubleshooting </bdi>(استكشاف الأخطاء)</h2>
<ul>
<li>إن عمل اختبار الدخان محليًا ولم يعمل على عنوان URL المنشور، فافترض انحراف البيئة أولًا: الكوكيز، والاستدعاءات الراجعة، وعنوان URL الأساسي، والأسرار، ومتغيّرات وقت البناء هي المشتبه بهم المعتادون.</li>
<li>إن لم يكن لديك هدف مستضاف بعد، فتوقّف عند نسخة البناء مع المعاينة ووثّق الفجوة صراحةً. لا تدّعِ أن لديك حلقة ما بعد نشر وأنت تملك تجربة فكرية فقط.</li>
<li>إن كان فحص الدخان منتفخًا، فقلّمه. ينبغي أن يشعر اختبار الدخان بعد النشر بأنه سلك تعثّر، لا مجموعة انحدار كاملة ثانية.</li>
</ul>
<h2 id="extra-goals-أهداف-إضافية"><bdi>Extra goals </bdi>(أهداف إضافية)</h2>
<ul>
<li>أضف خطوة ملخّص في سير العمل تطبع عنوان URL المنشور وحالة اختبار الدخان.</li>
<li>ارفع ملفّ أدلة الفشل إلى جانب تقرير Playwright.</li>
<li>أضف بوابة موافقة يدوية على بيئة النشر قبل الإطلاق إلى الإنتاج.</li>
</ul>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>ينبغي أن يكون اختبار الدخان بعد النشر صغيرًا بما يكفي ليثق به، وسريعًا بما يكفي ليعمل في كل مرة، وحادًا بما يكفي ليخبرك متى يجب أن يتوقّف الإطلاق.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/add-post-deploy-smoke-checks-to-shelf-solution">الحل</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/post-merge-and-post-deploy-validation">التحقّق بعد الدمج وبعد النشر</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/ci-as-the-loop-of-last-resort">CI كحلقة الملاذ الأخير</a></li>
</ul>
`,p={book:e,chapter:t,chapterTitle:o,slug:n,title:s,headings:l,html:i};export{e as book,t as chapter,o as chapterTitle,p as default,l as headings,i as html,n as slug,s as title};
