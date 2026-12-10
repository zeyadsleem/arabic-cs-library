const e="aosabook",a="v2-intro2",o="مقدّمة",n="index",r="مقدّمة",t=[{depth:2,id:"contributors-المساهمون",text:"Contributors (المساهمون)"},{depth:2,id:"acknowledgments-شكر-وتقدير",text:"Acknowledgments (شكر وتقدير)"},{depth:2,id:"contributing-المساهمة",text:"Contributing (المساهمة)"}],i=`<p>معمارية تطبيقات المصادر المفتوحة (المجلد الثاني)مقدمة</p>
<h1><bdi>The Architecture of Open Source Applications (Volume 2) Introduction </bdi>(معمارية تطبيقات المصادر المفتوحة، المجلد الثاني: مقدمة)</h1>
<p>Amy Brown وGreg Wilson</p>
<p>إذا استمتعت بهذه الكتب، فقد يعجبك أيضًا <a href="https://third-bit.com/sdxpy/">التصميم البرمجي بالأمثلة في بايثون (Software Design by Example in Python)</a> و<a href="https://third-bit.com/sdxjs/">التصميم البرمجي بالأمثلة في جافاسكربت (Software Design by Example in JavaScript)</a>.</p>
<p>في مقدّمة الجزء الأول من هذه السلسلة، كتبنا:</p>
<blockquote>
<p>تتشارك عمارة المباني مع معمارية البرمجيات في الكثير، غير أن بينهما فرقًا حاسمًا واحدًا. فبينما يدرس المهندسون المعماريون آلاف المباني في تكوينهم وطول حياتهم المهنية، لا يعرف معظم مطوّري البرمجيات عن قرب إلا حفنة من البرامج الكبيرة… والنتيجة أنهم يكرّرون أخطاء بعضهم بعضًا بدلًا من أن يبني بعضهم على نجاحات بعضهم… وهذا الكتاب هو محاولةنا لتغيير ذلك.</p>
</blockquote>
<p>في العام الذي مضى منذ صدور ذلك الكتاب، عمل أكثر من اثنتين وعشرين شخصًا بجدّ على إنشاء الجزء التالي الذي بين يديك الآن. وقد فعلوا ذلك لأنهم يؤمنون، كما نؤمن، بأن التصميم البرمجي يمكن تعليمه ويجب أن يُعلَّم بالأمثلة— وأن أفضل طريقة لتعلّم التفكير كخبير هي دراسة كيف يفكّر الخبراء. ومن خوادم الويب والمترجّمين، مرورًا بأنظمة إدارة السجلات الصحية، وصولًا إلى البنية التحتية التي تستخدمها Mozilla لإطلاق Firefox، هناك دروس في كل مكان حولنا. ونأمل أن نتمكن، بجمع بعضها معًا في هذا الكتاب، من مساعدتك على أن تصبح مطوّرًا أفضل.</p>
<p>— Amy Brown وGreg Wilson</p>
<h2 id="contributors-المساهمون"><bdi>Contributors </bdi>(المساهمون)</h2>
<p><em>Andrew Alexeev (<a href="/arabic-cs-library/book/aosabook/v2-nginx/index">nginx</a>)</em>: Andrew هو أحد المؤسّسين لشركة Nginx, Inc.— الشركة التي تقف خلف nginx. وقبل انضمامه إلى Nginx, Inc. في مطلع عام 2011، عمل Andrew في صناعة الإنترنت وفي شتّى أقسام تقنيات المعلومات والاتصالات (ICT) في الشركات الكبرى. ويحمل Andrew دبلومًا في الهندسة الإلكترونية من جامعة سانت بطرسبرغ للهندسة الكهربائية، وماجستير إدارة الأعمال التنفيذية (executive MBA) من Antwerp Management School.</p>
<p><em>Chris AtLee (<a href="/arabic-cs-library/book/aosabook/v2-ffreleng/index">Firefox Release Engineering</a>)</em>: يحبّ Chris عمله في إدارة مهندسي الإصدار (Release Engineers) في Mozilla. ويحمل درجة البكالوريوس (BMath) في علوم الحاسوب من جامعة ووترلو. وتجد تأمّلاته على الإنترنت في <a href="http://atlee.ca">http://atlee.ca</a>.</p>
<p><em>Michael Bayer (<a href="/arabic-cs-library/book/aosabook/v2-sqlalchemy/index">SQLAlchemy</a>)</em>: يعمل Michael Bayer مع البرمجيات <strong>open source (مفتوحة المصدر)</strong> وقواعد البيانات منذ منتصف التسعينيات. وهو اليوم نشط في مجتمع Python، ويجهد لنشر الممارسات البرمجية الجيدة على جمهور يتّسع باستمرار. تابع Mike على Twitter باسم <code>@zzzeek</code>.</p>
<p><em>Lukas Blakk (<a href="/arabic-cs-library/book/aosabook/v2-ffreleng/index">Firefox Release Engineering</a>)</em>: تخرّج Lukas من Seneca College في تورونتو بدرجة بكالوريوس في تطوير البرمجيات عام 2009، لكنه بدأ العمل مع فريق هندسة الإصدار في Mozilla وهو بعد طالب، بفضل دورات <em>Topics in Open Source</em> التي يقدّمها Dave Humphrey (<a href="http://vocamus.net/dave/">http://vocamus.net/dave/</a>). ويمكن متابعة مغامرات Lukas Blakk مع open source على مدونتها في <a href="http://lukasblakk.com">http://lukasblakk.com</a>.</p>
<p><em>Amy Brown (تحرير)</em>: عملت Amy في صناعة البرمجيات عشر سنوات قبل أن تترك العمل لتؤسس مشروعًا مستقلًّا في التحرير وإنتاج الكتب. وهي تحمل درجة في الرياضيات من جامعة ووترلو لم تُوظَّف على نحو كافٍ. ويمكن العثور عليها على الإنترنت في <a href="http://www.amyrbrown.ca/">http://www.amyrbrown.ca/</a>.</p>
<p><em>Michael Droettboom (<a href="/arabic-cs-library/book/aosabook/v2-matplotlib/index">matplotlib</a>)</em>: يعمل Michael Droettboom في STScI على تطوير برمجيات علمية ومعايرة لتلسكوبَي هابل وجيمس ويب الفضائيين. وهو يعمل على مشروع matplotlib منذ عام 2007.</p>
<p><em>Elizabeth Flanagan (<a href="/arabic-cs-library/book/aosabook/v2-yocto/index">Yocto</a>)</em>: تعمل Elizabeth Flanagan في مركز تقنيات المصدر المفتوح (Open Source Technologies Center) بشركة Intel Corp بوصفها مهندسة البناء والإصدار في مشروع Yocto. وهي الـ <strong>maintainer (المسؤولة)</strong> عن Yocto Autobuilder، وتساهم في مشروع Yocto وفي OE-Core. وتقيم في بورتلاند بولاية أوريغون، ويمكن العثور عليها على الإنترنت في <a href="http://www.hacklikeagirl.com">http://www.hacklikeagirl.com</a>.</p>
<p><em>Jeff Hardy (<a href="/arabic-cs-library/book/aosabook/v2-ironlang/index">The Dynamic Language Runtime and the Iron Languages</a>)</em>: بدأ Jeff البرمجة في الثانوية، وأدى ذلك إلى نيله درجة بكالوريوس في هندسة البرمجيات من جامعة ألبرتا، وإلى موقعه الحالي في كتابة شيفرة بايثون لـ Amazon.com في سياتل. وهو أيضًا يقود تطوير IronPython منذ عام 2010. ويمكنك العثور على مزيد من المعلومات عنه في <a href="http://jdhardy.ca">http://jdhardy.ca</a>.</p>
<p><em>Sumana Harihareswara (<a href="/arabic-cs-library/book/aosabook/v2-mediawiki/index">MediaWiki</a>)</em>: تدير Sumana مجتمع MediaWiki بوصفها منسّقة التطوير التطوعية في مؤسسة Wikimedia Foundation. وقد عملت سابقًا مع مشاريع GNOME وEmpathy وTelepathy وMiro وAltLaw. وهي عضو في المجلس الاستشاري لمبادرة Ada، التي تدعم النساء في التقنية والثقافة المفتوحتين. وتقيم في مدينة نيويورك. وموقعها الشخصي هو <a href="http://www.harihareswara.net/">http://www.harihareswara.net/</a>.</p>
<p><em>Tim Hunt (<a href="/arabic-cs-library/book/aosabook/v2-moodle/index">Moodle</a>)</em>: بدأ Tim Hunt حياته عالم رياضيات، فنال درجة الدكتوراه في الديناميكا غير الخطية من جامعة كامبريدج، قبل أن يقرّر أن يقضي حياته في شيء أقلّ غرابة قليلًا. وهو يعمل اليوم مطوّر برمجيات أولًا (Leading Software Developer) في الجامعة المفتوحة (Open University) في ميلتون كينز بالمملكة المتحدة، حيث يعمل على نظُم التعلّم والتدريس التي تستند إلى Moodle. ومنذ عام 2006 وهو المسؤول عن وحدة الاختبارات (quiz module) في Moodle وعن شيفرة بنك الأسئلة، وهو دور لا يزال يستمتع به. ومن عام 2008 إلى 2009 أمضى Tim سنة في أستراليا يعمل في مكاتب Moodle HQ. ويدوّن على مدونته في <a href="http://tjhunt.blogspot.com">http://tjhunt.blogspot.com</a>، ويمكن العثور عليه على Twitter باسم <code>@tim_hunt</code>.</p>
<p><em>John Hunter (<a href="/arabic-cs-library/book/aosabook/v2-matplotlib/index">matplotlib</a>)</em>: John Hunter محلّل كمّي (Quantitative Analyst) في TradeLink Securities. وقد نال درجة الدكتوراه في علم الأعصاب من جامعة شيكاغو لأعمال نمذجة تجريبية ورقمية تتناول التزامن، وأكمل عمله على عمليات التزامن بصفته باحثًا بعد الدكتوراه في طب الأعصاب، حيث عمل على الصرع. وفي عام 2005 ترك الأوساط الأكاديمية للعمل في التمويل الكمّي. وهو مبرمج بايثون شغوف ومُحاضِر في الحوسبة العلمية باستخدام بايثون، وهو المؤلف الأصلي والمطوّر الرئيسي لمجموعة التصوّر العلمي matplotlib.</p>
<p><em>Luis Ibáñez (<a href="/arabic-cs-library/book/aosabook/v2-itk/index">ITK</a>)</em>: عمل Luis اثنتي عشرة سنة على تطوير Insight Toolkit (ITK)، وهي مكتبة برمجيات open source لتحليل الصور الطبية. وهو من الداعمين القويين للـ <strong>open access (الإتاحة المفتوحة)</strong> ولإحياء التحقّق من <strong>reproducibility (قابلية إعادة الإنتاج)</strong> في النشر العلمي. ويقدّم Luis منذ عام 2007 دورةً في ممارسات البرمجيات مفتوحة المصدر (Open Source Software Practices) في معهد Rensselaer للتقنية.</p>
<p><em>Mike Kamermans (<a href="/arabic-cs-library/book/aosabook/v2-pjs/index">Processing.js</a>)</em>: بدأ Mike Kamermans حياته المهنية في علوم الحاسوب برسبه في مادة «Computer Science» التقنية، ثم انتقل في الحال إلى نيل درجة الماجستير في الذكاء الاصطناعي بدلًا من ذلك. وهو يبرمج منذ عام 1998 كي لا يضطر إلى البرمجة، مع تركيزه على منح الناس الأدوات التي يحتاجونها لإنجاز المهام التي عليهم إنجازها. وقد ركّز على أمور كثيرة أخرى أيضًا، منها تأليف كتاب عن قواعد اللغة اليابانية، وكتابة شرح مفصّل للرياضيات الكامنة وراء منحنيات Bézier. وصفحته الرئيسية، قليلًا الاستخدام، في <a href="http://pomax.nihongoresources.com">http://pomax.nihongoresources.com</a>.</p>
<p><em>Luke Kanies (<a href="/arabic-cs-library/book/aosabook/v2-puppet/index">Puppet</a>)</em>: أسّس Luke شركتَي Puppet وPuppet Labs عام 2005 مدفوعًا بالخوف واليأس، بهدف إنتاج أدوات تشغيل أفضل وتغيير الطريقة التي نُدير بها أنظمتنا. وهو ينشر ويتحدّث عن عمله في إدارة أنظمة Unix منذ عام 1997، مع التركيز على التطوير منذ عام 2001. وقد طوّر ونشر أدوات إدارة النظام (sysadmin) بسيطة متعددة، وأسهم في منتجات راسخة مثل Cfengine، وقدّم عروضًا عن Puppet وأدوات أخرى في أنحاء العالم، منها في OSCON وLISA وLinux.Conf.au وFOSS.in. وكان عمله مع Puppet جزءًا مهمًّا من DevOps ومن تحقيق وعد <strong>cloud computing (الحوسبة السحابية)</strong>.</p>
<p><em>Brad King (<a href="/arabic-cs-library/book/aosabook/v2-itk/index">ITK</a>)</em>: انضم Brad King إلى Kitware بوصفه عضوًا مؤسِّسًا في مجموعة Software Process. ونال درجة الدكتوراه في علوم الحاسوب من معهد Rensselaer للتقنية. وهو أحد المطوّرين الأصليين في Insight Toolkit (ITK)، وهي مكتبة برمجيات open source لتحليل الصور الطبية. وفي Kitware يتركّز عمل الدكتور King على الأساليب والأدوات اللازمة لتطوير البرمجيات open source. وهو مطوّر أساسي في CMake، وقدّم إسهامات في مشاريع برمجيات open source عديدة، منها VTK وParaView.</p>
<p><em>Simon Marlow (<a href="/arabic-cs-library/book/aosabook/v2-ghc/index">The Glasgow Haskell Compiler</a>)</em>: Simon Marlow مطوّر في مختبر Cambridge في Microsoft Research، وقد أمضى أربعة عشر عامًا في البحث والتطوير باستخدام Haskell. وهو أحد المطوّرين الرئيسيين في مترجم Glasgow Haskell Compiler، وهو المسؤول — بين أمور أخرى — عن الـ <strong>runtime system (نظام التشغيل الخاص به)</strong>. ومؤخرًا كان تركيز Simon الرئيسي على توفير دعم ممتاز للبرمجة المتزامنة والمتوازية باستخدام Haskell. ويمكن التواصل مع Simon عبر <code>@simonmar</code> على Twitter، أو +Simon Marlow على Google+.</p>
<p><em>Kate Matsudaira (<a href="/arabic-cs-library/book/aosabook/v2-distsys/index">Scalable Web Architecture and Distributed Systems</a>)</em>: عملت Kate Matsudaira كنائبة رئيس الهندسة ومديرة تقنية (VP Engineering/CTO) في عدة شركات تقنية ناشئة، منها حاليًا Decide، وسابقًا SEOmoz وDelve Networks (التي استحوذت عليها Limelight). وقبل دخولها عالم الشركات الناشئة أمضت وقتًا بوصفها مهندسة برمجيات وقائدة تقنية ومديرًا في Amazon وMicrosoft. وKate صاحبة معرفة وخبرة عملية مباشرة في بناء أنظمة ويب موزّعة واسعة النطاق، و<strong>big data (البيانات الضخمة)</strong>، وcloud computing، والقيادة التقنية. وتحمل Kate درجة بكالوريوس في علوم الحاسوب من Harvey Mudd College، وقد أتمّت دراسات عليا في جامعة واشنطن في مجالَي الأعمال وعلوم الحاسوب (ماجستير). ويمكنك قراءة المزيد على مدونتها وموقعها <a href="http://katemats.com">http://katemats.com</a>.</p>
<p><em>Jessica McKellar (<a href="/arabic-cs-library/book/aosabook/v2-twisted/index">Twisted</a>)</em>: Jessica McKellar مهندسة برمجيات من بوسطن بولاية ماساتشوستس. وهي الـ <strong>maintainer (المسؤولة)</strong> عن Twisted، وعضو في مؤسسة Python Software Foundation، ومنظّمة لمجموعة مستخدمي Python في بوسطن. ويمكن العثور عليها على الإنترنت في <a href="http://jesstess.com">http://jesstess.com</a>.</p>
<p><em>John O'Duinn (<a href="/arabic-cs-library/book/aosabook/v2-ffreleng/index">Firefox Release Engineering</a>)</em>: يقود John O'Duinn مجموعة هندسة الإصدار في Mozilla منذ مايو 2007. وخلال هذه الفترة قاد عملًا يهدف إلى تبسيط آليات إصدار Mozilla وتحسين إنتاجية المطوّرين— مع القيام بذلك كلّه أيضًا تحسينًا لحياة مهندسي الإصدار. وانضم John إلى هندسة الإصدار قبل 19 عامًا حين أصدر برمجيات أعادت طرح خلل (bug) كان قد أُصلح في إصدار سابق. ومدونته في <a href="http://oduinn.com/">http://oduinn.com/</a>.</p>
<p><em>Guillaume Paumier (<a href="/arabic-cs-library/book/aosabook/v2-mediawiki/index">MediaWiki</a>)</em>: Guillaume Paumier مدير الاتصالات التقنية (Technical Communications Manager) في مؤسسة Wikimedia Foundation، وهي المؤسسة غير الربحية التي تقف خلف Wikipedia وMediaWiki. وهو مصوّر ومحرّر في Wikipedia منذ عام 2005، ومؤلف دليلٍ لـ Wikipedia باللغة الفرنسية. كما يحمل درجة الهندسة في الفيزياء ودرجة الدكتوراه في الأنظمة الدقيقة (microsystems) للعلوم الحيوية. وصفحته على الإنترنت في <a href="http://guillaumepaumier.com">http://guillaumepaumier.com</a>.</p>
<p><em>Benjamin Peterson (<a href="/arabic-cs-library/book/aosabook/v2-pypy/index">PyPy</a>)</em>: يساهم Benjamin في CPython وPyPy وكذلك في عدة مكتبات بايثون. وهو مهتمٌّ عمومًا بـ<strong>compilers (المترجّمين)</strong> و<strong>interpreters (المفسّرين)</strong>، ولا سيما الخاصة باللغات الديناميكية. وخارج البرمجة، يستمتع بالموسيقى (الكلارينيت، والبيانو، والتأليف)، والرياضيات المجرّدة، والأدب الألماني، والطعام الرائع. وموقعه هو <a href="http://benjamin-peterson.org">http://benjamin-peterson.org</a>.</p>
<p><em>Simon Peyton Jones (<a href="/arabic-cs-library/book/aosabook/v2-ghc/index">The Glasgow Haskell Compiler</a>)</em>: Simon Peyton Jones باحث في Microsoft Research Cambridge، وقد كان قبل ذلك أستاذ علوم الحاسوب في جامعة غلاسكو. وإلهامًا من أناقة <strong>purely functional programming (البرمجة الوظيفية الخالصة)</strong> حين كان طالبًا، أمضى Simon قرابة ثلاثين عامًا من البحث في متابعة تلك الفكرة ليرى إلى أين تقود. وHaskell هو أول ما أنجب، ولا يزال يمثّل المنصّة التي تقوم عليها كثير من أبحاثه. <a href="http://research.microsoft.com/~simonpj">http://research.microsoft.com/~simonpj</a></p>
<p><em>Susan Potter (<a href="/arabic-cs-library/book/aosabook/v2-git/index">Git</a>)</em>: Susan Potter مطوّرة برمجيات متعدّدة اللغات، تميل بطبعها إلى التشكيك. وهي تصمّم وتطوّر وتنشر خدمات وتطبيقات تداول موزّعة منذ عام 1996، وقد انتقلت مؤخرًا إلى بناء أنظمة <strong>multi-tenant (متعددة المستأجرين)</strong> لشركات البرمجيات. وهي <strong>power user (مستخدمة متحمّسة)</strong> لـ Git وLinux وVim. ويمكنك متابعتها وهي تنشر على Twitter أفكارًا عشوائية عن Erlang وHaskell وScala و(بالطبع) Git باسم <code>@SusanPotter</code>.</p>
<p><em>Eric Raymond (<a href="/arabic-cs-library/book/aosabook/v2-gpsd/index">GPSD</a>)</em>: Eric S. Raymond عالم أنثروبولوجيا جوّال وفيلسوف مشاغب. وقد كتب بعض الشيفرة أيضًا. وإن لم تكن تضحك حتى الآن، فلماذا تقرأ هذا الكتاب؟</p>
<p><em>Jennifer Ruttan (<a href="/arabic-cs-library/book/aosabook/v2-oscar/index">OSCAR</a>)</em>: تعيش Jennifer Ruttan في تورونتو. ومنذ تخرّجها من جامعة تورونتو بدرجة في علوم الحاسوب، وهي تعمل مهندسة برمجيات في شركة Indivica، وهي شركة تكرّس نفسها لتحسين رعاية المرضى عبر استخدام التقنيات الحديثة. تابعها على Twitter باسم <code>@jenruttan</code>.</p>
<p><em>Stan Shebs (<a href="/arabic-cs-library/book/aosabook/v2-gdb/index">GDB</a>)</em>: كان الـ open source عمل Stan اليومي منذ عام 1989، حين احتاج زميل في Apple إلى مترجم يولّد شيفرة ل<strong>VM (آلة افتراضية)</strong> تجريبية فكان GCC 1.31 بين يديه. وبعد متابعة منفذ GCC على Mac System 7 الذي لم يُصدَّق غالبًا (كان حالة الضبط في تلك التجربة)، انتقل Stan إلى Cygnus Support حيث صان GDB لصالح FSF وساعد في مشاريع أدوات مضمّنة كثيرة. وبعودته إلى Apple عام 2000 عمل على GCC وGDB لأجل Mac OS X. وبعد قضاء وقت قصير في Mozilla، انتقل إلى CodeSourcery، وهي الآن جزء من Mentor Graphics، حيث يواصل تطوير ميزات جديدة لـ GDB. ويُفسَّر الطابع المحاضَري في أسلوب Stan بكونه حاصلًا على درجة الدكتوراه في علوم الحاسوب من جامعة يوتا.</p>
<p><em>Michael Snoyman (<a href="/arabic-cs-library/book/aosabook/v2-yesod/index">Yesod</a>)</em>: حصل Michael Snoyman على درجة البكالوريوس في الرياضيات من UCLA. وبعد عمله خبيرًا في حسابات التأمين في الولايات المتحدة، انتقل إلى إسرائيل وبدأ مسارًا مهنيًا في تطوير الويب. ولكي ينتج مواقع عالية الأداء ومتينة بسرعة، أنشأ إطار الويب Yesod ومكتباته المرتبطة.</p>
<p><em>Jeffrey M. Squyres (<a href="/arabic-cs-library/book/aosabook/v2-openmpi/index">Open MPI</a>)</em>: يعمل Jeff في قسم <strong>rack servers (خوادم الرفوف)</strong> في Cisco، وهو ممثل Cisco في هيئة معايير MPI Forum، ومؤلف أحد فصول معيار MPI-2. وهو مطوّر البرمجيات الأساسي في Cisco ضمن مشروع Open MPI الـ open source. وقد عمل في مجال <strong>HPC (الحوسبة عالية الأداء)</strong> منذ أيامه الأولى كطالب دراسات عليا في منتصف التسعينيات. وبعد جولات من الخدمة الفعلية في الجيش، حصل على درجة الدكتوراه في علوم الحاسوب والهندسة من جامعة نوتردام عام 2004. وهو يدوّن عن <a href="http://blogs.cisco.com/category/performance/">شبكات الحوسبة عالية الأداء (High Performance Computing Networking)</a>.</p>
<p><em>Martin Sústrik (<a href="/arabic-cs-library/book/aosabook/v2-zeromq/index">ZeroMQ</a>)</em>: Martin Sústrik خبير في مجال <strong>messaging middleware (الوسائط البرمجية للمراسلة)</strong>، وقد شارك في إنشاء المعيار AMQP وفي تنفيذه المرجعي. وقد شارك في مشاريع مراسلة مختلفة في صناعة التمويل. وهو أحد مؤسسي مشروع ØMQ، وهو يعمل حاليًا على التكامل بين تقنيات المراسلة وأنظمة التشغيل و<strong>Internet stack (حزمة الإنترنت)</strong>. ويمكن التواصل معه على <code>sustrik@250bpm.com</code>، و<a href="http://www.250bpm.com">http://www.250bpm.com</a>، وعلى Twitter باسم <code>@sustrik</code>.</p>
<p><em>Christopher Svec (<a href="/arabic-cs-library/book/aosabook/v2-freertos/index">FreeRTOS</a>)</em>: Chris مهندس برمجيات <strong>embedded (مضمّنة)</strong>، ويطوّر حاليًا برمجيات <strong>firmware (ثابتة)</strong> للرقائق اللاسلكية منخفضة الاستهلاك. وفي حياة سابقة كان يصمّم معالجات x86، وهو أمر مفيد أكثر مما تظنّ عند العمل على معالجات غير x86. ويحمل Chris درجتي البكالوريوس والماجستير في الهندسة الكهربائية وهندسة الحاسوب، كلتاهما من جامعة بوردو. ويُقيم في بوسطن مع زوجته وكلب من فصيلة Golden Retriever. ويمكنك العثور عليه على الويب في <a href="http://saidsvec.com">http://saidsvec.com</a>.</p>
<p><em>Barry Warsaw (<a href="/arabic-cs-library/book/aosabook/v2-mailman/index">GNU Mailman</a>)</em>: Barry Warsaw قائد مشروع GNU Mailman. وهو مطوّر أساسي في Python منذ عام 1995، ومدير إصدار لعدة إصدارات من Python. وهو يعمل حاليًا في Canonical بوصفه مهندس برمجيات في فريق «Ubuntu Platform Foundations». ويمكن التواصل معه على <code>barry@python.org</code> أو <code>@pumpichank</code> على Twitter. وصفحته الرئيسية هي <a href="http://barry.warsaw.us">http://barry.warsaw.us</a>.</p>
<p><em>Greg Wilson (تحرير)</em>: عمل Greg على مدى الخمسة والعشرين سنة الماضية في الحوسبة العلمية عالية الأداء، وتصوّر البيانات، وأمن الحاسوب، وهو مؤلف أو محرّر لعدة كتب في الحوسبة (منها <em>Beautiful Code</em> الحائز على جائزة Jolt عام 2008) وكتابَين للأطفال. ونال Greg درجة الدكتوراه في علوم الحاسوب من جامعة إدنبرة عام 1993.</p>
<p><em>Armen Zambrano Gasparnian (<a href="/arabic-cs-library/book/aosabook/v2-ffreleng/index">Firefox Release Engineering</a>)</em>: يعمل Armen في Mozilla منذ عام 2008 بوصفه مهندس إصدار. وقد عمل على الإصدارات، وعلى تحسين البنية التحتية للمطوّرين، وعلى التعريب. ويعمل Armen مع الشباب في Church on the Rock في تورونتو، وقد عمل سنوات مع منظمات مسيحية غير ربحية دولية. ويحمل Armen درجة بكالوريوس في تطوير البرمجيات من Seneca College، وقد درس بضع سنوات في علوم الحاسوب بجامعة مالقة. ويدوّن على مدونته في <a href="http://armenzg.blogspot.com">http://armenzg.blogspot.com</a>.</p>
<h2 id="acknowledgments-شكر-وتقدير"><bdi>Acknowledgments </bdi>(شكر وتقدير)</h2>
<p>نودّ أن نشكر Google على دعمها لعمل Amy Brown في هذا المشروع، وأن نشكر Cat Allman على ترتيبه إياه. ونودّ أيضًا أن نشكر جميع مراجعينا التقنيين:</p>
<table>
<thead>
<tr>
<th>Johan Harjono</th>
<th>Justin Sheehy</th>
<th>Nikita Pchelin</th>
</tr>
</thead>
<tbody>
<tr>
<td>Laurie McDougall Sookraj</td>
<td>Tom Plaskon</td>
<td>Greg Lapouchnian</td>
</tr>
<tr>
<td>Will Schroeder</td>
<td>Bill Hoffman</td>
<td>Audrey Tang</td>
</tr>
<tr>
<td>James Crook</td>
<td>Todd Ritchie</td>
<td>Josh McCarthy</td>
</tr>
<tr>
<td>Andrew Petersen</td>
<td>Pascal Rapicault</td>
<td>Eric Aderhold</td>
</tr>
<tr>
<td>Jonathan Deber</td>
<td>Trevor Bekolay</td>
<td>Taavi Burns</td>
</tr>
<tr>
<td>Tina Yee</td>
<td>Colin Morris</td>
<td>Christian Muise</td>
</tr>
<tr>
<td>David Scannell</td>
<td>Victor Ng</td>
<td>Blake Winton</td>
</tr>
<tr>
<td>Kim Moir</td>
<td>Simon Stewart</td>
<td>Jonathan Dursi</td>
</tr>
<tr>
<td>Richard Barry</td>
<td>Ric Holt</td>
<td>Maria Khomenko</td>
</tr>
<tr>
<td>Erick Dransch</td>
<td>Ian Bull</td>
<td>Ellen Hsiang</td>
</tr>
</tbody>
</table>
<p>وخصوصًا Tavish Armstrong وTrevor Bekolay، الذين لولا مساعدتهما فوق ما يتطلّبه الواجب لما استغرق إنتاج هذا الكتاب وقتًا أطول بكثير. كما نشكر كل من عرض المراجعة لكن تعذّر عليه ذلك لأسباب مختلفة، وكل من ساعد ودعم إنتاج هذا الكتاب.</p>
<p>كما نشكر James Howe (<a href="http://jameshowephotography.com/">http://jameshowephotography.com/</a>)، الذي تفضّل بأن سمح لنا باستخدام صورته لمبنى Equitable Building في نيويورك في الغلاف.</p>
<h2 id="contributing-المساهمة"><bdi>Contributing </bdi>(المساهمة)</h2>
<p>عمل عشرات المتطوعين بجدّ على إنشاء هذا الكتاب، لكن ما زال ثمة الكثير مما يجب إنجازه. ويمكنك المساعدة بالإبلاغ عن الأخطاء، أو بالمساعدة في ترجمة المحتوى إلى لغات أخرى، أو بوصف معمارية مشاريع برمجيات open source أخرى. فضّل مراسلتنا على <code>gvwilson@third-bit.com</code> إن رغبت في المشاركة.</p>
`,s={book:e,chapter:a,chapterTitle:o,slug:n,title:r,headings:t,html:i};export{e as book,a as chapter,o as chapterTitle,s as default,t as headings,i as html,n as slug,r as title};
