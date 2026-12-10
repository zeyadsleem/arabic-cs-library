const s="aosabook",e="v1-packaging",n="تغليف حِزم Python",a="index",p="تحزيم حزم بايثون",o=[{depth:2,id:"141-introduction-المقدمة",text:"14.1. Introduction (المقدمة)"},{depth:2,id:"142-the-burden-of-the-python-developer-عبء-مطور-بايثون",text:"14.2. The Burden of the Python Developer (عبءُ مطوِّر بايثون)"},{depth:2,id:"143-the-current-architecture-of-packaging-البنية-المعمارية-الحالية-للتغليف",text:"14.3. The Current Architecture of Packaging (البنيةُ المعماريةُ الحالية للتغليف)"},{depth:3,id:"1431-distutils-basics-and-design-flaws-أساسيات-distutils-وعيوب-التصميم",text:"14.3.1. Distutils Basics and Design Flaws (أساسياتُ Distutils وعيوبُ التصميم)"},{depth:3,id:"1432-metadata-and-pypi-البيانات-الوصفية-و-pypi",text:"14.3.2. Metadata and PyPI (البياناتُ الوصفية و PyPI)"},{depth:3,id:"1433-architecture-of-pypi-بنية-pypi",text:"14.3.3. Architecture of PyPI (بنيةُ PyPI)"},{depth:3,id:"1434-architecture-of-a-python-installation-بنية-تثبيت-بايثون",text:"14.3.4. Architecture of a Python Installation (بنيةُ تثبيتِ بايثون)"},{depth:3,id:"1435-setuptools-و-pip-وما-شابههما",text:"14.3.5. Setuptools و Pip وما شابههما"},{depth:3,id:"1436-what-about-data-files-وماذا-عن-ملفات-البيانات",text:"14.3.6. What About Data Files? (وماذا عن ملفات البيانات؟)"},{depth:2,id:"144-improved-standards-معايير-محسنة",text:"14.4. Improved Standards (معاييرُ محسَّنة)"},{depth:3,id:"1441-metadata-البيانات-الوصفية",text:"14.4.1. Metadata (البياناتُ الوصفية)"},{depth:3,id:"1442-whats-installed-ما-المثبت-فعلا",text:"14.4.2. What's Installed? (ما المُثبَّتُ فعلًا؟)"},{depth:3,id:"1443-architecture-of-data-files-بنية-ملفات-البيانات",text:"14.4.3. Architecture of Data Files (بنيةُ ملفات البيانات)"},{depth:3,id:"1444-pypi-improvements-تحسينات-pypi",text:"14.4.4. PyPI Improvements (تحسيناتُ PyPI)"},{depth:2,id:"145-implementation-details-تفاصيل-التنفيذ",text:"14.5. Implementation Details (تفاصيلُ التنفيذ)"},{depth:2,id:"146-lessons-learned-الدروس-المستفادة",text:"14.6. Lessons learned (الدروسُ المستفادة)"},{depth:3,id:"1461-its-all-about-peps-الأمر-كله-متعلق-بـ-peps",text:"14.6.1. It's All About PEPs (الأمرُ كلُّه متعلِّقٌ بـ PEPs)"},{depth:3,id:"1462-a-package-that-enters-the-standard-library-has-one-foot-in-the-grave-الحزمة-التي-تدخل-المكتبة-القياسية-إحدى-قدميها-في-القبر",text:"14.6.2. A Package that Enters the Standard Library Has One Foot in the Grave (الحزمةُ التي تدخلُ المكتبةَ القياسيةَ إحدى قدميها في القبر)"},{depth:3,id:"1463-backward-compatibility-التوافق-الخلفي",text:"14.6.3. Backward Compatibility (التوافقُ الخلفي)"},{depth:2,id:"147-references-and-contributions-المراجع-والمساهمات",text:"14.7. References and Contributions (المراجعُ والمساهمات)"},{depth:2,id:"footnotes-الحواشي",text:"Footnotes (الحواشي)"}],t=`<p>معمارية تطبيقات المصادر المفتوحة (المجلد الأول)حزمة بايثون</p>
<h1><bdi>The Architecture of Open Source Applications (Volume 1) Python Packaging (معمارية تطبيقات المصادر المفتوحة </bdi>(المجلد الأول) حزمة بايثون)</h1>
<p>Tarek Ziadé</p>
<p>إذا استمتعتَ بهذه الكتب، فقد تستمتع أيضًا بـ <a href="https://third-bit.com/sdxpy/">Software Design by Example in Python</a> و <a href="https://third-bit.com/sdxjs/">Software Design by Example in JavaScript</a>.</p>
<h2 id="141-introduction-المقدمة"><bdi>14.1. Introduction </bdi>(المقدمة)</h2>
<p>هناك مذهبان فكريان فيما يتعلّق بتثبيت التطبيقات. فالمذهب الأول، وهو الشائع في Windows و Mac OS X، يقول إنَّ التطبيقات ينبغي أن تكون مكتفيئةً بذاتها، وألاَّ يعتمد تثبيتها على أيِّ شيء آخر. تُبسِّط هذه الفلسفة إدارةَ التطبيقات: فكلُّ تطبيقٍ جهازٌ «مستقلٌّ» قائمٌ بذاته، ولا ينبغي لتثبيته وإزالته أن يزعج بقيةَ نظام التشغيل. وإذا احتاج التطبيق إلى مكتبةٍ غير شائعة، فإنَّ تلك المكتبة تُضمَّن في توزيع التطبيق.</p>
<p>أما المذهب الثاني، وهو القاعدةُ في الأنظمة المعتمدة على Linux، فيتعامل مع البرمجيات بوصفها مجموعةً من وحداتٍ صغيرة مكتفيئةٍ بذاتها تُسمَّى <em>حزمًا</em> (packages). فتُحزَّم المكتبات داخل الحزم، وقد تعتمد حزمةُ مكتبةٍ ما على حزمٍ أخرى. وقد يقتضي تثبيتُ تطبيقٍ واحدٍ العثورَ على إصداراتٍ بعينها من عشرات المكتبات الأخرى وتثبيتها. وتُجلَب هذه التبعيات عادةً من مستودعٍ مركزيٍّ يحتوي على آلاف الحزم. وهذه الفلسفة هي سببُ استخدام توزيعات Linux لأنظمة إدارة حزمٍ معقّدةٍ مثل <code>dpkg</code> و RPM لتتبّع التبعيات ومنع تثبيت تطبيقين يستخدمان إصداراتٍ غيرَ متوافقة من المكتبة نفسها.</p>
<p>لكلِّ نهجٍ مزاياه وعيوبه. فوجودُ نظامٍ عالي الترابطية (highly modular) يُمكن فيه تحديثُ كلِّ جزءٍ أو استبدالُه يجعلَ الإدارةَ أسهل، لأنَّ كلَّ مكتبةٍ موجودةٌ في مكانٍ واحد، وتستفيدُ منها جميعُ التطبيقات التي تستخدمها عند تحديثها. فمثلًا، سيصل إصلاحٌ أمنيٌّ في مكتبةٍ ما إلى جميع التطبيقات التي تستخدمها دفعةً واحدة، في حين لو شحنتُ تطبيقٌ بمكتبته الخاصة لكان نشرُ ذلك الإصلاح الأمني أعقدَ بكثير، ولا سيما إذا استخدمت تطبيقاتٌ مختلفةٌ إصداراتٍ مختلفة من المكتبة.</p>
<p>غير أنّ بعض المطوّرين يرون في تلك الترابطية عيبًا، لأنَّهم لا يسيطرون على تطبيقاتهم وتبعياتهم. فإيصالُ جهازٍ برمجياتٍ مستقلٍّ (standalone software appliance) أسهلُ لهم، لأنَّهم يتأكّدون بذلك من أنَّ بيئة التطبيق مستقرّةٍ ولا تخضع لـ«جحيم التبعيات» (dependency hell) أثناء ترقية النظام.</p>
<p>كما تجعل التطبيقاتُ المكتفيئةُ بذاتها حياةَ المطوّر أسهلَ حين تحتاج إلى دعم عدّة أنظمة تشغيل. فبعض المشاريع تذهب بعيدًا لصدور تطبيقاتٍ محمولة (portable) تُلغي <em>أيَّ</em> تفاعلٍ مع النظام المُضيفِ عبر العمل داخل دليلٍ مكتتفٍ بذاته، حتى بالنسبة إلى ملفات السجلّات (log files).</p>
<p>كان نظامُ تغليف بايثون (Python packaging) مقصودًا أن يجعل الفلسفةَ الثانية—تعدُّدَ التبعيات في كلِّ عملية تثبيت—ملائمةً للمطوّر والمستخدم وباقاتِ الأدوات وكلِّ الأطراف بأقصى ما يمكن. وللأسف، كان فيه (وهو فيه الآن) كمٌّ من العيوب التي سبّبت أو سمحت بكلِّ أنواع المشكلات: مخطّطاتِ إصداراتٍ غير بديهية، وسوءٍ في معالجة ملفات البيانات، وصعوبةٍ في إعادة التغليف، وغيرها. وقبل ثلاث سنوات، قرّرتُ أنا ومجموعةٌ من بايثونيين آخرين إعادةَ اختراعه لمعالجة هذه المشكلات. ونسمّي أنفسنا «زمالة التغليف» (Fellowship of the Packaging)، ويصف هذا الفصل المشكلاتِ التي كنّا نحاول إصلاحها، وكيف يبدو حلُّنا.</p>
<p>المصطلحات</p>
<p>في بايثون، <em>الحزمة</em> (package) هي دليلٌ يحتوي على ملفات بايثون. وتُسمَّى ملفاتُ بايثون <em>وحدات</em> (modules). ويجعل هذا التعريف استعمالَ كلمة «package» غامضًا إلى حدٍّ ما، إذ تستخدمها أنظمةٌ كثيرةٌ أيضًا للإشارة إلى <em>إصدارٍ</em> (release) من مشروعٍ ما.</p>
<p>ويصير مطوّرو بايثون أنفسهم غامضين في هذا الأمر أحيانًا. ومن طرائق للتخلّص من هذا الغموض استعمالُ عبارة «حزم بايثون» (Python packages) حين نتحدّث عن دليلٍ يحوي وحدات بايثون. أمّا مصطلح «الإصدار» (release) فيُستخدم لتعريف إصدارٍ واحدٍ من مشروع، ومصطلح «التوزيع» (distribution) فيعرّف توزيعَ إصدارٍ ما، مصدريًّا كان أم ثنائيًّا، كملفِّ tarball أو zip.</p>
<h2 id="142-the-burden-of-the-python-developer-عبء-مطور-بايثون"><bdi>14.2. The Burden of the Python Developer </bdi>(عبءُ مطوِّر بايثون)</h2>
<p>يرغب معظمُ مبرمكي بايثون في أن تكون برامجُهم قابلةً للاستخدام في أيِّ بيئة. وغالبًا ما يودّون كذلك استخدامَ مزيجٍ من مكتبات بايثون القياسية ومكتباتٍ تعتمد على النظام. لكنَّ ما لم تحزم تطبيقَك على حدةٍ لكلِّ نظام تغليفٍ موجود، فأنت محكومٌ بأن تقدّم إصداراتٍ خاصّةً ببايثون—أي إصداراتٍ مصمَّمةً للتثبيت داخل تثبيتِ بايثون بغضِّ النظر عن نظام التشغيل الأساسي—ثمَّ تأمل أن:</p>
<ul>
<li>يستطيع باقون الحزم (packagers) في كلِّ نظامٍ مستهدِفٍ إعادةَ تغليف عملك،</li>
<li>تُعاد تغليفُ التبعيات التي لديك في كلِّ نظامٍ مستهدِفٍ بدوره،</li>
<li>وتُوصَف تبعياتُ النظام وصفًا واضحًا.</li>
</ul>
<p>أحيانًا، يكون هذا ببساطةٍ مستحيلًا. فمثلًا، يستخدم Plone (وهو نظامُ إدارةِ محتوى كاملٌ مدعومٌ ببايثون) مئاتِ المكتباتِ الصغيرةِ المكتسبةِ الصِّرفِ من بايثون، والتي لا تتوفّر دائمًا بوصفها حزمًا في كلِّ أنظمة التغليف الموجودة. وهذا يعني أنّ Plone <em>يجب</em> أن يشحن كلَّ ما يحتاجه في تطبيقٍ محمول. ولتحقيق ذلك، يستخدم <code>zc.buildout</code>، الذي يجمع كلَّ تبعياته وينشئ تطبيقًا محمولًا يعمل على أيِّ نظامٍ داخل دليلٍ واحد. وهو فعليًّا إصدارٌ ثنائي، إذ يُصرَّف في موضعه أيُّ جزءٍ من شيفرة C.</p>
<p>وهذا مكسبٌ كبيرٌ للمطوّرين: فكلُّ ما عليهم فعله هو وصفُ تبعياتهم باستخدام معايير بايثون الموصوفة أدناه، واستعمالُ <code>zc.buildout</code> لإصدار تطبيقهم. لكنَّه كما نُوقِش سابقًا، يُنشئ هذا النوعُ من الإصدارات حصنًا داخل النظام، وهو ما سيكرهه معظمُ مديري الأنظمة في Linux. أمّا مديرو Windows فلن يمانعوه، لكنَّ من يديرون CentOS أو Debian سوف يمانعونه، لأنَّ تلك الأنظمة تقوم إدارتها على افتراض أنَّ كلَّ ملفٍّ في النظام مسجَّلٌ ومصنَّفٌ ومعروفٌ لأدوات الإدارة.</p>
<p>سيودُّ هؤلاء المديرون إعادةَ تغليف تطبيقك وفق معاييرهم الخاصة. والسؤال الذي علينا الإجابةُ عنه هو: «هل يمكن أن يكون لبايثون نظامُ تغليفٍ يُترجَم آليًّا إلى أنظمة التغليف الأخرى؟» إن كان ذلك ممكنًا، لأمكن تثبيتُ تطبيقٍ واحدٍ أو مكتبةٍ واحدةٍ على أيِّ نظامٍ دون عملٍ تغليفٍ إضافي. وهنا لا تعني كلمة «آليًّا» بالضرورة أنَّ العملَ يجب أن يُنجَز كليًّا بواسطة سكربت؛ فباقون حزم <code>RPM</code> أو <code>dpkg</code> سيقولون لك إنَّ ذلك مستحيل—إلَّمَّا يحتاجون دائمًا إلى إضافة بعض التفاصيل في المشاريع التي يعيدون تغليفها. وسيقولون لك أيضًا إنَّهم كثيرًا ما يواجهون صعوبةً في إعادة تغليف قطعةِ شيفرةٍ ما لأنَّ مطوّريها لم يكونوا على علمٍ ببضع قواعد تغليفٍ أساسية.</p>
<p>إليك مثالًا واحدًا لما يمكنك فعله لإغضاب باقوني الحزم أثناء استخدام نظام تغليف بايثون الحالي: أن تُصدر مكتبةً باسم «MathUtils» واسمُ إصدارٍ هو «Fumanchu». فقد وجد عالمُ الرياضياتِ اللامعُ الذي كتب المكتبةَ طريفًا أن يستخدم أسماءَ قططه لأصدارات مشروعه. لكن كيف يمكن لباقون الحزم أن يعرف أنَّ «Fumanchu» هو اسمُ قطته الثانية، وأنَّ الأولى كانت تُسمَّى «Phil»، بحيث تأتي إصدارةُ «Fumanchu» بعد إصدارة «Phil»؟</p>
<p>قد يبدو هذا متطرِّفًا، لكنَّه يمكن أن يحدث بالأدوات والمعايير القائمة اليوم. والأسوأُ أنَّ أدواتٍ مثل <code>easy_install</code> أو <code>pip</code> تستخدم سجلَّها الخاصَّ غيرَ المعياريّ لتتبّع الملفات المُثبَّتة، وستُرتِّب إصدارات «Fumanchu» و «Phil» ترتيبًا أبجديًّا.</p>
<p>والمشكلةُ الأخرى هي كيفيةُ التعامل مع ملفات البيانات. فمثلًا، ماذا لو كان تطبيقُك يستخدم قاعدةَ بيانات SQLite؟ إن وضعتَها داخل دليل الحزمة الخاصة بك، فقد يفشل تطبيقُك لأنَّ النظام يمنعُك من الكتابة في ذلك الجزء من الشجرة. وكذلك فإنَّ هذا يخرق الافتراضات التي تتبناها أنظمة Linux بشأن مكان بيانات التطبيقات لأغراض النسخ الاحتياطي (<code>/var</code>).</p>
<p>وفي العالم الحقيقي، يحتاج مديرو الأنظمة إلى القدرة على وضع ملفاتك حيثما يريدون دون كسر تطبيقك، وأنت بدورك تحتاج إلى إخبارهم بماهيّة تلك الملفات. لنُعِد صياغةَ السؤال إذن: هل يمكن أن يكون في بايثون نظامُ تغليفٍ يوفّر كلَّ المعلومات اللازمة لإعادة تغليف تطبيقٍ ما بأيِّ نظام تغليفٍ من الأنظمة الخارجية القائمة، دون الحاجة إلى قراءة الشيفرة، ويرضي الجميع في الوقت نفسه؟</p>
<h2 id="143-the-current-architecture-of-packaging-البنية-المعمارية-الحالية-للتغليف"><bdi>14.3. The Current Architecture of Packaging </bdi>(البنيةُ المعماريةُ الحالية للتغليف)</h2>
<p>حزمةُ <code>Distutils</code> التي تأتي مع مكتبة بايثون القياسية مليئةٌ بالمشكلات الموصوفة أعلاه. ولأنَّها المعيار، فإنَّ الناس إمَّا يتعاملون معها وعيوبها، وإمَّا يستخدمون أدواتٍ أكثرَ تقدّمًا مثل <code>Setuptools</code> التي تضيف ميزاتٍ فوقها، أو <code>Distribute</code> وهي شعبةٌ (fork) من <code>Setuptools</code>. وهناك أيضًا <code>Pip</code>، وهو مُثبِّتٌ أكثرَ تقدّمًا يعتمد على <code>Setuptools</code>.</p>
<p>غير أنَّ هذه الأدواتَ الأحدثَ تشترك جميعها في الأساس <code>Distutils</code> وترث مشكلاته. محاوَلاتٌ كثيرةٌ جرت لإصلاح <code>Distutils</code> في مكانه، لكنَّ الشيفرةَ مُعتمَدةٌ من قِبل أدواتٍ أخرى إلى عمقٍ يجعل أيَّ تغييرٍ عليها، حتى في تفاصيلها الداخلية، تراجعًا محتمَلًا في منظومة تغليف بايثون بأكملها.</p>
<p>قرّرنا تبعًا لذلك تجميدَ <code>Distutils</code> والبدءَ في تطوير <code>Distutils2</code> انطلاقًا من قاعدة الشيفرة نفسها، من غير أن نُكثرَ من الحديث عن التوافق الخلفي. ولفهم ما الذي تغيَّر ولماذا، لنُنظر عن قربٍ أكبر إلى <code>Distutils</code>.</p>
<h3 id="1431-distutils-basics-and-design-flaws-أساسيات-distutils-وعيوب-التصميم"><bdi>14.3.1. Distutils Basics and Design Flaws </bdi>(أساسياتُ Distutils وعيوبُ التصميم)</h3>
<p>يحتوي <code>Distutils</code> على أوامر، كلُّ واحدٍ منها صنفٌ له طريقةُ <code>run</code> يمكن استدعاؤها مع بعض الخيارات. ويوفِّر <code>Distutils</code> كذلك صنفَ <code>Distribution</code> الذي يحوي قيمًا عامةً يمكن لكلِّ أمرٍ الاطّلاعُ عليها.</p>
<p>ولاستعمال <code>Distutils</code>، يضيف المطوّر وحدةَ بايثونٍ واحدةً إلى المشروع، تُسمَّى عادةً <code>setup.py</code>. وتحتوي هذه الوحدة على استدعاءٍ لنقطة دخول <code>Distutils</code> الرئيسة، وهي دالةُ <code>setup</code>. ويمكن لهذه الدالة أن تأخذ خياراتَ كثيرةً تُحفظ في كائنِ <code>Distribution</code> وتستخدمها الأوامر. وفيما يلي مثالٌ يعرّف بعضَ الخيارات القياسية، مثل اسم المشروع وإصداره، وقائمةَ الوحدات التي يحتويها:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> distutils.core <span class="hljs-keyword">import</span> setup

setup(name=<span class="hljs-string">&#x27;MyProject&#x27;</span>, version=<span class="hljs-string">&#x27;1.0&#x27;</span>, py_modules=[<span class="hljs-string">&#x27;mycode.py&#x27;</span>])
</code></pre>
<p>يمكن بعد ذلك استعمالُ هذه الوحدة لتشغيل أوامر <code>Distutils</code> مثل <code>sdist</code>، الذي ينشئ توزيعَ مصدرٍ في أرشيفٍ ويضعه في دليل <code>dist</code>:</p>
<pre><code class="language-bash">$ python setup.py sdist
</code></pre>
<p>وباستخدام السكربت نفسه، يمكنك تثبيتَ المشروع باستعمال الأمر <code>install</code>:</p>
<pre><code class="language-bash">$ python setup.py install
</code></pre>
<p>ويوفِّر <code>Distutils</code> أوامرَ أخرى، منها:</p>
<ul>
<li><code>upload</code> لرفعِ توزيعٍ إلى مستودعٍ على الشبكة.</li>
<li><code>register</code> لتسجيل البيانات الوصفية لمشروعٍ في مستودعٍ على الشبكة من غير رفعِ توزيعٍ بالضرورة،</li>
<li><code>bdist</code> لإنشاءِ توزيعٍ ثنائي، و</li>
<li><code>bdist_msi</code> لإنشاءِ ملف <code>.msi</code> لويندوز.</li>
</ul>
<p>كما يتيح لك الخياراتُ الأخرى في سطر الأوامر الاطّلاعَ على معلوماتٍ عن المشروع.</p>
<pre><code class="language-bash">$ python setup.py --name
MyProject
</code></pre>
<p>وعليه، فإنَّ تثبيتَ مشروعٍ ما أو الحصولَ على معلوماتٍ عنه يتمّ دائمًا باستدعاء <code>Distutils</code> من خلال هذا الملف. فمثلًا، لمعرفة اسم المشروع:</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-packaging-setup-py.webp" alt="الإعداد" id="fig.packaging.setup"></p>
<p>الشكل 14.1: الإعداد</p>
<p>وبذلك يكون <code>setup.py</code> هو الطريقة التي يتفاعل بها الجميع مع المشروع، سواء لبنائه أو تغليفه أو نشره أو تثبيته. يصف المطوّر محتوى مشروعه عبر الخيارات التي يمرّرها إلى دالة، ويستعمل ذلك الملف في كلِّ مهامِّ التغليف التي يقوم بها. كما تستخدمه أدواتُ التثبيت لتثبيت المشروع على النظام الهدف.</p>
<pre><code class="language-bash">$ python setup.py --name
Building lxml version 2.2.
NOTE: Trying to build without Cython, pre-generated <span class="hljs-string">&#x27;src/lxml/lxml.etree.c&#x27;</span>
needs to be available.
Using build configuration of libxslt 1.1.26
Building against libxml2/libxslt <span class="hljs-keyword">in</span> the following directory: /usr/lib/lxml
</code></pre>
<p>كونُ الوحدةِ الوحيدةِ في بايثون مستعمَلةً لتغليف المشروع وإصداره <em>وتثبيته</em> في آنٍ واحدٍ، يُعدُّ من أبرز عيوب <code>Distutils</code>. فمثلًا، إن أردت الحصولَ على <code>name</code> من مشروع <code>lxml</code>، فسينفّذ <code>setup.py</code> أشياءَ كثيرةً جدًّا غيرَ إعادةِ سلسلةٍ نصيةٍ بسيطةٍ كما هو متوقَّع:</p>
<p>قد لا ينجح الأمرُ حتى في بعض المشاريع، لأنَّ المطوّرين يفترضون أنَّ <code>setup.py</code> لا يُستعمل إلّا للتثبيت، وأنَّ ميزات <code>Distutils</code> الأخرى لا يستعملونَها إلّا أثناء التطوير. والأدوارُ المتعدّدةُ لسكربت <code>setup.py</code> تسبِّب ارتباكًا شديدًا.</p>
<h3 id="1432-metadata-and-pypi-البيانات-الوصفية-و-pypi"><bdi>14.3.2. Metadata and PyPI </bdi>(البياناتُ الوصفية و PyPI)</h3>
<p>حين يبني <code>Distutils</code> توزيعًا، ينشئ ملفَّ <code>Metadata</code> يوافق المعيارَ الموصوف في PEP 314<sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>. ويحتوي نسخةً ساكنةً من جميع البيانات الوصفية المعتادة، مثل اسم المشروع أو إصدار التوزيع. وحقولُ البيانات الوصفية الرئيسة هي:</p>
<ul>
<li><code>Name</code>: اسمُ المشروع.</li>
<li><code>Version</code>: إصدارُ التوزيع.</li>
<li><code>Summary</code>: وصفٌ في سطرٍ واحد.</li>
<li><code>Description</code>: وصفٌ مفصَّل.</li>
<li><code>Home-Page</code>: عنوانُ URL الخاص بالمشروع.</li>
<li><code>Author</code>: اسمُ المؤلِّف.</li>
<li><code>Classifiers</code>: مصنِّفاتُ المشروع. وتوفِّر بايثون قائمةَ مصنِّفاتٍ للرخصة، ودرجةِ نضج التوزيع (beta، alpha، final)، وغيرها.</li>
<li><code>Requires</code> و <code>Provides</code> و <code>Obsoletes</code>: تُستخدَم لتعريف التبعيات مع الوحدات.</li>
</ul>
<p>هذه الحقولُ قابلةٌ في معظمها بسهولةٍ لمطابقةِ نظائرها في أنظمة التغليف الأخرى.</p>
<p>وفهرسُ حزم بايثون (Python Package Index) أي PyPI<sup class="footnote-ref"><a href="#fn2" id="fnref2">[2]</a></sup>، وهو مستودعٌ مركزيٌّ للحزم مثل CPAN، يستطيع تسجيلَ المشاريع ونشرَ الإصدارات عبر أوامر <code>register</code> و <code>upload</code> في <code>Distutils</code>. يبني الأمرُ <code>register</code> ملفَّ <code>Metadata</code> ويرسله إلى PyPI، مما يتيح للناس والأدوات—مثل أدوات التثبيت—تصفّحَها عبر صفحات الويب أو عبر خدمات الويب.</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-packaging-pypi.webp" alt="مستودع PyPI" id="fig.packaging.pypi"></p>
<p>الشكل 14.2: مستودع PyPI</p>
<p>يمكنك تصفّحَ المشاريع حسب <code>Classifiers</code>، والحصولَ على اسم المؤلِّف وعنوان المشروع. وفي الوقت نفسه، يمكن استعمالُ <code>Requires</code> لتعريف تبعياتٍ على وحدات بايثون. ويُستخدَم الخيارُ <code>requires</code> لإضافة عنصر بياناتٍ وصفيةٍ من نوع <code>Requires</code> إلى المشروع:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> distutils.core <span class="hljs-keyword">import</span> setup

setup(name=<span class="hljs-string">&#x27;foo&#x27;</span>, version=<span class="hljs-string">&#x27;1.0&#x27;</span>, requires=[<span class="hljs-string">&#x27;ldap&#x27;</span>])
</code></pre>
<p>وتعريفُ التبعيةِ على وحدة <code>ldap</code> أمرٌ تقريريٌّ محض: فلا أدواتَ ولا مُثبِّتاتَ تضمن وجودَ تلك الوحدة. كان هذا كافيًا لو عرّفت بايثون المتطلّباتِ على مستوى الوحدات عبر كلمة مفتاحية <code>require</code> كما يفعل Perl. عندئذٍ لا يكون الأمرُ سوى أن تتصفَّح أدواتُ التثبيتِ التبعياتِ في PyPI وتثبِّتَها؛ وهذا في جوهره ما يفعله CPAN. لكنَّ ذلك مستحيلٌ في بايثون، إذ يمكن لوحدةٍ اسمُها <code>ldap</code> أن توجد في أيِّ مشروعِ بايثون. ولأنَّ <code>Distutils</code> يسمح للناس بإصدار مشاريعَ قد تحتوي عدّةَ حزمَ ووحدات، فإنَّ حقل البيانات الوصفية هذا عديمُ الفائدة تمامًا.</p>
<p>ومن عيوب ملفات <code>Metadata</code> الأخرى أنَّها تُنشَأ بواسطة سكربتِ بايثون، فهي خاصّةٌ بالمنصّة التي تُنفَّذ فيها. فمثلًا، قد يعرِّف مشروعٌ يوفِّر ميزاتٍ خاصّةً بويندوز ملفَّ <code>setup.py</code> الخاصَّ به على النحو الآتي:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> distutils.core <span class="hljs-keyword">import</span> setup

setup(name=<span class="hljs-string">&#x27;foo&#x27;</span>, version=<span class="hljs-string">&#x27;1.0&#x27;</span>, requires=[<span class="hljs-string">&#x27;win32com&#x27;</span>])
</code></pre>
<p>لكنَّ هذا يفترض أنَّ المشروع لا يعمل إلّا تحت ويندوز، حتى إن كان يوفِّر ميزاتٍ محمولة. ومن طرائق حلِّ ذلك جعلُ الخيار <code>requires</code> خاصًّا بويندوز:</p>
<pre><code class="language-python"><span class="hljs-keyword">from</span> distutils.core <span class="hljs-keyword">import</span> setup
<span class="hljs-keyword">import</span> sys
</code></pre>
<pre><code>if sys.platform == 'win32':
    setup(name='foo', version='1.0', requires=['win32com'])
else:
    setup(name='foo', version='1.0')
</code></pre>
<p>وهذا يفاقم المشكلةَ فعليًّا. تذكَّر أنَّ السكربت يُستخدَم لبناء أرشيفاتِ المصدر التي تُنشر بعد ذلك للعالم عبر PyPI. وهذا يعني أنَّ ملفَّ <code>Metadata</code> الساكنَ المُرسَل إلى PyPI يعتمد على المنصّة التي صُرِّف عليها. بمعنىً آخر، لا سبيلَ إلى الإشارة في الحقل بياناتٍ وصفية إلى أنَّه خاصٌّ بمنصّة بعينها.</p>
<h3 id="1433-architecture-of-pypi-بنية-pypi"><bdi>14.3.3. Architecture of PyPI </bdi>(بنيةُ PyPI)</h3>
<p><img src="/arabic-cs-library/images/aosabook/v1-packaging-pypi-workflow.webp" alt="سير عمل PyPI" id="fig.packaging.workflow"></p>
<p>الشكل 14.3: سير عمل PyPI</p>
<p>وكما ذُكر سابقًا، فإنَّ PyPI فهرسٌ مركزيٌّ لمشاريع بايثون، يستطيع الناسُ تصفّحَ المشاريع القائمة حسب الفئة أو تسجيلَ أعمالهم الخاصة. ويمكن رفع التوزيعات المصدرية أو الثنائية وإضافتُها إلى مشروعٍ قائم، ثمَّ تنزيلُها للتثبيت أو للدراسة. كما يقدِّم PyPI خدماتِ ويبٍ يمكن أن تستعملَها أدواتٌ مثل أدوات التثبيت.</p>
<h4><bdi>Registering Projects and Uploading Distributions </bdi>(تسجيل المشاريع ورفع التوزيعات)</h4>
<p>يتم تسجيلُ مشروعٍ في PyPI باستعمال الأمر <code>register</code> في <code>Distutils</code>. وهو يبني طلبَ POST يحتوي بيانات المشروع الوصفية، أيًّا كان إصدارُه. ويتطلَّب الطلبُ ترويسةَ Authorization، لأنَّ PyPI يستعمل المصادقةَ الأساسية (Basic Authentication) للتأكّد من أنَّ كلَّ مشروعٍ مسجَّلٍ مرتبطٌ بمستخدمٍ سجَّل مع PyPI أوّلًا. وتُحفَظ بياناتُ الاعتماد في إعدادات <code>Distutils</code> المحلية أو تُكتب في نافذة الاستجابة كلَّما استُدعي أمرُ <code>register</code>. وفيما يلي مثالٌ على استعماله:</p>
<pre><code class="language-bash">$ python setup.py register
running register
Registering MPTools to http://pypi.python.org/pypi
Server response (200): OK
</code></pre>
<p>ويحصل كلُّ مشروعٍ مسجَّلٍ على صفحة ويبٍ تحتوي نسخةً HTML من البيانات الوصفية، ويستطيع باقون الحزم رفعَ التوزيعات إلى PyPI باستعمال <code>upload</code>:</p>
<pre><code class="language-bash">$ python setup.py sdist upload
running sdist
&amp;hellip;
running upload
Submitting dist/mopytools-0.1.tar.gz to http://pypi.python.org/pypi
Server response (200): OK
</code></pre>
<p>ومن الممكن أيضًا توجيهُ المستخدمين إلى موضعٍ آخر عبر حقل البيانات الوصفية <code>Download-URL</code> بدلًا من رفع الملفات مباشرةً إلى PyPI.</p>
<h4><bdi>Querying PyPI </bdi>(الاستعلامُ عن PyPI)</h4>
<p>إلى جانب صفحات HTML التي ينشرها PyPI لمستخدمي الويب، يوفِّر خدمتين يمكن للأدوات استعمالهما لتصفّح المحتوى: بروتوكول Simple Index وواجهات XML-RPC.</p>
<p>يبدأ بروتوكولُ Simple Index من <code>http://pypi.python.org/simple/</code>، وهي صفحةُ HTML بسيطةٌ تحتوي روابطَ نسبيةً إلى كلِّ مشروعٍ مسجَّل:</p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">head</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">title</span>&gt;</span>Simple Index<span class="hljs-tag">&lt;/<span class="hljs-name">title</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">head</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">body</span>&gt;</span>
<span class="hljs-symbol">&amp;#8942;</span>    <span class="hljs-symbol">&amp;#8942;</span>    <span class="hljs-symbol">&amp;#8942;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;MontyLingua/&#x27;</span>&gt;</span>MontyLingua<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;mootiro_web/&#x27;</span>&gt;</span>mootiro_web<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;Mopidy/&#x27;</span>&gt;</span>Mopidy<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;mopowg/&#x27;</span>&gt;</span>mopowg<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;MOPPY/&#x27;</span>&gt;</span>MOPPY<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;MPTools/&#x27;</span>&gt;</span>MPTools<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;morbid/&#x27;</span>&gt;</span>morbid<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;Morelia/&#x27;</span>&gt;</span>Morelia<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&#x27;morse/&#x27;</span>&gt;</span>morse<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-symbol">&amp;#8942;</span>    <span class="hljs-symbol">&amp;#8942;</span>    <span class="hljs-symbol">&amp;#8942;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">body</span>&gt;</span>
</code></pre>
<p>فمثلًا، يملك مشروع MPTools رابطَ <code>MPTools/</code>، ما يعني أنَّ المشروع موجودٌ في الفهرس. والموقعُ الذي يشير إليه يحتوي قائمةَ كلِّ الروابط المتعلقة بالمشروع:</p>
<ul>
<li>روابطُ كلِّ توزيعٍ مخزَّنٍ في PyPI</li>
<li>روابطُ كلِّ عنوان URL محدَّدٍ في <code>Metadata</code>، لكلِّ إصدارٍ من المشروع المسجَّل</li>
<li>روابطُ كلِّ Download-URL محدَّدٍ في <code>Metadata</code>، كذلك لكلِّ إصدار.</li>
</ul>
<p>تحتوي صفحةُ MPTools على:</p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">head</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">title</span>&gt;</span>Links for MPTools<span class="hljs-tag">&lt;/<span class="hljs-name">title</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">head</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">body</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>Links for MPTools<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;../../packages/source/M/MPTools/MPTools-0.1.tar.gz&quot;</span>&gt;</span>MPTools-0.1.tar.gz<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;http://bitbucket.org/tarek/mopytools&quot;</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">&quot;homepage&quot;</span>&gt;</span>0.1 home_page<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">br</span>/&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">body</span>&gt;</span>
</code></pre>
<p>ويمكن لأدواتٍ مثل أدوات التثبيت التي تريد العثورَ على توزيعاتِ مشروعٍ ما أن تبحث عنه في صفحة الفهرس، أو أن تتحقّق ببساطة ممّا إذا كان <code>http://pypi.python.org/simple/PROJECT_NAME/</code> موجودًا.</p>
<p>وللبروتوكول هذا قيدان رئيسان. أولًا، إنَّ PyPI خادمٌ واحدٌ في الوقت الحالي، ومع أنَّ الناس يملكون عادةً نسخًا محليةً من محتواه، فقد واجهنا عدّةَ مرّاتٍ توقُّفٍ في السنتين الأخيرتين شلَّت مطوّرين يعملون باستمرار مع أدوات تثبيتٍ تتصفَّح PyPI لجلب كلِّ التبعيات التي يحتاجها المشروع عند بنائه. فمثلًا، ينتج بناءُ تطبيقِ Plone مئاتِ الاستعلاماتِ في PyPI لجلب جميع القطع المطلوبة، ومن ثمَّ قد يعمل PyPI كنقطة فشلٍ وحيدة.</p>
<p>ثانيًا، حين لا تكون التوزيعات مخزَّنةً في PyPI ويُتوفَّر رابطُ Download-URL في صفحة Simple Index، على أدوات التثبيت أن تتبع ذلك الرابط وترجو أن يكون الموضعُ متاحًا وأن يحتوي فعلًا على التوزيع. وهذه التحويلات غير المباشرة تُضعِف أيَّ عمليّةٍ تستند إلى Simple Index.</p>
<p>هدفُ بروتوكول Simple Index هو إعطاءِ أدوات التثبيت قائمةَ روابطٍ تستطيع استعمالَها لتثبيت مشروع. أما بياناتُ المشروع الوصفية فلا تُنشر هناك؛ بل توجد طرائقُ XML-RPC للحصول على معلوماتٍ إضافية عن المشاريع المسجَّلة:</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">import</span> xmlrpclib
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">import</span> pprint
<span class="hljs-meta">&gt;&gt;&gt; </span>client = xmlrpclib.ServerProxy(<span class="hljs-string">&#x27;http://pypi.python.org/pypi&#x27;</span>)
<span class="hljs-meta">&gt;&gt;&gt; </span>client.package_releases(<span class="hljs-string">&#x27;MPTools&#x27;</span>)
[<span class="hljs-string">&#x27;0.1&#x27;</span>]
<span class="hljs-meta">&gt;&gt;&gt; </span>pprint.pprint(client.release_urls(<span class="hljs-string">&#x27;MPTools&#x27;</span>, <span class="hljs-string">&#x27;0.1&#x27;</span>))
[{<span class="hljs-string">&#x27;comment_text&#x27;</span>: &amp;rquot;,
<span class="hljs-string">&#x27;downloads&#x27;</span>: <span class="hljs-number">28</span>,
<span class="hljs-string">&#x27;filename&#x27;</span>: <span class="hljs-string">&#x27;MPTools-0.1.tar.gz&#x27;</span>,
<span class="hljs-string">&#x27;has_sig&#x27;</span>: <span class="hljs-literal">False</span>,
<span class="hljs-string">&#x27;md5_digest&#x27;</span>: <span class="hljs-string">&#x27;6b06752d62c4bffe1fb65cd5c9b7111a&#x27;</span>,
<span class="hljs-string">&#x27;packagetype&#x27;</span>: <span class="hljs-string">&#x27;sdist&#x27;</span>,
<span class="hljs-string">&#x27;python_version&#x27;</span>: <span class="hljs-string">&#x27;source&#x27;</span>,
<span class="hljs-string">&#x27;size&#x27;</span>: <span class="hljs-number">3684</span>,
<span class="hljs-string">&#x27;upload_time&#x27;</span>: &lt;DateTime <span class="hljs-string">&#x27;20110204T09:37:12&#x27;</span> at f4da28&gt;,
<span class="hljs-string">&#x27;url&#x27;</span>: <span class="hljs-string">&#x27;http://pypi.python.org/packages/source/M/MPTools/MPTools-0.1.tar.gz&#x27;</span>}]
<span class="hljs-meta">&gt;&gt;&gt; </span>pprint.pprint(client.release_data(<span class="hljs-string">&#x27;MPTools&#x27;</span>, <span class="hljs-string">&#x27;0.1&#x27;</span>))
{<span class="hljs-string">&#x27;author&#x27;</span>: <span class="hljs-string">&#x27;Tarek Ziade&#x27;</span>,
<span class="hljs-string">&#x27;author_email&#x27;</span>: <span class="hljs-string">&#x27;tarek@mozilla.com&#x27;</span>,
<span class="hljs-string">&#x27;classifiers&#x27;</span>: [],
<span class="hljs-string">&#x27;description&#x27;</span>: <span class="hljs-string">&#x27;UNKNOWN&#x27;</span>,
<span class="hljs-string">&#x27;download_url&#x27;</span>: <span class="hljs-string">&#x27;UNKNOWN&#x27;</span>,
<span class="hljs-string">&#x27;home_page&#x27;</span>: <span class="hljs-string">&#x27;http://bitbucket.org/tarek/mopytools&#x27;</span>,
<span class="hljs-string">&#x27;keywords&#x27;</span>: <span class="hljs-literal">None</span>,
<span class="hljs-string">&#x27;license&#x27;</span>: <span class="hljs-string">&#x27;UNKNOWN&#x27;</span>,
<span class="hljs-string">&#x27;maintainer&#x27;</span>: <span class="hljs-literal">None</span>,
<span class="hljs-string">&#x27;maintainer_email&#x27;</span>: <span class="hljs-literal">None</span>,
<span class="hljs-string">&#x27;name&#x27;</span>: <span class="hljs-string">&#x27;MPTools&#x27;</span>,
<span class="hljs-string">&#x27;package_url&#x27;</span>: <span class="hljs-string">&#x27;http://pypi.python.org/pypi/MPTools&#x27;</span>,
<span class="hljs-string">&#x27;platform&#x27;</span>: <span class="hljs-string">&#x27;UNKNOWN&#x27;</span>,
<span class="hljs-string">&#x27;release_url&#x27;</span>: <span class="hljs-string">&#x27;http://pypi.python.org/pypi/MPTools/0.1&#x27;</span>,
<span class="hljs-string">&#x27;requires_python&#x27;</span>: <span class="hljs-literal">None</span>,
<span class="hljs-string">&#x27;stable_version&#x27;</span>: <span class="hljs-literal">None</span>,
<span class="hljs-string">&#x27;summary&#x27;</span>: <span class="hljs-string">&#x27;Set of tools to build Mozilla Services apps&#x27;</span>,
<span class="hljs-string">&#x27;version&#x27;</span>: <span class="hljs-string">&#x27;0.1&#x27;</span>}
</code></pre>
<p>ومشكلةُ هذا النهج أنَّ بعض البيانات التي تنشرها واجهات XML-RPC كان يمكن تخزينُها كملفاتٍ ساكنةٍ ونشرُها في صفحة Simple Index لتبسيط العمل على أدوات العميل. ومن شأن ذلك أيضًا تجنُّبَ العمل الإضافي الذي يضطر إليه PyPI لمعالجة تلك الاستعلامات. من المقبولُ تمامًا أن تُنشر بياناتٌ غيرُ ساكنةٍ، مثل عدد مرات تنزيل كلِّ توزيعٍ، في خدمةِ ويبٍ متخصِّصة، لكنَّ من غير المعقول أن يُضطر المرء إلى استعمال خدمتين مختلفتين للحصول على جميع البيانات الساكنة عن مشروع.</p>
<h3 id="1434-architecture-of-a-python-installation-بنية-تثبيت-بايثون"><bdi>14.3.4. Architecture of a Python Installation </bdi>(بنيةُ تثبيتِ بايثون)</h3>
<p>إن ثبَّتَ مشروعَ بايثون باستعمال <code>python setup.py install</code>، ستنسخُ <code>Distutils</code>—وهو مُضمَّنٌ في المكتبة القياسية— الملفاتَ إلى نظامك.</p>
<ul>
<li>ستستقرُّ <em>حِزَمُ بايثون</em> (packages) والوحدات في دليل بايثون الذي يُحمَّل عند بدء المفسِّر (interpreter): في أحدثِ إصدارات Ubuntu تنتهي في <code>/usr/local/lib/python2.6/dist-packages/</code>، وفي Fedora في <code>/usr/local/lib/python2.6/sites-packages/</code>.</li>
<li>يمكن أن تستقرَّ <em>ملفاتُ البيانات</em> (data files) المعرَّفةُ في المشروع في أيِّ موضعٍ على النظام.</li>
<li>و<em>سكربتُ التنفيذ</em> (executable script) يستقرُّ في دليل <code>bin</code> على النظام. وبحسب المنصّة، قد يكون ذلك <code>/usr/local/bin</code> أو دليل <code>bin</code> خاصًّا بتثبيت بايثون.</li>
</ul>
<p>منذ بايثون 2.5، تُنسخُ ملفُّ البيانات الوصفية بجوار الوحدات والحزم باسم <code>project-version.egg-info</code>. فمثلًا، قد يملك مشروعُ <code>virtualenv</code> ملفَّ <code>virtualenv-1.4.9.egg-info</code>. ويمكنُ اعتبارُ ملفات البيانات الوصفية هذه قاعدةَ بياناتٍ للمشاريع المُثبَّتة، إذ من الممكن تكرارُها لبناء قائمةِ مشاريعٍ مع إصداراتها. غير أنَّ مُثبِّت <code>Distutils</code> لا يسجّل قائمةَ الملفات التي يثبِّتها على النظام. وهذا أمرٌ يُحزن، لأنَّ الأمر <code>install</code> يملك خيارًا اسمه <code>--record</code> يمكن استعمالُه لتسجيل جميع الملفات المُثبَّتة في ملفٍّ نصّي. غير أنَّ هذا الخيار غيرُ مستخدَمٍ افتراضيًا، ولا يكاد توثيقُ <code>Distutils</code> يذكره.</p>
<h3 id="1435-setuptools-و-pip-وما-شابههما">14.3.5. Setuptools و Pip وما شابههما</h3>
<p>وكما ذُكر في المقدّمة، حاولت بعضُ المشاريع إصلاحَ بعض مشكلات <code>Distutils</code>، بدرجاتِ نجاحٍ متفاوتة.</p>
<h4><bdi>The Dependencies Issue </bdi>(مسألةُ التبعيات)</h4>
<p>سمحَ PyPI للمطوّرين بنشر مشاريعَ بايثون يمكن أن تتضمَّن عدّةَ وحداتٍ منظَّمةً في حِزَم بايثون. لكنَّه في الوقت نفسه سمح للمشاريع بتعريف تبعياتٍ على مستوى الوحدات عبر <code>Require</code>. الفكرتان معقولتان، لكنَّ جمعُهما معًا ليس كذلك.</p>
<p>والشيءُ الصحيحُ كان هو وجودُ تبعياتٍ على مستوى المشروع، وهو بالضبط ما أضافته <code>Setuptools</code> كميزةٍ فوق <code>Distutils</code>. كما وفَّر سكربتًا اسمه <code>easy_install</code> لجلب التبعيات وتثبيتها آليًّا بالبحث عنها في PyPI. عمليًّا، لم تُستخدَم التبعيةُ على مستوى الوحدات حقًّا قطُّ، وانتقل الناسُ إلى امتدادات <code>Setuptools</code>. ولأنَّ هذه الميزات أُضيفت في خياراتٍ خاصّةٍ بـ <code>Setuptools</code> تتجاهلها <code>Distutils</code> أو PyPI، فإنَّ <code>Setuptools</code> أنشأ معيارَه الخاصَّ عمليًّا وصار اختراقًا فوق تصميمٍ سيّئ.</p>
<p>يحتاج <code>easy_install</code> تبعًا لذلك إلى تنزيل أرشيف المشروع وتشغيل سكربت <code>setup.py</code> الخاص به مجدَّدًا للحصول على البيانات الوصفية التي يحتاجها، وعليه أن يفعل ذلك مع كلِّ تبعية. وتُبنى شبكةُ التبعيات قطعةً قطعةً بعد كلِّ تنزيل.</p>
<p>حتى لو قُبلت البياناتُ الوصفيةُ الجديدةُ في PyPI وأصبح تصفُّحُها ممكنًا على الإنترنت، فإنَّ <code>easy_install</code> سيظلُّ بحاجةٍ إلى تنزيل جميع الأرشيفات، لأنَّ البيانات الوصفيةَ المنشورةَ في PyPI، كما قيل سابقًا، خاصّةٌ بالمنصّة التي رُفعت إليها، وقد تختلف عن المنصّة الهدف. لكنَّ هذه القدرةَ على تثبيت المشروع وتبعياته كانت كافيةً في 90% من الحالات وكانت ميزةً عظيمة. لذلك أصبح <code>Setuptools</code> مستخدَمًا على نطاقٍ واسع، وإن كان لا يزال يعاني مشكلاتٍ أخرى:</p>
<ul>
<li>إذا أخفق تثبيتُ التبعية، فلا يوجد تراجعٌ (rollback) وقد ينتهي النظام في حالةٍ معطوبة.</li>
<li>تُبنى شبكةُ التبعيات أثناء التثبيت على الذَّب، فإذا صُدِم تعارضُ في التبعيات قد ينتهي النظام في حالةٍ معطوبةٍ أيضًا.</li>
</ul>
<h4><bdi>The Uninstall Issue </bdi>(مسألةُ إزالةِ التثبيت)</h4>
<p>لم يوفِّر <code>Setuptools</code> أداةَ إزالةِ تثبيت، رغم أنَّ بياناته الوصفيةَ الخاصّةَ كان يمكن أن تتضمَّن ملفًّا يسرد الملفات المُثبَّتة. أمَّا <code>Pip</code> فقد وسَّع بيانات <code>Setuptools</code> الوصفيةَ لتسجيل الملفات المُثبَّتة، ولذلك يستطيع إزالةَ التثبيت. لكنَّ هذه مجموعةٌ أخرى من البيانات الوصفية الخاصّة، ما يعني أنَّ تثبيتَ بايثون واحدًا قد يحتوي حتى أربعةِ أنواعٍ مختلفة من البيانات الوصفية لكلِّ مشروعٍ مُثبَّت:</p>
<ul>
<li>بيانات <code>Distutils</code> الوصفيةُ من نوع <code>egg-info</code>، وهي ملفُّ بياناتٍ وصفيةٍ واحد.</li>
<li>بيانات <code>Setuptools</code> الوصفيةُ من نوع <code>egg-info</code>، وهي دليلٌ يحوي البيانات الوصفيةَ وخياراتٍ إضافيّةً خاصّةً بـ <code>Setuptools</code>.</li>
<li>بيانات <code>Pip</code> الوصفيةُ من نوع <code>egg-info</code>، وهي نسخةٌ موسَّعةٌ من السابقة.</li>
<li>ما ينشئه نظامُ التغليف المُضيف.</li>
</ul>
<h3 id="1436-what-about-data-files-وماذا-عن-ملفات-البيانات"><bdi>14.3.6. What About Data Files? </bdi>(وماذا عن ملفات البيانات؟)</h3>
<p>في <code>Distutils</code>، يمكن تثبيتُ ملفات البيانات في أيِّ موضعٍ على النظام. إن عرّفتَ بعضَ ملفات بيانات الحزمة في سكربت <code>setup.py</code> على هذا النحو:</p>
<pre><code>setup(&amp;hellip;,
  packages=['mypkg'],
  package_dir={'mypkg': 'src/mypkg'},
  package_data={'mypkg': ['data/*.dat']},
  )
</code></pre>
<p>عندئذٍ ستُدرَج جميعُ الملفات ذات الامتداد <code>.dat</code> في مشروع <code>mypkg</code> ضمن التوزيع، وتُثبَّت في النهاية إلى جانب وحدات بايثون داخل تثبيت بايثون.</p>
<p>أمَّا ملفاتُ البيانات التي يلزم تثبيتُها خارج توزيع بايثون، فهناك خيارٌ آخر يخزّن الملفاتَ في الأرشيف لكنه يضعها في مواضعَ محدَّدة:</p>
<pre><code>setup(&amp;hellip;,
    data_files=[('bitmaps', ['bm/b1.gif', 'bm/b2.gif']),
                ('config', ['cfg/data.cfg']),
                ('/etc/init.d', ['init-script'])]
    )
</code></pre>
<p>وهذا خبرٌ سيّئٌ جدًّا لباقوني حزم أنظمة التشغيل، لأسبابٍ عِدّة:</p>
<ul>
<li>ملفاتُ البيانات ليست جزءًا من البيانات الوصفية، لذا يحتاج باقو الحزم إلى قراءة <code>setup.py</code> وأحيانًا إلى الغوص في شيفرة المشروع.</li>
<li>لا ينبغي للمطوّر أن يكون هو من يقرّر أين ينبغي أن تستقرَّ ملفاتُ البيانات على النظام الهدف.</li>
<li>لا توجد فئاتٌ لهذه ملفات البيانات: فالصورُ وصفحاتُ <code>man</code> وكلُّ ما عداها تُعامَل بالطريقة نفسها.</li>
</ul>
<p>وباقو الحزم الذي يحتاج إلى إعادة تغليف مشروعٍ يحوي ملفًّا من هذا النوع لا يملك خيارًا سوى ترقيع ملف <code>setup.py</code> كي يعمل كما هو متوقَّع على منصّته. ولكي يفعل ذلك، عليه مراجعةُ الشيفرة وتغييرُ كلِّ سطرٍ يستعمل تلك الملفات، لأنَّ المطوّر قد افترض موضعَها. ولم يحسّن <code>Setuptools</code> ولا <code>Pip</code> من ذلك.</p>
<h2 id="144-improved-standards-معايير-محسنة"><bdi>14.4. Improved Standards </bdi>(معاييرُ محسَّنة)</h2>
<p>انتهينا إذن إلى بيئة تغليفٍ مختلطةٍ ومرتبكة، حيث يقود كلَّ شيءٍ وحدةُ بايثونٍ واحدة، والبياناتُ الوصفيةُ ناقصة، ولا سبيلَ إلى وصف كلِّ ما يحتويه مشروع. وهذا ما نفعله لتحسين الأمور.</p>
<h3 id="1441-metadata-البيانات-الوصفية"><bdi>14.4.1. Metadata </bdi>(البياناتُ الوصفية)</h3>
<p>الخطوةُ الأولى هي تصحيحُ معيار <code>Metadata</code> لدينا. يعرِّف PEP 345 إصدارًا جديدًا يتضمَّن:</p>
<ul>
<li>طريقةً أكثر عقلانيةً لتعريف الإصدارات،</li>
<li>وتبعيّاتٍ على مستوى المشروع،</li>
<li>وطريقةً ساكنةً لتعريف القيم الخاصّة بالمنصّات.</li>
</ul>
<h4><bdi>Version </bdi>(الإصدار)</h4>
<p>أحدُ أهداف معيار البيانات الوصفية هو التأكّد من أنَّ جميع الأدوات التي تعمل على مشاريع بايثون قادرةٌ على تصنيفِها بالطريقة نفسها. أمَّا بخصوص الإصدارات، فيعني ذلك أنَّ كلَّ أداةٍ ينبغي أن تعرف أنَّ «1.1» تأتي بعد «1.0». لكن إذا كان للمشاريع مخطّطاتُ إصداراتٍ خاصّة، فسيصبح ذلك أصعبَ بكثير.</p>
<p>الطريقةُ الوحيدة لضمان اتّساق الإصدارات هي نشرُ معيارٍ تلتزم به المشاريع. والمخطّطُ الذي اخترناه هو مخطّطٌ كلاسيكيٌّ قائمٌ على التسلسل. وكما هو معرَّف في PEP 386، فإنَّ صيغته هي:</p>
<pre><code>N.N[.N]+[{a|b|c|rc}N[.N]+][.postN][.devN]
</code></pre>
<p>حيث:</p>
<ul>
<li><em>N</em> عددٌ صحيح. ويمكنك استعمالُ عددِ قيم N كما تشاء وفصلُها بنقاط، ما دام هناك قيمتان على الأقل (MAJOR.MINOR).</li>
<li><em>a</em> و <em>b</em> و <em>c</em> و <em>rc</em> هي محدِّدات <em>ألفا</em> (alpha) و<em>بيتا</em> (beta) و<em>مرشَّحِ إصدار</em> (release candidate). ويتبعها عددٌ صحيح. ولمرشَّحِ الإصدار محدِّدان لأننا أردنا أن يبقى المخطّطُ متوافقًا مع بايثون التي تستعمل <em>rc</em>، لكننا نجد <em>c</em> أبسط.</li>
<li><em>dev</em> متبوعًا برقمٍ هو محدِّدُ إصدارٍ تطويري (dev marker).</li>
<li>و<em>post</em> متبوعًا برقمٍ هو محدِّدُ ما بعد الإصدار (post-release marker).</li>
</ul>
<p>وحسب عمليةِ إصدار المشروع، يمكن استخدامُ محدِّدات dev أو post لكلِّ الإصدارات الوسيطة بين إصدارين نهائيين. ومعظمُ العمليات تستخدم محدِّدات dev.</p>
<p>واتّفق هذا المخطّط مع PEP 386 الذي يعرّف ترتيبًا صارمًا:</p>
<ul>
<li>alpha &lt; beta &lt; rc &lt; final</li>
<li>dev &lt; non-dev &lt; post، حيث يمكن أن يكون non-dev إصدار alpha أو beta أو rc أو final</li>
</ul>
<p>وهذا مثالٌ كامل على الترتيب:</p>
<pre><code>1.0a1 &lt; 1.0a2.dev456 &lt; 1.0a2 &lt; 1.0a2.1.dev456
  &lt; 1.0a2.1 &lt; 1.0b1.dev456 &lt; 1.0b2 &lt; 1.0b2.post345
    &lt; 1.0c1.dev456 &lt; 1.0c1 &lt; 1.0.dev456 &lt; 1.0
      &lt; 1.0.post456.dev34 &lt; 1.0.post456
</code></pre>
<p>هدفُ هذا المخطّط هو تيسيرُ الأمر على أنظمة التغليف الأخرى لتحويل إصدارات مشاريع بايثون إلى مخطّطاتها الخاصة. ويرفض PyPI الآن أيَّ مشروعٍ يرفع بياناتٍ وصفيةً متوافقةً مع PEP 345 بأرقامِ إصداراتٍ لا تتبع PEP 386.</p>
<h4><bdi>Dependencies </bdi>(التبعيات)</h4>
<p>يعرِّف PEP 345 ثلاثةَ حقولٍ جديدة تحلُّ محلَّ حقول PEP 314 وهي <code>Requires</code> و <code>Provides</code> و <code>Obsoletes</code>. وهذه الحقولُ هي <code>Requires-Dist</code> و <code>Provides-Dist</code> و <code>Obsoletes-Dist</code>، ويمكن استخدامها عدّةَ مرّاتٍ في البيانات الوصفية.</p>
<p>أمَّا <code>Requires-Dist</code>، فإنَّ كلَّ مُدخَلٍ فيه يحتوي سلسلةَ نصّيةً تسمّي مشروع <code>Distutils</code> آخرَ يحتاجه هذا التوزيع. وصيغةُ سلسلة المتطلّب مطابقةٌ تمامًا لصيغةِ اسمِ مشروع <code>Distutils</code> (مثلًا كما يوجد في الحقل <code>Name</code>)، يتبعها اختياريًّا تصريحُ إصدارٍ بين قوسين. وينبغي أنَّ تطابق أسماءُ مشاريع <code>Distutils</code> هذه الأسماءَ الموجودة في PyPI، ويجب أنَّ تتبع تصريحاتُ الإصدارات القواعدَ الموصوفة في PEP 386. وهذه بعض الأمثلة:</p>
<pre><code>Requires-Dist: pkginfo
Requires-Dist: PasteDeploy
Requires-Dist: zope.interface (&gt;3.5.0)
</code></pre>
<p>ويُستخدَم <code>Provides-Dist</code> لتعريف أسماءٍ إضافيةٍ يحتويها المشروع. وهو مفيدٌ حين يريد مشروعٌ أن يندمج مع مشروعٍ آخر. فمثلًا يستطيع مشروع ZODB أن يشمل مشروع <code>transaction</code> ويصرِّح بما يلي:</p>
<pre><code>Provides-Dist: transaction
</code></pre>
<p>ويُفيد <code>Obsoletes-Dist</code> في وسم مشروعٍ آخر بأنَّه إصدارٌ قديم:</p>
<pre><code>Obsoletes-Dist: OldName
</code></pre>
<h4><bdi>Environment Markers </bdi>(محدِّداتُ البيئة)</h4>
<p>محدِّدُ البيئة (environment marker) هو وسمٌ يمكن إضافتُه في نهايةِ حقلٍ ما بعد فاصلةِ منقوطة، ليضيف شرطًا يتعلَّق ببيئة التنفيذ. وهذه بعض الأمثلة:</p>
<pre><code>Requires-Dist: pywin32 (&gt;1.0); sys.platform == 'win32'
Obsoletes-Dist: pywin31; sys.platform == 'win32'
Requires-Dist: foo (1,!=1.3); platform.machine == 'i386'
Requires-Dist: bar; python_version == '2.4' or python_version == '2.5'
Requires-External: libxslt; 'linux' in sys.platform
</code></pre>
<p>تُحتفظ لغةُ محدِّدات البيئة الدقيقة (micro-language) عمدًا بسيطةً بما يكفي ليفهمها مبرمجو بايثون غيرُ المتمرّسين: فهي تقارنُ السلاسلَ النصّيةَ بمشغِّلي <code>==</code> و <code>in</code> (ونقيضيهما)، وتسمحُ بالدمج المنطقيّ المعتاد. والحقولُ في PEP 345 التي يمكن أن تستخدم هذا المحدِّد هي:</p>
<ul>
<li><code>Requires-Python</code></li>
<li><code>Requires-External</code></li>
<li><code>Requires-Dist</code></li>
<li><code>Provides-Dist</code></li>
<li><code>Obsoletes-Dist</code></li>
<li><code>Classifier</code></li>
</ul>
<h3 id="1442-whats-installed-ما-المثبت-فعلا"><bdi>14.4.2. What's Installed? </bdi>(ما المُثبَّتُ فعلًا؟)</h3>
<p>إنَّ وجودَ صيغةِ تثبيتٍ واحدةٍ مشتركةٍ بين جميع أدوات بايثون هو أمرٌ لازمٌ من أجل التوافقية (interoperability). فإذا أردنا للمُثبِّت A أن يكتشف أنَّ المُثبِّت B ثبَّت مشروع Foo من قبل، فيلزم أن يتشاركا ويحدِّثا قاعدةَ بياناتٍ واحدةً للمشاريع المُثبَّتة.</p>
<p>بالطبع، يُفترض بالمستخدمين أن يستخدموا مُثبِّتًا واحدًا في نظامهم، لكن قد يريدون الانتقالَ إلى مُثبِّتٍ أحدثَ له ميزاتٌ خاصة. فمثلًا، يأتي Mac OS X مع <code>Setuptools</code>، فيحصل المستخدمون تلقائيًّا على سكربت <code>easy_install</code>. وإذا أرادوا الانتقالَ إلى أداةٍ أحدث، فيلزم أن تكون متوافقةً مع الإصدارات السابقة (backward compatible).</p>
<p>ومن المشكلات الأخرى عند استعمال مُثبِّتِ بايثون على منصّةٍ لها نظامُ تغليفٍ مثل RPM، انعدامُ وسيلةٍ لإعلام النظام بأنَّ مشروعًا ما يجري تثبيته. والأسوأُ أنَّه، فحتى لو استطاع مُثبِّتُ بايثون أن يُخطرَ نظامَ التغليف المركزي، لَزِمنا أن تتوفّر لدينا خريطةٌ (mapping) بين بيانات بايثون الوصفية وبيانات النظام الوصفية. فاسمُ المشروع مثلًا قد يكون مختلفًا لدى كلٍّ منهما. وقد يحدث ذلك لأسبابَ عِدّة. أشيعُها تعارضُ الأسماء: فمشروعٌ آخر خارج عالم بايثون يستخدم الاسمَ نفسه لحزمة RPM. وسببٌ آخر أنَّ الاسمَ المستخدَم يتضمَّن بادئةَ <code>python</code> وهي تكسر عُرفَ المنصّة. فمثلًا، إن سمّيتَ مشروعك <code>foo-python</code>، فهناك احتمالٌ كبيرٌ أن تُسمَّى حزمةُ Fedora RPM بـ <code>python-foo</code>.</p>
<p>ومن طرائق تفادي هذه المشكلة تركُ تثبيتِ بايثون العامّ كما هو، تحت يد نظام التغليف المركزي، والعملُ في بيئةٍ معزولة. تتيحُ ذلك أدواتٌ مثل <code>Virtualenv</code>.</p>
<p>وعلى أيِّ حال، نحن بحاجةٍ فعلًا إلى صيغةِ تثبيتٍ واحدةٍ في بايثون، لأنَّ التوافقيةَ مسألةٌ تُشغل أنظمةَ التغليف الأخرى أيضًا حين تثبّت مشاريعَ بايثون خاصةً بها. فبمجرد أن يُسجِّل نظامُ تغليفٍ من أنظمة الغير مشروعًا جديدَ التثبيت في قاعدة بياناته الخاصة على النظام، يلزمه أن يولِّد بياناتِ بايثون الوصفيةَ الصحيحةَ لتثبيت بايثون نفسه، بحيث تظهر المشاريعُ بوصفها مُثبَّتةً أمام مُثبِّتي بايثون أو أيّ واجهات برمجيةٍ تستعلم عن تثبيت بايثون.</p>
<p>ويمكن معالجةُ مسألة خريطة البيانات الوصفية في تلك الحالة: فبما أنَّ حزمة RPM تعرف مشاريعَ بايثون التي تلُفّها، تستطيع توليدَ بياناتِ بايثون الوصفيةِ الملائمةِ على مستوى بايثون. فمثلًا، هي تعرف أنَّ <code>python26-webob</code> تُسمَّى <code>WebOb</code> في منظومة PyPI.</p>
<p>والعودةُ إلى معيارنا: يعرِّف PEP 376 معيارًا للحزم المُثبَّتة، صيغتُه شديدةُ الشبه بما تستخدمه <code>Setuptools</code> و <code>Pip</code>. وهذه البنيةُ مجلدٌ ذو امتداد <code>dist-info</code> يحتوي على:</p>
<ul>
<li><code>METADATA</code>: البياناتُ الوصفية، كما هو موصوف في PEP 345 و PEP 314 و PEP 241.</li>
<li><code>RECORD</code>: قائمةُ الملفات المُثبَّتةٍ في صيغةٍ شبيهة بـ csv.</li>
<li><code>INSTALLER</code>: اسمُ الأداة المستخدَمة لتثبيت المشروع.</li>
<li><code>REQUESTED</code>: وجودُ هذا الملفِ يدلُّ على أنَّ تثبيت المشروع قد طُلب صراحةً (أي لم يُثبَّت كتبعية).</li>
</ul>
<p>ومتى فهمت جميعُ الأدوات القائمةُ هذه الصيغةَ، استطعنا أن ندير المشاريع في بايثون من غير اعتمادٍ على مُثبِّتٍ بعينه وعلى ميزاته. كما أنَّ PEP 376 يعرّف البياناتَ الوصفيةَ على أنها مجلد، فإنَّ إضافةَ ملفاتٍ جديدةٍ لتوسيعها تصبح سهلة. وفي الواقع، يمكن إضافةُ ملفِّ بياناتٍ وصفيةٍ جديدٍ اسمه <code>RESOURCES</code>، الموصوفٍ في القسم التالي، في المستقبل القريب من غير تعديل PEP 376. وفي النِّهاية، إن ثبتَ أنَّ هذا الملف الجديد مفيدٌ لجميع الأدوات، فسيُضاف إلى الـ PEP.</p>
<h3 id="1443-architecture-of-data-files-بنية-ملفات-البيانات"><bdi>14.4.3. Architecture of Data Files </bdi>(بنيةُ ملفات البيانات)</h3>
<p>كما وُصفت سابقًا، نحتاج إلى تركِ باقون الحزم يقرّرون أين يضعون ملفات البيانات أثناء التثبيت دون كسر شيفرة المطوّر. وفي الوقت نفسه، يجب أن يستطيع المطوّر العملَ مع ملفات البيانات دون أن يقلقَ بشأن مواضعها. وحلُّنا هو الحلُّ المعتاد: التوجيه غير المباشر (indirection).</p>
<h4><bdi>Using Data Files </bdi>(استخدامُ ملفات البيانات)</h4>
<p>لنفترض أن تطبيقَ <code>MPTools</code> يحتاج إلى العمل مع ملف إعدادات. سيضع المطوّرُ ذلك الملفَ داخل حزمة بايثون ويستخدم <code>__file__</code> للوصول إليه:</p>
<pre><code class="language-python"><span class="hljs-keyword">import</span> os

here = os.path.dirname(__file__)
cfg = <span class="hljs-built_in">open</span>(os.path.join(here, <span class="hljs-string">&#x27;config&#x27;</span>, <span class="hljs-string">&#x27;mopy.cfg&#x27;</span>))
</code></pre>
<p>وهذا يعني أنَّ ملفات الإعدادات تُثبَّت كأنها شيفرة، وأنَّ على المطوّر <em>أن</em> يضعها بجوار شيفرته: في هذا المثال، في دليلٍ فرعيٍّ اسمه <code>config</code>.</p>
<p>وتستخدم البنيةُ الجديدةُ لملفات البيانات التي صمَّمناها شجرةَ المشروع بوصفها جذرَ كلِّ الملفات، وتسمحُ بالوصول إلى أيِّ ملفٍّ في الشجرة، سواء أكان في حزمة بايثون أو في دليلٍ عادي. وقد مكَّن ذلك المطوّرين من إنشاء دليلٍ مخصَّصٍّ لملفات البيانات والوصول إليها باستخدام <code>pkgutil.open</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">import</span> os
<span class="hljs-keyword">import</span> pkgutil

<span class="hljs-comment"># Open the file located in config/mopy.cfg in the MPTools project</span>
cfg = pkgutil.<span class="hljs-built_in">open</span>(<span class="hljs-string">&#x27;MPTools&#x27;</span>, <span class="hljs-string">&#x27;config/mopy.cfg&#x27;</span>)
</code></pre>
<p>يبحث <code>pkgutil.open</code> عن بيانات المشروع الوصفية ويتحقَّق ممّا إذا كانت تحتوي ملف <code>RESOURCES</code>. وهذه خريطةٌ بسيطةٌ تربط الملفاتَ بمواضعها التي قد يحتويها النظام:</p>
<pre><code>config/mopy.cfg {confdir}/{distribution.name}
</code></pre>
<p>وهنا يشير المتغيِّر <code>{confdir}</code> إلى دليل إعدادات النظام، ويتضمَّن <code>{distribution.name}</code> اسمَ مشروع بايثون كما يوجد في البيانات الوصفية.</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-packaging-find-file.webp" alt="العثور على ملف" id="fig.packaging.findfile"></p>
<p>الشكل 14.4: العثور على ملف</p>
<p>ما دام ملفُّ البيانات الوصفية <code>RESOURCES</code> هذا يُنشأ وقت التثبيت، فإنَّ الواجهةَ البرمجيةَ ستجد للمطوّر موضعَ <code>mopy.cfg</code>. وبما أنَّ <code>config/mopy.cfg</code> هو المسارُ النسبيُّ بالنسبة إلى شجرة المشروع، فهذا يعني أننا نستطيع أيضًا أن نوفِّر وضعَ تطويرٍ تُولَّد فيه بياناتُ المشروع الوصفيةُ في موضعها وتُضاف إلى مسارات البحث في <code>pkgutil</code>.</p>
<h4><bdi>Declaring Data Files </bdi>(تصريحُ ملفات البيانات)</h4>
<p>عمليًّا، يستطيع المشروعُ تحديدُ مواضع ملفاتِ البياناتِ التي ينبغي أن تصل إليها بتعريفِ مُوجِّه (mapper) في ملفِّ <code>setup.cfg</code> الخاصِّ به. والمُوجِّهُ قائمةٌ من ثنائيات <code>(نمط بأسلوب glob، هدف)</code>. ويشير كلُّ نمطٍ إلى أحد عدّة ملفاتٍ في شجرة المشروع، بينما الهدفُ هو مسارُ تثبيتٍ قد يحتوي متغيّراتٍ بين أقواس مربّعة. فمثلًا، قد يبدو ملفُ <code>setup.cfg</code> الخاصُّ بـ <code>MPTools</code> كما يلي:</p>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>files<span class="hljs-punctuation">]</span>
resources =
        config/mopy.cfg <span class="hljs-punctuation">{</span>confdir<span class="hljs-punctuation">}</span>/<span class="hljs-punctuation">{</span>application.name<span class="hljs-punctuation">}</span>/
        images<span class="hljs-comment">/*.jpg    {datadir}/{application.name}/
</span></code></pre>
<p>وستوفِّر وحدةُ <code>sysconfig</code> وتوثِّق قائمةً محدَّدةً من المتغيّرات التي يمكن استخدامها، مع قيمٍ افتراضيةٍ لكل منصّة. فمثلًا، <code>{confdir}</code> هو <code>/etc</code> على Linux. ويستطيع المُثبِّتاتُ إذن استخدامَ هذا المُوجِّهِ مقترنًا بـ <code>sysconfig</code> وقتَ التثبيت ليعرفوا أين ينبغي وضعُ الملفات. وفي النِّهاية، سيولِّدون ملفَّ <code>RESOURCES</code> المذكورَ سابقًا ضمن البيانات الوصفية المُثبَّتة، ليتمكّن <code>pkgutil</code> من العثور على الملفات مجدَّدًا.</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-packaging-installer.webp" alt="المُثبِّت" id="fig.packaging.installer"></p>
<p>الشكل 14.5: المُثبِّت</p>
<h3 id="1444-pypi-improvements-تحسينات-pypi"><bdi>14.4.4. PyPI Improvements </bdi>(تحسيناتُ PyPI)</h3>
<p>ذكرتُ سابقًا أنَّ PyPI كان نقطةَ فشلٍ وحيدةً فعليًّا. يعالج PEP 380 هذه المشكلةَ بتعريفِ بروتوكولِ نسخٍ متطابق (mirroring) كي يتمكّن المستخدمون من الرجوعِ إلى خوادمَ بديلةٍ حين يتعطَّل PyPI. والهدفُ هو تمكين أعضاء المجتمع من تشغيل مرايا (mirrors) حول العالم.</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-packaging-mirroring.webp" alt="النسخ المتطابق" id="fig.packaging.mirroring"></p>
<p>الشكل 14.6: النسخ المتطابق</p>
<p>تُتاح قائمةُ المرايا في صورةِ قائمةٍ من أسماءِ المضيفات على الشكل <code>X.pypi.python.org</code>، حيث يقع <code>X</code> في التسلسل <code>a,b,c,&amp;hellip;,aa,ab,&amp;hellip;</code>. إنَّ <code>a.pypi.python.org</code> هو الخادمُ الرئيس (master)، وتبدأ المرايا من b. ويشير سجلُّ CNAME باسم <code>last.pypi.python.org</code> إلى اسمِ المضيف الأخير، فيستطيع العملاءُ الذين يستخدمون PyPI الحصولَ على قائمةِ المرايا بالنظر في سجلّ CNAME.</p>
<p>فمثلًا، يخبرنا هذا الاستدعاء بأنَّ آخر مرآةٍ هي <code>h.pypi.python.org</code>، ما يعني أنَّ لدى PyPI حاليًّا ستَّ مرايا (من b إلى h):</p>
<pre><code class="language-python"><span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">import</span> socket
<span class="hljs-meta">&gt;&gt;&gt; </span>socket.gethostbyname_ex(<span class="hljs-string">&#x27;last.pypi.python.org&#x27;</span>)[<span class="hljs-number">0</span>]
<span class="hljs-string">&#x27;h.pypi.python.org&#x27;</span>
</code></pre>
<p>ويُتيح هذا البروتوكولُ، على الورق، للعملاءِ تحويلَ الطلباتِ إلى أقرب مرآةٍ عبر تحديد المرايا مكانيًّا حسب عناوين IP الخاصة بها، وكذلك الرجوعَ إلى المرآة التالية إذا تعطَّلت مرآةٌ أو الخادمُ الرئيس. وبروتوكولُ النسخ المتطابق نفسه أعقدُ من مجرّد rsync، لأننا أردنا الإبقاءَ على إحصاءاتِ التنزيلات دقيقةً وتوفيرَ أمنٍ أدنى.</p>
<h4><bdi>Synchronization </bdi>(المزامنة)</h4>
<p>يجب أن تُقلِّص المرايا كمَّ البياناتِ المنقولةَ بين الخادم المركزي والمرآة. ولتحقيق ذلك، <em>يجب</em> أن تستخدم استدعاءَ <code>changelog</code> عبر XML-RPC في PyPI، ولا تجلب إلّا الحزمَ التي تغيَّرت منذ المرة السابقة. ولكلِّ حزمة P، <em>يجب</em> أن تنسخ المستندَين <code>/simple/P/</code> و <code>/serversig/P</code>.</p>
<p>وإذا حُذفت حزمةٌ على الخادم المركزي، <em>فيجب</em> أن تحذفَ الحزمةَ وكلَّ الملفات المرتبطة بها. وللكشف عن تعديل ملفات الحزمة، يمكنها تخزينُ ETag للملف مؤقتًا، وطلبُ تخطّي المجلوبِ باستخدام ترويسة <code>If-None-Match</code>. ومتى انتهت المزامنة، تُغيِّر المرآةُ <code>last-modified</code> الخاصَّ بها إلى التاريخ الحالي.</p>
<h4><bdi>Statistics Propagation </bdi>(انتشارُ الإحصاءات)</h4>
<p>حين تُنزِّل إصدارًا من أيِّ المرايا، يضمن البروتوكولُ أنَّ تُرسَل عمليةُ التنزيل إلى خادم PyPI الرئيس، ثمَّ إلى المرايا الأخرى. ويضمن هذا أنَّ يحصل الأشخاصُ أو الأدواتُ التي تتصفَّح PyPI لمعرفة كم مرّةٍ نُزِّل الإصدارُ على قيمةٍ مجمَّعةٍ عبر جميع المرايا.</p>
<p>تُجمَّع الإحصاءاتُ في ملفات CSV يوميةٍ وأسبوعيةٍ داخل دليل <code>stats</code> في PyPI المركزي نفسه. ويحتاج كلُّ مرآةٍ أن توفِّر دليلَ <code>local-stats</code> يحوي إحصاءاتها الخاصة. ويوفِّر كلُّ ملفٍّ عددَ التنزيلات لكلِّ أرشيفٍ، مُجمَّعًا حسب وكيلِ الاستخدام. ويزور الخادمُ المركزيُّ المرايا يوميًّا لجمع تلك الإحصاءات، ثمَّ يعيدُ دمجَها في دليل <code>stats</code> العامّ، لذا يجب أن تُبقي كلُّ مرآةٌ <code>local-stats</code> محدَّثةً مرّةً على الأقلِّ في اليوم.</p>
<h4><bdi>Mirror Authenticity </bdi>(مصداقيةُ المرايا)</h4>
<p>في أيِّ نظامِ نسخٍ متطابقٍ موزَّع، قد يريد العملاءُ التحقّقَ من صحّةِ النسخِ المُطابِقة. وتشمل بعضُ التهديداتِ الممكنة:</p>
<ul>
<li>قد يُخترق الفهرسُ المركزي،</li>
<li>وقد تُعبَّث بالمرايا،</li>
<li>أو هجومُ رجلٍ في المنتصف (man-in-the-middle) بين الفهرس المركزي والمستخدم النهائي، أو بين مرآةٍ والمستخدم النهائي.</li>
</ul>
<p>وللكشف عن الهجوم الأول، يحتاج مؤلِّفو الحزم إلى توقيعِ حزمهم بمفاتيح PGP، ليتمكّن المستخدمونَ من التحقّق من أنَّ الحزمةَ جاءت من المؤلِّف الذي يثقون به. أمَّا بروتوكولُ النسخ المتطابق نفسه فيعالج التهديدَ الثاني فقط، مع أنَّ هناك محاولةٌ ما للكشف عن هجمات رجل في المنتصف.</p>
<p>ويوفِّر الفهرسُ المركزيُّ مفتاحَ DSA على العنوان <code>/serverkey</code>، بصيغة PEM كما يولِّدها <code>openssl dsa -pubout</code><sup class="footnote-ref"><a href="#fn3" id="fnref3">[3]</a></sup>. ولا يجوز نسخُ هذا العنوان، ويجب أن تجلبَ العملاءُ <code>serverkey</code> الرسميَّ من PyPI مباشرةً، أو تستخدموا النسخةَ التي جاءت مع برمجية عميل PyPI. وينبغي للمرايا مع ذلك أن تُنزِّل المفتاحَ كي تتمكّن من كشف تدويرِ المفاتيح (key rollover).</p>
<p>ولكلِّ حزمةٍ، تُوفَّر نسخةٌ موقَّعةٌ (mirrored signature) على العنوان <code>/serversig/package</code>. وهذه هي توقيعُ DSA الخاصُّ بالعنوان المقابل <code>/simple/package</code>، بصيغة DER، باستخدام SHA-1 مع DSA<sup class="footnote-ref"><a href="#fn4" id="fnref4">[4]</a></sup>.</p>
<p>ويحتاج العملاءُ الذين يستخدمون مرآةً إلى تنفيذ الخطوات التالية للتحقّق من حزمة:</p>
<ol>
<li>نزِّل صفحةَ <code>/simple</code>، واحسب تجزئةَ SHA-1 الخاصة بها.</li>
<li>احسب توقيعَ DSA لتلك التجزئة.</li>
<li>نزِّل <code>/serversig</code> المقابلَ، وقارِنه بايتًا ببايت مع القيمة المحسوبة في الخطوة 2.</li>
<li>احسب تجزئاتِ MD5 لكلِّ الملفات التي تُنزِّلها من المرآة، وتحقَّق منها (مقابل صفحة <code>/simple</code>).</li>
</ol>
<p>ولا حاجة إلى التحقّق عند التنزيل من الفهرس المركزي، ولا ينبغي للعملاء أن يفعلوا ذلك لتقليل الحمل الحسابي.</p>
<p>مرّةً في السنة تقريبًا، سيُستبدَل المفتاحُ بمفتاحٍ جديد. وستضطر المرايا إلى إعادة جلب جميع صفحاتِ <code>/serversig</code>. ويحتاج العملاءُ الذين يستخدمون المرايا إلى العثور على نسخةٍ موثوقةٍ من مفتاح الخادم الجديد. ومن طرائق الحصول على واحدةٍ تنزيلُه من <code>https://pypi.python.org/serverkey</code>. وللكشف عن هجمات رجل في المنتصف، يحتاج العملاءُ إلى التحقّق من شهادة خادم SSL، التي ستوقُّعها جهةُ CACert.</p>
<h2 id="145-implementation-details-تفاصيل-التنفيذ"><bdi>14.5. Implementation Details </bdi>(تفاصيلُ التنفيذ)</h2>
<p>يجري تنفيذُ معظمِ التحسيناتِ الموصوفة في القسم السابق في <code>Distutils2</code>. ولم يعد ملفُّ <code>setup.py</code> مستخدَمًا، ويُوصَف المشروعُ بالكامل في <code>setup.cfg</code>، وهو ملفٌّ ساكنٌ شبيهٌ بـ <code>.ini</code>. وبذلك نُسهِّل على باقوني الحزم تغييرَ سلوكِ تثبيتِ المشروع دون التعامل مع شيفرة بايثون. وهذا مثالٌ على ملفٍّ من هذا النوع:</p>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>metadata<span class="hljs-punctuation">]</span>
name = MPTools
version = <span class="hljs-number">0.1</span>
author = Tarek Ziade
author-email = tarek@mozilla.com
summary = Set of tools to build Mozilla Services apps
description-file = README
home-page = http<span class="hljs-punctuation">:</span><span class="hljs-comment">//bitbucket.org/tarek/pypi2rpm</span>
project-url<span class="hljs-punctuation">:</span> Repository<span class="hljs-punctuation">,</span> http<span class="hljs-punctuation">:</span><span class="hljs-comment">//hg.mozilla.org/services/server-devtools</span>
classifier = Development Status <span class="hljs-punctuation">:</span><span class="hljs-punctuation">:</span> <span class="hljs-number">3</span> - Alpha
    License <span class="hljs-punctuation">:</span><span class="hljs-punctuation">:</span> OSI Approved <span class="hljs-punctuation">:</span><span class="hljs-punctuation">:</span> Mozilla Public License <span class="hljs-number">1.1</span> (MPL <span class="hljs-number">1.1</span>)
</code></pre>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>files<span class="hljs-punctuation">]</span>
packages =
        mopytools
        mopytools.tests

extra_files =
        setup.py
        README
        build.py
        _build.py

resources =
    etc/mopytools.cfg <span class="hljs-punctuation">{</span>confdir<span class="hljs-punctuation">}</span>/mopytools
</code></pre>
<p>ويستخدم <code>Distutils2</code> ملفَّ الإعدادِ هذا من أجل:</p>
<ul>
<li>توليد ملفات بياناتٍ وصفيةٍ بصيغة <code>META-1.2</code> يمكن استخدامها في إجراءاتَ متنوّعة، مثل التسجيل في PyPI.</li>
<li>تشغيل أيِّ أمرِ من أوامر إدارة الحزم، مثل <code>sdist</code>.</li>
<li>تثبيت مشروعٍ قائمٍ على <code>Distutils2</code>.</li>
</ul>
<p>كما ينفِّذ <code>Distutils2</code> وحدةَ <code>VERSION</code> عبر وحدته <code>version</code>.</p>
<p>سيجد تنفيذُ <code>INSTALL-DB</code> طريقَه إلى المكتبة القياسية في بايثون 3.3، وستكون في وحدة <code>pkgutil</code>. وفي هذه الفترة، تتوفَّر نسخةٌ من هذه الوحدة في <code>Distutils2</code> للاستعمال الفوري. وستتيح لنا الواجهاتُ البرمجيةُ الموفَّرةُ تصفّحَ التثبيت ومعرفةَ ما ثُبِّت بالضبط.</p>
<p>وتُعدُّ هذه الواجهاتُ البرمجيةُ الأساسَ لبعض مزايا <code>Distutils2</code> الرائعة:</p>
<ul>
<li>المُثبِّت ومُزيلُ التثبيت</li>
<li>عرضُ شبكة التبعيات للمشاريع المُثبَّتة</li>
</ul>
<h2 id="146-lessons-learned-الدروس-المستفادة"><bdi>14.6. Lessons learned </bdi>(الدروسُ المستفادة)</h2>
<h3 id="1461-its-all-about-peps-الأمر-كله-متعلق-بـ-peps"><bdi>14.6.1. It's All About PEPs </bdi>(الأمرُ كلُّه متعلِّقٌ بـ PEPs)</h3>
<p>إنَّ تغييرَ معماريةٍ واسعةٍ ومعقّدةٍ مثل تغليف بايثون يحتاج إلى أن يُنجَز بعنايةٍ عبر تغيير المعايير ضمن عملية PEP. وتغييرُ PEP أو إضافتُه يستغرق، من تجربتي، نحو سنة.</p>
<p>كان أحدُ الأخطاء التي ارتكبَها المجتمعُ في الطريق أنَّه قدَّم أدواتٍ حلَّت بعضَ المشكلاتِ بتوسيع البيانات الوصفية وطريقةِ تثبيتِ تطبيقات بايثون، من غير أن يحاول تغييرَ PEPs المتأثِّرة.</p>
<p>بعبارةٍ أخرى، كانت التطبيقاتُ تُثبَّت بطرقَ مختلفةٍ حسب الأداة التي تستخدمها، أي المكتبةُ القياسية <code>Distutils</code> أو <code>Setuptools</code>. حُلَّت المشكلاتُ لجزءٍ من المجتمع الذي يستخدم هذه الأدوات الجديدة، لكنَّ ذلك أضاف مشكلاتٍ أكثرَ لبقية العالم. فقد واجه باقون حزم أنظمة التشغيل، على سبيل المثال، عدةَ معاييرَ بايثون: المعيارَ الرسميَّ الموثَّق، والمعيارَ الفعليَّ الذي فرضته <code>Setuptools</code>.</p>
<p>لكنَّه في أثناء ذلك، تتيح <code>Setuptools</code> في آنٍ واحدٍ تجربةَ بعض الابتكارات على نطاقٍ واقعيٍّ (المجتمعُ بأسره)، بسرعةٍ بالغة، وكانت الملاحظاتُ التي رُدَّت لا تُقدَّرُ بثمنٍ. واستطعنا كتابةَ PEPs جديدةٍ بمزيدٍ من الثقة بشأن ما نجح وما لم ينجح، وربما كان من المستحيل فعل ذلك بطريقةٍ أخرى. فالأمرُ كلُّه هو التعرُّفُ على اللحظةِ التي تُطلق شرارة تغييرٍ في الـ PEP.</p>
<h3 id="1462-a-package-that-enters-the-standard-library-has-one-foot-in-the-grave-الحزمة-التي-تدخل-المكتبة-القياسية-إحدى-قدميها-في-القبر"><bdi>14.6.2. A Package that Enters the Standard Library Has One Foot in the Grave </bdi>(الحزمةُ التي تدخلُ المكتبةَ القياسيةَ إحدى قدميها في القبر)</h3>
<p>أنا أُعِيد صياغةَ عبارة Guido van Rossum في عنوان هذا القسم، لكنَّ ذلك جانبٌ واحدٌ من فلسفةِ «البطاريات مُضمَّنة» (batteries-included) في بايثون، وهو جانبٌ أثّر كثيرًا في جهودنا.</p>
<p><code>Distutils</code> جزءٌ من المكتبة القياسية، وسيصبح <code>Distutils2</code> كذلك قريبًا. الحزمةُ الموجودةُ في المكتبة القياسية صعبةُ التطوّر جدًا. وهناك بالطبع عملياتُ إهمالٍ (deprecation) يمكنكَ خلالها إسقاطَ واجهةٍ برمجيةٍ أو تغييرَها بعد إصدارين ثانويَّين من بايثون. لكنَّه بمجرَّد نشر واجهةٍ برمجيةٍ فإنَّها ستبقى هناك سنواتٍ طويلة.</p>
<p>لذلك، فإنَّ أيَّ تغييرٍ تُجريه في حزمةٍ ضمن المكتبة القياسية لا يُعدُّ إصلاحًا لعِللٍ، يمثّل اضطرابًا محتمَلًا في المنظومة البيئية. فحين تُجري تغييراتٍ مهمّة، عليك أن تنشئ حزمةً جديدة.</p>
<p>وقد تعلّمتُ ذلك بالطريقة الصعبة مع <code>Distutils</code>، إذ اضطررتُ في النهاية إلى التراجع عن كلِّ التغييرات التي أجريتها عليه لأكثرَ من سنة وإنشاء <code>Distutils2</code>. وفي المستقبل، إذا تغيَّرت معاييرُنا مجدَّدًا</p>
<h3 id="1463-backward-compatibility-التوافق-الخلفي"><bdi>14.6.3. Backward Compatibility </bdi>(التوافقُ الخلفي)</h3>
<p>تغييرُ طريقة عمل التغليف في بايثون عمليةٌ طويلةٌ جدًّا: فمنظومةُ بايثون البيئيةُ تحتوي على مشاريعَ كثيرةٍ جدًّا قائمةٍ على أدوات تغليفٍ أقدم، لذا سيُثار قدرٌ كبيرٌ من المقاومة للتغيير (وستستمر). (وقد استغرقَ بلوغُ توافقٍ في بعض الموضوعات التي ناقشناها في هذا الفصل عدةَ سنوات، بدلًا من بضعة أشهرٍ كما توقَّعتُ في الأصل.) ومثل بايثون 3، ستمرّ سنواتٌ قبل أن تنتقل كلُّ المشاريع إلى المعيار الجديد.</p>
<p>ولذلك يجب أن يكون كلُّ ما نفعله متوافقًا خلفيًّا مع جميع الأدوات والتثبيتاتِ والمعايير السابقة، وهو ما يجعل تنفيذَ <code>Distutils2</code> مسألةً شاقّةً (wicked problem).</p>
<p>فمثلًا، إذا اعتمد مشروعٌ يستعمل المعاييرَ الجديدة على مشروعٍ آخر لا يستعملها بعد، فلا يمكننا إيقافَ عمليةِ التثبيتِ بإخبار المستخدم النهائي بأنَّ التبعيةَ بصيغةٍ غير معروفة!</p>
<p>فمثلًا، يحتوي تنفيذُ <code>INSTALL-DB</code> على شيفرةِ توافقٍ تتيح تصفّحَ المشاريعِ المُثبَّتةِ بواسطة <code>Distutils</code> الأصلية أو <code>Pip</code> أو <code>Distribute</code> أو <code>Setuptools</code>. كما يستطيع <code>Distutils2</code> تثبيتَ المشاريعِ التي أُنشئت بواسطة <code>Distutils</code> الأصلية بتحويل بياناتها الوصفية على الذَّب.</p>
<h2 id="147-references-and-contributions-المراجع-والمساهمات"><bdi>14.7. References and Contributions </bdi>(المراجعُ والمساهمات)</h2>
<p>أُخذت بعضُ الأقسام في هذه الورقة مباشرةً من مستندات PEP المختلفة التي كتبناها لأجل التغليف. ويمكنك العثورُ على المستندات الأصلية في <code>http://python.org</code>:</p>
<ul>
<li>PEP 241: البياناتُ الوصفية لحزم برمجيات بايثون 1.0: <code>http://python.org/peps/pep-0214.html</code></li>
<li>PEP 314: البياناتُ الوصفية لحزم برمجيات بايثون 1.1: <code>http://python.org/peps/pep-0314.html</code></li>
<li>PEP 345: البياناتُ الوصفية لحزم برمجيات بايثون 1.2: <code>http://python.org/peps/pep-0345.html</code></li>
<li>PEP 376: قاعدةُ بياناتِ توزيعات بايثون المُثبَّتة: <code>http://python.org/peps/pep-0376.html</code></li>
<li>PEP 381: بنيةُ البنية التحتيةِ للنسخ المتطابق في PyPI: <code>http://python.org/peps/pep-0381.html</code></li>
<li>PEP 386: تغييرُ وحدةِ مقارنة الإصدارات في Distutils: <code>http://python.org/peps/pep-0386.html</code></li>
</ul>
<p>وأودُّ أن أشكرَ جميعَ الأشخاص الذين يعملون على التغليف؛ ستجد أسماءَهم في كلِّ PEPٍ ذكرتُه. وأودُّ كذلك أن أشكرَ خاصةً جميعَ أعضاء «زمالة التغليف» (Fellowship of the Packaging). كما أشكر Alexis Metaireau و Toshio Kuratomi و Holger Krekel و Stefane Fermigier على ملاحظاتهم على هذا الفصل.</p>
<p>والمشاريعُ التي نُوقشت في هذا الفصل هي:</p>
<ul>
<li><code>Distutils</code>: <code>http://docs.python.org/distutils</code></li>
<li><code>Distutils2</code>: <code>http://packages.python.org/Distutils2</code></li>
<li><code>Distribute</code>: <code>http://packages.python.org/distribute</code></li>
<li><code>Setuptools</code>: <code>http://pypi.python.org/pypi/setuptools</code></li>
<li><code>Pip</code>: <code>http://pypi.python.org/pypi/pip</code></li>
<li><code>Virtualenv</code>: <code>http://pypi.python.org/pypi/virtualenv</code></li>
</ul>
<h2 id="footnotes-الحواشي"><bdi>Footnotes </bdi>(الحواشي)</h2>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>مقترحاتُ تحسين بايثون (Python Enhancement Proposals) أو PEPs التي نشيرُ إليها مُلخَّصةٌ في نهاية هذا الفصل <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn2" class="footnote-item"><p>كان سابقًا يُعرف باسم CheeseShop. <a href="#fnref2" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn3" class="footnote-item"><p>أي RFC 3280 SubjectPublicKeyInfo، مع الخوارزمية 1.3.14.3.2.12. <a href="#fnref3" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn4" class="footnote-item"><p>أي بصيغة RFC 3279 Dsa-Sig-Value، التي تنشئها الخوارزمية 1.2.840.10040.4.3. <a href="#fnref4" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,l={book:s,chapter:e,chapterTitle:n,slug:a,title:p,headings:o,html:t};export{s as book,e as chapter,n as chapterTitle,l as default,o as headings,t as html,a as slug,p as title};
