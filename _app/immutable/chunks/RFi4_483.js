const t="kinney",n="enterprise-ui",e="واجهات المؤسسات",r="organizational-patterns-and-team-topology",o="الأنماط التنظيمية وبنية الفرق",i=[{depth:2,id:"conways-law-for-real-this-time-قانون-كونوي-بجد-هذه-المرة",text:"Conway's Law, for real this time (قانون كونوي، بجد هذه المرة)"},{depth:3,id:"the-inverse-conway-maneuver-المناورة-العكسية-لكونوي",text:"The Inverse Conway Maneuver (المناورة العكسية لكونوي)"},{depth:2,id:"team-topologies-بنية-الفرق",text:"Team topologies (بنية الفرق)"},{depth:3,id:"cognitive-load-as-a-design-constraint-الحمل-المعرفي-كقيد-تصميمي",text:"Cognitive load as a design constraint (الحمل المعرفي كقيد تصميمي)"},{depth:3,id:"the-four-team-types-أنواع-الفرق-الأربعة",text:"The four team types (أنواع الفرق الأربعة)"},{depth:3,id:"three-interaction-modes-أنماط-التفاعل-الثلاثة",text:"Three interaction modes (أنماط التفاعل الثلاثة)"},{depth:2,id:"ownership-models-نماذج-الملكية",text:"Ownership models (نماذج الملكية)"},{depth:3,id:"horizontal-layer-ownership-الملكية-الأفقية-بالطبقات",text:"Horizontal layer ownership (الملكية الأفقية بالطبقات)"},{depth:3,id:"vertical-slice-ownership-الملكية-العمودية-بالشريحة",text:"Vertical slice ownership (الملكية العمودية بالشريحة)"},{depth:3,id:"hybrid-models-النماذج-الهجينة",text:"Hybrid models (النماذج الهجينة)"},{depth:2,id:"the-platform-team-in-microfrontend-architectures-فريق-المنصة-في-معماريات-الواجهات-المصغرة",text:"The platform team in microfrontend architectures (فريق المنصة في معماريات الواجهات المصغّرة)"},{depth:2,id:"decision-making-without-a-chief-architect-اتخاذ-القرار-بلا-معماري-رئيسي",text:"Decision-making without a chief architect (اتخاذ القرار بلا معماري رئيسي)"},{depth:3,id:"architecture-decision-records-سجلات-قرارات-المعمارية",text:"Architecture decision records (سجلات قرارات المعمارية)"},{depth:3,id:"the-rfc-process-عملية-طلبات-التعليقات",text:"The RFC process (عملية طلبات التعليقات)"},{depth:2,id:"inner-source-for-frontend-infrastructure-المصدر-الداخلي-لبنية-الواجهة-الأمامية-التحتية",text:"Inner-source for frontend infrastructure (المصدر الداخلي لبنية الواجهة الأمامية التحتية)"},{depth:3,id:"making-it-work-جعله-ينجح",text:"Making it work (جعله ينجح)"},{depth:3,id:"the-30-day-warranty-ضمان-الثلاثين-يوما",text:"The 30-day warranty (ضمان الثلاثين يومًا)"},{depth:2,id:"guilds-chapters-and-communities-of-practice-النقابات-والفصول-ومجتمعات-الممارسة",text:"Guilds, chapters, and communities of practice (النقابات والفصول ومجتمعات الممارسة)"},{depth:2,id:"technical-leadership-without-direct-authority-القيادة-التقنية-بلا-سلطة-مباشرة",text:"Technical leadership without direct authority (القيادة التقنية بلا سلطة مباشرة)"},{depth:2,id:"measuring-whether-any-of-this-works-قياس-ما-إذا-كان-أي-من-هذا-ينجح",text:"Measuring whether any of this works (قياس ما إذا كان أي من هذا ينجح)"},{depth:3,id:"dora-metrics-for-frontend-مقاييس-dora-للواجهة-الأمامية",text:"DORA metrics for frontend (مقاييس DORA للواجهة الأمامية)"},{depth:3,id:"architectural-fitness-functions-دوال-اللياقة-المعمارية",text:"Architectural fitness functions (دوال اللياقة المعمارية)"},{depth:3,id:"developer-experience-surveys-استبيانات-تجربة-المطور",text:"Developer experience surveys (استبيانات تجربة المطوّر)"},{depth:2,id:"technical-debt-versus-architecture-debt-الدين-التقني-مقابل-دين-المعمارية",text:"Technical debt versus architecture debt (الدين التقني مقابل دين المعمارية)"},{depth:3,id:"advocating-for-foundational-work-الدفاع-عن-العمل-التأسيسي",text:"Advocating for foundational work (الدفاع عن العمل التأسيسي)"},{depth:2,id:"case-studies-دراسات-حالة",text:"Case studies (دراسات حالة)"},{depth:3,id:"vercel-vertical-splits-in-a-monorepo-vercel-التقسيم-العمودي-في-مستودع-أحادي",text:"Vercel: vertical splits in a monorepo (Vercel: التقسيم العمودي في مستودع أحادي)"},{depth:3,id:"spotify-what-actually-happened-spotify-ما-حدث-فعلا",text:"Spotify: what actually happened (Spotify: ما حدث فعلًا)"},{depth:3,id:"shopify-platform-of-platforms-shopify-منصة-المنصات",text:"Shopify: platform of platforms (Shopify: منصة المنصات)"},{depth:2,id:"putting-it-all-together-تجميع-الصورة-كاملة",text:"Putting it all together (تجميع الصورة كاملة)"},{depth:2,id:"tldr-الخلاصة-السريعة",text:"TL;DR (الخلاصة السريعة)"},{depth:3,id:"conways-law-قانون-كونوي",text:"Conway's Law (قانون كونوي)"},{depth:3,id:"four-team-topologies-بنية-الفرق-الأربع",text:"Four team topologies (بنية الفرق الأربع)"},{depth:3,id:"architecture-decision-records-سجلات-قرارات-المعمارية-1",text:"Architecture decision records (سجلات قرارات المعمارية)"},{depth:3,id:"measuring-what-matters-قياس-ما-يهم",text:"Measuring what matters (قياس ما يهم)"}],s=`<p>يمكنك أن تمضي أسابيع في تصميم حدّ الواجهة المصغّرة المثالي. وأن ترسم أنظف رسم اعتمادات رآه أحد. ثم يلتفّ المخطط التنظيمي حول معماريتك كما يجد الماء شقوقًا في الخرسانة.</p>
<p>تطرّقنا إلى <a href="https://stevekinney.com/courses/enterprise-ui/monoliths-microfrontends-and-monorepos">قانون كونوي في المقدمة</a> — فكرة أن حدود البرمجيات تميل إلى محاكاة حدود التواصل. لكن ذلك كان فقرة واحدة. وهذا الموضوع يستحق أكثر، لأن أكثر قرارات المعمارية أثرًا التي ستتخذها ليست عن الحازمات أو الأطر، بل عن <em>الناس</em>. فكيف تُبنى <strong>teams (الفرق)</strong>، وكيف تتواصل، وأين تقع <strong>ownership (الملكية)</strong>، وكيف تُوثَّق <strong>decisions (القرارات)</strong> — هذه القوى تشكّل معمارية واجهتك الأمامية أكثر مما سيفعله أي اختيار تقني.</p>
<h2 id="conways-law-for-real-this-time-قانون-كونوي-بجد-هذه-المرة"><bdi>Conway's Law, for real this time </bdi>(قانون كونوي، بجد هذه المرة)</h2>
<p>نشر Melvin Conway ملاحظته عام 1968: المنظمات التي تصمّم أنظمة مقيّدة بإنتاج تصميمات تنسخ بنى تواصلها. و<a href="https://martinfowler.com/bliki/ConwaysLaw.html">مقال Martin Fowler</a> يشحذ الآلية — فالارتباط البرمجي <em>مُمكَّن ومشجَّع</em> بالتواصل البشري. فإن جلس مطوّران جنبًا إلى جنب، صارت وحداتهما مترابطة عبر افتراضات مشتركة وأحاديث الممرات. وإن تعذّر عليهما التحدث بسهولة، بقيت شيفرتهما غير مترابطة افتراضيًا.</p>
<p>وهذا ليس استعارة، بل قيد بنيوي.</p>
<pre><code>graph LR
  subgraph &quot;Org Chart&quot;
    FE[Frontend Team]
    BE[Backend Team]
    Infra[Infrastructure Team]
  end
  subgraph &quot;Architecture&quot;
    UI[Monolithic UI Layer]
    API[Monolithic API Layer]
    Ops[Monolithic Ops Layer]
  end
  FE -.-&gt;|&quot;mirrors&quot;| UI
  BE -.-&gt;|&quot;mirrors&quot;| API
  Infra -.-&gt;|&quot;mirrors&quot;| Ops
</code></pre>
<p>قارنت دراسة من كلية هارفارد للأعمال قواعد شيفرة أنتجتها فرق متجاورة مترابطة ترابطًا وثيقًا بقواعد أنتجتها مجتمعات مفتوحة المصدر موزّعة. فأنتجت teams المترابطة ترابطًا وثيقًا أنظمة أحادية. وأنتجت المجتمعات المتراخية الترابط معماريات معيارية مفكّكة. المسألة نفسها، وبنية تواصل مختلفة، وشكل شيفرة مختلف.</p>
<p>وأكثر أنماط الفشل شيوعًا في منظمات الواجهة الأمامية هو <strong>بنية teams القائمة على الطبقات</strong>: فريق للواجهة الأمامية، وفريق للخلفية، وفريق لقاعدة البيانات، وفريق للبنية التحتية. فكل ميزة تتطلب تنسيقًا عابرًا للفرق. وكل تذكرة تتنقل بين لوحات Jira. وكل اجتماع يومي يتضمن عبارة «نحن متوقفون في انتظار فريق الواجهة البرمجية». ويسمي Fowler هذا فخ <em>PresentationDomainDataLayering</em> — فالمعمارية سليمة تقنيًا، لكنها تصارع الطريقة التي تحتاج الميزات فعلًا إلى أن تُسلَّم بها.</p>
<p>ولم تكن قاعدة البيتزتين في Amazon فضولًا إداريًا، بل استراتيجية معمارية متعمّدة. فـ teams الصغيرة المستقلة تنتج خدمات صغيرة قابلة للنشر باستقلال لأنها <em>لا تستطيع التواصل بعضها مع بعض إلا عبر واجهات برمجية صريحة</em>، لا عبر أحاديث الممرات. فتحوّل قانون كونوي من قيد إلى أداة.</p>
<blockquote>
<p><strong>توقع الأنظمة الفرعية الستة</strong></p>
<p>يوثّق Fowler حكاية معبّرة: قائد تقني عُيّن معماريًا لمشروع موزّع من ستة فرق أدرك الواقع التنظيمي فورًا قبل أن يكتب سطرًا من التصميم — «سيكون هناك ستة أنظمة فرعية رئيسية. لا فكرة لديّ عمّا ستكون، لكن سيكون هناك ستة منها.»</p>
</blockquote>
<h3 id="the-inverse-conway-maneuver-المناورة-العكسية-لكونوي"><bdi>The Inverse Conway Maneuver </bdi>(المناورة العكسية لكونوي)</h3>
<p>فإن كانت البنية التنظيمية تفرض المعمارية، فالخطوة التالية البديهية هي تصميم البنية التنظيمية <em>أولًا</em> وترك المعمارية تتبعها. وتلك هي <strong>المناورة العكسية لكونوي</strong> — مصطلح صاغه Jonny LeRoy وMatt Simons عام 2010 وأُضيف إلى <a href="https://www.thoughtworks.com/radar/techniques/inverse-conway-maneuver">رادار التقنية عند ThoughtWorks</a> عام 2014.</p>
<p>فبدل أن ترسم مخطط معمارية وتأمل أن تتوافق المنظمة معه، تعيد تشكيل حدود teams وأنماط التواصل لإنتاج المعمارية التي تريدها. وإن كان الهدف منصة معيارية متراخية الترابط، فأنت تبتعد عن نموذج المصفوفة الذي يفرض عشرات عمليات التسليم، وتوائم بدلًا من ذلك فرقًا صغيرة متعددة التخصصات مع تدفقات قيمة من الطرف إلى الطرف.</p>
<pre><code>graph TD
  subgraph &quot;Before: Layer Teams&quot;
    direction LR
    FE2[Frontend Team] --&gt; BE2[Backend Team] --&gt; DB2[Database Team]
  end
  subgraph &quot;After: Stream-Aligned Teams&quot;
    direction LR
    SA1[Search Team&lt;br/&gt;UI + API + Data]
    SA2[Checkout Team&lt;br/&gt;UI + API + Data]
    SA3[Catalog Team&lt;br/&gt;UI + API + Data]
  end
  FE2 -.-&gt;|&quot;Inverse Conway&lt;br/&gt;Maneuver&quot;| SA1
</code></pre>
<p>وثّقت ThoughtWorks ذلك عمليًا في منظمة فيها 150 مطوّرًا تواجه تباطؤًا في سرعة التطوير بعد تحوّل سابق فاشل. وكان التدخل اجتماعيًا-تقنيًا صراحةً — فتغيّرت تسليمات المنتج، والتصميم التنظيمي، ونموذج التشغيل معًا. وبدأوا بفريق أو ثلاثة فرق رائدة تقدّم قيمة تدريجية، ثم توسّعوا بناءً على ما نجح فعلًا، لا بناءً على ضغط تنظيمي.</p>
<p>ونمط الفشل الحاسم، حسب Fowler: إن كان لديك نظام قائم بمعمارية جامدة تريد تغييرها، فلن يكون تغيير المخطط التنظيمي إصلاحًا فوريًا. والأرجح أن ينتج عدم توافق بين المطوّرين والشيفرة يضيف <em>مزيدًا</em> من الاحتكاك. فالمناورة العكسية لكونوي تتطلب ترحيلًا تدريجيًا صبورًا، لا إعادة تنظيم كاسحة دفعة واحدة.</p>
<h2 id="team-topologies-بنية-الفرق"><bdi>Team topologies </bdi>(بنية الفرق)</h2>
<p>يوفّر <a href="https://teamtopologies.com/key-concepts">إطار Team Topologies</a>، من Matthew Skelton وManuel Pais، مفردات منظمة لتنظيم فرق الهندسة على نحو يحسّن سرعة تدفّق التسليم. وحجتهم المركزية أن معظم الاحتكاك التنظيمي ليس مشكلة أشخاص — بل مشكلة بنيوية. فـ teams تُمنح مسؤوليات أكثر من اللازم، ودعمًا أقل من اللازم، وواجهات غير واضحة مع teams الأخرى. والنتيجة هي الحمل المعرفي الزائد.</p>
<h3 id="cognitive-load-as-a-design-constraint-الحمل-المعرفي-كقيد-تصميمي"><bdi>Cognitive load as a design constraint </bdi>(الحمل المعرفي كقيد تصميمي)</h3>
<p>يكيّف Skelton وPais نظرية الحمل المعرفي من علم النفس التربوي ويطبقانها على مستوى team. وثلاثة أنواع من الحمل تهمّ:</p>
<ul>
<li><strong>الحمل الجوهري</strong>: التعقيد الكامن في المجال نفسه — ما الذي يبنيه team</li>
<li><strong>الحمل الدخيل</strong>: التعقيد العارض من البيئة والأدوات — إعداد <strong>deployment (النشر)</strong>، وتضارب الأدوات، وصيانة خط أنابيب البناء</li>
<li><strong>الحمل المثمر</strong>: التفكير المطلوب لحل مشكلات المجال الجديدة — حيث تُخلَق القيمة الفعلية</li>
</ul>
<p>والوصفة التنظيمية: قلّل الحمل الجوهري عبر حدود مجالات جيدة، و<em>أزِل</em> الحمل الدخيل عبر خدمات المنصة والأتمتة، وزِد الحمل المثمر إلى أقصى حد. وعندما تقول teams «هناك أكثر مما نستطيع التعامل معه»، فالعرَض دائمًا تقريبًا حمل دخيل مرتفع يزاحم الحمل المثمر.</p>
<p>فريق واجهة أمامية مضطر أيضًا إلى إدارة إعداد Kubernetes الخاص به، وبناء خط أنابيب الملاحظة الخاص به، والتفاوض على إعداد شبكة توصيل المحتوى، وصيانة خط أنابيب CI/CD الخاص به — يحمل حملًا دخيلًا هائلًا. أما فريق منصة يوفّر deployment كخدمة والملاحظة كخدمة فيتيح لذلك team التركيز على بناء المنتج.</p>
<h3 id="the-four-team-types-أنواع-الفرق-الأربعة"><bdi>The four team types </bdi>(أنواع الفرق الأربعة)</h3>
<pre><code>graph TB
  subgraph &quot;Team Topologies&quot;
    SA[&quot;Stream-Aligned Team&lt;br/&gt;(primary value delivery)&quot;]
    PT[&quot;Platform Team&lt;br/&gt;(internal infrastructure)&quot;]
    EN[&quot;Enabling Team&lt;br/&gt;(capability transfer)&quot;]
    CS[&quot;Complicated-Subsystem Team&lt;br/&gt;(specialist domain)&quot;]
  end

  PT --&gt;|&quot;X-as-a-Service&quot;| SA
  EN --&gt;|&quot;Facilitation&quot;| SA
  CS --&gt;|&quot;X-as-a-Service&quot;| SA
  EN -.-&gt;|&quot;Collaboration&lt;br/&gt;(temporary)&quot;| SA
</code></pre>
<p><strong>teams المحاذية للتدفق</strong> هي نوع team الأساسي. وكل واحد منها مخصص لتدفق مستمر من العمل من مجال تجاري بعينه — شريحة من قيمة المستخدم من الطرف إلى الطرف بلا عمليات تسليم مطلوبة. وفي هندسة الواجهة الأمامية، قد يملك فريق محاذٍ للتدفق تجربة الدفع كاملة: واجهة المستخدم، وطبقة تكامل الواجهة البرمجية، واختبار A/B، والملاحظة. وهذا هو نموذج «أنت تبنيه، وأنت تشغّله»، وهو يناظر مباشرة <a href="https://stevekinney.com/courses/enterprise-ui/monoliths-microfrontends-and-monorepos">الواجهات المصغّرة العمودية</a>.</p>
<p><strong>فرق المنصة</strong> توفّر بنية تحتية مشتركة كمنتج داخلي. وفي مجال الواجهة الأمامية، تشمل «المنصة» عادةً <a href="https://stevekinney.com/courses/enterprise-ui/design-system-governance">نظام التصميم</a>، وأدوات البناء، وحزم تطوير الملاحظة، ومكتبات الأدوات المساعدة المشتركة. والقيد الجوهري: على فرق المنصة أن تعامل teams المحاذية للتدفق <em>عملاء</em>. فتوفير الكثير يُغرق teams المستهلكة، وتوفير القليل يدفعها إلى بناء حلولها الخاصة.</p>
<p><strong>teams التمكينية</strong> تتكوّن من متخصصين يسدّون فجوات المعرفة. وهي تعمل مرشدًا مؤقتًا — فتساعد teams المحاذية للتدفق على تبنّي تقنيات جديدة مثل الترحيل من Angular إلى React، أو تنفيذ معايير وصول متقدمة. وبخلاف فرق المنصة التي توفّر خدمات طويلة الأمد، تنسحب teams التمكينية متى صار team المحاذي للتدفق مكتفيًا بذاته. فهذا تسهيل، لا تملك.</p>
<p><strong>فرق الأنظمة الفرعية المعقّدة</strong> تدير مجالات شديدة التعقيد التقني بحيث تتطلب خبرة تخصصية. ومن أمثلتها الشائعة في الواجهة الأمامية فرق تملك محرّكات التعاون الفوري (CRDTs وWebSockets)، أو مكتبات تصوير البيانات المعقّدة (D3.js وWebGL)، أو بنية تحتية متخصصة لإمكانية الوصول. وبعزل هذا التعقيد، تضمن المؤسسة أن هذه المكوّنات الحرجة تصونها أيدٍ خبيرة بينما يستهلكها الآخرون كواجهات مستقرة.</p>
<h3 id="three-interaction-modes-أنماط-التفاعل-الثلاثة"><bdi>Three interaction modes </bdi>(أنماط التفاعل الثلاثة)</h3>
<p>يعرّف الإطار ثلاث طرق تتفاعل بها teams:</p>
<ul>
<li><strong>التعاون</strong>: يعمل فريقان معًا عن قرب لفترة محدودة. نطاق ترددي عالٍ وكلفة عالية — ولا يمكن أن يستمر إلى ما لا نهاية. استخدمه لتأسيس قدرات جديدة، ثم انتقل إلى الخدمة بصيغة X-as-a-Service.</li>
<li><strong>الخدمة بصيغة X-as-a-Service</strong>: يوفّر فريق شيئًا ويستهلكه آخر عبر عقود واجهات برمجية واضحة وواجهات موثّقة. كلفة تنسيق منخفضة. وهذا هو الحال المستقر الذي يسعى التعاون إلى إنتاجه.</li>
<li><strong>التسهيل</strong>: يساعد فريق (عادةً تمكيني) فريقًا آخر على تطوير قدرة عبر التدريب أو الاقتران أو التضمين المؤقت. وشرط النجاح أن لا يحتاج team المُسهَّل إلى تسهيل بعد الآن.</li>
</ul>
<table>
<thead>
<tr>
<th>البنية</th>
<th>النمط في الواجهة الأمامية</th>
<th>التفاعل الأساسي</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>محاذية للتدفق</strong></td>
<td>واجهات مصغّرة عمودية، وتملك الـBFF</td>
<td>التعاون (مؤقت)</td>
</tr>
<tr>
<td><strong>المنصة</strong></td>
<td>نظام التصميم، وأدوات البناء، والمكتبات المشتركة</td>
<td>الخدمة بصيغة X-as-a-Service</td>
</tr>
<tr>
<td><strong>تمكينية</strong></td>
<td>ترحيلات التقنيات، وإرشاد إمكانية الوصول</td>
<td>التسهيل</td>
</tr>
<tr>
<td><strong>أنظمة فرعية معقّدة</strong></td>
<td>تصوير البيانات، والتعاون الفوري، وCRDTs</td>
<td>الخدمة بصيغة X-as-a-Service</td>
</tr>
</tbody>
</table>
<h2 id="ownership-models-نماذج-الملكية"><bdi>Ownership models </bdi>(نماذج الملكية)</h2>
<p>تعكس الطريقة التي ترسم بها منظمة حدودًا حول شيفرتها فلسفتها الجوهرية في التملك. وبصراحة، إنها تتنبأ بنحو 80% من الجدالات المعمارية التي ستقع في تلك الشركة.</p>
<h3 id="horizontal-layer-ownership-الملكية-الأفقية-بالطبقات"><bdi>Horizontal layer ownership </bdi>(الملكية الأفقية بالطبقات)</h3>
<p>النموذج التقليدي: فرق مقسّمة إلى «الواجهة الأمامية» و«الخلفية» و«العمليات». وهذا يعزّز خبرة تقنية عميقة داخل الطبقة، لكن كل ميزة تتطلب تنسيقًا عابرًا للفرق. وكل جلسة تخطيط سبرنت تتحول إلى مفاوضة عبر لوحات Jira. فالمعمارية تحاكي الطبقات، ووتيرة الإصدارات تحاكي عبء التنسيق — أي باختصار، بطيئة.</p>
<h3 id="vertical-slice-ownership-الملكية-العمودية-بالشريحة"><bdi>Vertical slice ownership </bdi>(الملكية العمودية بالشريحة)</h3>
<p>في هذا النموذج، تكون teams موائمة للمجال ومتعددة التخصصات. ففريق مسؤول عن «البحث» يملك كل ما يلزم لتصيير شريط البحث، وجلب النتائج عبر <a href="https://stevekinney.com/courses/enterprise-ui/backends-for-frontends">BFF</a>، وإدارة فهرس البحث الكامن. وهذا هو الدافع الأساسي وراء معماريات الواجهات المصغّرة، التي تفكّك التطبيق الأحادي إلى وحدات قابلة للنشر باستقلال.</p>
<pre><code>graph TB
  subgraph &quot;Horizontal Ownership&quot;
    direction LR
    FL[Frontend Layer Team]
    BL[Backend Layer Team]
    DL[Database Layer Team]
  end

  subgraph &quot;Vertical Ownership&quot;
    direction LR
    S1[Search Team&lt;br/&gt;Full Stack]
    S2[Checkout Team&lt;br/&gt;Full Stack]
    S3[Account Team&lt;br/&gt;Full Stack]
  end

  FL ---|&quot;every feature&lt;br/&gt;crosses all layers&quot;| BL
  BL ---|&quot;handoff&lt;br/&gt;bottleneck&quot;| DL

  S1 -.- S2
  S2 -.- S3
</code></pre>
<p>و<a href="https://vercel.com/blog/how-vercel-adopted-microfrontends">تبنّي Vercel للواجهات المصغّرة العمودية</a> دراسة حالة بارزة. فقد قسّموا تطبيق Next.js الأحادي إلى ثلاثة مجالات أساسية — التسويق، والتوثيق، ولوحة معلومات المُسجَّلين — فانخفضت أزمنة البناء إلى النصف وتبسّطت ownership. ويدير كل مجال منطقه وبياناته، ويتواصل مع الآخرين عبر حزم مشتركة محددة جيدًا في مستودع أحادي فقط. وكان الترحيل تدريجيًا: وُجدت الصفحات في التطبيق الأحادي الأصلي وفي الواجهة المصغّرة الجديدة في الوقت نفسه، مع رايات ميزات تتحكم بأي إصدار يتلقى الزيارات. ولم تُزل صفحة من التطبيق الأحادي إلا بعد أن خدم الإصدار الجديد زيارات حية أسبوعًا على الأقل بلا أخطاء.</p>
<p>ووجدت IKEA أن التقسيمات العمودية للفرق نجحت حتى نحو 10–12 شخصًا لكل فريق. فبهذا الحجم، استطاعت teams العمل باستقلال وـ deployment باستقلال. وأكبر من ذلك، بدأ عبء التنسيق يعود من جديد.</p>
<blockquote>
<p><strong>تجنّب التقسيم الطبقي للفرق في الواجهات المصغّرة</strong></p>
<p>إرشاد Martin Fowler مباشر: لا تنظّم teams بالطبقات التقنية عند تنفيذ الواجهات المصغّرة. فـ«فريق مكوّنات واجهة المستخدم» أو «فريق منطق العمل» المنفصل يعيد إدخال احتكاك التسليم الذي صُمّمت الواجهات المصغّرة لإلغائه. نظّم حول القدرات التجارية أو رحلات المستخدم.</p>
</blockquote>
<h3 id="hybrid-models-النماذج-الهجينة"><bdi>Hybrid models </bdi>(النماذج الهجينة)</h3>
<p>تنتهي معظم المنظمات الناضجة إلى نموذج هجين. فتتولى teams المحاذية للتدفق ownership العمودية للميزات، بينما تتولى فرق المنصة المركزية الشواغل الأفقية مثل مراقبة الأداء، والمصادقة، و<a href="https://stevekinney.com/courses/enterprise-ui/design-system-governance">نظام التصميم</a> الأساسي. ويضمّن هذا النموذج المركزي الحوكمة داخل المنصة نفسها — باستخدام عقود الواجهات والأدوات الآلية لإنفاذ السياسة بدل الاعتماد على موافقات يدوية.</p>
<table>
<thead>
<tr>
<th>النموذج</th>
<th>نطاق team</th>
<th>المنافع</th>
<th>المقايضات</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>أفقي</strong></td>
<td>طبقة تقنية واحدة (واجهة المستخدم فقط)</td>
<td>اتساق تقني، وعمق تخصصي</td>
<td>كلفة تنسيق عالية، وتوقفات متكررة</td>
</tr>
<tr>
<td><strong>عمودي</strong></td>
<td>شريحة ميزة كاملة (من الواجهة إلى الخلفية)</td>
<td>سرعة عالية، وخبرة بالمجال، واستقلال</td>
<td>خطر التشظّي، وتكرار محتمل</td>
</tr>
<tr>
<td><strong>هجين</strong></td>
<td>مجموعات عمودية + منصة مركزية</td>
<td>توازن بين السرعة والاتساق</td>
<td>يتطلب أدوات داخلية متقدمة</td>
</tr>
</tbody>
</table>
<h2 id="the-platform-team-in-microfrontend-architectures-فريق-المنصة-في-معماريات-الواجهات-المصغرة"><bdi>The platform team in microfrontend architectures </bdi>(فريق المنصة في معماريات الواجهات المصغّرة)</h2>
<p>في معمارية الواجهات المصغّرة، يصبح فريق المنصة حاسمًا بشكل خاص. فبدونه ينفّذ كل فريق التوجيه، وإدارة الحالة، والملاحظة بنفسه. فتحصل على تشظٍّ بدل استقلال. ومهمة فريق المنصة أن يجعل «المسار الذهبي» سهلًا إلى حد يختاره teams بمحض إرادتها.</p>
<p>وما يشمله ذلك عادةً:</p>
<ul>
<li><strong>هياكل وقوالب الواجهات المصغّرة</strong>: أدوات لإنشاء واجهة مصغّرة جديدة بكل الإعداد اللازم</li>
<li><strong>قشرة التطبيق</strong>: التوجيه، والمصادقة، والتنقل العام — الحاوية التي تتكامل معها كل الواجهات المصغّرة</li>
<li><strong>قوالب خطوط أنابيب CI/CD</strong>: سير عمل موحّد للبناء وـ deployment</li>
<li><strong>إعداد <a href="https://stevekinney.com/courses/enterprise-ui/module-federation">Module Federation</a> أو أدوات التوحيد</strong>: سياسات متسقة لمشاركة الاعتمادات وإصداراتها</li>
<li><strong>الملاحظة والمراقبة</strong>: تتبّع أخطاء مركزي، ومراقبة أداء، وحزم تطوير للتتبّع الموزّع</li>
<li><strong>نظام التصميم</strong>: ضمان الاتساق البصري والسلوكي</li>
</ul>
<p>وقصة هندسة المنصة في Shopify مفيدة. فقد أدركوا أن منح المطوّرين «ملكية العمليات» بلا أدوات مناسبة يؤدي إلى الإنهاك. وكان حلهم نموذج منصة طبقيًا تدير فيه فرق بنية تحتية متخصصة عناقيد Kubernetes الكامنة (أكثر من 400 منها)، بينما يركّز مطوّرو التطبيقات على شيفرة تطبيقاتهم فقط. وتوفّر المنصة مسارًا ذهبيًا يسرّع التسليم مع الحفاظ على معيار نشر موحّد. وتسميه <a href="https://logz.io/blog/scaling-platform-engineering-shopify-blueprint/">Shopify</a> «منصة منصات» — وهو ينجح تحديدًا لأن فريق المنصة يعامل فرق التطبيقات عملاء، لا مرؤوسين.</p>
<h2 id="decision-making-without-a-chief-architect-اتخاذ-القرار-بلا-معماري-رئيسي"><bdi>Decision-making without a chief architect </bdi>(اتخاذ القرار بلا معماري رئيسي)</h2>
<p>في المنظمات اللامركزية، لا يملك أحد صلاحية فرض كل خيار من فوق. فـ decisions يجب أن تُتخذ عبر أطر شفافة قابلة للاكتشاف. وأكثر آليتين فعالية هما سجلات قرارات المعمارية وطلبات التعليقات.</p>
<h3 id="architecture-decision-records-سجلات-قرارات-المعمارية"><bdi>Architecture decision records </bdi>(سجلات قرارات المعمارية)</h3>
<p><strong>سجل قرارات المعمارية (ADR)</strong> مستند لحظي يوثّق خيارًا معماريًا مهمًا، والسياق الذي اتُّخذ فيه، والنتائج المترتبة عليه. وابتكر <a href="https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions">Michael Nygard</a> هذا الصيغة عام 2011، وكان دافعه واضحًا: «من أصعب الأشياء تتبّعًا خلال عمر مشروع ما هو الدافع وراء قرارات معينة. فالوافد الجديد إلى المشروع يسمع همسًا: ‹لا نلمس وحدة الشدائد أبدًا›. وعضو team الذي يتذكر السبب نقطة فشل واحدة.»</p>
<p>والصيغة الأصلية خمسة أقسام، وتتسع لصفحة واحدة:</p>
<pre><code class="language-markdown"><span class="hljs-section"># ADR 042: Adopt React Query for server-state management</span>

<span class="hljs-section">## Status</span>

Accepted

<span class="hljs-section">## Context</span>

Our frontend makes dozens of API calls per page. Each team has
invented its own caching layer. Cache invalidation bugs account
for 30% of production incidents in the last quarter.

<span class="hljs-section">## Decision</span>

We will adopt React Query (TanStack Query) as the standard for
all server-state fetching and caching. Client-only state remains
in component state or Zustand.

<span class="hljs-section">## Consequences</span>

<span class="hljs-bullet">-</span> Eliminates hand-rolled caching across six teams.
<span class="hljs-bullet">-</span> Adds a ~12 KB dependency.
<span class="hljs-bullet">-</span> Requires migration of existing fetch hooks (estimated: 2-3 sprints
  per team, parallelizable).
<span class="hljs-bullet">-</span> Teams lose the ability to optimize cache behavior per-endpoint
  unless they use React Query&#x27;s configuration surface.
</code></pre>
<p>ولتكون السجلات فعالة، يجب أن تكون:</p>
<ul>
<li><strong>محددة</strong>: قرار واحد لكل سجل — «تبنّي React Query لجلب البيانات»، لا «تحسين طبقة بياناتنا».</li>
<li><strong>قابلة للاكتشاف</strong>: محفوظة في التحكم بالإصدارات، غالبًا في <code>docs/architecture/decisions/</code> بجوار الشيفرة المصدرية.</li>
<li><strong>غير قابلة للتعديل</strong>: لا تُحرَّر السجلات القائمة أبدًا. فإن تغيّر قرار، يُكتب سجل جديد يلغي السابق، حفاظًا على النسب التاريخي.</li>
</ul>
<p>وتساعد السجلات أيضًا في <strong>تصنيف القابلية للعكس</strong>. صنّف الخيارات إلى قرارات «باب باتجاهين» (يسهل تغييرها) وقرارات «باب باتجاه واحد» (بالغة الأثر وصعبة العكس). وفي الأبواب ذات الاتجاهين، الممارسة الأفضل هي أن تقرّر وتجرّب سريعًا بدل التداول بلا نهاية.</p>
<table>
<thead>
<tr>
<th>الحالة</th>
<th>التعريف</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>مقترح</strong></td>
<td>تحت المراجعة، وليس ملزمًا بعد</td>
</tr>
<tr>
<td><strong>مقبول</strong></td>
<td>نهائي ونشط — كل teams تتبع هذا المعيار</td>
</tr>
<tr>
<td><strong>مهجور</strong></td>
<td>لم يعد ذا صلة أو موصى به</td>
</tr>
<tr>
<td><strong>ملغى</strong></td>
<td>استُبدل بسجل أحدث (رابط إلى البديل)</td>
</tr>
</tbody>
</table>
<h3 id="the-rfc-process-عملية-طلبات-التعليقات"><bdi>The RFC process </bdi>(عملية طلبات التعليقات)</h3>
<p>بينما توثّق سجلات قرارات المعمارية <em>النتيجة</em>، توثّق طلبات التعليقات <em>عملية</em> الوصول إليها. فطلب التعليقات اقتراح لتغيير كبير يُشارَك مع مجتمع الهندسة لمراجعة غير متزامنة. وتفرض الصيغة على الكاتب أن يفكر في المشكلة والبدائل <em>قبل</em> عرضها في اجتماع، ما يمنع النقاشات الدائرية.</p>
<p>وغالبًا ما تتبنّى teams عالية الأداء نمط «القراءة الصامتة» لاجتماعات طلبات التعليقات. فيقضي المشاركون الدقائق 10–15 الأولى في قراءة المستند بصمت وكتابة تعليقات. وهذا يضمن أن الجميع يملك السياق نفسه، ويتيح مشاركة أكثر عمقًا وشمولًا مما قد يتيحه عرض تقديمي مع مقاطعات. وعندما يعترض أحدهم، فالبتّ ليس «من يجادل بصوت أعلى»، بل «ما الذي تقوله أولوياتنا المرتّبة إن decision يجب أن يكون».</p>
<h2 id="inner-source-for-frontend-infrastructure-المصدر-الداخلي-لبنية-الواجهة-الأمامية-التحتية"><bdi>Inner-source for frontend infrastructure </bdi>(المصدر الداخلي لبنية الواجهة الأمامية التحتية)</h2>
<p>تواجه البنية التحتية المشتركة، مثل أنظمة التصميم أو مكتبات الأدوات، ما يمكن تسميته مشكلة عنق الزجاجة. فلا يستطيع فريق مركزي أن يواكب طلبات الميزات من عشرات teams المحاذية للتدفق. ويعالج نموذج <strong>المصدر الداخلي</strong> ذلك بتطبيق أنماط المساهمة في المصادر المفتوحة على الشيفرة الاحتكارية.</p>
<p>في نظام تصميم بمصدر داخلي، يوفّر فريق أساسي المكوّنات التأسيسية ويضمن الاتساق البصري، لكن <em>أي مطوّر في المنظمة</em> يستطيع المساهمة بمكوّن جديد أو إصلاح خطأ. وهذا يعزّز إعادة استخدام الشيفرة بكفاءة ويفكّك الصوامع الإدارية التقليدية.</p>
<pre><code>graph LR
  subgraph &quot;Inner-Source Design System&quot;
    Core[Core Team&lt;br/&gt;Maintainers]
    T1[Team Alpha&lt;br/&gt;Contributor]
    T2[Team Beta&lt;br/&gt;Contributor]
    T3[Team Gamma&lt;br/&gt;Contributor]
  end

  T1 --&gt;|&quot;PR: DateRangePicker&quot;| Core
  T2 --&gt;|&quot;PR: Bug fix for Modal&quot;| Core
  T3 --&gt;|&quot;PR: Autocomplete&quot;| Core
  Core --&gt;|&quot;Review + Merge&quot;| Lib[Shared Library&lt;br/&gt;Published Package]
  Lib --&gt; T1
  Lib --&gt; T2
  Lib --&gt; T3
</code></pre>
<h3 id="making-it-work-جعله-ينجح"><bdi>Making it work </bdi>(جعله ينجح)</h3>
<p>المصدر الداخلي بلا بنية تحتية ليس إلا تفاؤلًا. والأجزاء التي تجعله حقيقيًا:</p>
<ul>
<li><strong><code>CONTRIBUTING.md</code></strong>: كيف تساهم، وعملية المراجعة، ومعايير الشيفرة، وكيف تهيّئ بيئة تطوير محلية. بدون هذا، تتحول أول محاولة مساهمة إلى طلب دعم مباشر.</li>
<li><strong>قوالب طلبات السحب</strong>: قوائم تحقق تضمن أن كل مساهمة تتبع معايير إمكانية الوصول والاختبار والأناقة.</li>
<li><strong>ملفات <code>CODEOWNERS</code></strong>: توسم المشرفين الأساسيين تلقائيًا للمراجعات مع السماح بتغذية راجعة عابرة للفرق.</li>
<li><strong>عمليات deployment إلى بيئة التجهيز</strong>: معاينات Storybook تلقائية لكل فرع ميزة لتسهيل المراجعة البصرية من المصمّمين.</li>
</ul>
<h3 id="the-30-day-warranty-ضمان-الثلاثين-يوما"><bdi>The 30-day warranty </bdi>(ضمان الثلاثين يومًا)</h3>
<p>قنّن مجتمع <a href="https://patterns.innersourcecommons.org/">InnerSource Commons</a> نمطًا يحل أكبر اعتراض سياسي على المصدر الداخلي: «إن قبلنا شيفرتهم، وجب علينا صيانتها إلى الأبد».</p>
<p>و<strong>ضمان الثلاثين يومًا</strong> يعمل هكذا: عندما يساهم فريق Alpha بمكوّن <code>&lt;DateRangePicker&gt;</code> في نظام التصميم، يوافق على أن يكون المستجيب الأول لأخطاء ذلك المكوّن لمدة 30 يومًا بعد وصوله إلى الإنتاج. ويلتزم بإصدار ترقيع خلال يومي عمل من الإبلاغ عن خطأ حرج. وبعد 30 يومًا، يتولى فريق نظام التصميم ownership الكاملة.</p>
<p>ويمنح ذلك team المستقبِل ثقةً بقبول المساهمات، ويكفل أن تكون للفريق المساهم مصلحة حقيقية في الأمر. إنه عقد اجتماعي صغير، لكنه يزيل عوائق كمّ هائل من التعاون العابر للفرق.</p>
<h2 id="guilds-chapters-and-communities-of-practice-النقابات-والفصول-ومجتمعات-الممارسة"><bdi>Guilds, chapters, and communities of practice </bdi>(النقابات والفصول ومجتمعات الممارسة)</h2>
<p>يتطلب الحفاظ على التماسك التقني في نموذج المجموعات اللامركزي بنى اجتماعية تتخطى حدود teams. وهذه تأتي بأشكال قليلة.</p>
<p><strong>الفصل</strong> يجمع أفرادًا بأدوار متشابهة — مثل «مهندسي الواجهة الأمامية» — يعملون في مجموعات مختلفة. ويعمل قائد الفصل مدربًا ومرشدًا، مركّزًا على التطوير المهني والمعايير التقنية. وهذا يمنح المهندسين بيتًا مهنيًا حتى وهم يتنقلون بين مهام المنتج.</p>
<p>أما <strong>النقابة</strong> فمجموعة اهتمام غير رسمية وعابرة للاختصاصات تربط الناس في المنظمة كلها. وقد تضم «نقابة الأداء» أو «نقابة إمكانية الوصول» أعضاء من عشرات teams المختلفة. يجتمعون لتشارك المعرفة، ومناقشة الاكتشافات، وتوثيق أفضل الممارسات. و<a href="https://8thlight.com/guilds">نقابة البنية التحتية في 8th Light</a> مثال جيد — اجتماعات منتظمة لمناقشة تحديات التشغيل، مع توثيق النتائج حتى لا يضطر التالي الذي يواجه مشكلة مشابهة إلى البدء من الصفر.</p>
<p>وتركز <strong>مجتمعات الممارسة</strong> على تطوير المهارات طويل الأمد وتعزيز الثقافة. فالمؤتمرات الداخلية، والمؤتمرات غير التقليدية، وبرامج التناوب تمنع العزلة التي قد تحدث في teams شديدة الاستقلال. ومع توسّع المنظمات، غالبًا ما تصبح آليات التنسيق غير الرسمية هذه أهم من العمليات الجامدة للحفاظ على سرعة الابتكار والمعرفة المشتركة.</p>
<blockquote>
<p><strong>كلمة عن نموذج Spotify</strong></p>
<p>انتشر «نموذج Spotify» (المجموعات والقبائل والفصول والنقابات) في صناعة التقنية بناءً على تدوينات طموحة من عام 2012. وقد وثّق <a href="https://www.jeremiahlee.com/posts/failed-squad-goals/">Jeremiah Lee</a>، وهو مدير منتج سابق في Spotify، ما حدث فعلًا: «حتى في وقت كتبناه، لم نكن نطبّقه. كان جزءًا منه طموحًا، وجزءًا تقريبًا. وقد واجه الناس صعوبة حقيقية في نسخ شيء لم يكن موجودًا فعلًا.» وانتقلت Spotify نفسها بهدوء نحو بنى إدارية أكثر تقليدية مع توسّعها. المفردات مفيدة. أما النموذج كما يُفهم عادةً فلم يكن حقيقيًا قط. ادرس <em>المبادئ</em> الكامنة وراء التصميم التنظيمي — وبخاصة Team Topologies — بدل نسخ تنفيذ بعينه من محاضرة مؤتمر.</p>
</blockquote>
<h2 id="technical-leadership-without-direct-authority-القيادة-التقنية-بلا-سلطة-مباشرة"><bdi>Technical leadership without direct authority </bdi>(القيادة التقنية بلا سلطة مباشرة)</h2>
<p>يتغير دور القيادة مع توسّع منظمات الواجهة الأمامية. فالإدارة الهرمية التقليدية تفسح المجال لقيادة تقنية بلا سلطة مباشرة — مهندسو الواجهة الأمامية من فئة Staff ومعماريو الواجهة الأمامية الذين يؤثرون بخبرتهم، لا بموقعهم في المخطط التنظيمي.</p>
<p>ويحل مهندس الواجهة الأمامية من فئة Staff مشكلات تقنية في أوسع نطاق وأعلى تعقيد. وفي <a href="https://handbook.gitlab.com/job-families/engineering/development/frontend/staff/">GitLab</a>، يُتوقع من مهندسي Staff أن يبذلوا تأثيرًا معتبرًا في الرؤية العامة والأهداف البعيدة لفريقهم، وأن يعملوا متحدثًا باسم مجالهم التقني. ومن أهم وظائفهم المعالجة الاستباقية لـ<strong>الدين المعماري</strong> — العوائق البنيوية التي تبطئ سرعة team كله.</p>
<p>وتختار المنظمات عادةً بين نموذجين لتوظيف هذه الخبرة:</p>
<ul>
<li><strong>الخبير المضمَّن</strong>: يعيش المهندسون الأقدم أو من فئة Staff داخل teams المحاذية للتدفق، فيوفّرون إرشادًا تقنيًا يوميًا ويضمنون اتباع أفضل الممارسات على أرض الواقع.</li>
<li><strong>معماري المنصة المركزي</strong>: تُجمَّع الخبرات في مجموعة بنية تحتية أساسية تبني أدوات للمنظمة كلها، وهو أكثر كفاءة في توسيع بنية تحتية متخصصة.</li>
</ul>
<p>ومعظم المنظمات الكبيرة تستخدم مزيجًا. فيبني فريق المنصة المسار الذهبي، ويدفع مهندسو Staff في teams المحاذية للتدفق حدود تلك المنصة، محدّدين احتياجات جديدة ينبغي أن تُدمج في النواة في نهاية المطاف.</p>
<h2 id="measuring-whether-any-of-this-works-قياس-ما-إذا-كان-أي-من-هذا-ينجح"><bdi>Measuring whether any of this works </bdi>(قياس ما إذا كان أي من هذا ينجح)</h2>
<p>كيف تعرف إن كانت بنية فريقك ومعماريتك تعمل فعلًا؟ السرعة وحدها لا تخبرك. بل تحتاج إلى النظر إلى السرعة والاستقرار وتجربة المطوّر معًا.</p>
<h3 id="dora-metrics-for-frontend-مقاييس-dora-للواجهة-الأمامية"><bdi>DORA metrics for frontend </bdi>(مقاييس DORA للواجهة الأمامية)</h3>
<p>توفّر <a href="https://dora.dev/guides/dora-metrics-four-keys/">مقاييس DORA</a> خط أساس موضوعيًا لأداء تسليم البرمجيات. وقد أثبت البحث — من Nicole Forsgren وJez Humble وGene Kim — أن أداء تسليم البرمجيات يتنبأ بالأداء التنظيمي. وأهم نتيجة توصلوا إليها: أن الأداء النخبوي يحقق <em>كلا</em> الأمرين معًا: تكرار نشر عالٍ ومعدّل فشل تغييرات منخفض. فـ teams التي تنشر نادرًا لا تملك معدّلات فشل أقل، بل <em>أعلى</em>.</p>
<table>
<thead>
<tr>
<th>المقياس</th>
<th>ما يعنيه للواجهة الأمامية</th>
<th>معيار النخبة</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>تكرار deployment</strong></td>
<td>كم مرة تُشحن الشيفرة إلى الإنتاج لكل تطبيق أو واجهة مصغّرة</td>
<td>عدة مرات في اليوم</td>
</tr>
<tr>
<td><strong>زمن الوصول للتغيير</strong></td>
<td>الزمن من دمج طلب السحب إلى الحياة، بما فيه إبطال الذاكرة المؤقتة في CDN والترقية</td>
<td>أقل من ساعة</td>
</tr>
<tr>
<td><strong>معدّل فشل التغييرات</strong></td>
<td>نسبة عمليات deployment التي تتطلب تراجعًا أو تسبب انحدارًا في مؤشرات الويب الأساسية</td>
<td>أقل من 5%</td>
</tr>
<tr>
<td><strong>زمن التعافي من نشر فاشل</strong></td>
<td>مدى سرعة تراجعك عن نشر واجهة أمامية سيئ</td>
<td>أقل من ساعة</td>
</tr>
</tbody>
</table>
<p>وتقلّل رايات الميزات زمن التعافي تقليلًا هائلًا — فيصبح التراجع تغييرًا في الإعداد، لا إعادة نشر. ولهذا السبب تحديدًا تكتسب <a href="https://stevekinney.com/courses/enterprise-ui/deployment-and-release-patterns">أنماط النشر والإصدار</a> أهمية بالغة.</p>
<blockquote>
<p><strong>قارن نفسك بنفسك، لا بالصناعة</strong></p>
<p>المبدأ الجوهري من dora.dev: «هذه المقاييس ذات معنى عندما تُقارن للتطبيق نفسه عبر الزمن.» فالاتجاه أهم من الرقم المطلق. وـ team الذي ينتقل من deployment الشهري إلى deployment الأسبوعي قد حقق تحسنًا معتبرًا مهما كان شكل «النخبة».</p>
</blockquote>
<h3 id="architectural-fitness-functions-دوال-اللياقة-المعمارية"><bdi>Architectural fitness functions </bdi>(دوال اللياقة المعمارية)</h3>
<p>بينما تقيس DORA <em>العملية</em>، تقيس دوال اللياقة <em>الشيفرة</em>. و<strong>دالة اللياقة</strong> آلية مؤتمتة تقدّم تقييمًا موضوعيًا لسلامة خاصية معمارية. وهذه هي الحواجز التي تُبقي معماريتك صادقة دون الحاجة إلى مراجع بشري يلتقط كل انحراف.</p>
<p>ودوال اللياقة الشائعة في الواجهة الأمامية:</p>
<ul>
<li><strong>ميزانيات حجم الحزمة</strong>: خطوط أنابيب CI تفشل إن تجاوزت حزمة JavaScript حدًا معينًا. وقد تناولنا ذلك في <a href="https://stevekinney.com/courses/enterprise-ui/performance-budgets">ميزانيات الأداء</a>.</li>
<li><strong>بوابات الأداء</strong>: Lighthouse CI آلي لفرض حد أدنى لدرجات مؤشرات الويب الأساسية قبل دمج أي طلب سحب.</li>
<li><strong>فحوص إمكانية الوصول</strong>: إنفاذ HTML الدلالي ووجود خصائص ARIA على مستوى البناء.</li>
<li><strong>قواعد حدود الاعتمادات</strong>: <a href="https://stevekinney.com/courses/enterprise-ui/writing-eslint-rules">قواعد ESLint</a> أو قيود الحدود في Nx تضمن غياب الاعتمادات الدائرية والطبقات الصحيحة بين الحزم.</li>
</ul>
<h3 id="developer-experience-surveys-استبيانات-تجربة-المطور"><bdi>Developer experience surveys </bdi>(استبيانات تجربة المطوّر)</h3>
<p>يمكن التلاعب بالمقاييس. فقد تُظهر أرقام DORA سرعة عالية بينما المطوّرون ينهارون ويلعنون أدوات البناء. وتلتقط استبيانات تجربة المطوّر الجانب النوعي — الإنتاجية المُدرَكة، والإحباط من الأدوات، والثقة بعمليات deployment. فإن أظهرت DORA سرعة عالية بينما أظهرت استبيانات تجربة المطوّر إنهاكًا مرتفعًا، فهناك خلل بنيوي.</p>
<pre><code>graph LR
  subgraph &quot;Health Measurement&quot;
    DORA[DORA Metrics&lt;br/&gt;Process Health]
    FF[Fitness Functions&lt;br/&gt;Code Health]
    DX[DX Surveys&lt;br/&gt;Team Health]
  end

  DORA --&gt; Insight[Organizational&lt;br/&gt;Insight]
  FF --&gt; Insight
  DX --&gt; Insight
</code></pre>
<h2 id="technical-debt-versus-architecture-debt-الدين-التقني-مقابل-دين-المعمارية"><bdi>Technical debt versus architecture debt </bdi>(الدين التقني مقابل دين المعمارية)</h2>
<p>ليس كل دين سواءً، والخلط بين النوعين يؤدي إلى ترتيب أولويات سيئ.</p>
<p><strong>الدين التقني</strong> مشكلة موضعية في قاعدة الشيفرة — مكوّن غير مرتب، أو اختبار مفقود، أو دالة تحتاج إعادة هيكلة. ويستطيع فريق واحد إصلاحه في سبرنت أو اثنين. وهو يظهر في طلبات السحب وماسحات الشيفرة.</p>
<p>أما <strong>دين المعمارية</strong> فجهازي. تفشّي المنصات، وتجزؤ نماذج البيانات، وأنماط مصادقة غير متسقة عبر الواجهات المصغّرة، وست مكتبات مختلفة لإدارة الحالة لأن لا أحد كتب سجل قرار. ويظل دين المعمارية غير مرئي في اللوحات التقليدية حتى يعطّل مبادرة كبرى مثل الترحيل إلى السحابة أو دمج الذكاء الاصطناعي. ويتطلب تصميمًا على مستوى مجلس الإدارة وحوكمة عابرة للمجالات لحله.</p>
<table>
<thead>
<tr>
<th></th>
<th>الدين التقني</th>
<th>دين المعمارية</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>الظهور</strong></td>
<td>واضح في طلبات السحب وماسحات الشيفرة</td>
<td>صامت وجهازي</td>
</tr>
<tr>
<td><strong>نطاق الإصلاح</strong></td>
<td>إعادة الهيكلة، وتغطية اختبار أفضل</td>
<td>إعادة تصميم بنيوي، وتوحيد المنصة</td>
</tr>
<tr>
<td><strong>الخطر الأساسي</strong></td>
<td>أخطاء موضعية، وميزات أبطأ</td>
<td>فشل البرنامج، والجمود، وثغرات أمنية</td>
</tr>
<tr>
<td><strong>الحل</strong></td>
<td>جهد على مستوى team</td>
<td>مجالس معمارية، وتغييرات في التمويل</td>
</tr>
</tbody>
</table>
<h3 id="advocating-for-foundational-work-الدفاع-عن-العمل-التأسيسي"><bdi>Advocating for foundational work </bdi>(الدفاع عن العمل التأسيسي)</h3>
<p>لتدافع بنجاح عن العمل التأسيسي حين تريد القيادة ميزات، تحدث بلغة العمل. فبدل «الشيفرة صعبة الصيانة»، يكون التأطير الأكثر فعالية: «كل ميزة جديدة في هذا المجال تستغرق ثلاثة أضعاف الوقت بسبب الدين البنيوي، ما يكلفنا 15000 دولار من وقت المطوّرين كل ربع سنة».</p>
<p>ويُعدّ <strong>نموذج التوزيع 70/20/10</strong> قاعدة إرشادية مفيدة لصحة مستدامة: 70% من الموارد لخريطة الطريق، و20% للصحة التقنية متوسطة الأمد، و10% للتنظيف أو التجارب بعيدة الأمد. وأطّر إعادة الهيكلة كاستثمار بعائد واضح — أظهر كيف أن إنفاق أسبوع على التنظيف يقلّص زمن التطوير المستقبلي إلى النصف في مجال ميزة حرج.</p>
<h2 id="case-studies-دراسات-حالة"><bdi>Case studies </bdi>(دراسات حالة)</h2>
<h3 id="vercel-vertical-splits-in-a-monorepo-vercel-التقسيم-العمودي-في-مستودع-أحادي"><bdi>Vercel: vertical splits in a monorepo </bdi>(Vercel: التقسيم العمودي في مستودع أحادي)</h3>
<p>قسّم <a href="https://vercel.com/blog/how-vercel-adopted-microfrontends">ترحيل Vercel إلى الواجهات المصغّرة</a> تطبيق Next.js الأحادي لديهم إلى ثلاث مناطق — التسويق، والتوثيق، ولوحة معلومات المُسجَّلين — باستخدام Next.js Multi-Zones، و<a href="https://stevekinney.com/courses/enterprise-ui/turborepo">Turborepo</a>، وتوجيه زيارات محكوم برايات الميزات. فانخفضت أزمنة البناء أكثر من 40%. وتحسّنت مؤشرات الويب الأساسية لأن كل تطبيق لا يحزم إلا اعتماداته. وتستطيع teams deployment باستقلال.</p>
<p>والتفصيل المهم: أبقوا كل شيء في مستودع أحادي. فاستُخرجت المكوّنات المشتركة (الترويسة، والتذييل، والتنقل، ورموز التصميم) إلى حزم مشتركة. ومنحت التقسيمات العمودية teams استقلال deployment، ومنحهم المستودع الأحادي ظهورًا مشتركًا للشيفرة وترحيلات ذرّية. وهذا هو النموذج الهجين في التطبيق.</p>
<h3 id="spotify-what-actually-happened-spotify-ما-حدث-فعلا"><bdi>Spotify: what actually happened </bdi>(Spotify: ما حدث فعلًا)</h3>
<p>انتشر «نموذج المجموعات» في Spotify في الصناعة بناءً على تدوينات طموحة من عام 2012. ومع الوقت كان الواقع أكثر فوضى. فقد أدى الاستقلال المطلق للفرق إلى تشظٍّ معماري — أكثر من 100 نظام متمايز يصعب دمجها. فأدخلت الشركة دور «مالك النظام» للحفاظ على السلامة المعمارية، وانتقلت تدريجيًا نحو بنى إدارية أكثر تقليدية.</p>
<p>والدرس ليس أن teams المستقلة سيئة، بل أن الاستقلال بلا استثمار في المنصة، وبلا معايير مشتركة، وبلا توثيق صادق لكيفية عمل الأشياء فعلًا، ينتج تشظيًا لا ابتكارًا.</p>
<h3 id="shopify-platform-of-platforms-shopify-منصة-المنصات"><bdi>Shopify: platform of platforms </bdi>(Shopify: منصة المنصات)</h3>
<p>ركّزت إعادة هيكلة Shopify على عبء العمليات على المطوّرين. فمنح المطوّرين «ملكية العمليات» بلا أدوات مناسبة أدى إلى الإنهاك. وكان حلهم نموذج منصة طبقيًا — تدير فرق بنية تحتية متخصصة العناقيد الكامنة، بينما يركّز مطوّرو التطبيقات على شيفرة التطبيق. و<a href="https://logz.io/blog/scaling-platform-engineering-shopify-blueprint/">مخطط هندسة المنصة</a> يوفّر مسارًا ذهبيًا يسرّع التسليم مع الحفاظ على معيار نشر موحّد.</p>
<h2 id="putting-it-all-together-تجميع-الصورة-كاملة"><bdi>Putting it all together </bdi>(تجميع الصورة كاملة)</h2>
<p>يتحرك تطوّر معمارية الواجهة الأمامية في المؤسسات بعيدًا عن نماذج القيادة والسيطرة نحو نظم بيئية اجتماعية-تقنية لامركزية. فقانون كونوي يعلّمك أنك لا تستطيع تجاهل بنى التواصل. وTeam Topologies يوفّر الإطار لتحسينها. والشرائح العمودية تمنح teams ownership. وفرق المنصة تمتص التعقيد. وسجلات قرارات المعمارية تجعل decisions قابلة للاكتشاف. والمصدر الداخلي يمنع البنية التحتية المشتركة من أن تصبح عنق زجاجة. ومقاييس DORA ودوال اللياقة واستبيانات تجربة المطوّر تمنحك حلقات التغذية الراجعة لتعرف هل أي من هذا يعمل فعلًا.</p>
<p>ودور المعماري في هذا العالم ليس فرض الشيفرة من فوق، بل تهيئة الظروف الاجتماعية والتقنية التي تتيح لكل فريق أن ينجح باستقلال داخل كلٍّ تنظيمي متماسك. وهذا أصعب من رسم مخطط. وهو أيضًا الجزء الأهم.</p>
<hr>
<h2 id="tldr-الخلاصة-السريعة"><bdi>TL;DR </bdi>(الخلاصة السريعة)</h2>
<h3 id="conways-law-قانون-كونوي"><bdi>Conway's Law </bdi>(قانون كونوي)</h3>
<blockquote>
<p>«المنظمات التي تصمّم أنظمة مقيّدة بإنتاج تصميمات تكون نسخًا من بنى التواصل في تلك المنظمات.»</p>
</blockquote>
<ul>
<li>الارتباط الوثيق بين teams ينتج شيفرة أحادية. والترابط المتراخي ينتج معماريات معيارية.</li>
<li><strong>المناورة العكسية لكونوي:</strong> أعد تشكيل البنية التنظيمية <em>أولًا</em> لإنتاج المعمارية التي تريدها.</li>
<li>teams القائمة على الطبقات (فريق الواجهة الأمامية، وفريق الخلفية، وفريق قاعدة البيانات) تخلق عوائق تسليم. فكل ميزة تعبر كل طبقة.</li>
<li>الشرائح العمودية — فريق يملك البحث من الطرف إلى الطرف، وآخر يملك الدفع — تتوائم طبيعيًا مع حدود الواجهات المصغّرة.</li>
</ul>
<hr>
<h3 id="four-team-topologies-بنية-الفرق-الأربع"><bdi>Four team topologies </bdi>(بنية الفرق الأربع)</h3>
<blockquote>
<p>مفردات لكيفية تفاعل teams، لا تكليف بكيفية التنظيم.</p>
</blockquote>
<table>
<thead>
<tr>
<th>البنية</th>
<th>الغرض</th>
<th>نمط التفاعل</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>محاذية للتدفق</strong></td>
<td>تقدّم قيمة تجارية مباشرة</td>
<td>تملك شريحة عمودية</td>
</tr>
<tr>
<td><strong>المنصة</strong></td>
<td>تقلّل الحمل المعرفي</td>
<td>الخدمة بصيغة X-as-a-Service</td>
</tr>
<tr>
<td><strong>تمكينية</strong></td>
<td>تنقل القدرات</td>
<td>التعاون (مؤقت)</td>
</tr>
<tr>
<td><strong>أنظمة فرعية معقّدة</strong></td>
<td>تعزل مجالًا تخصصيًا</td>
<td>الخدمة بصيغة X-as-a-Service</td>
</tr>
</tbody>
</table>
<ul>
<li>على فرق المنصة أن تعامل teams المحاذية للتدفق <em>عملاء</em>، لا مرؤوسين.</li>
<li>teams التمكينية موجودة لتجعل نفسها غير ضرورية — ترشد، ثم تنسحب.</li>
<li>إن كان فريق منصة يعيق تسليم الميزات، فهو ليس فريق منصة، بل عنق زجاجة.</li>
</ul>
<hr>
<h3 id="architecture-decision-records-سجلات-قرارات-المعمارية-1"><bdi>Architecture decision records </bdi>(سجلات قرارات المعمارية)</h3>
<blockquote>
<p>تجعل السجلات decisions قابلة للاكتشاف دون أن تجعلها بيروقراطية.</p>
</blockquote>
<ul>
<li><strong>الحالة:</strong> مقترح → مقبول → مهجور → ملغى.</li>
<li><strong>السياق:</strong> ما القوى الفاعلة؟ وما المشكلة؟</li>
<li><strong>decision:</strong> ماذا قرّرنا ولماذا؟</li>
<li><strong>النتائج:</strong> ما الذي يتغير؟ وما الذي نكسبه؟ وما الذي نخسره؟</li>
<li>خزّن السجلات في التحكم بالإصدارات بجوار الشيفرة التي تصفها. لا في Confluence. ولا في Slack.</li>
<li>decisions <em>غير قابلة للتعديل</em>. decisions الجديدة تلغي القديمة — ولا تحرّرها.</li>
</ul>
<hr>
<h3 id="measuring-what-matters-قياس-ما-يهم"><bdi>Measuring what matters </bdi>(قياس ما يهم)</h3>
<blockquote>
<p>إن لم تستطع قياسه، فأنت تخمّن.</p>
</blockquote>
<table>
<thead>
<tr>
<th>الفئة</th>
<th>ما يُقاس</th>
<th>الأداة / المصدر</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>صحة العملية</strong></td>
<td>تكرار deployment، وزمن الوصول، ومعدّل الفشل، وزمن التعافي (DORA)</td>
<td>مقاييس CI/CD</td>
</tr>
<tr>
<td><strong>صحة الشيفرة</strong></td>
<td>حجم الحزمة، وتغطية الاختبارات، وحداثة الاعتمادات</td>
<td>دوال اللياقة</td>
</tr>
<tr>
<td><strong>صحة team</strong></td>
<td>الحمل المعرفي، واحتكاك الأدوات، وزمن الإعداد</td>
<td>استبيانات تجربة المطوّر</td>
</tr>
</tbody>
</table>
<ul>
<li>تقيس مقاييس DORA <em>العملية</em>. وتقيس دوال اللياقة <em>الشيفرة</em>. وتقيس استبيانات تجربة المطوّر <em>الناس</em>.</li>
<li>تتبّع الحمل المعرفي في ثلاث سلال: الجوهري (تعقيد المجال)، والدخيل (احتكاك الأدوات)، والمثمر (حل المشكلات الجديدة).</li>
</ul>
`,a={book:t,chapter:n,chapterTitle:e,slug:r,title:o,headings:i,html:s};export{t as book,n as chapter,e as chapterTitle,a as default,i as headings,s as html,r as slug,o as title};
