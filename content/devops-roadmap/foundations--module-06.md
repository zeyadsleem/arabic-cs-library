---
title: "Module 6: Optimize - Keep Improving (التحسين - واصل التحسّن)"
lang: ar
source: https://devopsroadmap.io/foundations/module-06
---

# Module 6: Optimize - Keep Improving (التحسين - واصل التحسّن)

## Module Overview (نظرة عامة على الوحدة) {#module-overview}

- إجراء مراجعات رشيقة (Agile retrospectives) لتحليل مجالات التحسين.
- تحسين أداء الشيفرة وتأمين سلسلة توريد البرمجيات.
- تنفيذ معمارية متعدّدة البيئات مع نظام تجميع السجلات لتحقيق القابلية للملاحظة.
- إعداد أتمتة الإصدار من البداية إلى النهاية واستكشاف النشر المستمر عبر GitOps وArgo CD.
- تنفيذ المشروع العملي التدريجي، HiveBox المرحلة 6.

::: {.tip title="مجالات التركيز"}
التخطيط (12.5%)، البرمجة (12.5%)، البنية التحتية (12.5%)، الحاويات (12.5%)، التكامل المستمر (CI) (12.5%)، التسليم المستمر (CD) (12.5%)، النشر المستمر (25%)
:::

## 6.1 Planning - Agile Retrospective (التخطيط - المراجعة الرشيقة) {#61-planning---agile-retrospective}

### Audience (الجمهور) {#61-audience}

**الجمهور المستهدف:** أدوار DevOps وأدوار البرمجيات

### What you need to know (ما تحتاج إلى معرفته) {#61-what-you-need-to-know}

- بحكم تصميمه، صُمّم أجايل ليكون تكراريًّا. لذا من الضروري مراجعة `ما سار على نحو جيد` و`ما يمكن تحسينه`.
- هنا تأتي `retrospective` (المراجعة، وتُختصر أحيانًا بـ `retro`) بعد كل تكرار (أو بضعة تكرارات) للتعلّم من الماضي وتحسين المستقبل.
- يمكن القول إنّ «عقلية التحسّن المستمر» هي العامل الأهم في نجاح المراجعة. لا تذعر عند حدوث الأخطاء؛ بل اهدف فقط إلى تحسين عملياتك وسير عملك وأدواتك وتواصلك في كل تكرار.
- جانب مهم آخر هو أن تكون المراجعة بلا لوم. ينبغي أن تكون المراجعة مساحة آمنة للجميع، وينبغي أن يدور النقاش حول الأنظمة والأدوات والعمليات بدلًا من لوم الأفراد.
- من المهم أيضًا أن تكون مدفوعًا بالبيانات عبر استخدام المقاييس والأرقام بدلًا من مجرّد التخمين. إذا كانت هناك مشكلتان ينبغي معالجتهما لاحقًا، فينبغي أن تستند الأولوية إلى عوامل مثل عدد العملاء الذين سيستفيدون منها والوقت اللازم لإصلاحها مقارنةً بأثرها.
- في نهاية المراجعة، ينبغي أن تكون هناك `نتائج قابلة للتنفيذ`؛ فبدون التوصل إلى تحسينات محدّدة، تكون المراجعة كلها بلا قيمة!
وأخيرًا، تذكّر أنّ المراجعة لا تتعلّق بالأمور السيئة فقط؛ بل هي أيضًا وقت للاحتفال بالنجاحات والإشادة بالإنجازات والسلوكات الإيجابية.

### Resources (المصادر) {#61-resources}

