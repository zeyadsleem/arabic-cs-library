const e="kinney",n="enterprise-ui",t="واجهات المؤسسات",s="performance-at-scale",a="الأداء على نطاق واسع",r=[{depth:2,id:"why-enterprise-performance-is-different-لماذا-يختلف-أداء-المؤسسات",text:"Why enterprise performance is different (لماذا يختلف أداء المؤسسات)"},{depth:2,id:"core-web-vitals-في-سياق-مؤسسي",text:"Core Web Vitals في سياق مؤسسي"},{depth:3,id:"real-user-monitoring-versus-synthetic-testing-المراقبة-عبر-المستخدمين-الحقيقيين-مقابل-الاختبار-الاصطناعي",text:"Real user monitoring versus synthetic testing (المراقبة عبر المستخدمين الحقيقيين مقابل الاختبار الاصطناعي)"},{depth:2,id:"bundle-optimization-تحسين-الحزمة",text:"Bundle optimization (تحسين الحزمة)"},{depth:3,id:"code-splitting-strategies-استراتيجيات-تقسيم-الشيفرة",text:"Code splitting strategies (استراتيجيات تقسيم الشيفرة)"},{depth:3,id:"tree-shaking-pitfalls-مزالق-اهتزاز-الشجرة",text:"Tree shaking pitfalls (مزالق اهتزاز الشجرة)"},{depth:3,id:"bundle-analysis-and-shared-chunks-تحليل-الحزمة-والقطع-المشتركة",text:"Bundle analysis and shared chunks (تحليل الحزمة والقطع المشتركة)"},{depth:2,id:"rendering-performance-أداء-التصيير",text:"Rendering performance (أداء التصيير)"},{depth:3,id:"virtualization-المحاكاة-الافتراضية",text:"Virtualization (المحاكاة الافتراضية)"},{depth:3,id:"re-render-prevention-and-scheduling-منع-إعادة-التصيير-والجدولة",text:"Re-render prevention and scheduling (منع إعادة التصيير والجدولة)"},{depth:3,id:"css-architecture-and-runtime-cost-معمارية-css-والكلفة-وقت-التشغيل",text:"CSS architecture and runtime cost (معمارية CSS والكلفة وقت التشغيل)"},{depth:2,id:"network-optimization-تحسين-الشبكة",text:"Network optimization (تحسين الشبكة)"},{depth:3,id:"resource-hints-تلميحات-الموارد",text:"Resource hints (تلميحات الموارد)"},{depth:3,id:"caching-strategies-استراتيجيات-التخزين-المؤقت",text:"Caching strategies (استراتيجيات التخزين المؤقت)"},{depth:3,id:"http2-http3-and-cdn-http2-وhttp3-وشبكة-توصيل-المحتوى",text:"HTTP/2, HTTP/3, and CDN (HTTP/2 وHTTP/3 وشبكة توصيل المحتوى)"},{depth:2,id:"long-session-memory-hygiene-نظافة-الذاكرة-في-الجلسات-الطويلة",text:"Long-session memory hygiene (نظافة الذاكرة في الجلسات الطويلة)"},{depth:3,id:"common-leak-patterns-أنماط-التسريب-الشائعة",text:"Common leak patterns (أنماط التسريب الشائعة)"},{depth:3,id:"garbage-collection-pressure-ضغط-جمع-المهملات",text:"Garbage collection pressure (ضغط جمع المهملات)"},{depth:2,id:"microfrontend-specific-performance-الأداء-الخاص-بالواجهات-الدقيقة",text:"Microfrontend-specific performance (الأداء الخاص بالواجهات الدقيقة)"},{depth:3,id:"bundle-duplication-ازدواج-الحزم",text:"Bundle duplication (ازدواج الحزم)"},{depth:3,id:"network-waterfalls-الشلالات-الشبكية",text:"Network waterfalls (الشلالات الشبكية)"},{depth:3,id:"streaming-ssr-and-partial-hydration-التصيير-من-الخادم-بالتدفق-والترطيب-الجزئي",text:"Streaming SSR and partial hydration (التصيير من الخادم بالتدفق والترطيب الجزئي)"},{depth:2,id:"off-main-thread-architecture-معمارية-خارج-الخيط-الرئيسي",text:"Off-main-thread architecture (معمارية خارج الخيط الرئيسي)"},{depth:2,id:"case-studies-دراسات-حالة",text:"Case studies (دراسات حالة)"},{depth:3,id:"netflix",text:"Netflix"},{depth:3,id:"walmart",text:"Walmart"},{depth:3,id:"shopify",text:"Shopify"},{depth:2,id:"the-organizational-part-الجانب-التنظيمي",text:"The organizational part (الجانب التنظيمي)"},{depth:2,id:"the-short-version-النسخة-المختصرة",text:"The short version (النسخة المختصرة)"},{depth:2,id:"tldr-الخلاصة-السريعة",text:"TL;DR (الخلاصة السريعة)"},{depth:3,id:"performance-in-enterprise-context-الأداء-في-سياق-المؤسسات",text:"Performance in enterprise context (الأداء في سياق المؤسسات)"},{depth:3,id:"code-splitting-strategies-استراتيجيات-تقسيم-الشيفرة-1",text:"Code splitting strategies (استراتيجيات تقسيم الشيفرة)"}],o=`<p>يبدو أي إطار عمل من جهة العميل معقولًا حين تستمر الجلسة ثلاث دقائق. يهبط مستخدم على صفحة تسويقية، ويمرّر، وربما ينقر زر دعوة إلى إجراء، ثم يمضي. والحديث عن <strong>performance (الأداء)</strong> في سطح كهذا يدور في معظمه حول الانطباعات الأولى—كم كان رسم الصورة الرئيسية سريعًا، وكم سرعان ما صارت الصفحة تفاعلية، وهل تحرّك شيء بينما كان المستخدم يحاول النقر.</p>
<p>أما تطبيقات المؤسسات فكائن آخر. يُبقي مستخدموك علامة التبويب مفتوحة <em>ساعات</em>. ويتفاعلون مع شبكات بيانات تحتوي آلاف الصفوف. ويطلقون انتقالات حالة معقّدة عبر أشجار مكوّنات متداخلة بعمق. ويفتحون لوحات معلومات في الصباح ولا يغلقونها حتى يرحلوا في نهاية اليوم. وما يهمّ في صفحة هبوط يظل مهمًا هنا—لكنه ينضم إليه صنف كامل من الهموم لا تكاد أدلة تحسين واجهات المستهلكين تذكره: نظافة الذاكرة، وضغط جمع المهملات، وكلفة <strong>rendering (التصيير)</strong> عند الكثافة العالية، والتراكم البطيء للشوائب الذي يحوّل تطبيقًا خاطفًا إلى شيء يحتاج تحديث الصفحة بحلول الثانية بعد الظهر.</p>
<p>تغطي هذه المحاضرة الاستراتيجيات التي تُبقي واجهات المؤسسات سريعة على المدى الطويل. وللتعمّق في وضع عتبات مقاييس محددة وفرضها، راجع <a href="https://stevekinney.com/courses/enterprise-ui/performance-budgets">محاضرة موازنات الأداء</a>. وللقياس عن بعد والتنبيه في الإنتاج، راجع <a href="https://stevekinney.com/courses/enterprise-ui/observability">محاضرة الرصد</a>.</p>
<h2 id="why-enterprise-performance-is-different-لماذا-يختلف-أداء-المؤسسات"><bdi>Why enterprise performance is different </bdi>(لماذا يختلف أداء المؤسسات)</h2>
<p>يختلف ملف performance لأداة داخلية أو منصّة تداول أو لوحة معلومات إدارية عن صفحة هبوط موجّهة للمستهلك بطرق ليست كمية فحسب.</p>
<p><strong>مدة الجلسة</strong> هي الأهم. قد تستمر جلسة مستهلك دقيقتين أو ثلاثًا. أما جلسة مؤسسية فقد تمتد ثماني ساعات أو أكثر. وقد <a href="https://web.dev/articles/effectivemanagement">وثّق فريق هندسة Gmail هذا مباشرةً</a>—فقد وجدوا أن نمو الذاكرة حتى لو كان متواضعًا، وغير مرئي في جلسة قصيرة، يتراكم إلى ألم حقيقي حين يُبقي المستخدمون علامات التبويب مفتوحة طوال اليوم. والتسريبات الصغيرة التي لا يلاحظها موقع موجّه للمستهلكين أبدًا تتحوّل في سياق مؤسسي إلى انهيارات متصفح.</p>
<p><strong>كثافة البيانات</strong> هي الثاني. تعرض واجهات المؤسسات بانتظام شبكات بمئات الأعمدة وعشرات آلاف الصفوف. وعنق زجاجة performance ليس عرض النطاق الشبكي—بل عدد عقد DOM التي يجب على المتصفح تخطيطها ورسمها، وكلفة إعادة حساب الأنماط حين يتغيّر شيء في بحر من الخلايا.</p>
<p><strong>تكرار التفاعل</strong> هو الثالث. قد ينقر مستخدم موقع محتوى ثلاث نقرات. أما مستخدم مؤسسي فقد ينفّذ مئات النقرات وضغطات المفاتيح وعمليات التصفية في جلسة واحدة. وهذا الفرق بالتحديد هو سبب استبدال Google مؤشر First Input Delay بـ<a href="https://web.dev/articles/vitals">Interaction to Next Paint</a> ضمن Core Web Vitals—فقد كان FID يقيس <em>أول</em> تفاعل فقط، بينما يتتبّع INP زمن استجابة <em>كل</em> التفاعلات طوال الجلسة. وكان هذا التحوّل متأخرًا بالنسبة لتطبيقات المؤسسات.</p>
<h2 id="core-web-vitals-في-سياق-مؤسسي">Core Web Vitals في سياق مؤسسي</h2>
<p>تمنحك Core Web Vitals رؤية مثلّثة للتحميل والاستجابة والاستقرار البصري. وهذه هي العتبات الحالية، مقيسة عند <a href="https://web.dev/articles/vitals">المئين 75</a> من زيارات الصفحة:</p>
<table>
<thead>
<tr>
<th>المقياس</th>
<th>جيد</th>
<th>يحتاج تحسينًا</th>
<th>سيّئ</th>
</tr>
</thead>
<tbody>
<tr>
<td>Largest Contentful Paint (LCP)</td>
<td>&lt; 2.5s</td>
<td>2.5s–4.0s</td>
<td>&gt; 4.0s</td>
</tr>
<tr>
<td>Interaction to Next Paint (INP)</td>
<td>&lt; 200ms</td>
<td>200ms–500ms</td>
<td>&gt; 500ms</td>
</tr>
<tr>
<td>Cumulative Layout Shift (CLS)</td>
<td>&lt; 0.1</td>
<td>0.1–0.25</td>
<td>&gt; 0.25</td>
</tr>
</tbody>
</table>
<p><strong>LCP</strong> يقيس متى ينتهي تصيير أكبر عنصر مرئي. وفي لوحة معلومات مؤسسية، يكون ذلك عادةً شبكة البيانات الرئيسية أو المخطط الرئيسي. وإذا استغرقت منطقة المحتوى الرئيسية ثلاث ثوانٍ لترسم، فالمستخدم يحدّق في شاشة هيكلية يتساءل لماذا لم يمتهن الزراعة.</p>
<p><strong>INP</strong> حلّ محل FID في 2024 ويقيس الاستجابة عبر الجلسة كلها—لا أول نقرة فقط. ولتطبيقات المؤسسات ذات التصفية والترتيب والتنقّل المعقّدة، INP هو المقياس الذي يخبرك هل <em>يبقى</em> التطبيق متجاوبًا، لا هل <em>يبدأ</em> متجاوبًا فقط.</p>
<p><strong>CLS</strong> يقيس عدم الاستقرار البصري كميًا. وفي التطبيقات التي تحمّل عدة تدفقات بيانات غير متزامنة في وقت واحد—لوحة معلومات بست ودجات تجلب بياناتها كلٌّ على حدة، مثلًا—يكون انحراف التخطيط تهديدًا دائمًا. وكل ودجة تدفع المحتوى هنا وهناك عند اكتمالها تساهم في الدرجة.</p>
<p>هذه المقاييس نقطة بداية. وللاستراتيجيات القياس الخاصة بالمؤسسات وكيفية ربطها بـCI، تغطي <a href="https://stevekinney.com/courses/enterprise-ui/performance-budgets">محاضرة موازنات الأداء</a> موازنات الميدان والمختبر والأصول بالتفصيل. ولخطوط القياس عن بعد في الإنتاج، راجع <a href="https://stevekinney.com/courses/enterprise-ui/observability">محاضرة الرصد</a>.</p>
<h3 id="real-user-monitoring-versus-synthetic-testing-المراقبة-عبر-المستخدمين-الحقيقيين-مقابل-الاختبار-الاصطناعي"><bdi>Real user monitoring versus synthetic testing </bdi>(المراقبة عبر المستخدمين الحقيقيين مقابل الاختبار الاصطناعي)</h3>
<p>تحتاج كليهما. فالمراقبة عبر المستخدمين الحقيقيين (RUM) تلتقط كيف يسلك التطبيق على العتاد الفعلي لدى مستخدميك—وهو في مؤسسات كثيرة حواسيب محمولة مؤسسية أضعف قدرة، لا جهاز M4 MacBook Pro الذي تطوّر عليه. أما المراقبة الاصطناعية فتوفّر أساسًا مضبوطًا قابلًا للتكرار لالتقاط التراجعات في CI.</p>
<p>والفارق الدقيق أن الاثنين يتباعدان لأسباب حقيقية. فلا تستطيع اختبارات المختبر قياس INP لعدم وجود مستخدم حقيقي يتفاعل. ويبدو CLS في المختبر منخفضًا اصطناعيًا لأن تشغيلات المختبر لا تمرّر ولا تتفاعل عادةً. وقد يختلف LCP بسبب <strong>caching (التخزين المؤقت)</strong> وإعادة التوجيه والتخصيص التي لا توجد إلا في الإنتاج. و<a href="https://web.dev/articles/vitals-measurement-getting-started">إرشاد web.dev</a> صريح: استخدم الاختبارات الاصطناعية لبوابات CI وسير عمل المطوّرين، واستخدم RUM لفهم ما يخوضه المستخدمون فعلًا. وتستعرض <a href="https://stevekinney.com/courses/enterprise-ui/performance-budgets">محاضرة موازنات الأداء</a> أدوات الاثنين.</p>
<h2 id="bundle-optimization-تحسين-الحزمة"><bdi>Bundle optimization </bdi>(تحسين الحزمة)</h2>
<p>تتراكم JavaScript في التطبيقات واسعة النطاق كما تتراكم طبقات الدهان في البيوت القديمة. فكل ميزة، وكل مكتبة، وكل «سكربت واحد إضافي فقط» يضيف إلى الحمولة الكلية التي يجب على المتصفح تنزيلها وتحليلها وتنفيذها قبل أن يصبح التطبيق تفاعليًا.</p>
<h3 id="code-splitting-strategies-استراتيجيات-تقسيم-الشيفرة"><bdi>Code splitting strategies </bdi>(استراتيجيات تقسيم الشيفرة)</h3>
<p><strong>تقسيم <strong>code (الشيفرة)</strong></strong> (code splitting) يقسّم حزمة JavaScript إلى قطع أصغر لا تُحمَّل إلا عند الحاجة. وفي بيئات المؤسسات، يعمل هذا عادةً على ثلاث درجات من الدقة.</p>
<p><strong>التقسيم القائم على المسار</strong> هو الأساس. فلا تُحمَّل JavaScript الخاصة بـ<code>/settings</code> حين يكون المستخدم في <code>/dashboard</code>. وكل مُجمِّع حديث يدعم هذا عبر <code>import()</code> الديناميكي على مستوى الموجّه، وهو أعلى تحسين مردودًا يمكن لمعظم التطبيقات تنفيذه.</p>
<p><strong>التقسيم القائم على المكوّن</strong> يذهب أبعد. فمكتبة رسم مخططات ثقيلة، أو نافذة منبثقة معقّدة، أو قسم كامل أسفل الطية يمكن تحميله بكسل باستخدام <a href="https://react.dev/reference/react/lazy"><code>React.lazy</code></a> و<a href="https://react.dev/reference/react/Suspense"><code>Suspense</code></a>. فلا تصل code إلا حين يُركَّب المكوّن فعلًا.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">AnalyticsChart</span> = <span class="hljs-title class_">React</span>.<span class="hljs-title function_">lazy</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">&#x27;./AnalyticsChart&#x27;</span>));

<span class="hljs-keyword">function</span> <span class="hljs-title function_">Dashboard</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Suspense</span> <span class="hljs-attr">fallback</span>=<span class="hljs-string">{</span>&lt;<span class="hljs-attr">ChartSkeleton</span> /&gt;</span>}&gt;
      <span class="hljs-tag">&lt;<span class="hljs-name">AnalyticsChart</span> /&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">Suspense</span>&gt;</span></span>
  );
}
</code></pre>
<p><strong>التقسيم القائم على التفاعل</strong> هو الشكل الأكثر جرأة. فلا تُحمَّل code إلا بعد إجراء مستخدم محدد—النقر على زر «Export to CSV»، أو فتح لوحة إعدادات متقدمة، أو المرور فوق تلميح يحتاج مكتبة تصيير غنية. ونمط <a href="https://www.patterns.dev/vanilla/import-on-interaction/">Import on Interaction</a> من Patterns.dev هو المرجع المعتمد هنا.</p>
<table>
<thead>
<tr>
<th>الاستراتيجية</th>
<th>متى تُحمَّل code</th>
<th>جيدة لـ</th>
</tr>
</thead>
<tbody>
<tr>
<td>قائمة على المسار</td>
<td>عند التنقّل</td>
<td>العروض المنفصلة، وأقسام الإدارة</td>
</tr>
<tr>
<td>قائمة على المكوّن</td>
<td>عند التركيب</td>
<td>التبويبات الثقيلة، والنوافذ المنبثقة، والمخططات</td>
</tr>
<tr>
<td>قائمة على التفاعل</td>
<td>عند إجراء المستخدم</td>
<td>أدوات التصدير، والحوارات المتقدمة</td>
</tr>
</tbody>
</table>
<h3 id="tree-shaking-pitfalls-مزالق-اهتزاز-الشجرة"><bdi>Tree shaking pitfalls </bdi>(مزالق اهتزاز الشجرة)</h3>
<p><strong>اهتزاز الشجرة</strong> (tree shaking) يزيل code غير القابلة للوصول بتحليل البنية الساكنة لاستيرادات وحدات ES. والمُجمِّعات مثل <a href="https://webpack.js.org/guides/tree-shaking/">webpack</a> وVite فعّالة في هذا، لكن مشاريع المؤسسات كثيرًا ما تعطّل هذا التحسين دون أن تدري.</p>
<p>والمتهم الأول هو <strong>الآثار الجانبية</strong>—شيفرة تفعل شيئًا عند استيرادها، مثل تعديل كائن <code>window</code> العام أو حقن أنماط. فإن لم تكن الوحدة نقية، فلن يستطيع المُجمِّع إزالتها بأمان حتى إن لم يُستخدم أي من صادراتها. و<a href="https://webpack.js.org/guides/tree-shaking/">دليل اهتزاز الشجرة</a> في webpack صريح: وسّم <strong>packages (الحزم)</strong> الداخلية بـ<code>&quot;sideEffects&quot;: false</code> في <code>package.json</code> كي يعلم المُجمِّع أن إزالة الصادرات غير المستخدمة آمنة.</p>
<p>والمتهم الثاني هو <strong>الملفات البرميلية</strong>—تلك الملفات <code>index.ts</code> التي تعيد تصدير كل شيء من حزمة. فحين تكتب <code>import { Button } from '@acme/ui'</code> ويعيد ذلك البرميل تصدير 200 مكوّن، فقد لا يستطيع المُجمِّع تقليم الـ199 الأخرى دون إعلانات صريحة للآثار الجانبية. وفي المستودعات الأحادية الكبيرة، الملفات البرميلية من أكثر أسباب توقّف اهتزاز الشجرة بهدوء.</p>
<h3 id="bundle-analysis-and-shared-chunks-تحليل-الحزمة-والقطع-المشتركة"><bdi>Bundle analysis and shared chunks </bdi>(تحليل الحزمة والقطع المشتركة)</h3>
<p>لا يمكنك تحسين ما لا تراه. أدوات مثل <code>webpack-bundle-analyzer</code> و<code>source-map-explorer</code> تمنحك خريطة بصرية لما في <strong>bundle (الحزمة)</strong> فعلًا. وفي تجربتي، في أول مرة تشغّل فيها فرق أحد هذه الأدوات على تطبيق مؤسسي ناضج، يشهق أحدهم. والاكتشاف واحد دائمًا: مكتبة لا يتذكّر أحد إضافتها، أو نسخة مكرّرة من شيء كان ينبغي أن يكون مشتركًا، أو اعتماد تطوير تسرّب إلى الإنتاج عن غير قصد.</p>
<p>وفي معماريات التطبيقات المتعددة أو <a href="https://stevekinney.com/courses/enterprise-ui/module-federation">الواجهات الدقيقة</a>، يصبح تحسين القطع المشتركة حاسمًا. فقسم «vendor» مشترك يمكن أن يحمل مكتبات مثل React، أو نظام التصميم لديك، أو أدوات مساعدة مشتركة. فينزّله المتصفح مرة واحدة، ويخزّنه مؤقتًا، ويعيد استخدامه عبر التطبيقات. وتغطي <a href="https://stevekinney.com/courses/enterprise-ui/module-federation">محاضرة Module Federation</a> التفاوض على الاعتمادات المشتركة بعمق—آلية <code>singleton</code> و<code>requiredVersion</code> ونطاق المشاركة التي تمنع تحميل خمس نسخ من React في الوقت نفسه.</p>
<h2 id="rendering-performance-أداء-التصيير"><bdi>Rendering performance </bdi>(أداء التصيير)</h2>
<p>حين تعرض واجهتك آلاف نقاط البيانات وتتعامل مع مئات التفاعلات في الجلسة، لم يعد أداء rendering متعلقًا بـ«أول رسم سريع» بل أصبح متعلقًا باستجابة مستدامة تحت الحمل.</p>
<h3 id="virtualization-المحاكاة-الافتراضية"><bdi>Virtualization </bdi>(المحاكاة الافتراضية)</h3>
<p>المقاربة الساذجة لتصيير شبكة بيانات من 50,000 صف هي إنشاء 50,000 عقدة DOM. فيقضي المتصفح وقته في تخطيط عناصر ورسمها وإعادة تدفّقها لا يستطيع المستخدم رؤيتها أصلًا. و<strong>المحاكاة الافتراضية</strong> (virtualization)—وتُسمى أيضًا التمرير النوافذي (windowing)—تصلح هذا بتصيير الصفوف المرئية حاليًا في إطار العرض فقط، مع ذاكرة مؤقتة صغيرة أعلى وأسفل للتمرير السلس.</p>
<p>مكتبات مثل <code>react-window</code> وTanStack Virtual توفّر البنية التحتية. وللشبكات المؤسسية المعقّدة ذات الأعمدة المثبّتة وارتفاعات الصفوف الديناميكية والتمرير الأفقي عبر مئات الأعمدة، كثيرًا ما ينتهي الفرق إلى تطبيقات مخصصة مضبوطة على شكل بياناتهم تحديدًا. وقد <a href="https://shopify.engineering/improving-shopify-app-s-performance">وثّق فريق هندسة Shopify هذه المقاربة</a>—فقد أعادوا كتابة شاشات رئيسية باستخدام عروض تمرير كسولة ورأوا انخفاضات في زمن التحميل تصل إلى 50% في صفحات الإدارة كثيفة البيانات.</p>
<p>القاعدة المعمارية بسيطة: إن كنت تصيّر قائمة بأكثر من بضع مئات من العناصر، فينبغي أن تحاكيها افتراضيًا. فلم يُصمَّم DOM للتعامل بكفاءة مع عشرات آلاف العقد، ولن تُصلح أي كمية من الحفظ الذاكري محرّك تخطيط يعيد حساب الهندسة لصفوف لن يمرّر المستخدم إليها أبدًا.</p>
<h3 id="re-render-prevention-and-scheduling-منع-إعادة-التصيير-والجدولة"><bdi>Re-render prevention and scheduling </bdi>(منع إعادة التصيير والجدولة)</h3>
<p>في شجرة مكوّنات معقّدة، قد يطلق تغيير حالة واحد في الجذر سلسلة متتالية من إعادات rendering حتى الأسفل. وأدوات المنع القياسية—<code>React.memo</code> و<code>useMemo</code> و<code>useCallback</code>—موجودة لقطع العمل غير الضروري بإبقاء تساوي المراجع في الخصائص. لكنها ليست مجانية. فالمقارنة نفسها لها كلفة، ولفّ كل مكوّن بـ<code>React.memo</code> دون قياس أداء أولًا هو تحسين سابق لأوانه يرتدي معطفًا.</p>
<p>والرافعة الأكثر إثارة هي <strong>الجدولة</strong>. فليس كل عمل يجب أن يحدث فورًا. و<code>requestIdleCallback</code> يتيح للمتصفح تنفيذ مهام خلفية—تسجيل القياس عن بعد، والجلب المسبق للبيانات، والتحديثات غير الحرجة للحالة—حين لا يكون مشغولًا بمعالجة إدخال المستخدم أو الرسوم المتحركة. وللحسابات الثقيلة مثل تحليل البيانات أو التصفية المعقّدة، فإن نقلها إلى <a href="https://stevekinney.com/courses/enterprise-ui/comlink">Web Workers</a> هو الخطوة الصحيحة. وتغطي <a href="https://stevekinney.com/courses/enterprise-ui/comlink">محاضرة Comlink</a> كيفية جعل ذلك الحدّ مريحًا.</p>
<p>والعتبة العملية 50 مللي ثانية. فأي حساب متزامن يستغرق أكثر من ذلك هو <strong>مهمة طويلة</strong> تُضعف INP. وإن كنت تحلّل ملف CSV، أو تشغّل فهرس بحث، أو تقيّم صيغ جداول بيانات، أو تولّد PDF في جهة العميل، فذلك العمل مكانه خارج الخيط الرئيسي.</p>
<h3 id="css-architecture-and-runtime-cost-معمارية-css-والكلفة-وقت-التشغيل"><bdi>CSS architecture and runtime cost </bdi>(معمارية CSS والكلفة وقت التشغيل)</h3>
<p>لاستراتيجية التنسيق لديك آثار وقت تشغيل تقلّل معظم الفرق من تقديرها. فمكتبات CSS-in-JS وقت التشغيل مثل styled-components وEmotion تنفّذ JavaScript لتوليد الأنماط وحقنها في DOM في كل تصيير. وهذا مقبول في معدّلات التفاعل المعتدلة، لكن في تطبيقات المؤسسات ذات إعادات rendering العالية التكرار—شبكة بيانات حيّة، أو واجهة تداول، أو أي شيء يتحدّث عشرات المرات في الثانية—تصبح الكلفة التراكمية مرئية.</p>
<p>أما استخلاص CSS الساكن وحلول CSS-in-JS وقت الترجمة مثل Vanilla Extract وLinaria فتولّد ملفات CSS قياسية وقت البناء. ومحرّك تحليل CSS في المتصفح محسّن بكثافة ومسرّع عتاديًا بطرق لا تتوفر في حقن الأنماط المدفوع بـJavaScript. ولتطبيقات المؤسسات التي تهمّ فيها إنتاجية rendering، تميل حلول وقت الترجمة إلى أن تكون الافتراضي الأفضل.</p>
<p>ليست هذه قاعدة شاملة. فإن لم يكن تطبيقك ذا تصيير عالي التكرار، فالفارق ضئيل. لكن إن كنت تنقّب عن التقطيع (jank) في عرض بيانات كثيف وتشغّل مكتبة CSS-in-JS وقت تشغيل، فقياس كلفة حقن الأنماط جدير بالتنفيذ قبل أن تبدأ إلقاء اللوم على React.</p>
<h2 id="network-optimization-تحسين-الشبكة"><bdi>Network optimization </bdi>(تحسين الشبكة)</h2>
<p>في مؤسسة موزّعة عالميًا، ليس كل مستخدميك على ألياف بسرعة جيجابت بجوار مركز البيانات. وتحسين الشبكة يدور حول تقليل كلفة الطلبات التي يجب أن تحدث وإلغاء الطلبات التي لا يجب أن تحدث.</p>
<h3 id="resource-hints-تلميحات-الموارد"><bdi>Resource hints </bdi>(تلميحات الموارد)</h3>
<p><strong>تلميحات الموارد</strong> تُخبر المتصفح مسبقًا بما سيحتاجه. فيُنشئ <code>preconnect</code> و<code>dns-prefetch</code> اتصالات مبكّرة بنطاقات حرجة—بوابة واجهة برمجة التطبيقات لديك، أو مزوّد الخطوط، أو شبكة توصيل المحتوى—فتكون عملية بحث DNS ومصافحة TLS قد تمّت بالفعل عند إطلاق أول طلب حقيقي. ويجلب <code>preload</code> الموارد ذات الأولوية العالية للصفحة الحالية. ويجلب <code>prefetch</code> الموارد المتوقّعة <em>للتنقّل التالي</em>.</p>
<p>وفي التطبيقات المثقلة بالوحدات، يستحق <code>modulepreload</code> أن تعرفه. فهو يطلب من المتصفح جلب وحدات ES <em>وتحليلها</em> على التوازي، متجنّبًا سلسلة الاعتماد التسلسلية التي تحدث حين يكتشف المتصفح كل <code>import</code> فقط بعد تقييم الوحدة السابقة.</p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">&quot;preconnect&quot;</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;https://api.example.com&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">&quot;modulepreload&quot;</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;/chunks/dashboard.js&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">&quot;prefetch&quot;</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;/chunks/settings.js&quot;</span> /&gt;</span>
</code></pre>
<p>والترتيب مهم. اربط مبكرًا النطاقات التي ستصل إليها بالتأكيد. واحمّل مسبقًا ما تحتاجه الصفحة الحالية. واجلب مسبقًا ما تحتاجه الصفحة التالية على الأرجح. وإن أخطأت في الأولوية، فستحرق عرض النطاق على عمليات جلب تخمينية بينما تنتظر الموارد الحرجة في الطابور.</p>
<h3 id="caching-strategies-استراتيجيات-التخزين-المؤقت"><bdi>Caching strategies </bdi>(استراتيجيات التخزين المؤقت)</h3>
<p>تمنحك <a href="https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API">عوامل الخدمة</a> وسيطًا شبكيًا قابلًا للبرمجة بين التطبيق والخادم. وهذه أهم ثلاث استراتيجيات تخزين مؤقت لتطبيقات المؤسسات:</p>
<ul>
<li><strong>stale-while-revalidate</strong> لقشور التطبيقات والأصول الساكنة. فيحصل المستخدم على إصابة فورية في الذاكرة المؤقتة بينما يجلب عامل الخدمة نسخة جديدة في الخلفية. وتحصل الزيارة التالية على النسخة المحدّثة. وهذا هو الوضع الأمثل لمعظم أصول واجهة المستخدم.</li>
<li><strong>cache-first</strong> للأصول غير القابلة للتغيير والمصحوبة بإصدار. فإذا احتوى اسم الملف على بصمة محتوى، فلن يتغيّر الملف أبدًا. قدّمه من الذاكرة المؤقتة إلى الأبد.</li>
<li><strong>network-first</strong> لبيانات الأعمال الحرجة. فالدقة أهم من السرعة. ولا ترجع إلى البيانات المخزّنة مؤقتًا إلا حين تكون الشبكة غير متاحة فعلًا.</li>
</ul>
<h3 id="http2-http3-and-cdn-http2-وhttp3-وشبكة-توصيل-المحتوى"><bdi>HTTP/2, HTTP/3, and CDN </bdi>(HTTP/2 وHTTP/3 وشبكة توصيل المحتوى)</h3>
<p>تتيح تعدّد الإرسال (multiplexing) في HTTP/2 للمتصفح إرسال طلبات متعددة عبر اتصال واحد، ما يعني أن ممارسة توزيع الأصول على نطاقات فرعية متعددة لشبكة توصيل المحتوى لم تعد ضرورية بل صارت مضادة للإنتاج—فكل نطاق إضافي يضيف بحث DNS ومصافحة TLS. ويحسّن HTTP/3 على هذا أكثر باستئناف الاتصال بلا جولات في QUIC.</p>
<p>وجدت Shopify أن توحيد المحتوى الساكن تحت نطاق واحد—بدلًا من استخدام نطاق فرعي منفصل <code>cdn.shopify.com</code>—حسّن TTFB بنسبة <a href="https://www.shopify.com/enterprise/blog/site-performance-page-speed-ecommerce">35% عالميًا</a> لأنه أزال كلفة DNS وTLS الإضافية وترك ترتيب الأولويات في HTTP/3 يقوم بعمله.</p>
<p>وللوحات معلومات وشاشات الإدارة الغنية بالصور، يقلّل التفاوض التلقائي على الصيغة (تقديم AVIF أو WebP بحسب دعم المتصفح) الحمولة البصرية دون أن يتطلب قرارات من المطوّرين لكل صورة.</p>
<h2 id="long-session-memory-hygiene-نظافة-الذاكرة-في-الجلسات-الطويلة"><bdi>Long-session memory hygiene </bdi>(نظافة الذاكرة في الجلسات الطويلة)</h2>
<p>هنا يتباعد أداء المؤسسات بأشد ما يكون عن تحسين واجهات المستهلكين. فتسريب ذاكرة طفيف لا يُرى في جلسة من ثلاث دقائق يصبح انهيار متصفح بعد ثماني ساعات. وقد <a href="https://web.dev/articles/effectivemanagement">أفاد فريق هندسة Gmail</a> أن إصلاح الذاكرات المؤقتة غير المحدودة، والاستدعاءات الراجعة المعلّقة، ومستمعي الأحداث المتسرّبين قلّل استخدام الذاكرة عند المئين 99 بنسبة 80%.</p>
<h3 id="common-leak-patterns-أنماط-التسريب-الشائعة"><bdi>Common leak patterns </bdi>(أنماط التسريب الشائعة)</h3>
<p><strong>عقد DOM المنفصلة</strong> هي عناصر أُزيلت من الصفحة المرئية لكن ما زالت مذكورة في متغيّر JavaScript أو مصفوفة أو خريطة. ولا يستطيع جامع المهملات استعادتها لأن code ما زالت تحتفظ بمرجع إليها، رغم أن لا شيء يصيّرها.</p>
<p><strong>التسريبات القائمة على الإغلاقات</strong> (closures) تحدث حين تلتقط دالة داخلية متغيّرًا كبيرًا من نطاقها الخارجي. فإن عاش ذلك الإغلاق أطول من المكوّن الذي أنشأه—بأن يُربط بمعالج حدث عام، أو يُخزَّن في ذاكرة مؤقتة على مستوى الوحدة، أو يُشار إليه بمؤقّت لم يُلغَ قط—بقي النطاق الملتقط كله حيًّا في الذاكرة.</p>
<p><strong>تراكم مستمعي الأحداث</strong> هو أخبث الأنماط. فالمستمعون المربوطون بـ<code>window</code> أو <code>document</code> ولا يُزالون قط يُبقون نطاق المكوّن كله حيًّا طوال عمر الصفحة. وفي تطبيق صفحة واحدة تُركَّب فيه المكوّنات وتُفكّ مع تنقّل المستخدم، فإن نسيان تنظيف <code>window.addEventListener('resize', ...)</code> في دالة تنظيف تأثير يعني أن كل زيارة لذلك المسار تضيف مستمعًا آخر لا يذهب أبدًا.</p>
<p>والأداة التشخيصية هي تبويب Memory في Chrome DevTools. التقط لقطات كومة قبل تسريب مشتبه به وبعده، وقارن بينها، وابحث عن الكائنات التي يستمر <strong>حجمها المحتفَظ به</strong>—أي الذاكرة التي ستتحرّر لو جُمع الكائن—في النمو. فإن تنقّلت إلى مسار، ثم ابتعدت عنه، وأجبرت جمع المهملات، ولم تعد الكومة إلى خط الأساس، فثمة شيء يحتفظ بمراجع لا ينبغي أن يحتفظ بها.</p>
<h3 id="garbage-collection-pressure-ضغط-جمع-المهملات"><bdi>Garbage collection pressure </bdi>(ضغط جمع المهملات)</h3>
<p>حتى بدون تسريبات، يمكنك إضعاف performance بتخصيص الكائنات والتخلّص منها بسرعة مفرطة. فجامع المهملات في V8 يستخدم استراتيجية أجيال—فعمليات جمع الجيل الفتيّ سريعة لكن متكرّرة، وعمليات جمع الجيل القديم شاملة لكنها تُجمّد الخيط الرئيسي. وكل تخصيص يقرّبك من توقّف GC. وإن أنشأ تطبيقك آلاف الكائنات قصيرة العمر وتخلّص منها كل ثانية—وهو شائع مع تحديثات الحالة عالية التكرار، أو أنماط البيانات غير القابلة للتغيير، أو الحفظ الذاكري المكثّف—فإن GC يعمل أكثر وتصبح التوقّفات ملحوظة بوصفها تقطيعًا.</p>
<p>والتخفيف العملي هو إبقاء مجموعات البيانات الكبيرة وغير التفاعلية خارج شجرة الحالة التفاعلية. فالسجلات التاريخية، وكائنات التهيئة المعقّدة، وبيانات المرجع التي لا تتغيّر—يمكن أن تسكن في <a href="https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API">IndexedDB</a> بدل مخزن حالة JavaScript. ولا يحتاج النظام التفاعلي إلى حمل إلا ما تصيّره واجهة المستخدم فعلًا. وكل ما عدا ذلك كلفة إضافية تجعل جامع المهملات يعمل بجهد أكبر مما ينبغي.</p>
<h2 id="microfrontend-specific-performance-الأداء-الخاص-بالواجهات-الدقيقة"><bdi>Microfrontend-specific performance </bdi>(الأداء الخاص بالواجهات الدقيقة)</h2>
<p>تضيف الواجهات الدقيقة تحديات أداء لا وجود لها في معمارية أحادية. وتغطي <a href="https://stevekinney.com/courses/enterprise-ui/module-federation">محاضرة Module Federation</a> نموذج التركيب؛ أما هذا القسم فيغطي آثار performance.</p>
<h3 id="bundle-duplication-ازدواج-الحزم"><bdi>Bundle duplication </bdi>(ازدواج الحزم)</h3>
<p>بدون تنسيق، تحزم كل واجهة دقيقة الاعتمادات المشتركة بشكل مستقل. فإن شحن ثلاثة تطبيقات بعيدة نسخة React خاصة بكل منها، نزّل المستخدم React ثلاث مرات. وتهيئة <code>shared</code> في Module Federation مع <code>singleton: true</code> هي التخفيف القياسي—فأول تطبيق بعيد يُحمَّل هو الذي يوفّر المكتبة، ويعيد الباقون استخدامها. ويغطي <a href="https://stevekinney.com/courses/enterprise-ui/module-federation#shared-dependencies-properly-understood">قسم الاعتمادات المشتركة</a> في محاضرة Module Federation الآلية.</p>
<p>والانضباط التنظيمي مهم بقدر أهمية التهيئة. فجمّع ترقيات اعتمادات المنصّة كي تنتقل مكتبات وقت التشغيل المشتركة انتقالًا ذرّيًا عبر التطبيقات البعيدة. واستخدم فحوص CI (أدوات مثل <code>syncpack</code> أو إعدادات إصدار مركزية) لالتقاط تباعد الإصدارات قبل نشره. وانشر لوحات معلومات لمواءمة الاعتمادات لترى الفرق أي التطبيقات البعيدة متأخّرة فترتّب الأولويات وفقًا لذلك. فتراجعات performance في المعماريات الموحّدة كثيرًا ما تكون إخفاقات في حوكمة الاعتمادات، لا إخفاقات في خوارزميات rendering.</p>
<h3 id="network-waterfalls-الشلالات-الشبكية"><bdi>Network waterfalls </bdi>(الشلالات الشبكية)</h3>
<p>إن حُمّل القشر، ثم اكتشف أنه يحتاج التطبيق البعيد A، فحمّله، فاكتشف هذا بدوره أنه يحتاج قطعة غير متزامنة، فحمّلها <em>هي</em>—فقد بنيت شلالًا تسلسليًا يجب أن يكتمل فيه كل طلب قبل أن يبدأ التالي. ومن التخفيفات تحميل سكربتات التطبيقات البعيدة كثيرة الطلب مسبقًا بـ<code>&lt;link rel=&quot;preload&quot;&gt;</code> في القشر، واستخدام بيان Module Federation 2.0 للتحميل المسبق المنسّق، وضمان أن تعدّد الإرسال في HTTP/2 نشط حتى تتشارك الطلبات المتوازية اتصالًا واحدًا على الأقل.</p>
<p>يُقال إن American Express فرضت موازنة صارمة قوامها نحو 250 كيلوبايت لكل واجهة دقيقة، مفروضة عبر externals والاستيرادات الديناميكية. ووضع موازنات أداء لكل تطبيق بعيد من أكثر الحواجز فعّالية ضد أن يصبح تطبيق فريق بعينه عبئًا على حمولة المنصّة كلها.</p>
<h3 id="streaming-ssr-and-partial-hydration-التصيير-من-الخادم-بالتدفق-والترطيب-الجزئي"><bdi>Streaming SSR and partial hydration </bdi>(التصيير من الخادم بالتدفق والترطيب الجزئي)</h3>
<p>تستطيع معماريات الواجهات الدقيقة المتقدّمة بثّ HTML مع تصيير القطع تدريجيًا—على غرار مقاربة Tailor من Zalando—فيرى المستخدمون المحتوى على مراحل بدل انتظار اكتمال كل تطبيق بعيد. ويضمن <strong>hydration (الترطيب)</strong> الجزئي أن الأجزاء التفاعلية فعلًا من الواجهة الدقيقة هي وحدها التي تشغّل JavaScript في جهة العميل، ما يقلّل كلفة التنفيذ الأولية. وتغطي <a href="https://stevekinney.com/courses/enterprise-ui/server-components-and-streaming">محاضرة مكوّنات الخادم والبثّ</a> نموذج البثّ الخاص بـReact، وتغطي <a href="https://stevekinney.com/courses/enterprise-ui/island-architecture">محاضرة معمارية الجزر</a> النمط الأوسع للترطيب الانتقائي.</p>
<h2 id="off-main-thread-architecture-معمارية-خارج-الخيط-الرئيسي"><bdi>Off-main-thread architecture </bdi>(معمارية خارج الخيط الرئيسي)</h2>
<p>أي حساب متزامن يستغرق أكثر من 50 مللي ثانية ينبغي أن يكون مرشّحًا لعامل ويب (Web Worker). وتطبيقات المؤسسات مليئة بالمرشّحين: تحليل CSV، وفهرسة البحث في جهة العميل، وخطوط تحويل البيانات، وتقييم صيغ جداول البيانات، وتوليد PDF.</p>
<p>يعمل العامل في خيط منفصل بحلقة أحداث خاصة به. ويبقى الخيط الرئيسي متجاوبًا لأن العمل الثقيل لا يمسّه أبدًا.</p>
<pre><code class="language-typescript"><span class="hljs-comment">// workers/csv-parser.worker.ts</span>
<span class="hljs-variable language_">self</span>.<span class="hljs-property">onmessage</span> = <span class="hljs-function">(<span class="hljs-params"><span class="hljs-attr">event</span>: <span class="hljs-title class_">MessageEvent</span>&lt;{ csv: <span class="hljs-built_in">string</span> }&gt;</span>) =&gt;</span> {
  <span class="hljs-keyword">const</span> rows = <span class="hljs-title function_">parseCSV</span>(event.<span class="hljs-property">data</span>.<span class="hljs-property">csv</span>);
  <span class="hljs-keyword">const</span> summary = <span class="hljs-title function_">computeAggregations</span>(rows);
  <span class="hljs-variable language_">self</span>.<span class="hljs-title function_">postMessage</span>({ rows, summary });
};

<span class="hljs-comment">// components/DataImport.tsx</span>
<span class="hljs-keyword">const</span> worker = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Worker</span>(<span class="hljs-keyword">new</span> <span class="hljs-title function_">URL</span>(<span class="hljs-string">&#x27;../workers/csv-parser.worker.ts&#x27;</span>, <span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">url</span>));
worker.<span class="hljs-title function_">postMessage</span>({ <span class="hljs-attr">csv</span>: rawFileContent });
worker.<span class="hljs-property">onmessage</span> = <span class="hljs-function">(<span class="hljs-params">event</span>) =&gt;</span> {
  <span class="hljs-title function_">setTableData</span>(event.<span class="hljs-property">data</span>.<span class="hljs-property">rows</span>);
};
</code></pre>
<p>ويمدّ <code>SharedWorker</code> هذا إلى الحالات التي تحتاج فيها علامات تبويب متعددة أو واجهات دقيقة متعددة العملية الخلفية نفسها—مدير اتصال WebSocket، أو فهرس بحث مشترك، أو طبقة مزامنة حالة بين علامات التبويب. وفي المعماريات الموحّدة، يستطيع <code>SharedWorker</code> إبقاء اتصال WebSocket واحد بالخادم الخلفي بدل أن يفتح كل تطبيق بعيد اتصاله الخاص.</p>
<p>وتغطي <a href="https://stevekinney.com/courses/enterprise-ui/comlink">محاضرة Comlink</a> كيفية تحويل طقوس <code>postMessage</code> الخام إلى واجهة برمجة مريحة على غرار RPC، بما في ذلك <code>transfer()</code> لتسليم الوسائط الكبيرة دون نسخ، و<code>proxy()</code> لتمرير الاستدعاءات الراجعة عبر الحدّ.</p>
<h2 id="case-studies-دراسات-حالة"><bdi>Case studies </bdi>(دراسات حالة)</h2>
<h3 id="netflix">Netflix</h3>
<p>حسّنت Netflix صفحة الهبوط الخاصة بغير المسجّلين بإزالة React من جهة العميل كليًا والانتقال إلى JavaScript العادي. وظلّ React يعمل على الخادم لتجربة المطوّرين وللتصيير من الخادم، لكن إزالة إطار العمل من جهة العميل قلّصت الـ bundle بمقدار 200 كيلوبايت و<a href="https://medium.com/dev-channel/a-netflix-web-performance-case-study-c0bcde26a9d9">حسّنت زمن الوصول إلى التفاعل بنسبة 50%</a>. وللخطوات اللاحقة في مسار التسجيل، استخدموا الجلب المسبق بـXHR لتنزيل تطبيق React في الخلفية بينما كان المستخدم ما زال يقرأ صفحة الهبوط. والدرس ليس «لا تستخدم React». بل إن صفحة الهبوط والتطبيق سياقا أداء مختلفان، ومعاملتهما بالطريقة نفسها فرصة مهدرة.</p>
<h3 id="walmart">Walmart</h3>
<p>تتعامل Walmart Global Tech مع performance كمقياس نجمي شمالي و<a href="https://medium.com/walmartglobaltech/walmart-journey-to-optimize-web-performance-and-drive-business-growth-c3bec8d7780b">تركّز على المئين 75</a> بدل الوسيط أو المتوسط، لأن المتوسطات تخفي الألم. ويتضمن نموذج حوكمتهم فحوص أداء على مستوى طلب السحب في CI، ومراقبة كناري لـINP في الإنتاج (لأن INP يتطلب تفاعلات مستخدم حقيقية ولا يمكن قياسه اصطناعيًا)، وتنبيهًا في الزمن الحقيقي. ويساهم آلاف المطوّرين في المنصّة، وحوكمة performance هي ما يمنع الإجمالي من التباعد.</p>
<h3 id="shopify">Shopify</h3>
<p>أعاد فريق هندسة Shopify كتابة شاشات إدارية رئيسية حول عروض تمرير كسولة وتخطيط ذكي، <a href="https://shopify.engineering/improving-shopify-app-s-performance">محققًا تصييرات أولية أسرع بفارق كبير</a> للصفحات كثيفة البيانات. كما وحّدوا الأصول الساكنة تحت نطاق واحد بدل نطاق فرعي منفصل لشبكة توصيل المحتوى، مستفيدين من أولويات HTTP/3 ومزيلين زمن استجابة عمليات DNS الإضافية ومصافحات TLS. وكانت النتيجة <a href="https://www.shopify.com/enterprise/blog/site-performance-page-speed-ecommerce">تحسّنًا بنسبة 35% في TTFB عالميًا</a>. وكان performance المُدرك—أي مدى سرعة <em>إحساس</em> التطبيق—هدفهم الصريح للتحسين، لا مجرد السرعة التي تقول المقاييس الاصطناعية إنه عليها.</p>
<h2 id="the-organizational-part-الجانب-التنظيمي"><bdi>The organizational part </bdi>(الجانب التنظيمي)</h2>
<p>تتآكل التحسينات التقنية بلا دعم تنظيمي. فموازنات performance مكانها CI. واختبارات تراجع الذاكرة مكانها عملية الإصدار. وبيانات performance مكانها لوحات المعلومات التجارية، لا لوحات الهندسة وحدها.</p>
<p>بنَت Farfetch «حاسبة الحالة التجارية لسرعة الموقع» التي تتيح لمديري المنتجات تقدير أثر تغييرات performance على الإيرادات—محوّلةً السرعة من شأن تقني إلى أولوية تجارية. وتُجري Walmart مراجعات أسبوعية للتميّز التشغيلي يكون فيها performance مرئيًا للقيادة. والنمط واحد في كل مكان ينجح فيه: يجب أن يكون performance وظيفة أحدهم، ويجب أن تكون المقاييس مفهومة لمن لا يقرؤون مخططات اللهب.</p>
<p>وتغطي <a href="https://stevekinney.com/courses/enterprise-ui/performance-budgets">محاضرة موازنات الأداء</a> الآلية—موازنات الميدان، وموازنات المختبر، وموازنات الأصول، والفرض في CI بـLighthouse CI، وكيفية بناء عتبات صارمة بما يكفي لمنع التباعد دون أن تكون هشّة إلى حدّ يجعل الفرق تمدّ يدها إلى <code>--no-verify</code>.</p>
<h2 id="the-short-version-النسخة-المختصرة"><bdi>The short version </bdi>(النسخة المختصرة)</h2>
<p>أداء واجهات المؤسسات لعبة طويلة. فالرسم الأول مهم، لكن التفاعل رقم 10,000 مهم أيضًا. وإدارة الذاكرة تهمّ بقدر ما يهمّ حجم الـ bundle. والحوكمة التنظيمية تهمّ بقدر ما يهمّ التحسين التقني.</p>
<p>قِس في الميدان <em>و</em>المختبر. وقسّم الـ bundles عند حدود المسار والمكوّن والتفاعل. وحاكِ مجموعات البيانات الكبيرة افتراضيًا. وانقل الحسابات الثقيلة خارج الخيط الرئيسي. وأبقِ البيانات غير التفاعلية خارج شجرة الحالة التفاعلية. ونسّق الاعتمادات المشتركة عبر التطبيقات البعيدة الموحّدة. وضع موازنات، وافرضها في CI، واجعل الأرقام مرئية لمن يستطيع ترتيب أولويات العمل.</p>
<p>التطبيقات التي تبقى سريعة هي التي يُعامَل فيها performance كقيد مستمر—مدمج في المعمارية، ومفروض في خط الأنابيب، ومرئي في الثقافة—لا كمبادرة ربع سنوية تُنتج عرضًا تقديميًا ثم تتبخّر بهدوء.</p>
<hr>
<h2 id="tldr-الخلاصة-السريعة"><bdi>TL;DR </bdi>(الخلاصة السريعة)</h2>
<h3 id="performance-in-enterprise-context-الأداء-في-سياق-المؤسسات"><bdi>Performance in enterprise context </bdi>(الأداء في سياق المؤسسات)</h3>
<blockquote>
<p>أداء المؤسسات ≠ أداء المستهلكين.</p>
</blockquote>
<ul>
<li>تطبيقات المستهلكين تحسّن للزيارة الأولى (LCP، FCP).</li>
<li>تطبيقات المؤسسات تحسّن <em>للجلسات الطويلة</em> — فالمستخدمون يبقون ساعات.</li>
</ul>
<p><strong>هموم خاصة بالمؤسسات:</strong></p>
<ul>
<li><strong>تسريبات الذاكرة</strong> — عقد DOM منفصلة، وتسريبات قائمة على الإغلاقات، وتراكم مستمعي الأحداث.</li>
<li><strong>عواصف إعادة rendering</strong> — شبكات بيانات كثيفة تتحدّث كل بضع ثوانٍ.</li>
<li><strong>ازدواج الـ bundles</strong> — تطبيقات بعيدة متعددة تشحن المكتبة نفسها.</li>
<li><strong>الشلالات الشبكية</strong> — يُحمَّل التطبيق البعيد A → يكتشف أنه يحتاج التطبيق البعيد B → يحمّل التطبيق البعيد B.</li>
</ul>
<hr>
<h3 id="code-splitting-strategies-استراتيجيات-تقسيم-الشيفرة-1"><bdi>Code splitting strategies </bdi>(استراتيجيات تقسيم الشيفرة)</h3>
<blockquote>
<p>ثلاثة مستويات من التقسيم للواجهات الدقيقة.</p>
</blockquote>
<table>
<thead>
<tr>
<th>المستوى</th>
<th>الكيفية</th>
<th>متى تُحمَّل</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>قائمة على المسار</strong></td>
<td>كل مسار قطعة تُحمَّل بكسل</td>
<td>عند التنقّل</td>
</tr>
<tr>
<td><strong>قائمة على المكوّن</strong></td>
<td>المكوّنات الثقيلة تُفصل خارجًا</td>
<td>عند الظهور / التفاعل</td>
</tr>
<tr>
<td><strong>قائمة على التفاعل</strong></td>
<td>تُحمَّل code عند إجراء المستخدم</td>
<td>عند النقر أو المرور أو التمرير</td>
</tr>
</tbody>
</table>
<ul>
<li><strong>فخ الملف البرميلي:</strong> ملف <code>index.ts</code> يعيد تصدير كل شيء يُبطل اهتزاز الشجرة. استورد مباشرةً من الوحدة.</li>
<li><strong>القطع المشتركة:</strong> هيئ المُجمِّع لاستخلاص الاعتمادات المشتركة في قطع مشتركة عبر التطبيقات البعيدة.</li>
<li>استخدم <code>modulepreload</code> للتطبيقات البعيدة الموحّدة الحرجة التي سيحتاجها المستخدم على الأرجح.</li>
</ul>
`,i={book:e,chapter:n,chapterTitle:t,slug:s,title:a,headings:r,html:o};export{e as book,n as chapter,t as chapterTitle,i as default,r as headings,o as html,s as slug,a as title};
