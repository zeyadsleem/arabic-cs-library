const e="kinney",t="self-testing-ai-agents",o="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="lab-locator-challenges",s="مختبر",a=[{depth:2,id:"setup-التهيئة",text:"Setup (التهيئة)"},{depth:2,id:"local-checks-ما-يمكنك-التحقق-منه-محليا",text:"Local checks (ما يمكنك التحقق منه محليًا)"},{depth:2,id:"manual-and-external-ما-يبقى-يدويا-أو-خارجيا",text:"Manual and external (ما يبقى يدويًا أو خارجيًا)"},{depth:2,id:"warm-up-role-basics-تسخين-أساسيات-الدور",text:"Warm-up: role basics (تسخين: أساسيات الدور)"},{depth:2,id:"intermediate-disambiguation-chaining-متوسط-رفع-الالتباس-والتسلسل",text:"Intermediate: disambiguation, chaining (متوسط: رفع الالتباس والتسلسل)"},{depth:2,id:"text-and-content-النص-والمحتوى",text:"Text and content (النص والمحتوى)"},{depth:2,id:"tables-and-lists-الجداول-والقوائم",text:"Tables and lists (الجداول والقوائم)"},{depth:2,id:"dynamic-content-المحتوى-الديناميكي",text:"Dynamic content (المحتوى الديناميكي)"},{depth:2,id:"dialogs-النوافذ-الحوارية",text:"Dialogs (النوافذ الحوارية)"},{depth:2,id:"aria-roles-aria-والأدوار",text:"ARIA roles (ARIA والأدوار)"},{depth:2,id:"anti-patterns-and-fallbacks-الأنماط-المضادة-والبدائل",text:"Anti-patterns and fallbacks (الأنماط المضادة والبدائل)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"stretch-locator-repair-إضافي-إصلاح-المحددات-وتركيبها",text:"Stretch: locator repair (إضافي: إصلاح المحدِّدات وتركيبها)"},{depth:2,id:"remember-this-الشيء-الوحيد-الذي-يجب-تذكره",text:"Remember this (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],d=`<p><strong>locator hierarchy (تدرّج المحدِّدات)</strong> سهل الفهم وصعب الاستيعاب. أنت تعرف أن <code>getByRole</code> تأتي أولًا. وتعرف أن <code>data-testid</code> هي الملاذ الأخير. لكن حين تحدّق في صفحة وتحتاج إلى استهداف زر «Delete» <em>الثاني</em>، أو حقل إدخال بلا label، أو عنصر قائمة على عمق ثلاثة مستويات — فمعرفة التدرّج شيء، وأن يكون التدرّج في عضلاتك شيء آخر.</p>
<p>هذا المختبر يعالج ذلك. يشحن Shelf صفحة <code>/playground</code> مبنية لهذا الغرض تحديدًا: أحد عشر قسمًا من أنماط واجهة المستخدم، كل واحد منها مصمَّم لتمرين جزء مختلف من عدّة <strong>locators (المحدِّدات)</strong>. مهمتك أن تكتب locators لـPlaywright لكل تحدٍّ، وتشغّلها، وتراها تنجح. والمسار نفسه يعيش في <code>src/routes/playground/+page.svelte</code> في البادئ — لا تحتاج إلى تعديله، بل إلى استهدافه فقط.</p>
<p><img src="/arabic-cs-library/images/kinney/3690cd23a95816fb.webp" alt="الأقسام الأحد عشر لتمرين الـ locators في صفحة /playground المشحونة"></p>
<blockquote>
<p><strong>متطلب مسبق</strong></p>
<p>اسحب أحدث بادئ لـShelf، وشغّله بوضعك المحلي المعتاد، وانتقل إلى <code>/playground</code> لترى الصفحة التي ستستهدفها.</p>
</blockquote>
<blockquote>
<p><strong>أهداف الملاذ الأخير مقصودة أيضًا</strong></p>
<p>يُبقي الملعب عمدًا حفنة من <strong>anti-patterns (الأنماط المضادة)</strong> في إمكانية الوصول — <code>div</code> يتظاهر بأنه زر، وزر أيقونة فقط بلا <strong>accessible name (الاسم المتاح)</strong> — حتى يكون للتحدّيين 23 و24 هدف حقيقي. ويكتم بادئ Shelf الحالي تحذيرات Svelte المقابلة في تلك الصفحة كي يبقى <code>npm run typecheck</code> و<code>npm run build</code> نظيفين. والدرس المستفاد لم يتغيّر: إن لم تستطع الوصول إلى شيء إلا عبر <code>getByTestId</code>، فالمشكلة في <strong>markup (الترميز)</strong> نفسه.</p>
</blockquote>
<h2 id="setup-التهيئة"><bdi>Setup </bdi>(التهيئة)</h2>
<p>أنشئ ملف اختبار جديدًا في <code>tests/playground.spec.ts</code>. كل تحدٍّ كتلة <code>test()</code> واحدة. ويمكنك تشغيل الملف بالأمر:</p>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span> tests/playground.spec.ts
</code></pre>
<h2 id="local-checks-ما-يمكنك-التحقق-منه-محليا"><bdi>Local checks </bdi>(ما يمكنك التحقق منه محليًا)</h2>
<p>هذا المختبر محلي بالكامل. وبما أن Shelf يعمل بالفعل، استهدف مسار الملعب المشحون في <code>src/routes/playground/+page.svelte</code>، واكتب التمارين في <code>tests/playground.spec.ts</code>، وشغّل <code>npx playwright test tests/playground.spec.ts</code> حتى يخضرّ الملف. واختم بـ<code>npm run typecheck</code> و<code>npm run build</code> لتكون قد أكّدت أن الملعب ما زال نظيفًا رغم أن القسمين 23 و24 فيهما markup سيئ عمدًا.</p>
<h2 id="manual-and-external-ما-يبقى-يدويا-أو-خارجيا"><bdi>Manual and external </bdi>(ما يبقى يدويًا أو خارجيًا)</h2>
<p>لا شيء هنا يعتمد على GitHub، ولا على معاينة نشر، ولا على خدمة طرف ثالث. والحكم الوحيد هو هل استخدم كل حل فعلًا <strong>locator (المحدِّد)</strong> الأعلى أولويةً المتاح له. فإن نجح اختبار لكنك مددت يدك إلى <code>getByTestId</code> أو إلى بديل مبكرًا، فذلك يُحتسب إخفاقًا لغرض المختبر.</p>
<h2 id="warm-up-role-basics-تسخين-أساسيات-الدور"><bdi>Warm-up: role basics </bdi>(تسخين: أساسيات الدور)</h2>
<p><strong>التحدّي 1.</strong> حدّد زر «Add to shelf».</p>
<p><strong>التحدّي 2.</strong> حدّد زر «Cancel».</p>
<p><strong>التحدّي 3.</strong> حدّد زر «Out of stock» المعطّل، وتحقق أنه معطّل.</p>
<p><strong>التحدّي 4.</strong> حدّد حقل البحث عبر تسميته.</p>
<h2 id="intermediate-disambiguation-chaining-متوسط-رفع-الالتباس-والتسلسل"><bdi>Intermediate: disambiguation, chaining </bdi>(متوسط: رفع الالتباس والتسلسل)</h2>
<p><strong>التحدّي 5.</strong> يوجد زرّا «Delete» في الصفحة. حدّد <em>الأول</em>. (تلميح: <code>.first()</code> أو <code>.nth(0)</code> على locator.)</p>
<p><strong>التحدّي 6.</strong> حدّد زر «Remove» داخل العنصر الثالث في «Reading list». ستحتاج إلى التسلسل: اعثر على القائمة، ثم على العناصر، ثم ضيّق إلى الثالث، ثم اعثر على الزر داخله.</p>
<p><strong>التحدّي 7.</strong> داخل المقالة المسمّاة «Piranesi by Susanna Clarke»، حدّد زر «Rate this book».</p>
<p><strong>التحدّي 8.</strong> حدّد حقل «Author» وتحقق أن نص تلميحه («Last name, first name») مرئي.</p>
<h2 id="text-and-content-النص-والمحتوى"><bdi>Text and content </bdi>(النص والمحتوى)</h2>
<p><strong>التحدّي 9.</strong> اعثر على الفقرة التي تذكر «42 days».</p>
<p><strong>التحدّي 10.</strong> اعثر على النص «3 of 12 books finished».</p>
<p><strong>التحدّي 11.</strong> فقرتان في الصفحة تحتويان كلمة «shelf». اعثر على التي تقول «You have 4 books on your shelf right now» — دون مطابقة الأخرى. (تلميح: <code>{ exact: true }</code> لن يفيدك هنا لأن أيًّا منهما ليس مطابقة دقيقة لـ«shelf». استخدم تعبيرًا نمطيًا أو سلسلة أطول.)</p>
<h2 id="tables-and-lists-الجداول-والقوائم"><bdi>Tables and lists </bdi>(الجداول والقوائم)</h2>
<p><strong>التحدّي 12.</strong> عُدّ صفوف البيانات في جدول «Book ratings» (دون صف الترويسة). تحقق أن عددها 3 بالضبط.</p>
<p><strong>التحدّي 13.</strong> حدّد «Reading list» وتحقق أن فيها 4 عناصر بالضبط.</p>
<h2 id="dynamic-content-المحتوى-الديناميكي"><bdi>Dynamic content </bdi>(المحتوى الديناميكي)</h2>
<p><strong>التحدّي 14.</strong> انقر «Show details» وتحقق من ظهور فقرة التفاصيل الخاصة بـStation Eleven.</p>
<p><strong>التحدّي 15.</strong> انقر «Load more» وانتظر ظهور عنصري القائمة الجديدين. تحقق أن قائمة «Newly loaded books» فيها عنصران.</p>
<p><strong>التحدّي 16.</strong> تحقق أن «Loading…» مرئي، ثم انتظر اختفاءه وظهور «Content loaded». (في الصفحة تأخير ثانية واحدة مدمج — وتحققاتك يجب أن تتعامل معه.)</p>
<h2 id="dialogs-النوافذ-الحوارية"><bdi>Dialogs </bdi>(النوافذ الحوارية)</h2>
<p><strong>التحدّي 17.</strong> انقر زر «Rate this book» في قسم Dialogs وتحقق من ظهور <strong>dialog (النافذة الحوارية)</strong>.</p>
<p><strong>التحدّي 18.</strong> داخل النافذة الحوارية، اختر 4 نجوم وانقر «Save rating».</p>
<p><strong>التحدّي 19.</strong> افتح النافذة الحوارية مرة أخرى وأغلقها بزر «Cancel». تحقق أن النافذة الحوارية لم تعد مرئية.</p>
<h2 id="aria-roles-aria-والأدوار"><bdi>ARIA roles </bdi>(ARIA والأدوار)</h2>
<p><strong>التحدّي 20.</strong> حدّد <strong>alert (التنبيه)</strong> الذي يقول «Unsaved changes will be lost».</p>
<p><strong>التحدّي 21.</strong> حدّد <strong>progress bar (شريط التقدّم)</strong> وتحقق أن <code>aria-valuenow</code> قيمته <code>65</code>.</p>
<p><strong>التحدّي 22.</strong> حدّد زر «Toggle panel». تحقق أن <code>aria-expanded</code> مضبوطة على <code>false</code>. انقرها. تحقق أن <code>aria-expanded</code> صارت الآن <code>true</code> وأن محتوى اللوحة مرئي.</p>
<h2 id="anti-patterns-and-fallbacks-الأنماط-المضادة-والبدائل"><bdi>Anti-patterns and fallbacks </bdi>(الأنماط المضادة والبدائل)</h2>
<p><strong>التحدّي 23.</strong> جرّب تحديد <code>&lt;div&gt;</code> القابل للنقر ب<strong>role (الدور)</strong> (<code>getByRole('button')</code>). لن ينجح — فـ div بلا role. حدّده عبر <code>data-testid</code> بدلًا من ذلك (<code>fake-button</code>). وهذه هي لحظة الدرس: إن لم تستطع العثور عليه بالـ role، فالـ markup مكسور.</p>
<p><strong>التحدّي 24.</strong> حدّد زر الأيقونة الوحيدة عبر <code>data-testid</code> (<code>icon-only-button</code>). هذا الزر بلا accessible name — ولا يستطيع <code>getByRole('button', { name: ... })</code> استهدافه. والقاعدة الحقيقية يجب أن تصلح الزر. و<strong>test suite (مجموعة الاختبارات)</strong> يجب أن تستخدم <code>getByTestId</code> حتى يُصلَح.</p>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<ul>
<li><code>tests/playground.spec.ts</code> موجود ويحتوي 20 اختبارًا ناجحًا على الأقل.</li>
<li>كل اختبار يستخدم استراتيجية الـ locator الأعلى أولويةً المتاحة لهدفه.</li>
<li>لا اختبار يستخدم <code>page.locator()</code> بـ<strong>selector (المحدِّد)</strong> CSS خام قائم على الصنف. وselector <code>id</code> المشار إليه من <code>aria-controls</code> (انظر التحدّي 22) هو الاستثناء الطبيعي الوحيد.</li>
<li>اختبارات المحتوى الديناميكي (14–16) لا تستخدم <code>page.waitForTimeout</code>.</li>
<li>تشغيل <code>npx playwright test tests/playground.spec.ts</code> يُنتج كل شيء أخضر.</li>
</ul>
<h2 id="stretch-locator-repair-إضافي-إصلاح-المحددات-وتركيبها"><bdi>Stretch: locator repair </bdi>(إضافي: إصلاح المحدِّدات وتركيبها)</h2>
<p>إن أردت التكرارات الأعلى عائدًا، فأضف هذه بعد الـ24 الأساسية:</p>
<ul>
<li><strong>التحدّي 25.</strong> ابدأ من locator عريض عمدًا مثل <code>page.getByRole('article')</code>، ثم استخدم <code>filter({ hasText: 'Piranesi' })</code> أو <code>filter({ has: ... })</code> لتضييقه إلى البطاقة الوحيدة التي تريدها فعلًا. وانقر «Rate this book» داخل تلك البطاقة المفلترة.</li>
<li><strong>التحدّي 26.</strong> اكتب اختبارًا واحدًا ينتظر ظهور زر «Compose» <em>أو</em> dialog أمني باستخدام <code>locator.or(...).first()</code>. وإن فازت النافذة الحوارية، فأغلقها وواصل.</li>
<li><strong>التحدّي 27.</strong> اختر locator متكررًا من الملف، وأعطه تسمية <code>describe('...')</code>، وافحص مخرجات التتبّع أو وضع واجهة المستخدم لترى الـ locator المسمّى يظهر في الأدوات.</li>
</ul>
<h2 id="remember-this-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>Remember this </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>الـ locators عضلة، لا حقيقة. يمكنك أن تقرأ عن <code>getByRole</code> طوال اليوم، لكن لحظة أن تضطر إلى رفع الالتباس بين زرّي «Delete» في صفحة حقيقية، إما أن يعيش التدرّج في أصابعك أو لا يعيش. هذا المختبر هو التكرارات.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy">المحدّدات وتدرّج إمكانية الوصول</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/locator-challenges-solution">تحدّيات المحدّدات: الحل</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/playwright-ui-mode">وضع واجهة المستخدم في Playwright</a></li>
</ul>
`,i={book:e,chapter:t,chapterTitle:o,slug:n,title:s,headings:a,html:d};export{e as book,t as chapter,o as chapterTitle,i as default,a as headings,d as html,n as slug,s as title};
