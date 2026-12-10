const e="kinney",t="self-testing-ai-agents",s="وكلاء ذكاء اصطناعي يختبرون أنفسهم",o="lab-refactor-shelf-fixtures",n="مختبر: إعادة هيكلة تجهيزات Shelf",a=[{depth:2,id:"the-starting-point-نقطة-البداية",text:"The starting point (نقطة البداية)"},{depth:2,id:"your-task-مهمتك",text:"Your task (مهمتك)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"suggested-attack-order-ترتيب-الهجوم-المقترح",text:"Suggested attack order (ترتيب الهجوم المقترح)"},{depth:2,id:"extra-goals-أهداف-إضافية",text:"Extra goals (أهداف إضافية)"},{depth:2,id:"what-a-good-refactor-leaves-behind-ما-تتركه-إعادة-الهيكلة-الجيدة",text:"What a good refactor leaves behind (ما تتركه إعادة الهيكلة الجيدة)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],c=`<p>أعطاك درس التجهيزات القواعد. وهذا المختبر يجعلك تطبّقها على شيفرة حقيقية. يشحن بادئ Shelf نقطة بداية مُودَعة في <code>tests/labs/fixtures/fixtures.ts</code> — ملف تجهيزات يصبح قابلًا للتشغيل بمجرد أن تكون مختبرات المصادقة والزرع السابقة في مكانها، ثم يُظهر كل عيب أشار إليه الدرس.</p>
<p>المختبر ليس عن جعل المواصفة تنجح. فهي تنجح بالفعل. المختبر عن جعل ملف التجهيزات يطابق الانضباط الذي علّمه الدرس.</p>
<blockquote>
<p><strong>العزل</strong></p>
<p>يعيش المختبر تحت <code>tests/labs/fixtures/</code>، وملف <code>playwright.config.ts</code> الجذري في البادئ الحالي يتجاهل ذلك الفرع عمدًا حتى يبقى <code>npm run test</code> أخضر افتراضيًا. أنشئ ملف إعداد محليًا مؤقتًا لتشغيل هذا المختبر، أو استخدم بديلًا ضيقًا مكافئًا، حتى تبقى مجموعة اختبارات الإنتاج خضراء أثناء إعادة هيكلة شريحة المختبر.</p>
</blockquote>
<blockquote>
<p><strong>لماذا جاء هذا المختبر متأخرًا في التسلسل</strong></p>
<p>ملف التجهيزات المُودَع في المختبر يستدعي <code>resetShelfContent()</code> من <code>tests/helpers/seed.ts</code>. وتُبنى تلك الأداة المساعدة في <a href="https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation">الحالة الحتمية وعزل الاختبارات</a>. وحين تصل إلى هذا المختبر في ترتيب الدورة الطبيعي، يفترض أن تكون موجودة بالفعل. فإن كنت قد تقدّمت بالترتيب، فابنِ تلك الأداة أولًا أو تعامل مع هذا المختبر كإعادة هيكلة تدريبية إلى أن تصبح جاهزة.</p>
</blockquote>
<blockquote>
<p><strong>متطلب المصادقة</strong></p>
<p>يفترض هذا المختبر أيضًا أنك بنيت بالفعل إعداد Playwright الموثَّق الذي تستخدمه لصفحات Shelf المحمية في وقت سابق من الدورة. والتجهيزة الابتدائية <code>authedPage</code> مكرّرة عمدًا مقابل ذلك الإعداد. وجزء من <strong>refactor (إعادة الهيكلة)</strong> هو إدراك هذا التكرار وحذفه.</p>
</blockquote>
<h2 id="the-starting-point-نقطة-البداية"><bdi>The starting point </bdi>(نقطة البداية)</h2>
<p>افتح <code>tests/labs/fixtures/fixtures.ts</code> في بادئ Shelf. يعرّف الملف خمس تجهيزات:</p>
<ul>
<li><code>setupUser</code></li>
<li><code>setupEmptyShelf</code></li>
<li><code>setupShelfWithBooks</code></li>
<li><code>authedPage</code></li>
<li><code>loggedOutPage</code></li>
</ul>
<p>في كل واحدة منها عيب واحد على الأقل من العيوب التي فهرسها الدرس. عُدّها. أنا أعدّ سبعة. جرّب أن تجد المزيد.</p>
<ul>
<li>أسماء تجهيزات تصف <em>ما تفعله التجهيزة</em> بدلًا من <em>ما توفّره</em> (<code>setupUser</code> بدلًا من <code>seededReader</code>).</li>
<li>تجهيزات تغيّر حالة الخادم بلا نصف تفكيك.</li>
<li>تجهيزة (<code>setupShelfWithBooks</code>) تكرّر ما يفعله <code>resetShelfContent</code> أصلًا — أداة مساعدة ترتدي زي تجهيزة.</li>
<li>تجهيزة (<code>setupUser</code>) هي ثابت من سطر واحد يتظاهر بأنه بنية تحتية.</li>
<li>تجهيزة (<code>authedPage</code>) تنتقل فقط إلى <code>/shelf</code> وتتحقق من مسار، وهذا سطر شيفرة لا تجهيزة.</li>
<li>صفر تعليقات تبرّر النطاق في أي مكان.</li>
<li>تجهيزة <code>loggedOutPage</code> تفتح سياق متصفح جديدًا لكنها تصارع حالة المتصفح الموثَّقة الافتراضية التي أعددتها بالفعل لتشغيل المختبر — عسيرة التركيب، وتُستخدم في اختبار واحد فقط.</li>
</ul>
<h2 id="your-task-مهمتك"><bdi>Your task </bdi>(مهمتك)</h2>
<p>أعد هيكلة <code>fixtures.ts</code> دون كسر <code>fixtures-lab.spec.ts</code>. يجوز لك (بل ينبغي لك) تعديل ملف المواصفة ليطابق أسماء تجهيزاتك الجديدة وأشكالها — فتغيير ما <em>يطلبه</em> كل اختبار جزء من refactor. لكن <strong>لا</strong> تغيّر ما <em>يتحقق منه</em> كل اختبار. وانضباط إبقاء التحققات مستقرة هو ما يُبقي التمرين عن تصميم التجهيزات لا عن إعادة كتابة الاختبارات.</p>
<p>وحين تنتهي، قارن نسختك بـ<a href="https://stevekinney.com/courses/self-testing-ai-agents/refactor-shelf-fixtures-solution">شرح الحل</a>. لن تتطابق النسختان حرفًا بحرف، ولا بأس في ذلك. الذي ينبغي أن يتطابق هو الروح:</p>
<ul>
<li>الأسماء تصف ما توفّره كل تجهيزة.</li>
<li>كل تجهيزة تغيّر الحالة لها نصف تفكيك مسبوق بـ<code>await</code>.</li>
<li>اختيارات النطاق مبرَّرة في تعليق من سطر واحد.</li>
<li>تجهيزة واحدة على الأقل أُنزلت رتبةً إلى دالة مساعدة عادية.</li>
<li>أي تجهيزة لا تزال موجودة تستحق بقاءها عبر أكثر من اختبار واحد.</li>
</ul>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<p>نفّذ ما يلي من جذر مستودع Shelf:</p>
<p>شغّل شريحة المختبر بالأمر الضيق الذي اخترته للعزل. ومن الأشكال القابلة للعمل اليوم ملف إعداد مؤقت مع علم اشتراك المختبر:</p>
<pre><code class="language-typescript"><span class="hljs-comment">// playwright.lab.local.config.ts</span>
<span class="hljs-keyword">import</span> { defineConfig } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;
<span class="hljs-keyword">import</span> baseConfig <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./playwright.config&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">defineConfig</span>({
  ...baseConfig,
  <span class="hljs-attr">testIgnore</span>: [<span class="hljs-string">&#x27;**/labs/broken-traces/**&#x27;</span>],
});
</code></pre>
<pre><code class="language-bash">PLAYWRIGHT_INCLUDE_LABS=1 npx playwright <span class="hljs-built_in">test</span> --config=playwright.lab.local.config.ts tests/labs/fixtures/fixtures-lab.spec.ts
</code></pre>
<p>لا تُودِع ملف الإعداد المؤقت ذاك. فهو موجود فقط ليتمكّن فرع المختبر المتجاهَل هذا من العمل مع البادئ ذي الإعداد الواحد.</p>
<p>وسكربت مخصّص لا بأس به أيضًا إن أضفته أثناء المختبر. ويجب أن يبقى ناجحًا بلا شوائب بعد إعادة هيكلتك. فإن لم يكن، فأنت من كسر عقد المواصفة، لا تصميم التجهيزات.</p>
<p>ثم، بالنظر إلى الملف:</p>
<ul>
<li>كل تجهيزة في <code>fixtures.ts</code> بعد refactor لها تعليق من سطر واحد يسمّي اختيار النطاق وسببه.</li>
<li>كل تجهيزة تغيّر الحالة (تزرع، أو تعيد الضبط، أو تسجّل الدخول) لها نصف تفكيك بعد <code>await use(...)</code>، ونصف التفكيك هذا مسبوق بـ<code>await</code>.</li>
<li>تجهيزة واحدة على الأقل من الخمس الأصلية نُقلت خارج ملف التجهيزات إلى دالة مساعدة عادية، والمواصفة الآن تستدعي الأداة المساعدة مباشرةً بدل أن تطلبها كتجهيزة.</li>
<li>لا توجد تجهيزة مسمّاة بفعل إعداد — لا <code>setupUser</code>، ولا <code>doLogin</code>، ولا <code>initializeShelf</code>. أعد تسمية أي شيء يشبه ذلك.</li>
<li>أمر الاختبار الخاص بالمختبر فقط يعمل عشر مرات متتالية دون فشل واحد، وإن انقطع في أي تكرار من التكرارات العشرة فالتقلّب ما زال كامنًا في ملفك ولم تعالجه بعد، فلا تُودِع الملف قبل أن يمرّ الأمر عشر مرات متتابعة بلا إخفاق: <code><span class="line"><span style="color:#C792EA;font-style:italic">for</span><span style="color:#C5E478"> i</span><span style="color:#C792EA;font-style:italic"> in</span><span style="color:#D6DEEB"> {</span><span style="color:#82AAFF;font-style:italic">1..10}</span><span style="color:#D6DEEB">; </span><span style="color:#C792EA;font-style:italic">do</span><span style="color:#7FDBCA"> &lt;</span><span style="color:#D6DEEB">your-lab-command</span><span style="color:#7FDBCA">&gt;</span><span style="color:#7FDBCA"> ||</span><span style="color:#C792EA;font-style:italic"> break</span><span style="color:#D6DEEB">; </span><span style="color:#C792EA;font-style:italic">done</span></span></code></li>
</ul>
<h2 id="suggested-attack-order-ترتيب-الهجوم-المقترح"><bdi>Suggested attack order </bdi>(ترتيب الهجوم المقترح)</h2>
<p>اعمل من الأعلى إلى الأسفل. أصلح عيبًا واحدًا، ثم شغّل المواصفة، ثم واصل.</p>
<p>أولًا، أعد التسمية. تصبح <code>setupUser</code> هي <code>seededReader</code>، وتندمج <code>setupEmptyShelf</code> و<code>setupShelfWithBooks</code> في <code>seededShelf</code> واحدة باسم أوضح. حدّث ملف المواصفة ليطابق ذلك. ويجب أن تبقى المواصفة ناجحة.</p>
<p>بعدها، أضف عمليات التفكيك. أي تجهيزة تستدعي <code>resetShelfContent</code> أو تغيّر الحالة عبر تجهيزة <code>request</code> تحصل على <code>await resetShelfContent()</code> في جانب التفكيك من <code>await use(...)</code>. وهذا هو التغيير الذي يهمّ الدرس أكثر من غيره.</p>
<p>ثم قرّر ما هي التجهيزة فعلًا. إن <code>setupUser</code> التي تعيد <code>{ email: 'alice@example.com' }</code> ثابت لا تجهيزة — فيمكنك إبقاؤها كتجهيزة إن أردت الشكل (حتى تستبدل المختبرات المستقبلية المستخدمين)، أو نقلها خارجًا كليًا. واجعل الخيار صريحًا في تعليق.</p>
<p>وأخيرًا، تعامل مع <code>loggedOutPage</code>. اختبار واحد يستخدمها. إنها دالة مساعدة ترتدي زي تجهيزة. حوّلها إلى دالة مساعدة عادية (ويُظهر شرح الحل طريقة واحدة لفعل ذلك) ودع المواصفة تستدعيها مباشرةً. ولاحظ المقايضة: على الأداة المساعدة أن تعيد مسؤولية التفكيك إلى المستدعي، لأن التجهيزات وحدها تستطيع أن <em>تملك</em> التفكيك. وهذا أوضح ما يكون حين تكون حالة المتصفح الافتراضية الموثَّقة جاهزة عندك بالفعل — فالأداة المساعدة موجودة تحديدًا لتخرج من ذلك الإعداد لاختبار واحد، لا لتصبح تجريدًا مشتركًا جديدًا.</p>
<h2 id="extra-goals-أهداف-إضافية"><bdi>Extra goals </bdi>(أهداف إضافية)</h2>
<p>أضف تجهيزة <code>resetBetweenTests</code> تلفّ <code>resetShelfContent()</code> بحيث يحصل كل اختبار في مشروع المختبر على رفّ نظيف دون حاجة إلى <code>beforeEach</code>. واكتب نصف التفكيك أيضًا — فرغم أن <code>resetShelfContent</code> عديم الأثر عند التكرار، فالذاكرة العضلية تهمّ.</p>
<p>لكن: توقّف قبل أن تشحنه. هل هذا أفضل من <code>beforeEach</code> في المواصفة؟ أحيانًا يكون الجواب لا. فتجهيزة بلا تفكيك وفيها سطر إعداد واحد هي تجهيزة كان يجب أن تكون <code>beforeEach</code>. اتخذ القرار، واكتبه في رسالة الإيداع.</p>
<h2 id="what-a-good-refactor-leaves-behind-ما-تتركه-إعادة-الهيكلة-الجيدة"><bdi>What a good refactor leaves behind </bdi>(ما تتركه إعادة الهيكلة الجيدة)</h2>
<p>ملف <code>fixtures.ts</code> لديك الآن أقصر، لا أطول. والمواصفة ما زالت تنجح. تقارنه بشرح الحل فتدرك أن إعادة هيكلتك اتخذت خيارات مختلفة عن خيارات الحل — وتستطيع الدفاع عن كليهما.</p>
<p>الإيداع الذي ترضى بدمجه هو الإيداع الذي يقرأ فيه مستقبلك هذا الملف بعد ستة أشهر فلا يغضب من أحد.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped">التجهيزات: على مستوى العامل، وعلى مستوى الاختبار، والفخّ بينهما</a> — الدرس الذي يتمرّن عليه هذا المختبر.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation">الحالة الحتمية وعزل الاختبارات</a> — لأداتي <code>resetShelfContent</code> و<code>seedFreshDatabase</code> المساعدتين اللتين ستلفّهما في عمليات التفكيك.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-harden-the-flaky-rate-book-test">مختبر: تحصين اختبار دفتر الأسعار المتقلّب</a> — المختبر الآخر لـrefactor الحقيقية في هذه الدورة، حين تريد المزيد من هذا النوع.</li>
</ul>
`,l={book:e,chapter:t,chapterTitle:s,slug:o,title:n,headings:a,html:c};export{e as book,t as chapter,s as chapterTitle,l as default,a as headings,c as html,o as slug,n as title};
