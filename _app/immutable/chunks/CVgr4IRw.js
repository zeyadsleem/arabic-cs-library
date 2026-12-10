const e="500-lines",o="same-origin-policy",n="سياسة الأصل نفسه",c="index",d="Introduction (سياسة الأصل نفسه)",a=[{depth:2,id:"introduction-مقدمة",text:"Introduction (مقدمة)"},{depth:2,id:"modeling-with-alloy-النمذجة-باستخدام-alloy",text:"Modeling with Alloy (النمذجة باستخدام Alloy)"},{depth:3,id:"simplifications-التبسيطات",text:"Simplifications (التبسيطات)"},{depth:2,id:"roadmap-خارطة-الطريق",text:"Roadmap (خارطة الطريق)"},{depth:2,id:"model-of-the-web-نموذج-الويب",text:"Model of the Web (نموذج الويب)"},{depth:3,id:"http",text:"HTTP"},{depth:3,id:"browser-المتصفح",text:"Browser (المتصفّح)"},{depth:3,id:"script-السكربت",text:"Script (السكربت)"},{depth:2,id:"example-applications-تطبيقات-نموذجية",text:"Example Applications (تطبيقات نموذجية)"},{depth:2,id:"security-properties-خصائص-الأمان",text:"Security Properties (خصائص الأمان)"},{depth:3,id:"dataflow-properties-خصائص-تدفق-البيانات",text:"Dataflow Properties (خصائص تدفّق البيانات)"},{depth:3,id:"threat-model-نموذج-التهديد",text:"Threat Model (نموذج التهديد)"},{depth:3,id:"checking-properties-فحص-الخصائص",text:"Checking Properties (فحص الخصائص)"},{depth:2,id:"same-origin-policy-سياسة-الأصل-نفسه",text:"Same-Origin Policy (سياسة الأصل نفسه)"},{depth:2,id:"techniques-for-bypassing-the-sop-تقنيات-تجاوز-سياسة-الأصل-نفسه",text:"Techniques for Bypassing the SOP (تقنيات تجاوز سياسة الأصل نفسه)"},{depth:3,id:"domain-property-الخاصية-documentdomain",text:"Domain Property (الخاصية document.domain)"},{depth:3,id:"json-with-padding-jsonp-json-مع-حشو",text:"JSON with Padding (JSONP) (JSON مع حشو)"},{depth:3,id:"postmessage",text:"PostMessage"},{depth:3,id:"cross-origin-resource-sharing-cors-تبادل-الموارد-عبر-المصادر",text:"Cross-Origin Resource Sharing (CORS) (تبادل الموارد عبر المصادر)"},{depth:2,id:"conclusion-الخلاصة",text:"Conclusion (الخلاصة)"},{depth:2,id:"appendix-reusing-modules-in-alloy-إعادة-استعمال-الوحدات-في-alloy",text:"Appendix: Reusing Modules in Alloy (إعادة استعمال الوحدات في Alloy)"}],t=`<p><em>إونسوك كانغ طالب دكتوراه وعضو في مجموعة تصميم البرمجيات في معهد التقنية (MIT). وقد حصل على درجة SM (ماجستير العلوم) في علوم الحاسوب من معهد التقنية سنة 2010، وعلى بكالوريوس هندسة البرمجيات من جامعة واترلو سنة 2007. وقد ركّزت مشاريعه البحثية على تطوير أدوات وتقنيات لنمذجة البرمجيات والتحقّق منها، وتطبيقاتها في الأمن وفي الأنظمة الحرجة من ناحية السلامة.</em></p>
<p><em>سانتياغو بيريز دي روسو طالب دكتوراه في مجموعة تصميم البرمجيات في معهد التقنية (MIT). وقد حصل على درجة SM في علوم الحاسوب من معهد التقنية سنة 2015، وعلى بكالوريوس من معهد تيتكنولوغي بوسايتس (ITBA) سنة 2011. وقد عمل في السابق في Google حيث طوّر أطراً وأدوات لزيادة إنتاجية المهندسين سنة 2012. وهو يقضي الآن معظم وقته في التفكير في التصميم وفي التحكّم بالإصدارات (version control).</em></p>
<p><em>دانيال جاكسون أستاذ في قسم الهندسة الكهربائية وعلوم الحاسوب في معهد التقنية (MIT)، ويقود مجموعة تصميم البرمجيات في مختبر علوم الحاسوب والذكاء الاصطناعي. وقد حصل على درجة MA من جامعة أكسفورد سنة 1984 في الفيزياء، وعلى درجتي SM سنة 1988 وPhD سنة 1992 في علوم الحاسوب من معهد التقنية. وقد عمل مهندس برمجيات في شركة Logica UK Ltd. بين سنتي 1984 و1986، وأستاذاً مساعداً لعلوم الحاسوب في جامعة كارنيجي ميلون بين سنتي 1992 و1997، وهو في معهد التقنية منذ سنة 1997. وله اهتمامات واسعة بهندسة البرمجيات، ولا سيما بطرائق التطوير، وبالتصميم والمواصفات، وبالطرق الشكلية، وبالأنظمة الحرجة من ناحية السلامة.</em></p>
<h2 id="introduction-مقدمة"><bdi>Introduction </bdi>(مقدمة)</h2>
<p>سياسة الأصل نفسه (same-origin policy، SOP) جزء مهم من آلية الأمان في كل متصفّح حديث. فهي تتحكّم في متى يمكن للسكربتات العاملة داخل المتصفّح أن تتواصل فيما بينها (وبعبارة أخرى، متى يكون مصدرها الموقع الإلكتروني نفسه). أُدخِلت للمرة الأولى في Netscape Navigator، وهي تلعب اليوم دوراً حاسماً في أمان تطبيقات الويب؛ فبدونها لقَد كان الأمر أسهل بكثير على المخترق الخبيث بأن يتصفّح صورك الخاصة على Facebook، أو يقرأ بريدك الإلكتروني، أو يُفرغ حسابك البنكي.</p>
<p>غير أن سياسة الأصل نفسه بعيدة كل البعد عن الكمال. ففي بعض الأحيان تكون مقيّدة أكثر من اللازم؛ فهناك حالات (مثل التطبيقات المركّبة mashups) ينبغي أن تتمكّن فيها سكربتات من أصول مختلفة منتقاسم مورد، لكنها لا تستطيع. وفي أحيان أخرى لا تكون مقيّدة بما يكفي، فتترك حالات طرفية (corner cases) يمكن استغلالها عبر هجمات شائعة مثل تزوير الطلب عبر المواقع (CSRF). وإضافةً إلى ذلك، فقد تطوّر تصميم سياسة الأصل نفسه عبر السنين بصورة عضوية (organically)، وهو ما يُحيّر كثيراً من المطوّرين.</p>
<p>الهدف من هذا الفصل هو استيعاب جوهر هذه الخاصية المهمة—وكثيراً ما يساء فهمها—. وبشكل خاص، سنحاول الإجابة عن الأسئلة التالية:</p>
<ul>
<li>لماذا سياسة الأصل نفسه ضرورية؟ وما أنواع انتهاكات الأمان التي تمنعها؟</li>
<li>كيف يؤثّر تطبيقها في سلوك تطبيق الويب؟</li>
<li>ما الآليات المختلفة لتجاوزها؟</li>
<li>ما مدى أمان هذه الآليات؟ وما مشكلات الأمان المحتملة التي تُحدثها؟</li>
</ul>
<p>وتغطية سياسة الأصل نفسها بالكامل مهمّة شاقة، خصوصاً بسبب تعقيد الأجزاء المتدخّلة فيها—خوادم الويب، والمتصفّحات، وبروتوكول HTTP، ومستندات HTML، والسكربتات من جهة العميل، وهكذا. ومن المرجّح أن نغرق في التفاصيل القاسية لجميع هذه الأجزاء (ونستهلك خطوطنا الخمسمائة قبل أن نصل أصلاً إلى سياسة الأصل نفسه). لكن كيف يمكننا أن نرتجو الدقة من دون تمثيل التفاصيل الجوهرية؟</p>
<h2 id="modeling-with-alloy-النمذجة-باستخدام-alloy"><bdi>Modeling with Alloy </bdi>(النمذجة باستخدام Alloy)</h2>
<p>هذا الفصل مختلف نوعاً ما عن فصول هذا الكتاب الأخرى. فبدلاً من بناء تطبيق عامل، سنبني نموذجاً قابلاً للتنفيذ (executable model) يقدّم وصفاً بسيطاً ومع ذلك دقيقاً لسياسة الأصل نفسه. وكما في حالة التطبيق، يمكن تنفيذ النموذج لاستكشاف السلوكيات الديناميكية للنظام، لكن بخلاف التطبيق، فإن النموذج يحذف التفاصيل منخفضة المستوى التي قد تعوق فهم المفاهيم الجوهرية.</p>
<p>قد تسمّى الطريقة التي نسلكها «النمذجة الرشيقة» (agile modeling) بسبب أوجه تشابهها مع البرمجة الرشيقة. فنحن نعمل على نحو تزايدي، نجمّع النموذج جزءاً فجزءاً. ونموذجنا المتطوّر هو في كل لحظة شيئاً يمكن تنفيذه. ونضع الاختبارات ونشغّلها على طول الطريق، بحيث لا نكون في نهاية المطاف قد حصلنا على النموذج فحسب، بل على مجموعة من <em>الخصائص</em> التي يحققها.</p>
<p>ولبناء هذا النموذج نستخدم <em>Alloy</em>، وهي لغة لنمذجة تصميم البرمجيات وتحليله. ولا يمكن تنفيذ نموذج Alloy بالمعنى التقليدي لتشغيل البرامج. وبدلاً من ذلك، يمكن (1) أن <em>نحاكي</em> النموذج لإنتاج <em>نموذجاً</em> (_instance) يمثّل سيناريو أو تهيئة صالحة لنظام ما، و(2) أن <em>نفحص</em> (<em>check</em>) النموذج لنرى هل يحقّق خاصية مرغوبة.</p>
<p>ورغم أوجه التشابه هذه، فإن النمذجة الرشيقة تختلف عن البرمجة الرشيقة في جانب أساسي واحد: ورغم أننا سنشغّل اختبارات، فلن نكتب أياً منها في الواقع. فمُحلّل Alloy يولّد حالات الاختبار تلقائياً، وكل ما يلزم تقديمه هو الخاصية المراد فحصها. ومن البديهي أن هذا يوفّر عنا عناءً كبيراً (ونصاً كثيراً). وهو ينفّذ المحلّل فعلياً جميع حالات الاختبار الممكنة حتى حجم معيّن (يسمى <em>نطاقاً</em> (<em>scope</em>))؛ وهذا يعني عادةً توليد جميع الحالات الابتدائية التي تتضمّن عدداً لا يتجاوز حداً ما من العناصر، ثم اختيار العمليات والوسائط لتطبيقها حتى عدد معيّن من الخطوات. ولأن عدداً هائلاً من الاختبارات (يبلغ عادةً المليارات) يُنفَّذ، ولأن جميع التهيئات الممكنة التي يمكن أن تتخذها حالة ما مشمولة (ضمن النطاق على أي حال)، فإن هذا التحليل يكشف الأخطاء على نحو أكثر فاعلية من الاختبارات التقليدية (ويُوصف أحياناً بأنه «تحقّق مقيَّد» (bounded verification)).</p>
<h3 id="simplifications-التبسيطات"><bdi>Simplifications </bdi>(التبسيطات)</h3>
<p>لأن سياسة الأصل نفسه تعمل في سياق المتصفّحات والخوادم وبروتوكول HTTP وما إلى ذلك، فإن الوصف الكامل سيكون ساحقاً. لذلك يُجرِّد نموذجنا (كجميع النماذج) الجوانب غير المرتبطة بالموضوع، مثل كيفية بناء حِزَم الشبكة وتوجيهها. لكنه يبسّط أيضاً بعض الجوانب ذات الصلة، ما يعني أن النموذج لا يستطيع أن يراعي بشكل كامل كل الثغرات الأمنية المحتملة.</p>
<p>على سبيل المثال، نتعامل مع طلبات HTTP كأنها استدعاءات إجراءات عن بُعد (remote procedure calls)، متجاهلين حقيقة أنّ استجابات الطلبات قد تصل خارج الترتيب. كما نفترض أن نظام أسماء النطاقات (DNS) ثابت، لذا لا يمكننا أن نأخذ في الحسبان هجمات يغيّر فيها ربطُ DNS أثناء تفاعل ما. لكن من حيث المبدأ، كان من الممكن تمديد نموذجنا لتغطية جميع هذه الجوانب، وإن كان تحليلُ الأمان بطبيعته لا يسمح لأي نموذج (ولو يمثّل قاعدة الشيفرة بأكملها) بأن يُضمن اكتماله.</p>
<h2 id="roadmap-خارطة-الطريق"><bdi>Roadmap </bdi>(خارطة الطريق)</h2>
<p>إليك الترتيب الذي سنسير عليه في نموذجنا لسياسة الأصل نفسه. سنبدأ ببناء نماذج لثلاثة مكوّنات رئيسية نحتاجها كي نتحدث عن سياسة الأصل نفسه: بروتوكول HTTP، والمتصفّح، والبرمجة من جهة العميل (client-side scripting). وسنبني على هذه النماذج الأساسية لنعرّف ما معنى أن يكون تطبيق الويب <em>آمناً</em>، ثم نقدّم سياسة الأصل نفسه كآلية تحاول تحقيق خصائص الأمان المطلوبة.</p>
<p>سنرى بعد ذلك أن سياسة الأصل نفسه قد تكون مقيّدة أكثر من اللازم في أحيان، فتعرقل عمل تطبيق الويب كما ينبغي. لذا سنقدّم أربع تقنيات مختلفة تُستخدم عادةً لتجاوز القيود التي تفرضها السياسة.</p>
<p>لا تتردّد في استكشاف الأقسام بأي ترتيب تحبّه. فإذا كنت جديداً على Alloy، فإننا نوصي بالبدء بالأقسام الثلاثة الأولى (HTTP وBrowser وScript)، لأنها تقدّم بعض المفاهيم الأساسية للغة النمذجة. وفي أثناء تقدّمك في الفصل، نوصيك أيضاً بأن تتلاعب بالنماذج في محلّل Alloy؛ شغّلها، واستكشف السيناريوهات المولَّدة، وحاول إجراء تعديلات وشاهد أثرها. وهو <a href="http://alloy.mit.edu">متاح للتنزيل مجاناً</a>.</p>
<h2 id="model-of-the-web-نموذج-الويب"><bdi>Model of the Web </bdi>(نموذج الويب)</h2>
<h3 id="http">HTTP</h3>
<p>الخطوة الأولى في بناء نموذج Alloy هي التصريح عن بعض المجموعات (sets) من العناصر. لنبدأ بالموارد (resources):</p>
<pre><code class="language-alloy">sig Resource {}
</code></pre>
<p>الكلمة المفتاحية <code>sig</code> تحدّد أن هذا تصريح عن <em>توقيع</em> (<em>signature</em>) في Alloy. وهو يُدخل مجموعة من عناصر الموارد؛ تخيّل هذه العناصر، تماماً كعناصر صنف لا يحمل أي متغيّرات نسخة (<em>instance variables</em>)، ككتل لها هوية لكن بلا محتوى. وعندما يُنفَّذ التحليل، تتحدّد هذه المجموعة، تماماً كما يأتي الصنف في لغة كائنية التوجه مجموعة من العناصر عند تشغيل البرنامج.</p>
<p>تُسمّى الموارد بعناوين URL (<em>محدّدات الموارد المنتظمة</em>):</p>
<pre><code class="language-alloy">sig Url {
  protocol: Protocol,
  host: Domain,
  port: lone Port,
  path: Path
}
sig Protocol, Port, Path {}
sig Domain { subsumes: set Domain }
</code></pre>
<p>لدينا هنا خمسة تصريحات بتوقيعات (signatures)، تُدخل مجموعة من عناوين URL وأربع مجموعات إضافية لكل نوع أساسي من العناصر التي تتألف منها. وداخل تصريح URL لدينا أربعة <em>حقول</em>. والحقول تشبه متغيّرات النسخة في الصنف؛ فإذا كان <code>u</code> عنوان URL مثلاً، فإن <code>u.protocol</code> يمثّل بروتوكول ذلك العنوان (تماماً كنقطة في Java). لكن في الحقيقة، كما سنرى لاحقاً، هذه الحقول علاقات (relations). يمكنك أن تتصوّر كل واحد منها وكأنه جدول قاعدة بيانات من عمودين. وبالتالي <code>protocol</code> جدول عموده الأول يحتوي عناوين URL وعموده الثاني يحتوي البروتوكولات. ومشغّل النقطة، الذي يبدو بريئاً، هو في الحقيقة نوع عام من الدمج العلائقي (relational join)، بحيث يمكنك أيضاً كتابة <code>protocol.p</code> لكل عناوين URL ذات البروتوكول <code>p</code>—وسنعود إلى هذا الأمر أكثر لاحقاً.</p>
<p>لاحظ أن المسارات (paths)، بخلاف عناوين URL، تُعامَل وكأنها بلا بنية—وهو تبسيط. والكلمة المفتاحية <code>lone</code> (يمكن قراءتها «صفر أو واحد») تقول إن لكل عنوان URL منفذاً واحداً على الأكثر. أما المسار فهو السلسلة التي تلي اسم المضيف في عنوان URL، والتي تقابل (بالنسبة لخادم ساكن بسيط) مسار ملف المورد؛ ونحن نفترض أنه حاضر دائماً، لكنه قد يكون مساراً فارغاً.</p>
<p>لنقدّم الآن العملاء والخوادم، وكلٌّ منها يحتوي ربطاً من المسارات إلى الموارد:</p>
<pre><code class="language-alloy">abstract sig Endpoint {}
abstract sig Client extends Endpoint {}
abstract sig Server extends Endpoint {
  resources: Path -&gt; lone Resource
}
</code></pre>
<p>الكلمة المفتاحية <code>extends</code> تُدخل مجموعة فرعية، فمجموعة <code>Client</code> التي تضمّ كل العملاء هي مثلاً مجموعة فرعية من مجموعة <code>Endpoint</code> التي تضمّ كل نقاط النهاية. والامتدادات متباعدة (disjoint)، فلا نقطة نهاية عميل وخادم في الوقت نفسه. أما الكلمة المفتاحية <code>abstract</code> فتقول إن جميع امتدادات التوقيع تستنفد التوقيع، فوجودها في تصريح <code>Endpoint</code> مثلاً يعني أن كل نقطة نهاية يجب أن تنتمي إلى إحدى المجموعتين الفرعيتين (في هذه المرحلة، <code>Client</code> و<code>Server</code>). وبالنسبة إلى خادم <code>s</code>، فإن التعبير <code>s.resources</code> يدلّ على ربط من المسارات إلى الموارد (ولذلك السهم في التصريح). وتذكّر أن كل حقل هو في الحقيقة علاقة تتضمن التوقيع المالك كعمود أول، لذا فإن هذا الحقل يمثّل علاقة من ثلاثة أعمدة على <code>Server</code> و<code>Path</code> و<code>Resource</code>.</p>
<p>ولربط عنوان URL بخادم، نقدّم مجموعة <code>Dns</code> من خوادم أسماء النطاقات، ولكل منها ربط من النطاقات إلى الخوادم:</p>
<pre><code class="language-alloy">one sig Dns {
  map: Domain -&gt; Server
}
</code></pre>
<p>الكلمة المفتاحية <code>one</code> في تصريح التوقيع تعني أننا (من أجل البساطة) سنفترض وجود خادم أسماء نطاقات واحد بالضبط، وأن هناك ربط DNS واحداً يعبّر عنه التعبير <code>Dns.map</code>. ومرة أخرى، كما في حالة موارد الخدمة، يمكن أن يكون هذا ديناميكياً (وفي الواقع هناك هجمات أمنية معروفة تعتمد على تغيير ربط DNS أثناء تفاعل ما) لكننا نبسّط الأمر.</p>
<p>ولنمذجة طلبات HTTP، نحتاج أيضاً إلى مفهوم ملفات تعريف الارتباط (<em>cookies</em>) فلنصرّح بها:</p>
<pre><code class="language-alloy">sig Cookie {
  domains: set Domain
}
</code></pre>
<p>كل ملف تعريف ارتباط مُعرَّف بنطاق (نطاقات)؛ وهذا يجسّد حقيقة أنّ ملف تعريف الارتباط يمكن أن ينطبق على <code>*.mit.edu</code>، وهو ما يشمل جميع النطاقات التي تنتهي باللاحقة <code>mit.edu</code>.</p>
<p>وأخيراً، يمكننا أن نجمع كل ذلك معاً لنبني نموذجاً لطلبات HTTP:</p>
<pre><code class="language-alloy">abstract sig HttpRequest extends Call {
  url: Url,
  sentCookies: set Cookie,
  body: lone Resource,
  receivedCookies: set Cookie,
  response: lone Resource,
}{
  from in Client
  to in Dns.map[url.host]
}
</code></pre>
<p>نحن نمذذج طلب HTTP واستجابته في عنصر واحد؛ فـ <code>url</code> و<code>sentCookies</code> و<code>body</code> يرسلها العميل، بينما <code>receivedCookies</code> و<code>response</code> تُرسَل استجابةً من الخادم.</p>
<p>وحين كتبنا توقيع <code>HttpRequest</code>، وجدنا أنه يتضمّن خصائص عامة في الاستدعاءات، وهي أنها تكون من أشياء محددة إلى أشياء محددة. لذلك كتبنا في الواقع وحدة Alloy صغيرة تصريحاً بتوقيع <code>Call</code>، ولكي نستخدمها هنا نحتاج إلى استيرادها:</p>
<pre><code class="language-alloy">open call[Endpoint]
</code></pre>
<p>إنها وحدة متعددة الأشكال (polymorphic module)، لذا تُنشأ بنوع <code>Endpoint</code>، وهو مجموعة الأشياء التي تُوجَّه منها الاستدعاءات وإليها. (وتظهر الوحدة كاملة في \\aosasecref{500l.sop.appendix}.)</p>
<p>وتتبع تصريحات الحقول في <code>HttpRequest</code> مجموعة من القيود. وينطبق كل قيد من هذه القيود على جميع أعضاء مجموعة طلبات HTTP. وتقول هذه القيود إن (1) كل طلب يأتي من عميل، و(2) كل طلب يُرسَل إلى أحد الخوادم التي يحدّدها مضيف العنوان ضمن ربط DNS.</p>
<p>ومن أبرز مزايا Alloy أنه يمكن تنفيذ النموذج في أي وقت، مهما كان بسيطاً أو مفصّلاً، لتوليد نماذج نظام نموذجية. فلنستخدم الأمر <code>run</code> لنطلب من محلّل Alloy تنفيذ نموذج HTTP الذي بلغناه حتى الآن:</p>
<pre><code class="language-alloy">run {} for 3	-- generate an instance with up to 3 objects of every signature type
</code></pre>
<p>وفي اللحظة التي يجد فيها المحلّل نموذجاً ممكناً للنظام، ينتج تلقائياً مخطّطاً لذلك النموذج، كما في fig http 1.</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-0-fig_http_1.webp" alt="نموذج ممكن"></p>
<p>يُظهر هذا النموذج عميلاً (يمثّله العنصر <code>Client</code>) يُرسِل <code>HttpRequest</code> إلى <code>Server</code>، الذي يعود بدوره بمورد عنصر، ويطلب من العميل أن يخزّن <code>Cookie</code> عند <code>Domain</code>.</p>
<p>ولاحظ أن المورد المُعادة من الطلب (<code>Resource1</code>) غير موجود في الخادم. فقد أهملنا أن نذكر حقيقةً بديهية عن الخادم،وهي أن كل استجابة لطلب هي مورد يخزّنه الخادم. يمكننا العودة إلى تعريفنا لـ <code>HttpRequest</code> وإضافة قيد:</p>
<pre><code class="language-alloy">abstract sig HttpRequest extends Call { ... }{
  ...
  response = to.resources[url.path]
}
</code></pre>
<p>وإعادة التشغيل الآن تنتج نماذج خالية من ذلك الخلل.</p>
<p>وبدلاً من توليد نماذج نموذجية، يمكننا أن نطلب من المحلّل أن <em>يفحص</em> ما إذا كان النموذج يحقّق خاصية. فمثلاً إحدى الخصائص التي قد نريدها هي أن العميل حين يُرسِل الطلب نفسه مراراً، يستقبل دائماً الاستجابة نفسها:</p>
<pre><code class="language-alloy">check { 
    all r1, r2: HttpRequest | r1.url = r2.url implies r1.response = r2.response 
} for 3 
</code></pre>
<p>بالإعطاء لهذا الأمر <code>check</code>، يستكشف المحلّل كل سلوك ممكن للنظام (حتى الحد المحدَّد)، وعندما يجد سلوكاً ينتهك الخاصية، يعرض ذلك النموذج بوصفه <em>مثالاً مضاداً</em> (counterexample)، كما هو مبيّن في fig http 2a و fig http 2b.</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-1-fig_http_2a.webp" alt="مثال مضاد عند الزمن 0"></p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-2-fig_http_2b.webp" alt="مثال مضاد عند الزمن 1"></p>
<p>يُظهر هذا المثال المضاد مرة أخرى طلب HTTP يُنجَزه عميل، لكن مع خادمين مختلفين. (وفي المُصوِّر البصري لـ Alloy، تُميَّز العناصر من النوع نفسه بإلحاق لواحق رقمية بأسمائها؛ وإذا كان هناك عنصر واحد فقط من نوع معيّن فلا تُضاف أي لاحقة. وكل اسم يظهر في مخطّط لقطة هو اسم عنصر. لذا—وربما بدا ذلك مربكاً في أول نظرة—فالأسماء <code>Domain</code> و<code>Path</code> و<code>Resource</code> و<code>Url</code> تشير جميعها إلى عناصر مفردة، لا إلى أنواع.)</p>
<p>لاحظ أن DNS يربط <code>Domain</code> بـ <code>Server0</code> و<code>Server1</code> معاً (وهذا في الواقع ممارسة شائعة لموازنة الحمل)، لكن <code>Server1</code> فقط هو ما يربط <code>Path</code> بعنصر مورد، مما يجعل <code>HttpRequest1</code> ينتج استجابة فارغة: خطأ آخر في نموذجنا. ولإصلاحه، نضيف <em>حقيقةَ</em> (fact) في Alloy تسجّل أن أي خادمين يربط DNS بينهما مضيف واحدَ لهما، يوفّران مجموعة الموارد نفسها:</p>
<pre><code class="language-alloy">fact ServerAssumption {
  all s1, s2: Server | 
    (some Dns.map.s1 &amp; Dns.map.s2) implies s1.resources = s2.resources
}
</code></pre>
<p>وحين نعيد تشغيل الأمر <code>check</code> بعد إضافة هذه الحقيقة، لم يعد المحلّل يبلّغ عن أي مثال مضاد للخاصية. وهذا لا يعني أن الخاصية قد بُرهن أنها صادقة، إذ قد يوجد مثال مضاد في نطاق أكبر. لكن من المرجّح ألّا تكون الخاصية خاطئة، لأن المحلّل قد اختَبَر جميع النماذج الممكنة التي تتضمّن 3 عناصر من كل نوع.</p>
<p>وإن أردنا، يمكننا إعادة تشغيل التحليل بنطاق أكبر لزيادة الثقة. فمثلاً، تشغيل الفحص أعلاه بنطاق 10 لا يزال لا ينتج أي مثال مضاد، ما يشير إلى أن الخاصية على الأرجح صالحة. غير انتبه إلى أن كلما زاد النطاق، احتاج المحلّل إلى اختبار عدد أكبر من النماذج، ومن ثمّ سيستغرق وقتاً أطول على الأرجح في الانتهاء.</p>
<h3 id="browser-المتصفح"><bdi>Browser </bdi>(المتصفّح)</h3>
<p>لنقدّم الآن المتصفّحات إلى نموذجنا:</p>
<pre><code class="language-alloy">sig Browser extends Client {
  documents: Document -&gt; Time,
  cookies: Cookie -&gt; Time,
}
</code></pre>
<p>هذا هو مثالنا الأول على توقيع له <em>حقول ديناميكية</em>. فلا لدى Alloy مفاهيم مدمجة للزمن أو للسلوك، مما يعني أنه يمكن استخدام مجموعة من الأنماط (idioms) المختلفة. وفي هذا النموذج نستخدم نمطاً شائعاً تُقدَّم به فكرة <code>Time</code> وتُرفَق كعمود أخير لكل حقل متغيّر مع الزمن. فمثلاً، التعبير <code>b.cookies.t</code> يمثّل مجموعة ملفات تعريف الارتباط المخزّنة في المتصفّح <code>b</code> عند زمن معيّن <code>t</code>. وعلى نحو مماثل، يرتبط حقل <code>documents</code> مجموعة من المستندات بكل متصفّح عند زمن معيّن. (لمزيد من التفاصيل حول كيفية نمذجة السلوك الديناميكي، انظر \\aosasecref{500l.sop.appendix}.)</p>
<p>تُنشأ المستندات من استجابة لطلب HTTP. ويمكن أيضاً إتلافها إذا أغلق المستخدم لسان تبويب أو المتصفّح مثلاً، لكننا نُسقط ذلك من النموذج. ولكل مستند عنوان URL (العنوان الذي أُنشئ منه المستند)، ومحتوى (DOM)، ونطاق:</p>
<pre><code class="language-alloy">sig Document {
  src: Url,
  content: Resource -&gt; Time,
  domain: Domain -&gt; Time
}
</code></pre>
<p>وإدراج عمود <code>Time</code> في الحقلين الأخيرين يخبرنا أنهما يمكن أن يتغيّرا مع الزمن، وإغناؤه عن الحقل الأول (<code>src</code>، ويمثّل عنوان URL المصدر للمستند) يدلّ على أن عنوان URL المصدر ثابت.</p>
<p>ولنمذجة أثر طلب HTTP على متصفّح، نقدّم توقيعاً جديداً، إذ ليس كل طلبات HTTP ستنشأ من مستوى المتصفّح؛ فالبقية ستأتي من السكربتات.</p>
<pre><code class="language-alloy">sig BrowserHttpRequest extends HttpRequest {
  doc: Document
}{
  -- the request comes from a browser
  from in Browser
  -- the cookies being sent exist in the browser at the time of the request
  sentCookies in from.cookies.start
  -- every cookie sent must be scoped to the url of the request
  all c: sentCookies | url.host in c.domains

  -- a new document is created to display the content of the response
  documents.end = documents.start + from -&gt; doc
  -- the new document has the response as its contents
  content.end = content.start ++ doc -&gt; response
  -- the new document has the host of the url as its domain
  domain.end = domain.start ++ doc -&gt; url.host
  -- the document's source field is the url of the request
  doc.src = url

  -- new cookies are stored by the browser
  cookies.end = cookies.start + from -&gt; sentCookies
}
</code></pre>
<p>لهذا النوع من الطلبات حقل جديد واحد، وهو <code>doc</code>، يمثّل المستند الذي أُنشئ في المتصفّح من المورد الذي أعادته. وكما في <code>HttpRequest</code>، يُوصَف السلوك بمجموعة من القيود. بعضها يحدّد متى يمكن أن يحدث الاستدعاء: مثلاً أن الاستدعاء يجب أن يأتي من متصفّح. وبعضها يقيّد وسائط الاستدعاء: مثلاً أن ملفات تعريف الارتباط يجب أن تكون معرَّفة على النطاق المناسب. وبعضها يقيّد الأثر، مستخدماً نمطاً شائعاً يربط قيمة العلاقة بعد الاستدعاء بقيمتها قبله.</p>
<p>فمثلاً، لفهم القيد <code>documents.end = documents.start + from -&gt; doc</code> تذكّر أن <code>documents</code> علاقة من ثلاثة أعمدة على المتصفّحات والمستندات والأزمنة. ويأتي الحقلان <code>start</code> و<code>end</code> من تصريح <code>Call</code> (الذي لم نره بعد، لكنه مُدرَج في القائمة في نهاية الفصل)، ويمثّلان زمنَي بداية الاستدعاء ونهايته. ويعطي التعبير <code>documents.end</code> الربط من المتصفّحات إلى المستندات عند انتهاء الاستدعاء. لذا يقول هذا القيد إن الربط بعد الاستدعاء هو نفسه، باستثناء مُدخل جديد في الجدول يربط <code>from</code> بـ <code>doc</code>.</p>
<p>وتستخدم بعض القيود مشغّل الاستبدال العلائقي <code>++</code>: فـ <code>e1 ++ e2</code> يحتوي جميع الثنائيات (tuples) في <code>e2</code>، إضافةً إلى أي ثنائيات في <code>e1</code> يكون عنصرها الأول ليس العنصر الأول لأي ثنائية في <code>e2</code>. فمثلاً، القيد <code>content.end = content.start ++ doc -&gt; response</code> يقول إن ربط <code>content</code> بعد الاستدعاء سيُحدَّث ليربط <code>doc</code> بـ <code>response</code> (مستبدلاً أي ربط سابق لـ <code>doc</code>). ولو استخدمنا مشغّل الاتحاد <code>+</code> بدلاً من ذلك، لأمكن (على نحو غير صحيح) أن يُربط المستند نفسه بعدة موارد في الحالة اللاحقة.</p>
<h3 id="script-السكربت"><bdi>Script </bdi>(السكربت)</h3>
<p>بعد ذلك، سنبني على نموذجي HTTP والمتصفّح لنقدّم <em>السكربتات من جهة العميل</em> (client-side scripts)، وهي قطع شيفرة (عادةً بـ JavaScript) تُنفَّذ داخل مستند في المتصفّح (<code>context</code>).</p>
<pre><code class="language-alloy">sig Script extends Client { context: Document }
</code></pre>
<p>السكربت كيان ديناميكي يستطيع أن ينفّذ نوعين مختلفين من الأفعال: (1) أن يُرسِل طلبات HTTP (أي طلبات Ajax)، و(2) أن ينفّذ عمليات المتصفّح لتعديل محتوى المستند وخصائصه. ومرونة السكربتات من جهة العميل إحدى المحفّزات الرئيسية للتطوّر السريع لـ Web 2.0، لكنها أيضاً السبب الذي أُنشئت سياسة الأصل نفسه من أجله في المقام الأول. فبدون سياسة الأصل نفسه، كان بإمكان السكربتات أن تُرسِل طلبات اعتباطية إلى الخوادم، أو أن تعدّل المستندات داخل المتصفّح بحرية—وكون أمراً سيئاً إن اتضح أن واحداً أو أكثر من تلك السكربتات خبيث.</p>
<p>يستطيع السكربت أن يتواصل مع خادم بإرسال <code>XmlHttpRequest</code>:</p>
<pre><code class="language-alloy">sig XmlHttpRequest extends HttpRequest {}{
  from in Script
  noBrowserChange[start, end] and noDocumentChange[start, end]
}
</code></pre>
<p>يمكن استخدام <code>XmlHttpRequest</code> من قِبل سكربت لإرسال/استقبال الموارد إلى/من خادم، لكن بخلاف <code>BrowserHttpRequest</code>، لا يؤدّي فوراً إلى إنشاء صفحة جديدة أو إلى تغييرات أخرى في المتصفّح ومستنداته. وللقول إن استدعاءً لا يعدّل هذه الجوانب من النظام، نعرّف مسندَين هما <code>noBrowserChange</code> و<code>noDocumentChange</code>:</p>
<pre><code class="language-alloy">pred noBrowserChange[start, end: Time] {
  documents.end = documents.start and cookies.end = cookies.start  
}
pred noDocumentChange[start, end: Time] {
  content.end = content.start and domain.end = domain.start  
}
</code></pre>
<p>ما نوع العمليات التي يمكن أن ينفّذها السكربت على المستندات؟ أولاً، نقدّم فكرة عامة عن <em>عمليات المتصفّح</em> (browser operations) لتمثيل مجموعة من دوال واجهة المتصفّح (browser API) التي يمكن استدعاؤها من قِبل سكربت:</p>
<pre><code class="language-alloy">abstract sig BrowserOp extends Call { doc: Document }{
  from in Script and to in Browser
  doc + from.context in to.documents.start
  noBrowserChange[start, end]
}
</code></pre>
<p>يشير الحقل <code>doc</code> إلى المستند الذي سيُتّاح لهذا الاستدعاء أو ستُعدَّل محتوياته. ويقول القيد الثاني في حقائق التوقيع إن كلاً من <code>doc</code> والمستند الذي يُنفَّذ فيه السكربت (<code>from.context</code>) يجب أن يكونا مستندين موجودين حالياً داخل المتصفّح. وأخيراً، قد يعدّل <code>BrowserOp</code> حالة مستند، لكنه لا يعدّل مجموعة المستندات أو ملفات تعريف الارتباط المخزّنة في المتصفّح. (في الواقع، يمكن ربط ملفات تعريف الارتباط بمستند وتعديلها باستخدام واجهة متصفّح، لكننا نُسقط هذا التفصيل الآن.)</p>
<p>يستطيع السكربت أن يقرأ من أجزاء مختلفة من المستند وأن يكتب إليها (وهي ما تُسمّى عادةً عناصر DOM). وفي متصفّح نموذجي، هناك عدد كبير من دوال واجهة المتصفّح للوصول إلى DOM (مثل <code>document.getElementById</code>)، لكن حصر جميعها ليس مهماً لغرضنا. وبدلاً من ذلك، سنكتفي بتجميعها في نوعين—<code>ReadDom</code> و<code>WriteDom</code>—ونمذجة التعديلات بوصفها استبدالات شاملة للمستند بأكمله:</p>
<pre><code class="language-alloy">sig ReadDom extends BrowserOp { result: Resource }{
  result = doc.content.start
  noDocumentChange[start, end]
}
sig WriteDom extends BrowserOp { newDom: Resource }{
  content.end = content.start ++ doc -&gt; newDom
  domain.end = domain.start
}
</code></pre>
<p>يُعيد <code>ReadDom</code> محتوى المستند الهدف لكنه لا يعدّله؛ أما <code>WriteDom</code> فيضبط المحتوى الجديد للمستند الهدف على <code>newDom</code>.</p>
<p>وإضافةً إلى ذلك، يستطيع السكربت أن يعدّل خصائص مختلفة للمستند، مثل عرضه وارتفاعه ونطاقه وعنوانه. وفي مناقشتنا لسياسة الأصل نفسه لا يهمّنا إلا خاصية النطاق، وسنقدّمها في قسم لاحق.</p>
<h2 id="example-applications-تطبيقات-نموذجية"><bdi>Example Applications </bdi>(تطبيقات نموذجية)</h2>
<p>كما رأينا سابقاً، عند إعطاء أمر <code>run</code> أو <code>check</code>، يولّد محلّل Alloy سيناريو (إن وُجد) يتسق مع وصف النظام في النموذج. وافتراضياً، يختار المحلّل بشكل عشوائي أيّ سيناريو ممكن من سيناريوهات النظام (حتى الحد المحدَّد)، ويأسند معرّفات رقمية لنسخ التوقيع (<code>Server0</code> و<code>Browser1</code> وما إلى ذلك) في السيناريو.</p>
<p>قد نرغب أحياناً في تحليل سلوك تطبيق ويب <em>معيّن</em>، بدلاً من استكشاف سيناريوهات بتهيئة عشوائية للخوادم والعملاء. فمثلاً، لنفترض أننا نريد بناء تطبيق بريد إلكتروني يعمل داخل متصفّح (مثل Gmail). وإضافةً إلى تقديم مزايا البريد الإلكتروني الأساسية، قد يعرض تطبيقنا لافتة إعلانية من خدمة إعلانات من طرف ثالث، وهي خدمة يسيطر عليها طرف قد يكون خبيثاً.</p>
<p>في Alloy، تقدّم الكلمات المفتاحية <code>one sig</code> توقيعاً من نوع <em>مفرد</em> (singleton) يحتوي على عنصر واحد بالضبط؛ وقد رأينا مثالاً أعلاه مع <code>Dns</code>. ويمكن استخدام هذه الصياغة لتحديد ذرّيات ملموسة (concrete atoms). فمثلاً، للقول إن هناك صفحة صندوق وارد واحدة ولافتة إعلانية واحدة (كلٌّ منهما مستند)، يمكننا أن نكتب:</p>
<pre><code class="language-alloy">one sig InboxPage, AdBanner extends Document {}
</code></pre>
<p>مع هذا التصريح، سيحتوي كل سيناريو يولّده Alloy على هذين العنصرين من <code>Document</code> على الأقل.</p>
<p>وعلى نحو مماثل، يمكننا تحديد خوادم ونطاقات معيّنة وهكذا، بقيد (أسميّناه <code>Configuration</code>) يحدّد العلاقات بينها:</p>
<pre><code class="language-alloy">one sig EmailServer, EvilServer extends Server {}
one sig EvilScript extends Script {}
one sig EmailDomain, EvilDomain extends Domain {}
fact Configuration {
  EvilScript.context = AdBanner
  InboxPage.domain.first = EmailDomain
  AdBanner.domain.first = EvilDomain  
  Dns.map = EmailDomain -&gt; EmailServer + EvilDomain -&gt; EvilServer
}
</code></pre>
<p>فمثلاً، يحدّد القيد الأخير في هذه الحقيقة كيف تهيّأ DNS لتربط أسماء النطاقات بالخادمين في نظامنا. وبدون هذا القيد، قد يولّد محلّل Alloy سيناريوهات تُربط فيها <code>EmailDomain</code> بـ <code>EvilServer</code>، وهي سيناريوهات لا تهمّنا. (وفي الممارسة العملية، قد يكون هذا الربط ممكناً نتيجة لهجوم يُعرف بـ <em>خداع DNS</em> (DNS spoofing)، لكننا سنستبعده من نموذجنا لأنه يقع خارج فئة الهجمات التي صُمّمت سياسة الأصل نفسه لمنعها.)</p>
<p>لنقدّم تطبيقين إضافيين: تقويماً على شبكة الويب ومنشوراً مدوّناً (blog):</p>
<pre><code class="language-alloy">one sig CalendarServer, BlogServer extends Document {} 
one sig CalendarDomain, BlogDomain extends Domain {}
</code></pre>
<p>وينبغي أن نحدّث القيد الخاص بربط DNS أعلاه ليُضمّن أسماء النطاقات لهذين الخادمين:</p>
<pre><code class="language-alloy">fact Configuration {
  ...
  Dns.map = EmailDomain -&gt; EmailServer + EvilDomain -&gt; EvilServer + 
            CalendarDomain -&gt; CalendarServer + BlogDomain -&gt; BlogServer  
}
</code></pre>
<p>وإضافةً إلى ذلك، لنفترض أن تطبيقات البريد والمدوّن والتقويم كلها طوّرتها مؤسسة واحدة، وبالتالي تتشارك اسم النطاق الأساسي نفسه. ومن المفاهيمي أن نتخيّل <code>EmailServer</code> و<code>CalendarServer</code> لهما نطاقان فرعيان هما <code>email</code> و<code>calendar</code> يتشاركان <code>example.com</code> كنطاق أعلى مشترك. وفي نموذجنا، يمكن تمثيل ذلك بإدخال اسم نطاق <em>يستوعب</em> (<em>subsumes</em>) نطاقات أخرى:</p>
<pre><code class="language-alloy">one sig ExampleDomain extends Domain {}{
  subsumes = EmailDomain + EvilDomain + CalendarDomain + this
}   
</code></pre>
<p>لاحظ أن <code>this</code> مُدرَج كعضو في <code>subsumes</code>، لأن كل اسم نطاق يستوعب نفسه.</p>
<p>وهناك تفاصيل أخرى عن هذه التطبيقات نُسقطها هنا (انظر <code>example.als</code> للحصول على النموذج الكامل). لكننا سنعود إلى هذه التطبيقات بوصفها المثال الاسترشادي طوال بقية هذا الفصل.</p>
<h2 id="security-properties-خصائص-الأمان"><bdi>Security Properties </bdi>(خصائص الأمان)</h2>
<p>قبل أن نصل إلى سياسة الأصل نفسه بحد ذاتها، هناك سؤال مهم لم نناقشه بعد: ما الذي نعنيه بالضبط حين نقول إن نظامنا <em>آمن</em>؟</p>
<p>ولن يكون مفاجئاً أن الإجابة عن هذا السؤال صعبة. فغرضنا هنا سنلجأ إلى مفهومين مدروسين جيداً في أمن المعلومات—<em>السرّية</em> (confidentiality) و_السلامة_ (integrity). ويتناول كل من هذين المفهومين كيفية السماح للمعلومات بأن تعبر أجزاء النظام المختلفة. وبعبارة تقريبية، تعني <em>السرّية</em> أن جزءاً حرجاً من البيانات لا ينبغي أن يكون في متناول إلا الأجزاء التي تُعدّ موثوقة، بينما تعني <em>السلامة</em> أن الأجزاء الموثوقة لا تعتمد إلا على بيانات لم تُعدَّل بشكل خبيث.</p>
<h3 id="dataflow-properties-خصائص-تدفق-البيانات"><bdi>Dataflow Properties </bdi>(خصائص تدفّق البيانات)</h3>
<p>ولتحديد خصائص الأمان هذه بدقّة أكبر، نحتاج أولاً إلى تعريف ما يعنيه أن <em>يتدفّق</em> (flows) جزء من البيانات من جزء من النظام إلى جزء آخر. وفي نموذجنا حتى الآن، وصفنا التفاعلات بين نقطتَي نهاية بأنها تتم عبر <em>الاستدعاءات</em> (<em>calls</em>)؛ فمثلاً يتفاعل المتصفّح مع خادم عبر إجراء طلبات HTTP، ويتفاعل سكربت مع المتصفّح عبر استدعاء عمليات واجهة المتصفّح. ومن البديهي، أثناء كل استدعاء، قد يتدفّق جزء من البيانات من نقطة نهاية إلى أخرى بوصفه <em>وسيطاً</em> (argument) أو <em>قيمةَ إرجاع</em> (<em>return value</em>) للاستدعاء. لتمثيل ذلك، نقدّم فكرة <code>DataflowCall</code> في النموذج، ونربط كل استدعاء بمجموعة حقول بيانات هي <code>args</code> و<code>returns</code>:</p>
<pre><code class="language-alloy">sig Data in Resource + Cookie {}

sig DataflowCall in Call {
  args, returns: set Data,  --- arguments and return data of this call
}{
 this in HttpRequest implies
    args = this.sentCookies + this.body and
    returns = this.receivedCookies + this.response
 ...
}
</code></pre>
<p>فمثلاً، أثناء كل استدعاء من نوع <code>HttpRequest</code>، ينقل العميل <code>sentCookies</code> و<code>body</code> إلى الخادم، ويتلقّى <code>receivedCookies</code> و<code>response</code> كقيم إرجاع.</p>
<p>وبوجه عام، تتدفّق الوسائط من مُرسِل الاستدعاء إلى المُستلِم، وتتدفّق قيم الإرجاع من المُستلِم إلى المُرسِل. وهذا يعني أن الطريقة الوحيدة المتاحة لنقطة نهاية للوصول إلى جزء جديد من البيانات هي أن تتلقّاه كوسيط لاستدعاء تقبله، أو كقيمة إرجاع لاستدعاء تستدعيه. ونقدّم فكرة <code>DataflowModule</code>، ونُسند الحقل <code>accesses</code> لتمثيل مجموعة عناصر البيانات التي يمكن للوحدة الوصول إليها في كل خطوة زمنية:</p>
<pre><code class="language-alloy">sig DataflowModule in Endpoint {
  -- Set of data that this component initially owns
  accesses: Data -&gt; Time
}{
  all d: Data, t: Time - first |
	 -- This endpoint can only access a piece of data &quot;d&quot; at time &quot;t&quot; only when
    d -&gt; t in accesses implies
      -- (1) It already had access in the previous time step, or
      d -&gt; t.prev in accesses or
      -- there is some call &quot;c&quot; that ended at &quot;t&quot; such that
      some c: Call &amp; end.t |
        -- (2) the endpoint receives &quot;c&quot; that carries &quot;d&quot; as one of its arguments or
        c.to = this and d in c.args or
        -- (3) the endpoint sends &quot;c&quot; that returns &quot;d&quot; 
        c.from = this and d in c.returns 
}
</code></pre>
<p>كما نحتاج إلى تقييد عناصر البيانات التي يمكن للوحدة أن تقدّمها كوسائط أو كقيم إرجاع لاستدعاء. وإلّا فقد حصلنا على سيناريوهات غريبة تستطيع فيها وحدة إجراء استدعاء بوسيط لا تملك الوصول إليه:</p>
<pre><code class="language-alloy">sig DataflowCall in Call { ... } {
  -- (1) Any arguments must be accessible to the sender
  args in from.accesses.start
  -- (2) Any data returned from this call must be accessible to the receiver
  returns in to.accesses.start
}
</code></pre>
<p>والآن وقد توفّرت لنا وسيلة لوصف تدفّق البيانات بين أجزاء النظام المختلفة، أصبحنا (إلى حد كبير) قادرين على صوغ خصائص الأمان التي تهمّنا. لكن تذكّر أن السرّية والسلامة مفهومان <em>يعتمدان على السياق</em> (<em>context-dependent</em>)؛ فهاتان الخاصيتان لا معنى لهما إلا إذا استطعنا الحديث عن بعض الوكلاء داخل النظام باعتبارهم موثوقين (أو خبيثين). وعلى نحو مماثل، ليس كل المعلومات متساوية الأهمية: فنحتاج إلى التمييز بين عناصر البيانات التي نعدّها حرجة أو خبيثة (أو لا هذه ولا تلك):</p>
<pre><code class="language-alloy">sig TrustedModule, MaliciousModule in DataflowModule {}
sig CriticalData, MaliciousData in Data {}
</code></pre>
<p>وعندئذٍ يمكن صوغ خاصية السرّية بوصفها <em>تأكيداً</em> (<em>assertion</em>) على تدفّق البيانات الحرجة إلى الأجزاء غير الموثوقة من النظام:</p>
<pre><code class="language-alloy">// No malicious module should be able to access critical data
assert Confidentiality {
  no m: Module - TrustedModule, t: Time |
    some CriticalData &amp; m.accesses.t 
}
</code></pre>
<p>أما خاصية السلامة فهي نظير خاصية السرّية:</p>
<pre><code class="language-alloy">// No malicious data should ever flow into a trusted module
assert Integrity {
  no m: TrustedModule, t: Time | 
    some MaliciousData &amp; m.accesses.t
}
</code></pre>
<h3 id="threat-model-نموذج-التهديد"><bdi>Threat Model </bdi>(نموذج التهديد)</h3>
<p>نموذج التهديد (threat model) يصف مجموعة أفعال قد ينفّذها المهاجم في محاولة لاختراق خاصية أمان ما في نظام. ويعدّ بناء نموذج التهديد خطوة مهمة في أي تصميم نظام آمن؛ فهو يتيح لنا تحديد الافتراضات (التي قد تكون غير صحيحة) التي لدينا عن النظام وعن بيئته، وترتيب أولويات أنواع المخاطر التي يلزم تخفيفها.</p>
<p>وفي نموذجنا، نعتبر المهاجم الذي يستطيع أن يتصرّف كخادم أو كسكربت أو كعميل. فبصفة خادم، قد ينشئ المهاجم صفحات ويب خبيثة لاستقطاب زيارات من مستخدمين لا يدرون شيئاً، فيُرسل هؤلاء، دون قصدهم، معلومات حسّاسة إلى المهاجم ضمن طلب HTTP. وقد ينشئ المهاجم سكربتاً خبيثاً يستدعي عمليات DOM لقراءة بيانات من صفحات أخرى ويعيد توجيه تلك البيانات إلى خادم المهاجم. وأخيراً، بصفة عميل، قد ينتحل المهاجم شخصية مستخدم عادي ويُرسِل طلبات خبيثة إلى خادم في محاولة للوصول إلى بيانات المستخدم. ولا نأخذ في الحسبان المهاجمين الذين يعترضون الاتصال بين نقاط النهاية الشبكية المختلفة؛ فمع أن ذلك تهديد في الممارسة العملية، فإن سياسة الأصل نفسه ليست مصمّمة لمنعه، ولذلك يقع خارج نطاق نموذجنا.</p>
<h3 id="checking-properties-فحص-الخصائص"><bdi>Checking Properties </bdi>(فحص الخصائص)</h3>
<p>والآن وقد عرّفنا خصائص الأمان وسلوك المهاجم، فلنُرِ كيف يمكن استخدام محلّل Alloy لفحص هذه الخصائص تلقائياً على أنها تصمد حتى في حضور المهاجم. فعند إعطائه أمر <code>check</code>، يستكشف المحلّل <em>كل</em> مسارات تدفّق البيانات الممكنة في النظام وينتج مثالاً مضاداً (إن وُجد) يُظهر كيف يمكن لتأكيد ما أن يُنتهك:</p>
<pre><code>check Confidentiality for 5
</code></pre>
<p>فمثلاً، عند فحص نموذج تطبيقنا النموذجي مقابل خاصية السرّية، يولّد المحلّل السيناريو المبيّن في fig attack 1a و fig attack 1b، وهو يُظهر كيف يمكن لـ <code>EvilScript</code> الوصول إلى جزء من البيانات الحرجة (<code>MyInboxInfo</code>).</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-3-fig_attack_1a.webp" alt="مثال مضاد لخاصية السرّية عند الزمن 0">
<img src="/arabic-cs-library/images/500-lines/same-origin-policy-4-fig_attack_1b.webp" alt="مثال مضاد لخاصية السرّية عند الزمن 1"></p>
<p>ينطوي هذا المثال المضاد على خطوتين. في الخطوة الأولى (fig attack 1a)، يقرأ <code>EvilScript</code> الذي يُنفَّذ داخل <code>AdBanner</code> المنتمي إلى <code>EvilDomain</code> محتوى <code>InboxPage</code>، وهو محتوى مصدره <code>EmailDomain</code>. وفي الخطوة التالية (fig attack 1b)، يُرسِل <code>EvilScript</code> المحتوى نفسه (<code>MyInboxInfo</code>) إلى <code>EvilServer</code> عبر استدعاء <code>XmlHtttpRequest</code>. وجوهر المشكلة هنا أن سكربتاً يُنفَّذ تحت نطاق واحد قادر على قراءة محتوى مستند من نطاق آخر؛ وكما سنرى في القسم التالي، فهذا تحديداً أحد السيناريوهات التي صُمّمت سياسة الأصل نفسه لمنعها.</p>
<p>قد تكون هناك أمثلة مضادة متعدّدة لتأكيد واحد. لننظر في fig attack 2، وهو يُظهر طريقة أخرى قد ينتهك بها النظام خاصية السرّية.</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-5-fig_attack_2.webp" alt="انتهاك آخر للسرّية"></p>
<p>في هذا السيناريو، بدلاً من قراءة محتوى صفحة صندوق الوارد، يُرسِل <code>EvilScript</code> طلب <code>GetInboxInfo</code> مباشرةً إلى <code>EmailServer</code>. ولاحظ أن الطلب يتضمّن ملف تعريف ارتباط (<code>MyCookie</code>) مُعرَّفاً على النطاق نفسه الذي يقع عليه الخادم الهدف. وهذا قد يكون خطيراً، فإذا استُخدم ملف تعريف الارتباط لتمثيل هوية المستخدم (كملف تعريف ارتباط جلسة مثلاً)، استطاع <code>EvilScript</code> أن يتقمّص شخصية المستخدم فعلياً ويخدع الخادم ويُجبره على الرد ببيانات المستخدم الخاصة (<code>MyInboxInfo</code>). وهنا المشكلة أيضاً تتعلق بالطرق المتساهلة التي يمكن بها للسكربت الوصول إلى المعلومات عبر النطاقات المختلفة—وهي تحديداً أن سكربتاً يُنفَّذ تحت نطاق واحد قادر على إجراء طلب HTTP إلى خادم له نطاق مختلف.</p>
<p>تخبرنا هاتان الأمثلة المضادتان بأن تدابير إضافية لازمة لتقييد سلوك السكربتات، ولا سيما أن بعض تلك السكربتات قد تكون خبيثة. وهنا تحديداً يأتي دور سياسة الأصل نفسه.</p>
<h2 id="same-origin-policy-سياسة-الأصل-نفسه"><bdi>Same-Origin Policy </bdi>(سياسة الأصل نفسه)</h2>
<p>قبل أن نتمكن من صياغة سياسة الأصل نفسه، ينبغي أولاً أن نقدّم فكرة <em>الأصل</em> (origin)، وهو يتألف من بروتوكول ومضيف ومنفذ اختياري:</p>
<pre><code class="language-alloy">sig Origin {
  protocol: Protocol,
  host: Domain,
  port: lone Port
}
</code></pre>
<p>ولراحة الاستخدام، لنعرّف دالةً تعطي عنوان URL فتُعيد الأصل المقابل له:</p>
<pre><code class="language-alloy">fun origin[u: Url] : Origin {
    {o: Origin | o.protocol = u.protocol and o.host = u.host and o.port = u.port }
}
</code></pre>
<p>أما سياسة الأصل نفسه نفسها فلها جزآن، يقيّدان قدرة السكربت على (1) إجراء استدعاءات واجهة DOM، و(2) إرسال طلبات HTTP. ويقول الجزء الأول من السياسة إن السكربت لا يستطيع إلا أن يقرأ من مستند ويكتب إليه إذا جاء من أصل السكربت نفسه:</p>
<pre><code class="language-alloy">fact domSop {
  all o: ReadDom + WriteDom |  let target = o.doc, caller = o.from.context |
    origin[target] = origin[caller] 
}
</code></pre>
<p>فمثل هذا سيناريو السكربت الأول (من القسم السابق) غير ممكن في ظل <code>domSop</code>، لأن <code>Script</code> غير مسموح له باستدعاء <code>ReadDom</code> على مستند من أصل مختلف.</p>
<p>أما الجزء الثاني من السياسة فيقول إن السكربت لا يمكنه إرسال طلب HTTP إلى خادم ما لم يكن سياقه (context) هو نفسه أصل عنوان URL الهدف—وهو ما يمنع فعلياً سيناريوهات مثل سيناريو السكربت الثاني.</p>
<pre><code class="language-alloy">fact xmlHttpReqSop { 
  all x: XmlHttpRequest | origin[x.url] = origin[x.from.context.src] 
}
</code></pre>
<p>وكما يمكننا أن نرى، فقد صُمّمت سياسة الأصل نفسه لمنع نوعَي الثغرات اللذين قد ينشآن عن أفعال سكربت خبيث؛ فبدونها كانت شبكة الويب مكاناً أكثر خطورة بكثير مما هي عليه اليوم.</p>
<p>غير أنه تبيّن أن سياسة الأصل نفسه قد تكون مقيّدة أكثر من اللازم. فمثلاً، أحياناً ما <em>تريد</em> فعلاً السماح بالاتصال بين مستندين من أصلين مختلفين. وبموجب التعريف أعلاه للأصل، لن يستطيع سكربت من <code>foo.example.com</code> قراءة محتوى <code>bar.example.com</code>، أو إرسال طلب HTTP إلى <code>www.example.com</code>، لأن هذه كلّها تُعدّ مضيفات متمايزة.</p>
<p>وللسماح ببعض أشكال الاتصال عبر الأصول عند الضرورة، نفّذت المتصفّحات آليات متنوعة لتخفيف قيود سياسة الأصل نفسه. وبعض هذه الآليات أوضح انضباطاً من غيرها، وبعضها له مزالق قد تقوّض، عند إساءة استعمالها، الفوائد الأمنية لسياسة الأصل نفسه. وفي الأقسام التالية سنصف أكثر هذه الآليات شيوعاً، ونناقش مزالقها الأمنية المحتملة.</p>
<h2 id="techniques-for-bypassing-the-sop-تقنيات-تجاوز-سياسة-الأصل-نفسه"><bdi>Techniques for Bypassing the SOP </bdi>(تقنيات تجاوز سياسة الأصل نفسه)</h2>
<p>سياسة الأصل نفسه مثال كلاسيكي على التوتر بين الوظيفة والأمان؛ فنحن نريد التأكّد من أن مواقعنا متينة وعملية، لكن آلية تأمينها قد تعترض الطريق أحياناً. وبالفعل، حين قُدِّمت سياسة الأصل نفسه في البداية، واجّه المطوّرون صعوبات في بناء مواقع تستعمل الاتصال عبر النطاقات استخداماً مشروعاً (مثل التطبيقات المركّبة mashups).</p>
<p>وسنتناول في هذا القسم أربع تقنيات ابتكرها مطوّرو الويب واستخدموها على نطاق واسع لتجاوز القيود التي تفرضها سياسة الأصل نفسه: (1) تخفيف الخاصية <code>document.domain</code>؛ و(2) JSONP؛ و(3) PostMessage؛ و(4) CORS أي تبادل الموارد عبر المصادر. هذه أدوات قيّمة، لكنّ استعمالها من دون حذر قد يجعل تطبيق ويب معرّضاً بالضبط لأنواع الهجمات التي صُمّمت سياسة الأصل نفسه أصلاً لصدّها.</p>
<p>كل واحدة من هذه التقنيات الأربع معقّدة على نحو مدهش، ولو صُفِرت بالتفصيل الكامل لكانت تستحق فصلاً خاصاً بها. لذا سنكتفي هنا بإعطاء انطباع موجز عن كيفية عملها، وعن مشكلات الأمان المحتملة التي تُحدثها، وعن كيفية منع هذه المشكلات. وكما سترى على نحو ملموس، سنطلب من محلّل Alloy أن يفحص، لكل تقنية، ما إذا كان يمكن للمهاجم أن يُساء استعمالها لإضعاف خصيتي الأمان اللتين عرّفناهما سابقاً:</p>
<pre><code>check Confidentiality for 5
check Integrity for 5
</code></pre>
<p>وبناءً على ما نُقدّمه من رؤى مستفادة من الأمثلة المضادة التي يولّدها المحلّل، سنتناول إرشادات لاستخدام هذه التقنيات بأمان دون الوقوع في مزالق أمنية.</p>
<h3 id="domain-property-الخاصية-documentdomain"><bdi>Domain Property </bdi>(الخاصية <code>document.domain</code>)</h3>
<p>وإلى جانب التقنية الأولى في قائمتنا، سننظر في استعمال الخاصية <code>document.domain</code> وسيلةً لتجاوز سياسة الأصل نفسه. فالفكرة وراء هذه التقنية هي السماح لمستندين من أصلين مختلفين بالوصول إلى DOM كلٍّ منهما بمجرد ضبط الخاصية <code>document.domain</code> على القيمة نفسها. فمثلاً، يستطيع سكربت من <code>email.example.com</code> أن يقرأ DOM مستند من <code>calendar.example.com</code> أو يكتب فيه، إذا ضبطت السكربتات في المستندين الخاصية <code>document.domain</code> على <code>example.com</code> (بافتراض أن لكل من عنوانين المصدرين البروتوكول والمنفذ نفسيهما).</p>
<p>ونمذجة سلوك ضبط الخاصية <code>document.domain</code> نقدّمها كنوع من عمليات المتصفّح اسمه <code>SetDomain</code>:</p>
<pre><code class="language-alloy">// Modify the document.domain property
sig SetDomain extends BrowserOp { newDomain: Domain }{
  doc = from.context
  domain.end = domain.start ++ doc -&gt; newDomain
  -- no change to the content of the document
  content.end = content.start
}
</code></pre>
<p>يمثّل الحقل <code>newDomain</code> القيمة التي ينبغي أن تُضبط عليها الخاصية. غير أنّ ثمّة تحفّظاً: فلا تستطيع السكربتات أن تضبط خاصية النطاق إلّا على جزء أيمن (right-hand) ومُعرَّف بالكامل (fully qualified) من اسم مضيفها. (أي أن <code>email.example.com</code> تستطيع ضبطها على <code>example.com</code> لكن ليس على <code>google.com</code>.) ونستخدم حقيقة (fact) لالتقاط قاعدة النطاقات الفرعية هذه:</p>
<pre><code class="language-alloy">// Scripts can only set the domain property to only one that is a right-hand,
// fully-qualified fragment of its hostname
fact setDomainRule {
  all d: Document | d.src.host in (d.domain.Time).subsumes
}
</code></pre>
<p>ولولا هذه القاعدة، لأمكن لأي موقع أن يضبط الخاصية <code>document.domain</code> على أي قيمة، ما يعني أنه يمكن لموقع خبيث أن يضبط خاصية النطاق على نطاقك المصرفي، وأن يحمّل حسابك المصرفي في إطار مضمّن (iframe)، وأن (بافتراض أن صفحة البنك قد ضبطت بدورها خاصية نطاقها) يقرأ DOM صفحة البنك.</p>
<p>لنعد إلى تعريفنا الأصلي لسياسة الأصل نفسه، ونخفّف قيده على الوصول إلى DOM حتى نأخذ في الحسبان أثر الخاصية <code>document.domain</code>. فإذا ضبط سكربتان الخاصية على القيمة نفسها، وكان لهما البروتوكول والمنفذ نفسيهما، أمكن لهما التفاعل مع بعضهما (أي قراءة DOM كلٍّ منهما والكتابة فيه).</p>
<pre><code class="language-alloy">fact domSop {
  -- For every successful read/write DOM operation,
  all o: ReadDom + WriteDom |  let target = o.doc, caller = o.from.context |
    -- (1) target and caller documents are from the same origin, or
    origin[target] = origin[caller] or
    -- (2) domain properties of both documents have been modified
    (target + caller in (o.prevs &lt;: SetDomain).doc and
      -- ...and they have matching origin values.
      currOrigin[target, o.start] = currOrigin[caller, o.start])
}
</code></pre>
<p>وهنا، <code>currOrigin[d, t]</code> دالة تعيد أصل المستند <code>d</code> بعد أن تكون الخاصية <code>document.domain</code> عند الزمن <code>t</code> هي اسم مضيفه.</p>
<p>ومن الجدير بالإشارة إلى أن خاصتي <code>document.domain</code> في المستندين <em>كلاهما</em> يجب أن تُضبطا <em>صراحةً</em> (<em>explictly</em>) في وقت ما بعد تحميلهما في المتصفّح. لنفترض أن المستند A محمَّل من <code>example.com</code>، وأن خاصية نطاق المستند B المحمَّل من <code>calendar.example.com</code> عُدِّلت لتصبح <code>example.com</code>. فرغم أن المستندين أصبح لهما الآن خاصية نطاق واحدة، إلا أنهما <em>لن</em> يستطيعا التفاعل مع بعضهما، ما لم يضبط المستند A بدوره خاصيته صراحةً على <code>example.com</code>. ويبدو هذا في البداية سلوكاً غريباً نوعاً ما. غير أنه بدون هذا، يمكن أن تحدث أمور سيئة مختلفة. فمثلاً، قد يتعرّض موقع ما لهجوم برمجة عابرة للمواقع (cross-site scripting) من نطاقاته الفرعية: فقد يعدّل سكربت خبيث في المستند B خاصية نطاقه لتصبح <code>example.com</code>، ثم التلاعب بـ DOM المستند A، رغم أن الأخير لم ينوِ إطلاقاً التفاعل مع المستند B.</p>
<p><strong>التحليل:</strong> الآن بعد أن خفّفنا سياسة الأصل نفسه للسماح بالاتصال عبر الأصول في ظروف معيّنة، هل ما تزال الضمانات الأمنية لسياسة الأصل نفسه تصمد؟ لنطلب من محلّل Alloy أن يخبرنا ما إذا كان يمكن للمهاجم أن يُسيء استعمال الخاصية <code>document.domain</code> للوصول إلى بيانات المستخدم الحسّاسة أو التلاعب بها.</p>
<p>وبالفعل، بالنظر إلى تعريف سياسة الأصل نفسه الجديد المخفَّف، يولّد المحلّل سيناريو مثالاً مضاداً لخاصية السرّية:</p>
<pre><code>check Confidentiality for 5
</code></pre>
<p>يتكوّن هذا السيناريو من خمس خطوات؛ تُظهر الخطوات الثلاث الأولى استعمالاً نموذجياً لـ <code>document.domain</code>، حيث يتبادل مستندان من أصلين متباعدين، وهما <code>CalendarPage</code> و<code>InboxPage</code>، الاتصال يضبطان خاصية النطاق فيهما على قيمة مشتركة (<code>ExampleDomain</code>). وتُقدّم الخطوتان الأخيرتان مستنداً آخر هو <code>BlogPage</code>، قد أُخترق بسكربت خبيث يحاول الوصول إلى محتوى المستندين الآخرين.</p>
<p>في بداية السيناريو
(fig setdomain 1a و
fig setdomain 1b)، تملك <code>InboxPage</code> و
<code>CalendarPage</code> خاصيتي نطاق بقيمتين متباعدتين (<code>EmailDomain</code>
و<code>ExampleDomain</code> على التوالي)، لذا سيمنع المتصفّح أحدهما من الوصول إلى DOM الآخر. وتنفّذ السكربتات العاملة داخل المستندين
(<code>InboxScript</code> و<code>CalendarScript</code>) كلٌّ منهما عملية <code>SetDomain</code> ليعدّل
خاصية نطاقه إلى <code>ExampleDomain</code> (وهو مسموح لأن
<code>ExampleDomain</code> نطاق أعلى للنطاق الأصلي).</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-6-fig_setdomain_1a.webp" alt="مثال مضاد عبر الأصول عند الزمن 0">
<img src="/arabic-cs-library/images/500-lines/same-origin-policy-7-fig_setdomain_1b.webp" alt="مثال مضاد عبر الأصول عند الزمن 1"></p>
<p>وبعد أن فعلوا ذلك، أصبح بإمكانهم الآن الوصول إلى DOM بعضهم البعض عبر تنفيذ عمليات <code>ReadDom</code> أو <code>WriteDom</code>، كما في fig setdomain 1c.</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-8-fig_setdomain_1c.webp" alt="مثال مضاد عبر الأصول عند الزمن 2"></p>
<p>لاحظ أن حين تضبط نطاق <code>email.example.com</code>
و<code>calendar.example.com</code> على <code>example.com</code>، فأنت لا تسمح لهاتين الصفحتين بالاتصال
بينهما فحسب، بل تسمح لأي صفحة أخرى لها <code>example.com</code> نطاقاً أعلى
(مثل <code>blog.example.com</code>). ويدرك المهاجم ذلك أيضاً، فيبني
سكربتاً خاصاً (<code>EvilScript</code>) يعمل داخل صفحة المدونة الخاصة بالمهاجم
(<code>BlogPage</code>). وفي الخطوة التالية (fig setdomain 2a)، ينفّذ
السكربت عملية <code>SetDomain</code> لتعديل خاصية نطاق <code>BlogPage</code> إلى <code>ExampleDomain</code>.</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-9-fig_setdomain_2a.webp" alt="مثال مضاد عبر الأصول عند الزمن 3"></p>
<p>والآن بعد أن صارت <code>BlogPage</code> تملك خاصية النطاق نفسها التي تملكها المستندان الآخران، استطاعت بنجاح تنفيذ عملية <code>ReadDOM</code> للوصول إلى محتواهما (fig setdomain 2b.)</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-10-fig_setdomain_2b.webp" alt="مثال مضاد عبر الأصول عند الزمن 4"></p>
<p>ويؤشّر هذا الهجوم على نقطة ضعف جوهرية في طريقة الخاصية هذه
للاتصال عبر الأصول: فإن أمان تطبيق يستخدم هذه الطريقة لا يكون
قوياً إلا بقدر أضعف حلقة في جميع الصفحات التي تتشارك النطاق الأساسي نفسه.
وسنناقش قريباً طريقة أخرى تُسمى PostMessage، ويمكن استخدامها لفئة أكثر
عمومية من الاتصال عبر الأصول، مع كونها أكثر أماناً.</p>
<h3 id="json-with-padding-jsonp-json-مع-حشو"><bdi>JSON with Padding (JSONP) </bdi>(JSON مع حشو)</h3>
<p>قبل إدخال تبادل الموارد عبر المصادر (CORS) (وسنناقشه قريباً)، كانت JSONP على الأرجح التقنية الأكثر رواجاً لتجاوز قيد سياسة الأصل نفسه على XMLHttpRequest، ولا تزال مستخدمة على نطاق واسع حتى اليوم. وتستغل JSONP حقيقة أن وسوم إدراج السكربتات في HTML (أي <code>&lt;script&gt;</code>) معفاة من سياسة الأصل نفسه*؛ أي أنك تستطيع إدراج سكربت من <em>أي</em> عنوان URL، ويستطيع المتصفّح تنفيذه بسهولة داخل المستند الحالي:</p>
<p>(* بدون هذا الإعفاء، لما أمكن تحميل مكتبات JavaScript، مثل JQuery، من نطاقات أخرى.)</p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">src</span>=<span class="hljs-string">&quot;http://www.example.com/myscript.js&quot;</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span>
</code></pre>
<p>يمكن لوسم السكربت أن يُستخدم للحصول على شيفرة، لكن كيف نستخدمه لاستقبال بيانات عشوائية (مثل كائن JSON) من نطاق مختلف؟ والمشكلة أن المتصفّح يتوقّع أن يكون محتوى <code>src</code> قطعة شيفرة JavaScript، لذا فإن مجرد توجيهه إلى مصدر بيانات (مثل ملف JSON أو HTML) يؤدّي إلى خطأ نحوي.</p>
<p>ومن الحلول الوسطية أن نلفّ البيانات المرغوبة داخل سلسلة يتعرّف عليها المتصفّح على أنها شيفرة JavaScript صالحة؛ وتُسمّى هذه السلسلة أحياناً <em>الحشو</em> (<em>padding</em>) (ومن هنا اسم «JSON مع حشو»). ويمكن أن يكون هذا الحشو أي شيفرة JavaScript اعتباطية، لكن العرف أنه اسم دالة استدعاء (معرَّفة أصلاً في المستند الحالي) يُفترض أن تُنفَّذ على بيانات الاستجابة:</p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">src</span>=<span class="hljs-string">&quot;http://www.example.com/mydata?jsonp=processData&quot;</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span>
</code></pre>
<p>يتعرّف الخادم في <code>www.example.com</code> على أنه طلب JSONP، ويلفّ البيانات المطلوبة داخل الوسيط <code>jsonp</code>:</p>
<pre><code class="language-javascript"><span class="hljs-title function_">processData</span>(mydata)
</code></pre>
<p>وهذا جملة JavaScript صالحة (وهي تطبيق الدالة &quot;processData&quot; على القيمة &quot;mydata&quot;)، ينفّذها المتصفّح داخل المستند الحالي.</p>
<p>وفي نموذجنا، تُنمذَج JSONP كنوع من طلبات HTTP يتضمّن مُعرِّف دالة الاستدعاء في الحقل <code>padding</code>. وبعد تلقّي طلب JSONP، يعيد الخادم استجابةً يلتفّ فيها المورد المطلوب (<code>payload</code>) داخل دالة الاستدعاء (<code>cb</code>).</p>
<pre><code class="language-alloy">sig CallbackID {}  // identifier of a callback function
// Request sent as a result of &lt;script&gt; tag
sig JsonpRequest in BrowserHttpRequest {
  padding: CallbackID
}{
  response in JsonpResponse
}
sig JsonpResponse in Resource {
  cb: CallbackID,
  payload: Resource
}
</code></pre>
<p>وحين يتلقّى المتصفّح الاستجابة، ينفّذ دالة الاستدعاء على الحمولة:</p>
<pre><code class="language-alloy">sig JsonpCallback extends EventHandler {
  cb: CallbackID,
  payload: Resource
}{
  causedBy in JsonpRequest
  let resp = causedBy.response | 
    cb = resp.@cb and
    -- result of JSONP request is passed on as an argument to the callback
    payload = resp.@payload
}
</code></pre>
<p>(و<code>EventHandler</code> نوع خاص من الاستدعاءات يجب أن يقع في وقت ما بعد استدعاء آخر، ويُشار إليه بـ <code>causedBy</code>؛ وسنستخدم معالِجات الأحداث لنمذجة الأفعال التي ها السكربتات استجابةً لأحداث المتصفّح.)</p>
<p>ولاحظ أن دالة الاستدعاء المنفَّذة هي نفسها التي تتضمّنها الاستجابة (<code>cb = resp.@cb</code>)، لكن <em>ليست</em> بالضرورة هي نفسها <code>padding</code> في طلب JSONP الأصلي. بمعنى آخر، لكي يعمل اتصال JSONP، يتحمّل الخادم مسؤولية بناء استجابة صحيحة تتضمّن الحشو الأصلي بوصفه دالة الاستدعاء (أي ضمان أن <code>JsonRequest.padding = JsonpResponse.cb</code>). ومن حيث المبدأ، يمكن للخادم أن يختار تضمين أي دالة استدعاء (أو أي قطعة JavaScript)، بما في ذلك دالة لا علاقة لها بـ <code>padding</code> في الطلب. وهذا يبرز خطراً محتملاً لـ JSONP: يجب أن يكون الخادم الذي يقبل طلبات JSONP موثوقاً وآمناً، لأنه يملك القدرة على تنفيذ أي قطعة شيفرة JavaScript داخل مستند العميل.</p>
<p><strong>التحليل:</strong> فحص الخاصية <code>Confidentiality</code> بمحلّل Alloy يعيد مثالاً مضاداً يُظهر أحد مخاطر JSONP الأمنية المحتملة. وفي هذا السيناريو، يجعل تطبيق التقويم (<code>CalendarServer</code>) موارده متاحة لمواقع الأطراف الثالثة عبر نقطة نهاية JSONP (<code>GetSchedule</code>). وحصراً للوصول إلى تلك الموارد، لا يعيد <code>CalendarServer</code> استجابةً تتضمن جدول المستخدم إلا إذا كان الطلب يتضمّن ملف تعريف ارتباط يحدّد ذلك المستخدم بدقّة.</p>
<p>ولاحظ أن بمجرد أن يوفّر خادم ما نقطة نهاية HTTP كخدمة JSONP، يصبح بإمكان أي شخص إجراء طلب JSONP إليها، بما في ذلك المواقع الخبيثة. وفي هذا السيناريو، تتضمّن صفحة اللافتة الإعلانية من <code>EvilServer</code> وسم <em>سكربت</em> يسبّب طلب <code>GetSchedule</code>، مع دالة استدعاء اسمها <code>Leak</code> بوصفها <code>padding</code>. وعادةً ما لا يملك مطوّر <code>AdBanner</code> وصولاً مباشراً إلى ملف تعريف ارتباط جلسة المستخدم الضحية (<code>MyCookie</code>) لـ <code>CalendarServer</code>. غير أن طلب JSONP يُرسَل إلى <code>CalendarServer</code>، لذا يُضمّنه المتصفّح تلقائياً <code>MyCookie</code>؛ و<code>CalendarServer</code> الذي تلقّى طلب JSONP يحمل <code>MyCookie</code> سيعيد مورد الضحية (<code>MySchedule</code>) ملتفّاً داخل الحشو <code>Leak</code> (fig jsonp 1.)</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-11-fig_jsonp_1.webp" alt="مثال مضاد لـ JSONP عند الزمن 0"></p>
<p>وفي الخطوة التالية، يفسّر المتصفّح استجابة JSONP على أنها استدعاء لـ <code>Leak(MySchedule)</code> (fig jsonp 2). وبقية الهجوم بسيطة؛ إذ يمكن ببساطة برمجة <code>Leak</code> لتوجيه الوسيط الوارد إلى <code>EvilServer</code>، مما يتيح للمهاجم الوصول إلى المعلومات الحسّاسة للضحية.</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-12-fig_jsonp_2.webp" alt="مثال مضاد لـ JSONP عند الزمن 1"></p>
<p>وهذا الهجوم، وهو مثال على <em>تزوير الطلب عبر المواقع</em> (cross-site request forgery، CSRF)، يُظهر ضعفاً جوهرياً في JSONP؛ فـ <em>أي</em> موقع على الويب يستطيع إجراء طلب JSONP بمجرد إدراج وسم <code>&lt;script&gt;</code> والوصول إلى الحمولة داخل الحشو. ويمكن التخفيف من هذا الخطر بطريقتين: (1) التأكّد من أن طلب JSONP لا يعيد بيانات حسّاسة أبداً، أو (2) استعمال آلية أخرى بدلاً من ملفات تعريف الارتباط (كالبطاقات السرّية مثلاً) لتفويض الطلب.</p>
<h3 id="postmessage">PostMessage</h3>
<p>PostMessage ميزة جديدة في HTML5 تتيح للسكربتات من مستندين (قد يكون أصلهما مختلفين) أن تتواصل فيما بينهما. وهي تقدّم بديلاً أكثر انضباطاً من طريقة ضبط الخاصية <code>domain</code>، لكنها تحمل مخاطرها الأمنية الخاصة.</p>
<p><code>PostMessage</code> هي دالة في واجهة المتصفّح تأخذ وسيطين: (1) البيانات المراد إرسالها (<code>message</code>)، و(2) أصل المستند الذي يستقبل الرسالة (<code>targetOrigin</code>):</p>
<pre><code class="language-alloy">sig PostMessage extends BrowserOp {
  message: Resource,
  targetOrigin: Origin
}
</code></pre>
<p>ولتلقّي رسالة من مستند آخر، يسجّل المستند المستقبِل معالِج أحداث يستدعيه المتصفّح نتيجةً لـ <code>PostMessage</code>:</p>
<pre><code class="language-alloy">sig ReceiveMessage extends EventHandler {
  data: Resource,
  srcOrigin: Origin
}{
  causedBy in PostMessage
  -- &quot;ReceiveMessage&quot; event is sent to the script with the correct context
  origin[to.context.src] = causedBy.targetOrigin
  -- messages match
  data = causedBy.@message
  -- the origin of the sender script is provided as &quot;srcOrigin&quot; param 
  srcOrigin = origin[causedBy.@from.context.src]
}
</code></pre>
<p>يمرّر المتصفّح وسيطين إلى <code>ReceiveMessage</code>: مورداً (<code>data</code>) يوافق الرسالة المُرسَلة، وأصل المستند المُرسِل (<code>srcOrigin</code>). وتحتوي حقيقة التوقيع على أربعة قيود تضمن أن كل <code>ReceiveMessage</code> سليم التكوين بالنسبة إلى <code>PostMessage</code> المقابل له.</p>
<p><strong>التحليل:</strong> لنطلب مرة أخرى من محلّل Alloy أن يخبرنا ما إذا كانت <code>PostMessage</code> طريقة آمنة لإجراء الاتصال عبر الأصول. وفي هذه المرة، يعيد المحلّل مثالاً مضاداً لخاصية <code>Integrity</code>، ما يعني أن المهاجم قادر على استغلال ثغرة في <code>PostMessage</code> لإدخال بيانات خبيثة إلى تطبيق موثوق.</p>
<p>ولاحظ أن آلية PostMessage افتراضياً لا تقيّد من يُسمح له بإرسال PostMessage؛ بمعنى آخر، يستطيع أي مستند أن يرسل رسالة إلى مستند آخر ما دام الأخير قد سجّل معالِج <code>ReceiveMessage</code>. فمثلاً، في النموذج المولَّد من Alloy التالي، يرسل <code>EvilScript</code> الذي يعمل داخل <code>AdBanner</code> رسالة <code>PostMessage</code> خبيثة إلى مستند أصله الهدف هو <code>EmailDomain</code> (fig postmessage 1.)</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-13-fig_postmessage_1.webp" alt="مثال مضاد لـ PostMessage عند الزمن 0"></p>
<p>ثم يوجّه المتصفّح هذه الرسالة إلى المستند (المستندات) ذات الأصل المقابل (في هذه الحالة، <code>InboxPage</code>). ما لم يفحص <code>InboxScript</code> قيمة <code>srcOrigin</code> تحديداً لاستبعاد الرسائل القادمة من أصول غير مرغوب فيها، فإن <code>InboxPage</code> سيقبل البيانات الخبيثة، وقد يقود ذلك إلى هجمات أمنية أخرى. (فمثلاً، قد يضمّن قطعة JavaScript لتنفيذ هجوم XSS.) وهذا مبيّن في fig postmessage 1.</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-14-fig_postmessage_2.webp" alt="مثال مضاد لـ PostMessage عند الزمن 1"></p>
<p>وكما يوضّح هذا المثال، فإن <code>PostMessage</code> ليست آمنة افتراضياً، ومن مسؤولية المستند المستقبِل <em>إضافةً</em> إلى ذلك أن يفحص الوسيط <code>srcOrigin</code> للتأكّد من أن الرسالة قادمة من مستند موثوق. وللأسف، فإن كثيراً من المواقع تُسقط هذا الفحص في الممارسة العملية، مما يمكّن مستنداً خبيثاً من حقن محتوى سيّئ ضمن <code>PostMessage</code><sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>.</p>
<p>غير أن إغفال فحص الأصل قد لا يكون نتيجةً لسوء فهم لدى المبرمج فحسب. فإن تطبيق الفحص المناسب على رسالة واردة في PostMessage قد يكون صعباً؛ ففي بعض التطبيقات يصعب تحديد قائمة الأصول الموثوقة التي يُتوقّع أن تصلك الرسائل منها مسبقاً. (وفي بعض التطبيقات قد تتغيّر هذه القائمة حتى ديناميكياً.) وهذا ما يبرز مرة أخرى التوتر بين الأمان والوظيفة: إذ يمكن استخدام PostMessage لإجراء اتصال آمن عبر الأصول، لكن ذلك فقط حين تكون قائمة الأصول الموثوقة معروفة.</p>
<h3 id="cross-origin-resource-sharing-cors-تبادل-الموارد-عبر-المصادر"><bdi>Cross-Origin Resource Sharing (CORS) </bdi>(تبادل الموارد عبر المصادر)</h3>
<p>تبادل الموارد عبر المصادر (CORS) آلية مصمّمة للسماح لخادم بأن يشارك موارده مع مواقع من أصول مختلفة. وبوجه مفيد جداً، يمكن استخدام CORS من قِبل سكربت من أصل واحد لإجراء طلبات إلى خادم له أصل مختلف، بما يتجاوز فعلياً قيد سياسة الأصل نفسه على طلبات Ajax عبر المصادر.</p>
<p>وباختصار، تنطوي عملية CORS النموذجية على خطوتين: (1) يُضمّن سكربت يريد الوصول إلى مورد من خادم خارجي، في طلبه، ترويسة &quot;Origin&quot; تحدّد أصل السكربت، و(2) يُضمّن الخادم ترويسة &quot;Access-Control-Allow-Origin&quot; ضمن استجابته، إشارةً إلى مجموعة الأصول المسموح لها بالوصول إلى مورد الخادم. وافتراضياً، من دون CORS، كان المتصفّح يمنع السكربت من إجراء طلب عبر المصادر من الأساس، امتثالاً لسياسة الأصل نفسه. لكن مع تفعيل CORS، يسمح المتصفّح للسكربت بإرسال الطلب والوصول إلى استجابته، لكن <em>فقط إذا</em> كانت &quot;Origin&quot; إحدى الأصول المحدَّدة في &quot;Access-Control-Allow-Origin&quot;.</p>
<p>(ويتضمّن CORS إضافةً إلى ذلك فكرة <em>الطلبات التحقّق المسبقة</em> (preflight requests)، التي لا نتناولها هنا، لدعم أنواع معقّدة من الطلبات عبر المصادر إلى جانب GET و POST.)</p>
<p>في Alloy، نمذذج طلب CORS كنوع خاص من <code>XmlHttpRequest</code>، بحقلين إضافيين هما <code>origin</code> و<code>allowedOrigins</code>:</p>
<pre><code class="language-alloy">sig CorsRequest in XmlHttpRequest {
  -- &quot;origin&quot; header in request from client
  origin: Origin,
  -- &quot;access-control-allow-origin&quot; header in response from server
  allowedOrigins: set Origin
}{
  from in Script
}
</code></pre>
<p>ثم نستخدم حقيقة في Alloy اسمها <code>corsRule</code> لوصف ما الذي يشكّل طلب CORS صالحاً:</p>
<pre><code class="language-alloy">fact corsRule {
  all r: CorsRequest |
    -- the origin header of a CORS request matches the script context
    r.origin = origin[r.from.context.src] and
    -- the specified origin is one of the allowed origins
    r.origin in r.allowedOrigins
}
</code></pre>
<p><strong>التحليل:</strong> هل يمكن إساءة استعمال CORS بطريقة تسمح للمهاجم باختراق أمان موقع موثوق؟ وعند سؤاله، يعيد محلّل Alloy مثالاً مضاداً بسيطاً لخاصية <code>Confidentiality</code>.</p>
<p>وهنا، يقرّر مطوّر تطبيق التقويم أن يشارك بعض موارده مع تطبيقات أخرى باستخدام آلية CORS. وللأسف، ضُبط <code>CalendarServer</code> بحيث يعيد <code>Origin</code> (الذي يمثّل مجموعة قيم الأصول كلها) لترويسة <code>access-control-allow-origin</code> في استجابات CORS. ونتيجةً لذلك، يُسمح لسكربت من أي أصل، بما في ذلك <code>EvilDomain</code>، بإجراء طلب عبر المواقع إلى <code>CalendarServer</code> وقراءة استجابته (fig cors).</p>
<p><img src="/arabic-cs-library/images/500-lines/same-origin-policy-15-fig_cors.webp" alt="مثال مضاد لـ CORS"></p>
<p>يُبرز هذا المثال خطأً شائعاً يرتكبه المطوّرون مع CORS: استعمال القيمة &quot;*&quot; القيمة البديلة لترويسة &quot;access-control-allow-origin&quot;، ما يسمح لأي موقع بالوصول إلى مورد على الخادم. وهذا النمط من الوصول مناسب إذا كان المورد يُعدّ عاماً ومتاحاً للجميع. لكن اتضح أن مواقع كثيرة تستعمل &quot;*&quot; القيمة الافتراضية حتى للموارد الخاصة، فتسمح بذلك عَرَضاً للسكربتات الخبيثة بالوصول إليها عبر طلبات CORS<sup class="footnote-ref"><a href="#fn2" id="fnref2">[2]</a></sup>.</p>
<p>ولماذا يستخدم مطوّر القيمة البديلة على الإطلاق؟ تبيّن أن تحديد الأصول المسموح بها قد يكون صعباً، إذ قد لا يتضح وقت التصميم أي الأصول ينبغي منحها الوصول وقت التشغيل (على نحو مشابه لمشكلة PostMessage التي ناقشناها أعلاه). فمثلاً، قد تسمحمعين الخدمة لتطبيقات الأطراف الثالثة بالاشتراك في مواردها ديناميكياً.</p>
<h2 id="conclusion-الخلاصة"><bdi>Conclusion </bdi>(الخلاصة)</h2>
<p>في هذا الفصل، انطلقنا لبناء وثيقة تقدّم فهماً واضحاً لسياسة الأصل نفسه وآلياتها المرتبطة، عبر بناء <em>نموذج</em> (<em>model</em>) للسياسة في لغة اسمها Alloy. ونموذجنا لسياسة الأصل نفسه ليس تطبيقاً بالمعنى التقليدي، ولا يمكن نشره للاستخدام، بخلاف المخرجات المعروضة في الفصول الأخرى. وبدلاً من ذلك، أردنا أن نُظهر العناصر الرئيسية وراء نهجنا في «النمذجة الرشيقة»: (1) البدء بنموذج صغير ومجرَّد للنظام وإضافة التفاصيل <em>على نحو تزايدي</em> حسب الحاجة، و(2) تحديد <em>خصائص</em> يُتوقّع أن يحققها النظام، و(3) تطبيق <em>تحليل صارم</em> (<em>rigorous analysis</em>) لاستكشاف أي عيوب محتملة في تصميم النظام. وبطبيعة الحال، فقد كُتب هذا الفصل بعد وقت طويل من إدخال سياسة الأصل نفسه، لكننا نعتقد أن هذا النوع من النمذجة قد يكون أكثر فائدة لو أُنجز في مرحلة مبكرة من تصميم النظام.</p>
<p>وإلى جانب سياسة الأصل نفسه، استُخدم Alloy لنمذجة مجموعة متنوعة من الأنظمة عبر مجالات مختلفة—من بروتوكولات الشبكة، إلى الويب الدلالي، إلى أمن البايت كود، إلى التصويت الإلكتروني والأنظمة الطبية. وقد قاد تحليل Alloy في كثير من هذه الأنظمة إلى اكتشاف عيوب في التصميم وأخطاء كانت قد خفيت عن المطوّرين، في بعض الحالات لسنوات. وندعو قرّاءنا إلى زيارة <a href="http://alloy.mit.edu">صفحة Alloy</a> وتجربة بناء نموذج نظامهم المفضّل!</p>
<h2 id="appendix-reusing-modules-in-alloy-إعادة-استعمال-الوحدات-في-alloy"><bdi>Appendix: Reusing Modules in Alloy </bdi>(إعادة استعمال الوحدات في Alloy)</h2>
<p><span class="content-anchor" id="500l.sop.appendix"></span>
كما ذُكر سابقاً في هذا الفصل، لا يضع Alloy أي افتراضات عن سلوك النظام الذي يجري نمذجته. وغياب أي نمطية (paradigm) مدمجة يتيح للمستخدم ترميز مجموعة واسعة من أنماط النمذجة باستخدام نواة صغيرة من بنيات اللغة الأساسية. يمكننا، على سبيل المثال، أن نحدّد نظاماً كآلة حالات، أو كنموذج بيانات له ثوابت معقّدة (invariants)، أو كنموذج أحداث موزّع بساعة عامة، أو أي نمط آخر يكون أنسب للمسألة المطروحة. ويمكن التقاط الأنماط شائعة الاستخدام في وحدة عامة يُعاد استخدامها عبر أنظمة متعددة.</p>
<p>وفي نموذجنا لسياسة الأصل نفسه، نمذج النظام كمجموعة من نقاط النهاية تتواصل فيما بينها عبر إجراء استدعاء <em>call</em> واحد أو أكثر. وبما أن مفهوم <em>الاستدعاء</em> (<em>call</em>) مفهوم عام إلى حد كبير، فإننا نغلّف وصفه في وحدة Alloy منفصلة، تُستورد من وحدات أخرى تعتمد عليه -- على نحو يشبه المكتبات القياسية في لغات البرمجة:</p>
<pre><code class="language-alloy">module call[T] 
</code></pre>
<p>في تصريح الوحدة هذا، تمثّل <code>T</code> وسيط نوع (type parameter) يمكن أن يُنشأ بنوع ملموس يُقدَّم عند استيراد الوحدة. وسنرى بعد قليل كيف يُستعمل وسيط النوع هذا.</p>
<p>من المفيد غالباً أن نوصيف تنفيذ النظام بأنه يجري على إطار زمني عام، بحيث يمكننا الحديث عن الاستدعاءات بأنها تقع قبل بعضها أو بعدها (أو في الوقت نفسه). و لتمثيل فكرة الزمن، نقدّم توقيعاً جديداً اسمه <code>Time</code>:</p>
<pre><code class="language-alloy">open util/ordering[Time] as ord
sig Time {}
</code></pre>
<p>في Alloy، تُعد <code>util/ordering</code> وحدة مدمجة تفرض ترتيباً كلياً (total order) على وسيط النوع، ولذلك فإن استيراد <code>ordering[Time]</code> يمنحنا مجموعة من عناصر <code>Time</code> تتصرّف مثل غيرها من المجموعات المرتّبة كلياً (مثل الأعداد الطبيعية).</p>
<p>ولاحظ أن <code>Time</code> لا تحمل أي شيء مميّز على الإطلاق؛ كان يمكننا أن نسمّيها بأي اسم آخر (مثل <code>Step</code> أو <code>State</code>) دون أن يغيّر ذلك سلوك النموذج إطلاقاً. وكل ما نفعله هنا هو استعمال عمود إضافي في علاقة بوصفه طريقة لتمثيل محتوى حقل عند نقاط مختلفة في تنفيذ النظام؛ فمثلاً <code>cookies</code> في توقيع <code>Browser</code>. وبهذا المعنى، فإن عناصر <code>Time</code> ليست سوى عناصر مساعدة تُستعمل كفهرس من نوع ما.</p>
<p>ويحدث كل استدعاء بين نقطتين زمنيتين—زمنَي <code>start</code> و<code>end</code>— ويرتبط بمُرسِل (يمثّله <code>from</code>) ومستلِم (<code>to</code>):</p>
<pre><code class="language-alloy">abstract sig Call { start, end: Time, from, to: T } 
</code></pre>
<p>وتذكّر أننا في مناقشتنا لطلبات HTTP استوردنا الوحدة <code>call</code> بتمرير <code>Endpoint</code> كوسيط نوع لها. ونتيجةً لذلك، يُنشأ النوع المُعامَل <code>T</code> بنوع <code>Endpoint</code>، فنحصل على مجموعة من عناصر <code>Call</code> المرتبطة بزوج من نقطتَي الإرسال والاستلام. ويمكن استيراد الوحدة عدّة مرّات؛ فمثلاً يمكننا أن نصرّح بتوقيع اسمه <code>UnixProcess</code>، وأن ننشئ الوحدة <code>call</code> للحصول على مجموعة منفصلة من عناصر <code>Call</code> تُرسَل من عملية Unix إلى أخرى.</p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>Sooel Son and Vitaly Shmatikov. <em>The Postman Always Rings Twice: Attacking and Defending postMessage in HTML5 Websites</em>. Network and Distributed System Security Symposium (NDSS), 2013. <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn2" class="footnote-item"><p>Sebastian Lekies, Martin Johns, and Walter Tighzert. <em>The State of the Cross-Domain Nation</em>. Web 2.0 Security and Privacy (W2SP), 2011. <a href="#fnref2" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,s={book:e,chapter:o,chapterTitle:n,slug:c,title:d,headings:a,html:t};export{e as book,o as chapter,n as chapterTitle,s as default,a as headings,t as html,c as slug,d as title};
