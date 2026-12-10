const e="kinney",t="self-testing-ai-agents",n="وكلاء ذكاء اصطناعي يختبرون أنفسهم",s="reading-a-trace",a="قراءة تتبّع",o=[{depth:2,id:"what-is-inside-a-zip-trace-ما-بداخل-تتبع-بصيغة-zip",text:"What is inside a .zip trace (ما بداخل تتبّع بصيغة .zip)"},{depth:2,id:"opening-the-trace-فتح-التتبع",text:"Opening the trace (فتح التتبّع)"},{depth:2,id:"the-four-panels-and-what-each-tells-you-الألواح-الأربعة-وما-يخبرك-به-كل-منها",text:"The four panels and what each tells you (الألواح الأربعة وما يخبرك به كل منها)"},{depth:3,id:"the-timeline-actions-الخط-الزمني-الأفعال",text:"The timeline / actions (الخط الزمني / الأفعال)"},{depth:3,id:"dom-snapshots-before-action-after-لقطات-dom-قبل-الفعل-بعد",text:"DOM snapshots (before, action, after) (لقطات DOM: قبل، الفعل، بعد)"},{depth:3,id:"the-network-الشبكة",text:"The network (الشبكة)"},{depth:3,id:"terminal-and-source-الطرفية-والمصدر",text:"Terminal and source (الطرفية والمصدر)"},{depth:2,id:"reading-a-trace-for-a-real-failure-قراءة-تتبع-لفشل-حقيقي",text:"Reading a trace for a real failure (قراءة تتبّع لفشل حقيقي)"},{depth:2,id:"the-five-fields-the-agent-needs-الحقول-الخمسة-التي-يحتاجها-الوكيل",text:"The five fields the agent needs (الحقول الخمسة التي يحتاجها الوكيل)"},{depth:2,id:"the-agent-rules-قواعد-الوكيل",text:"The agent rules (قواعد الوكيل)"},{depth:2,id:"the-thing-to-remember-الشيء-الذي-يجب-تذكره",text:"The thing to remember (الشيء الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],i=`<p>عارض تتبّع Playwright هو أفضل قطعة برمجيات واحدة في منظومة Playwright، والوكلاء الذين أعمل معهم يستخدمونه كأنه مجلد مليء بلقطات شاشة. يفتحونه، ويتمرّرون، ويجدون مربّعًا أحمر، ويغلقونه، ثم يذهبون ليخمّنوا إصلاحًا. ذلك ليس قراءة تتبّع. ذلك مجرد النظر إلى واحد.</p>
<p>التتبّع ليس تسجيلًا. إنه قاعدة بيانات مفهرسة زمنيًا لـDOM snapshots ونشاط الشبكة ورسائل الطرفية وبيانات وصفية للأفعال — وكل شيء فعله اختبارك موجود هناك، بالترتيب، مع الحالة قبل وبعد. وتعلّم قراءته هو مهارة التنقيح الأعلى مردودًا في هذا المقرر كله، لأنه الفرق بين «الوكيل يرقّع الاختبار حتى ينجح» و«الوكيل يقترح الإصلاح الصحيح من المرة الأولى».</p>
<h2 id="what-is-inside-a-zip-trace-ما-بداخل-تتبع-بصيغة-zip"><bdi>What is inside a .zip trace </bdi>(ما بداخل تتبّع بصيغة .zip)</h2>
<p><code>trace.zip</code> ملف zip حقيقي بداخله ملفات حقيقية. فإن فككت ضغطه يومًا، فقد رأيت ملف <code>trace.trace</code>، ومجلد <code>resources/</code> مليئًا بلقطات الشبكة والتقاطات DOM، وملف <code>network.network</code> فيه بيانات وصفية للطلبات والاستجابات. أمر <code>show-trace</code> يرسم كل ذلك في العارض، لكن البيانات الأساسية <em>منظّمة</em>، لا فيديو. يمكنك تحليلها بسكربت. ويمكنك عمل فرق بين تتبّعين. ويمكنك كتابة مُبلِّغ مخصّص يستخرج حقولًا معيّنة من أحدهما.</p>
<p>إعادة التأطير المهمة: التتبّع <em>بيانات</em>. وقد صادف أن له عارضًا رائعًا. ولهذا تهمّ قراءته جيدًا — فالعارض يعرض أدلّة منظّمة، ومهمتك أن تجد القطعة المحدّدة من الأدلّة التي تفسّر الفشل.</p>
<h2 id="opening-the-trace-فتح-التتبع"><bdi>Opening the trace </bdi>(فتح التتبّع)</h2>
<p>بمعطى ملف تتبّع zip على القرص:</p>
<pre><code class="language-bash">npx playwright show-trace path/to/trace.zip
</code></pre>
<p>يفتح ذلك العارض في تبويب متصفّح. ويمكنك أيضًا فتح التتبّعات من تقرير HTML — فكل اختبار فاشل يرتبط بتتبّعه، والنقر على الرابط يفتح العارض داخل الصفحة. وبعد أن تضيف المساعد في المختبر المرافق، سيكون لديك أمر مثل هذا لتوليد ثلاثة تتبّعات حقيقية للتمرين:</p>
<pre><code class="language-bash">npm run traces:generate
</code></pre>
<p>ذلك الأمر مجرد نقطة الدخول. فنسخة Shelf الأولية <strong>لا</strong> تشحنه. وفي مسار المقرر الحالي، تضيف مساعد التوليد بنفسك كـ<code>scripts/generate-lab-traces.mjs</code> (أو ما يعادله) في مختبر فرز التتبّعات، ويمكنك إضافة أمر <code>traces:clean</code> حين تريد محو النواتج المولّدة وإعادة تشغيل المختبر من صفحة بيضاء. وخطوة التوليد تشغّل المواصفات الثلاثة المعطوبة عمدًا في <code>tests/labs/broken-traces/</code> وتنسخ ملفات التتبّع الناتجة إلى <code>playwright-report/lab-traces/</code>. وكل واحدة من تلك المواصفات المعطوبة تبدأ حاليًا بـ<code>test.skip()</code> كبوابة أمان — فعلى مساعد التوليد أن يحذف ذلك النداء أو يلفّه قبل أن يشغّلها Playwright وينتج ناتج تتبّع. ومشروع <code>labs-broken-traces</code> المستقبلي الذي تشير إليه المواصفات غير مشحون بعد في <code>playwright.config.ts</code> الخاص بالنسخة الأولية؛ فأنت تربطه أثناء المختبر. افتحها واحدة تلو الأخرى. وسنمضي فيما يجب البحث عنه بعد ذلك.</p>
<h2 id="the-four-panels-and-what-each-tells-you-الألواح-الأربعة-وما-يخبرك-به-كل-منها"><bdi>The four panels and what each tells you </bdi>(الألواح الأربعة وما يخبرك به كل منها)</h2>
<p>لكل تتبّع أربعة <strong>panes (الألواح)</strong> في العارض، وكل منها يجيب عن سؤال مختلف.</p>
<h3 id="the-timeline-actions-الخط-الزمني-الأفعال"><bdi>The timeline / actions </bdi>(الخط الزمني / الأفعال)</h3>
<p><strong>السؤال الذي يجيب عنه</strong>: <em>متى</em> حُلّ كل محدّد موقع، وكم استغرق، وأيّها تعطّل؟</p>
<p>الخط الزمني هو الشريط الأعلى في الشاشة الذي يعرض كل فعل نفّذه اختبارك، بالترتيب، وبحجم يتناسب مع المدة التي استغرقها. وعندما تنقر فعلًا، تتحدّث كل الـ panels الأخرى لتعرض الحالة في تلك اللحظة.</p>
<p>الإشارة التي تبحث عنها: فعل واحد عريض بشكل غير متناسب. فعل يستغرق 4.8 ثوانٍ في اختبار يستغرق عادةً 1.2 في مجموعه هو الدليل الدامغ. ذلك الفعل كان <em>ينتظر</em> شيئًا. اكتشف ما هو.</p>
<h3 id="dom-snapshots-before-action-after-لقطات-dom-قبل-الفعل-بعد"><bdi>DOM snapshots (before, action, after) </bdi>(لقطات DOM: قبل، الفعل، بعد)</h3>
<p><strong>السؤال الذي يجيب عنه</strong>: <em>كيف</em> كانت الصفحة تبدو حين عمل محدّد الموقع؟</p>
<p>هنا يتحوّل «العنصر غير موجود» إلى «العنصر كان مخفيًا خلف نافذة منبثقة نسيتها». فلكل فعل، يلتقط Playwright لقطة من DOM في ثلاث لحظات: قبل انطلاق الفعل، وفي لحظة انطلاقه، وبعدها فورًا. ويمكنك التبديل بينها بمحدّد اللقطات في أعلى العارض.</p>
<p>الإشارة التي تبحث عنها: العنصر الذي <em>توقّعت</em> أن يطابقه محدّد الموقع مفقود، أو موجود لكنه محجوب، أو موجود أكثر من مرة. الوكلاء يتوقفون عن النظر إلى هذا اللوح مبكرًا جدًا. انظر إليه أطول. فالجواب موجود هنا تقريبًا دائمًا.</p>
<h3 id="the-network-الشبكة"><bdi>The network </bdi>(الشبكة)</h3>
<p><strong>السؤال الذي يجيب عنه</strong>: <em>أي</em> الطلبات انطلقت، وبأي ترتيب، وبأي رموز حالة وتوقيت؟</p>
<p>كل طلب HTTP أطلقته الصفحة أثناء التتبّع مدرج، مع التوقيت والحالة والحمولة. ويمكنك النقر على أي طلب لترى الترويسات والجسم.</p>
<p>الإشارة التي تبحث عنها: طلب كان ما يزال معلّقًا حين عمل التأكيد (وهذا هو دلو سباق التوقيت من <a href="https://stevekinney.com/courses/self-testing-ai-agents/flaky-test-triage">درس فرز الاختبارات المتقلّبة</a>). أو طلب أعاد 401 وأطلق تحويلًا (وهذا دلو تعارض التهيئة/المصادقة). أو طلب لم ينطلق قط (وهذا يعني أن النقرة لم تُطلق المعالج، وهو ما يعني عادةً أن محدّد الموقع حُلّ إلى العنصر الخطأ).</p>
<h3 id="terminal-and-source-الطرفية-والمصدر"><bdi>Terminal and source </bdi>(الطرفية والمصدر)</h3>
<p><strong>السؤال الذي يجيب عنه</strong>: <em>ماذا</em> قال المتصفّح، و<em>أين</em> في مصدر الاختبار وقع الفشل؟</p>
<p>لوح الطرفية يعرض كل <code>console.log</code> و<code>console.error</code> و<code>console.warn</code> أصدرته الصفحة أثناء الاختبار. ولوح المصدر يعرض شيفرة اختبارك مع إبراز السطر الفاشل. وبينهما تحصل على صوت المتصفّح وصوتك معًا.</p>
<p>الإشارة التي تبحث عنها: <code>console.error</code> يفسّر الفشل مباشرة. فإن أصدرت الصفحة خطأ ولم تلتقطه، فأنت تفوّت طبقة كاملة من المعلومات التشخيصية. وبعد المختبر الخاص بـfixtures، يمرّر <code>fixtures.ts</code> المشترك في Shelf هذه الرسائل إلى stderr؛ و<a href="https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped">درس الـfixtures</a> يبيّن السبب.</p>
<h2 id="reading-a-trace-for-a-real-failure-قراءة-تتبع-لفشل-حقيقي"><bdi>Reading a trace for a real failure </bdi>(قراءة تتبّع لفشل حقيقي)</h2>
<p>لنمشِ في فشل التتبّع A من المختبر. فالمواصفة في <code>tests/labs/broken-traces/trace-a-config.spec.ts</code> تتخلى عن حالة التخزين الافتراضية، وتنتقل إلى <code>/shelf</code>، وتؤكّد أن عنوان «Your books» ظاهر. وهي تفشل. (وفي النسخة الأولية الحالية، تبدأ تلك المواصفة بـ<code>test.skip()</code> كبوابة أمان — ومساعد التوليد في المختبر يحذفه قبل تشغيل المواصفة.)</p>
<p>ولّده إن كنت قد أضفت المساعد في المختبر بالفعل:</p>
<pre><code class="language-bash">npm run traces:generate
</code></pre>
<p>ثم افتحه:</p>
<pre><code class="language-bash">npx playwright show-trace playwright-report/lab-traces/trace-a-config.zip
</code></pre>
<p>الآن اقرأ الـ panels الأربعة، بالترتيب.</p>
<p><strong>الخط الزمني</strong>: ترى فعلين—<code>goto('/shelf')</code> و<code>expect(heading).toBeVisible()</code>. فالـ<code>goto</code> قصير. والـ<code>expect</code> يتعطّل خمس ثوانٍ ويفشل. وذلك هو الفعل الذي أحرق الوقت. انقر عليه.</p>
<p><strong>لقطة DOM عند الفشل</strong>: يعرض اللوح نموذج تسجيل دخول، لا الرفّ. والـ<code>&lt;h1&gt;</code> يقول «Sign in to Shelf». وعنوان «Your books» غير موجود في أي مكان في DOM. كان محدّد الموقع يبحث عن شيء غير موجود في هذه الصفحة.</p>
<p><strong>الشبكة</strong>: هنا الدليل الدامغ. ترى <code>GET /shelf</code> استجاب بـ<code>302 Found</code> وترويسة <code>Location</code> تشير إلى <code>/login</code>، ثم <code>GET /login</code> استجاب بـ<code>200 OK</code>. فطلب الاختبار <code>/shelf</code> فحوّله الخادم إلى <code>/login</code> قبل أن تُرسَم الصفحة أصلًا.</p>
<p><strong>الطرفية</strong>: فارغة. لا خطأ JavaScript. وهذا مهم — فالفشل من جهة الخادم، لا من جهة العميل. فالتحويل حدث قبل أن يعمل أي من شيفرة تطبيقك في المتصفّح.</p>
<p><strong>التشخيص</strong>: الاختبار غير مصادَق، و<code>/shelf</code> محميّ من جهة الخادم عبر <code>locals.user</code>. صنّفه كتعارض تهيئة / مصادقة من تصنيف <a href="https://stevekinney.com/courses/self-testing-ai-agents/flaky-test-triage">فرز الاختبارات المتقلّبة</a>. والإصلاح هو توصيل المشروع، لا جسم الاختبار — فأي تهيئة أو إعداد خاص بالمختبر تستخدمه لتوليد هذه التتبّعات ينبغي أن يركّب حالة التخزين افتراضيًا، وهذه المواصفة الواحدة تتخلى عنها عبر <code>test.use({ storageState: { cookies: [], origins: [] } })</code>. و<em>الدرس</em> هو الفشل. و<em>التتبّع</em> هو كيف تنتقل من الفشل إلى «آه، إنها المصادقة».</p>
<p>استغرق المشوار كله نحو ثلاثين ثانية متى عرفت ما تبحث عنه. تلك هي المهارة.</p>
<h2 id="the-five-fields-the-agent-needs-الحقول-الخمسة-التي-يحتاجها-الوكيل"><bdi>The five fields the agent needs </bdi>(الحقول الخمسة التي يحتاجها الوكيل)</h2>
<p>حين يقرأ الوكيل تتبّعًا ليقرّر ما يصلحه، ثمة خمسة حقول ينبغي أن يستخرجها — وهي تنطبق بانطباع على الـ panels الأربعة زائد ملف الاختبار.</p>
<ol>
<li><strong>اسم الخطوة الفاشلة</strong>. إن كان الاختبار يستخدم <code>test.step</code>، فتقرير الفشل يقول أصلًا أي خطوة انفجرت. وإن لم يكن، فأنت عالق مع رقم سطر. و<a href="https://stevekinney.com/courses/self-testing-ai-agents/test-step-tags-annotations">درس test.step</a> هو ما يجعل هذا الحقل مفيدًا.</li>
<li><strong>لقطة DOM عند الفشل</strong>. الصق الجزء ذا الصلة من HTML المرسوم في الملف — نموذج تسجيل الدخول، أو النافذة المتراكمة، أو المقال بالتقييم الخطأ، أيًّا كان الدليل الدامغ.</li>
<li><strong>طلبات الشبكة ذات الصلة</strong>. الحالة والعنوان والطريقة والتوقيت لأي طلب كان إما (أ) معلّقًا في لحظة الفشل أو (ب) سبب الفشل بوضوح (302، أو 401، أو 500).</li>
<li><strong>أخطاء الطرفية</strong>. أي شيء أصدرته الصفحة عبر <code>console.error</code> أو <code>pageerror</code>. وإن كانت فارغة، فقل ذلك صراحةً — فالطرفية الفارغة أيضًا معلومة تشخيصية.</li>
<li><strong>فرق الطابع الزمني بين الفعل والتأكيد</strong>. «النقرة انطلقت عند 1.2ث، والتأكيد عمل عند 1.21ث، واستجابة PATCH عادت عند 1.85ث» حكاية كاملة في سطر واحد. وذلك الفرق هو كيف تشخّص سباق توقيت دون أن تفتح لوح الخط الزمني أصلًا.</li>
</ol>
<p>هذه الحقول الخمسة هي التسليم إلى درس <a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفات الفشل</a>. فملخّص الملف يستخرج معظمها أصلًا من ناتج مُبلِّغ Playwright بصيغة JSON؛ والانضباط هنا هو أن تتأكد أن <em>أنت</em> تعرف ما تبحث عنه حين يفوّت الاستخراج الآلي شيئًا.</p>
<h2 id="the-agent-rules-قواعد-الوكيل"><bdi>The agent rules </bdi>(قواعد الوكيل)</h2>
<pre><code class="language-markdown"><span class="hljs-section">## Reading a trace</span>

<span class="hljs-bullet">-</span> When a test fails, read the trace <span class="hljs-emphasis">_before_</span> changing code. Classify the failure into one of the four buckets from the triage lesson.
<span class="hljs-bullet">-</span> Quote specific evidence from the trace in the fix commit: the failing step name, the DOM snapshot summary, the relevant network request with status and timing, and the console output (or note it as empty).
<span class="hljs-bullet">-</span> Never delete a trace without extracting the five dossier fields. The dossier is a contract with future-you and the next agent.
<span class="hljs-bullet">-</span> If the timeline shows a single action taking disproportionately long, that action is the smoking gun. Start there.
<span class="hljs-bullet">-</span> If the network pane shows a pending request at the moment of failure, suspect a timing race (bucket 1). Use <span class="hljs-code">\`waitForResponse\`</span>, not a bumped assertion timeout.
</code></pre>
<h2 id="the-thing-to-remember-الشيء-الذي-يجب-تذكره"><bdi>The thing to remember </bdi>(الشيء الذي يجب تذكّره)</h2>
<p>عارض التتبّع ليس مشغّل فيديو. إنه متصفّح بيانات منظّمة مُتنكّر في هيئة واجهة تنقيح. وحين تعامله كمشغّل فيديو، تتمرّر وتجد مربّعًا أحمر وتخمّن. وحين تعامله كمتصفّح بيانات منظّمة، تعرف أي لوح يجيب عن أي سؤال، وتمشي فيها بالترتيب، وتنتج تشخيصًا في ثلاثين ثانية. كان التتبّع يخبرك طوال الوقت. كل ما عليك فعله أن تتعلم كيف تصغي.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/flaky-test-triage">فرز الاختبارات المتقلّبة: حين تكذب عليك إعادات المحاولة</a> — الإطار الذي يحوّل نتيجة تتبّع إلى تقلّب مصنّف وإصلاح محدّد.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفات الفشل: ما يحتاجه الوكلاء فعلًا من بناء أحمر</a> — حيث تتحوّل الحقول الخمسة أعلاه إلى الأثر المنظّم الذي يقرأه الوكيل.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-waiting-story">حكاية الانتظار</a> — الدرس الذي حذّرك من نمط فشل سباق التوقيت بالضبط الذي يكشفه لوح الشبكة.</li>
</ul>
`,r={book:e,chapter:t,chapterTitle:n,slug:s,title:a,headings:o,html:i};export{e as book,t as chapter,n as chapterTitle,r as default,o as headings,i as html,s as slug,a as title};