- [Sprint Retrospective: How to Hold an Effective Meeting - Atlassian](https://www.atlassian.com/team-playbook/plays/retrospective)

## 6.2 Code - Performance Optimization (البرمجة - تحسين الأداء) {#62-code---performance-optimization}

### Audience (الجمهور) {#62-audience}

**الجمهور المستهدف:** أدوار DevOps وأدوار البرمجيات

### What you need to know (ما تحتاج إلى معرفته) {#62-what-you-need-to-know}

- بصراحة، في معظم الأحيان لا يحتاج مهندسو DevOps إلى كتابة شيفرة فائقة التحسين. ينبغي أن تكون الشيفرة عالية الجودة، لكننا في الغالب لا نحتاج إلى استنفاد كل جزء منها، لذا لن نتعمّق في «ترميز Big O» هنا. في المقابل، الشيفرة غير الفعّالة غير مرغوبة، لذا عليك تعلّم أساسيات تحسين الأداء.
- أولًا وقبل كل شيء، تجنّب `التحسين المبكّر` (Premature Optimization)! فتحسين الشيفرة مبكرًا جدًّا يؤدّي عادةً إلى حلول معقّدة غير ضرورية وإهدار الكثير من الوقت دون عائد جيد. ركّز أولًا على حالات الاستخدام الحرجة فقط، ثم حسّن بناءً على مشكلات الأداء الفعلية كلما تقدّمت.
- إذا عرفت من البداية أنك تحتاج إلى حل عالي الأداء، فابدأ بلغة برمجة أو إطار عمل معروف بذلك. ستوفّر جهدًا كبيرًا إن اخترت الأداة الصحيحة مبكرًا. واتّبع أيضًا أفضل ممارسات اللغة المختارة لتحسين الأداء.
- من الطرق البسيطة لتحسين أداء الشيفرة `التخزين المؤقّت` (Caching). استخدمه كلما أمكن على جميع المستويات، مثل التخزين المؤقّت لقاعدة البيانات، والتخزين المؤقّت في الذاكرة عبر Valkey أو Memcached كطبقة تخزين مؤقّت، وحتى التخزين المؤقّت لـ DNS الذي قد يوفّر عليك الكثير من الطلبات غير الضرورية (وقد يكون التخزين المؤقّت الخارجي مفيدًا أيضًا، مثل استخدام شبكة توصيل المحتوى «CDN» لتخزين المحتوى الساكن مؤقّتًا).
- وباتّباع مفهوم التخزين المؤقّت نفسه، حاول تقليل نداءات واجهات البرمجة الخارجية. فأسرع طلب هو الطلب الذي لم يُرسل أبدًا!
- تجنّب العمليات المملّة مثل نداء دالة بشكل متكرّر بينما يمكن نداؤها مرة واحدة خارج الحلقة. وكقاعدة عامة، ينبغي أن يكون أي شيفرة لا تتغيّر بين التكرارات خارج الحلقة.
- أخيرًا، إن احتجت إلى التعمّق أكثر وتحسين شيفرتك (مجددًا، إن لزم الأمر)، فإنّ أدوات التحليل (Profiling) هي أفضل صديق لك.

### Resources (المصادر) {#62-resources}

- [Optimizing Performance: Tips for Speeding Up Your Applications - SkillReactor](https://www.skillreactor.io/blog/optimizing-performance-tips-for-speeding-up-your-applications/)
- [Programming Optimization - Codecademy](https://www.codecademy.com/resources/docs/general/programming-optimization)

## 6.3 Continuous Integration - Software Supply Chain Security (التكامل المستمر - أمن سلسلة توريد البرمجيات) {#63-continuous-integration---software-supply-chain-security}

### Audience (الجمهور) {#63-audience}

**الجمهور المستهدف:** أدوار DevOps وأدوار البرمجيات

### What you need to know (ما تحتاج إلى معرفته) {#63-what-you-need-to-know}

- كما ذُكر في بداية خارطة الطريق هذه، فإنّ الأمان مدمج في كل قسم ولا يُعامَل كموضوع منفصل. ومع ذلك، فإنّ أمن سلسلة توريد البرمجيات من أكبر التهديدات للبرمجيات الحديثة. لذا من المهم تناوله بمزيد من التفصيل، خاصةً من منظور الأمان المستمر.
- يشير أمن سلسلة توريد البرمجيات (Software Supply Chain Security) إلى المخاطر والثغرات التي تُدخَل عبر البرمجيات الخارجية والاعتماديات والأدوات والعمليات المتضمّنة في تطوير البرمجيات وبنائها ونشرها وصيانتها.
- إنّ تطبيق ممارسات أمان سليمة في كل خطوة من خطوات إنتاج البرمجيات ودورة حياة تطوير البرمجيات (SDLC) يقلّل من خطر الثغرات والاختراق.

- فيما يلي أهم الممارسات التي يمكن تضمينها في خطوط أنابيب التكامل المستمر:
  - بدءًا من التطوير، ينبغي توقيع كل [التزام Git](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification) حتى يتمكّن الآخرون من التأكّد من أنّ التغييرات تأتي من مصدر موثوق.
  - افحص الشيفرة بحثًا عن الأسرار والبيانات الحسّاسة لضمان عدم تخزين أيّ شيء عن طريق الخطأ في مستودع Git.
  - أعدّ [أداة SBOM](https://www.linuxfoundation.org/research/the-state-of-software-bill-of-materials-sbom-and-cybersecurity-readiness) للإبلاغ عن جميع المكوّنات والمكتبات والاعتماديات المستخدمة في برمجيتك.
  - حافظ على تحديث اعتماديات الشيفرة باستخدام أدوات مثل [Dependabot](https://docs.github.com/en/code-security/getting-started/dependabot-quickstart-guide).
  - استخدم دائمًا إصدارات غير قابلة للتغيير، مثل تثبيت `commit hash` بدلًا من الإصدارات القابلة للتغيير مثل `tags`. (ستتولّى أدوات الاعتماديات مثل Dependabot عملية التحديث).
  - شغّل `اختبار أمن التطبيقات الساكن` (Static Application Security Testing — SAST) على شيفرتك باستخدام أدوات مثل [SonarQube](https://www.sonarsource.com/products/sonarqube/).
  - افحص Dockerfile وصورة الحاوية باستخدام [Grype](https://github.com/anchore/grype) أو [Docker Scout](https://docs.docker.com/scout/).
  - حالما تبني صورة الحاوية وتفحصها، وقّعها باستخدام [Cosign](https://github.com/sigstore/cosign) لضمان ألّا يستطيع أحد التلاعب بها.
  - قبل الإصدار والنشر، افحص البنية التحتية كشيفرة (IaC) مثل ملفات Terraform وبيانات Kubernetes الوصفية باستخدام [Terrascan](https://github.com/tenable/terrascan) (واستخدم أيضًا أدوات فحص ملفات K8s مثل [KubeLinter](https://github.com/stackrox/kube-linter)).
- هناك ممارسات وأدوات أخرى كثيرة، لكن ما ذُكر يُعدّ الحدّ الأدنى.
عمومًا، تبنَّ `أمن الإزاحة إلى اليسار` (Shift Left Security) بحيث تشغّل فحوصات الأمان مبكرًا في عملية التطوير لاكتشاف الثغرات في أقرب وقت ممكن.
- أخيرًا، احرص دائمًا على أن يكون جميع أعضاء الفريق على دراية بأفضل ممارسات الأمان؛ فعادةً ما يكون العامل البشري هو الحلقة الأضعف في سلسلة الأمان!

### Resources (المصادر) {#63-resources}

- [What is software supply chain security? - Red Hat](https://www.redhat.com/en/topics/security/what-is-software-supply-chain-security)
- [The Complete Guide to Software Supply Chain Security - FOSSA](https://fossa.com/learn/software-supply-chain-security)

## 6.4 Infrastructure - Multi-environment Architecture (البنية التحتية - معمارية متعدّدة البيئات) {#64-infrastructure---multi-environment-architecture}

### Audience (الجمهور) {#64-audience}

**الجمهور المستهدف:** أدوار DevOps وأدوار البرمجيات

### What you need to know (ما تحتاج إلى معرفته) {#64-what-you-need-to-know}

- ما لم تختبر في بيئة الإنتاج (وهو أمر سيئ حقًّا)، فإنّ واحدة من المهام الشائعة لمهندس DevOps هي بناء بيئات متعدّدة لحلك. وعادةً ما تكون بين 2 و4 بيئات مثل التطوير والاختبار والتهيئة (staging) والإنتاج.
- بدءًا من إدارة المصدر، توجد للشيفرة أنماط كثيرة لإدارة معمارية متعدّدة البيئات. والنمط الشهير (لكنه يُعدّ الآن قديمًا) هو `Gitflow`، والآن [التطوير القائم على الجذع](https://trunkbaseddevelopment.com/) (Trunk-based development)، حيث يكون لديك فرع واحد طويل الأجل (`main`) وفروع ميزات قصيرة الأجل كثيرة. من المهم أن تقرّر أيّ نموذج تفريع ستستخدمه لأنّه سيؤثّر في كيفية بنائك للمعمارية متعدّدة البيئات.

- بالنسبة لشيفرة البنية التحتية، تجنّب التفريع واستخدم بنية مسطّحة حيث تُمثَّل جميع البيئات كأدلّة بدلًا من فروع.
- بعد ذلك، عليك التفكير في عزل البيئات. من الناحية المثالية، ينبغي أن تكون البيئات معزولة تمامًا، لكنها قد لا تكون كذلك لأسباب كثيرة! على سبيل المثال، ترغب شركات ناشئة كثيرة في التحرّك بسرعة وتفتقر إلى الموارد البشرية لفعل ذلك بشكل صحيح أو حتى لتوفير التكاليف.
- التوازن بين العزل والتكلفة جوهري. فمستويات العزل الأعلى تعني تكاليف أعلى، لذا عليك مراجعة جميع الخيارات واتّخاذ قرار مدروس قبل الانتقال إلى العزل الكامل. وإلا فقد تحرق ميزانيتك بسهولة دون عائد كبير على الاستثمار.
- **أهم نصيحة هنا**: عندما تقرّر إنشاء معمارية متعدّدة البيئات، احرص على إنشاء أساس مشترك وتوسيعه. لا تستخدم بيئة واحدة، خاصةً بيئة الإنتاج، كأساس.
- وأيضًا، حالما تقرّر المضي في تبنّي البيئات المتعدّدة، ستحتاج حتمًا إلى تبنّي البنية التحتية كشيفرة (IaC)؛ وإلا سيكون من الصعب إدارتها. وينطبق ذلك على Terraform وKubernetes.
- حاول دائمًا تقليل `انحراف البيئات` (Environment Drift)، أي ينبغي أن تكون جميع البيئات أقرب ما يمكن إلى بعضها. وقد حسّنت ثورة الحاويات ذلك كثيرًا، إذ يمكنك تشغيل البرمجيات نفسها بسهولة، لكنّ البنية التحتية ليست مجرّد حاويات.
- بالطبع ستكون هناك فروق بين البيئات، لكنّ أهمّ اثنتين هما التهيئة (staging) والإنتاج. ينبغي أن تكون بيئة التهيئة نسخة مصغّرة من بيئة الإنتاج حتى تتمكّن من اكتشاف أيّ أخطاء مبكرًا قبل عملائك.
- مراقبة البيئات المتعدّدة وقابليتها للملاحظة أمر لا بدّ منه، ليس للسجلات والمقاييس فحسب بل للتكاليف والنفقات أيضًا.
- ينبغي أن تنشئ تنبيهًا للتكلفة لدى مزوّد السحابة لديك! وإن لم تفعل، فستندم عاجلًا أو آجلًا.
إعداد البيئات المتعدّدة موضوع غير تافه، لكن مثل أيّ شيء آخر، فإنّ تنفيذه تدريجيًّا سيساعدك على تحقيق نتائج سريعة والتحسّن مع الوقت.

### Resources (المصادر) {#64-resources}

- [Comparing Git workflows: What you should know - Atlassian](https://www.atlassian.com/git/tutorials/comparing-workflows)
- [How to Manage Multiple Terraform Environments Efficiently - Spacelift](https://spacelift.io/blog/terraform-environments)
- [Multi-tenancy - Kubernetes](https://kubernetes.io/docs/concepts/security/multi-tenancy/)

## 6.5 Containers - Kubernetes Operators (الحاويات - مشغّلات Kubernetes) {#65-containers---kubernetes-operators}

### Audience (الجمهور) {#65-audience}

**الجمهور المستهدف:** أدوار DevOps

### What you need to know (ما تحتاج إلى معرفته) {#65-what-you-need-to-know}

- كما ذُكر في الوحدات السابقة، يُعدّ Kubernetes من أفضل الاختراعات التقنية في العقد الأخير، إذ أعاد تشكيل المشهد التقني بأكمله. قبل Kubernetes، كانت عمليات البنية التحتية غير موحّدة وشهدت إعادة اختراع كثيرة للعجلة.
- يأتي Kubernetes بمجموعة من الأوليات المدمجة مثل `Pod` و`Deployment` و`ConfigMap`، والأهم من ذلك `StatefulSet`. ومع ذلك، فإنّ دعم Kubernetes للحالة (Stateful) عام، لذا يصعب تشغيل التطبيقات التي تحتفظ بحالة والتطبيقات المعقّدة مثل قواعد البيانات والأنظمة الموزّعة دون عمل إضافي كثير.
- لكن أحد الجوانب الرائعة في Kubernetes هو قابلية التوسّع. فبحكم تصميمه، يمكنك إدخال منطق جديد إلى Kubernetes للتعامل مع أحمال عمل محدّدة تحتفظ بحالة؛ على سبيل المثال، يمكنك أن يكون لديك نوع (kind) جديد للتعامل مع PostgreSQL، ليس في الإعداد فقط بل في عمليات اليوم الثاني (day-2) مثل النسخ الاحتياطي والترقية. ويُسمّى نمط التوسّع هذا `Operator` (المشغّل).
- إذن، ما هي مشغّلات Kubernetes في النهاية؟ ولماذا نحتاج إليها؟
  > المشغّلات هي امتدادات برمجية لـ Kubernetes تستخدم موارد مخصّصة لإدارة التطبيقات ومكوّناتها. وهدف المشغّل هو تجسيد المعرفة المجالية في البرمجيات بما يساعد على تبسيط إدارة التطبيقات المعقّدة على Kubernetes.
- وبالتالي، فإنّ المشغّل هو ببساطة [وحدة تحكّم](https://kubernetes.io/docs/concepts/architecture/controller/) (controller) تراقب أحداث [مورد مخصّص](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/) (custom resource) في واجهة Kubernetes البرمجية وتتّخذ إجراءات بناءً على منطق المشغّل.

شكل توضيحي: مسار عمل مشغّل Kubernetes، حيث يراقب المشغّل أحداث الموارد المخصّصة عبر واجهة Kubernetes البرمجية ثم يتّخذ إجراءات وفق منطقه.

- يُعرَّف هذا المنطق في Kubernetes عبر **تعريفات الموارد المخصّصة** (Custom Resource Definitions — CRDs) التي توسّع واجهة Kubernetes البرمجية لتضمين أنواع موارد جديدة يمكن للمشغّل إدارتها. ويمكنك سرد الـ CRDs في عنقودك بتشغيل `kubectl get customresourcedefinitions`.
- ليست كل المشغّلات متشابهة! فقد تكون لها مستويات قدرة مختلفة. وهناك خمسة مستويات لنضج المشغّل:
  - **التثبيت الأساسي**: يتعامل مع التثبيت.
  - **الترقيات السلسة**: يدير ترقيات التطبيق.
  - **دورة الحياة الكاملة**: ينفّذ التوسّع التلقائي والنسخ الاحتياطي وغيرها.
  - **الرؤى العميقة**: يوفّر المراقبة والتنبيهات.
  - **الطيار الآلي**: إدارة مؤتمتة بالكامل.
- من المصادر الجيدة لمزيد من المشغّلات [OperatorHub.io](https://operatorhub.io/)؛ فهو يضم أكثر من 350 مشغّلًا.
- ستستخدم غالبًا مشغّلًا موجودًا. ولست بحاجة إلى تطوير مشغّل بنفسك. ومن المشغّلات الشائعة [Prometheus](https://github.com/prometheus-operator/prometheus-operator) و[ExternalDNS](https://github.com/kubernetes-sigs/external-dns) و[Cert-Manager](https://github.com/cert-manager/cert-manager).
- أخيرًا، لا تحتاج في البداية إلى معرفة كثير عن التفاصيل الداخلية لمشغّلات Kubernetes، لكن ينبغي بالتأكيد أن يكون لديك فهم جيد لهذا المفهوم لأنها ستعمل في عنقودك.

### Resources (المصادر) {#65-resources}

- [What is an Operator? - OperatorHub](https://operatorhub.io/what-is-an-operator)
- [How to explain Kubernetes Operators in plain English - The Enterprisers Project](https://enterprisersproject.com/article/2019/2/kubernetes-operators-plain-english)
- [Operator pattern - Kubernetes Docs](https://kubernetes.io/docs/concepts/extend-kubernetes/operator/)
- [Operator Capability Levels - Operator SDK](https://sdk.operatorframework.io/docs/overview/operator-capabilities/)

## 6.6 Continuous Delivery - End-to-End Release Automation (التسليم المستمر - أتمتة الإصدار من البداية إلى النهاية) {#66-continuous-delivery---end-to-end-release-automation}

### Audience (الجمهور) {#66-audience}

**الجمهور المستهدف:** أدوار DevOps وأدوار البرمجيات

### What you need to know (ما تحتاج إلى معرفته) {#66-what-you-need-to-know}

- قبل الغوص في النشر المستمر، نحتاج إلى إلقاء نظرة على أتمتة الإصدار من البداية إلى النهاية في التسليم المستمر، وهي عملية إنتاج منتجات جاهزة للنشر.
- في الواقع، هناك أنواع كثيرة للإصدار، لكن يمكن حصرها في نوعين: `الإصدار المُرقَّم` (Versioned release) و`الإصدار المتدحرج` (Rolling release).
- في الإصدار المُرقَّم، تُصدر مُخرَجًا بإصدار محدّد مثل `1.0.0`. وتُعدّ [الإصدارة الدلالية](https://semver.org/) (Semantic Versioning) من أشهر أنماط الإصدار، لكنها ليست الوحيدة. وينبغي أن يرقّي المستخدمون عن قصد إلى الإصدار الجديد إن احتاجوا إلى أحدث التحديثات. وهذا النوع شائع في شيفرة التطبيقات، خاصةً إن كان لديك مستهلكون خارجيون.
- في الإصدارات المتدحرجة، تُصدر مُخرَجًا بعلامة مثل تجزئة Git أو حتى اسم فرع، يعمل كمَرجع أو مؤشّر فقط. وسيحصل المستخدمون دائمًا على أحدث التحديثات في أيّ وقت. وهذا النوع شائع في البنية التحتية كشيفرة، خاصةً للاستخدام الداخلي.
- من الصعب القول إنّ أحدهما أفضل من الآخر؛ فلكل منهما مزايا وعيوب وحالات استخدام موصى بها.
- في كلا النمطين، هناك بضعة أمور عليك تذكّرها:
  - جودة الإصدار هي نفسها جودة خط أنابيب التكامل المستمر. اتّبع [أفضل ممارسات التكامل المستمر](/book/devops-roadmap/foundations/module-04#44-continuous-integration---ci-best-practices) وأضف جميع بوابات الجودة القياسية.
  - ينبغي أن يتمّ كل شيء في إدارة الإصدارات. فلا ينبغي أن يحدث أيّ سحر خارج مستودع Git.
  - تأكّد من وجود المُخرَج في بيئة واحدة على الأقل للمستهلكين قبل أن يُطلق.
  - تعلّم استراتيجيات التراجع (Rollback) والتقدّم (Rollforward) للتعامل مع الإصدارات الفاشلة.
  - ولّد سجلّ التغييرات (changelog) أو ملاحظات الإصدار بناءً على التزامات Git. و[الالتزامات التقليدية](https://www.conventionalcommits.org/en/) (Conventional Commits) شهيرة في التطبيقات، و[أبقِ سجلّ تغييرات](https://keepachangelog.com/en/1.1.0/) (Keep a Changelog) شائع في البنية التحتية كشيفرة. وهناك أدوات كثيرة لأتمتة هذه الخطوة بغضّ النظر عن عُرف التزام Git الذي تستخدمه (مثل [git-cliff](https://github.com/orhun/git-cliff)).
  - أتمت مهام الإصدار وترقيات الإصدار باستخدام أدوات مثل [release-please](https://github.com/googleapis/release-please) و[release-it](https://github.com/release-it/release-it).
  - للأمان، وقّع المُخرَجات باستخدام [Sigstore/Cosign](https://github.com/sigstore/cosign) عبر `التوقيع بلا مفاتيح` (keyless signing) السهل.
  - حاول دائمًا استخدام صيغة مُخرَج حديثة مثل [OCI](https://opencontainers.org/) (حيث تُخزَّن جميع المُخرَجات بصيغة صورة حاوية)، خاصةً في البنية التحتية كشيفرة مثل مخططات Helm ووحدات Terraform. وهناك أدوات كثيرة لذلك، مثل [ORAS](https://github.com/oras-project/oras).

### Resources (المصادر) {#66-resources}

- [Continuous integration vs. delivery vs. deployment - Atlassian](https://www.atlassian.com/continuous-delivery/principles/continuous-integration-vs-delivery-vs-deployment)
- [Building an Efficient Release Management Process - Split](https://www.split.io/blog/building-an-efficient-release-management-process/)
- [Helm chart keyless signing with Sigstore/Cosign - Ahmed AbouZaid](https://tech.aabouzaid.com/2023/08/helm-chart-keyless-signing-with-sigstore-cosign.html)

## 6.7 Continuous Deployment - Introduction and Solutions in the Market (النشر المستمر - مقدّمة وحلول في السوق) {#67-continuous-deployment---introduction-and-solutions-in-the-market}

### Audience (الجمهور) {#67-audience}

**الجمهور المستهدف:** أدوار DevOps وأدوار البرمجيات

### What you need to know (ما تحتاج إلى معرفته) {#67-what-you-need-to-know}

- بعبارة بسيطة، `النشر المستمر` (Continuous Deployment) ممارسة جزء من خط أنابيب CI/CD يُنشر فيه مُخرَج الشيفرة بانتظام إلى بيئات مختلفة تلقائيًّا أو شبه تلقائي.
- لا تخلط بين `النشر المستمر` و`التسليم المستمر`؛ فقد غُطّي جزء التسليم في الأقسام/الوحدات السابقة.
- الهدف الرئيسي للنشر المستمر (CD) هو تقصير دورات النشر إلى الإنتاج والنشر بثقة.

- بصراحة، ولأنّ النشر المستمر هو آخر خطوة في خط الأنابيب، فإنّ شركات كثيرة لا تملك نشرًا مستمرًّا مؤتمتًا بنسبة 100%. ولأسباب كثيرة، يُفضَّل إجراء خطوة يدوية واحدة على الأقل بموافقة بشرية، خاصةً قبل النشر إلى بيئة الإنتاج. واستهداف خط نشر مستمر مؤتمت بنسبة 90% أكثر من كافٍ في معظم الحالات.
- من الممارسات الشائعة (وليست بالضرورة جيدة) في السوق استخدام أدوات التكامل المستمر للنشر المستمر، مثل GitHub Actions وJenkins. ومع ذلك، فإنّ المقاربة الأفضل عادةً هي استخدام أداة مخصّصة للنشر المستمر.
- هناك نموذجان شائعان للنشر المستمر: `نموذج الدفع` (Push Model) و`نموذج السحب` (Pull Model). في **نمط الدفع**، يحصل نظام النشر المستمر على مُخرَجات الشيفرة ويدفع التحديث إلى البيئة الهدف (مثل خوادم الإنتاج أو عناقيد Kubernetes). أما في **نمط السحب**، فيعمل نظام النشر المستمر داخل البيئة الهدف ويكتشف التغييرات في مُخرَجات الشيفرة وينشر التحديثات في تلك البيئة (وهذا النمط أكثر شيوعًا في منظومة Kubernetes).
- هناك أنواع كثيرة للنشر المستمر، مثل النشر المتدحرج (Rolling) والأزرق-الأخضر (Blue-Green) والكناري (Canary).
- توجد أنظمة نشر مستمر مختلفة مثل [Argo CD](https://argo-cd.readthedocs.io/en/stable/) و[Flux CD](https://fluxcd.io/) وغيرها.
- من الأفضل استخدام نظام نشر مستمر أصلي للسحابة (Cloud-Native)، لكن عمومًا لا يهمّ النظام ما دمت تفهم مبادئ النشر المستمر وممارساته.

### Resources (المصادر) {#67-resources}

- [Continuous integration vs. delivery vs. deployment - Atlassian](https://www.atlassian.com/continuous-delivery/principles/continuous-integration-vs-delivery-vs-deployment)
- [Continuous Delivery vs Continuous Deployment: Core Differences - BrowserStack](https://www.browserstack.com/guide/continuous-delivery-vs-continuous-deployment)

## 6.8 Continuous Deployment - GitOps and Argo CD Essentials (النشر المستمر - أساسيات GitOps وArgo CD) {#68-continuous-deployment---gitops-and-argo-cd-essentials}

### Audience (الجمهور) {#68-audience}

**الجمهور المستهدف:** أدوار DevOps

### What you need to know (ما تحتاج إلى معرفته) {#68-what-you-need-to-know}

- مع نموّ شعبية CI/CD وتحوّله إلى معيار صناعي، ظهرت حلول نشر مستمر أكثر تخصّصًا (مثل Argo CD)، واستُحدثت ممارسات حديثة (مثل GitOps).
- لنبدأ بـ `GitOps`:
  - إنه مقاربة حديثة لإدارة البنية التحتية ونشر التطبيقات بطريقة تصريحية. وهي ممارسة مهمة في النشر المستمر.
  - يستخدم Git كـ `مصدر حقيقة وحيد` (Single Source of Truth). فلا ينبغي إجراء أيّ عمل يدوي غير متتبَّع خارج Git، وينبغي تتبّع جميع التغييرات عبر Git.
  - يعتمد أساسًا على `النمط التصريحي` (Declarative Style) للبنية التحتية كشيفرة، حيث تُوصَف التهيئات باعتبارها الحالة المرغوبة، وتتولّى بعض الأنظمة (مثل Kubernetes) جعل الحالة الفعلية مطابقة لتلك الحالة المرغوبة. ولا يزال `النمط الأمرِي` (Imperative Style) قابلاً للاستخدام في بعض الحالات، لكنه غير موصى به.
  - تراقب أدوات GitOps مثل Argo CD مستودع Git باستمرار وتكتشف أيّ انحراف، ويحاول النظام مواءمة الحالة مع الحالة المرغوبة.
- وننتقل إلى `Argo CD`:
  - إنه من الأدوات التي تستخدم مقاربة GitOps لتطبيق النشر المستمر.
  - إنه أصلي لـ Kubernetes (يعمل على Kubernetes فقط) ويستخدم نموذج السحب لتطبيق التغييرات.
  - يمكنك استخدام Argo CD لنشر مخطط Helm أو مورد Kustomize أو بيانات Kubernetes الوصفية العادية (اقرأ المزيد عن [إدارة تهيئة Kubernetes](/book/devops-roadmap/foundations/module-05#56-containers---kubernetes-configuration-management)).
  - وكمعظم أدوات GitOps (إن لم يكن كلها)، يستخدم في جوهره نمطًا تصريحيًّا لنشر أيّ برمجية على Kubernetes عبر [كائن Application](https://argo-cd.readthedocs.io/en/latest/operator-manual/app-any-namespace/) في Argo CD.
  - ورغم أنّه يُوصى باستخدام البيانات الوصفية التصريحية للتفاعل مع Argo CD، فلا يزال من الممكن استخدام واجهته. وبالطبع، فإنّ إجراء أيّ تغييرات على الطائر من هناك مخالف لمقاربة GitOps (تجنّب فعل ذلك حقًّا).
  - لدى Argo CD [إضافات](https://argo-cd.readthedocs.io/en/stable/operator-manual/config-management-plugins/) مفيدة كثيرة، ويمكنك حتى كتابة إضافتك الخاصة من نص برمجي بسيط أو شيفرة متقدّمة أو حتى أداة نشرك. لكن قبل كتابة واحدة، تأكّد من أنها غير موجودة بالفعل.

::: {.tip}
لا تخلط بين «Argo CD» و[مشاريع Argo](https://argoproj.github.io/) الأخرى مثل «Argo Workflows» و«Argo Rollouts» و«Argo Events»! فهي مشاريع مختلفة تمامًا تخدم أغراضًا مختلفة.
:::

### Resources (المصادر) {#68-resources}

- [GitOps Continuous Deployment for cloud native applications - GitOps.tech](https://www.gitops.tech/)
- [Argo CD Best Practices - Argo CD Docs](https://argo-cd.readthedocs.io/en/stable/user-guide/best_practices/)

## Quiz (الاختبار) {#quiz}

## Hands-on (التطبيق العملي) {#hands-on}

اتبع التعليمات في [المرحلة 6 من مشروع HiveBox](/book/devops-roadmap/projects/hivebox#phase-6).

## Interview Questions (أسئلة المقابلات) {#interview-questions}

راجع أسئلة المقابلات المتعلّقة بـ [الوحدة 6](/book/devops-roadmap/interview/common-questions#module-6).
